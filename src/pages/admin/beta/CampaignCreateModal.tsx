import { useEffect, useState } from 'react'
import { listDevProjects, type DevProject } from '../../../services/dev'
import { createCampaign, type BetaCampaign } from '../../../services/beta'
import { useI18n } from '../../../context/I18nContext'
import { translate } from '../../../i18n'
import Modal from '../../../components/ui/Modal'

interface ModalProps {
  initialProject: string
  onClose: () => void
  onCreated: (campaign: BetaCampaign) => void
}

export default function CampaignCreateModal({ initialProject, onClose, onCreated }: ModalProps) {
  const { t } = useI18n()
  const [name, setName] = useState('')
  const [projects, setProjects] = useState<DevProject[]>([])
  const [devProject, setDevProject] = useState('')
  const [targetUrl, setTargetUrl] = useState('')
  const [description, setDescription] = useState('')
  const [endsAt, setEndsAt] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    listDevProjects()
      .then(({ projects }) => {
        if (!active) return
        setProjects(projects)
        setDevProject(
          projects.find((project) => project._id === initialProject)?._id ??
            (projects.length === 1 ? projects[0]._id : ''),
        )
        if (!projects.length) setError(translate('beta.admin.noProjects'))
      })
      .catch(() => {
        if (active) setError(translate('beta.admin.projectsFailed'))
      })
    return () => {
      active = false
    }
  }, [initialProject])

  async function submit() {
    if (saving || !name.trim() || !devProject) return
    if (endsAt && !(Date.parse(endsAt) > Date.now())) {
      setError(t('beta.cockpit.futureEnd'))
      return
    }
    if (targetUrl.trim() && !/^https?:\/\//i.test(targetUrl.trim())) {
      setError(t('beta.admin.urlHint'))
      return
    }
    setSaving(true)
    setError(null)
    try {
      const { campaign } = await createCampaign({
        devProject,
        name: name.trim(),
        description,
        targetUrl: targetUrl.trim() || undefined,
        endsAt: endsAt ? new Date(endsAt).toISOString() : undefined,
      })
      onCreated(campaign)
    } catch (err) {
      setError(err instanceof Error ? err.message : t('beta.admin.createFailed'))
    } finally {
      setSaving(false)
    }
  }

  return (
    <Modal
      open
      onClose={() => {
        if (!saving) onClose()
      }}
      title={t('beta.admin.createTitle')}
      closeOnBackdrop={false}
      bodyClassName="beta-modal-form"
      onSubmit={() => void submit()}
      footer={
        <>
          <button type="button" className="beta-btn" disabled={saving} onClick={onClose}>
            {t('common.cancel')}
          </button>
          <button type="submit" className="beta-btn beta-btn-primary" disabled={saving || !devProject || !name.trim()}>
            {saving ? t('beta.admin.creating') : t('beta.admin.create')}
          </button>
        </>
      }
    >
      <label>
        {t('beta.admin.devProject')}
        <select value={devProject} onChange={(event) => setDevProject(event.target.value)} required>
          <option value="">{t('beta.admin.choose')}</option>
          {projects.map((project) => (
            <option key={project._id} value={project._id}>
              {project.key} — {project.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        {t('beta.admin.name')}
        <input
          maxLength={160}
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder={t('beta.admin.namePlaceholder')}
          required
        />
      </label>
      <label>
        {t('beta.admin.targetUrl')}
        <input
          type="url"
          maxLength={500}
          value={targetUrl}
          onChange={(event) => setTargetUrl(event.target.value)}
          placeholder={t('beta.admin.targetUrlPlaceholder')}
        />
      </label>
      <label>
        {t('beta.admin.testersShouldKnow')}
        <textarea
          maxLength={5000}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          rows={3}
        />
      </label>
      <label>
        {t('beta.admin.endsAt')}
        <input
          type="datetime-local"
          value={endsAt}
          onChange={(event) => setEndsAt(event.target.value)}
          aria-describedby="beta-ends-at-hint"
        />
      </label>
      <p id="beta-ends-at-hint" className="beta-muted beta-hint">
        {t('beta.admin.endsAtHint')}
      </p>

      {error && (
        <p className="beta-error" role="alert">
          {error}
        </p>
      )}
    </Modal>
  )
}
