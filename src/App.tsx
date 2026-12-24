import { lazyWithRetry as lazy } from './lib/lazyWithRetry'
import ErrorBoundary from './components/ErrorBoundary'
import NotFound from './pages/NotFound'
import { useEffect, useRef, Suspense, Fragment } from 'react'
import { focusPageStart } from './lib/routeFocus'
import { Routes, Route, Navigate, useLocation, useParams } from 'react-router-dom'
import ToastContainer from './components/ToastContainer'
import { DialogHost } from './components/ui/dialogs'
import ProtectedRoute from './components/ProtectedRoute'
import { ToastProvider } from './context/ToastContext'
import { ThemeProvider, useTheme } from './context/ThemeContext'
import type { ColorAccent } from './context/ThemeContext'
import { I18nProvider } from './context/I18nContext'
import { translate } from './i18n'
import { useAuth } from './context/AuthContext'
import RequirePermission from './components/RequirePermission'
import { ADMIN_ROLES, PERMISSIONS } from './lib/permissions'
import CookieConsent from './components/CookieConsent'
import PublicAnalytics from './components/PublicAnalytics'
import './App.css'
import { ADMIN_HUBS } from './lib/adminHubs'
import { LEGACY_ADMIN_LIST_ROUTES } from './lib/adminHubRoutes'
import { CRM_LEGACY_ROUTES, CRM_MOMENTS, CRM_PLAN_PATH } from './lib/crmNavigation'
import LegacyAdminRedirect from './components/admin/LegacyAdminRedirect'
import CrmRootRedirect from './components/admin/CrmRootRedirect'
import { useAncre } from './site/moteur/useAncre'

function ThemeSync() {
  const { user } = useAuth()
  const { setColorAccent } = useTheme()
  useEffect(() => {
    if (user?.colorTheme) setColorAccent(user.colorTheme as ColorAccent)
  }, [user?.colorTheme])
  return null
}

// Lazy-loaded: Site vitrine
const PublicHeader = lazy(() => import('./components/PublicHeader'))
const PublicFooter = lazy(() => import('./components/PublicFooter'))
const Home = lazy(() => import('./pages/Home'))
const ServicesSites = lazy(() => import('./pages/ServicesSites'))
const ConseilCommunication = lazy(() => import('./pages/ConseilCommunication'))
const Realisations = lazy(() => import('./pages/Realisations'))
const PlateformeDemo = lazy(() => import('./pages/PlateformeDemo'))
const Methode = lazy(() => import('./pages/Methode'))
const CaseStudyDetail = lazy(() =>
  import('./pages/Realisations').then((module) => ({ default: module.CaseStudyDetail })),
)
const APropos = lazy(() => import('./pages/APropos'))
const Contact = lazy(() => import('./pages/Contact'))
const Legal = lazy(() => import('./pages/Legal'))
const CGU = lazy(() => import('./pages/CGU'))
const CGV = lazy(() => import('./pages/CGV'))
const Confidentialite = lazy(() => import('./pages/Confidentialite'))
const Accessibilite = lazy(() => import('./pages/Accessibilite'))
const PublicQuestionnaire = lazy(() => import('./pages/PublicQuestionnaire'))
const PublicQuestionnaireBuilder = lazy(() => import('./pages/PublicQuestionnaireBuilder'))

// Lazy-loaded: Espace client
const ClientShell = lazy(() => import('./components/ClientShell'))
const ClientLogin = lazy(() => import('./pages/espace-client/Login'))
const ClientDashboard = lazy(() => import('./pages/espace-client/Dashboard'))
const ClientDocuments = lazy(() => import('./pages/espace-client/Documents'))
const ClientMyFiles = lazy(() => import('./pages/espace-client/MyFiles'))
const ClientProjectDetail = lazy(() => import('./pages/espace-client/ProjectDetail'))
const ClientProjectInvitationAccept = lazy(() => import('./pages/espace-client/ProjectInvitationAccept'))
const ClientProfile = lazy(() => import('./pages/espace-client/Profile'))
const ClientQuoteProposal = lazy(() => import('./pages/espace-client/QuoteProposal'))
const ClientChangeRequests = lazy(() => import('./pages/espace-client/ChangeRequests'))
const ClientChangeRequestNew = lazy(() => import('./pages/espace-client/ChangeRequestNew'))
const ClientChangeRequestDetail = lazy(() => import('./pages/espace-client/ChangeRequestDetail'))
const ClientBilling = lazy(() => import('./pages/espace-client/Billing'))

