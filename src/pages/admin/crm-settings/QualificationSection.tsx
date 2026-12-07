import React from 'react'
import { useI18n } from '../../../context/I18nContext'
import type { SectionProps } from './types'
import { AUTOMATION_CATEGORIES } from './constants'

/** Une option par ligne, espaces retirés, vides et doublons (casse ignorée) écartés. */
export function parseSoftwareOptions(text: string): string[] {
  const seen = new Set<string>()
  const out: string[] = []
  for (const line of text.split('\n')) {
    const name = line.trim().slice(0, 60)
    if (!name || seen.has(name.toLowerCase())) continue
    seen.add(name.toLowerCase())
    out.push(name)
  }
  return out.slice(0, 60)
}

const QualificationSection: React.FC<SectionProps> = ({ settings, canManage, updateSetting }) => {
  const { t } = useI18n()
  const software: string[] = Array.isArray(settings.softwareOptions) ? settings.softwareOptions : []

  return (
    <section className="crm-settings-section">
      <div className="crm-settings-section-header">
        {AUTOMATION_CATEGORIES.find((c) => c.id === 'qualification')?.icon}
        <h2>{t('crm.settings.cat.qualification')}</h2>
      </div>

      <div className="crm-settings-item">
        <div className="crm-settings-item-info">
          <h3>{t('crm.settings.qualification.auto')}</h3>
          <p>{t('crm.settings.qualification.autoDesc')}</p>
        </div>
        <label className="crm-toggle">
          <input
            aria-label={t('crm.settings.qualification.auto')}
            type="checkbox"
            checked={settings.autoQualifyEnabled}
            onChange={(e) => updateSetting('autoQualifyEnabled', e.target.checked)}
            disabled={!canManage}
          />
          <span className="crm-toggle-slider" />
        </label>
      </div>

      <div className="crm-settings-item crm-settings-item--stacked">
        <div className="crm-settings-item-info">
          <h3 id="crm-settings-software">{t('crm.settings.qualification.software')}</h3>
          <p>{t('crm.settings.qualification.softwareDesc')}</p>
        </div>
        <textarea
          aria-labelledby="crm-settings-software"
          rows={8}
          key={software.join('\n')}
          defaultValue={software.join('\n')}
          disabled={!canManage}
          onBlur={(e) => {
            const next = parseSoftwareOptions(e.target.value)
            if (next.join('\n') !== software.join('\n')) void updateSetting('softwareOptions', next)
          }}
        />
      </div>
    </section>
  )
}

export default QualificationSection
