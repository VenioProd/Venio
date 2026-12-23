// Domaines privés (admin, espace client, bêta) : chargés à la demande, voir loadLazyMessages().
import accAccounts from './accAccounts'
import accProjects from './accProjects'
import accVat from './accVat'
import adminAccess from './adminAccess'
import adminOps from './adminOps'
import adminTech from './adminTech'
import beta from './beta'
import bulk from './bulk'
import calls from './calls'
import callCountries from './callCountries'
import changeReq from './changeReq'
import callInsights from './callInsights'
import suggestedActions from './suggestedActions'
import callScriptReport from './callScriptReport'
import liveTranscript from './liveTranscript'
import commercial from './commercial'
import client from './client'
import compA from './compA'
import compB from './compB'
import crm from './crm'
import devA from './devA'
import devB from './devB'
import eduA from './eduA'
import eduB from './eduB'
import eduC from './eduC'
import eduD from './eduD'
import home from './home'
import intern from './intern'
import orgs from './orgs'
import projA from './projA'
import projB from './projB'
import projects from './projects'
import crmAuto from './crmAuto'
import crmRich from './crmRich'
import crmPrivacy from './crmPrivacy'
import crmSuppression from './crmSuppression'
import crmCallAi from './crmCallAi'
import callHold from './callHold'
import crmSeq from './crmSeq'
import crmPlan from './crmPlan'
import crmPilot from './crmPilot'
import crmLead from './crmLead'
import crmToday from './crmToday'
import crmProspect from './crmProspect'
import prospecting from './prospecting'
import crmSuivre from './crmSuivre'
import crmScripts from './crmScripts'
import crmCallDock from './crmCallDock'
import crmSession from './crmSession'
import crmContacts from './crmContacts'
import portfolio from './portfolio'
import projectSheets from './projectSheets'
import security from './security'
import quoteAdmin from './quoteAdmin'
import rgpdAdmin from './rgpdAdmin'

const messages = {
  ...accAccounts,
  ...accProjects,
  ...accVat,
  ...adminAccess,
  ...adminOps,
  ...adminTech,
  ...beta,
  ...bulk,
  ...calls,
  ...callCountries,
  ...changeReq,
  ...callInsights,
  ...suggestedActions,
  ...callScriptReport,
  ...liveTranscript,
  ...commercial,
  ...client,
  ...compA,
  ...compB,
  ...crm,
  ...devA,
  ...devB,
  ...eduA,
  ...eduB,
  ...eduC,
  ...eduD,
  ...home,
  ...intern,
  ...orgs,
  ...projA,
  ...projB,
  ...projects,
  ...crmAuto,
  ...crmRich,
  ...crmPrivacy,
  ...crmSuppression,
  ...crmCallAi,
  ...callHold,
  ...crmSeq,
  ...crmPlan,
  ...crmPilot,
  ...crmLead,
  ...crmToday,
  ...crmProspect,
  ...prospecting,
  ...crmSuivre,
  ...crmScripts,
  ...crmCallDock,
  ...crmSession,
  ...crmContacts,
  ...portfolio,
  ...projectSheets,
  ...security,
  ...quoteAdmin,
  ...rgpdAdmin,
}

export default messages
