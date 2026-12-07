import PageHeader from '../../components/admin/ui/PageHeader'
import './OrganisationSysteme.css'
import React, { useEffect, useMemo, useState } from 'react'
import { useUnsavedChanges } from '../../hooks/useUnsavedChanges'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { apiFetch } from '../../lib/api'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { useI18n } from '../../context/I18nContext'
import type { MessageKey } from '../../i18n'
import { getPermissionsForRole, PERMISSIONS } from '../../lib/permissions'
import { permissionOverrides } from '../../lib/teamAccess'
import type { User } from '../../types/auth.types'
import CustomSelect from '../../components/admin/CustomSelect'
import PasswordInput from '../../components/auth/PasswordInput'
import { CRM_ENTITIES } from './crm-board/constants'
import '../espace-client/ClientPortal.css'
import './AdminPortal.css'
import './AdminEdit.css'

const ROLE_LABEL_KEYS: Record<string, MessageKey> = {
  SUPER_ADMIN: 'projects.admin.role.superAdmin',
  PDG: 'projects.admin.role.pdg',
  ADMIN: 'projects.admin.role.contributor',
  RH: 'projects.admin.role.hr',
  COMMERCIAL: 'projects.admin.role.sales',
  VIEWER: 'projects.admin.role.viewer',
  STAGIAIRE: 'projects.admin.role.intern',
  COMMERCIAL_EXTERNE: 'projects.admin.role.externalSales',
}

const PERMISSION_LABEL_KEYS: Record<string, MessageKey> = {
  [PERMISSIONS.MANAGE_ADMINS]: 'projects.admin.perm.manageAdmins',
  [PERMISSIONS.MANAGE_CLIENTS]: 'projects.admin.perm.manageClients',
  [PERMISSIONS.VIEW_CRM]: 'projects.admin.perm.viewCrm',
  [PERMISSIONS.MANAGE_CRM]: 'projects.admin.perm.manageCrm',
  [PERMISSIONS.VIEW_PROJECTS]: 'projects.admin.perm.viewProjects',
  [PERMISSIONS.EDIT_PROJECTS]: 'projects.admin.perm.editProjects',
  [PERMISSIONS.VIEW_CONTENT]: 'projects.admin.perm.viewContent',
  [PERMISSIONS.EDIT_CONTENT]: 'projects.admin.perm.editContent',
  [PERMISSIONS.UPLOAD_PROJECT_DOCUMENTS]: 'projects.admin.perm.uploadDocs',
  [PERMISSIONS.VIEW_BILLING]: 'projects.admin.perm.viewBilling',
  [PERMISSIONS.MANAGE_BILLING]: 'projects.admin.perm.manageBilling',
  [PERMISSIONS.MANAGE_TASKS]: 'projects.admin.perm.manageTasks',
  [PERMISSIONS.VIEW_QUALIOPI]: 'projects.admin.perm.viewQualiopi',
  [PERMISSIONS.MANAGE_QUALIOPI]: 'projects.admin.perm.manageQualiopi',
  [PERMISSIONS.VIEW_TICKETS]: 'projects.admin.perm.viewTickets',
  [PERMISSIONS.CREATE_TICKETS]: 'projects.admin.perm.createTickets',
  [PERMISSIONS.MANAGE_TICKETS]: 'projects.admin.perm.manageTickets',
  [PERMISSIONS.MANAGE_EXTERNAL_SALES]: 'projects.admin.perm.manageExternalSales',
}

const DAY_LABEL_KEYS: Record<string, MessageKey> = {
  lundi: 'projects.admin.day.lundi',
  mardi: 'projects.admin.day.mardi',
  mercredi: 'projects.admin.day.mercredi',
  jeudi: 'projects.admin.day.jeudi',
  vendredi: 'projects.admin.day.vendredi',
  samedi: 'projects.admin.day.samedi',
  dimanche: 'projects.admin.day.dimanche',
}

const allPermissions = Object.values(PERMISSIONS)

