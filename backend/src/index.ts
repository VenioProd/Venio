import './types/express.js'

import path from 'path'
import { fileURLToPath } from 'url'
import { createServer } from 'http'
import express, { type Request, type Response, type NextFunction } from 'express'
import cors from 'cors'
import helmet from 'helmet'
import compression from 'compression'
import rateLimit from 'express-rate-limit'
import { pinoHttp } from 'pino-http'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import logger from './lib/logger.js'
import { redactUrl } from './lib/security/redactUrl.js'
import { checkAppUrlConfig } from './lib/appUrls.js'
import { EnvValidationError, validateEnv } from './lib/env.js'

// Version applicative pour les health checks et les headers
import { existsSync, readFileSync } from 'fs'
const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf-8')) as { version: string }
const APP_VERSION = pkg.version

import authRoutes from './routes/auth.js'
import mobileAuthRoutes from './routes/mobileAuth.js'
import mobilePushRoutes from './routes/mobile/push.js'
import mobilePreferenceRoutes from './routes/mobile/preferences.js'
import adminQuoteTemplateRoutes from './routes/admin/quoteTemplates.js'
import mobileTodayRoutes from './routes/mobile/today.js'
import mobileSyncRoutes from './routes/mobile/sync.js'
import mobileInteractionRoutes from './routes/mobile/interactions.js'
import mobileSalesTargetRoutes from './routes/mobile/salesTargets.js'
import adminSalesTargetRoutes from './routes/admin/salesTargets.js'
import projectRoutes from './routes/projects.js'
import documentRoutes from './routes/documents.js'
import adminUserRoutes from './routes/admin/users.js'
import adminClientRoutes from './routes/admin/clients/index.js'
import adminAdminsRoutes from './routes/admin/admins.js'
import adminMembersRoutes from './routes/admin/members.js'
// Router parent qui consolide tous les sous-routers sous /api/admin/projects
// (core, sections, items, tasks, messages) — avant ce refactor, 5 mounts distincts.
import adminProjectsRouter from './routes/admin/projects/index.js'
import adminBillingRoutes from './routes/admin/billing.js'
import adminQuoteProposalRoutes from './routes/admin/quoteProposals.js'
import adminCrmRoutes from './routes/admin/crm.js'
import adminCrmExtrasRoutes from './routes/admin/crmExtras.js'
import adminCrmSettingsAuditRoutes from './routes/admin/crmSettingsAudit.js'
import adminCrmSuppressionRoutes from './routes/admin/crmSuppression.js'
import adminProspectingRoutes from './routes/admin/prospecting.js'
import publicProspectMockupRoutes from './routes/public/prospectMockups.js'
import adminCallScriptReportRoutes from './routes/admin/callScriptReports.js'
import adminCallDeskRoutes from './routes/admin/callDesk.js'
import adminInteractionRoutes from './routes/admin/interactions.js'
import adminNotificationRoutes from './routes/admin/notifications.js'
import pushRoutes from './routes/push.js'
import notificationPreferencesRoutes from './routes/notificationPreferences.js'
import adminDashboardRoutes from './routes/admin/dashboard.js'
import adminDecisionRoutes from './routes/admin/decisions.js'
import adminInboxRoutes from './routes/admin/inbox.js'
import adminSearchRoutes from './routes/admin/search.js'
import adminTemplateRoutes from './routes/admin/templates.js'
import adminAnalyticsRoutes from './routes/admin/analytics.js'
import adminCalendarRoutes from './routes/admin/calendar.js'
import adminAuditRoutes from './routes/admin/audit.js'
import adminTwoFactorRoutes from './routes/admin/twoFactor.js'
import adminBackupRoutes from './routes/admin/backup.js'
import adminQualiopiRoutes from './routes/admin/qualiopi.js'
import adminQualiopiQuestRoutes from './routes/admin/qualiopiQuestionnaires.js'
import publicQuestionnaireRoutes from './routes/public/questionnaire.js'
import publicContactRoutes from './routes/public/contact.js'
import publicUnsubscribeRoutes from './routes/public/unsubscribe.js'
import publicAnalyticsRoutes from './routes/public/analytics.js'
import artoseraDevisRoutes from './routes/public/artoseraDevis.js'
import { withArtoseraSiteCorsBypass } from './lib/artosera/origin.js'
import adminTicketRoutes from './routes/admin/tickets.js'
import adminChangeRequestRoutes from './routes/admin/changeRequests.js'
import adminGestionRoutes from './routes/admin/gestion.js'
import adminTaskBulkRoutes from './routes/admin/tasksBulk.js'
import adminBriefRoutes from './routes/admin/briefs.js'
import adminToolAccessRoutes from './routes/admin/toolAccess.js'
import adminAutomationRoutes from './routes/admin/automations.js'
import adminInternRoutes from './routes/admin/interns/index.js'
import adminEmailComposerRoutes from './routes/admin/emailComposer.js'
import adminInternalProjectRoutes from './routes/admin/internalProjects.js'
import adminArrowPilotageRoutes from './routes/admin/arrowPilotage.js'
import adminSubsidiaryRoutes from './routes/admin/subsidiaries.js'
import adminProjectSheetRoutes from './routes/admin/projectSheets.js'
import adminResourceRoutes from './routes/admin/resources.js'
import adminAccountingRoutes from './routes/admin/accounting/index.js'
import adminAgentTokenRoutes from './routes/admin/agentTokens.js'
import adminWebhookRoutes from './routes/admin/webhooks.js'
import adminDevRoutes from './routes/admin/dev/index.js'
import adminBetaRoutes from './routes/admin/beta/index.js'
import betaTesterRoutes from './routes/beta/index.js'
import adminEducationRoutes from './routes/admin/education/index.js'
import avatarRoutes from './routes/avatars.js'
import externalRoutes from './routes/external.js'
import stripeRoutes from './routes/stripe.js'
import publicPayRoutes from './routes/public/pay.js'
import agentRoutes from './routes/agent/index.js'
import { requestIdMiddleware } from './routes/agent/_middleware/errors.js'
import { agentJsonBodyParser } from './routes/agent/_middleware/jsonBody.js'
import adminMessagingRoutes from './routes/admin/messaging.js'
import adminHealthRoutes from './routes/admin/health.js'
import adminActivityCenterRoutes from './routes/admin/activityCenter.js'
import adminWorkspaceRoutes from './routes/admin/workspace.js'
import adminHomeRoutes from './routes/admin/home.js'
import commercialRoutes from './routes/commercial/index.js'
import telephonyRoutes from './routes/telephony/index.js'
import { ensurePhoneSuppressionIndexes } from './lib/callGuards.js'
import { telephonyCspSources } from './lib/telephony/index.js'
import adminExternalSalesRoutes from './routes/admin/externalSales.js'
import clientProjectContentRoutes from './routes/client/projectContent.js'
import clientProjectPhaseRoutes from './routes/client/projectPhases.js'
import clientMessageRoutes from './routes/client/messages.js'
import clientCollaborationRoutes from './routes/client/collaboration.js'
import clientQuoteRoutes from './routes/client/quotes.js'
import clientChangeRequestRoutes from './routes/client/changeRequests.js'
import clientVaultRoutes from './routes/client/vault.js'
import clientFileRoutes from './routes/client/files.js'
import { initInternalMessagingSocket } from './realtime/internalMessagingSocket.js'
import { attachLiveTranscriptionServer } from './lib/liveTranscription/streamServer.js'
import { liveTranscriptRoutes } from './lib/liveTranscription/routes.js'
import bcrypt from 'bcryptjs'
import User from './models/User.js'
import StripeEvent from './models/StripeEvent.js'
import InvoicePaymentLink from './models/InvoicePaymentLink.js'
import SalesCommission from './models/SalesCommission.js'
import { startScheduler, stopScheduler, waitForCrmSchedulerIdle } from './lib/crmScheduler.js'
import { startCallPipeline } from './lib/telephony/recording.js'
import { ensureAuditLogTtl } from './lib/auditRetention.js'
import { initAutomationEngine } from './automation/index.js'
import { stopAutomationScheduler } from './automation/scheduler.js'
import { releaseInterruptedAutomations, waitForRunningAutomations } from './automation/engine.js'
import {
  startSubscriptionInvoiceScheduler,
  stopSubscriptionInvoiceScheduler,
} from './lib/projectFinance/subscriptionScheduler.js'
import { startAutoLockScheduler, stopAutoLockScheduler } from './lib/accounting/autoLock.js'
import { startRepoQualityScheduler, stopRepoQualityScheduler } from './lib/dev/repoQualityScheduler.js'
import { initSentry, Sentry } from './lib/sentry.js'
import { createShutdown, installProcessHandlers } from './lib/shutdown.js'
import auth from './middleware/auth.js'
import requireMfa from './middleware/mfa.js'
import { requireAdmin } from './middleware/role.js'
import apiNotFound from './middleware/apiNotFound.js'
import { jsonBodyErrorHandler } from './middleware/jsonBodyErrors.js'

