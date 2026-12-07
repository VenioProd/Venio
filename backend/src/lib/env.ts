import { z } from 'zod'
import { resolveAppUrl } from './appUrls.js'

/**
 * Validation des variables d'environnement au démarrage (audit EXP-06).
 *
 * Avant : seule MONGODB_URI était contrôlée ; les autres variables étaient
 * lues à l'usage, si bien qu'une clé absente ou mal formée ne se révélait qu'à
 * la première opération concernée (chiffrement, lien d'email, Sentry…).
 *
 * Trois niveaux :
 *  - obligatoires partout : MONGODB_URI ;
 *  - obligatoires en production : secret de chiffrement/signature
 *    (CREDENTIALS_KEY, ou JWT_SECRET en repli), ENCRYPTION_KEY, URL publique
 *    (PUBLIC_APP_URL ou une ancienne variable de repli, voir appUrls.ts) ;
 *  - facultatives : format vérifié quand elles sont définies, valeur par défaut
 *    documentée ici et dans backend/.env.example. Le code qui les lit garde son
 *    propre défaut, identique.
 *
 * Toutes les erreurs sont rassemblées dans un seul message, pour corriger la
 * configuration en une fois.
 */

const PLACEHOLDERS = new Set(['change_me', 'changeme', 'xxx', 'secret'])
/** Formats invalides bloquants : `new URL(SENTRY_DSN)` plante au chargement, une clé mal formée casse le chiffrement. */
const FATAL_FORMAT = new Set(['PORT', 'SENTRY_DSN', 'ENCRYPTION_KEY'])

const optionalString = z.string().trim().optional()
const integer = (min: number, max = Number.MAX_SAFE_INTEGER) =>
  z
    .string()
    .trim()
    .regex(/^\d+$/, 'entier attendu')
    .refine((value) => Number(value) >= min && Number(value) <= max, `entre ${min} et ${max}`)
    .optional()
const booleanFlag = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(z.enum(['true', 'false']))
  .optional()
const httpUrl = z
  .string()
  .trim()
  .refine((value) => {
    try {
      return ['http:', 'https:'].includes(new URL(value).protocol)
    } catch {
      return false
    }
  }, 'URL http(s) attendue')
  .optional()

/** Variables facultatives : format contrôlé si présentes, défaut entre parenthèses. */
const optionalSchema = z.object({
  PORT: integer(1, 65535).describe('Port HTTP (3000)'),
  NODE_ENV: optionalString.describe('Environnement : production active les contrôles obligatoires (development)'),
  LOG_LEVEL: z
    .enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent'])
    .optional()
    .describe('Niveau pino (info en production, debug sinon)'),
  CORS_ORIGIN: optionalString.describe('Origines CORS, séparées par des virgules (http://localhost:5001)'),
  SENTRY_DSN: httpUrl.describe('DSN Sentry (désactivé si absent ; attendu en production)'),
  SENTRY_ENV: optionalString.describe('Environnement Sentry (NODE_ENV)'),
  SENTRY_RELEASE: optionalString.describe('Version Sentry (VENIO_BUILD_SHA)'),
  MFA_ENABLED: booleanFlag.describe('2FA obligatoire pour les rôles privilégiés (false)'),
  MFA_GRACE_PERIOD_DAYS: integer(1, 365).describe('Délai d’enrôlement 2FA en jours (7)'),
  SHUTDOWN_TIMEOUT_MS: integer(1000, 120_000).describe('Délai d’arrêt propre en ms (30000)'),
  SMTP_HOST: optionalString.describe('Serveur SMTP (envois désactivés si absent)'),
  SMTP_PORT: integer(1, 65535).describe('Port SMTP (587)'),
  BACKUP_DIR: optionalString.describe('Dossier des sauvegardes (/app/backups)'),
  MAX_BACKUPS: integer(1, 365).describe('Nombre de sauvegardes conservées (7)'),
  ACCOUNTING_LOCK_VALIDATED_AFTER_DAYS: integer(0, 3650).describe(
    'Verrouillage auto des écritures en jours (30, 0 = désactivé)',
  ),
  AUDIT_LOG_RETENTION_DAYS: integer(0, 3650).describe(
    'Conservation du journal d’audit en jours (0 ou absente = illimitée)',
  ),
  FACTUR_X_ENABLED: booleanFlag.describe('XML Factur-X dans les PDF de facture (false)'),
  ENCRYPTION_KEY: z
    .string()
    .trim()
    .regex(/^[0-9a-fA-F]{64}$/, '64 caractères hexadécimaux attendus (32 octets)')
    .optional()
    .describe('Clé AES-256 du coffre d’accès outils'),
  NEXTCLOUD_URL: httpUrl.describe('Nextcloud (dossiers clients désactivés si absent)'),
  TELEPHONY_PUBLIC_URL: httpUrl.describe('Origine publique appelée par Twilio (téléphonie désactivée si absente)'),
})

export type EnvCheck = { errors: string[]; warnings: string[]; features: Record<string, boolean> }

