import { useEffect, useState } from 'react'
import { useI18n } from '../../../../context/I18nContext'
import type { Lead } from '../../../../types/crm.types'
import { fetchLeadOptions } from './api'
import { shortDate, trialState } from './columns'

interface Props {
  lead: Lead
  canManageCrm: boolean
  save: (patch: Record<string, unknown>) => Promise<void>
}

let optionsCache: Promise<string[]> | null = null
/** Logiciels proposés, lus une fois par session de page. */
export function loadSoftwareOptions(): Promise<string[]> {
  optionsCache ??= fetchLeadOptions()
    .then((res) => res.softwareOptions ?? [])
    .catch((err) => {
      optionsCache = null
      throw err
    })
  return optionsCache
}
/** Tests : oublie la liste chargée. */
export const resetSoftwareOptionsCache = () => {
  optionsCache = null
}

/** Champs de prospection écoles : ville, groupe, effectif, logiciels en place, fin d'essai. */
export default function SchoolFields({ lead, canManageCrm, save }: Props) {
  const { t } = useI18n()
  const [options, setOptions] = useState<string[] | null>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    if (!canManageCrm) return
    let active = true
    loadSoftwareOptions()
      .then((list) => active && setOptions(list))
      .catch(() => active && setFailed(true))
    return () => {
      active = false
    }
  }, [canManageCrm])

  const software = lead.currentSoftware ?? []
  // Un logiciel retiré des réglages reste affiché (et décochable) sur la fiche qui le porte.
  const choices = [...(options ?? []), ...software.filter((name) => !(options ?? []).includes(name))]
  const toggle = (name: string, checked: boolean) =>
    void save({ currentSoftware: checked ? [...software, name] : software.filter((item) => item !== name) })
  const trial = trialState(lead.trialEndsAt, new Date())

  if (!canManageCrm)
    return (
      <div className="rich-school" aria-label={t('crmRich.school.title')}>
        <small className="rich-sect">{t('crmRich.school.title')}</small>
        <dl className="rich-school-ro">
          <dt>{t('crmRich.col.city')}</dt>
          <dd>{lead.city || '—'}</dd>
          <dt>{t('crmRich.col.schoolGroup')}</dt>
          <dd>{lead.schoolGroup || '—'}</dd>
          <dt>{t('crmRich.col.studentCount')}</dt>
          <dd>{lead.studentCount ?? '—'}</dd>
          <dt>{t('crmRich.col.currentSoftware')}</dt>
          <dd>{software.length ? software.join(', ') : '—'}</dd>
          <dt>{t('crmRich.col.trialEndsAt')}</dt>
          <dd className={trial ? `rich-trial rich-trial--${trial}` : ''}>{shortDate(lead.trialEndsAt)}</dd>
        </dl>
      </div>
    )

  return (
    <div className="rich-school">
      <small className="rich-sect">{t('crmRich.school.title')}</small>
      <div className="rich-pgrid">
        <label>
          <span>{t('crmRich.col.city')}</span>
          <input
            key={`${lead._id}:city:${lead.city ?? ''}`}
            defaultValue={lead.city ?? ''}
            maxLength={120}
            onBlur={(e) => e.target.value.trim() !== (lead.city ?? '') && save({ city: e.target.value.trim() })}
          />
        </label>
        <label>
          <span>{t('crmRich.col.schoolGroup')}</span>
          <input
            key={`${lead._id}:group:${lead.schoolGroup ?? ''}`}
            defaultValue={lead.schoolGroup ?? ''}
            maxLength={120}
            placeholder={t('crmRich.school.groupPlaceholder')}
            onBlur={(e) =>
              e.target.value.trim() !== (lead.schoolGroup ?? '') && save({ schoolGroup: e.target.value.trim() })
            }
          />
        </label>
        <label>
          <span>{t('crmRich.col.studentCount')}</span>
          <input
            type="number"
            min={0}
            step={1}
            key={`${lead._id}:students:${lead.studentCount ?? ''}`}
            defaultValue={lead.studentCount ?? ''}
            onBlur={(e) =>
              e.target.value !== String(lead.studentCount ?? '') &&
              save({ studentCount: e.target.value === '' ? null : Number(e.target.value) })
            }
          />
        </label>
        <label>
          <span>{t('crmRich.col.trialEndsAt')}</span>
          <input
            type="date"
            key={`${lead._id}:trial:${lead.trialEndsAt ?? ''}`}
            defaultValue={lead.trialEndsAt?.slice(0, 10) ?? ''}
            onBlur={(e) =>
              e.target.value !== (lead.trialEndsAt?.slice(0, 10) ?? '') && save({ trialEndsAt: e.target.value || null })
            }
          />
        </label>
      </div>
      <fieldset className="rich-software">
        <legend>{t('crmRich.col.currentSoftware')}</legend>
        {failed && <p className="rich-dim">{t('crmRich.school.optionsFailed')}</p>}
        {!failed && options === null && <p className="rich-dim">{t('crmRich.school.loading')}</p>}
        {choices.map((name) => (
          <label key={name} className="rich-software__item">
            <input type="checkbox" checked={software.includes(name)} onChange={(e) => toggle(name, e.target.checked)} />
            <span>{name}</span>
          </label>
        ))}
      </fieldset>
    </div>
  )
}