dotenv.config()

// Variables d'environnement : refus de démarrer, message unique et lisible, si une
// variable obligatoire manque ou est mal formée (voir lib/env.ts et .env.example).
try {
  validateEnv(process.env, { warn: (m) => logger.warn(m), info: (m) => logger.info(m) })
} catch (err) {
  if (err instanceof EnvValidationError) {
    logger.fatal(err.message)
    console.error(err.message)
    process.exit(1)
  }
  throw err
}

// Sentry — appelé tout en haut pour permettre l'instrumentation auto. No-op si pas de DSN.
initSentry()

// Filets globaux et arrêt propre (SIGTERM/SIGINT) : voir lib/shutdown.ts.
let shutdown: ReturnType<typeof createShutdown> | null = null
installProcessHandlers({ report: (err) => Sentry.captureException(err), getShutdown: () => shutdown })

const app = express()
const port = process.env.PORT || 3000
const mongoUri = process.env.MONGODB_URI
const isProd = process.env.NODE_ENV === 'production'
const corsOrigin = process.env.CORS_ORIGIN || 'http://localhost:5001'

if (isProd) {
  app.set('trust proxy', 1)
}

if (!mongoUri) {
  throw new Error('MONGODB_URI is required')
}

// URL publique des liens d'emails : PUBLIC_APP_URL obligatoire en production.
checkAppUrlConfig(process.env, (message) => logger.warn(message))

