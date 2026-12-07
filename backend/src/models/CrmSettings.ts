import { DEFAULT_CALL_COUNTRIES } from '../lib/telephony/countries.js'
import mongoose, { Model } from 'mongoose'
import type { ICrmSettings } from '../types/models/index.js'
import { DEFAULT_CALL_ANALYSIS_SETTINGS } from '../lib/callAnalysis/heat.js'
import { DEFAULT_CALL_SCRIPT_REPORT_SETTINGS } from '../lib/callScriptReport/settings.js'

/** Logiciels proposés au départ pour `currentSoftware` ; la liste se modifie ensuite dans les réglages du CRM. */
export const DEFAULT_SOFTWARE_OPTIONS = [
  'Net-Yparéo',
  'Edusign',
  'Aurion',
  'Gesform',
  'Moodle',
  'Pronote',
  'Digiforma',
  'Hyperplanning',
  'Eklore',
  'Wigor',
  'EcoleDirecte',
  'Dendreo',
  'Blackboard',
  'MyScol',
  '360Learning',
  'Autre',
]

export const DEFAULT_RECORDING_NOTICE =
  'Cet appel est enregistré et transcrit pour le suivi de votre demande. Vous pouvez vous y opposer à tout moment.'

interface CrmSettingsModel extends Model<ICrmSettings> {
  getSettings(): Promise<ICrmSettings>
  updateSettings(updates: Partial<ICrmSettings>): Promise<ICrmSettings>
}

/**
 * CRM Settings - Singleton document for CRM automation configuration
 * There should only be one document in this collection
 */
