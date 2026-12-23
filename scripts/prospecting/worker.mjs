#!/usr/bin/env node
/**
 * Poste d'agents de prospection (Mac mini). Vient chercher les lots dans Venio, lance les agents en parallèle
 * et rend leurs résultats. Aucune dépendance, aucun port ouvert.
 *
 *   VENIO_AGENT_TOKEN=vno_pat_… node scripts/prospecting/worker.mjs
 *
 * Mode d'emploi : docs/PROSPECTION.md
 *
 * Les agents lisent des pages web quelconques. Ils tournent donc sans terminal, sans les connecteurs ni les
 * réglages de l'utilisateur, dans un dossier vide, et le jeton Venio ne leur est jamais transmis.
 */
import { spawn } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import { lookup } from 'node:dns/promises'
import { existsSync } from 'node:fs'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { BlockList, isIP } from 'node:net'
import { hostname, tmpdir } from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import * as prompts from './prompts.mjs'

const TOKEN = process.env.VENIO_AGENT_TOKEN
const BASE = (process.env.VENIO_BASE_URL || 'https://venio.paris').replace(/\/+$/, '')
const WORKER = process.env.PROSPECTION_WORKER_NAME || hostname()
const POLL_MS = 20_000
const HEARTBEAT_MS = 2 * 60_000
const AGENT_TIMEOUT_MS = 15 * 60_000
const FIND_BATCH = 15
const CHROME = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
].find((candidate) => candidate && existsSync(candidate))

const log = (...parts) => console.log(new Date().toISOString(), ...parts)
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// ───────────────── API Venio ─────────────────

class ApiError extends Error {
  constructor(status, code, message) {
    super(message)
    this.status = status
    this.code = code
  }
}

async function api(method, route, body) {
  // Même clé à chaque essai : un résultat déjà enregistré n'est pas compté deux fois.
  const key = randomUUID()
  for (let attempt = 1; ; attempt += 1) {
    let retryAfter = 2 ** attempt
    try {
      const res = await fetch(`${BASE}/api/v1/agent/prospecting${route}`, {
        method,
        headers: {
          Authorization: `Bearer ${TOKEN}`,
          ...(body ? { 'Content-Type': 'application/json', 'Idempotency-Key': key } : {}),
        },
        body: body ? JSON.stringify(body) : undefined,
        signal: AbortSignal.timeout(60_000),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok) return data
      const inProgress = data.code === 'IDEMPOTENCY_IN_PROGRESS'
      if (res.status !== 429 && res.status < 500 && !inProgress)
        throw new ApiError(res.status, data.code, data.error || `HTTP ${res.status}`)
      retryAfter = Number(res.headers.get('retry-after')) || retryAfter
      if (attempt >= 6) throw new ApiError(res.status, data.code, data.error || `HTTP ${res.status}`)
    } catch (err) {
      if (err instanceof ApiError || attempt >= 6) throw err
    }
    await sleep(Math.min(retryAfter, 60) * 1000)
  }
}

// ───────────────── Agents ─────────────────

/** Environnement transmis aux agents : tout sauf les secrets de Venio. */
export function agentEnv(env = process.env) {
  return Object.fromEntries(Object.entries(env).filter(([name]) => !/^(VENIO_|PROSPECTION_)/.test(name)))
}

function run(command, args, { cwd, input = '', timeout = AGENT_TIMEOUT_MS, signal }) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { cwd, env: agentEnv(), signal, timeout, killSignal: 'SIGKILL' })
    let stdout = ''
    let stderr = ''
    child.stdout.on('data', (chunk) => (stdout += chunk))
    child.stderr.on('data', (chunk) => (stderr += chunk))
    child.on('error', reject)
    child.on('close', (code) =>
      code === 0
        ? resolve(stdout)
        : reject(new Error(`${path.basename(command)} : code ${code}. ${(stderr || stdout).trim().slice(-300)}`)),
    )
    child.stdin.on('error', () => {})
    child.stdin.end(input)
  })
}

export function claudeArgs({ model, effort, tools, schema }) {
  return [
    '--print',
    '--restricted',
    '--strict-mcp-config',
    '--no-session-persistence',
    '--disable-slash-commands',
    '--model',
    model,
    '--effort',
    effort,
    '--output-format',
    'json',
    '--permission-mode',
    'dontAsk',
    '--tools',
    tools.join(','),
    '--allowedTools',
    tools.join(','),
    ...(schema ? ['--json-schema', JSON.stringify(schema)] : []),
  ]
}

export function codexArgs({ model, effort, web, write, schemaFile, outputFile }) {
  return [
    'exec',
    '--skip-git-repo-check',
    '--ephemeral',
    '--ignore-user-config',
    '-m',
    model,
    '-c',
    `model_reasoning_effort="${effort}"`,
    '-c',
    'service_tier="default"',
    '-c',
    `web_search="${web ? 'live' : 'disabled'}"`,
    '-s',
    write ? 'workspace-write' : 'read-only',
    ...(schemaFile ? ['--output-schema', schemaFile] : []),
    '-o',
    outputFile,
    '-',
  ]
}

