/** Coupe les notifications automatiques sans modifier les préférences individuelles. */
export function automaticEmailsEnabled(): boolean {
  return process.env.VENIO_AUTOMATIC_EMAILS_ENABLED === 'true'
}
