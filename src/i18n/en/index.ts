// Chargé avec l'application : site public, coque et libellés partagés.
import common from './common'
import pubHome from './pubHome'
import pubForms from './pubForms'
import shell from './shell'
import shared from './shared'
import a11y from './a11y'

const messages = {
  ...common,
  ...pubHome,
  ...pubForms,
  ...shell,
  ...shared,
  ...a11y,
}

export default messages
