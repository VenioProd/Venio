import PageHeader from '../../../components/admin/ui/PageHeader'
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { apiFetch } from '../../../lib/api'
import { useTabState } from '../../../hooks/useTabState'
import { useAuth } from '../../../context/AuthContext'
import { useToast } from '../../../context/ToastContext'
import { useI18n } from '../../../context/I18nContext'
import { confirmDialog } from '../../../components/ui/dialogs'
import {
  archiveAdminClient,
  createAdminClientContact,
  getAdminClient,
  getAdminClientBillingSummary,
  getAdminClientCloud,
  getAdminClientProgress,
  listAdminClientBillingDocuments,
  listAdminClientContacts,
  listAdminClientDeliverables,
  listAdminClientProjects,
  listAdminClientFiles,
  reactivateAdminClient,
  updateAdminClient,
  deleteAdminClientContact,
} from '../../../services/adminClients'
import type {
  Client,
  Contact,
  ContactDraft,
  BillingSummary,
  BillingDocument,
  Deliverable,
  CloudInfo,
} from '../../../types/client.types'
import type { Project } from '../../../types/project.types'
import type { AdminClientFile } from '../../../services/adminClients'
import { TABS } from './types'
import OverviewTab from './OverviewTab'
import CloudTab from './CloudTab'
import ProjectsTab from './ProjectsTab'
import DeliverablesTab from './DeliverablesTab'
import ContactsTab from './ContactsTab'
import InteractionTimeline from '../../../components/admin/InteractionTimeline'
import BillingTab from './BillingTab'
import FilesTab from './FilesTab'
import ClientPrivacyPanel from './ClientPrivacyPanel'
import '../../espace-client/ClientPortal.css'
import '../AdminPortal.css'

