import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { confirmDialog } from '../components/ui/dialogs'
import { translate } from '../i18n'

/** Demande à l'utilisateur s'il abandonne ses modifications. */
export function confirmDiscardChanges(): Promise<boolean> {
  return confirmDialog({
    title: translate('shell.unsaved.title'),
    message: translate('shell.unsaved.message'),
    confirmLabel: translate('shell.unsaved.leave'),
    cancelLabel: translate('shell.unsaved.stay'),
    variant: 'warning',
  })
}

function internalTarget(anchor: HTMLAnchorElement): string | null {
  if (anchor.target && anchor.target !== '_self') return null
  if (anchor.hasAttribute('download')) return null
  const href = anchor.getAttribute('href')
  if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return null
  let url: URL
  try {
    url = new URL(anchor.href, window.location.href)
  } catch {
    return null
  }
  if (url.origin !== window.location.origin) return null
  const next = url.pathname + url.search + url.hash
  const current = window.location.pathname + window.location.search + window.location.hash
  return next === current ? null : next
}

/**
 * Garde-fou de saisie (audit UX-04). Le routeur de l'application est un
 * `BrowserRouter` (pas de `useBlocker`) : le hook protège donc
 * - la fermeture ou le rechargement de l'onglet (`beforeunload`) ;
 * - les clics sur les liens internes (sidebar, fil d'Ariane, « Annuler »…), interceptés
 *   avant React Router puis rejoués après confirmation ;
 * - la navigation programmatique, via `confirmLeave()` à appeler avant `navigate()`.
 */
export function useUnsavedChanges(isDirty: boolean) {
  const navigate = useNavigate()
  const dirtyRef = useRef(isDirty)
  const bypassRef = useRef(false)

  useEffect(() => {
    dirtyRef.current = isDirty
    // Une nouvelle saisie après un enregistrement réarme le garde-fou.
    if (!isDirty) bypassRef.current = false
  }, [isDirty])

  useEffect(() => {
    if (!isDirty) return
    const onBeforeUnload = (event: BeforeUnloadEvent) => {
      if (bypassRef.current) return
      event.preventDefault()
      // Chrome < 119 exige une valeur de retour.
      event.returnValue = ''
    }
    const onClick = (event: MouseEvent) => {
      if (!dirtyRef.current || bypassRef.current) return
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const anchor = (event.target as Element | null)?.closest?.('a')
      if (!anchor) return
      const target = internalTarget(anchor as HTMLAnchorElement)
      if (!target) return
      event.preventDefault()
      event.stopPropagation()
      void confirmDiscardChanges().then((leave) => {
        if (!leave) return
        bypassRef.current = true
        navigate(target)
      })
    }
    window.addEventListener('beforeunload', onBeforeUnload)
    document.addEventListener('click', onClick, true)
    return () => {
      window.removeEventListener('beforeunload', onBeforeUnload)
      document.removeEventListener('click', onClick, true)
    }
  }, [isDirty, navigate])

  /** À appeler avant une navigation programmatique : vrai si l'on peut partir. */
  const confirmLeave = useCallback(async () => {
    if (!dirtyRef.current || bypassRef.current) return true
    const leave = await confirmDiscardChanges()
    if (leave) bypassRef.current = true
    return leave
  }, [])

  /** Après un enregistrement réussi : la navigation qui suit ne doit plus être bloquée. */
  const markSaved = useCallback(() => {
    bypassRef.current = true
  }, [])

  return { confirmLeave, markSaved }
}

export function useFormDirty<T>(initial: T) {
  const [initialState] = useState<string>(() => JSON.stringify(initial))
  const [current, setCurrent] = useState<T>(initial)
  const isDirty = JSON.stringify(current) !== initialState

  return { current, setCurrent, isDirty }
}