const crmSettingsSchema = new mongoose.Schema<ICrmSettings, CrmSettingsModel>(
  {
    // ═══════════════════════════════════════════════════════════════
    // ASSIGNMENT AUTOMATIONS
    // ═══════════════════════════════════════════════════════════════
    callOutcomes: {
      type: [
        {
          _id: false,
          value: { type: String, required: true },
          fr: { type: String, required: true },
          en: { type: String, required: true },
          effect: {
            type: String,
            enum: ['NONE', 'VOICEMAIL', 'CALLBACK', 'MEETING', 'LOST', 'WRONG_NUMBER', 'WRONG_CONTACT', 'DO_NOT_CALL'],
            required: true,
          },
          reached: { type: Boolean, required: true },
          retryAfterMinutes: { type: Number, default: null },
        },
      ],
      default: [
        {
          value: 'NO_ANSWER',
          fr: 'Sans réponse',
          en: 'No answer',
          effect: 'NONE',
          reached: false,
          retryAfterMinutes: 240,
        },
        {
          value: 'VOICEMAIL',
          fr: 'Messagerie',
          en: 'Voicemail',
          effect: 'VOICEMAIL',
          reached: false,
          retryAfterMinutes: 1440,
        },
        {
          value: 'CALLBACK',
          fr: 'À rappeler',
          en: 'Callback',
          effect: 'CALLBACK',
          reached: true,
          retryAfterMinutes: null,
        },
        {
          value: 'MEETING_BOOKED',
          fr: 'Rendez-vous pris',
          en: 'Meeting booked',
          effect: 'MEETING',
          reached: true,
          retryAfterMinutes: null,
        },
        {
          value: 'NOT_INTERESTED',
          fr: 'Pas intéressé',
          en: 'Not interested',
          effect: 'LOST',
          reached: true,
          retryAfterMinutes: null,
        },
        {
          value: 'GATEKEEPER',
          fr: 'Barrage du standard',
          en: 'Gatekeeper',
          effect: 'NONE',
          reached: false,
          retryAfterMinutes: 1440,
        },
        {
          value: 'WRONG_CONTACT',
          fr: 'Mauvais interlocuteur',
          en: 'Wrong person',
          effect: 'WRONG_CONTACT',
          reached: false,
          retryAfterMinutes: null,
        },
        {
          value: 'WRONG_NUMBER',
          fr: 'Mauvais numéro',
          en: 'Wrong number',
          effect: 'WRONG_NUMBER',
          reached: false,
          retryAfterMinutes: null,
        },
        {
          value: 'DO_NOT_CALL',
          fr: 'Ne plus appeler',
          en: 'Do not call',
          effect: 'DO_NOT_CALL',
          reached: true,
          retryAfterMinutes: null,
        },
      ],
    },
    callScriptTags: { type: [String], default: ['DEFAULT'] },
    callDefaultRegion: { type: String, default: 'FR' },
    // Téléphonie (lot A) : appliquées par le serveur au lancement et à la mise en relation.
    telephony: {
      // Lot P : la plage s'entend dans le fuseau du prospect (déduit de son numéro), plus dans un fuseau unique.
      callingHours: {
        // 0 = dimanche … 6 = samedi.
        days: { type: [{ type: Number, min: 0, max: 6 }], default: [1, 2, 3, 4, 5] },
        start: { type: String, default: '09:00', match: /^([01]\d|2[0-3]):[0-5]\d$/ },
        end: { type: String, default: '18:30', match: /^([01]\d|2[0-3]):[0-5]\d$/ },
      },
      // Tentatives par numéro et par jour local du prospect, tous commerciaux confondus.
      attemptCapPerDay: { type: Number, default: 2, min: 1, max: 20 },
      // Lot P : plafond sur une fenêtre glissante, puis la fiche passe « non joignable ».
      attemptWindow: {
        days: { type: Number, default: 14, min: 1, max: 60 },
        max: { type: Number, default: 6, min: 1, max: 100 },
      },
      // Lot P : pays appelables (défaut : `DEFAULT_CALL_COUNTRIES`).
      countries: {
        type: [
          {
            _id: false,
            code: { type: String, required: true, match: /^[A-Z]{2}$/ },
            enabled: { type: Boolean, default: false },
            defaultCallerId: { type: Boolean, default: false },
          },
        ],
        default: () => DEFAULT_CALL_COUNTRIES.map((rule) => ({ ...rule })),
      },
      // Composition enchaînée et détection de messagerie (vague 4, lot I).
      dialer: {
        voicemailDetection: { type: Boolean, default: true },
        // Aperçu : la fiche s'affiche, l'appel part après ce délai (0 = au clic seulement).
        previewDelaySec: { type: Number, default: 10, min: 0, max: 120 },
        // Power dialer : délai entre la saisie du résultat et l'appel suivant.
        powerDelaySec: { type: Number, default: 3, min: 0, max: 60 },
      },
    },
    roundRobinEnabled: { type: Boolean, default: true },

    // ═══════════════════════════════════════════════════════════════
    // QUALIFICATION AUTOMATIONS
    // ═══════════════════════════════════════════════════════════════
    autoQualifyEnabled: { type: Boolean, default: true },

    // ═══════════════════════════════════════════════════════════════
    // STATUS CHANGE AUTOMATIONS
    // ═══════════════════════════════════════════════════════════════
    autoLastContactOnContacted: { type: Boolean, default: true },
    autoNextActionOnDemo: { type: Boolean, default: true },
    demoFollowUpDays: { type: Number, default: 1 },
    autoNextActionOnProposal: { type: Boolean, default: true },
    proposalFollowUpDays: { type: Number, default: 3 },
    clearNextActionOnClose: { type: Boolean, default: true },

    // ═══════════════════════════════════════════════════════════════
    // NOTIFICATION AUTOMATIONS
    // ═══════════════════════════════════════════════════════════════
    emailOnAssignment: { type: Boolean, default: true },
    activityLogging: { type: Boolean, default: true },

    // ═══════════════════════════════════════════════════════════════
    // COLD LEAD ALERTS
    // ═══════════════════════════════════════════════════════════════
    coldLeadAlertEnabled: { type: Boolean, default: true },
    coldLeadThresholdDays: { type: Number, default: 7 },
    coldLeadEmailEnabled: { type: Boolean, default: false },

    // ═══════════════════════════════════════════════════════════════
    // OVERDUE ACTION ALERTS
    // ═══════════════════════════════════════════════════════════════
    overdueAlertEnabled: { type: Boolean, default: true },
    dailyOverdueEmailEnabled: { type: Boolean, default: false },
    dailyOverdueEmailTime: { type: String, default: '08:00' }, // HH:mm format

    // ═══════════════════════════════════════════════════════════════
    // STALE LEAD ALERTS
    // ═══════════════════════════════════════════════════════════════
    staleLeadAlertEnabled: { type: Boolean, default: true },
    staleLeadThresholdDays: { type: Number, default: 14 },

    // ═══════════════════════════════════════════════════════════════
    // ESCALATION / INACTIVITY
    // ═══════════════════════════════════════════════════════════════
    escalationEnabled: { type: Boolean, default: false },
    escalationThresholdDays: { type: Number, default: 10 },
    escalationAction: {
      type: String,
      enum: ['NOTIFY_MANAGER', 'REASSIGN', 'BOTH'],
      default: 'NOTIFY_MANAGER',
    },
    escalationManagerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },

    // ═══════════════════════════════════════════════════════════════
    // COMMERCIAUX EXTERNES
    // ═══════════════════════════════════════════════════════════════
    // Reçoit les dossiers « prêts à closer ». Vide : les super-admins.
    defaultCloserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },

    // ═══════════════════════════════════════════════════════════════
    // MOTIFS DE PERTE
    // ═══════════════════════════════════════════════════════════════
    lostReasons: {
      type: [String],
      default: ['Prix', 'Délai', 'Concurrent', 'Sans réponse', 'Hors cible', 'Projet annulé'],
    },

    // ═══════════════════════════════════════════════════════════════
    // LOGICIELS EN PLACE (prospection des écoles)
    // ═══════════════════════════════════════════════════════════════
    softwareOptions: {
      type: [String],
      default: [...DEFAULT_SOFTWARE_OPTIONS],
    },

    // ═══════════════════════════════════════════════════════════════
    // LEAD SCORING
    // ═══════════════════════════════════════════════════════════════
    scoringEnabled: { type: Boolean, default: false },
    scoringWeights: {
      budgetHigh: { type: Number, default: 30 }, // budget > 10000
      budgetMedium: { type: Number, default: 15 }, // budget 1000-10000
      budgetLow: { type: Number, default: 5 }, // budget < 1000
      sourceReferral: { type: Number, default: 25 },
      sourceAds: { type: Number, default: 15 },
      sourceOther: { type: Number, default: 10 },
      priorityUrgent: { type: Number, default: 20 },
      priorityHigh: { type: Number, default: 15 },
      priorityNormal: { type: Number, default: 5 },
      hasEmail: { type: Number, default: 10 },
      hasPhone: { type: Number, default: 10 },
    },

    // ═══════════════════════════════════════════════════════════════
    // DUPLICATE DETECTION
    // ═══════════════════════════════════════════════════════════════
    duplicateDetectionEnabled: { type: Boolean, default: true },
    duplicateCheckEmail: { type: Boolean, default: true },
    duplicateCheckCompany: { type: Boolean, default: true },
    duplicateCheckPhone: { type: Boolean, default: false },
    // Refuse (409) la création d'un lead qui a des doublons probables ; sinon la réponse les signale seulement.
    duplicateBlockOnCreate: { type: Boolean, default: false },

    // ═══════════════════════════════════════════════════════════════
    // PROPOSAL REMINDER
    // ═══════════════════════════════════════════════════════════════
    proposalReminderEnabled: { type: Boolean, default: false },
    proposalReminderDays: { type: Number, default: 7 }, // Days before reminder

    // ═══════════════════════════════════════════════════════════════
    // WEEKLY REPORT
    // ═══════════════════════════════════════════════════════════════
    weeklyReportEnabled: { type: Boolean, default: false },
    weeklyReportDay: { type: Number, default: 1 }, // 0=Sunday, 1=Monday, etc.
    weeklyReportTime: { type: String, default: '09:00' },
    weeklyReportRecipients: [{ type: String }], // Email addresses

    // ═══════════════════════════════════════════════════════════════
    // PROJECT / BILLING / TASK AUTOMATIONS
    // ═══════════════════════════════════════════════════════════════
    invoiceRemindersEnabled: { type: Boolean, default: true },
    taskRemindersEnabled: { type: Boolean, default: true },
    projectNotificationsEnabled: { type: Boolean, default: true },
    briefRemindersEnabled: { type: Boolean, default: true },
    clientHealthAutoUpdate: { type: Boolean, default: true },
    invoiceReminderDays: { type: Number, default: 7 }, // Days after due date to send reminder

    // ═══════════════════════════════════════════════════════════════
    // RGPD : CONSERVATION DES DONNÉES (chantier 3D)
    // ═══════════════════════════════════════════════════════════════
    // Durée sans interaction ni modification au-delà de laquelle un lead non gagné est anonymisé.
    retentionMonths: { type: Number, default: 36, min: 6, max: 120 },
    // Tant qu'il est faux, la purge quotidienne ne fait que compter (simulation). Activable par un SUPER_ADMIN seul.
    retentionPurgeEnabled: { type: Boolean, default: false },
    // Appels plus anciens : numéro neutralisé et audio encore conservé mis à échéance (même interrupteur).
    callRetentionMonths: { type: Number, default: 24, min: 6, max: 120 },

    // ═══════════════════════════════════════════════════════════════
    // TRANSCRIPTION DES APPELS (poste d'appel, lot C)
    // ═══════════════════════════════════════════════════════════════
    // Sans ASSEMBLYAI_API_KEY, une demande donne un transcript SKIPPED quel que soit ce réglage.
    callTranscription: {
      enabled: { type: Boolean, default: true },
      language: { type: String, default: 'fr', trim: true, lowercase: true, match: /^[a-z]{2}(_[a-z]{2})?$/ },
      retentionMonths: { type: Number, default: 12, min: 1, max: 36 },
      // Transcription en direct pendant l'appel (lot J), texte éphémère : désactivée par défaut.
      live: { type: Boolean, default: false },
    },

    // ═══════════════════════════════════════════════════════════════
    // ANALYSE D'APPEL (lot D) — inopérante sans ANTHROPIC_API_KEY
    // ═══════════════════════════════════════════════════════════════
    // Grille contrôlée par heatGridError (lib/callAnalysis/heat) ; une grille invalide retombe sur celle de départ.
    callAnalysis: {
      type: new mongoose.Schema(
        {
          enabled: { type: Boolean, default: true },
          heatGrid: {
            criteria: {
              type: [
                {
                  _id: false,
                  key: { type: String, required: true, maxlength: 40 },
                  label: { type: String, required: true, maxlength: 80 },
                  max: { type: Number, required: true, min: -100, max: 100 },
                  description: { type: String, default: '', maxlength: 300 },
                },
              ],
              default: () => DEFAULT_CALL_ANALYSIS_SETTINGS.heatGrid.criteria.map((criterion) => ({ ...criterion })),
            },
            thresholds: {
              tiede: {
                type: Number,
                default: DEFAULT_CALL_ANALYSIS_SETTINGS.heatGrid.thresholds.tiede,
                min: 1,
                max: 100,
              },
              chaud: {
                type: Number,
                default: DEFAULT_CALL_ANALYSIS_SETTINGS.heatGrid.thresholds.chaud,
                min: 1,
                max: 100,
              },
              tresChaud: {
                type: Number,
                default: DEFAULT_CALL_ANALYSIS_SETTINGS.heatGrid.thresholds.tresChaud,
                min: 1,
                max: 100,
              },
            },
          },
          // Analyses et transcripts : un an au plus (doctrine CNIL sur les documents d'analyse).
          retentionMonths: { type: Number, default: 12, min: 1, max: 12 },
        },
        { _id: false },
      ),
      default: () => ({}),
    },

    // ═══════════════════════════════════════════════════════════════
    // ENREGISTREMENT DES APPELS (vague 2, lot F1)
    // ═══════════════════════════════════════════════════════════════
    // Audio supprimé chez l'opérateur une fois le transcript obtenu, sauf si keepAudioDays > 0.
    callRecording: {
      enabled: { type: Boolean, default: true },
      notice: {
        enabled: { type: Boolean, default: true },
        text: { type: String, default: DEFAULT_RECORDING_NOTICE, trim: true, maxlength: 300 },
      },
      keepAudioDays: { type: Number, default: 0, min: 0, max: 180 },
    },

    // ═══════════════════════════════════════════════════════════════
    // RAPPORT HEBDOMADAIRE DES SCRIPTS (vague 4, lot K) — contrôlé par validateScriptReportSettings
    // ═══════════════════════════════════════════════════════════════
    callScriptReport: {
      enabled: { type: Boolean, default: DEFAULT_CALL_SCRIPT_REPORT_SETTINGS.enabled },
      day: { type: Number, default: DEFAULT_CALL_SCRIPT_REPORT_SETTINGS.day, min: 0, max: 6 },
      emailAuthors: { type: Boolean, default: DEFAULT_CALL_SCRIPT_REPORT_SETTINGS.emailAuthors },
      recipients: { type: [String], default: [] },
      model: { type: String, default: DEFAULT_CALL_SCRIPT_REPORT_SETTINGS.model, trim: true, maxlength: 64 },
      maxInputTokens: {
        type: Number,
        default: DEFAULT_CALL_SCRIPT_REPORT_SETTINGS.maxInputTokens,
        min: 5000,
        max: 200000,
      },
      targetConversionRate: {
        type: Number,
        default: DEFAULT_CALL_SCRIPT_REPORT_SETTINGS.targetConversionRate,
        min: 1,
        max: 100,
      },
    },
  },
  { timestamps: true },
)

