import { useEffect } from 'react'

/**
 * Titre de document propre à chaque page (A11Y-05, RGAA 8.5/8.6, WCAG 2.4.2).
 *
 * Les appels s'empilent : le shell pose le titre de la rubrique, une page de détail peut le
 * préciser (nom du client, du lead) ; au démontage, le titre précédent revient. Le site public
 * garde `SEO` (Helmet) ; ce hook sert aux espaces privés et aux pages de connexion.
 */
const BRAND = 'Venio'
const stack: { id: number; title: string; level: number }[] = []
let nextId = 1
let baseTitle: string | null = null

export function formatDocumentTitle(title: string): string {
  const clean = title.trim().replace(/\s*[|·—–-]\s*Venio$/i, '')
  return clean ? `${clean} | ${BRAND}` : BRAND
}

function apply() {
  if (typeof document === 'undefined') return
  // Le niveau le plus précis l'emporte (page > shell), puis le plus récent.
  let top: (typeof stack)[number] | undefined
  for (const item of stack) if (!top || item.level >= top.level) top = item
  if (top) document.title = formatDocumentTitle(top.title)
  else if (baseTitle !== null) document.title = baseTitle
}

/**
 * @param level 0 pour un shell (titre de rubrique), 1 (défaut) pour une page ; un enfant monté
 * avant son shell garde ainsi la priorité.
 */
export function useDocumentTitle(title: string | null | undefined, level = 1): void {
  useEffect(() => {
    if (!title) return
    if (baseTitle === null && typeof document !== 'undefined') baseTitle = document.title
    const entry = { id: nextId++, title, level }
    stack.push(entry)
    apply()
    return () => {
      const index = stack.findIndex((item) => item.id === entry.id)
      if (index >= 0) stack.splice(index, 1)
      apply()
    }
  }, [title, level])
}

export default useDocumentTitle