// Security headers
// scriptSrc : pas de 'unsafe-inline' — l'app n'a aucun <script> inline. Le fond
// animé est désormais rendu en CSS, donc aucun CDN JavaScript n'est chargé. Si
// Sentry est activé, son origine est ajoutée à connectSrc.
const sentryIngest = process.env.SENTRY_DSN ? new URL(process.env.SENTRY_DSN).origin : null
// Signalisation du SDK Voice de Twilio : ouverte seulement quand la téléphonie est configurée.
const telephonyCsp = telephonyCspSources()
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    contentSecurityPolicy: isProd
      ? {
          directives: {
            defaultSrc: ["'self'"],
            scriptSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
            fontSrc: ["'self'", 'https://fonts.gstatic.com'],
            imgSrc: ["'self'", 'data:', 'blob:'],
            connectSrc: ["'self'", ...(sentryIngest ? [sentryIngest] : []), ...telephonyCsp.connectSrc],
            // blob: : aperçu des vidéos et audios téléversés ; data: : pistes de sous-titres
            // WebVTT jointes (AccessibleMedia). Plus Twilio quand la téléphonie est configurée.
            mediaSrc: ["'self'", 'blob:', 'data:', ...telephonyCsp.mediaSrc],
            frameSrc: ["'self'", 'blob:'],
            objectSrc: ["'none'"],
            baseUri: ["'self'"],
          },
        }
      : false,
  }),
)

// Force HTTPS in production, but keep the local Docker healthcheck reachable.
if (isProd) {
  app.use((req, res, next) => {
    if (req.path === '/api/health') return next()
    if (req.headers['x-forwarded-proto'] !== 'https') {
      return res.redirect(301, `https://${req.headers.host}${req.url}`)
    }
    next()
  })
}

// Compression : Brotli lorsque le navigateur l'accepte, gzip sinon. Le seuil
// évite de compresser les très petites réponses, pour lesquelles le coût CPU
// serait supérieur au gain réseau.
app.use(
  compression({
    threshold: 1024,
    brotli: {},
  }),
)

