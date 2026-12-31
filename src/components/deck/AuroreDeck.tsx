import { useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react'
import { useI18n } from '../../context/I18nContext'
import Curtain from '../bento/Curtain'
import { heightAt } from '../bento/curve'
import { nearestStop, type TreasuryChart } from '../bento/treasuryChart'
import DeckButton from './DeckButton'
import { DeckRow } from './DeckRow'
import { ignoreRepeat } from './ignoreRepeat'
import type { DeckDomain, DeckEntry } from './types'
import '../bento/bento.css'
import './deck.css'

/** Lignes par colonne : le reste est dans la vue complète. */
const SHOWN = 3
/** Reflet au pied du rideau, où se lit l'axe. */
const FLOOR = 0.17

export interface AuroreHero {
  chart: TreasuryChart
  /** Nom du curseur pour les lecteurs d'écran. */
  label: string
  heading: (stop: number) => string
  figure: (stop: number) => string
  note?: string
  /** Repères posés sur la crête du rideau. */
  marks: { x: number; title: string; detail: string; tone?: 'late' }[]
  axis: { x: number; text: string }[]
}

interface AuroreDeckProps {
  hero: AuroreHero | null
  /** Titre de l'accueil quand il n'y a rien à dessiner. */
  title: string
  domains: DeckDomain[]
  /** Chose à faire tout de suite, mise en avant sous le rideau. */
  next: DeckEntry | null
  opened: string | null
  onOpen: (id: string | null) => void
}

const place = (x: number): CSSProperties => ({ left: `${x * 100}%` })

function Hero({ hero }: { hero: AuroreHero }) {
  const { chart } = hero
  const [picked, setPicked] = useState<number | null>(null)
  const index = Math.min(picked ?? chart.today, chart.stops.length - 1)
  const stop = chart.stops[index]!
  const read = (event: PointerEvent<HTMLDivElement>) => {
    if (event.type === 'pointermove' && event.pointerType !== 'mouse' && !event.buttons) return
    const box = event.currentTarget.getBoundingClientRect()
    setPicked(nearestStop(chart.stops, (event.clientX - box.left) / box.width))
  }
  const onKeyDown = (event: KeyboardEvent) => {
    const target = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: chart.stops.length - 1 }[event.key]
    if (target === undefined) return
    event.preventDefault()
    setPicked(Math.max(0, Math.min(chart.stops.length - 1, target)))
  }
  return (
    <section className="au-ciel" aria-label={hero.label}>
      <Curtain chart={chart} cursor={stop.x} floor={FLOOR} />
      <div
        className="au-prise"
        role="slider"
        tabIndex={0}
        aria-label={hero.label}
        aria-valuemin={0}
        aria-valuemax={chart.stops.length - 1}
        aria-valuenow={index}
        aria-valuetext={`${hero.heading(index)}, ${hero.figure(index)}`}
        onPointerDown={read}
        onPointerMove={read}
        onPointerLeave={(event) => event.pointerType === 'mouse' && setPicked(null)}
        onKeyDown={onKeyDown}
      />
      <div className="au-titre">
        <p>{hero.heading(index)}</p>
        <h1>{hero.figure(index)}</h1>
        {hero.note && index === chart.today && <p className="au-note">{hero.note}</p>}
      </div>
      <ul className="au-reperes">
        {hero.marks.map((mark, i) => (
          <li
            key={mark.x}
            data-tone={mark.tone}
            style={{
              ...place(mark.x),
              bottom: `${(FLOOR + heightAt(chart.curve, mark.x) * (1 - FLOOR)) * 100}%`,
              // Hampes décroissantes : deux rentrées proches ne se superposent pas.
              height: `${3 + 3 * ((hero.marks.length - 1 - i) % 3)}rem`,
            }}
          >
            <b>{mark.title}</b>
            <span>{mark.detail}</span>
          </li>
        ))}
      </ul>
      <div className="au-axe" aria-hidden="true">
        {hero.axis.map((tick) => (
          <span key={tick.x} style={place(tick.x)}>
            {tick.text}
          </span>
        ))}
      </div>
    </section>
  )
}

/** Accueil Aurore : le rideau de lumière est la donnée, les domaines sont lus dessous. */
export default function AuroreDeck({ hero, title, domains, next, opened, onOpen }: AuroreDeckProps) {
  const { t } = useI18n()
  const domain = domains.find((entry) => entry.id === opened && entry.full)
  if (domain)
    return (
      <div className="au au--vue">
        <button type="button" className="bt-btn au-retour" onClick={() => onOpen(null)}>
          {t('home.deck.back')}
        </button>
        <section className="bt-tile" data-state="open" aria-label={domain.label}>
          {domain.full}
        </section>
      </div>
    )
  // L'action mise en avant n'est pas répétée : une colonne qui n'avait qu'elle disparaît, plutôt que de se dire vide.
  const columns = domains.flatMap((column) => {
    const entries = column.entries.filter((entry) => entry.id !== next?.id)
    return entries.length || !column.entries.length ? [{ ...column, entries }] : []
  })
  return (
    <div className="au">
      {hero ? <Hero key={hero.label} hero={hero} /> : <h1 className="au-seul">{title}</h1>}
      {next && (
        <section className="au-suite">
          <p className="au-suite-titre">{next.title}</p>
          <p className="au-suite-note">{[next.hubNote, next.detail].filter(Boolean).join(', ')}</p>
          <div className="bt-actions" onKeyDown={ignoreRepeat}>
            {next.actions.map((action, i) => (
              <DeckButton key={action.label} action={action} main={i === 0} />
            ))}
          </div>
        </section>
      )}
      <div className="au-colonnes">
        {columns.map((column) => (
          <section key={column.id}>
            <h2>
              {column.full ? (
                <button type="button" onClick={() => onOpen(column.id)}>
                  {column.label}
                </button>
              ) : (
                column.label
              )}
              {column.entries.length > SHOWN && <span>{column.entries.length}</span>}
            </h2>
            {column.status ??
              (column.entries.length ? (
                <ul>
                  {column.entries.slice(0, SHOWN).map((entry) => (
                    <DeckRow key={entry.id} entry={entry} onOpen={column.full ? () => onOpen(column.id) : undefined} />
                  ))}
                </ul>
              ) : (
                <p className="au-vide">{column.empty}</p>
              ))}
            {column.links && (
              <p className="au-liens">
                {column.links.map((action) => (
                  <DeckButton key={action.label} action={action} />
                ))}
              </p>
            )}
          </section>
        ))}
      </div>
    </div>
  )
}
