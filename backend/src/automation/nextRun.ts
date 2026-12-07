// ─────────────────────────────────────────────────────────────
// Prochaine exécution prévue d'une tâche planifiée, pour l'écran de suivi.
// Mêmes formats que scheduler.ts#shouldRunNow, en heure de Paris :
// "HH:MM", "daily HH:MM", "monday:HH:MM", "* * * * *", "*/N * * * *".
// ─────────────────────────────────────────────────────────────

import { parisParts, parisWallTimeToDate } from './jobs/crmParisTime.js'

const WEEKDAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']

/** Instant de la prochaine exécution prévue (strictement après `now`), ou null si l'horaire n'est pas planifié. */
export function nextScheduledRun(schedule: string | undefined, now: Date = new Date()): Date | null {
  if (!schedule) return null

  const everyMinute = schedule.match(/^\*(?:\/(\d{1,2}))?\s+\*\s+\*\s+\*\s+\*$/)
  if (everyMinute) {
    const step = Math.max(1, Number(everyMinute[1] || 1))
    // Le décalage de Paris sur UTC est d'heures entières : les minutes coïncident.
    const minuteStart = Math.floor(now.getTime() / 60_000) * 60_000
    const minute = new Date(minuteStart).getUTCMinutes()
    const ahead = step - (minute % step) || step
    return new Date(minuteStart + ahead * 60_000)
  }

  const weekly = schedule.match(/^([a-z]+):(\d{2}):(\d{2})$/i)
  const daily = /^(?:daily )?(\d{2}):(\d{2})$/.exec(schedule)
  let targetDay: number | null = null
  let hour: number
  let minute: number
  if (weekly && WEEKDAYS.includes(weekly[1].toLowerCase())) {
    targetDay = WEEKDAYS.indexOf(weekly[1].toLowerCase())
    hour = Number(weekly[2])
    minute = Number(weekly[3])
  } else if (daily) {
    hour = Number(daily[1])
    minute = Number(daily[2])
  } else {
    return null
  }
  if (hour > 23 || minute > 59) return null

  const today = parisParts(now)
  for (let offset = 0; offset <= 7; offset++) {
    const day = new Date(Date.UTC(today.year, today.month - 1, today.day + offset))
    if (targetDay !== null && day.getUTCDay() !== targetDay) continue
    const at = parisWallTimeToDate(day.getUTCFullYear(), day.getUTCMonth() + 1, day.getUTCDate(), hour * 60 + minute)
    if (at.getTime() > now.getTime()) return at
  }
  return null
}
