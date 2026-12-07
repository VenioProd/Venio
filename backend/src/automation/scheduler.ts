// ─────────────────────────────────────────────────────────────
// Automation Scheduler — runs registered cron automations
// ─────────────────────────────────────────────────────────────

import { getCronAutomations } from './registry.js'
import { runAutomation, buildContext } from './engine.js'
import logger from '../lib/logger.js'
import { reportJobFailure } from '../lib/observability.js'
import { parisDateKey, parisParts } from './jobs/crmParisTime.js'

let intervalId: ReturnType<typeof setInterval> | null = null
const attemptedOn = new Map<string, string>()
const CHECK_INTERVAL_MS = 60_000 // 60 seconds
let lastTickAt: string | null = null
let lastFailureAt: string | null = null

/**
 * Parse schedule string and check if it should run now.
 * Supports: "HH:MM", "monday:HH:MM", "daily HH:MM", "* * * * *", "*\/N * * * *"
 *
 * Les heures et les jours s'entendent en heure de Paris (Europe/Paris, heure
 * d'été comprise), quel que soit le fuseau du serveur (UTC en production).
 */
export function shouldRunNow(schedule: string | undefined, now: Date): boolean {
  if (!schedule) return false

  // Expressions cron à la minute : le tick du scheduler étant de 60 s, une
  // expression "* * * * *" est due à chaque passage, "*/N" une minute sur N.
  const everyMinute = schedule.match(/^\*(?:\/(\d{1,2}))?\s+\*\s+\*\s+\*\s+\*$/)
  if (everyMinute) {
    const step = Number(everyMinute[1] || 1)
    if (!Number.isFinite(step) || step <= 1) return true
    return parisParts(now).minute % step === 0
  }

  const paris = parisParts(now)
  const hours = paris.hour
  const minutes = paris.minute
  const due = (time: string) => {
    const [hour, minute] = time.split(':').map(Number)
    const elapsed = hours * 60 + minutes - (hour * 60 + minute)
    return hour < 24 && minute < 60 && elapsed >= 0 && elapsed <= 120
  }

  // "monday:07:00" format
  const dayMatch = schedule.match(/^(monday|tuesday|wednesday|thursday|friday|saturday|sunday):(\d{2}:\d{2})$/i)
  if (dayMatch) {
    const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']
    const targetDay = dayNames.indexOf(dayMatch[1].toLowerCase())
    if (paris.weekday !== targetDay) return false
    return due(dayMatch[2])
  }

  // "HH:MM" format (daily)
  const daily = /^(?:daily )?(\d{2}:\d{2})$/.exec(schedule)
  if (daily) {
    return due(daily[1])
  }

  return false
}

/** Horaire à heure fixe (« 08:00 », « monday:08:00 ») : une tentative par jour suffit. */
function isFixedTime(schedule: string | undefined): boolean {
  return !!schedule && /^(?:(?:daily )|(?:[a-z]+:))?\d{2}:\d{2}$/i.test(schedule)
}

// Tâches en cours dans ce processus : une tâche encore en cours n'est pas
// relancée par le passage suivant (un passage peut durer plus de 60 s, ou
// une tâche « toutes les minutes » déborder sur la minute suivante).
const runningJobs = new Set<string>()

/** Clés des tâches planifiées en cours d'exécution dans ce processus. */
export function getRunningScheduledJobs(): string[] {
  return [...runningJobs]
}

/**
 * Run all cron automations that are scheduled for the current time.
 * Exporté pour les tests ; en production, appelé chaque minute par startAutomationScheduler.
 */
export async function runSchedulerTick(now: Date = new Date()): Promise<void> {
  lastTickAt = new Date().toISOString()
  const cronJobs = getCronAutomations()

  // La fenêtre de rattrapage dure deux heures : chaque tâche à heure fixe n'est tentée
  // qu'une fois par jour dans ce processus ; le verrou en base couvre les redémarrages.
  // Les expressions « toutes les N minutes » sont tentées à chaque passage dû.
  const day = parisDateKey(now)
  const dueJobs = cronJobs.filter(
    (job) =>
      shouldRunNow(job.schedule, now) &&
      !runningJobs.has(job.key) &&
      !(isFixedTime(job.schedule) && attemptedOn.get(job.key) === day),
  )
  for (const job of dueJobs) {
    runningJobs.add(job.key)
    if (isFixedTime(job.schedule)) attemptedOn.set(job.key, day)
  }

  if (dueJobs.length === 0) return

  logger.info(`[AUTOMATION SCHEDULER] ${dueJobs.length} job(s) due at ${now.toLocaleTimeString('fr-FR')}`)

  // Run all due jobs concurrently
  const results = await Promise.allSettled(
    dueJobs.map(async (job) => {
      try {
        const ctx = buildContext()
        const result = await runAutomation(job, ctx)
        return { key: job.key, ...result }
      } finally {
        runningJobs.delete(job.key)
      }
    }),
  )

  for (const [index, r] of results.entries()) {
    if (r.status === 'fulfilled') {
      const { key, status, reason } = r.value
      // Verrou tenu par une exécution en cours ailleurs (autre instance, ou exécution
      // interrompue dont le bail court encore) : on retentera au prochain passage,
      // ce qui permet de reprendre une tâche interrompue dans la fenêtre de rattrapage.
      if (reason === 'LOCK_RUNNING') attemptedOn.delete(key)
      if (status !== 'SKIPPED') {
        logger.info(`[AUTOMATION SCHEDULER] ${key}: ${status}`)
      }
    } else {
      lastFailureAt = new Date().toISOString()
      reportJobFailure(dueJobs[index]!.key, r.reason)
    }
  }
}

/**
 * Start the automation scheduler.
 */
export function startAutomationScheduler(): void {
  if (intervalId) {
    logger.warn('[AUTOMATION SCHEDULER] Already running')
    return
  }

  logger.info('[AUTOMATION SCHEDULER] Starting (check every 60s)')
  intervalId = setInterval(() => {
    runSchedulerTick().catch((err) => reportJobFailure('automation.scheduler', err))
  }, CHECK_INTERVAL_MS)

  // Run once immediately
  runSchedulerTick().catch((err) => reportJobFailure('automation.scheduler', err))
}

/**
 * Stop the automation scheduler.
 */
export function stopAutomationScheduler(): void {
  if (intervalId) {
    clearInterval(intervalId)
    intervalId = null
    logger.info('[AUTOMATION SCHEDULER] Stopped')
  }
}

/** Minimal, secret-free runtime information for the admin health endpoint. */
export function getAutomationSchedulerHealth(): {
  running: boolean
  lastTickAt: string | null
  lastFailureAt: string | null
} {
  return { running: intervalId !== null, lastTickAt, lastFailureAt }
}
