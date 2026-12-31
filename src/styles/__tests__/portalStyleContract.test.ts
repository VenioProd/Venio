import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import allowlistJson from './portal-style-allowlist.json'

/**
 * Garde-fou de la charte Portail.
 *
 * Spec : docs/superpowers/specs/2026-09-05-charte-pages-privees-design.md
 *
 * Trois règles mécaniques, vérifiées sur les feuilles de style du portail :
 *   1. aucune capitale forcée (`text-transform: uppercase`) ;
 *   2. aucun angle vif (`border-radius: 0`) ;
 *   3. aucune couleur hexadécimale hors palette, et aucune police hors jetons.
 *
 * `portal-style-allowlist.json` liste les fichiers pas encore migrés. Il se vide
 * lot après lot. Un fichier qui passe toutes les règles doit en sortir : le test
 * échoue tant qu'il y reste, pour que la liste ne puisse que décroître.
 */

/* Le tableau est vide depuis la fin du chantier : sans annotation, TypeScript
   infere never[] et refuse .includes(). */
const allowlist: string[] = allowlistJson

const root = process.cwd()
const read = (path: string) => readFileSync(join(root, path), 'utf8')

/** Feuilles couvertes par la charte, y compris les styles métier du lot C. */
export const PORTAL_STYLESHEETS = [
  'src/components/admin/ui/AdminHub.css',
  'src/components/admin/ui/BulkActionBar.css',
  'src/components/admin/crm-ui/crm-ui.css',
  'src/components/AdminCommandPalette.css',
  'src/components/AdminShell.css',
  'src/components/AdminSystemTokens.css',
  'src/components/AdminSidebar.css',
  'src/components/ClientShell.css',
  'src/components/TopNav.css',
  'src/components/bento/bento.css',
  'src/components/deck/deck.css',
  'src/pages/espace-client/Dashboard.css',
  'src/components/ClientSidebar.css',
  'src/components/admin/InteractionTimeline/InteractionTimeline.css',
  'src/components/admin/RevenueChain.css',
  'src/components/dashboard/dashboard.css',
  'src/pages/admin/AdminPortal.css',
  'src/pages/admin/crm-board/crm.css',
  'src/pages/admin/crm-board/suivre.css',
  'src/components/callScriptReport/callScripts.css',
  'src/pages/admin/crm-board/lead/lead.css',
  'src/pages/admin/crm-board/call-dock/callDock.css',
  'src/pages/admin/crm-today/crm-today.css',
  'src/pages/admin/crm-today/callSession.css',
  'src/pages/admin/OrganisationSysteme.css',
  'src/pages/admin/subsidiary-detail/Dossier.css',
  'src/pages/admin/Messaging.css',
  'src/pages/admin/Subsidiaries.css',
  'src/pages/admin/accounting/AccountingPortal.css',
  'src/pages/admin/accueil/Accueil.css',
  'src/pages/admin/accounting/projects/ProjectAccounting.css',
  'src/pages/admin/analytics/crm/PilotageSection.css',
  'src/pages/admin/beta/Beta.css',
  'src/pages/admin/dev-workspace/AgentLaunchControl.css',
  'src/pages/admin/dev-workspace/CommandPalette.css',
  'src/pages/admin/dev-workspace/DevProjectCockpit.css',
  'src/pages/admin/dev-workspace/DevWorkspace.css',
  'src/pages/admin/dev-workspace/RecommendationsPanel.css',
  'src/pages/admin/dev-workspace/ReviewQueue.css',
  'src/pages/admin/education/CorrectionMode.css',
  'src/pages/admin/education/EducationWorkspace.css',
  'src/pages/admin/education/SessionLiveMode.css',
  'src/pages/beta/BetaTester.css',
  'src/pages/espace-client/ClientPortal.css',
  'src/styles/activity-timeline.css',
  'src/styles/analytics.css',
  'src/styles/calendar.css',
  'src/styles/file-dropzone.css',
  'src/styles/gestion.css',
  'src/styles/habillages.css',
  'src/styles/login.css',
  'src/styles/notifications.css',
  'src/styles/portail.css',
  'src/styles/portal-primitives.css',
  'src/styles/project-chat.css',
  'src/styles/task-board.css',
] as const

