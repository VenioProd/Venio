// Chargé avec l'application : site public, coque et libellés partagés.
import common from './common'
import pubHome from './pubHome'
import pubForms from './pubForms'
import shell from './shell'
import shared from './shared'
import a11y from './a11y'
import siteCommun from './siteCommun'
import siteHome from './siteHome'
import siteOffres from './siteOffres'
import siteConseil from './siteConseil'
import siteRealisations from './siteRealisations'
import siteMethode from './siteMethode'
import siteApropos from './siteApropos'
import pubDemos from './pubDemos'

const messages = {
  ...common,
  ...pubHome,
  ...pubForms,
  ...shell,
  ...shared,
  ...a11y,
  ...siteCommun,
  ...siteHome,
  ...siteOffres,
  ...siteConseil,
  ...siteRealisations,
  ...siteMethode,
  ...siteApropos,
  ...pubDemos,
}

export default messages