// ─────────────────────────────────────────────────────────────
// Cache mémoire des réglages (audit perf B7).
//
// getSettings() est appelé par ~60 chemins (routes CRM, poste d'appel,
// planificateur chaque minute) : il relisait et hydratait à chaque fois un
// document au schéma de ~400 lignes. Les lectures passent désormais par un
// cache court (une seule instance web en production), invalidé par toute
// écriture faite via Mongoose sur cette collection (hooks ci-dessous).
// Chaque appel reçoit sa propre copie : un appelant qui modifie l'objet ne
// touche ni le cache ni les autres appelants.
// ─────────────────────────────────────────────────────────────

const DEFAULT_CACHE_TTL_MS = 30_000

function cacheTtlMs(): number {
  const raw = process.env.CRM_SETTINGS_CACHE_TTL_MS
  if (raw !== undefined && raw !== '') {
    const value = Number(raw)
    return Number.isFinite(value) && value >= 0 ? value : DEFAULT_CACHE_TTL_MS
  }
  // Les tests écrivent souvent la collection sans passer par Mongoose
  // (clearDb) : pas de cache par défaut, sauf s'ils l'activent explicitement.
  return process.env.NODE_ENV === 'test' ? 0 : DEFAULT_CACHE_TTL_MS
}

type SettingsObject = Record<string, unknown>

