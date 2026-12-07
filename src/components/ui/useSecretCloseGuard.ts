import { useCallback, useState } from 'react'
import { confirmDialog } from './dialogs'
import { translate } from '../../i18n'

/**
 * Secret affiché une seule fois (token agent, secret webhook, lien testeur,
 * codes de secours… — audit UX-08). La modale ne se ferme sans confirmation
 * qu'après une copie ou un « J'ai enregistré » : ni le fond, ni Échap, ni la
 * croix ne font perdre le secret par mégarde.
 *
 * À combiner avec `<Modal closeOnBackdrop={false} onClose={requestClose}>`.
 */
export function useSecretCloseGuard(onClose: () => void) {
  const [secured, setSecured] = useState(false)

  const markSecured = useCallback(() => setSecured(true), [])

  const requestClose = useCallback(async () => {
    if (secured) {
      onClose()
      return
    }
    const leave = await confirmDialog({
      title: translate('shell.secret.unsavedTitle'),
      message: translate('shell.secret.unsavedMessage'),
      confirmLabel: translate('shell.secret.unsavedConfirm'),
      cancelLabel: translate('shell.secret.unsavedCancel'),
      variant: 'warning',
    })
    if (leave) onClose()
  }, [secured, onClose])

  return { secured, markSecured, setSecured, requestClose }
}
