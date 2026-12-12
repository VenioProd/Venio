import { useEffect, useState } from 'react'
import { Plus, Map, Archive } from 'lucide-react'
import { useAuth } from '../../../context/AuthContext'
import { useI18n } from '../../../context/I18nContext'
import { hasPermission, PERMISSIONS } from '../../../lib/permissions'
import {
  listDevProjects,
  listInitiatives,
  createInitiative,
  patchInitiative,
  horizons,
  DEV_AI_MODEL_LABEL,
  DEV_REASONING_EFFORT_LABEL,
  type Initiative,
  type InitiativeInput,
  type DevProject,
} from '../../../services/dev'
import ModelFields from './ModelFields'
import './IdeasBox.css'
import './Roadmap.css'

export default function Roadmap() {
  const { user } = useAuth()
  const { t } = useI18n()
  const manage = hasPermission(user, PERMISSIONS.MANAGE_DEV)
  const [projects, setProjects] = useState<DevProject[]>([])
  const [items, setItems] = useState<Initiative[]>([])
  const [filter, setFilter] = useState('')
  const [archives, setArchives] = useState(false)
  const [draft, setDraft] = useState<InitiativeInput | null>(null)
  const [editing, setEditing] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    let active = true
    Promise.all([listDevProjects('all', { includeArchived: true }), listInitiatives()])
      .then(([p, r]) => {
        if (active) {
          setProjects(p.projects)
          setItems(r.items)
        }
      })
      .catch((e) => {
        if (active) setError(String(e))
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])
  function edit(item?: Initiative) {
    const {
      project = filter,
      title = '',
      description = '',
      horizon = 'LATER',
      recommendedModel = null,
      reasoningEffort = null,
    } = item ?? {}
    setEditing(item?._id ?? '')
    setDraft({ project, title, description, horizon, recommendedModel, reasoningEffort })
    setError('')
  }
  async function save(action: () => Promise<Initiative>) {
    setBusy(true)
    setError('')
    try {
      const saved = await action()
      setItems((prev) => [saved, ...prev.filter((i) => i._id !== saved._id)])
      if (draft && filter) setFilter(saved.project)
      setDraft(null)
    } catch (e) {
      setError(String(e))
    } finally {
      setBusy(false)
    }
  }
  const visible = items.filter((i) => i.archived === archives && (!filter || i.project === filter))
  const projectOptions = projects.filter((p) => p.status !== 'ARCHIVED' || items.some((i) => i.project === p._id))
  if (loading) return <p role="status">{t('devA.plan.loading')}</p>
  return (
    <div className="ideas initiative-board">
      <header className="ideas-head">
        <h2>
          <Map size={17} />
          {t('shell.hub.dev.roadmap')}
        </h2>
        <p>{t('devA.plan.hint')}</p>
      </header>
      <div className="initiative-actions">
        <select
          aria-label={t('devA.plan.all')}
          value={filter}
          disabled={!!draft || busy}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="">{t('devA.plan.all')}</option>
          {projectOptions.map((p) => (
            <option key={p._id} value={p._id}>
              {p.name}
            </option>
          ))}
        </select>
        <button
          className="ideas-btn"
          disabled={!!draft || busy}
          aria-pressed={archives}
          onClick={() => setArchives(!archives)}
        >
          <Archive size={14} />
          {archives ? t('shell.hub.dev.roadmap') : t('devA.plan.archives')}
        </button>
        {manage && !archives && !draft && (
          <button className="ideas-btn primary" disabled={busy} onClick={() => edit()}>
            <Plus size={14} />
            {t('devA.plan.new')}
          </button>
        )}
      </div>
      {error && (
        <p role="alert" className="ideas-error">
          {error}
        </p>
      )}
      {manage && draft && (
        <form
          className="ideas-form"
          onSubmit={(e) => {
            e.preventDefault()
            void save(() => (editing ? patchInitiative(editing, draft) : createInitiative(draft)))
          }}
        >
          <label className="ideas-fld full">
            <span>{t('devA.plan.title')}</span>
            <input
              autoFocus
              required
              maxLength={160}
              value={draft.title}
              onChange={(e) => setDraft({ ...draft, title: e.target.value })}
            />
          </label>
          <label className="ideas-fld">
            <span>{t('devA.plan.project')}</span>
            <select required value={draft.project} onChange={(e) => setDraft({ ...draft, project: e.target.value })}>
              <option value="">{t('devA.plan.choose')}</option>
              {projectOptions.map((p) => (
                <option key={p._id} value={p._id}>
                  {p.name}
                </option>
              ))}
            </select>
          </label>
          <label className="ideas-fld">
            <span>{t('devA.plan.horizon')}</span>
            <select
              value={draft.horizon}
              onChange={(e) => setDraft({ ...draft, horizon: e.target.value as InitiativeInput['horizon'] })}
            >
              {horizons.map((h) => (
                <option key={h} value={h}>
                  {t(`devA.plan.${h}`)}
                </option>
              ))}
            </select>
          </label>
          <label className="ideas-fld full">
            <span>{t('devA.plan.description')}</span>
            <textarea
              maxLength={4000}
              value={draft.description}
              onChange={(e) => setDraft({ ...draft, description: e.target.value })}
            />
          </label>
          <ModelFields value={draft} onChange={(next) => setDraft({ ...draft, ...next })} />
          <div className="ideas-form-foot">
            <button
              type="button"
              className="ideas-btn"
              disabled={busy}
              onClick={() => {
                setDraft(null)
                setError('')
              }}
            >
              {t('devA.plan.cancel')}
            </button>
            <button className="ideas-btn primary" disabled={busy || !draft.title.trim() || !draft.project}>
              {t('devA.plan.save')}
            </button>
          </div>
        </form>
      )}
      <div className="initiative-columns">
        {horizons.map((h) => {
          const group = visible.filter((i) => i.horizon === h)
          return (
            <section key={h}>
              <h3>
                {t(`devA.plan.${h}`)} <small>{group.length}</small>
              </h3>
              {!group.length && <p>{t('devA.plan.empty')}</p>}
              {group.map((item) => (
                <article key={item._id}>
                  <small>{projects.find((p) => p._id === item.project)?.name ?? item.project}</small>
                  <h4>{item.title}</h4>
                  {item.description && <p>{item.description}</p>}
                  <div className="initiative-tags">
                    {item.recommendedModel && <span>{DEV_AI_MODEL_LABEL[item.recommendedModel]}</span>}
                    {item.reasoningEffort && (
                      <span>
                        {t('devA.detail.reasoning')} · {DEV_REASONING_EFFORT_LABEL[item.reasoningEffort]}
                      </span>
                    )}
                  </div>
                  {manage && !draft && (
                    <div className="initiative-actions">
                      {!archives && (
                        <button className="ideas-btn" disabled={busy} onClick={() => edit(item)}>
                          {t('devA.plan.edit')}
                        </button>
                      )}
                      <button
                        className="ideas-btn"
                        disabled={busy}
                        onClick={() => void save(() => patchInitiative(item._id, { archived: !archives }))}
                      >
                        {t(archives ? 'devA.plan.restore' : 'devA.plan.archive')}
                      </button>
                    </div>
                  )}
                </article>
              ))}
            </section>
          )
        })}
      </div>
    </div>
  )
}