// Espace commercial externe
const CommercialSpace = lazy(() => import('./pages/commercial/CommercialSpace'))
const CommercialCalls = lazy(() => import('./pages/commercial/CommercialCalls'))
const CommercialScriptReports = lazy(() => import('./pages/commercial/CommercialScriptReports'))
const CommercialLeads = lazy(() => import('./pages/commercial/CommercialLeads'))
const CommercialLeadDetail = lazy(() => import('./pages/commercial/CommercialLeadDetail'))
const CommercialClients = lazy(() =>
  import('./pages/commercial/CommercialEarnings').then((module) => ({ default: module.CommercialClients })),
)
const CommercialCommissions = lazy(() =>
  import('./pages/commercial/CommercialEarnings').then((module) => ({ default: module.CommercialCommissions })),
)

// Lazy-loaded: Admin
const AdminShell = lazy(() => import('./components/AdminShell'))
const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'))
const MfaSetup = lazy(() => import('./pages/admin/MfaSetup'))
const ClientAccountNew = lazy(() => import('./pages/admin/ClientAccountNew'))
const ClientAccountDetail = lazy(() => import('./pages/admin/client-detail'))
const AdminNew = lazy(() => import('./pages/admin/AdminNew'))
const AdminEdit = lazy(() => import('./pages/admin/AdminEdit'))
const ProjectForm = lazy(() => import('./pages/admin/project-form'))
const AdminProjectDetail = lazy(() => import('./pages/admin/ProjectDetail'))
const CrmBoard = lazy(() => import('./pages/admin/CrmBoard'))
const CrmSettings = lazy(() => import('./pages/admin/crm-settings'))
const Calendar = lazy(() => import('./pages/admin/Calendar'))
const AdminProfile = lazy(() => import('./pages/admin/AdminProfile'))
const AccountSecurity = lazy(() => import('./pages/account/AccountSecurity'))
const CommercialBridgeSettings = lazy(() => import('./pages/commercial/callCountries/BridgeSettings'))
const AdminChangeRequestDetail = lazy(() => import('./pages/admin/change-requests/ChangeRequestDetail'))
const AdminQuoteProposalList = lazy(() => import('./pages/admin/quote-proposals'))
const AdminQuoteProposalEditor = lazy(() => import('./pages/admin/quote-proposals/QuoteProposalEditor'))
const AdminGuide = lazy(() => import('./pages/admin/AdminGuide'))
const ClientGuide = lazy(() => import('./pages/espace-client/ClientGuide'))
const InternDetail = lazy(() => import('./pages/admin/InternDetail'))
const DecisionsList = lazy(() => import('./pages/admin/DecisionsList'))
const SearchModal = lazy(() => import('./components/admin/SearchModal'))
const InternalProjectDetail = lazy(() => import('./pages/admin/InternalProjectDetail'))
const Resources = lazy(() => import('./pages/admin/Resources'))
const SubsidiaryDetail = lazy(() => import('./pages/admin/SubsidiaryDetail'))
const ProjectSheetDetail = lazy(() => import('./pages/admin/project-sheets/ProjectSheetDetail'))
const DevWorkspace = lazy(() => import('./pages/admin/dev-workspace'))
const DevProjectCockpit = lazy(() => import('./pages/admin/dev-workspace/DevProjectCockpit'))
const BetaCampaignCockpit = lazy(() => import('./pages/admin/beta/CampaignCockpit'))
const BetaTesterSpace = lazy(() => import('./pages/beta'))

const AccueilHub = lazy(() => import('./pages/admin/hubs/AccueilHub'))
const InboxHub = lazy(() => import('./pages/admin/hubs/InboxHub'))
const AnalyticsHub = lazy(() => import('./pages/admin/hubs/AnalyticsHub'))
const CrmHub = lazy(() => import('./pages/admin/hubs/CrmHub'))
const ProjetsHub = lazy(() => import('./pages/admin/hubs/ProjetsHub'))
const DemandesHub = lazy(() => import('./pages/admin/hubs/DemandesHub'))
const DevHub = lazy(() => import('./pages/admin/hubs/DevHub'))
const EquipeHub = lazy(() => import('./pages/admin/hubs/EquipeHub'))
const FormationHub = lazy(() => import('./pages/admin/hubs/FormationHub'))
const SystemeHub = lazy(() => import('./pages/admin/hubs/SystemeHub'))

