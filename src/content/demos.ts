/**
 * Les 16 plateformes de démonstration : des entreprises fictives créées par Venio.
 *
 * Captures, noms et poids viennent de `demos.generated.json`, écrit par `npm run sync:demos`.
 * Les textes vivent dans `src/i18n/{fr,en}/pubDemos.ts` et se lisent avec `cleDemo(slug, champ)`.
 * Les applications elles-mêmes sont des pages statiques sous `/demos/` : on les ouvre par une ancre
 * ordinaire (jamais par `<Link>`), elles ne pèsent donc rien tant qu'on ne les ouvre pas.
 */
import type { MessageKey } from '../i18n'
import genere from './demos.generated.json'

export const FACES = ['site', 'client', 'gestion'] as const
export type Face = (typeof FACES)[number]
export type Vue = Face | 'signature'

export const FAMILLES = ['conseil', 'sante', 'creation', 'vente', 'reservation'] as const
export type Famille = (typeof FAMILLES)[number]

const FAMILLE_PAR_SLUG: Record<string, Famille> = {
  avocats: 'conseil',
  'expert-comptable': 'conseil',
  immobilier: 'conseil',
  orthodontiste: 'sante',
  kinesitherapeute: 'sante',
  psychologue: 'sante',
  architecte: 'creation',
  'architecte-interieur': 'creation',
  photographe: 'creation',
  joaillier: 'creation',
  tatoueur: 'creation',
  vigneron: 'vente',
  torrefacteur: 'vente',
  voiliers: 'reservation',
  mariages: 'reservation',
  'coach-sportif': 'reservation',
}

export interface Demo {
  slug: string
  nom: string
  famille: Famille
  /** Ancre de la vue signature dans l'application. */
  vue: string
  captures: Record<Vue, { 720: string; 1440: string }> & { mobile: { 390: string } }
}

export const DEMOS: readonly Demo[] = genere.map(({ slug, nom, vue, captures }) => ({
  slug,
  nom,
  vue,
  famille: FAMILLE_PAR_SLUG[slug] ?? 'conseil',
  captures,
}))

type Champ =
  | 'metier'
  | 'resume'
  | 'titre'
  | 'chapo'
  | 'r1T'
  | 'r1P'
  | 'r2T'
  | 'r2P'
  | 'r3T'
  | 'r3P'
  | 'site'
  | 'client'
  | 'gestion'
  | 'sigT'
  | 'sigP'

export const cleDemo = (slug: string, champ: Champ) => `pubDemos.${slug}.${champ}` as MessageKey

export const trouverDemo = (slug?: string) => DEMOS.find((demo) => demo.slug === slug)

export const cheminDemo = (slug: string) => `/realisations/plateformes/${slug}`

const ANCRES: Record<Face, string> = { site: '#/', client: '#/client', gestion: '#/gestion' }

/** Adresse de la démonstration elle-même, ouverte sur l'une de ses trois faces. */
export const ouvrirDemo = (slug: string, face: Face) => `/demos/${slug}/index.html${ANCRES[face]}`

export const ouvrirSignature = ({ slug, vue }: Demo) => `/demos/${slug}/index.html${vue}`

export const jeuCapture = (demo: Demo, vue: Vue) => ({
  src: demo.captures[vue][1440],
  srcSet: `${demo.captures[vue][720]} 720w, ${demo.captures[vue][1440]} 1440w`,
  width: 1440,
  height: 900,
})