let cached: { value: SettingsObject; expiresAt: number } | null = null
/** Incrémenté à chaque écriture : une lecture commencée avant n'alimente pas le cache. */
let generation = 0
let inflight: { generation: number; promise: Promise<SettingsObject> } | null = null

/** Vide le cache (écriture hors Mongoose, tests). */
export function invalidateCrmSettingsCache(): void {
  generation += 1
  cached = null
  inflight = null
}

/** Copie profonde des objets et tableaux ; ObjectId et autres valeurs immuables sont partagés. */
function cloneSettings<T>(value: T): T {
  if (Array.isArray(value)) return value.map((item) => cloneSettings(item)) as T
  if (value instanceof Date) return new Date(value.getTime()) as T
  if (value && typeof value === 'object' && Object.getPrototypeOf(value) === Object.prototype) {
    const out: SettingsObject = {}
    for (const [key, item] of Object.entries(value)) out[key] = cloneSettings(item)
    return out as T
  }
  return value
}

async function readSettings(model: CrmSettingsModel): Promise<SettingsObject> {
  let raw: SettingsObject | null = await model.findOne().lean<SettingsObject>()
  if (!raw) {
    try {
      raw = (await model.create({})).toObject() as unknown as SettingsObject
    } catch (err) {
      // Deux premières lectures simultanées : l'autre a créé le document.
      raw = await model.findOne().lean<SettingsObject>()
      if (!raw) throw err
    }
  }
  // lean() ne pose pas les valeurs par défaut des champs ajoutés au schéma
  // après la création du document : on les applique ici, une fois par lecture
  // en base, et non à chaque appel.
  return model.hydrate(raw).toObject() as unknown as SettingsObject
}

