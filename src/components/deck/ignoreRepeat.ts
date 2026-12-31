import type { KeyboardEvent } from 'react'

/** Entrée maintenue : le bouton sert à l'élément suivant dès que le premier est traité, il ne doit pas agir encore. */
export const ignoreRepeat = (event: KeyboardEvent) => {
  if (event.repeat && event.key === 'Enter') event.preventDefault()
}