// CORS — global limité à CORS_ORIGIN. Seule exception : la route publique du
// devis Artosera appelée depuis artosera.com, qui porte son propre CORS (sans
// credentials) dans son router. Voir lib/artosera/origin.ts.
app.use(
  withArtoseraSiteCorsBypass(
    cors({
      origin: corsOrigin,
      credentials: true,
    }),
  ),
)

// Global rate limit: 200 requests per minute per IP
app.use(
  '/api',
  rateLimit({
    windowMs: 60 * 1000,
    max: 200,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Trop de requêtes, veuillez réessayer dans un instant.' },
  }),
)

// Routes des sources externes (Arrow, ecom-bcg, etc.).
// IMPORTANT : ce router est monté AVANT express.json() car la vérification
// HMAC nécessite le raw body en bytes. Le router gère son propre body parsing
// via express.raw() puis parse manuellement le JSON.
app.use('/api/external', externalRoutes)
app.use('/api/stripe', stripeRoutes)
// Webhooks Twilio : formulaire signé, parsé par le routeur lui-même.
app.use('/api/telephony', telephonyRoutes)

// API agent : limite body plus haute (8 MiB) pour permettre l'upload de
// documents en base64 (jusqu'à ~5 MiB bruts ≈ 6,7 MiB encodés). Le wrapper
// conserve le format d'erreur agent pour les JSON invalides et les payloads
// trop volumineux. Il doit être monté avant le parser global (2 MiB).
app.use('/api/v1/agent', requestIdMiddleware, agentJsonBodyParser, agentRoutes)

// Devis Artosera : route publique appelée par la page commerciale, qui poste
// son PDF en base64. Montée ici, avant le parser global (2 MiB), car elle
// porte son propre parser à 8 MiB. Elle gère ses erreurs de parsing.
app.use('/api/artosera', artoseraDevisRoutes)

app.use(express.json({ limit: '2mb' }))
app.use('/api/public/pay', publicPayRoutes)

// Logging requêtes — pino-http (remplace morgan)
import type { IncomingMessage, ServerResponse } from 'http'
app.use(
  pinoHttp({
    logger,
    serializers: {
      // Liens de paiement, testeur beta, questionnaire, désinscription, réinitialisation :
      // les jetons portés par l'URL ne doivent jamais atteindre les journaux (audit S-10).
      req: (req: { url?: string; headers?: Record<string, unknown> }) => ({
        ...req,
        url: redactUrl(req.url),
        headers: { ...req.headers, referer: undefined },
      }),
    },
    customLogLevel: function (_req: IncomingMessage, res: ServerResponse, err?: Error) {
      if (err || res.statusCode >= 500) return 'error'
      if (res.statusCode >= 400) return 'warn'
      return 'info'
    },
    // En prod : volumes élevés → on évite de logger les health checks et assets statiques
    autoLogging: {
      ignore: (req: IncomingMessage) => {
        const url = req.url ?? ''
        return (
          url === '/api/health' ||
          url.startsWith('/api/avatars/') ||
          url.startsWith('/api/assets/') ||
          url.startsWith('/assets/') ||
          url.startsWith('/api/public/analytics/')
        )
      },
    },
  }),
)

// Healthcheck applicatif — ping Mongo + version. Non bloquant (Mongo down → status: degraded).
app.get('/api/health', async (_req: Request, res: Response) => {
  const mongoState = mongoose.connection.readyState
  const mongoOk = mongoState === 1
  let mongoPing: number | null = null
  if (mongoOk) {
    const start = Date.now()
    try {
      await mongoose.connection.db?.admin().ping()
      mongoPing = Date.now() - start
    } catch {
      // ping failed — fall through, status reflects mongoOk=false
    }
  }

  const overallOk = mongoOk && mongoPing !== null
  res.setHeader('Cache-Control', 'no-store')
  res.status(overallOk ? 200 : 503).json({
    status: overallOk ? 'ok' : 'degraded',
    version: APP_VERSION,
    commitSha: process.env.VENIO_BUILD_SHA || null,
    uptime: Math.round(process.uptime()),
    mongo: { ok: mongoOk, state: mongoState, pingMs: mongoPing },
    checkedAt: new Date().toISOString(),
  })
})

