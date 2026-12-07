import PageHeader from '../../components/admin/ui/PageHeader'
import './OrganisationSysteme.css'
import React, { useEffect, useRef, useState, useMemo } from 'react'

import { apiFetch } from '../../lib/api'
import { SENSITIVE_ACTIONS, sensitiveActionHeaders } from '../../lib/sensitiveActions'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { useI18n } from '../../context/I18nContext'
import type { MessageKey } from '../../i18n'
import { useConfirm } from '../../hooks/useConfirm'
import { confirmDiscardChanges } from '../../hooks/useUnsavedChanges'
import Modal from '../../components/ui/Modal'
import { promptDialog } from '../../components/ui/dialogs'
import CustomSelect from '../../components/admin/CustomSelect'
import NewTabHint from '../../components/ui/NewTabHint'
import '../espace-client/ClientPortal.css'
import './AdminPortal.css'

interface ToolAccess {
  _id: string
  name: string
  url: string
  login: string
  password?: string
  category: string
  notes: string
  visibleTo: string[]
  addedByName: string
  createdAt: string
}

const CATEGORIES = ['IA', 'DESIGN', 'DEV', 'MARKETING', 'COMMUNICATION', 'GESTION', 'AUTRE']

const ALL_ROLES = ['ADMIN', 'MANAGER', 'RH', 'VIEWER', 'CLIENT']
const ROLE_LABEL_KEYS: Record<string, MessageKey> = {
  ADMIN: 'adminTech.toolAccess.role.admin',
  MANAGER: 'adminTech.toolAccess.role.manager',
  RH: 'adminTech.toolAccess.role.hr',
  VIEWER: 'adminTech.toolAccess.role.viewer',
  CLIENT: 'adminTech.toolAccess.role.client',
}

const CATEGORY_LABEL_KEYS: Record<string, MessageKey> = {
  IA: 'adminTech.toolAccess.category.ai',
  DESIGN: 'adminTech.toolAccess.category.design',
  DEV: 'adminTech.toolAccess.category.dev',
  MARKETING: 'adminTech.toolAccess.category.marketing',
  COMMUNICATION: 'adminTech.toolAccess.category.communication',
  GESTION: 'adminTech.toolAccess.category.management',
  AUTRE: 'adminTech.toolAccess.category.other',
}

const CATEGORY_COLORS: Record<string, string> = {
  IA: 'var(--primary)',
  DESIGN: 'var(--text-primary)',
  DEV: 'var(--primary)',
  MARKETING: 'var(--warning)',
  COMMUNICATION: 'var(--good)',
  GESTION: 'var(--text-secondary)',
  AUTRE: 'var(--text-muted)',
}

const emptyForm = {
  name: '',
  url: '',
  login: '',
  password: '',
  category: 'AUTRE',
  notes: '',
  visibleTo: [] as string[],
}

