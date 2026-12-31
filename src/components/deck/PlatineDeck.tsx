import { useEffect, useMemo, useRef, useState } from 'react'
import { useI18n } from '../../context/I18nContext'
import DeckButton from './DeckButton'
import SteelDial from './SteelDial'
import { ignoreRepeat } from './ignoreRepeat'
import { layoutStops } from './stops'
import type { DeckDomain } from './types'
import '../bento/bento.css'
import './deck.css'

interface PlatineDeckProps {
  domains: DeckDomain[]
  current: string
  /** Vue complète du domaine affichée à la place de la molette. */
  full: boolean
  onDomain: (id: string) => void
  onFull: (open: boolean) => void
}

/** Corps du chiffre au centre : il doit toujours tenir dans le puits. */
const hubSize = (text: string) => {
  if (text.length <= 4) return 'xl'
  if (text.length <= 6) return 'l'
  return text.length <= 9 ? 'm' : 's'
}

/** Accueil Platine : une molette d'acier qui parcourt tout ce qui attend, un écran noir qui le montre. */
export default function PlatineDeck({ domains, current, full, onDomain, onFull }: PlatineDeckProps) {
  const { t } = useI18n()
  const [indexes, setIndexes] = useState<Record<string, number>>({})
  const list = useRef<HTMLDivElement>(null)
  const stops = useMemo(() => layoutStops(domains), [domains])
  const at = Math.max(
    0,
    domains.findIndex((domain) => domain.id === current),
  )
  const domain = domains[at]!
  const index = Math.min(indexes[domain.id] ?? domain.initial ?? 0, Math.max(0, domain.entries.length - 1))
  const entry = domain.entries[index]
  const selected = Math.max(
    0,
    stops.findIndex((stop) => stop.domain === at && stop.index === index),
  )

  const select = (stop: number) => {
    const target = stops[stop]
    if (!target) return
    const id = domains[target.domain]!.id
    setIndexes((known) => ({ ...known, [id]: target.index }))
    if (id !== domain.id) onDomain(id)
  }

  // La ligne choisie reste visible dans l'écran, sans faire défiler la page.
  useEffect(() => {
    const box = list.current
    const row = box?.querySelector<HTMLElement>('[aria-pressed="true"]')
    if (!box || !row) return
    if (row.offsetTop < box.scrollTop) box.scrollTop = row.offsetTop
    else if (row.offsetTop + row.offsetHeight > box.scrollTop + box.clientHeight)
      box.scrollTop = row.offsetTop + row.offsetHeight - box.clientHeight
  }, [domain.id, index])

  if (full && domain.full)
    return (
      <div className="pt pt--plein">
        <section className="pt-ecran ecran-noir" aria-label={domain.label}>
          <div className="bt-tile" data-state="open">
            {domain.full}
          </div>
        </section>
        <div className="pt-touches">
          <button type="button" className="bt-btn" onClick={() => onFull(false)}>
            {t('home.deck.back')}
          </button>
        </div>
      </div>
    )

  const hub = entry?.hub ?? (domain.status ? '…' : '0')
  const [main, ...others] = entry?.actions ?? []
  return (
    <div className="pt">
      <SteelDial
        domains={domains}
        stops={stops}
        selected={selected}
        onSelect={select}
        label={t('home.deck.dial')}
        valueText={[domain.label, ...(entry ? [entry.title, entry.hub] : [domain.status ? null : domain.empty])]
          .filter(Boolean)
          .join(', ')}
      >
        <b data-size={hubSize(hub)}>{hub}</b>
        <span>{entry?.hubNote ?? domain.word}</span>
      </SteelDial>
      <div className="pt-droite">
        <section className="pt-ecran ecran-noir" aria-label={domain.label}>
          <h1>{entry?.title ?? domain.label}</h1>
          {(entry || !domain.status) && (
            <p className="pt-sous">{entry ? entry.detail || domain.label : domain.empty}</p>
          )}
          {domain.status}
          {!domain.status && domain.chart?.(index)}
          <div className="pt-lignes" ref={list}>
            {domain.entries.map((row, i) => (
              <button
                key={row.id}
                type="button"
                aria-pressed={i === index}
                onClick={() => setIndexes((known) => ({ ...known, [domain.id]: i }))}
              >
                <i data-tone={row.tone} aria-hidden="true" />
                <span>{row.title}</span>
                {row.progress !== undefined && (
                  <span className="pt-barre" data-tone={row.tone} aria-hidden="true">
                    <i style={{ width: `${row.progress}%` }} />
                  </span>
                )}
                {row.value && <b>{row.value}</b>}
              </button>
            ))}
          </div>
          {domain.summary && <p className="pt-note">{domain.summary}</p>}
        </section>
        <div className="pt-touches" onKeyDown={ignoreRepeat}>
          {main && <DeckButton action={main} main />}
          {others.map((action) => (
            <DeckButton key={action.label} action={action} />
          ))}
          {!main && domain.links?.map((action) => <DeckButton key={action.label} action={action} />)}
          {domain.full && (
            <button
              type="button"
              className="bt-btn"
              aria-label={t('home.deck.allOf', { name: domain.label })}
              onClick={() => onFull(true)}
            >
              {t('home.deck.all')}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
