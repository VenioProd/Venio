import type { ComponentType } from 'react'
import { useI18n } from '../../context/I18nContext'

/** Repart d'une page neuve au changement de langue : les scènes écrivent elles-mêmes dans certains textes. */
export function parLangue(Page: ComponentType) {
  return function PageParLangue() {
    return <Page key={useI18n().locale} />
  }
}
