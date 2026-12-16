import type { Document, Types } from 'mongoose'
import type { NoteVisibility, EscalationAction } from '../enums.js'

// ─── ClientActivity ───
export interface IClientActivity extends Document {
  clientId: Types.ObjectId
  type: string
  label: string
  payload: Record<string, unknown>
  actorId: Types.ObjectId | null
  createdAt: Date
  updatedAt: Date
}

// ─── Interaction ───
export type InteractionSubjectType = 'LEAD' | 'CLIENT'
export type InteractionKind = 'EMAIL' | 'CALL' | 'MEETING' | 'NOTE'
export type InteractionDirection = 'OUT' | 'IN' | 'NONE'
export type InteractionDeliveryStatus = 'NONE' | 'SENT' | 'PARTIAL' | 'FAILED'

export interface IInteractionRecipient {
  email: string
  name: string
  status: 'SENT' | 'FAILED'
  error: string
}

export interface IInteraction extends Document {
  subjectType: InteractionSubjectType
  subjectId: Types.ObjectId
  kind: InteractionKind
  outcome?: string
  scriptTag?: string
  durationSec?: number
  direction: InteractionDirection
  occurredAt: Date
  endsAt?: Date
  subject: string
  body: string
  pinned: boolean
  author: Types.ObjectId | null
  teamCallHidden?: boolean
  recipients: IInteractionRecipient[]
  deliveryStatus: InteractionDeliveryStatus
  /** Identifiant du document d'origine, pour rendre la migration idempotente.
   *  Absent hors migration : voir l'index partiel du modèle. */
  migratedFrom?: string
  lang?: 'fr' | 'en' | null
  clientRequestId?: string
  clientRequestHash?: string
  callUndo?: { leadBefore: Record<string, unknown>; activityId: Types.ObjectId | null; contactsAfter?: string | null }
  audio?: { filename: string; originalName: string; mimeType: string; size: number } | null
  createdAt: Date
  updatedAt: Date
}

// ─── ClientContact ───
export interface IClientContact extends Document {
  clientId: Types.ObjectId
  firstName: string
  lastName: string
  email: string
  phone: string
  role: string
  isMain: boolean
  notes: string
  createdAt: Date
  updatedAt: Date
}

// ─── ClientNote ───
export interface IClientNote extends Document {
  clientId: Types.ObjectId
  content: string
  createdBy: Types.ObjectId
  visibility: NoteVisibility
  pinned: boolean
  createdAt: Date
  updatedAt: Date
}

// ─── CrmSettings ───
export interface IScoringWeights {
  budgetHigh: number
  budgetMedium: number
  budgetLow: number
  sourceReferral: number
  sourceAds: number
  sourceOther: number
  priorityUrgent: number
  priorityHigh: number
  priorityNormal: number
  hasEmail: number
  hasPhone: number
}

export interface IHeatCriterion {
  key: string
  label: string
  /** Points maximum ; négatif pour un critère qui retire des points (de `max` à 0). */
  max: number
  description: string
}

export interface ICallAnalysisSettings {
  enabled: boolean
  heatGrid: {
    criteria: IHeatCriterion[]
    /** Score minimum de chaque niveau ; en dessous de `tiede`, le prospect est froid. */
    thresholds: { tiede: number; chaud: number; tresChaud: number }
  }
  retentionMonths: number
}

export interface ICrmSettings extends Document {
  callOutcomes: {
    value: string
    fr: string
    en: string
    effect: 'NONE' | 'VOICEMAIL' | 'CALLBACK' | 'MEETING' | 'LOST' | 'WRONG_NUMBER' | 'WRONG_CONTACT' | 'DO_NOT_CALL'
    reached: boolean
    retryAfterMinutes: number | null
  }[]
  callScriptTags: string[]
  callDefaultRegion: string
  telephony: {
    /** Dans le fuseau du prospect (lot P). */
    callingHours: { days: number[]; start: string; end: string }
    attemptCapPerDay: number
    /** Absents des réglages antérieurs au lot P : lire par `attemptWindowOf` et `callCountryRules`. */
    attemptWindow?: { days: number; max: number }
    countries?: { code: string; enabled: boolean; defaultCallerId: boolean }[]
    /** Absent des réglages antérieurs au lot I : lire par `dialerSettings`. */
    dialer?: { voicemailDetection: boolean; previewDelaySec: number; powerDelaySec: number }
  }
  roundRobinEnabled: boolean
  autoQualifyEnabled: boolean
  autoLastContactOnContacted: boolean
  autoNextActionOnDemo: boolean
  demoFollowUpDays: number
  autoNextActionOnProposal: boolean
  proposalFollowUpDays: number
  clearNextActionOnClose: boolean
  emailOnAssignment: boolean
  activityLogging: boolean
  coldLeadAlertEnabled: boolean
  coldLeadThresholdDays: number
  coldLeadEmailEnabled: boolean
  overdueAlertEnabled: boolean
  dailyOverdueEmailEnabled: boolean
  dailyOverdueEmailTime: string
  staleLeadAlertEnabled: boolean
  staleLeadThresholdDays: number
  escalationEnabled: boolean
  escalationThresholdDays: number
  escalationAction: EscalationAction
  escalationManagerId: Types.ObjectId | null
  defaultCloserId: Types.ObjectId | null
  lostReasons: string[]
  /** Logiciels proposés pour `currentSoftware` d'un lead (liste fermée, éditable dans les réglages). */
  softwareOptions: string[]
  scoringEnabled: boolean
  scoringWeights: IScoringWeights
  duplicateDetectionEnabled: boolean
  duplicateCheckEmail: boolean
  duplicateCheckCompany: boolean
  duplicateCheckPhone: boolean
  duplicateBlockOnCreate: boolean
  proposalReminderEnabled: boolean
  proposalReminderDays: number
  weeklyReportEnabled: boolean
  weeklyReportDay: number
  weeklyReportTime: string
  weeklyReportRecipients: string[]
  // Automation toggles
  invoiceRemindersEnabled: boolean
  taskRemindersEnabled: boolean
  projectNotificationsEnabled: boolean
  briefRemindersEnabled: boolean
  clientHealthAutoUpdate: boolean
  invoiceReminderDays: number
  // ── RGPD (chantier 3D) ──
  retentionMonths: number
  retentionPurgeEnabled: boolean
  callRetentionMonths: number
  // ── Transcription des appels (lot C) ──
  callTranscription: { enabled: boolean; language: string; retentionMonths: number; live: boolean }
  // ── Analyse d'appel (lot D) ──
  callAnalysis: ICallAnalysisSettings
  // ── Enregistrement des appels (lot F1) ──
  callRecording: { enabled: boolean; notice: { enabled: boolean; text: string }; keepAudioDays: number }
  // ── Rapport hebdomadaire des scripts (lot K) ──
  callScriptReport: import('../../lib/callScriptReport/settings.js').CallScriptReportSettings
  createdAt: Date
  updatedAt: Date
}