async function askAgent(job, { cwd, prompt, schema, tools, signal }) {
  if (job.engine === 'CODEX') {
    const outputFile = path.join(cwd, '.reponse.json')
    const schemaFile = schema ? path.join(cwd, '.schema.json') : null
    if (schemaFile) await writeFile(schemaFile, JSON.stringify(schema))
    const args = codexArgs({
      ...job,
      web: tools.includes('WebSearch'),
      write: tools.includes('Write'),
      schemaFile,
      outputFile,
    })
    await run('codex', args, { cwd, input: prompt, signal })
    return schema ? JSON.parse(await readFile(outputFile, 'utf8')) : null
  }
  const stdout = await run('claude', claudeArgs({ ...job, tools, schema }), { cwd, input: prompt, signal })
  const answer = JSON.parse(stdout)
  if (answer.is_error) throw new Error(String(answer.result || 'Agent en erreur').slice(0, 300))
  if (!schema) return null
  if (!answer.structured_output) throw new Error('Réponse sans données structurées')
  return answer.structured_output
}

// ───────────────── Captures ─────────────────

const PRIVATE = new BlockList()
for (const [net, bits] of [
  ['0.0.0.0', 8],
  ['10.0.0.0', 8],
  ['100.64.0.0', 10],
  ['127.0.0.0', 8],
  ['169.254.0.0', 16],
  ['172.16.0.0', 12],
  ['192.168.0.0', 16],
])
  PRIVATE.addSubnet(net, bits, 'ipv4')
for (const [net, bits] of [
  ['::', 127],
  ['fc00::', 7],
  ['fe80::', 10],
])
  PRIVATE.addSubnet(net, bits, 'ipv6')

/** L'adresse vient du web : ni fichier local, ni machine du réseau privé. */
export async function isPublicUrl(raw, resolve = (host) => lookup(host, { all: true })) {
  try {
    const url = new URL(raw)
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return false
    const host = url.hostname.replace(/^\[|\]$/g, '')
    const addresses = isIP(host) ? [{ address: host, family: isIP(host) }] : await resolve(host)
    return (
      addresses.length > 0 &&
      addresses.every(({ address, family }) => !PRIVATE.check(address, family === 6 ? 'ipv6' : 'ipv4'))
    )
  } catch {
    return false
  }
}

async function capture(url, cwd, signal) {
  if (!CHROME || !(await isPublicUrl(url))) return []
  const shots = []
  for (const [name, size] of [
    ['ordinateur.png', '1440,1800'],
    ['mobile.png', '500,1600'],
  ]) {
    const file = path.join(cwd, name)
    await run(
      CHROME,
      [
        '--headless=new',
        '--disable-gpu',
        '--hide-scrollbars',
        '--no-first-run',
        `--user-data-dir=${path.join(cwd, 'chrome')}`,
        `--window-size=${size}`,
        '--virtual-time-budget=8000',
        `--screenshot=${file}`,
        url,
      ],
      { cwd, timeout: 45_000, signal },
    ).catch(() => {})
    if (existsSync(file)) shots.push(name)
  }
  return shots
}

// ───────────────── Étapes ─────────────────

const WEB = ['WebSearch', 'WebFetch']

async function inTempDir(work) {
  const cwd = await mkdtemp(path.join(tmpdir(), 'venio-prospection-'))
  try {
    return await work(cwd)
  } finally {
    await rm(cwd, { recursive: true, force: true, maxRetries: 3 }).catch(() => {})
  }
}

const STEPS = {
  QUALIFY: (job, { prospect }, signal) =>
    inTempDir(async (cwd) => {
      const screenshots = prospect.website ? await capture(prospect.website, cwd, signal) : []
      const siteDown = Boolean(CHROME && prospect.website && screenshots.length === 0)
      return askAgent(job, {
        cwd,
        signal,
        schema: prompts.QUALIFY_SCHEMA,
        prompt: prompts.qualifyPrompt({ prospect, screenshots, siteDown }),
        tools: [...WEB, 'Read'],
      })
    }),
  ENRICH: (job, context, signal) =>
    inTempDir((cwd) =>
      askAgent(job, {
        cwd,
        signal,
        schema: prompts.ENRICH_SCHEMA,
        prompt: prompts.enrichPrompt(context),
        tools: WEB,
      }),
    ),
  // Sans accès au web : la fiche contient déjà tout, et rien ne peut sortir du poste.
  SITE: (job, context, signal) =>
    inTempDir(async (cwd) => {
      await askAgent(job, { cwd, signal, prompt: prompts.sitePrompt(context), tools: ['Read', 'Write', 'Edit'] })
      const file = path.join(cwd, 'index.html')
      const html = existsSync(file) ? (await readFile(file, 'utf8')).trim() : ''
      if (!/<\/html>$/i.test(html)) throw new Error('Maquette absente ou incomplète')
      return { html }
    }),
  DRAFT: (job, context, signal) =>
    inTempDir((cwd) =>
      askAgent(job, {
        cwd,
        signal,
        schema: prompts.DRAFT_SCHEMA,
        prompt: prompts.draftPrompt(context),
        tools: ['Read'],
      }),
    ),
}