function isSet(value: string | undefined): value is string {
  return typeof value === 'string' && value.trim() !== ''
}

/** Contrôle sans effet de bord : renvoie erreurs bloquantes, avertissements et fonctionnalités actives. */
export function checkEnv(env: NodeJS.ProcessEnv = process.env): EnvCheck {
  const errors: string[] = []
  const warnings: string[] = []
  const production = env.NODE_ENV === 'production'

  if (!isSet(env.MONGODB_URI)) errors.push('MONGODB_URI est obligatoire (URI de connexion MongoDB).')

  // Une variable vide (`SENTRY_DSN=` dans un .env) vaut absente, comme pour le code qui la lit.
  const present = Object.fromEntries(Object.entries(env).filter(([, value]) => isSet(value)))
  const parsed = optionalSchema.safeParse(present)
  if (!parsed.success) {
    const seen = new Set<string>()
    for (const issue of parsed.error.issues) {
      const name = String(issue.path[0])
      // Un seul message par variable, même si plusieurs règles échouent.
      if (seen.has(name)) continue
      seen.add(name)
      // Valeur qui ferait planter le processus ou un chiffrement : bloquant.
      // Les autres sont ignorées par le code qui les lit (défaut appliqué) : avertissement.
      if (FATAL_FORMAT.has(name)) errors.push(`${name} : ${issue.message}.`)
      else warnings.push(`${name} ignorée (${issue.message}) : valeur par défaut appliquée.`)
    }
  }

  if (production) {
    const secret = env.CREDENTIALS_KEY?.trim() || env.JWT_SECRET?.trim()
    if (!secret) {
      errors.push(
        'CREDENTIALS_KEY (ou JWT_SECRET, ancien nom) est obligatoire en production : chiffrement des identifiants et signature des liens.',
      )
    } else if (PLACEHOLDERS.has(secret.toLowerCase())) {
      errors.push('CREDENTIALS_KEY / JWT_SECRET porte encore la valeur d’exemple : définir un secret aléatoire.')
    }
    if (!isSet(env.ENCRYPTION_KEY)) {
      errors.push(
        'ENCRYPTION_KEY est obligatoire en production (64 caractères hexadécimaux) : coffre des accès outils.',
      )
    }
    if (!resolveAppUrl(env)) {
      errors.push(
        'PUBLIC_APP_URL est obligatoire en production (ex. https://venio.paris) : les liens des emails en dépendent.',
      )
    }
    if (!isSet(env.SENTRY_DSN)) {
      warnings.push('SENTRY_DSN absent en production : aucune alerte d’erreur ne sera envoyée.')
    }
  }

  if (isSet(env.VAPID_PUBLIC_KEY) !== isSet(env.VAPID_PRIVATE_KEY)) {
    warnings.push('VAPID_PUBLIC_KEY et VAPID_PRIVATE_KEY vont de pair : notifications push désactivées.')
  }
  if (isSet(env.STRIPE_SECRET_KEY) && !isSet(env.STRIPE_WEBHOOK_SECRET)) {
    warnings.push('STRIPE_SECRET_KEY sans STRIPE_WEBHOOK_SECRET : les paiements ne seront pas confirmés.')
  }

  const features = {
    sentry: isSet(env.SENTRY_DSN),
    email: isSet(env.SMTP_HOST),
    stripe: isSet(env.STRIPE_SECRET_KEY) && isSet(env.STRIPE_WEBHOOK_SECRET),
    webPush: isSet(env.VAPID_PUBLIC_KEY) && isSet(env.VAPID_PRIVATE_KEY),
    nextcloud: isSet(env.NEXTCLOUD_URL),
    telephony: isSet(env.TWILIO_ACCOUNT_SID) && isSet(env.TELEPHONY_PUBLIC_URL),
    callAnalysis: isSet(env.ANTHROPIC_API_KEY),
    transcription: isSet(env.ASSEMBLYAI_API_KEY),
    mfaEnforced: env.MFA_ENABLED?.trim().toLowerCase() === 'true',
  }
  return { errors, warnings, features }
}

export class EnvValidationError extends Error {
  constructor(public readonly problems: string[]) {
    super(`Configuration invalide, démarrage refusé :\n${problems.map((p) => `  - ${p}`).join('\n')}`)
    this.name = 'EnvValidationError'
  }
}

/** Lève une erreur unique et lisible si la configuration empêche de démarrer. */
export function validateEnv(
  env: NodeJS.ProcessEnv = process.env,
  log: { warn: (message: string) => void; info: (message: string) => void } = console,
): EnvCheck {
  const result = checkEnv(env)
  if (result.errors.length > 0) throw new EnvValidationError(result.errors)
  for (const warning of result.warnings) log.warn(`[config] ${warning}`)
  const active = Object.entries(result.features)
    .map(([name, on]) => `${name}=${on ? 'oui' : 'non'}`)
    .join(' ')
  log.info(`[config] Fonctionnalités : ${active}`)
  return result
}
