export type NomIcone =
  | 'v'
  | 'plus'
  | 'coche'
  | 'loupe'
  | 'fleche'
  | 'externe'
  | 'i-clients'
  | 'i-dossiers'
  | 'i-planning'
  | 'i-paiements'
  | 'biblio'
  | 'table'
  | 'tabouret'
  | 'banc'

interface Props {
  n: NomIcone
  className?: string
  retourne?: boolean
}

/** Dessin décoratif : le sens est toujours porté par le texte voisin. */
const Icone = ({ n, className, retourne }: Props) => (
  <svg className={className} aria-hidden="true" style={retourne ? { transform: 'scaleX(-1)' } : undefined}>
    <use href={`#as-${n}`} />
  </svg>
)

export default Icone