const AdminEdit = () => {
  const { t } = useI18n()
  const { userId } = useParams<{ userId: string }>()
  const navigate = useNavigate()
  const { user: currentUser } = useAuth()
  const { showToast } = useToast()
  const [admin, setAdmin] = useState<User | null>(null)
  const [form, setForm] = useState<{
    name: string
    title: string
    role: string
    password: string
    isAssociate: boolean
  }>({
    name: '',
    title: '',
    role: 'ADMIN',
    isAssociate: false,
    password: '',
  })
  const [customMode, setCustomMode] = useState(false)
  const [customPermissions, setCustomPermissions] = useState<string[]>([])
  // Périmètre CRM par entité ; vide = toutes les entités.
  const [crmEntities, setCrmEntities] = useState<string[]>([])
  const [error, setError] = useState<string>('')
  const [loading, setLoading] = useState<boolean>(false)
  const [savedPassword, setSavedPassword] = useState<string | null>(null)
  const [copiedCreds, setCopiedCreds] = useState(false)

  // Stagiaire
  const [isStagiaire, setIsStagiaire] = useState(false)
  const [internForm, setInternForm] = useState({
    type: 'STAGIAIRE' as 'STAGIAIRE' | 'ALTERNANT',
    poste: '',
    departement: '',
    dateDebut: '',
    dateFin: '',
    tuteur: '',
    ecole: '',
    formation: '',
    joursPresence: ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi'] as string[],
    inclureEquipe: true,
  })
  const [admins, setAdmins] = useState<{ _id: string; name: string }[]>([])
  // Garde-fou de saisie (UX-04) : instantané des champs après chargement et après chaque enregistrement.
  const [loaded, setLoaded] = useState(false)
  const [baseline, setBaseline] = useState<string | null>(null)
  const snapshot = JSON.stringify({ form, customMode, customPermissions, crmEntities, isStagiaire, internForm })
  useEffect(() => {
    if (loaded && baseline === null) setBaseline(snapshot)
  }, [loaded, baseline, snapshot])
  const { confirmLeave } = useUnsavedChanges(baseline !== null && snapshot !== baseline && !loading)

  const isSuperAdmin = currentUser?.role === 'SUPER_ADMIN'
  const roleDefaults = useMemo(() => getPermissionsForRole(form.role), [form.role])

  useEffect(() => {
    const load = async () => {
      try {
        const data = await apiFetch<{ user: User }>(`/api/admin/admins/${userId}`)
        const u = data.user
        setAdmin(u)
        setCrmEntities(Array.isArray(u.crmEntities) ? u.crmEntities : [])
        setForm({
          name: u.name || '',
          title: u.title || '',
          role: u.role || 'ADMIN',
          password: '',
          isAssociate: u.isAssociate ?? false,
        })
        // Droits effectifs = droits du rôle + dérogations accordées − dérogations retirées,
        // tels que le serveur les stocke (grantedPermissions / deniedPermissions).
        const granted = Array.isArray(u.grantedPermissions) ? u.grantedPermissions : []
        const denied = Array.isArray(u.deniedPermissions) ? u.deniedPermissions : []
        if (granted.length > 0 || denied.length > 0) {
          const effective = new Set([...getPermissionsForRole(u.role || 'ADMIN'), ...granted])
          for (const permission of denied) effective.delete(permission)
          setCustomMode(true)
          setCustomPermissions([...effective])
        }
        // Check stagiaire
        const hasStagiaireTag = u.tags?.includes('STAGIAIRE')
        setIsStagiaire(!!hasStagiaireTag)
        if (hasStagiaireTag) {
          try {
            const interns = await apiFetch<any[]>('/api/admin/interns')
            const intern = interns.find((i: any) => i.userId?._id === userId || i.userId === userId)
            if (intern) {
              setInternForm({
                poste: intern.poste || '',
                departement: intern.departement || '',
                dateDebut: intern.dateDebut ? intern.dateDebut.split('T')[0] : '',
                dateFin: intern.dateFin ? intern.dateFin.split('T')[0] : '',
                tuteur: intern.tuteur?._id || '',
                ecole: intern.ecole || '',
                formation: intern.formation || '',
                type: intern.type || 'STAGIAIRE',
                joursPresence: intern.joursPresence?.length
                  ? intern.joursPresence
                  : ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi'],
                inclureEquipe: intern.inclureEquipe !== false,
              })
            }
          } catch {
            /* silent */
          }
        }
        setLoaded(true)
      } catch (err: unknown) {
        setError((err as Error).message || t('projects.admin.loadError'))
      }
    }
    load()
    // Load admins for tuteur select
    apiFetch<{ users: { _id: string; name: string }[] }>('/api/admin/admins')
      .then((d) => setAdmins(d.users || []))
      .catch(() => {})
  }, [userId])

  const handleToggleCustom = () => {
    if (!customMode) {
      setCustomPermissions([...roleDefaults])
    }
    setCustomMode(!customMode)
  }

  const handlePermToggle = (perm: string) => {
    setCustomPermissions((prev) => (prev.includes(perm) ? prev.filter((p) => p !== perm) : [...prev, perm]))
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setLoading(true)
    try {
      const payload: Record<string, unknown> = {
        name: form.name,
        title: form.title,
        role: form.role,
        isAssociate: form.isAssociate,
      }
      if (form.password) {
        payload.password = form.password
      }
      // Seul le super-admin pose des dérogations ; le serveur ignore ces champs pour les autres.
      if (isSuperAdmin && form.role !== 'SUPER_ADMIN') {
        const overrides = customMode
          ? permissionOverrides(roleDefaults, customPermissions)
          : { grantedPermissions: [], deniedPermissions: [] }
        payload.grantedPermissions = overrides.grantedPermissions
        payload.deniedPermissions = overrides.deniedPermissions
      }
      // Stagiaire
      if (isSuperAdmin) {
        payload.crmEntities = crmEntities
        payload.markAsStagiaire = isStagiaire
        if (isStagiaire) {
          payload.internInfo = {
            poste: internForm.poste || undefined,
            departement: internForm.departement || undefined,
            dateDebut: internForm.dateDebut || undefined,
            dateFin: internForm.dateFin || undefined,
            tuteur: internForm.tuteur || undefined,
            ecole: internForm.ecole || undefined,
            formation: internForm.formation || undefined,
            type: internForm.type,
            joursPresence: internForm.joursPresence,
            inclureEquipe: internForm.inclureEquipe,
          }
        }
      }
      const data = await apiFetch<{ user: User }>(`/api/admin/admins/${userId}`, {
        method: 'PATCH',
        body: JSON.stringify(payload),
      })
      setAdmin(data.user)
      if (form.password) {
        setSavedPassword(form.password)
      }
      setForm((prev) => ({ ...prev, password: '' }))
      setBaseline(null)
      showToast(t('projects.admin.savedToast'), 'success')
    } catch (err: unknown) {
      setError((err as Error).message || t('projects.admin.updateError'))
      showToast(t('projects.admin.updateToastError'), 'error')
    } finally {
      setLoading(false)
    }
  }

  if (!admin && !error) {
    return (
      <div className="portal-container lot-c-page admin-edit-page">
        <div className="admin-loading">{t('common.loading')}</div>
      </div>
    )
  }

  return (
    <div className="portal-container lot-c-page admin-edit-page">
      <div className="portal-card">
        <PageHeader
          eyebrow={t('adminOps.zone.team')}
          title={admin?.name || t('projects.admin.administrator')}
          subtitle={
            <>
              {admin?.email} ·{' '}
              {admin?.title ||
                (admin?.role && ROLE_LABEL_KEYS[admin.role] ? t(ROLE_LABEL_KEYS[admin.role]) : admin?.role)}
              {admin?.tags?.includes('STAGIAIRE') && (
                <span className="admin-edit__intern-badge">{t('projects.admin.internBadge')}</span>
              )}
            </>
          }
          actions={
            <Link className="portal-button secondary" to="/admin/equipe/comptes">
              {t('projects.admin.adminAccounts')}
            </Link>
          }
        />
      </div>

      {error && <div className="admin-error admin-edit__spaced">{error}</div>}

      {savedPassword && admin && (
        <div className="portal-card admin-edit__spaced">
          <div className="admin-edit__creds">
            <p className="admin-edit__creds-intro">{t('projects.admin.passwordUpdated', { name: admin.name })}</p>
            <div className="admin-edit__creds-box">
              <div className="admin-edit__creds-row admin-edit__creds-row--first">
                <span className="admin-edit__creds-key">{t('projects.admin.email')}</span>
                <span className="admin-edit__creds-value">{admin.email}</span>
              </div>
              <div className="admin-edit__creds-row">
                <span className="admin-edit__creds-key">{t('projects.admin.password')}</span>
                <span className="admin-edit__creds-value">{savedPassword}</span>
              </div>
            </div>
            <button
              className="portal-button admin-edit__copy-btn"
              type="button"
              onClick={async () => {
                const text = t('projects.admin.credentialsText', {
                  email: admin.email,
                  password: savedPassword,
                  url: `${window.location.origin}/admin/login`,
                })
                await navigator.clipboard.writeText(text)
                setCopiedCreds(true)
                setTimeout(() => setCopiedCreds(false), 2500)
              }}
            >
              {copiedCreds ? t('projects.admin.copied') : t('projects.admin.copyCredentials')}
            </button>
          </div>
        </div>
      )}

      <div className="portal-card admin-edit__spaced">
        <form className="portal-list" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="admin-edit-admin-full-name" className="admin-edit__label">
              {t('projects.admin.fullName')}
            </label>
            <input
              id="admin-edit-admin-full-name"
              className="portal-input"
              placeholder={t('projects.admin.fullName')}
              value={form.name}
              onChange={(event: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, name: event.target.value })}
              required
            />
          </div>
          <div>
            <label htmlFor="admin-edit-admin-title" className="admin-edit__label">
              {t('projects.admin.titleLabel')}{' '}
              <span className="admin-edit__label-hint">{t('projects.admin.titleHint')}</span>
            </label>
            <input
              id="admin-edit-admin-title"
              className="portal-input"
              placeholder={t('projects.admin.titlePlaceholder')}
              value={form.title}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, title: e.target.value })}
            />
          </div>
          <div>
            <label id="admin-edit-admin-role-label" className="admin-edit__label">
              {t('projects.admin.roleLabel')}
            </label>
            <CustomSelect
              aria-labelledby="admin-edit-admin-role-label"
              className="portal-input"
              value={form.role}
              onChange={(v) => setForm({ ...form, role: v })}
              options={[
                ...(admin?.role === 'SUPER_ADMIN'
                  ? [{ value: 'SUPER_ADMIN', label: t('projects.admin.role.superAdmin') }]
                  : []),
                { value: 'ADMIN', label: t('projects.admin.role.contributor') },
                { value: 'RH', label: t('projects.admin.role.hr') },
                { value: 'COMMERCIAL', label: t('projects.admin.role.sales') },
                { value: 'VIEWER', label: t('projects.admin.role.viewer') },
                { value: 'STAGIAIRE', label: t('projects.admin.role.intern') },
                { value: 'COMMERCIAL_EXTERNE', label: t('projects.admin.role.externalSales') },
              ]}
            />
          </div>
          <div>
            <label className="admin-edit__check">
              <input
                type="checkbox"
                checked={form.isAssociate}
                onChange={(e) => setForm({ ...form, isAssociate: e.target.checked })}
              />
              {t('projects.admin.associate')}
            </label>
            <p className="admin-edit__help">{t('projects.admin.associateHelp')}</p>
          </div>
          {isSuperAdmin && form.role !== 'SUPER_ADMIN' && (
            <div>
              <label className="admin-edit__check">
                <input type="checkbox" checked={customMode} onChange={handleToggleCustom} />
                {t('projects.admin.customizePerms')}
              </label>
              {customMode ? (
                <div className="admin-edit__perms">
                  <div className="admin-edit__perms-title admin-edit__perms-title--spaced">
                    {t('projects.admin.customPerms')}
                  </div>
                  <div className="admin-edit__perms-grid">
                    {allPermissions.map((perm) => (
                      <label key={perm} className="admin-edit__check">
                        <input
                          type="checkbox"
                          checked={customPermissions.includes(perm)}
                          onChange={() => handlePermToggle(perm)}
                        />
                        {PERMISSION_LABEL_KEYS[perm] ? t(PERMISSION_LABEL_KEYS[perm]) : perm}
                      </label>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="admin-edit__perms">
                  <div className="admin-edit__perms-title">{t('projects.admin.defaultPerms')}</div>
                  <ul className="admin-edit__perms-list">
                    {roleDefaults.map((perm) => (
                      <li key={perm}>{PERMISSION_LABEL_KEYS[perm] ? t(PERMISSION_LABEL_KEYS[perm]) : perm}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
          {isSuperAdmin && form.role !== 'SUPER_ADMIN' && (
            <fieldset className="admin-edit__fieldset" aria-describedby="admin-crm-entities-help">
              <legend className="admin-edit__legend">{t('crmSuppression.entities.title')}</legend>
              <div className="admin-edit__entities">
                {CRM_ENTITIES.map((entity) => (
                  <label key={entity.key} className="admin-edit__entity">
                    <input
                      type="checkbox"
                      checked={crmEntities.includes(entity.key)}
                      onChange={() =>
                        setCrmEntities((prev) =>
                          prev.includes(entity.key) ? prev.filter((key) => key !== entity.key) : [...prev, entity.key],
                        )
                      }
                    />
                    {t(entity.labelKey)}
                  </label>
                ))}
              </div>
              <p id="admin-crm-entities-help" className="admin-edit__help">
                {t('crmSuppression.entities.help')}
              </p>
            </fieldset>
          )}
          {/* Section Stagiaire */}
          {isSuperAdmin && (
            <div className="admin-edit__team">
              <div className="admin-edit__team-head">
                <label className="admin-edit__team-toggle">
                  <input type="checkbox" checked={isStagiaire} onChange={(e) => setIsStagiaire(e.target.checked)} />
                  <span className="admin-edit__strong">{t('projects.admin.teamMember')}</span>
                </label>
                {isStagiaire && (
                  <div
                    role="radiogroup"
                    aria-label={t('projects.admin.contractType')}
                    className="admin-edit__contract-types"
                  >
                    {(['STAGIAIRE', 'ALTERNANT'] as const).map((kind) => (
                      <label
                        key={kind}
                        className="a11y-choice admin-edit__contract-type"
                        style={{
                          background:
                            internForm.type === kind
                              ? kind === 'ALTERNANT'
                                ? 'color-mix(in srgb, var(--text-secondary) 15%, transparent)'
                                : 'color-mix(in srgb, var(--primary) 15%, transparent)'
                              : 'color-mix(in srgb, var(--text-primary) 5%, transparent)',
                          border: `1px solid ${internForm.type === kind ? (kind === 'ALTERNANT' ? 'var(--text-secondary)' : 'var(--primary)') : 'color-mix(in srgb, var(--text-primary) 10%, transparent)'}`,
                          color:
                            internForm.type === kind
                              ? kind === 'ALTERNANT'
                                ? 'var(--text-secondary)'
                                : 'var(--primary)'
                              : 'var(--text-muted)',
                        }}
                      >
                        <input
                          type="radio"
                          className="sr-only"
                          name="admin-edit-intern-type"
                          value={kind}
                          checked={internForm.type === kind}
                          onChange={() => setInternForm({ ...internForm, type: kind })}
                        />
                        {kind === 'STAGIAIRE' ? t('projects.admin.typeIntern') : t('projects.admin.typeApprentice')}
                      </label>
                    ))}
                  </div>
                )}
              </div>
              {isStagiaire && (
                <div className="admin-edit__intern-box">
                  <div className="admin-edit__intern-grid">
                    <div>
                      <label htmlFor="admin-edit-admin-position" className="admin-edit__intern-label">
                        {t('projects.admin.position')}
                      </label>
                      <input
                        id="admin-edit-admin-position"
                        className="portal-input"
                        placeholder={t('projects.admin.positionPlaceholder')}
                        value={internForm.poste}
                        onChange={(e) => setInternForm({ ...internForm, poste: e.target.value })}
                      />
                    </div>
                    <div>
                      <label htmlFor="admin-edit-admin-department" className="admin-edit__intern-label">
                        {t('projects.admin.department')}
                      </label>
                      <input
                        id="admin-edit-admin-department"
                        className="portal-input"
                        placeholder={t('projects.admin.department')}
                        value={internForm.departement}
                        onChange={(e) => setInternForm({ ...internForm, departement: e.target.value })}
                      />
                    </div>
                    <div>
                      <label htmlFor="admin-edit-admin-start-date" className="admin-edit__intern-label">
                        {t('projects.admin.startDate')}
                      </label>
                      <input
                        id="admin-edit-admin-start-date"
                        className="portal-input"
                        type="date"
                        value={internForm.dateDebut}
                        onChange={(e) => setInternForm({ ...internForm, dateDebut: e.target.value })}
                      />
                    </div>
                    <div>
                      <label htmlFor="admin-edit-admin-end-date" className="admin-edit__intern-label">
                        {t('projects.admin.endDate')}
                      </label>
                      <input
                        id="admin-edit-admin-end-date"
                        className="portal-input"
                        type="date"
                        value={internForm.dateFin}
                        onChange={(e) => setInternForm({ ...internForm, dateFin: e.target.value })}
                      />
                    </div>
                    <div>
                      <label htmlFor="admin-edit-admin-tutor" className="admin-edit__intern-label">
                        {t('projects.admin.tutor')}
                      </label>
                      <select
                        id="admin-edit-admin-tutor"
                        className="portal-input"
                        value={internForm.tuteur}
                        onChange={(e) => setInternForm({ ...internForm, tuteur: e.target.value })}
                      >
                        <option value="">{t('projects.admin.noneOption')}</option>
                        {admins
                          .filter((a) => a._id !== userId)
                          .map((a) => (
                            <option key={a._id} value={a._id}>
                              {a.name}
                            </option>
                          ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="admin-edit-admin-school" className="admin-edit__intern-label">
                        {t('projects.admin.school')}
                      </label>
                      <input
                        id="admin-edit-admin-school"
                        className="portal-input"
                        placeholder={t('projects.admin.schoolPlaceholder')}
                        value={internForm.ecole}
                        onChange={(e) => setInternForm({ ...internForm, ecole: e.target.value })}
                      />
                    </div>
                    <div className="admin-edit__full-row">
                      <label htmlFor="admin-edit-admin-training" className="admin-edit__intern-label">
                        {t('projects.admin.training')}
                      </label>
                      <input
                        id="admin-edit-admin-training"
                        className="portal-input"
                        placeholder={t('projects.admin.training')}
                        value={internForm.formation}
                        onChange={(e) => setInternForm({ ...internForm, formation: e.target.value })}
                      />
                    </div>
                    <div className="admin-edit__full-row">
                      <span
                        id="admin-edit-presence-days"
                        className="admin-edit__intern-label admin-edit__intern-label--loose"
                      >
                        {t('projects.admin.presenceDays')}
                      </span>
                      <div role="group" aria-labelledby="admin-edit-presence-days" className="admin-edit__days">
                        {['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'].map((jour) => {
                          const checked = internForm.joursPresence.includes(jour)
                          return (
                            <label
                              key={jour}
                              className="a11y-choice admin-edit__day"
                              style={{
                                background: checked
                                  ? 'color-mix(in srgb, var(--primary) 15%, transparent)'
                                  : 'color-mix(in srgb, var(--text-primary) 4%, transparent)',
                                border: `1px solid ${checked ? 'var(--primary)' : 'color-mix(in srgb, var(--text-primary) 10%, transparent)'}`,
                                color: checked ? 'var(--primary)' : 'var(--text-secondary)',
                              }}
                            >
                              <input
                                type="checkbox"
                                className="sr-only"
                                checked={checked}
                                onChange={() => {
                                  const next = checked
                                    ? internForm.joursPresence.filter((j) => j !== jour)
                                    : [...internForm.joursPresence, jour]
                                  setInternForm({ ...internForm, joursPresence: next })
                                }}
                              />
                              {DAY_LABEL_KEYS[jour] ? t(DAY_LABEL_KEYS[jour]) : jour}
                            </label>
                          )
                        })}
                      </div>
                    </div>
                    <div className="admin-edit__full-row">
                      <label className="a11y-choice admin-edit__switch">
                        <input
                          type="checkbox"
                          role="switch"
                          className="sr-only"
                          checked={internForm.inclureEquipe}
                          onChange={(e) => setInternForm({ ...internForm, inclureEquipe: e.target.checked })}
                        />
                        <div
                          aria-hidden="true"
                          className="admin-edit__switch-track"
                          style={{
                            background: internForm.inclureEquipe
                              ? 'var(--primary)'
                              : 'color-mix(in srgb, var(--text-primary) 10%, transparent)',
                          }}
                        >
                          <div
                            className="admin-edit__switch-knob"
                            style={{ left: internForm.inclureEquipe ? 18 : 2 }}
                          />
                        </div>
                        <span
                          className="admin-edit__switch-text"
                          style={{
                            color: internForm.inclureEquipe ? 'var(--text-primary)' : 'var(--text-muted)',
                          }}
                        >
                          {t('projects.admin.includeInTeam')}
                        </span>
                      </label>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          <div>
            <label htmlFor="admin-edit-admin-new-password" className="admin-edit__label">
              {t('projects.admin.newPassword')}
            </label>
            <PasswordInput
              id="admin-edit-admin-new-password"
              className="portal-input"
              autoComplete="new-password"
              placeholder={t('projects.admin.keepPasswordPlaceholder')}
              value={form.password}
              onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                setForm({ ...form, password: event.target.value })
              }
            />
          </div>
          <div className="admin-button-group">
            <button className="portal-button" type="submit" disabled={loading}>
              {loading ? t('projects.admin.updating') : t('projects.admin.save')}
            </button>
            <button
              className="portal-button secondary"
              type="button"
              onClick={async () => {
                if (await confirmLeave()) navigate('/admin/equipe/comptes')
              }}
            >
              {t('projects.admin.back')}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AdminEdit
