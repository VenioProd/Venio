/**
 * Garde-fou des scripts de démonstration destructifs (seed*) : ils vident ou
 * remplacent des collections entières (`deleteMany({})`). Lancés par erreur
 * contre la base de production, ils effacent des données réelles (audit EXP-10).
 *
 * En production (NODE_ENV=production), le script refuse de s'exécuter, sauf
 * drapeau explicite `--allow-production` sur la ligne de commande.
 * Ces scripts sont par ailleurs exclus de l'image Docker (voir Dockerfile).
 */
export const ALLOW_PRODUCTION_FLAG = '--allow-production'

export function destructiveScriptBlocked(
  env: NodeJS.ProcessEnv = process.env,
  argv: readonly string[] = process.argv,
): boolean {
  return env.NODE_ENV === 'production' && !argv.includes(ALLOW_PRODUCTION_FLAG)
}

/** À appeler avant toute connexion à la base. Arrête le processus si l'exécution est refusée. */
export function refuseInProduction(script: string): void {
  if (!destructiveScriptBlocked()) return
  console.error(
    `[${script}] Refusé : NODE_ENV=production. Ce script supprime ou remplace des données. ` +
      `Relancer avec ${ALLOW_PRODUCTION_FLAG} seulement si c'est bien voulu, après sauvegarde.`,
  )
  process.exit(1)
}