// Login bruteforce : 5 tentatives /15 min /IP, skip success (compteur n'avance que sur 4xx/5xx)
// Plus strict que le quota général. Voir SECURITY.md.
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  message: { error: 'Trop de tentatives de connexion. Réessayez dans 15 minutes.' },
})
// Reset / forgot password : 3 demandes /15 min /IP (anti-énumération + anti-spam mail)
const passwordResetLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 3,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Trop de demandes. Réessayez dans 15 minutes.' },
})
// Quota global sur les autres endpoints /api/auth (signup, refresh, etc.) — 20/min
const authLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Trop de tentatives, veuillez réessayer dans une minute.' },
})
app.use('/api/avatars', avatarRoutes)
app.use('/api/auth/login', loginLimiter)
// Second temps de la connexion 2FA : même quota d'échecs que le mot de passe (VENIO-117).
app.use('/api/auth/mfa/verify', loginLimiter)
// App native : même quota de tentatives que le login web, partagé par IP.
app.use('/api/auth/mobile/login', loginLimiter)
app.use('/api/auth/mobile', authLimiter, mobileAuthRoutes)
app.use('/api/auth/forgot-password', passwordResetLimiter)
app.use('/api/auth/reset-password', passwordResetLimiter)
app.use('/api/auth', authLimiter, authRoutes)

app.use('/api/projects', projectRoutes)
app.use('/api/documents', documentRoutes)
app.use('/api/push', pushRoutes)
app.use('/api/mobile/push', auth, mobilePushRoutes)
app.use('/api/mobile/preferences', auth, mobilePreferenceRoutes)
app.use('/api/notification-preferences', notificationPreferencesRoutes)

app.use('/api/admin/users', auth, requireMfa, adminUserRoutes)
app.use('/api/admin/clients', adminClientRoutes)
app.use('/api/admin/admins', auth, requireMfa, adminAdminsRoutes)
app.use('/api/admin/members', auth, requireMfa, requireAdmin, adminMembersRoutes)
// Un seul mount pour /api/admin/projects — voir routes/admin/projects/index.ts
app.use('/api/admin/projects', adminProjectsRouter)
app.use('/api/admin/billing', adminBillingRoutes)
app.use('/api/admin/quote-proposals', adminQuoteProposalRoutes)
app.use('/api/admin/quote-templates', adminQuoteTemplateRoutes)
app.use('/api/mobile/today', mobileTodayRoutes)
app.use('/api/mobile/sync', mobileSyncRoutes)
app.use('/api/mobile/interactions', mobileInteractionRoutes)
app.use('/api/mobile/sales-targets', mobileSalesTargetRoutes)
app.use('/api/admin/sales-targets', adminSalesTargetRoutes)
app.use('/api/admin/crm/suppression', adminCrmSuppressionRoutes)
app.use('/api/admin/prospecting', adminProspectingRoutes)
// Rapports hebdomadaires des scripts d'appel (vague 4, lot K).
app.use('/api/admin/crm/script-reports', adminCallScriptReportRoutes)
// Validation complémentaire et journal d'audit des réglages CRM, avant la route qui les écrit.
app.use('/api/admin/crm/settings', adminCrmSettingsAuditRoutes)
app.use('/api/admin/crm', adminCrmExtrasRoutes)
app.use('/api/admin/crm', adminCrmRoutes)
// Transcription en direct (lot J) : flux SSE de l'auteur de l'appel, avant les routeurs du poste d'appel.
app.use('/api/admin/call-desk', liveTranscriptRoutes.team)
app.use('/api/commercial', liveTranscriptRoutes.rep)
// Poste d'appel de l'équipe : les routeurs de l'espace commercial, avec le périmètre de l'équipe.
app.use('/api/admin/call-desk', adminCallDeskRoutes)
// Commerciaux externes : leur espace, et son pilotage côté équipe.
app.use('/api/commercial', commercialRoutes)
app.use('/api/admin/external-sales', adminExternalSalesRoutes)
app.use('/api/admin/interactions', adminInteractionRoutes)
app.use('/api/admin/notifications', adminNotificationRoutes)
app.use('/api/admin/dashboard', adminDashboardRoutes)
app.use('/api/admin/workspace', adminWorkspaceRoutes)
app.use('/api/admin/home', adminHomeRoutes)
app.use('/api/admin/decisions', adminDecisionRoutes)
app.use('/api/admin/inbox', adminInboxRoutes)
app.use('/api/admin/search', adminSearchRoutes)
app.use('/api/admin/templates', adminTemplateRoutes)
app.use('/api/admin/analytics', adminAnalyticsRoutes)
app.use('/api/admin/calendar', adminCalendarRoutes)
app.use('/api/admin/audit', adminAuditRoutes)
app.use('/api/admin/2fa', adminTwoFactorRoutes)
app.use('/api/admin/backups', auth, requireMfa, adminBackupRoutes)
app.use('/api/admin/qualiopi', adminQualiopiRoutes)
app.use('/api/admin/qualiopi-questionnaires', adminQualiopiQuestRoutes)
app.use('/api/questionnaire', publicQuestionnaireRoutes)
app.use('/api/contact', publicContactRoutes)
// Lien de désinscription des e-mails de prospection du CRM (RGPD).
app.use('/api/public/unsubscribe', publicUnsubscribeRoutes)
// Maquettes de site montrées aux prospects (page isolée, sans script).
app.use('/api/public/maquettes', publicProspectMockupRoutes)
app.use('/api/public/analytics', publicAnalyticsRoutes)
app.use('/api/admin/tickets', adminTicketRoutes)
app.use('/api/admin/change-requests', adminChangeRequestRoutes)
app.use('/api/admin/gestion', adminGestionRoutes)
app.use('/api/admin/tasks', adminTaskBulkRoutes)
app.use('/api/admin/briefs', adminBriefRoutes)
app.use('/api/admin/tool-access', auth, requireMfa, adminToolAccessRoutes)
app.use('/api/admin/automations', adminAutomationRoutes)
app.use('/api/admin/interns', auth, requireAdmin, adminInternRoutes)
app.use('/api/admin/email-composer', adminEmailComposerRoutes)
app.use('/api/admin/internal-projects', adminInternalProjectRoutes)
app.use('/api/admin/arrow-pilotage', adminArrowPilotageRoutes)
app.use('/api/admin/subsidiaries', adminSubsidiaryRoutes)
app.use('/api/admin/project-sheets', adminProjectSheetRoutes)
app.use('/api/admin/resources', adminResourceRoutes)
app.use('/api/admin/accounting', auth, requireMfa, adminAccountingRoutes)
app.use('/api/admin/messaging', adminMessagingRoutes)
app.use('/api/admin/health', adminHealthRoutes)
app.use('/api/admin/activity-center', adminActivityCenterRoutes)