/** Palette Système de la révision novembre 2026 de la spec. Seuls hexadécimaux tolérés. */
const PALETTE = new Set(
  [
    '#04050a',
    '#0a0c14',
    '#eef0f7',
    '#9aa1b4',
    '#7f869b',
    '#646b80',
    '#38bdf8',
    '#a78bfa',
    '#5eead4',
    '#34d399',
    '#fbbf24',
    '#f472b6',
    '#c4b5fd',
    '#7dd3fc',
    '#f4f6fb',
    '#05060b',
    '#f5f6fa',
    '#ffffff',
    '#0d1020',
    '#4a5167',
    '#62697e',
    '#8a90a3',
    '#0284c7',
    '#7c3aed',
    '#0d9488',
    '#047857',
    '#b45309',
    '#be185d',
  ].map((h) => h.toLowerCase()),
)

/** `portail.css` déclare la palette : c'est le seul site de définition. */
const DEFINITION_FILE = 'src/styles/portail.css'

/** Retire les data-URI (SVG inline) où les couleurs sont inévitables. */
const stripDataUris = (css: string) => css.replace(/url\((['"]?)data:[^)]*\1\)/gi, 'url()')

interface Violation {
  rule: string
  sample: string
}

function violations(path: string): Violation[] {
  const css = stripDataUris(read(path))
  const found: Violation[] = []

  const upper = css.match(/text-transform:\s*uppercase/i)
  if (upper) found.push({ rule: 'capitale forcée', sample: upper[0] })

  const sharp = css.match(/border-radius:\s*0(?![.\d])/i)
  if (sharp) found.push({ rule: 'angle vif', sample: sharp[0] })

  // Les rayons viennent de l'échelle, pas de valeurs en dur. `50%` et les
  // pourcentages restent autorisés pour les avatars et les pastilles, et la
  // valeur de repli d'un `var(--r-*, …)` ne compte pas : elle sert aux
  // feuilles partagées avec le site public, qui n'a pas ces jetons.
  const offScale = [...css.matchAll(/border-radius:([^;}]*)/gi)]
    .map((m) => ({ raw: m[0], value: m[1].replace(/var\([^)]*\)/g, '') }))
    .find((d) => /\b\d+(?:\.\d+)?(?:px|rem|em)\b/.test(d.value))
  if (offScale) found.push({ rule: 'rayon hors échelle', sample: offScale.raw.trim() })

  const tracking = css.match(/letter-spacing:\s*0*\.\d+em/i)
  if (tracking) found.push({ rule: 'interlettrage positif', sample: tracking[0] })

  if (path !== DEFINITION_FILE) {
    const hex = [...css.matchAll(/#[0-9a-f]{3,8}\b/gi)].map((m) => m[0].toLowerCase()).find((h) => !PALETTE.has(h))
    if (hex) found.push({ rule: 'couleur hors palette', sample: hex })

    // Une valeur de repli est admise : les feuilles partagées avec le site
    // public doivent tenir hors de `html.theme-portail`, où les jetons du
    // portail ne sont pas déclarés.
    const font = [...css.matchAll(/font-family:\s*([^;}]+)/gi)]
      .map((m) => m[1].trim())
      .find((v) => !/^(var\(--font-(heading|body|mono)(,[^)]*)?\)|inherit)$/.test(v))
    if (font) found.push({ rule: 'police hors jetons', sample: font })
  }

  return found
}

describe('charte portail — contrat de style', () => {
  it('lists only stylesheets that exist', () => {
    for (const path of PORTAL_STYLESHEETS) {
      expect(existsSync(join(root, path)), `${path} est listé mais absent`).toBe(true)
    }
  })

  it('holds the contract on every migrated stylesheet', () => {
    const migrated = PORTAL_STYLESHEETS.filter((p) => !allowlist.includes(p))
    expect(migrated.length, 'aucune feuille migrée : le lot 0 pose au moins portail.css').toBeGreaterThan(0)

    for (const path of migrated) {
      const found = violations(path)
      expect(found, `${path} : ${found.map((v) => `${v.rule} (${v.sample})`).join(', ')}`).toEqual([])
    }
  })

  it('keeps the allowlist shrinking', () => {
    for (const path of allowlist) {
      expect(
        (PORTAL_STYLESHEETS as readonly string[]).includes(path),
        `${path} est dans la liste d'exceptions mais pas dans la charte`,
      ).toBe(true)
      expect(
        violations(path).length,
        `${path} respecte déjà le contrat : le retirer de portal-style-allowlist.json`,
      ).toBeGreaterThan(0)
    }
  })
})
