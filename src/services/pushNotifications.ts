import { apiFetch } from '../lib/api'
import { translate } from '../i18n'

/**
 * Convertit la clé VAPID base64url en Uint8Array (format attendu par PushManager).
 */
function urlBase64ToUint8Array(base64String: string): Uint8Array {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4)
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/')
  const raw = window.atob(base64)
  const output = new Uint8Array(raw.length)
  for (let i = 0; i < raw.length; i += 1) {
    output[i] = raw.charCodeAt(i)
  }
  return output
}

export function subscriptionUsesKey(subscription: PushSubscription, publicKey: string): boolean {
  const currentKey = subscription.options.applicationServerKey
  if (!currentKey) return false

  const current = new Uint8Array(currentKey)
  const expected = urlBase64ToUint8Array(publicKey)
  if (current.length !== expected.length) return false
  return current.every((value, index) => value === expected[index])
}

export function isPushSupported(): boolean {
  return (
    typeof window !== 'undefined' && 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window
  )
}

export function getCurrentPermission(): NotificationPermission | 'unsupported' {
  if (!isPushSupported()) return 'unsupported'
  return Notification.permission
}

export async function getRegistration(): Promise<ServiceWorkerRegistration | null> {
  if (!isPushSupported()) return null
  try {
    const registration = await navigator.serviceWorker.ready
    return registration
  } catch {
    return null
  }
}

export async function getExistingSubscription(): Promise<PushSubscription | null> {
  const registration = await getRegistration()
  if (!registration) return null
  return registration.pushManager.getSubscription()
}

async function fetchVapidPublicKey(): Promise<string | null> {
  try {
    const res = await apiFetch<{ publicKey: string }>('/api/push/vapid-public-key')
    return res.publicKey || null
  } catch {
    return null
  }
}

/**
 * Demande la permission et abonne le device au push.
 * Retourne { ok, reason } pour permettre une UX adaptée.
 */
export async function subscribePush(): Promise<{ ok: boolean; reason?: string }> {
  if (!isPushSupported()) {
    return { ok: false, reason: translate('shared.push.unsupported') }
  }

  if (Notification.permission === 'denied') {
    return { ok: false, reason: translate('shared.push.denied') }
  }

  const permission = Notification.permission === 'granted' ? 'granted' : await Notification.requestPermission()

  if (permission !== 'granted') {
    return { ok: false, reason: translate('shared.push.notGranted') }
  }

  const registration = await getRegistration()
  if (!registration) {
    return { ok: false, reason: translate('shared.push.noServiceWorker') }
  }

  const publicKey = await fetchVapidPublicKey()
  if (!publicKey) {
    return { ok: false, reason: translate('shared.push.notConfigured') }
  }

  // Une rotation VAPID invalide les anciens abonnements côté push provider.
  // Le navigateur conserve pourtant encore l'ancien objet local : on le
  // remplace automatiquement avec la clé serveur courante.
  let subscription = await registration.pushManager.getSubscription()
  if (subscription && !subscriptionUsesKey(subscription, publicKey)) {
    await subscription.unsubscribe().catch(() => false)
    subscription = null
  }

  if (!subscription) {
    const applicationServerKey = urlBase64ToUint8Array(publicKey).buffer as ArrayBuffer
    subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey,
    })
  }

  const json = subscription.toJSON() as { endpoint: string; keys?: { p256dh: string; auth: string } }
  if (!json.endpoint || !json.keys?.p256dh || !json.keys?.auth) {
    return { ok: false, reason: translate('shared.push.malformed') }
  }

  await apiFetch('/api/push/subscriptions', {
    method: 'POST',
    body: JSON.stringify({
      endpoint: json.endpoint,
      keys: { p256dh: json.keys.p256dh, auth: json.keys.auth },
      userAgent: navigator.userAgent,
    }),
  })

  return { ok: true }
}

export async function unsubscribePush(): Promise<void> {
  const subscription = await getExistingSubscription()
  if (!subscription) return

  const endpoint = subscription.endpoint
  try {
    await subscription.unsubscribe()
  } catch {
    /* noop */
  }
  await apiFetch('/api/push/subscriptions', {
    method: 'DELETE',
    body: JSON.stringify({ endpoint }),
  }).catch(() => {})
}

/**
 * Désabonne ce navigateur du push à la déconnexion et renvoie l'endpoint, que
 * le serveur supprime avec la session (un poste partagé ne doit plus recevoir
 * les notifications du compte). N'attend pas `serviceWorker.ready`, qui ne se
 * résout jamais sans service worker enregistré : la déconnexion ne doit pas
 * pouvoir rester bloquée ici.
 */
export async function detachPushSubscription(): Promise<string | null> {
  if (!isPushSupported()) return null
  try {
    const registration = await navigator.serviceWorker.getRegistration()
    const subscription = await registration?.pushManager.getSubscription()
    if (!subscription) return null
    const endpoint = subscription.endpoint
    await subscription.unsubscribe().catch(() => false)
    return endpoint
  } catch {
    return null
  }
}

export interface PushStatus {
  supported: boolean
  permission: NotificationPermission | 'unsupported'
  subscribed: boolean
}

export async function getPushStatus(): Promise<PushStatus> {
  if (!isPushSupported()) {
    return { supported: false, permission: 'unsupported', subscribed: false }
  }
  let subscription = await getExistingSubscription()

  // La permission est déjà acquise : une rotation de clé peut être réparée
  // silencieusement au prochain chargement de la PWA, sans nouvelle invite.
  if (subscription && Notification.permission === 'granted') {
    const publicKey = await fetchVapidPublicKey()
    if (publicKey && !subscriptionUsesKey(subscription, publicKey)) {
      const result = await subscribePush()
      subscription = result.ok ? await getExistingSubscription() : null
    }
  }

  return {
    supported: true,
    permission: Notification.permission,
    subscribed: !!subscription,
  }
}