// Webhooks sortants (pipeline d'événements vers Kuro) — UI : /admin/webhooks.
app.use('/api/admin/webhooks', adminWebhookRoutes)

// Gestion des tokens d'API agent (admin JWT) — UI : /admin/agents.
// NB : l'API agent elle-même (/api/v1/agent) est montée plus haut, AVANT le
// express.json global, pour autoriser un body plus volumineux (upload base64).
app.use('/api/admin/agent-tokens', auth, requireMfa, adminAgentTokenRoutes)

// Dev workspace (suivi développement type Linear, séparé de Projets clients).
app.use('/api/admin/dev', adminDevRoutes)

// Espace beta tests : pilotage côté équipe, et surface publique pour les
// testeurs invités, authentifiée par le seul jeton porté par leur lien.
app.use('/api/admin/beta', adminBetaRoutes)
app.use('/api/beta', betaTesterRoutes)
app.use('/api/admin/education', adminEducationRoutes)

// Routes client pour le contenu des projets
app.use('/api/projects', clientProjectContentRoutes)
app.use('/api/projects', clientProjectPhaseRoutes)
app.use('/api/projects', clientMessageRoutes)
app.use('/api/projects', clientCollaborationRoutes)
// Signature de devis : 10 tentatives /15 min /IP, aligné sur l'acceptation d'invitation.
app.use(
  '/api/projects/:projectId/proposals/:id/sign',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Trop de tentatives de signature. Réessayez plus tard.' },
  }),
)
app.use('/api/projects', clientQuoteRoutes)
// Ressource scopée compte (et non projet) : préfixe dédié /api/client.
app.use('/api/client/change-requests', clientChangeRequestRoutes)

app.use('/api/client', clientVaultRoutes)
app.use('/api/client', clientFileRoutes)