const ClientAccountDetail = () => {
  const { user } = useAuth()
  const { showToast } = useToast()
  const { t } = useI18n()
  const { userId } = useParams<{ userId: string }>()

  const [activeTab, setActiveTab] = useTabState('overview')
  const [client, setClient] = useState<Client | null>(null)
  const [projects, setProjects] = useState<Project[]>([])
  const [progress, setProgress] = useState<{ progressPercent?: number } | null>(null)
  const [deliverables, setDeliverables] = useState<Deliverable[]>([])
  const [contacts, setContacts] = useState<Contact[]>([])
  const [billingSummary, setBillingSummary] = useState<BillingSummary | null>(null)
  const [billingDocuments, setBillingDocuments] = useState<BillingDocument[]>([])
  const [cloudInfo, setCloudInfo] = useState<CloudInfo | null>(null)
  const [files, setFiles] = useState<AdminClientFile[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')
  const [saving, setSaving] = useState<boolean>(false)
  const [generatedPassword, setGeneratedPassword] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const [sending, setSending] = useState(false)
  const [emailSent, setEmailSent] = useState(false)
  const [emailError, setEmailError] = useState('')
  const [resetting, setResetting] = useState(false)
  const [impersonating, setImpersonating] = useState(false)
  const [resettingClient, setResettingClient] = useState(false)
  const [inviting, setInviting] = useState(false)
  const [invitationNotice, setInvitationNotice] = useState<{ ok: boolean; text: string } | null>(null)

  const [contactDraft, setContactDraft] = useState<ContactDraft>({ firstName: '', lastName: '', email: '', phone: '' })

  const canArchive = user?.role === 'SUPER_ADMIN'

  const generatePassword = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789!@#$'
    let pwd = ''
    for (let i = 0; i < 12; i++) pwd += chars[Math.floor(Math.random() * chars.length)]
    return pwd
  }

  const handleResetClientPassword = async () => {
    const newPwd = generatePassword()
    setResetting(true)
    setEmailSent(false)
    setEmailError('')
    try {
      await apiFetch(`/api/admin/clients/${userId}`, {
        method: 'PATCH',
        body: JSON.stringify({ password: newPwd }),
      })
      setGeneratedPassword(newPwd)
    } catch (err: unknown) {
      setError((err as Error).message || t('adminAccess.clientDetail.resetFailed'))
    } finally {
      setResetting(false)
    }
  }

  const handleSendInvitation = async () => {
    setInviting(true)
    setInvitationNotice(null)
    try {
      await apiFetch(`/api/admin/clients/${userId}/send-invitation`, { method: 'POST' })
      setInvitationNotice({ ok: true, text: t('adminAccess.clientDetail.invitationSent') })
    } catch (err: unknown) {
      setInvitationNotice({ ok: false, text: (err as Error).message || t('adminAccess.clientDetail.invitationFailed') })
    } finally {
      setInviting(false)
    }
  }

  const handleCopyClientCredentials = async () => {
    if (!client || !generatedPassword) return
    const text = t('adminAccess.clientNew.credentialsText', {
      email: client.email,
      password: generatedPassword,
      url: `${window.location.origin}/espace-client/login`,
    })
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  const handleSendClientEmail = async () => {
    if (!generatedPassword) return
    setSending(true)
    setEmailError('')
    try {
      await apiFetch(`/api/admin/clients/${userId}/send-credentials`, {
        method: 'POST',
        body: JSON.stringify({ password: generatedPassword }),
      })
      setEmailSent(true)
    } catch (err: unknown) {
      setEmailError((err as Error).message || t('adminAccess.clientDetail.sendFailed'))
    } finally {
      setSending(false)
    }
  }

  const handleImpersonateClient = async () => {
    setImpersonating(true)
    try {
      await apiFetch(`/api/admin/admins/impersonate/${userId}`, {
        method: 'POST',
      })
      window.location.assign('/espace-client')
    } catch (err: unknown) {
      showToast((err as Error).message || t('adminAccess.clientDetail.genericError'), 'error')
    } finally {
      setImpersonating(false)
    }
  }

  const handleResetLinkClient = async () => {
    setResettingClient(true)
    try {
      const data = await apiFetch<{ resetUrl: string }>(`/api/admin/admins/${userId}/reset-link`, { method: 'POST' })
      await navigator.clipboard.writeText(data.resetUrl)
      showToast(t('adminAccess.clientDetail.resetLinkCopied'), 'success')
    } catch (err: unknown) {
      showToast((err as Error).message || t('adminAccess.clientDetail.genericError'), 'error')
    } finally {
      setResettingClient(false)
    }
  }

  const loadAll = async () => {
    setLoading(true)
    setError('')
    try {
      const [
        clientRes,
        projectsRes,
        progressRes,
        deliverablesRes,
        contactsRes,
        billingSummaryRes,
        billingDocumentsRes,
        cloudRes,
        filesRes,
      ] = (await Promise.all([
        getAdminClient(userId!),
        listAdminClientProjects(userId!),
        getAdminClientProgress(userId!),
        listAdminClientDeliverables(userId!),
        listAdminClientContacts(userId!),
        getAdminClientBillingSummary(userId!).catch(() => ({ summary: null })),
        listAdminClientBillingDocuments(userId!).catch(() => ({ documents: [] })),
        getAdminClientCloud(userId!).catch(() => ({ cloud: null })),
        listAdminClientFiles(userId!).catch(() => ({ files: [] })),
      ])) as [
        Record<string, unknown>,
        Record<string, unknown>,
        Record<string, unknown>,
        Record<string, unknown>,
        Record<string, unknown>,
        Record<string, unknown>,
        Record<string, unknown>,
        Record<string, unknown>,
        Record<string, unknown>,
      ]

      setClient((clientRes.client as Client) || null)
      setProjects((projectsRes.projects as Project[]) || [])
      setProgress((progressRes as { progressPercent?: number }) || null)
      setDeliverables((deliverablesRes.deliverables as Deliverable[]) || [])
      setContacts((contactsRes.contacts as Contact[]) || [])
      setBillingSummary((billingSummaryRes.summary as BillingSummary) || null)
      setBillingDocuments((billingDocumentsRes.documents as BillingDocument[]) || [])
      setCloudInfo((cloudRes.cloud as CloudInfo) || null)
      setFiles((filesRes.files as AdminClientFile[]) || [])
    } catch (err: unknown) {
      setError((err as Error).message || t('adminAccess.clientDetail.loadFailed'))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadAll()
  }, [userId])

  const saveClientPatch = async (patch: Record<string, unknown>) => {
    setSaving(true)
    setError('')
    try {
      const data = (await updateAdminClient(userId!, patch)) as Record<string, unknown>
      setClient(data.client as Client)
      showToast(t('adminAccess.clientDetail.saved'), 'success')
    } catch (err: unknown) {
      setError((err as Error).message || t('adminAccess.clientDetail.updateFailed'))
      showToast(t('adminAccess.clientDetail.updateFailedToast'), 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleArchiveToggle = async () => {
    if (!canArchive) return
    setSaving(true)
    setError('')
    try {
      const data = (
        client?.status === 'ARCHIVE' ? await reactivateAdminClient(userId!) : await archiveAdminClient(userId!)
      ) as Record<string, unknown>
      setClient(data.client as Client)
      await loadAll()
    } catch (err: unknown) {
      setError((err as Error).message || t('adminAccess.clientDetail.archiveFailed'))
    } finally {
      setSaving(false)
    }
  }

  const addContact = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!contactDraft.firstName.trim()) return
    setSaving(true)
    setError('')
    try {
      await createAdminClientContact(userId!, { ...contactDraft, isMain: contacts.length === 0 })
      setContactDraft({ firstName: '', lastName: '', email: '', phone: '' })
      const data = (await listAdminClientContacts(userId!)) as Record<string, unknown>
      setContacts((data.contacts as Contact[]) || [])
    } catch (err: unknown) {
      setError((err as Error).message || t('adminAccess.clientDetail.addContactFailed'))
    } finally {
      setSaving(false)
    }
  }

  const removeContact = async (contactId: string) => {
    const contact = contacts.find((item) => item._id === contactId)
    const name = contact ? [contact.firstName, contact.lastName].filter(Boolean).join(' ') : ''
    const confirmed = await confirmDialog({
      title: t('adminAccess.clientDetail.removeContactTitle'),
      message: t('adminAccess.clientDetail.removeContactMessage', { name }),
      confirmLabel: t('adminAccess.clientDetail.removeContactAction'),
      variant: 'danger',
    })
    if (!confirmed) return
    setSaving(true)
    setError('')
    try {
      await deleteAdminClientContact(userId!, contactId)
      setContacts((current) => current.filter((contact) => contact._id !== contactId))
    } catch (err: unknown) {
      setError((err as Error).message || t('adminAccess.clientDetail.removeContactFailed'))
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="portal-container pilotage-page client-detail-page">
      <PageHeader
        eyebrow={t('adminOps.pilotage.zone.commercial')}
        title={client?.companyName || client?.name || t('adminAccess.clientDetail.loading')}
        subtitle={
          client && (
            <>
              {client.serviceType && (
                <span
                  className="client-detail-meta"
                  style={{ color: 'var(--text-primary)', margin: '0 0 4px 0', fontWeight: 600 }}
                >
                  {t('adminAccess.clientDetail.serviceLine', { service: client.serviceType })}
                </span>
              )}
              <span className="client-detail-meta" style={{ color: 'var(--text-secondary)', margin: 0 }}>
                {t('adminAccess.clientDetail.contactLine', { name: client.name })}
              </span>
              <span className="client-detail-meta" style={{ color: 'var(--text-muted)', margin: '4px 0 0 0' }}>
                {client.email}
              </span>
            </>
          )
        }
        actions={
          client && (
            <>
              <div className="admin-actions">
                <Link
                  className="portal-button portal-action-link"
                  to={`/admin/projets/nouveau?clientId=${userId}`}
                  title={t('adminAccess.clientDetail.addProject')}
                >
                  <span className="portal-action-icon" aria-hidden>
                    <svg
                      aria-hidden="true"
                      focusable="false"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                      stroke="currentColor"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="16" />
                      <line x1="8" y1="12" x2="16" y2="12" />
                    </svg>
                  </span>
                  <span className="portal-action-label">{t('adminAccess.clientDetail.addProject')}</span>
                </Link>
                {canArchive && (
                  <button
                    type="button"
                    className="portal-button secondary"
                    onClick={handleArchiveToggle}
                    disabled={saving}
                  >
                    {client.status === 'ARCHIVE'
                      ? t('adminAccess.clientDetail.reactivate')
                      : t('adminAccess.clientDetail.archive')}
                  </button>
                )}
              </div>
              <Link className="portal-button secondary" to="/admin/crm/suivre/comptes">
                {t('adminAccess.clientDetail.breadcrumbList')}
              </Link>
            </>
          )
        }
      />

      <div className="admin-tabs" style={{ marginTop: 20 }}>
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`admin-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {t(tab.labelKey)}
          </button>
        ))}
      </div>

      {error && (
        <div className="admin-error" style={{ marginTop: 24 }}>
          {error}
        </div>
      )}

      <div className="portal-card" style={{ marginTop: 24 }}>
        {loading ? (
          <p style={{ margin: 0, opacity: 0.7 }}>{t('adminAccess.clientDetail.loading')}</p>
        ) : (
          <>
            {activeTab === 'overview' && (
              <OverviewTab
                client={client}
                setClient={setClient}
                progress={progress}
                projects={projects}
                deliverables={deliverables}
                billingSummary={billingSummary}
                saveClientPatch={saveClientPatch}
              />
            )}

            {activeTab === 'cloud' && <CloudTab cloudInfo={cloudInfo} />}

            {activeTab === 'projects' && <ProjectsTab projects={projects} />}

            {activeTab === 'deliverables' && <DeliverablesTab deliverables={deliverables} />}

            {activeTab === 'contacts' && (
              <ContactsTab
                contacts={contacts}
                contactDraft={contactDraft}
                setContactDraft={setContactDraft}
                addContact={addContact}
                removeContact={removeContact}
                saving={saving}
              />
            )}

            {activeTab === 'notes' && <InteractionTimeline subjectType="CLIENT" subjectId={userId!} canWrite />}

            {activeTab === 'files' && <FilesTab files={files} clientId={userId!} />}

            {activeTab === 'billing' && (
              <BillingTab billingSummary={billingSummary} billingDocuments={billingDocuments} />
            )}
          </>
        )}
      </div>

      <div className="portal-card" style={{ marginTop: 24 }}>
        <h2 style={{ fontSize: 16, marginBottom: 16 }}>{t('adminAccess.clientDetail.credentialsHeading')}</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 16 }}>
          {t('adminAccess.clientDetail.credentialsHint')}
        </p>

        {generatedPassword ? (
          <>
            <div
              style={{
                background: 'var(--bg-tertiary)',
                borderRadius: 'var(--r-md)',
                padding: 20,
                border: '1px solid var(--border-color)',
                marginBottom: 16,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>{t('adminAccess.clientDetail.email')}</span>
                <span
                  style={{
                    color: 'var(--text-primary)',
                    fontWeight: 600,
                    fontFamily: 'var(--font-mono)',
                    fontSize: 14,
                  }}
                >
                  {client?.email}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>
                  {t('adminAccess.clientDetail.newPassword')}
                </span>
                <span
                  style={{ color: 'var(--primary)', fontWeight: 600, fontFamily: 'var(--font-mono)', fontSize: 14 }}
                >
                  {generatedPassword}
                </span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button
                className="portal-button"
                type="button"
                onClick={handleCopyClientCredentials}
                style={{ flex: 1, minWidth: 160 }}
              >
                {copied ? t('adminAccess.clientDetail.copied') : t('adminAccess.clientDetail.copyCredentials')}
              </button>
              <button
                className="portal-button secondary"
                type="button"
                onClick={handleSendClientEmail}
                disabled={sending || emailSent}
                style={{ flex: 1, minWidth: 160 }}
              >
                {emailSent
                  ? t('adminAccess.clientDetail.emailSent')
                  : sending
                    ? t('adminAccess.clientDetail.sending')
                    : t('adminAccess.clientDetail.sendByEmail')}
              </button>
              <button
                className="portal-button secondary"
                type="button"
                onClick={handleResetClientPassword}
                disabled={resetting}
                style={{ flex: 1, minWidth: 160 }}
              >
                {resetting ? t('adminAccess.clientDetail.generating') : t('adminAccess.clientDetail.regenerate')}
              </button>
            </div>
            {emailError && (
              <div className="admin-error" style={{ marginTop: 12 }}>
                {emailError}
              </div>
            )}
          </>
        ) : (
          <button className="portal-button" type="button" onClick={handleResetClientPassword} disabled={resetting}>
            {resetting ? t('adminAccess.clientDetail.generating') : t('adminAccess.clientDetail.generate')}
          </button>
        )}
        <div style={{ marginTop: 12 }}>
          <button
            className="portal-button secondary"
            type="button"
            onClick={handleSendInvitation}
            disabled={inviting}
            style={{ width: '100%' }}
          >
            {inviting ? t('adminAccess.clientDetail.sendingInvitation') : t('adminAccess.clientDetail.sendInvitation')}
          </button>
          {invitationNotice && (
            <div
              className={invitationNotice.ok ? undefined : 'admin-error'}
              role={invitationNotice.ok ? 'status' : 'alert'}
              style={{ marginTop: 8, fontSize: 13 }}
            >
              {invitationNotice.text}
            </div>
          )}
        </div>
        {user?.role === 'SUPER_ADMIN' && (
          <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid var(--border-color)' }}>
            <button
              className="portal-button secondary"
              type="button"
              onClick={handleImpersonateClient}
              disabled={impersonating}
              style={{ width: '100%' }}
            >
              {impersonating ? t('adminAccess.clientDetail.signingIn') : t('adminAccess.clientDetail.signInAsClient')}
            </button>
            <button
              className="portal-button secondary"
              type="button"
              onClick={handleResetLinkClient}
              disabled={resettingClient}
              style={{ width: '100%', marginTop: 8 }}
            >
              {resettingClient ? t('adminAccess.clientDetail.generating') : t('adminAccess.clientDetail.copyResetLink')}
            </button>
          </div>
        )}
      </div>

      {client && !loading && (
        <ClientPrivacyPanel
          clientId={userId!}
          client={client}
          canErase={user?.role === 'SUPER_ADMIN'}
          onErased={loadAll}
        />
      )}
    </div>
  )
}

export default ClientAccountDetail
