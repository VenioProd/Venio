import React from 'react'
import { useI18n } from '../../../context/I18nContext'
import type { SectionProps } from './types'
import { AUTOMATION_CATEGORIES } from './constants'
import type { MessageKey } from '../../../i18n'

/**
 * Interrupteurs du planificateur (lib/crmScheduler.ts), lus chaque jour par le
 * serveur : rappels de factures impayées, de tâches et de briefs, notifications
 * d'échéance de projet, mise à jour automatique de la santé client.
 */
export const SCHEDULER_TOGGLES: ReadonlyArray<{ key: string; label: MessageKey; description: MessageKey }> = [
  {
    key: 'invoiceRemindersEnabled',
    label: 'crm.settings.scheduler.invoiceReminders',
    description: 'crm.settings.scheduler.invoiceRemindersDesc',
  },
  {
    key: 'taskRemindersEnabled',
    label: 'crm.settings.scheduler.taskReminders',
    description: 'crm.settings.scheduler.taskRemindersDesc',
  },
  {
    key: 'briefRemindersEnabled',
    label: 'crm.settings.scheduler.briefReminders',
    description: 'crm.settings.scheduler.briefRemindersDesc',
  },
  {
    key: 'projectNotificationsEnabled',
    label: 'crm.settings.scheduler.projectNotifications',
    description: 'crm.settings.scheduler.projectNotificationsDesc',
  },
  {
    key: 'clientHealthAutoUpdate',
    label: 'crm.settings.scheduler.clientHealth',
    description: 'crm.settings.scheduler.clientHealthDesc',
  },
]

const NotificationsSection: React.FC<SectionProps> = ({ settings, canManage, updateSetting }) => {
  const { t } = useI18n()

  return (
    <section className="crm-settings-section">
      <div className="crm-settings-section-header">
        {AUTOMATION_CATEGORIES.find((c) => c.id === 'notifications')?.icon}
        <h2>{t('crm.settings.cat.notifications')}</h2>
      </div>

      <div className="crm-settings-item">
        <div className="crm-settings-item-info">
          <h3>{t('crm.settings.notifications.emailOnAssign')}</h3>
          <p>{t('crm.settings.notifications.emailOnAssignDesc')}</p>
        </div>
        <label className="crm-toggle">
          <input
            aria-label={t('crm.settings.notifications.emailOnAssign')}
            type="checkbox"
            checked={settings.emailOnAssignment}
            onChange={(e) => updateSetting('emailOnAssignment', e.target.checked)}
            disabled={!canManage}
          />
          <span className="crm-toggle-slider" />
        </label>
      </div>

      <div className="crm-settings-item">
        <div className="crm-settings-item-info">
          <h3>{t('crm.settings.notifications.logging')}</h3>
          <p>{t('crm.settings.notifications.loggingDesc')}</p>
        </div>
        <label className="crm-toggle">
          <input
            aria-label={t('crm.settings.notifications.logging')}
            type="checkbox"
            checked={settings.activityLogging}
            onChange={(e) => updateSetting('activityLogging', e.target.checked)}
            disabled={!canManage}
          />
          <span className="crm-toggle-slider" />
        </label>
      </div>

      <h3 className="crm-settings-subheading">{t('crm.settings.scheduler.heading')}</h3>
      {SCHEDULER_TOGGLES.map((toggle) => (
        <div className="crm-settings-item" key={toggle.key}>
          <div className="crm-settings-item-info">
            <h3 id={`crm-scheduler-${toggle.key}`}>{t(toggle.label)}</h3>
            <p>{t(toggle.description)}</p>
          </div>
          <div className="crm-settings-item-controls">
            <label className="crm-toggle">
              <input
                type="checkbox"
                aria-labelledby={`crm-scheduler-${toggle.key}`}
                checked={settings[toggle.key] !== false}
                onChange={(e) => updateSetting(toggle.key, e.target.checked)}
                disabled={!canManage}
              />
              <span className="crm-toggle-slider" />
            </label>
            {toggle.key === 'invoiceRemindersEnabled' && settings.invoiceRemindersEnabled !== false && (
              <div className="crm-settings-inline-input">
                <input
                  type="number"
                  min="1"
                  max="90"
                  aria-label={t('crm.settings.scheduler.invoiceReminderDays')}
                  value={settings.invoiceReminderDays ?? 7}
                  onChange={(e) => updateSetting('invoiceReminderDays', parseInt(e.target.value) || 7)}
                  disabled={!canManage}
                />
                <span>{t('crm.settings.scheduler.daysAfterDue')}</span>
              </div>
            )}
          </div>
        </div>
      ))}
    </section>
  )
}

export default NotificationsSection
