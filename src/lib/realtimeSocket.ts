import { io, type Socket } from 'socket.io-client'

/**
 * Une seule connexion Socket.IO par onglet (audit perf F6/B9).
 *
 * La messagerie et les notifications ouvraient chacune leur socket sur la même
 * URL et le même namespace — deux poignées de main et deux authentifications
 * par page admin —, et la messagerie la recréait à chaque changement de
 * conversation. Les consommateurs prennent désormais une référence sur la
 * connexion partagée et y abonnent leurs propres écouteurs (à retirer avec
 * `socket.off` au démontage). La connexion se ferme quand le dernier
 * consommateur la rend ; la fermeture est différée d'un tour pour qu'un
 * démontage/remontage immédiat (StrictMode, navigation) la réutilise.
 */

let shared: Socket | null = null
let refs = 0
let closeTimer: ReturnType<typeof setTimeout> | null = null

export function acquireRealtimeSocket(): Socket {
  if (closeTimer) {
    clearTimeout(closeTimer)
    closeTimer = null
  }
  if (!shared) {
    shared = io('/', {
      path: '/socket.io',
      transports: ['websocket', 'polling'],
      withCredentials: true,
    })
    // Le serveur coupe les sockets d'une session révoquée (audit S-16). Une
    // session renouvelée (ex. après activation de la 2FA) doit retrouver le temps
    // réel : on retente une poignée de main, que le serveur refusera si le
    // cookie n'est plus valide.
    shared.on('disconnect', (reason) => {
      if (reason === 'io server disconnect') shared?.connect()
    })
  }
  refs += 1
  return shared
}

export function releaseRealtimeSocket(): void {
  refs = Math.max(0, refs - 1)
  if (refs > 0 || closeTimer) return
  closeTimer = setTimeout(() => {
    closeTimer = null
    if (refs === 0 && shared) {
      shared.disconnect()
      shared = null
    }
  }, 0)
}