// Lazy-loaded: Comptabilité (sous-section admin)
const AccountingDashboard = lazy(() => import('./pages/admin/accounting/AccountingDashboard'))
const ProjectFinanceDashboard = lazy(() => import('./pages/admin/accounting/projects/ProjectsDashboard'))
const AccountingBeneficiaries = lazy(() => import('./pages/admin/accounting/projects/BeneficiariesPage'))
const AccountingBeneficiaryDetail = lazy(() => import('./pages/admin/accounting/projects/BeneficiaryDetail'))
const AccountingShareTemplates = lazy(() => import('./pages/admin/accounting/projects/ShareTemplatesPage'))
const StripeEventsPage = lazy(() => import('./pages/admin/accounting/projects/StripeEventsPage'))
const PaymentPage = lazy(() => import('./pages/PaymentPage'))
const ConfirmEmailChange = lazy(() => import('./pages/ConfirmEmailChange'))
const MyAccountingStatement = lazy(() => import('./pages/admin/accounting/projects/MyStatementPage'))
const AccountingSettings = lazy(() => import('./pages/admin/accounting/Settings'))
const ChartOfAccounts = lazy(() => import('./pages/admin/accounting/ChartOfAccounts'))
const AccountingJournals = lazy(() => import('./pages/admin/accounting/Journals'))
const AccountingEntries = lazy(() => import('./pages/admin/accounting/Entries'))
const AccountingEntryForm = lazy(() => import('./pages/admin/accounting/EntryForm'))
const AccountingEntryDetail = lazy(() => import('./pages/admin/accounting/EntryDetail'))
const GeneralLedger = lazy(() => import('./pages/admin/accounting/GeneralLedger'))
const TrialBalance = lazy(() => import('./pages/admin/accounting/TrialBalance'))
const BalanceSheet = lazy(() => import('./pages/admin/accounting/BalanceSheet'))
const IncomeStatement = lazy(() => import('./pages/admin/accounting/IncomeStatement'))
const VatDeclarations = lazy(() => import('./pages/admin/accounting/VatDeclarations'))
const VatDeclarationDetail = lazy(() => import('./pages/admin/accounting/VatDeclarationDetail'))
const FecExport = lazy(() => import('./pages/admin/accounting/FecExport'))
const Lettrage = lazy(() => import('./pages/admin/accounting/Lettrage'))
const ExternalSources = lazy(() => import('./pages/admin/accounting/ExternalSources'))
const ExternalSourceDetail = lazy(() => import('./pages/admin/accounting/ExternalSourceDetail'))
const DraftQueue = lazy(() => import('./pages/admin/accounting/DraftQueue'))
const AccountingAuditLog = lazy(() => import('./pages/admin/accounting/AccountingAuditLog'))

function ProjectsRedirect() {
  const { id } = useParams()
  const location = useLocation()
  return <Navigate to={`/admin/projets/${id}${location.search}`} replace />
}

