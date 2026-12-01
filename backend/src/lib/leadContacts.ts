import mongoose from 'mongoose'
import { body } from 'express-validator'

/**
 * Interlocuteurs d'une fiche. Le contact principal reste dans les champs
 * `contactName`, `contactRole`, `contactEmail`, `contactPhone` : c'est lui que
 * la file d'appels compose et que les e-mails visent. `contacts` porte les
 * autres personnes de la structure (standard, assistant, décideur…).
 */
export interface LeadContactInput {
  name: string
  role: string
  email: string
  phone: string
  replacedAt?: Date | null
}

export const MAX_LEAD_CONTACTS = 20

/** Validateurs des interlocuteurs saisis (routes admin, agent et commercial externe). */
export const contactsValidators = [
  body('contacts').optional().isArray({ max: MAX_LEAD_CONTACTS }).withMessage('Interlocuteurs invalides'),
  body('contacts.*.email').optional({ values: 'falsy' }).isEmail().withMessage('E-mail d’interlocuteur invalide'),
]
const LIMITS = { name: 120, role: 120, email: 200, phone: 40 } as const

function field(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

/** Un contact saisi, nettoyé ; `null` s'il ne porte ni nom, ni e-mail, ni téléphone. */
export function normalizeContact(value: unknown): (LeadContactInput & { _id?: string }) | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null
  const raw = value as Record<string, unknown>
  const contact = {
    name: field(raw.name, LIMITS.name),
    role: field(raw.role, LIMITS.role),
    email: field(raw.email, LIMITS.email),
    phone: field(raw.phone, LIMITS.phone),
  }
  if (!contact.name && !contact.email && !contact.phone) return null
  const id = typeof raw._id === 'string' && mongoose.isObjectIdOrHexString(raw._id) ? raw._id : undefined
  return id ? { ...contact, _id: id } : contact
}

/** Liste de contacts saisie ; `undefined` si la valeur n'est pas une liste (champ ignoré). */
export function normalizeContacts(value: unknown): (LeadContactInput & { _id?: string })[] | undefined {
  if (!Array.isArray(value)) return undefined
  return value
    .map(normalizeContact)
    .filter((contact): contact is LeadContactInput => contact !== null)
    .slice(0, MAX_LEAD_CONTACTS)
}

type LeadContactFields = {
  contactName?: string | null
  contactRole?: string | null
  contactEmail?: string | null
  contactPhone?: string | null
  contacts?: LeadContactInput[] | null
}

/**
 * « Mauvais interlocuteur » : la personne indiquée devient le contact
 * principal, l'ancien rejoint les autres contacts. Le numéro reste celui de la
 * fiche si aucun n'est donné (on rappelle le standard en demandant la
 * personne) ; l'e-mail de l'ancien interlocuteur ne lui est jamais attribué.
 */
export function redirectToContact(lead: LeadContactFields, next: LeadContactInput) {
  const previous = {
    name: lead.contactName ?? '',
    role: lead.contactRole ?? '',
    email: lead.contactEmail ?? '',
    phone: lead.contactPhone ?? '',
  }
  const others = (lead.contacts ?? []).map((contact) => ({
    name: contact.name ?? '',
    role: contact.role ?? '',
    email: contact.email ?? '',
    phone: contact.phone ?? '',
    replacedAt: contact.replacedAt ?? null,
  }))
  const same = (a: LeadContactInput, b: LeadContactInput) =>
    a.name.toLocaleLowerCase('fr') === b.name.toLocaleLowerCase('fr') && a.email === b.email && a.phone === b.phone
  // La personne indiquée était peut-être déjà connue : elle quitte la liste en devenant principale, et ce qu'on
  // savait d'elle (fonction, e-mail, ligne directe) complète ce qui vient d'être saisi.
  const isNext = (contact: LeadContactInput) =>
    Boolean(next.name) && contact.name.toLocaleLowerCase('fr') === next.name.toLocaleLowerCase('fr')
  const knownIndex = others.findIndex(isNext)
  const known = knownIndex >= 0 ? others[knownIndex] : undefined
  // Un seul homonyme quitte la liste : celui qui devient principal.
  const kept = others.filter((_, index) => index !== knownIndex)
  const keepPrevious = (previous.name || previous.email) && !kept.some((contact) => same(contact, previous))
  return {
    contactName: next.name,
    contactRole: next.role || known?.role || '',
    contactEmail: next.email || known?.email || '',
    contactPhone: next.phone || known?.phone || previous.phone,
    contacts: (keepPrevious ? [{ ...previous, replacedAt: new Date() }, ...kept] : kept).slice(0, MAX_LEAD_CONTACTS),
  }
}

/** Empreinte des interlocuteurs d'une fiche (principal compris), pour détecter une modification. */
export function contactsFingerprint(lead: LeadContactFields): string {
  const plain = (c: Partial<LeadContactInput>) => [c.name ?? '', c.role ?? '', c.email ?? '', c.phone ?? '']
  return JSON.stringify([
    plain({
      name: lead.contactName ?? '',
      role: lead.contactRole ?? '',
      email: lead.contactEmail ?? '',
      phone: lead.contactPhone ?? '',
    }),
    ...(lead.contacts ?? []).map(plain),
  ])
}

/**
 * Enregistrement manuel des interlocuteurs : le formulaire ne renvoie pas `replacedAt`. Une personne déjà sur la
 * fiche (même nom, e-mail et téléphone) garde sa date de remplacement, pour que la chaîne survive à une retouche.
 */
export function keepReplacedAt(next: LeadContactInput[], existing: LeadContactInput[] | null | undefined) {
  const key = (c: LeadContactInput) => [c.name.toLocaleLowerCase('fr'), c.email, c.phone].join('|')
  const known = new Map((existing ?? []).filter((c) => c.replacedAt).map((c) => [key(c), c.replacedAt]))
  return next.map((contact) =>
    known.has(key(contact)) ? { ...contact, replacedAt: known.get(key(contact)) } : contact,
  )
}