// This must stay after every /api mount and before static files / the SPA
// fallback. app.all covers the namespace root, unknown GET, mutations and
// non-standard API methods.
app.all(['/api', '/api/{*path}'], apiNotFound)

// Redirections 301 : pages services fusionnées dans /conseil-communication et /poles
// retiré de la navigation publique (contenu repris dans /a-propos).
const legacyPublicRedirects: Record<string, string> = {
  '/au-dela-du-site': '/conseil-communication',
  '/services/conseil': '/conseil-communication',
  '/services/developpement': '/conseil-communication#et-aussi',
  '/services/communication': '/conseil-communication',
  '/poles': '/a-propos#poles',
}
app.get(Object.keys(legacyPublicRedirects), (req: Request, res: Response) => {
  res.redirect(301, legacyPublicRedirects[req.path])
})

// Serve frontend static files in production
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const publicDir = path.join(__dirname, '..', 'public')
const hashedAssetPattern = /-[a-zA-Z0-9_-]{8,}\.(?:css|js|mjs|woff2?|ttf|otf|svg|png|jpe?g|webp|avif|ico)$/

app.use(
  express.static(publicDir, {
    redirect: false,
    setHeaders: (res, filePath) => {
      const fileName = path.basename(filePath)

      // Vite fingerprints build assets. Ils ne changent jamais à contenu égal :
      // on peut donc les conserver un an sans risquer de servir une version
      // périmée après un déploiement.
      if (hashedAssetPattern.test(fileName)) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
        return
      }

      // index.html et le manifest doivent être relus à chaque navigation pour
      // pointer sans délai vers le nouveau bundle après un déploiement.
      if (fileName === 'index.html' || fileName === 'manifest.json') {
        res.setHeader('Cache-Control', 'no-cache')
        return
      }

      // Les fichiers stables sans hash (icônes, robots.txt…) restent cachables
      // une journée, sans bloquer durablement leurs mises à jour.
      res.setHeader('Cache-Control', 'public, max-age=86400')
    },
  }),
)

app.get('{*path}', (req: Request, res: Response) => {
  const prerenderedRelativePath = path.join(req.path.slice(1), 'index.html')
  const prerenderedIndex = path.join(publicDir, prerenderedRelativePath)

  // Route-specific public pages are emitted as nested index.html files during
  // the frontend build. Express does not resolve them when the canonical URL
  // has no trailing slash, so the SPA fallback checks for that file first.
  if (req.path !== '/' && existsSync(prerenderedIndex)) {
    res.sendFile(prerenderedRelativePath, { root: publicDir })
    return
  }

  // Familles publiques (scripts/public-routes.js), liens publics et espaces privés.
  // Un sous-chemin d'une famille connue reste volontairement une réponse 200.
  const routeFamilies = [
    '/admin',
    '/espace-client',
    '/commercial',
    '/services',
    '/conseil-communication',
    '/realisations',
    '/methode',
    '/a-propos',
    '/contact',
    '/legal',
    '/cgu',
    '/cgv',
    '/confidentialite',
    '/au-dela-du-site',
    '/poles',
    '/questionnaire',
    '/beta',
    '/payer',
  ]
  const pathname = req.path.toLowerCase()
  const knownRoute =
    pathname === '/' || routeFamilies.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))
  res.status(knownRoute ? 200 : 404).sendFile('index.html', { root: publicDir })
})

// Sentry error handler — doit être AVANT le notre, capture les erreurs avant qu'on les
// transforme en réponse JSON. No-op si Sentry désactivé (DSN absent).
Sentry.setupExpressErrorHandler(app)

// Erreurs du parser JSON général : contrat stable pour les clients humains et
// administratifs. Les erreurs agent/external gardent leurs handlers dédiés.
app.use(jsonBodyErrorHandler)

// Global error handler — hide stack traces in production
app.use((err: Error & { status?: number; errors?: unknown[] }, _req: Request, res: Response, _next: NextFunction) => {
  const invalidData = err instanceof mongoose.Error.ValidationError || err instanceof mongoose.Error.CastError
  const status = invalidData ? 400 : err.status || 500

  logger.error({ err, status }, 'Unhandled request error')

  res.status(status).json({
    error: invalidData
      ? 'Données invalides'
      : status >= 500 && isProd
        ? 'Erreur interne du serveur'
        : err.message || 'Server error',
    ...(!invalidData && status === 400 && err.errors ? { errors: err.errors } : {}),
  })
})

