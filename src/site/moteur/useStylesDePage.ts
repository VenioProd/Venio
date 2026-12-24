import { useInsertionEffect } from 'react'

export type FeuilleDePage =
  | 'accueil'
  | 'sites'
  | 'conseil'
  | 'realisations'
  | 'plateforme'
  | 'methode'
  | 'apropos'
  | 'contact'
  | 'legal'
  | 'introuvable'

/**
 * Active les feuilles de `styles/assemblage/` qui appartiennent à cette page. Une feuille chargée reste dans le
 * document après la navigation : sans ce repère, ses règles toucheraient aussi les pages suivantes.
 * Posé avant la mise en page, pour que les scènes mesurent la page déjà habillée.
 */
export function useStylesDePage(...feuilles: FeuilleDePage[]) {
  const page = feuilles.join(' ')
  useInsertionEffect(() => {
    const { dataset } = document.documentElement
    if (page) dataset.page = page
    return () => {
      if (dataset.page === page) delete dataset.page
    }
  }, [page])
}
