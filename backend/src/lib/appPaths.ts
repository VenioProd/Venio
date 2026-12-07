/**
 * Chemins du front (src/App.tsx) vers lesquels pointent les emails et les
 * notifications. Seul endroit où ces chemins sont écrits côté serveur.
 *
 * Ce fichier n'importe rien : le test front `src/lib/__tests__/appPaths.routes.test.ts`
 * l'importe tel quel et vérifie que chaque chemin produit correspond à une route
 * déclarée dans `src/App.tsx`. Toute nouvelle entrée est donc couverte d'office.
 */

const seg = (value: unknown): string => encodeURIComponent(String(value))

export const APP_PATHS = {
  // Espace client
  clientLogin: () => '/espace-client/login',
  clientPasswordReset: (token: string) => `/espace-client/login?reset=${seg(token)}`,
  clientDashboard: () => '/espace-client',
  clientProject: (projectId: unknown) => `/espace-client/projets/${seg(projectId)}`,
  clientProjectBilling: (projectId: unknown) => `/espace-client/projets/${seg(projectId)}/facturation`,
  clientQuoteProposal: (projectId: unknown, proposalId: unknown) =>
    `/espace-client/projets/${seg(projectId)}/propositions/${seg(proposalId)}`,
  clientChangeRequest: (id: unknown) => `/espace-client/demandes/${seg(id)}`,
  clientInvitation: () => '/espace-client/invitation',
  clientSecurity: () => '/espace-client/securite',

  // Confirmation d'une nouvelle adresse e-mail (tout rôle)
  // Jeton dans le fragment : jamais transmis au serveur, ni journalisé, ni dans le Referer.
  confirmEmailChange: (token: string) => `/confirmer-email#${seg(token)}`,

  // Back-office
  adminLogin: () => '/admin/login',
  adminPasswordReset: (token: string) => `/admin/login?reset=${seg(token)}`,
  adminHome: () => '/admin',
  adminProfile: () => '/admin/profil',
  adminSecurity: () => '/admin/securite',
  adminTeam: () => '/admin/equipe',
  adminTeamMembers: () => '/admin/equipe/membres',
  adminClientAccount: (userId: unknown) => `/admin/comptes-clients/${seg(userId)}`,
  adminClientAccounts: () => '/admin/comptes-clients',
  adminProject: (projectId: unknown) => `/admin/projets/${seg(projectId)}`,
  adminProjectTab: (projectId: unknown, tab: 'tasks' | 'billing') => `/admin/projets/${seg(projectId)}?tab=${tab}`,
  adminProjectsList: () => '/admin/gestion',
  adminInterns: () => '/admin/stagiaires',
  adminTickets: () => '/admin/tickets',
  adminCrm: () => '/admin/crm',
  adminCrmLead: (leadId: unknown) => `/admin/crm/leads/${seg(leadId)}`,
  adminDecisions: () => '/admin/decisions',

  // Liens publics à jeton
  payment: (token: string) => `/payer/${seg(token)}`,
  betaTester: (token: string) => `/beta/${seg(token)}`,
} as const

export type AppPathName = keyof typeof APP_PATHS
