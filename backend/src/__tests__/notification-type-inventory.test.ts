import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import Notification from '../models/Notification.js'
import { NOTIFICATION_TYPES } from '../models/NotificationPreferences.js'
import { NOTIFICATION_TYPE_VALUES } from '../types/notificationTypes.js'
import { NOTIFICATION_REGISTRY, configurableTypesForRole, isChannelConfigurable } from '../lib/notificationRegistry.js'

const SRC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const NOTIFYING_CALL = /\b(createNotification|notifySuperAdmins|notifyInternalAdmins|notifyUsers)\s*\(/g

function sourceFiles(dir: string): string[] {
  const out: string[] = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name !== '__tests__' && entry.name !== 'node_modules') out.push(...sourceFiles(full))
    } else if (entry.name.endsWith('.ts') && !entry.name.includes('.test.')) {
      out.push(full)
    }
  }
  return out
}

/** Argument complet d'un appel, parenthèses et accolades équilibrées. */
function callArguments(src: string, start: number): string {
  let depth = 1
  let i = start
  while (i < src.length && depth > 0) {
    const c = src[i]
    if (c === '(' || c === '{' || c === '[') depth++
    else if (c === ')' || c === '}' || c === ']') depth--
    i++
  }
  return src.slice(start, i)
}

interface Emission {
  file: string
  typeExpr: string
  literals: string[]
}

function inventory(): Emission[] {
  const emissions: Emission[] = []
  for (const file of sourceFiles(SRC)) {
    const src = fs.readFileSync(file, 'utf8')
    for (const match of src.matchAll(NOTIFYING_CALL)) {
      // La définition de la fonction elle-même n'est pas une émission.
      if (/function\s+$/.test(src.slice(Math.max(0, match.index! - 20), match.index))) continue
      const args = callArguments(src, match.index! + match[0].length)
      const typeMatch = args.match(/\btype:\s*([^,\n]+)/)
      if (!typeMatch) continue
      const typeExpr = typeMatch[1]!.trim()
      emissions.push({
        file: path.relative(SRC, file),
        typeExpr,
        literals: [...typeExpr.matchAll(/'([A-Z_]+)'/g)].map((m) => m[1]!),
      })
    }
  }
  return emissions
}

describe('inventaire des types de notification émis par le code', () => {
  const emissions = inventory()
  const enumValues = Notification.schema.path('type').options.enum as string[]

  it('trouve les émissions (garde-fou du scanner)', () => {
    expect(emissions.length).toBeGreaterThan(100)
    const literals = new Set(emissions.flatMap((e) => e.literals))
    // Types qui manquaient à l'énumération du modèle et échouaient en silence.
    for (const type of [
      'BILLING_DOCUMENT_SENT',
      'ONBOARDING',
      'SYSTEM_ALERT',
      'TASK_REMINDER',
      'QUOTE_PROPOSAL_SENT',
    ]) {
      expect(literals, type).toContain(type)
    }
  })

  it('chaque type littéral émis figure dans l’énumération du modèle Notification', () => {
    const missing = emissions.flatMap((e) =>
      e.literals.filter((type) => !enumValues.includes(type)).map((type) => `${type} (${e.file})`),
    )
    expect(missing).toEqual([])
  })

  it('aucun type n’est forcé par un transtypage qui contournerait le contrôle TypeScript', () => {
    const forced = emissions.filter((e) => /\bas\s+(never|any|unknown)\b/.test(e.typeExpr))
    expect(forced.map((e) => `${e.file}: ${e.typeExpr}`)).toEqual([])
  })

  it('l’énumération du modèle est exactement la liste unique', () => {
    expect([...enumValues].sort()).toEqual([...NOTIFICATION_TYPE_VALUES].sort())
    expect(new Set(NOTIFICATION_TYPE_VALUES).size).toBe(NOTIFICATION_TYPE_VALUES.length)
  })

  it('le modèle accepte chaque type de la liste', () => {
    for (const type of NOTIFICATION_TYPE_VALUES) {
      const doc = new Notification({ recipient: '64b000000000000000000001', type, title: 'x' })
      expect(doc.validateSync(), type).toBeUndefined()
    }
  })

  it('le devis envoyé au client a son propre type, plus le contournement PROJECT_UPDATE', () => {
    const quote = fs.readFileSync(path.join(SRC, 'routes/admin/quoteProposals.ts'), 'utf8')
    expect(quote).toContain("type: 'QUOTE_PROPOSAL_SENT'")
    expect(quote).not.toContain("type: 'PROJECT_UPDATE'")
  })
})

describe('registre des types de notification', () => {
  it('donne un libellé français à chaque type', () => {
    for (const type of NOTIFICATION_TYPE_VALUES) {
      const meta = NOTIFICATION_REGISTRY[type]
      expect(meta?.label, type).toBeTruthy()
      expect(meta.label, type).not.toBe(type)
      expect(meta.labelEn, type).toBeTruthy()
    }
  })

  it('les préférences ne proposent que des types réglables', () => {
    for (const type of NOTIFICATION_TYPES) expect(NOTIFICATION_REGISTRY[type].channels.length).toBeGreaterThan(0)
  })

  it('filtre les types proposés selon le rôle', () => {
    const client = configurableTypesForRole('CLIENT')
    expect(client).toContain('PROJECT_UPDATE')
    expect(client).toContain('QUOTE_PROPOSAL_SENT')
    expect(client.some((t) => t.startsWith('CRM_') || t.startsWith('WEBHOOK_'))).toBe(false)
    expect(client).not.toContain('INTERNAL_MESSAGE')

    const external = configurableTypesForRole('COMMERCIAL_EXTERNE')
    expect(external).toContain('CRM_LEAD_ASSIGNED')
    expect(external).not.toContain('WEBHOOK_TEST')

    const admin = configurableTypesForRole('SUPER_ADMIN')
    expect(admin).toContain('WEBHOOK_ENDPOINT_DISABLED')
    expect(admin).toContain('CRM_LEAD_CREATED')
    expect(admin).not.toContain('QUOTE_PROPOSAL_SENT')

    expect(configurableTypesForRole('COMMERCIAL')).not.toContain('WEBHOOK_TEST')
  })

  it('n’ouvre le canal e-mail que pour les types qui envoient un e-mail', () => {
    expect(isChannelConfigurable('TASK_ASSIGNED', 'email')).toBe(true)
    expect(isChannelConfigurable('CRM_LEAD_CREATED', 'email')).toBe(false)
    expect(isChannelConfigurable('SYSTEM_ALERT', 'inApp')).toBe(false)
  })
})