const ToolAccessList = () => {
  const { user } = useAuth()
  const { showToast } = useToast()
  const { t: tr } = useI18n()
  const roleLabel = (role: string) => (ROLE_LABEL_KEYS[role] ? tr(ROLE_LABEL_KEYS[role]) : role)
  const categoryLabel = (category: string) =>
    CATEGORY_LABEL_KEYS[category] ? tr(CATEGORY_LABEL_KEYS[category]) : category
  const { confirm, ConfirmDialog } = useConfirm()
  const [tools, setTools] = useState<ToolAccess[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filterCategory, setFilterCategory] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editId, setEditId] = useState<string | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [revealedPasswords, setRevealedPasswords] = useState<Record<string, string>>({})
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const canWrite = user?.role === 'SUPER_ADMIN' || user?.role === 'ADMIN'

  const load = async () => {
    try {
      const data = await apiFetch<ToolAccess[]>('/api/admin/tool-access')
      setTools(data)
    } catch {
      showToast(tr('adminTech.toolAccess.loadError'), 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const filtered = useMemo(() => {
    let list = tools
    if (filterCategory) list = list.filter((t) => t.category === filterCategory)
    if (search) {
      const q = search.toLowerCase()
      list = list.filter(
        (t) =>
          t.name.toLowerCase().includes(q) || t.login.toLowerCase().includes(q) || t.notes.toLowerCase().includes(q),
      )
    }
    return list
  }, [tools, search, filterCategory])

  const grouped = useMemo(() => {
    const map = new Map<string, ToolAccess[]>()
    for (const tool of filtered) {
      const cat = tool.category || 'AUTRE'
      if (!map.has(cat)) map.set(cat, [])
      map.get(cat)!.push(tool)
    }
    return map
  }, [filtered])

  const handleOpenForm = (tool?: ToolAccess) => {
    if (tool) {
      setEditId(tool._id)
      setForm({
        name: tool.name,
        url: tool.url,
        login: tool.login,
        password: '',
        category: tool.category,
        notes: tool.notes,
        visibleTo: tool.visibleTo || [],
      })
    } else {
      setEditId(null)
      setForm(emptyForm)
    }
    setShowForm(true)
  }

  const handleCloseForm = () => {
    setShowForm(false)
    setEditId(null)
    setForm(emptyForm)
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!form.name || !form.login || (!editId && !form.password)) return
    setSaving(true)
    try {
      if (editId) {
        const { password, ...metadata } = form
        await apiFetch(`/api/admin/tool-access/${editId}`, {
          method: 'PATCH',
          body: JSON.stringify(password ? form : metadata),
          headers: sensitiveActionHeaders(SENSITIVE_ACTIONS.TOOL_ACCESS_UPDATE),
        })
        showToast(tr('adminTech.toolAccess.updated'), 'success')
      } else {
        await apiFetch('/api/admin/tool-access', {
          method: 'POST',
          body: JSON.stringify(form),
          headers: sensitiveActionHeaders(SENSITIVE_ACTIONS.TOOL_ACCESS_CREATE),
        })
        showToast(tr('adminTech.toolAccess.added'), 'success')
      }
      handleCloseForm()
      load()
    } catch {
      showToast(tr('adminTech.toolAccess.saveError'), 'error')
    } finally {
      setSaving(false)
    }
  }

  // Saisie en cours : Échap ou × demandent confirmation avant de tout perdre (audit UX-04).
  const formSnapshot = useRef('')
  useEffect(() => {
    if (showForm) formSnapshot.current = JSON.stringify(form)
    // Instantané pris à l'ouverture seulement.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showForm])
  const requestCloseForm = async () => {
    if (saving) return
    if (JSON.stringify(form) === formSnapshot.current || (await confirmDiscardChanges())) handleCloseForm()
  }

  const handleDelete = async (tool: ToolAccess) => {
    const ok = await confirm(tr('adminTech.toolAccess.confirmDelete', { name: tool.name }))
    if (!ok) return
    try {
      await apiFetch(`/api/admin/tool-access/${tool._id}`, {
        method: 'DELETE',
        headers: sensitiveActionHeaders(SENSITIVE_ACTIONS.TOOL_ACCESS_DELETE),
      })
      showToast(tr('adminTech.toolAccess.deleted'), 'success')
      load()
    } catch {
      showToast(tr('adminTech.toolAccess.deleteError'), 'error')
    }
  }

  const handleReveal = async (tool: ToolAccess) => {
    if (user?.role !== 'SUPER_ADMIN') {
      showToast(tr('adminTech.toolAccess.revealSuperAdminOnly'), 'error')
      return
    }
    const totpCode = await promptDialog({
      title: tr('adminTech.toolAccess.revealTitle', { name: tool.name }),
      label: tr('adminTech.toolAccess.mfaPrompt'),
      inputMode: 'numeric',
      autoComplete: 'one-time-code',
      maxLength: 6,
      confirmLabel: tr('adminTech.toolAccess.revealConfirm'),
      validate: (value) => (/^\d{6}$/.test(value.replace(/\s+/g, '')) ? null : tr('adminTech.toolAccess.mfaInvalid')),
    })
    if (!totpCode) return
    try {
      const data = await apiFetch<{ password: string }>(`/api/admin/tool-access/${tool._id}/reveal`, {
        method: 'POST',
        body: JSON.stringify({ totpCode: totpCode.replace(/\s+/g, '') }),
        headers: sensitiveActionHeaders(SENSITIVE_ACTIONS.TOOL_SECRET_REVEAL),
      })
      setRevealedPasswords((previous) => ({ ...previous, [tool._id]: data.password }))
      window.setTimeout(() => {
        setRevealedPasswords((previous) => {
          const next = { ...previous }
          delete next[tool._id]
          return next
        })
      }, 30_000)
      showToast(tr('adminTech.toolAccess.revealed'), 'success')
    } catch {
      showToast(tr('adminTech.toolAccess.revealDenied'), 'error')
    }
  }

  const handleCopy = async (tool: ToolAccess) => {
    const password = revealedPasswords[tool._id]
    const text = `${tool.name}\n${tr('adminTech.toolAccess.copyLogin', { value: tool.login })}${password ? `\n${tr('adminTech.toolAccess.copyPassword', { value: password })}` : ''}${tool.url ? `\n${tr('adminTech.toolAccess.copyUrl', { value: tool.url })}` : ''}`
    await navigator.clipboard.writeText(text)
    setCopiedId(tool._id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <div className="portal-container lot-c-page tool-access-page">
      <div className="portal-card">
        <PageHeader
          eyebrow={tr('adminOps.zone.team')}
          title={tr('adminTech.toolAccess.title')}
          subtitle={tr('adminTech.toolAccess.subtitle')}
          actions={
            canWrite && (
              <button className="portal-button" type="button" onClick={() => handleOpenForm()}>
                {tr('adminTech.toolAccess.addButton')}
              </button>
            )
          }
        />
      </div>

      <div className="portal-card" style={{ marginTop: 16 }}>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <input
            aria-label={tr('a11y.search')}
            className="portal-input"
            placeholder={tr('adminTech.toolAccess.searchPlaceholder')}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            style={{ flex: 1, minWidth: 200 }}
          />
          <CustomSelect
            className="portal-input"
            value={filterCategory}
            onChange={setFilterCategory}
            options={[
              { value: '', label: tr('adminTech.toolAccess.allCategories') },
              ...CATEGORIES.map((c) => ({ value: c, label: categoryLabel(c) })),
            ]}
          />
        </div>
      </div>

      {loading ? (
        <div className="admin-loading" style={{ marginTop: 24 }}>
          {tr('common.loading')}
        </div>
      ) : filtered.length === 0 ? (
        <div className="portal-card" style={{ marginTop: 24, textAlign: 'center', padding: 40 }}>
          <p style={{ color: 'var(--text-muted)', fontSize: 14, margin: 0 }}>
            {tools.length === 0 ? tr('adminTech.toolAccess.emptyNone') : tr('adminTech.toolAccess.emptyNoResult')}
          </p>
        </div>
      ) : (
        Array.from(grouped.entries()).map(([category, categoryTools]) => (
          <div key={category} style={{ marginTop: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, paddingLeft: 4 }}>
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  background: CATEGORY_COLORS[category] || 'var(--text-muted)',
                }}
              />
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: 'normal' }}>
                {categoryLabel(category)}
              </span>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>({categoryTools.length})</span>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))',
                gap: 12,
              }}
            >
              {categoryTools.map((tool) => (
                <div key={tool._id} className="portal-card" style={{ padding: 20 }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      marginBottom: 14,
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
                        <h3 style={{ margin: 0, fontSize: 15, color: 'var(--text-primary)' }}>{tool.name}</h3>
                        {tool.visibleTo?.length > 0 && (
                          <span
                            title={tr('adminTech.toolAccess.visibleBy', {
                              roles: tool.visibleTo.map(roleLabel).join(', '),
                            })}
                            style={{
                              fontSize: 11,
                              padding: '2px 8px',
                              borderRadius: 'var(--r-lg)',
                              background: 'color-mix(in srgb, var(--primary) 15%, transparent)',
                              color: 'var(--primary)',
                              border: '1px solid color-mix(in srgb, var(--primary) 30%, transparent)',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {tool.visibleTo.map(roleLabel).join(', ')}
                          </span>
                        )}
                      </div>
                      {tool.url && (
                        <a
                          href={tool.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            fontSize: 12,
                            color: CATEGORY_COLORS[tool.category] || 'var(--primary)',
                            textDecoration: 'none',
                          }}
                        >
                          {tool.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                          <NewTabHint />
                        </a>
                      )}
                    </div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button
                        type="button"
                        onClick={() => handleCopy(tool)}
                        title={tr('adminTech.toolAccess.copy')}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          color: copiedId === tool._id ? 'var(--good)' : 'var(--text-muted)',
                          fontSize: 16,
                        }}
                      >
                        {copiedId === tool._id ? '✓' : '⎘'}
                      </button>
                      {canWrite && (
                        <>
                          <button
                            aria-label={tr('common.edit')}
                            type="button"
                            onClick={() => handleOpenForm(tool)}
                            title={tr('common.edit')}
                            style={{
                              background: 'none',
                              border: 'none',
                              cursor: 'pointer',
                              color: 'var(--text-muted)',
                              fontSize: 14,
                            }}
                          >
                            ✏️
                          </button>
                          {user?.role === 'SUPER_ADMIN' && (
                            <button
                              aria-label={tr('common.delete')}
                              type="button"
                              onClick={() => handleDelete(tool)}
                              title={tr('common.delete')}
                              style={{
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer',
                                color: 'var(--critical)',
                                fontSize: 14,
                              }}
                            >
                              🗑
                            </button>
                          )}
                        </>
                      )}
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                        {tr('adminTech.toolAccess.login')}
                      </span>
                      <span style={{ fontSize: 13, color: 'var(--text-primary)', fontFamily: 'var(--font-mono)' }}>
                        {tool.login}
                      </span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{tr('auth.password')}</span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span
                          style={{
                            fontSize: 13,
                            color: 'var(--text-primary)',
                            fontFamily: 'var(--font-mono)',
                            letterSpacing: 'normal',
                          }}
                        >
                          {revealedPasswords[tool._id] || '••••••••'}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            revealedPasswords[tool._id]
                              ? setRevealedPasswords((previous) => {
                                  const next = { ...previous }
                                  delete next[tool._id]
                                  return next
                                })
                              : handleReveal(tool)
                          }
                          style={{
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            color: 'var(--text-secondary)',
                            fontSize: 15,
                            padding: 0,
                          }}
                        >
                          {revealedPasswords[tool._id] ? '🙈' : '👁'}
                        </button>
                      </div>
                    </div>
                  </div>

                  {tool.notes && (
                    <p
                      style={{
                        marginTop: 10,
                        fontSize: 12,
                        color: 'var(--text-muted)',
                        borderTop: '1px solid var(--border-color)',
                        paddingTop: 10,
                        margin: '10px 0 0',
                      }}
                    >
                      {tool.notes}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))
      )}

      {/* Modal formulaire */}
      <Modal
        open={showForm}
        onClose={() => void requestCloseForm()}
        title={editId ? tr('adminTech.toolAccess.editTitle') : tr('adminTech.toolAccess.createTitle')}
        closeOnBackdrop={false}
      >
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <label
              htmlFor="tool-access-list-field"
              style={{ display: 'block', marginBottom: 6, fontSize: 13, color: 'var(--text-secondary)' }}
            >
              {tr('adminTech.toolAccess.nameLabel')}
            </label>
            <input
              id="tool-access-list-field"
              className="portal-input"
              placeholder={tr('adminTech.toolAccess.namePlaceholder')}
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              required
            />
          </div>
          <div>
            <label
              htmlFor="tool-access-list-url"
              style={{ display: 'block', marginBottom: 6, fontSize: 13, color: 'var(--text-secondary)' }}
            >
              URL
            </label>
            <input
              id="tool-access-list-url"
              className="portal-input"
              placeholder="https://..."
              value={form.url}
              onChange={(event) => setForm({ ...form, url: event.target.value })}
            />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <label
                htmlFor="tool-access-list-field-2"
                style={{ display: 'block', marginBottom: 6, fontSize: 13, color: 'var(--text-secondary)' }}
              >
                {tr('adminTech.toolAccess.loginLabel')}
              </label>
              <input
                id="tool-access-list-field-2"
                className="portal-input"
                placeholder="email@..."
                value={form.login}
                onChange={(event) => setForm({ ...form, login: event.target.value })}
                required
              />
            </div>
            <div>
              <label
                htmlFor="tool-access-list-field-3"
                style={{ display: 'block', marginBottom: 6, fontSize: 13, color: 'var(--text-secondary)' }}
              >
                {editId ? tr('adminTech.toolAccess.passwordLabelEdit') : tr('adminTech.toolAccess.passwordLabelNew')}
              </label>
              <input
                id="tool-access-list-field-3"
                className="portal-input"
                placeholder={tr('auth.password')}
                value={form.password}
                onChange={(event) => setForm({ ...form, password: event.target.value })}
                required={!editId}
              />
            </div>
          </div>
          <div>
            <label
              id="tool-access-list-field-label"
              style={{ display: 'block', marginBottom: 6, fontSize: 13, color: 'var(--text-secondary)' }}
            >
              {tr('adminTech.toolAccess.categoryLabel')}
            </label>
            <CustomSelect
              aria-labelledby="tool-access-list-field-label"
              className="portal-input"
              value={form.category}
              onChange={(v) => setForm({ ...form, category: v })}
              options={CATEGORIES.map((c) => ({ value: c, label: categoryLabel(c) }))}
            />
          </div>
          <div>
            <label
              htmlFor="tool-access-list-field-4"
              style={{ display: 'block', marginBottom: 6, fontSize: 13, color: 'var(--text-secondary)' }}
            >
              {tr('adminTech.toolAccess.notesLabel')}
            </label>
            <textarea
              id="tool-access-list-field-4"
              className="portal-input"
              placeholder={tr('adminTech.toolAccess.notesPlaceholder')}
              value={form.notes}
              onChange={(event) => setForm({ ...form, notes: event.target.value })}
              rows={3}
              style={{ resize: 'vertical' }}
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: 6, fontSize: 13, color: 'var(--text-secondary)' }}>
              {tr('adminTech.toolAccess.visibleByLabel')}{' '}
              <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>
                {tr('adminTech.toolAccess.visibleByHint')}
              </span>
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {ALL_ROLES.map((role) => {
                const checked = form.visibleTo.includes(role)
                return (
                  <button
                    key={role}
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        visibleTo: checked ? form.visibleTo.filter((r) => r !== role) : [...form.visibleTo, role],
                      })
                    }
                    style={{
                      padding: '4px 12px',
                      borderRadius: 'var(--r-lg)',
                      border: `1px solid ${checked ? 'var(--primary)' : 'var(--border-color)'}`,
                      background: checked ? 'color-mix(in srgb, var(--primary) 15%, transparent)' : 'transparent',
                      color: checked ? 'var(--primary)' : 'var(--text-muted)',
                      fontSize: 12,
                      cursor: 'pointer',
                    }}
                  >
                    {roleLabel(role)}
                  </button>
                )
              })}
            </div>
          </div>
          <div className="admin-button-group" style={{ marginTop: 4 }}>
            <button className="portal-button" type="submit" disabled={saving}>
              {saving
                ? tr('adminTech.toolAccess.saving')
                : editId
                  ? tr('adminTech.toolAccess.update')
                  : tr('common.add')}
            </button>
            <button className="portal-button secondary" type="button" onClick={handleCloseForm}>
              {tr('common.cancel')}
            </button>
          </div>
        </form>
      </Modal>

      {ConfirmDialog}
    </div>
  )
}

export default ToolAccessList
