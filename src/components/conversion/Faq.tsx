import type { FaqItem } from '../../content/faq'
import { useI18n } from '../../context/I18nContext'
import Icone from '../../site/commun/Icone'

interface FaqProps {
  items: FaqItem[]
  /** Titre de section. Jamais un h1 : les pages publiques n'en tolèrent qu'un. */
  title?: string
}

/**
 * Accordéon natif `<details>`/`<summary>` : il s'ouvre sans JavaScript, le clavier et les lecteurs d'écran
 * le connaissent déjà, et le résumé porte son propre nom accessible.
 *
 * Le contenu vient de `src/content/faq.ts`, qui alimente aussi le JSON-LD `FAQPage`.
 */
const Faq = ({ items, title }: FaqProps) => {
  const { t } = useI18n()
  return (
    <section className="bloc faq" id="faq" aria-labelledby="t-faq">
      <h2 id="t-faq">{title ?? t('pubHome.conversion.faqTitle')}</h2>
      <div>
        {items.map((item, i) => (
          <details key={item.question} open={i === 0}>
            <summary>
              <h3>{item.question}</h3>
              <Icone n="plus" />
            </summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export default Faq
