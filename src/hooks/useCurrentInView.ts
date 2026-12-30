import { useEffect, useRef } from 'react'

/** Bande défilante de liens : amène le lien courant à l'écran, sans faire défiler la page. */
export function useCurrentInView<T extends HTMLElement>(currentId?: string) {
  const ref = useRef<T>(null)
  useEffect(() => {
    const strip = ref.current
    const link = strip?.querySelector<HTMLElement>('[aria-current="page"]')
    if (!strip || !link) return
    const hidden = link.getBoundingClientRect().left - strip.getBoundingClientRect().left
    strip.scrollLeft += hidden - (strip.clientWidth - link.offsetWidth) / 2
  }, [currentId])
  return ref
}