mongoose
  .connect(mongoUri)
  .then(async () => {
    // Écrites dans les transactions d'encaissement : collection et index doivent préexister.
    await Promise.all([StripeEvent.init(), InvoicePaymentLink.init(), SalesCommission.init()])
    // Opposition par numéro : l'ancien index unique sur l'adresse refuserait la deuxième entrée « numéro ».
    await ensurePhoneSuppressionIndexes().catch((err) => logger.error({ err }, 'Phone suppression indexes failed'))
    // Bootstrap SUPER_ADMIN — idempotent, vérifié à chaque démarrage.
    // Note : les migrations one-shot historiques (unset plainPassword, fix slug:null)
    // ont été sorties vers backend/scripts/migrations/. Voir le README de ce dossier.
    const adminEmail = process.env.SUPER_ADMIN_EMAIL
    const adminPassword = process.env.SUPER_ADMIN_PASSWORD
    if (!adminEmail || !adminPassword) {
      logger.info('SUPER_ADMIN_EMAIL / SUPER_ADMIN_PASSWORD not set, skipping admin bootstrap')
    }
    const mainAdmin = adminEmail ? await User.findOne({ email: adminEmail }) : null
    if (!mainAdmin && adminEmail && adminPassword) {
      const passwordHash = await bcrypt.hash(adminPassword, 10)
      await User.create({
        email: adminEmail,
        passwordHash,
        role: 'SUPER_ADMIN',
        name: process.env.SUPER_ADMIN_NAME || 'Marie-Blanche',
      })
      logger.info({ adminEmail }, 'SUPER_ADMIN account created')
    } else if (mainAdmin && mainAdmin.role !== 'SUPER_ADMIN') {
      mainAdmin.role = 'SUPER_ADMIN'
      await mainAdmin.save()
    }
  })
  .then(() => {
    const server = createServer(app)
    const io = initInternalMessagingSocket(server, corsOrigin)
    // Flux audio de Twilio pour la transcription en direct (WebSocket signé).
    const liveStreams = attachLiveTranscriptionServer(server)
    shutdown = createShutdown({
      server,
      stoppers: [
        { name: 'crmScheduler', stop: stopScheduler },
        { name: 'automationScheduler', stop: stopAutomationScheduler },
        { name: 'autoLockScheduler', stop: stopAutoLockScheduler },
        { name: 'subscriptionScheduler', stop: stopSubscriptionInvoiceScheduler },
        { name: 'repoQualityScheduler', stop: stopRepoQualityScheduler },
        { name: 'socket.io', stop: () => io.disconnectSockets(true) },
        {
          name: 'liveTranscription',
          stop: () => {
            for (const client of liveStreams.clients) client.terminate()
            liveStreams.close()
          },
        },
      ],
      waiters: [
        { name: 'automations', wait: waitForRunningAutomations },
        { name: 'crmScheduler', wait: waitForCrmSchedulerIdle },
      ],
      onTimeout: releaseInterruptedAutomations,
      finalizers: [
        { name: 'mongodb', run: () => mongoose.disconnect() },
        { name: 'sentry', run: () => Sentry.close(2000) },
      ],
    })
    server.listen(port, () => {
      logger.info({ port, version: APP_VERSION }, 'API listening')
      // Start CRM automation scheduler (legacy)
      startScheduler()
      // Poste d'appel : fin de transcript → analyse, reprise de l'audio d'un enregistrement.
      startCallPipeline()
      // RGPD : le journal d'audit expire au-delà de AUDIT_LOG_RETENTION_DAYS (pas d'expiration si la variable est absente).
      ensureAuditLogTtl().catch((err: unknown) => logger.warn({ err }, '[audit-retention] index TTL non posé'))
      // Start new automation engine
      initAutomationEngine()
      // Verrouillage automatique des écritures comptables VALIDATED expirées
      startAutoLockScheduler()
      startSubscriptionInvoiceScheduler()
      // Snapshots repo/cockpit : jamais de scan lourd depuis une route HTTP.
      startRepoQualityScheduler()
    })
  })
  .catch((err: unknown) => {
    logger.error({ err }, 'MongoDB connection error')
    process.exit(1)
  })
