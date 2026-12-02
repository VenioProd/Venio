/** Autre interlocuteur d'une fiche (le principal reste dans contact*). */
export interface LeadContact {
  _id?: string
  name: string
  role: string
  email: string
  phone: string
  /** Remplacé comme principal (« Mauvais interlocuteur ») : maillon de la chaîne des personnes jointes. */
  replacedAt?: string | null
}

export type CrmStatus = 'LEAD' | 'QUALIFIED' | 'CONTACTED' | 'DEMO' | 'PROPOSAL' | 'WON' | 'LOST'
export type CrmPriority = 'BASSE' | 'NORMALE' | 'HAUTE' | 'URGENTE'
export type CrmTemperature = 'FROID' | 'TIEDE' | 'CHAUD' | 'TRES_CHAUD'

export interface CrmStatusConfig {
  key: string
  label: string
  color: string
}

export interface Lead {
  _id: string
  company: string
  contactName?: string
  /** Fonction du contact principal. */
  contactRole?: string
  /** Autres interlocuteurs de la structure ; le principal reste dans contact*. */
  contacts?: LeadContact[]
  contactEmail?: string
  contactPhone?: string
  source?: string
  project?: string
  /** Dernier résultat d'appel consigné (valeur des résultats configurés) et son heure. */
  lastCallOutcome?: string | null
  lastCallAt?: string | null
  /** Prospection écoles : ville, groupe, effectif étudiants, logiciels en place (liste des réglages), fin d'essai. */
  city?: string
  schoolGroup?: string
  studentCount?: number | null
  currentSoftware?: string[]
  trialEndsAt?: string | null
  /** Dernier commentaire (échange NOTE), tronqué, joint par la liste. */
  lastComment?: { _id: string; body: string; at: string } | null
  /** Entité du groupe : VENIO, CREATIO, DECISIO, FORMATIO, ARROW (absente = VENIO). */
  entity?: string
  budget?: number | null
  priority?: string
  status: string
  nextActionAt?: string | null
  lastContactAt?: string | null
  statusChangedAt?: string | null
  notes?: string
  serviceType?: string
  leadTemperature?: string
  interactionNotes?: string
  assignedTo?: string | null
  clientAccountId?: string | null
  score?: number | null
  externalRep?: string | null
  probability?: number | null
  expectedCloseAt?: string | null
  tags?: string[]
  sourceDetail?: string
  sector?: string
  companySize?: string
  website?: string
  callList?: string
  lostReason?: string
  lostComment?: string
  nextActionLabel?: string
  nextActionType?: string
  lastInteractionAt?: string | null
  interactionsCount?: number
  archivedAt?: string | null
  /** Retenue après une opposition détectée sur un appel : la fiche n'est plus appelable en attendant la décision. */
  callHold?: { at: string; reason: string; call?: string | null } | null
  /** Fiche transmise au closer par un commercial externe. */
  closingHandoff?: { at: string } | null
  automationPausedAt?: string | null
  // ── RGPD (chantier 3D) ──
  consent?: LeadConsent
  doNotContact?: boolean
  doNotCall?: boolean
  phoneInvalid?: boolean
  doNotContactAt?: string | null
  doNotContactReason?: string
  anonymizedAt?: string | null
  createdAt?: string
  updatedAt?: string
}

// ── RGPD (chantier 3D) ──
export type ConsentStatus = 'UNKNOWN' | 'GRANTED' | 'WITHDRAWN'
export type LegalBasis = 'CONSENT' | 'LEGITIMATE_INTEREST' | 'CONTRACT'
export interface LeadConsent {
  status: ConsentStatus
  basis: LegalBasis
  source?: string
  at?: string | null
}

export interface LeadAlert {
  type: 'cold' | 'overdue' | 'stale'
  label: string
  color: string
}

export interface LeadFormData {
  company: string
  contactName: string
  contactEmail: string
  contactPhone: string
  source: string
  project: string
  entity: string
  budget: string
  priority: string
  status: string
  nextActionAt: string
  notes: string
  serviceType: string
  leadTemperature: string
  interactionNotes: string
  assignedTo: string
}

export interface PipelineColumn {
  status: string
  leads: Lead[]
}

export interface AdminUser {
  _id: string
  name: string
  email: string
  role: string
}

/** Seuils d'alerte effectifs, renvoyés par le serveur avec la file de travail. */
export interface WorklistThresholds {
  coldEnabled: boolean
  coldDays: number
  overdueEnabled: boolean
  staleEnabled: boolean
  staleDays: number
}

export type WorklistGroupKey = 'overdue' | 'today' | 'upcoming' | 'drifting'

export type WorklistGroups = Record<WorklistGroupKey, Lead[]>

/** Délais de relance configurés, pré-remplis au moment de marquer un contact. */
export interface WorklistFollowUp {
  demoDays: number
  proposalDays: number
  defaultDays: number
}

export interface WorklistResponse {
  groups: WorklistGroups
  thresholds: WorklistThresholds
  /** Motifs de perte configurés, proposés par le dialogue de clôture. */
  lostReasons: string[]
  /** Logiciels proposés sur une fiche (réglages CRM). */
  softwareOptions?: string[]
  followUp: WorklistFollowUp
  counts: Record<WorklistGroupKey, number>
}