/**
 * Réglages du CRM (document unique, créé au besoin), en lecture seule : un
 * objet simple, pas un document Mongoose. Pour écrire : updateSettings ou une
 * mise à jour Mongoose de la collection (qui invalide le cache).
 */
crmSettingsSchema.statics.getSettings = async function (this: CrmSettingsModel) {
  const ttl = cacheTtlMs()
  if (ttl > 0 && cached && cached.expiresAt > Date.now()) return cloneSettings(cached.value)

  if (!inflight || inflight.generation !== generation) {
    const startedAt = generation
    const promise = readSettings(this).then((value) => {
      if (ttl > 0 && startedAt === generation) cached = { value, expiresAt: Date.now() + ttl }
      return value
    })
    inflight = { generation: startedAt, promise }
    promise
      .finally(() => {
        if (inflight?.promise === promise) inflight = null
      })
      .catch(() => {})
  }
  return cloneSettings(await inflight.promise)
}

/**
 * Update settings (upsert)
 */
crmSettingsSchema.statics.updateSettings = async function (updates: Partial<ICrmSettings>) {
  const settings = await this.findOneAndUpdate({}, { $set: updates }, { upsert: true, new: true, runValidators: true })
  return settings
}

// Toute écriture Mongoose sur la collection invalide le cache, avant (une
// lecture concurrente ne remettra pas l'ancienne valeur) et après.
const WRITE_QUERIES: Array<
  | 'updateOne'
  | 'updateMany'
  | 'findOneAndUpdate'
  | 'findOneAndReplace'
  | 'findOneAndDelete'
  | 'replaceOne'
  | 'deleteOne'
  | 'deleteMany'
> = [
  'updateOne',
  'updateMany',
  'findOneAndUpdate',
  'findOneAndReplace',
  'findOneAndDelete',
  'replaceOne',
  'deleteOne',
  'deleteMany',
]
crmSettingsSchema.pre(WRITE_QUERIES, { document: false, query: true }, function () {
  invalidateCrmSettingsCache()
})
crmSettingsSchema.post(WRITE_QUERIES, { document: false, query: true }, function () {
  invalidateCrmSettingsCache()
})
crmSettingsSchema.pre(['save', 'deleteOne'], { document: true, query: false }, function () {
  invalidateCrmSettingsCache()
})
crmSettingsSchema.post(['save', 'deleteOne'], { document: true, query: false }, function () {
  invalidateCrmSettingsCache()
})
crmSettingsSchema.pre('insertMany', function () {
  invalidateCrmSettingsCache()
})
crmSettingsSchema.post('insertMany', function () {
  invalidateCrmSettingsCache()
})

export default mongoose.model<ICrmSettings, CrmSettingsModel>('CrmSettings', crmSettingsSchema)