function AppShell() {
  const location = useLocation()
  const isPublicQuestionnaire = location.pathname.startsWith('/questionnaire/')
  // La surface des beta testeurs est une page de travail, pas une page du
  // site : ni en-tête ni pied de page vitrine, comme pour les questionnaires.
  const isPrivateLinkSpace =
    location.pathname.startsWith('/beta/') ||
    location.pathname.startsWith('/payer/') ||
    location.pathname === '/confirmer-email'
  const isAdminArea = location.pathname.startsWith('/admin') && location.pathname !== '/admin/login'
  // L'espace testeur est une surface privée derrière un jeton : il relève de la
  // charte Portail au même titre que l'admin et l'espace client.
  const isPortal =
    location.pathname.startsWith('/admin') ||
    location.pathname.startsWith('/espace-client') ||
    location.pathname.startsWith('/commercial') ||
    isPrivateLinkSpace
  // Seule source de vérité du « on est sur le site public » : thème Assemblage
  // et socle de conversion s'y accrochent tous les deux.
  const isPublicSite = !isPortal && !isPublicQuestionnaire && !isPrivateLinkSpace
  // Les shells admin, espace client et commercial (et les pages bêta, paiement, MFA) posent leur
  // propre <main> ; partout ailleurs (site public, connexions, invitation, questionnaires, 404)
  // l'application l'apporte, précédé d'un lien d'évitement (A11Y-06).
  const path = location.pathname
  const hasOwnMain =
    isPrivateLinkSpace ||
    (isAdminArea && path !== '/admin/login') ||
    path.startsWith('/commercial') ||
    (path.startsWith('/espace-client') && path !== '/espace-client/login' && path !== '/espace-client/invitation')
  const MainLandmark = hasOwnMain ? Fragment : 'main'
  const mainProps = hasOwnMain ? {} : { id: 'contenu', tabIndex: -1, className: 'app-main' }
  const isPortalAdmin = location.pathname.startsWith('/admin') || location.pathname.startsWith('/commercial')

  const previousPath = useRef(location.pathname)
  useEffect(() => {
    // Un moment du CRM compte comme un hub : changer de moment remonte en haut de page.
    const hubOf = (path: string) => {
      for (const [id, hub] of Object.entries(ADMIN_HUBS)) {
        const tab = (hub.tabs as readonly { to: string; moment?: string }[]).find((entry) => entry.to === path)
        if (tab) return tab.moment ? `${id}:${tab.moment}` : id
      }
      return undefined
    }
    const previousHub = hubOf(previousPath.current)
    const nextHub = hubOf(location.pathname)
    const firstRender = previousPath.current === location.pathname
    previousPath.current = location.pathname
    // Onglet d'un même hub : le focus reste sur la barre d'onglets (motif tablist).
    if (previousHub && previousHub === nextHub) return
    window.scrollTo(0, 0)
    // Nouvelle page : le focus part du titre principal (A11Y-07). Pas au premier affichage.
    if (!firstRender) return focusPageStart()
  }, [location.pathname])
  useAncre(isPublicSite)

  // Thème Assemblage : scopé au site public (hors portail & questionnaire).
  // Charte Portail : scopée à l'admin + l'espace client (login inclus).
  useEffect(() => {
    document.documentElement.classList.toggle('theme-assemblage', isPublicSite)
    // Barre du navigateur : claire sur le site public, sombre dans les espaces privés.
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', isPublicSite ? '#ffffff' : '#0a0a0a')
    document.documentElement.classList.toggle('theme-portail', isPortal)
    // Variante « admin » des primitives .portal-* (src/styles/portal-primitives.css) :
    // admin et espace commercial, là où le gabarit admin s'applique.
    document.documentElement.classList.toggle('portal-admin', isPortalAdmin)
    return () => {
      document.documentElement.classList.remove('theme-assemblage')
      document.documentElement.classList.remove('theme-portail')
      document.documentElement.classList.remove('portal-admin')
    }
  }, [isPortal, isPublicSite, isPortalAdmin])

  useEffect(() => {
    document.body.classList.add('gpu-off')
    localStorage.setItem('gpu-mode', 'false')
    return () => {
      document.body.classList.remove('gpu-off')
    }
  }, [])

  return (
    <ErrorBoundary>
      <I18nProvider pathname={location.pathname}>
        <ThemeProvider>
          <ThemeSync />
          <ToastProvider>
            {!hasOwnMain && (
              <a className="skip-link" href="#contenu">
                {translate('a11y.skipToContent')}
              </a>
            )}
            <Suspense fallback={null}>
              {!isPublicQuestionnaire && !isPrivateLinkSpace && !isPortal && <PublicHeader />}
            </Suspense>
            {!isPublicQuestionnaire && !isPrivateLinkSpace && !isPortal && <PublicAnalytics />}
            <Suspense
              fallback={
                <div role="status" style={{ padding: 32 }}>
                  {translate('shell.app.loading')}
                </div>
              }
            >
              <MainLandmark {...mainProps}>
                <Suspense
                  fallback={
                    <div role="status" style={{ padding: 32 }}>
                      {translate('shell.app.loading')}
                    </div>
                  }
                >
                  <Routes>
                    {/* Site vitrine */}
                    <Route path="/" element={<Home />} />
                    <Route path="/services/sites" element={<ServicesSites />} />
                    <Route path="/conseil-communication" element={<ConseilCommunication />} />
                    {/* Redirections : anciennes pages services fusionnées, /au-dela-du-site et /poles retirés de la nav */}
                    <Route path="/au-dela-du-site" element={<Navigate to="/conseil-communication" replace />} />
                    <Route path="/services/conseil" element={<Navigate to="/conseil-communication" replace />} />
                    <Route
                      path="/services/developpement"
                      element={<Navigate to="/conseil-communication#et-aussi" replace />}
                    />
                    <Route path="/services/communication" element={<Navigate to="/conseil-communication" replace />} />
                    <Route path="/poles" element={<Navigate to="/a-propos#poles" replace />} />
                    <Route path="/realisations" element={<Realisations />} />
                    <Route path="/realisations/plateformes/:slug" element={<PlateformeDemo />} />
                    <Route path="/realisations/:slug" element={<CaseStudyDetail />} />
                    <Route path="/methode" element={<Methode />} />
                    <Route path="/a-propos" element={<APropos />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/legal" element={<Legal />} />
                    <Route path="/cgu" element={<CGU />} />
                    <Route path="/cgv" element={<CGV />} />
                    <Route path="/confidentialite" element={<Confidentialite />} />
                    <Route path="/accessibilite" element={<Accessibilite />} />
                    <Route path="/questionnaire/creer/:token" element={<PublicQuestionnaireBuilder />} />
                    <Route path="/questionnaire/:token" element={<PublicQuestionnaire />} />

                    {/* Espace beta tests : le jeton du lien porte l'identité du
                    testeur, il n'y a donc ni compte ni session à créer. */}
                    <Route path="/beta/:token" element={<BetaTesterSpace />} />
                    <Route path="/payer/:token" element={<PaymentPage />} />
                    <Route path="/confirmer-email" element={<ConfirmEmailChange />} />
                    <Route path="/payer/succes" element={<PaymentPage result="success" />} />
                    <Route path="/payer/:token/annulation" element={<PaymentPage result="cancel" />} />

                    {/* Espace client */}
                    <Route path="/espace-client/login" element={<ClientLogin />} />
                    <Route path="/espace-client/invitation" element={<ClientProjectInvitationAccept />} />
                    <Route
                      path="/espace-client"
                      element={
                        <ProtectedRoute role="CLIENT" redirectTo="/espace-client/login">
                          <ClientShell />
                        </ProtectedRoute>
                      }
                    >
                      <Route index element={<ClientDashboard />} />
                      <Route path="documents" element={<ClientDocuments />} />
                      <Route path="fichiers" element={<ClientMyFiles />} />
                      <Route path="guide" element={<ClientGuide />} />
                      <Route path="profil" element={<ClientProfile />} />
                      <Route path="securite" element={<AccountSecurity />} />
                      {/* « nouvelle » avant « :id » : sinon le mot serait capturé comme identifiant. */}
                      <Route path="demandes" element={<ClientChangeRequests />} />
                      <Route path="demandes/nouvelle" element={<ClientChangeRequestNew />} />
                      <Route path="demandes/:id" element={<ClientChangeRequestDetail />} />
                      <Route path="projets/:id" element={<ClientProjectDetail />} />
                      <Route path="projets/:projectId/propositions/:proposalId" element={<ClientQuoteProposal />} />
                      <Route path="projets/:projectId/facturation" element={<ClientBilling />} />
                    </Route>

                    {/* Espace commercial externe : connexion par /admin/login */}
                    <Route
                      path="/commercial"
                      element={
                        <ProtectedRoute role="COMMERCIAL_EXTERNE" redirectTo="/admin/login">
                          <CommercialSpace />
                        </ProtectedRoute>
                      }
                    >
                      <Route index element={<CommercialLeads />} />
                      <Route path="calls" element={<CommercialCalls />} />
                      <Route path="rapports-scripts" element={<CommercialScriptReports />} />
                      <Route path="leads/:id" element={<CommercialLeadDetail />} />
                      <Route path="clients" element={<CommercialClients />} />
                      <Route path="commissions" element={<CommercialCommissions />} />
                      <Route
                        path="securite"
                        element={
                          <>
                            <AccountSecurity />
                            <CommercialBridgeSettings prefix="/api/commercial" />
                          </>
                        }
                      />
                    </Route>

                    {/* Admin */}
                    <Route path="/admin/login" element={<AdminLogin />} />
                    <Route
                      path="/admin/mfa-setup"
                      element={
                        <ProtectedRoute role={[...ADMIN_ROLES]} redirectTo="/admin/login">
                          <MfaSetup />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/admin"
                      element={
                        <ProtectedRoute role={[...ADMIN_ROLES]} redirectTo="/admin/login">
                          <AdminShell />
                        </ProtectedRoute>
                      }
                    >
                      <Route index element={<AccueilHub />} />
                      <Route path="mon-espace" element={<AccueilHub />} />
                      <Route path="decisions" element={<DecisionsList />} />
                      {Object.entries(LEGACY_ADMIN_LIST_ROUTES).map(([path, to]) => (
                        <Route
                          key={path}
                          path={path.slice('/admin/'.length)}
                          element={<LegacyAdminRedirect to={to} />}
                        />
                      ))}
                      {ADMIN_HUBS.inbox.tabs.map((tab) => (
                        <Route key={tab.to} path={tab.to.slice('/admin/'.length)} element={<InboxHub />} />
                      ))}
                      <Route path="inbox" element={<InboxHub />} />
                      {ADMIN_HUBS.analytics.tabs.map((tab) => (
                        <Route key={tab.to} path={tab.to.slice('/admin/'.length)} element={<AnalyticsHub />} />
                      ))}
                      {/* CRM en quatre moments : chaque sous-onglet accepte des sous-chemins
                        (`/*`) que son écran peut lire sans retoucher ce routage. */}
                      <Route path="crm" element={<CrmRootRedirect />} />
                      {ADMIN_HUBS.crm.tabs.flatMap((tab) => [
                        <Route key={tab.to} path={tab.to.slice('/admin/'.length)} element={<CrmHub />} />,
                        <Route key={`${tab.to}/*`} path={`${tab.to.slice('/admin/'.length)}/*`} element={<CrmHub />} />,
                      ])}
                      {CRM_MOMENTS.map((moment) => (
                        <Route key={moment.to} path={moment.to.slice('/admin/'.length)} element={<CrmHub />} />
                      ))}
                      <Route path={CRM_PLAN_PATH.slice('/admin/'.length)} element={<CrmHub />} />
                      {Object.entries(CRM_LEGACY_ROUTES).map(([path, to]) => (
                        <Route
                          key={path}
                          path={path.slice('/admin/'.length)}
                          element={<LegacyAdminRedirect to={to} />}
                        />
                      ))}
                      {ADMIN_HUBS.projets.tabs.map((tab) => (
                        <Route key={tab.to} path={tab.to.slice('/admin/'.length)} element={<ProjetsHub />} />
                      ))}
                      <Route path="projets" element={<ProjetsHub />} />
                      {ADMIN_HUBS.demandes.tabs.map((tab) => (
                        <Route key={tab.to} path={tab.to.slice('/admin/'.length)} element={<DemandesHub />} />
                      ))}
                      <Route path="demandes" element={<DemandesHub />} />
                      {ADMIN_HUBS.dev.tabs.map((tab) => (
                        <Route key={tab.to} path={tab.to.slice('/admin/'.length)} element={<DevHub />} />
                      ))}
                      {ADMIN_HUBS.equipe.tabs.map((tab) => (
                        <Route key={tab.to} path={tab.to.slice('/admin/'.length)} element={<EquipeHub />} />
                      ))}
                      <Route path="equipe" element={<EquipeHub />} />
                      {ADMIN_HUBS.formation.tabs.map((tab) => (
                        <Route key={tab.to} path={tab.to.slice('/admin/'.length)} element={<FormationHub />} />
                      ))}
                      <Route path="formation" element={<FormationHub />} />
                      {ADMIN_HUBS.systeme.tabs.map((tab) => (
                        <Route key={tab.to} path={tab.to.slice('/admin/'.length)} element={<SystemeHub />} />
                      ))}
                      <Route path="systeme" element={<SystemeHub />} />
                      <Route path="profil" element={<AdminProfile />} />
                      <Route path="securite" element={<AccountSecurity />} />
                      <Route path="mon-releve" element={<MyAccountingStatement />} />

                      {/* Clients */}
                      <Route
                        path="comptes-clients/nouveau"
                        element={
                          <RequirePermission permission={PERMISSIONS.MANAGE_CLIENTS} redirectTo="/admin">
                            <ClientAccountNew />
                          </RequirePermission>
                        }
                      />
                      <Route
                        path="comptes-clients/:userId"
                        element={
                          <RequirePermission permission={PERMISSIONS.MANAGE_CLIENTS} redirectTo="/admin">
                            <ClientAccountDetail />
                          </RequirePermission>
                        }
                      />

                      {/* Admins */}
                      <Route
                        path="comptes-admin/nouveau"
                        element={
                          <RequirePermission permission={PERMISSIONS.MANAGE_ADMINS} redirectTo="/admin">
                            <AdminNew />
                          </RequirePermission>
                        }
                      />
                      <Route
                        path="comptes-admin/:userId"
                        element={
                          <RequirePermission permission={PERMISSIONS.MANAGE_ADMINS} redirectTo="/admin">
                            <AdminEdit />
                          </RequirePermission>
                        }
                      />

                      <Route
                        path="calendrier"
                        element={
                          <RequirePermission permission={PERMISSIONS.VIEW_PROJECTS} redirectTo="/admin">
                            <Calendar />
                          </RequirePermission>
                        }
                      />
                      <Route
                        path="projets/nouveau"
                        element={
                          <RequirePermission permission={PERMISSIONS.EDIT_PROJECTS} redirectTo="/admin">
                            <ProjectForm />
                          </RequirePermission>
                        }
                      />
                      <Route
                        path="projets/:id"
                        element={
                          <RequirePermission permission={PERMISSIONS.VIEW_PROJECTS} redirectTo="/admin">
                            <AdminProjectDetail />
                          </RequirePermission>
                        }
                      />
                      {/* Redirects: /admin/projects/* → /admin/projets/* */}
                      <Route path="projects/:id" element={<ProjectsRedirect />} />
                      <Route
                        path="crm/leads/:leadId"
                        element={
                          <RequirePermission permission={PERMISSIONS.VIEW_CRM} redirectTo="/admin">
                            <CrmHub />
                          </RequirePermission>
                        }
                      />
                      <Route
                        path="demandes-clients/:id"
                        element={
                          <RequirePermission permission={PERMISSIONS.VIEW_CHANGE_REQUESTS} redirectTo="/admin">
                            <AdminChangeRequestDetail />
                          </RequirePermission>
                        }
                      />
                      <Route
                        path="propositions-devis"
                        element={
                          <RequirePermission permission={PERMISSIONS.MANAGE_BILLING} redirectTo="/admin">
                            <AdminQuoteProposalList />
                          </RequirePermission>
                        }
                      />
                      <Route
                        path="propositions-devis/nouvelle"
                        element={
                          <RequirePermission permission={PERMISSIONS.MANAGE_BILLING} redirectTo="/admin">
                            <AdminQuoteProposalEditor />
                          </RequirePermission>
                        }
                      />
                      <Route
                        path="propositions-devis/:proposalId"
                        element={
                          <RequirePermission permission={PERMISSIONS.MANAGE_BILLING} redirectTo="/admin">
                            <AdminQuoteProposalEditor />
                          </RequirePermission>
                        }
                      />
                      <Route
                        path="dev/issues/:issueId"
                        element={
                          <RequirePermission permission={PERMISSIONS.VIEW_DEV} redirectTo="/admin">
                            <DevWorkspace />
                          </RequirePermission>
                        }
                      />
                      <Route
                        path="dev/projects/:projectId"
                        element={
                          <RequirePermission permission={PERMISSIONS.VIEW_DEV} redirectTo="/admin">
                            <DevProjectCockpit />
                          </RequirePermission>
                        }
                      />
                      <Route
                        path="beta/campaigns/:campaignId"
                        element={
                          <RequirePermission permission={PERMISSIONS.VIEW_BETA} redirectTo="/admin">
                            <BetaCampaignCockpit />
                          </RequirePermission>
                        }
                      />
                      <Route
                        path="stagiaires/:id"
                        element={
                          <ProtectedRoute role={['SUPER_ADMIN', 'RH']} redirectTo="/admin/login">
                            <InternDetail />
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        path="projets-internes/:id"
                        element={
                          <RequirePermission permission={PERMISSIONS.VIEW_PROJECTS} redirectTo="/admin">
                            <InternalProjectDetail />
                          </RequirePermission>
                        }
                      />
                      <Route
                        path="ressources"
                        element={
                          <RequirePermission permission={PERMISSIONS.VIEW_CONTENT} redirectTo="/admin">
                            <Resources />
                          </RequirePermission>
                        }
                      />
                      <Route
                        path="filiales/:id"
                        element={
                          <ProtectedRoute role={['SUPER_ADMIN']} redirectTo="/admin">
                            <SubsidiaryDetail />
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        path="projets/fiches/:slug"
                        element={
                          <ProtectedRoute
                            role={[
                              'SUPER_ADMIN',
                              'ADMIN',
                              'MANAGER',
                              'RH',
                              'COMMERCIAL',
                              'COMPTABLE',
                              'VIEWER',
                              'STAGIAIRE',
                            ]}
                            redirectTo="/admin"
                          >
                            <ProjectSheetDetail />
                          </ProtectedRoute>
                        }
                      />
                      {/* Intentionnellement non protégé: accessible à tout admin authentifié (ProtectedRoute parent suffit) */}
                      <Route path="guide" element={<AdminGuide />} />

                      {/* Comptabilité */}
                      <Route
                        path="comptabilite/stripe"
                        element={
                          <RequirePermission permission={PERMISSIONS.VIEW_ACCOUNTING} redirectTo="/admin">
                            <StripeEventsPage />
                          </RequirePermission>
                        }
                      />
                      <Route
                        path="comptabilite/projets"
                        element={
                          <RequirePermission permission={PERMISSIONS.VIEW_ACCOUNTING} redirectTo="/admin">
                            <ProjectFinanceDashboard />
                          </RequirePermission>
                        }
                      />
                      <Route
                        path="comptabilite/beneficiaires"
                        element={
                          <RequirePermission permission={PERMISSIONS.VIEW_ACCOUNTING} redirectTo="/admin">
                            <AccountingBeneficiaries />
                          </RequirePermission>
                        }
                      />
                      <Route
                        path="comptabilite/beneficiaires/:id"
                        element={
                          <RequirePermission permission={PERMISSIONS.VIEW_ACCOUNTING} redirectTo="/admin">
                            <AccountingBeneficiaryDetail />
                          </RequirePermission>
                        }
                      />
                      <Route
                        path="comptabilite/modeles-repartition"
                        element={
                          <RequirePermission permission={PERMISSIONS.VIEW_ACCOUNTING} redirectTo="/admin">
                            <AccountingShareTemplates />
                          </RequirePermission>
                        }
                      />
                      <Route
                        path="comptabilite"
                        element={
                          <RequirePermission permission={PERMISSIONS.VIEW_ACCOUNTING} redirectTo="/admin">
                            <AccountingDashboard />
                          </RequirePermission>
                        }
                      />
                      <Route
                        path="comptabilite/parametres"
                        element={
                          <RequirePermission
                            permission={PERMISSIONS.MANAGE_ACCOUNTING}
                            redirectTo="/admin/comptabilite"
                          >
                            <AccountingSettings />
                          </RequirePermission>
                        }
                      />
                      <Route
                        path="comptabilite/plan-comptable"
                        element={
                          <RequirePermission permission={PERMISSIONS.VIEW_ACCOUNTING} redirectTo="/admin">
                            <ChartOfAccounts />
                          </RequirePermission>
                        }
                      />
                      <Route
                        path="comptabilite/journaux"
                        element={
                          <RequirePermission permission={PERMISSIONS.VIEW_ACCOUNTING} redirectTo="/admin">
                            <AccountingJournals />
                          </RequirePermission>
                        }
                      />
                      <Route
                        path="comptabilite/ecritures"
                        element={
                          <RequirePermission permission={PERMISSIONS.VIEW_ACCOUNTING} redirectTo="/admin">
                            <AccountingEntries />
                          </RequirePermission>
                        }
                      />
                      <Route
                        path="comptabilite/ecritures/nouvelle"
                        element={
                          <RequirePermission
                            permission={PERMISSIONS.MANAGE_ACCOUNTING}
                            redirectTo="/admin/comptabilite"
                          >
                            <AccountingEntryForm />
                          </RequirePermission>
                        }
                      />
                      <Route
                        path="comptabilite/ecritures/:id"
                        element={
                          <RequirePermission permission={PERMISSIONS.VIEW_ACCOUNTING} redirectTo="/admin">
                            <AccountingEntryDetail />
                          </RequirePermission>
                        }
                      />
                      <Route
                        path="comptabilite/grand-livre"
                        element={
                          <RequirePermission permission={PERMISSIONS.VIEW_ACCOUNTING} redirectTo="/admin">
                            <GeneralLedger />
                          </RequirePermission>
                        }
                      />
                      <Route
                        path="comptabilite/balance"
                        element={
                          <RequirePermission permission={PERMISSIONS.VIEW_ACCOUNTING} redirectTo="/admin">
                            <TrialBalance />
                          </RequirePermission>
                        }
                      />
                      <Route
                        path="comptabilite/bilan"
                        element={
                          <RequirePermission permission={PERMISSIONS.VIEW_ACCOUNTING} redirectTo="/admin">
                            <BalanceSheet />
                          </RequirePermission>
                        }
                      />
                      <Route
                        path="comptabilite/resultat"
                        element={
                          <RequirePermission permission={PERMISSIONS.VIEW_ACCOUNTING} redirectTo="/admin">
                            <IncomeStatement />
                          </RequirePermission>
                        }
                      />
                      <Route
                        path="comptabilite/tva"
                        element={
                          <RequirePermission permission={PERMISSIONS.VIEW_VAT} redirectTo="/admin">
                            <VatDeclarations />
                          </RequirePermission>
                        }
                      />
                      <Route
                        path="comptabilite/tva/:id"
                        element={
                          <RequirePermission permission={PERMISSIONS.VIEW_VAT} redirectTo="/admin">
                            <VatDeclarationDetail />
                          </RequirePermission>
                        }
                      />
                      <Route
                        path="comptabilite/fec"
                        element={
                          <RequirePermission permission={PERMISSIONS.EXPORT_FEC} redirectTo="/admin">
                            <FecExport />
                          </RequirePermission>
                        }
                      />
                      <Route
                        path="comptabilite/lettrage"
                        element={
                          <RequirePermission permission={PERMISSIONS.MANAGE_ACCOUNTING} redirectTo="/admin">
                            <Lettrage />
                          </RequirePermission>
                        }
                      />
                      <Route
                        path="comptabilite/sources-externes"
                        element={
                          <RequirePermission permission={PERMISSIONS.MANAGE_EXTERNAL_SOURCES} redirectTo="/admin">
                            <ExternalSources />
                          </RequirePermission>
                        }
                      />
                      <Route
                        path="comptabilite/sources-externes/:id"
                        element={
                          <RequirePermission permission={PERMISSIONS.MANAGE_EXTERNAL_SOURCES} redirectTo="/admin">
                            <ExternalSourceDetail />
                          </RequirePermission>
                        }
                      />
                      <Route
                        path="comptabilite/file-attente"
                        element={
                          <RequirePermission permission={PERMISSIONS.MANAGE_ACCOUNTING} redirectTo="/admin">
                            <DraftQueue />
                          </RequirePermission>
                        }
                      />
                      <Route
                        path="comptabilite/audit"
                        element={
                          <RequirePermission permission={PERMISSIONS.VIEW_ACCOUNTING} redirectTo="/admin">
                            <AccountingAuditLog />
                          </RequirePermission>
                        }
                      />
                    </Route>
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </Suspense>
              </MainLandmark>
              <CookieConsent />
              <ToastContainer />
              <DialogHost />
              {isAdminArea && <SearchModal />}
            </Suspense>
            <Suspense fallback={null}>
              {!isPublicQuestionnaire && !isPrivateLinkSpace && !isPortal && <PublicFooter />}
            </Suspense>
          </ToastProvider>
        </ThemeProvider>
      </I18nProvider>
    </ErrorBoundary>
  )
}

function App() {
  return <AppShell />
}

export default App
