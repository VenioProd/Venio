import { useCallback, useRef, useState } from 'react'

/**
 * Enveloppe un gestionnaire d'envoi (souvent fourni par le parent) pour éviter
 * la double soumission (audit UX-15) : tant que la promesse n'est pas résolue,
 * un nouvel envoi est ignoré et `pending` permet de désactiver le bouton.
 */
export function usePendingSubmit<E extends { preventDefault: () => void }>(handler: (event: E) => unknown) {
  const [pending, setPending] = useState(false)
  const busy = useRef(false)

  const onSubmit = useCallback(
    async (event: E) => {
      if (busy.current) {
        event.preventDefault()
        return
      }
      busy.current = true
      setPending(true)
      try {
        await handler(event)
      } finally {
        busy.current = false
        setPending(false)
      }
    },
    [handler],
  )

  return { onSubmit, pending }
}
