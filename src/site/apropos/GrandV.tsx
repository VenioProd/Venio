import { PORTFOLIO_PROJECTS } from '../../content/portfolioProjects'
import { vars } from '../commun/vars'
import { useScene } from '../moteur/useScene'

/** Tracé du logo, en pourcentage de sa boîte (18 × 15,5). Chaque bras est débité en tronçons. */
const X = (x: number) => ((x - 3) / 18) * 100
const Y = (y: number) => ((y - 4.5) / 15.5) * 100
const HAUT = 4.5
const CREUX = 15.2
const BAS = 20

/** Bras gauche : bord extérieur (3 ; 4,5) → (10,4 ; 20), bord intérieur (7,2 ; 4,5) → (12 ; 15,2). */
const exterieur = (y: number) => 3 + ((y - HAUT) / (BAS - HAUT)) * 7.4
const interieur = (y: number) => 7.2 + ((y - HAUT) / (CREUX - HAUT)) * 4.8
const miroir = (x: number) => 24 - x

const point = (x: number, y: number) => `${X(x).toFixed(2)}% ${Y(y).toFixed(2)}%`
const COUPES = [HAUT, 7.4, 9.7, 12.6, CREUX]

const troncon = (haut: number, bas: number, cote: 1 | -1) => {
  const cotes = (x: number) => (cote === 1 ? x : miroir(x))
  return [
    point(cotes(exterieur(haut)), haut),
    point(cotes(interieur(haut)), haut),
    point(cotes(interieur(bas)), bas),
    point(cotes(exterieur(bas)), bas),
  ].join(',')
}

const captures = ['yumi', 'jiraya', 'cauchemar'].map(
  (slug) => PORTFOLIO_PROJECTS.find((projet) => projet.slug === slug)?.desktopImage ?? '',
)
const MATIERES = [captures[0], '', '', captures[2], '', captures[1], '', '']

const TRONCONS = [
  ...([1, -1] as const).flatMap((cote) =>
    COUPES.slice(1).map((bas, i) => ({ forme: troncon(COUPES[i], bas, cote), haut: COUPES[i], bas, cote })),
  ),
]
const POINTE = [
  point(exterieur(CREUX), CREUX),
  point(miroir(exterieur(CREUX)), CREUX),
  point(13.6, BAS),
  point(10.4, BAS),
].join(',')

/** Le V de Venio, assemblé de pièces découpées dans son propre tracé. */
const GrandV = () => {
  const scene = useScene<HTMLDivElement>(async () => (await import('./grandV.anim')).monterGrandV)
  return (
    <div className="grand-v" ref={scene} aria-hidden="true">
      <div className="grand-v-corps">
        {TRONCONS.map(({ forme, haut, bas, cote }, i) => {
          const image = MATIERES[i]
          return (
            <div key={forme} className={`eclat e${i}`}>
              {[4, 3, 2, 1].map((couche) => (
                <i key={couche} style={{ clipPath: `polygon(${forme})`, ...vars({ couche }) }} />
              ))}
              <span style={{ clipPath: `polygon(${forme})` }} className={image ? 'image' : undefined}>
                {image && (
                  <img
                    src={image}
                    alt=""
                    style={{
                      top: `${Y(haut) - 1}%`,
                      height: `${Y(bas) - Y(haut) + 2}%`,
                      [cote === 1 ? 'left' : 'right']: `${X(exterieur(haut))}%`,
                    }}
                  />
                )}
              </span>
            </div>
          )
        })}
        <div className="eclat pointe">
          {[4, 3, 2, 1].map((couche) => (
            <i key={couche} style={{ clipPath: `polygon(${POINTE})`, ...vars({ couche }) }} />
          ))}
          <span style={{ clipPath: `polygon(${POINTE})` }} />
        </div>
      </div>
    </div>
  )
}

export default GrandV
