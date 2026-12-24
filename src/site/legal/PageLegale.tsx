import type { ReactNode } from 'react'
import { NavLink } from 'react-router-dom'
import { useStylesDePage } from '../moteur/useStylesDePage'
import '../../styles/assemblage/legal.css'

const DOCUMENTS = [
  { vers: '/legal', nom: 'Mentions légales' },
  { vers: '/cgu', nom: 'Conditions d’utilisation' },
  { vers: '/cgv', nom: 'Conditions de vente' },
  { vers: '/confidentialite', nom: 'Confidentialité' },
  { vers: '/accessibilite', nom: 'Accessibilité' },
]

/** Documents contractuels, rédigés en français quelle que soit la langue de l'interface (d'où `lang`). */
const PageLegale = ({ titre, children }: { titre: string; children: ReactNode }) => {
  useStylesDePage('legal')
  return (
    <div className="bloc legal" lang="fr">
      <h1>{titre}</h1>
      <nav aria-label="Documents légaux">
        {DOCUMENTS.map(({ vers, nom }) => (
          <NavLink key={vers} to={vers}>
            {nom}
          </NavLink>
        ))}
      </nav>
      <div className="legal-texte">{children}</div>
    </div>
  )
}

export default PageLegale