/** Exécute `work` sur chaque élément, `size` à la fois. */
export async function pool(items, size, work) {
  const queue = [...items]
  await Promise.all(
    Array.from({ length: Math.min(size, queue.length) }, async () => {
      while (queue.length) await work(queue.shift())
    }),
  )
}

async function runFind(job, payload, send, signal) {
  const known = [...payload.known]
  let remaining = job.limit
  // Chaque recherche connaît les entreprises déjà trouvées ; deux recherches sans nouveauté : la niche est épuisée.
  for (let dry = 0; remaining > 0 && dry < 2 && !signal.aborted;) {
    const count = Math.min(FIND_BATCH, remaining)
    let companies = []
    try {
      const answer = await inTempDir((cwd) =>
        askAgent(job, {
          cwd,
          signal,
          schema: prompts.FIND_SCHEMA,
          prompt: prompts.findPrompt({ niche: payload.niches[0], count, known }),
          tools: WEB,
        }),
      )
      companies = answer.companies.slice(0, count)
    } catch (err) {
      if (signal.aborted) return
      await send({ error: err.message })
      dry += 1
      continue
    }
    const result = companies.length ? await send({ data: { companies } }) : { created: 0 }
    known.push(...companies.map((c) => [c.company, c.city].filter(Boolean).join(', ')))
    remaining -= result.created
    dry = result.created === 0 ? dry + 1 : 0
    log(`  ${result.created} entreprise(s) ajoutée(s), ${remaining} restante(s)`)
  }
}

async function runJob(jobId) {
  const payload = await api('POST', `/jobs/${jobId}/claim`, { worker: WORKER })
  const { job } = payload
  const stop = new AbortController()
  // Lot annulé dans Venio, ou repris ailleurs : les agents en cours sont arrêtés.
  const guard = (err) => {
    if (err instanceof ApiError && err.code === 'LEASE_LOST') stop.abort()
    throw err
  }
  const send = (body) => api('POST', `/jobs/${job.id}/results`, { leaseId: job.leaseId, ...body }).catch(guard)
  const beat = setInterval(() => {
    api('POST', `/jobs/${job.id}/heartbeat`, { leaseId: job.leaseId })
      .catch(guard)
      .catch((err) => log('  signal de présence :', err.message))
  }, HEARTBEAT_MS)
  log(`Lot ${job.type} (${job.engine} ${job.model} ${job.effort}), ${payload.prospects.length || job.limit} à traiter`)
  try {
    if (job.type === 'FIND') await runFind(job, payload, send, stop.signal)
    else {
      const niches = new Map(payload.niches.map((niche) => [niche._id, niche]))
      await pool(payload.prospects, job.concurrency, async (prospect) => {
        if (stop.signal.aborted) return
        const context = { prospect, niche: niches.get(prospect.niche) ?? { name: '' }, sender: payload.sender }
        let body
        // Un second essai : un agent qui rend une réponse mal formée réussit souvent la fois d'après.
        for (let attempt = 1; !body && !stop.signal.aborted; attempt += 1) {
          try {
            body = { data: await STEPS[job.type](job, context, stop.signal) }
          } catch (err) {
            if (attempt === 2) body = { error: err.message || 'Échec de l’agent' }
          }
        }
        if (stop.signal.aborted) return
        const result = await send({ prospect: prospect._id, ...body })
        log(`  ${result.recorded ? 'ok' : 'échec'} ${prospect.company}${result.error ? ` : ${result.error}` : ''}`)
      })
    }
    if (!stop.signal.aborted) await api('POST', `/jobs/${job.id}/finish`, { leaseId: job.leaseId })
    log(stop.signal.aborted ? 'Lot annulé' : 'Lot terminé')
  } catch (err) {
    if (stop.signal.aborted) return void log('Lot annulé')
    stop.abort()
    throw err
  } finally {
    clearInterval(beat)
  }
}

async function main() {
  if (!TOKEN) {
    console.error('VENIO_AGENT_TOKEN manque. Voir docs/PROSPECTION.md.')
    process.exit(1)
  }
  log(`Poste « ${WORKER} » relié à ${BASE}${CHROME ? '' : ' (Chrome introuvable : sites jugés sans capture)'}`)
  const once = process.argv.includes('--once')
  for (;;) {
    try {
      const { jobId } = await api('GET', `/jobs/next?worker=${encodeURIComponent(WORKER)}`)
      if (jobId) {
        await runJob(jobId)
        continue
      }
    } catch (err) {
      if (err.status === 401 || err.status === 403) {
        console.error(`Accès refusé par Venio : ${err.message}`)
        process.exit(1)
      }
      log('Erreur :', err.message)
    }
    if (once) return
    await sleep(POLL_MS)
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main()
