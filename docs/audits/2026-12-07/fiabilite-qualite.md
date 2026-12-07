# Audit fiabilité, qualité du code et exploitation — Venio

Date : 2026-12-07 · Branche auditée : `claude/fable-multi-domain-audit-f14177` (HEAD `9ad323ac`) · Mode : lecture seule.

**Limite de méthode.** Les dépendances ne sont pas installées dans ce worktree (`node_modules` absent à la racine, vide dans `backend/`). `npm run typecheck`, `npm run lint` et les suites de tests **n'ont donc pas été exécutés** : tous les constats viennent de la lecture du code et de comptages par `grep`/`wc`. Les nombres de tests sont des comptages statiques de `it(`/`test(`, pas des résultats d'exécution. Les constats marqués « à confirmer » reposent sur un raisonnement non vérifié par une exécution.

## 1. Résumé exécutif

Le socle est nettement au-dessus de la moyenne pour une application de cette taille : 442 fichiers de tests (environ 3 400 cas), TypeScript strict des deux côtés, aucun `@ts-ignore`, aucun TODO/FIXME, logs structurés pino avec masquage des secrets, traitement Stripe transactionnel et idempotent, déploiement avec vérification du SHA servi et retour automatique à l'image précédente, migrations en simulation par défaut.

Les faiblesses sont concentrées sur l'exploitation, pas sur le code métier :

1. **La sauvegarde automatique ne peut pas fonctionner en production** : elle appelle `mongodump`, absent de l'image Docker, écrit dans un dossier non monté, et son échec est journalisé comme un succès. Le message d'échec contient en outre l'URI MongoDB complète.
2. **Aucun arrêt propre du processus** : pas de gestion de `SIGTERM`, pas de filet `unhandledRejection`. Chaque déploiement coupe net les requêtes, les transactions et les tâches en cours.
3. **L'alerte repose sur la lecture des logs** : Sentry ne reçoit que les erreurs passées par `next(err)` ; les tâches planifiées et 42 gestionnaires de routes qui répondent 500 sans rien journaliser lui échappent.
4. **Le moteur d'automatisations raisonne en heure du serveur (UTC)** alors que le CRM raisonne en heure de Paris ; son verrou d'idempotence est posé en `SUCCESS` avant l'exécution.
5. **La CI bloque peu sur la qualité** : presque toutes les règles ESLint sont en avertissement (plafond 769), pas de seuil de couverture, e2e connecté et audit de dépendances non bloquants, 40 automatisations sur 54 sans aucun test.

## 2. Métriques

### Volume

| Zone | Fichiers | Lignes (ts/tsx/js/swift) |
| --- | ---: | ---: |
| `src/` (front) | 1 135 | 188 726 |
| `backend/src/` | 959 | 169 709 |
| `apps/apple/` | 177 | 17 230 |
| `e2e/` | 2 | 83 |
| CSS (`src/**/*.css`) | 120 | 63 821 |

### Tests (comptage statique)

| Zone | Fichiers | Cas |
| --- | ---: | ---: |
| Backend | 259 | 2 511 |
| Front (Vitest + RTL) | 183 | 891 |
| Apple (VenioKit + UITests) | 15 | 75 |
| e2e Playwright | 2 | site public + 1 parcours connecté (non bloquant) |
| Tests `skip`/`only`/`todo` | 0 | — |

Répartition backend par domaine (motif sur le nom de fichier, recouvrements possibles) :

| Domaine | Fichiers | Cas |
| --- | ---: | ---: |
| CRM | 46 | 628 |
| API agent | 30 | 332 |
| Dev workspace | 22 | 201 |
| Beta | 19 | 194 |
| RBAC / accès | 14 | 179 |
| Éducation / Qualiopi | 17 | 157 |
| Téléphonie | 19 | 135 |
| Facturation / devis | 12 | 123 |
| Automatisations | 6 | 113 |
| Auth / sessions / 2FA | 10 | 88 |
| Webhooks / externe | 9 | 70 |
| Mobile / push | 7 | 57 |
| Paiements Stripe | 2 | 44 |
| Comptabilité | 5 | 42 |
| Messagerie interne | 3 | 30 |
| Sauvegarde / migrations / santé | 5 | 19 |

Modules sans aucune référence dans les tests backend (recherche du nom de module dans l'ensemble des fichiers de test) :

- `backend/src/lib/backup.ts` et `automation/jobs/infraAutoBackup.ts` (0 occurrence de `createBackup`).
- `backend/src/lib/accounting/vatComputation.ts` (515 lignes, calcul de TVA) et `lib/accounting/autoLock.ts`.
- `backend/src/routes/external.ts` (732 lignes, ingestion HMAC des sources externes) : jamais monté dans un test.
- `backend/src/realtime/internalMessagingSocket.ts` (aucun test `socket.io`).
- `backend/src/automation/engine.ts` : `runAutomation` n'est appelé par aucun test (seuls `shouldRunNow` et `buildContext` le sont).
- **40 des 54 tâches de `backend/src/automation/jobs/`**, dont `billingPaymentFollowup`, `billingCriticalUnpaid`, `billingTreasurySummary`, `dataIntegrityCheck`, `infraMongoHealthCheck`, toutes les tâches `security*` et `nextcloud*` (hors `nextcloudRepair`).

Côté front : 104 fichiers de test pour 368 fichiers sous `src/pages` ; 5 fichiers de test pour les 56 fichiers de pages facturation/comptabilité.

### Dette

| Indicateur | Front | Backend |
| --- | ---: | ---: |
| Fichiers source > 800 lignes (hors tests, hors CSS) | 27 au total | (dont 2 > 1 500) |
| `any` explicites (hors tests) | 78 | 236 |
| `@ts-ignore` / `@ts-expect-error` / `@ts-nocheck` | 0 | 0 |
| `eslint-disable` | 40 au total | |
| TODO / FIXME / HACK | 0 | 0 |
| `catch` vides ou à commentaire seul | 97 | 21 |
| `catch {` répondant 5xx sans log | — | 42 gestionnaires |
| `console.*` (hors tests et scripts) | 39 | 2 |
| Variables d'environnement distinctes lues | — | 79 |
| Appels `recordAudit(` | — | 45 dans 20 fichiers |
| `Sentry.captureException` | 0 | 0 |

Plus gros fichiers source : `src/pages/admin/dev-workspace/index.tsx` (1 700), `backend/src/routes/admin/crm.ts` (1 536), `src/pages/admin/internal-project-list/MissionDetailDrawer.tsx` (1 481), `src/pages/admin/crm-board/rich/RichLeadTable.tsx` (1 409), `src/pages/admin/intern-detail/index.tsx` (1 394), `src/pages/admin/DecisionsList.tsx` (1 283), `src/services/education.ts` (1 221), `src/pages/commercial/CommercialCalls.tsx` (1 177), `src/services/dev.ts` (1 136), `backend/src/lib/crmScheduler.ts` (1 081), `backend/src/lib/dev/codeMetrics.ts` (1 054). CSS : `src/pages/admin/AdminPortal.css` fait 9 290 lignes.

## 3. Constats

Sévérités : **Critique** (perte de données ou fuite de secret probable), **Élevée**, **Moyenne**, **Faible**.

### 3.1 Exploitation : sauvegardes, démarrage, déploiement

| ID | Sév. | Constat | Emplacement | Recommandation |
| --- | --- | --- | --- | --- |
| EXP-01 | Critique | La sauvegarde lance `mongodump` par `execSync`, mais l'image finale `node:22-alpine` n'installe aucun outil MongoDB. La tâche quotidienne `infra.auto_backup` (01:00) et le bouton admin échouent donc à chaque appel dans le conteneur. | `backend/src/lib/backup.ts:40`, `Dockerfile:19-29`, `backend/src/automation/jobs/infraAutoBackup.ts:18` | Sortir la sauvegarde de l'application : cron sur l'hôte (ou conteneur dédié) avec `mongodump --archive --gzip`, chiffrement, copie hors VPS, et un test de restauration planifié. |
| EXP-02 | Critique | En cas d'échec, `execSync` lève « Command failed: mongodump --uri="…" », donc l'URI MongoDB complète (identifiants compris si elle en porte). Ce message est écrit dans les logs sous la clé `data` (non couverte par `redact`), renvoyé dans la réponse HTTP, puis copié dans une notification à chaque super admin. Combiné à EXP-01, cela se produit toutes les nuits. | `backend/src/lib/backup.ts:51-52`, `backend/src/routes/admin/backup.ts:33`, `backend/src/automation/jobs/infraAutoBackup.ts:55`, `backend/src/lib/logger.ts:10-21` | Ne jamais propager `err.message` d'un processus fils ; passer l'URI par variable d'environnement ou fichier de config, utiliser `execFile` sans shell, renvoyer un message fixe. Vérifier les notifications et logs existants, et changer le mot de passe Mongo s'il y figure. |
| EXP-03 | Élevée | Le dossier de sauvegarde par défaut est `/app/backups`, dans le conteneur ; seuls `/opt/docker/venio-files` et `venio-uploads` sont montés. Toute sauvegarde réussie serait détruite au déploiement suivant (`--force-recreate`). Le runbook le reconnaît mais aucune politique de remplacement n'est décrite pour la base entière (le seul runbook détaillé couvre l'espace pédagogique). | `backend/src/lib/backup.ts:6`, `docker-compose.prod.yml:11-13`, `docs/operations/RUNBOOK.md:80-84`, `docs/operations/EDUCATION_MONGODB_BACKUP_RESTORE.md:1-12` | Voir EXP-01 ; documenter RPO/RTO, emplacement, rétention et procédure de restauration complète (base + volume `venio-uploads` + `/opt/docker/venio-files`). |
| EXP-04 | Élevée | `createBackup()` renvoie `{ success: false }` sans lever : le moteur enregistre l'exécution en `SUCCESS`, `retryable`/`maxRetries` ne servent jamais, et `/api/admin/health` (qui ne liste que `FAILED`/`DEAD_LETTER`) ne montre rien. | `backend/src/automation/jobs/infraAutoBackup.ts:38-61`, `backend/src/automation/engine.ts:85-103`, `backend/src/routes/admin/health.ts:53` | Lever une erreur en cas d'échec ; ajouter au health admin « date de la dernière sauvegarde réussie ». |
| EXP-05 | Élevée | Aucun `process.on('SIGTERM')`, `server.close()` ni fermeture Mongo ; Node tourne en PID 1 sans init. `docker compose up --force-recreate` attend 10 s puis tue le processus : requêtes, transactions et tâches en cours sont interrompues à chaque déploiement. Aucun gestionnaire `unhandledRejection`/`uncaughtException` : une promesse rejetée non attendue arrête le processus sans trace Sentry explicite. | `backend/src/index.ts:611-637` (aucune occurrence de `process.on` dans `backend/src`), `Dockerfile:47`, `.github/workflows/deploy-ionos.yml:147` | Gérer `SIGTERM` : arrêter les planificateurs (les fonctions `stop*` existent déjà), `server.close()`, fermer socket.io et Mongo ; ajouter `init: true` au compose ; journaliser et remonter à Sentry les rejets non gérés avant de sortir. |
| EXP-06 | Moyenne | Validation de configuration au démarrage réduite à `MONGODB_URI`. Les 78 autres variables sont lues à l'usage : `CREDENTIALS_KEY`/`JWT_SECRET` lève à la première opération de chiffrement, `ENCRYPTION_KEY` à la première gestion d'accès outil, `new URL(SENTRY_DSN)` plante au chargement si la valeur est mal formée. Le déploiement ne contrôle que les deux clés VAPID. | `backend/src/index.ts:151-153,159`, `backend/src/lib/secretBox.ts:14-16`, `backend/src/lib/crypto.ts:18-23`, `.github/workflows/deploy-ionos.yml:118-119` | Un schéma zod (déjà en dépendance) validé au démarrage : requis en production, optionnels groupés par fonctionnalité, avec un récapitulatif « fonctionnalités actives » dans les logs. |
| EXP-07 | Moyenne | Le runbook décrit un déploiement qui n'existe plus : « arrête puis recrée », « attend 20 secondes », « ne restaure pas automatiquement », build « sans cache ». Le workflow réel vérifie le SHA public et revient à l'image précédente. En incident, la documentation induit en erreur. | `docs/operations/RUNBOOK.md:31-41` face à `.github/workflows/deploy-ionos.yml:86-169` | Réécrire la section à partir du workflow ; y ajouter la limite du rollback (EXP-08). |
| EXP-08 | Moyenne | Le rollback automatique ne restaure que l'image. Les migrations sont manuelles, sans registre de ce qui a été appliqué : rien ne dit, sur un environnement donné, quelles migrations ont tourné (la liste saute d'ailleurs de 014 à 017 dans le dossier, 015/016 n'existant que dans le README et `lib/migrations.ts`). | `backend/src/scripts/migrate.ts:5-24`, `backend/scripts/migrations/README.md:3-4,34-36` | Collection `migrations` (id, date, résultat) écrite par `--apply`, et une commande `--status` ; exposer l'état dans le health admin. |
| EXP-09 | Moyenne | L'image est construite sur le VPS de production pendant que l'ancien conteneur sert le trafic (`npm ci` ×3, `vite build`, `tsc`), sans nettoyage des anciennes images. Risque de saturation CPU/disque en production ; le conteneur tourne en root (pas de `USER`). | `.github/workflows/deploy-ionos.yml:143`, `Dockerfile:1-47` | Construire en CI, pousser vers un registre, ne faire que `pull` + swap sur le VPS ; `USER node` ; `docker image prune` borné. |
| EXP-10 | Moyenne | Scripts destructifs sans garde, compilés dans l'image de production (`tsconfig` inclut `src/**/*.ts`, donc `dist/scripts/*.js`) : `seedTickets` et `seedQuestionnaires` font `deleteMany({})` sur toute la collection, `seedDemoData` supprime utilisateurs, projets et leads par liste. Aucun contrôle `NODE_ENV` ni `--apply`, contrairement à `cleanupDemoData` et `cleanup-prod.ts`. | `backend/src/scripts/seedTickets.ts:26`, `backend/src/scripts/seedQuestionnaires.ts:254`, `backend/src/scripts/seedDemoData.ts:225-226,270`, `backend/tsconfig.json:17` | Garde commune (refus si `NODE_ENV=production` sans variable explicite, simulation par défaut) ; exclure `src/scripts/seed*`, `devPreview*`, `fixRaphaelEmail.ts`, `resetAdminPassword.ts` de la compilation de production. |
| EXP-11 | Faible | Scripts ponctuels restés dans le dépôt avec des adresses personnelles en dur. | `backend/src/scripts/fixRaphaelEmail.ts:7-8`, `backend/src/scripts/resetAdminPassword.ts:11` | Supprimer ou déplacer dans `backend/scripts/historical`. |

### 3.2 Robustesse : tâches planifiées, erreurs, appels externes

| ID | Sév. | Constat | Emplacement | Recommandation |
| --- | --- | --- | --- | --- |
| ROB-01 | Élevée | Le verrou d'idempotence est créé avec `status: 'SUCCESS'` **avant** l'exécution, pour 25 h. Si le processus est tué en cours de tâche (cas systématique à chaque déploiement, voir EXP-05), le verrou reste « réussi » et la tâche du jour n'est jamais rejouée, sans trace dans `AutomationLog`. | `backend/src/automation/idempotency.ts:20-28`, `backend/src/automation/engine.ts:55-59` | Créer le verrou en `RUNNING` avec une échéance courte, le passer en `SUCCESS` à la fin ; reprendre les `RUNNING` expirés. |
| ROB-02 | Élevée | Le moteur d'automatisations lit l'heure du serveur (`getHours()`, `getDay()`, `toDateString()`), donc UTC dans le conteneur (aucun `TZ` défini). Les 54 tâches « 08:00 », « monday:09:00 » partent à 09:00 ou 10:00 heure de Paris, et `dateKey`/`weekKey` changent de jour à 01:00 ou 02:00. Le CRM, lui, a été corrigé avec `Intl` (Europe/Paris) : deux conventions coexistent. | `backend/src/automation/scheduler.ts:31-32,67`, `backend/src/automation/engine.ts:149-154`, à comparer à `backend/src/automation/jobs/crmParisTime.ts:1-10` | Généraliser `parisParts()` au planificateur et à `buildContext()` ; ne pas dépendre de `TZ`. |
| ROB-03 | Élevée | Les gestionnaires socket.io déstructurent leur charge utile sans validation (`({ conversationId }) => …`). Une charge `null`/absente lève un `TypeError` dans le gestionnaire ; socket.io ne l'intercepte pas et, sans filet global (EXP-05), cela arrête le processus. Accessible à tout compte admin authentifié. **À confirmer par un test.** | `backend/src/realtime/internalMessagingSocket.ts:38-41,57,61,80,93,99` | Valider chaque charge (zod) dans un wrapper commun avec `try/catch` ; ajouter des tests socket (aucun aujourd'hui). |
| ROB-04 | Moyenne | 42 gestionnaires de routes répondent 500 dans un `catch {` nu : l'erreur n'est ni journalisée ni envoyée à Sentry (seul le statut apparaît dans pino-http). Concentration : `interns/core.ts` (13), `tickets.ts` (12), `interns/reports.ts` (5), `briefs.ts` (5), `interns/settings.ts` (4), `gestion.ts` (2), et le webhook Stripe. Le reste du backend utilise `next(err)` (880 occurrences). | `backend/src/routes/admin/tickets.ts:55,109,124`, `backend/src/routes/admin/interns/core.ts`, `backend/src/routes/stripe.ts:20-22` | Remplacer par `next(err)` ; règle ESLint interdisant `catch` sans paramètre dans `routes/`. Priorité au webhook Stripe : une panne d'encaissement n'y laisse aucune trace d'erreur. |
| ROB-05 | Moyenne | Verrouillage comptable automatique : le compteur est incrémenté avant l'audit, les erreurs unitaires et globales sont avalées sans log (`catch { /* noop */ }`). Une panne durable de ce mécanisme n'est visible que par `lastFailureAt` en mémoire. | `backend/src/lib/accounting/autoLock.ts:30,39-41,55-57` | Journaliser `logger.error` avec l'identifiant de l'écriture ; tester le module (0 test). |
| ROB-06 | Moyenne | Appels HTTP sortants sans délai d'expiration : Nextcloud (5 appels + 4 dans les tâches), transcription AssemblyAI (5), calendrier Apple (1). Un service distant qui ne répond pas bloque la tâche, et pour Nextcloud la requête utilisateur. À l'inverse Twilio, Anthropic et les webhooks sortants ont un délai. Stripe est configuré avec `maxNetworkRetries: 0`. | `backend/src/lib/nextcloud.ts:124,355,376,412,475`, `backend/src/lib/transcription/index.ts:10,21,36,133,136`, `backend/src/lib/appleCalendar/cache.ts:43`, `backend/src/automation/jobs/nextcloudArchiveCompleted.ts:95,109`, `backend/src/lib/stripe/client.ts:19` | Un utilitaire `fetchWithTimeout` (`AbortSignal.timeout`) imposé partout ; 1 à 2 réessais Stripe sur les lectures. |
| ROB-07 | Moyenne | Sauvegarde manuelle : `execSync` jusqu'à 120 s bloque la boucle d'événements, donc toute l'API et le healthcheck Docker (délai 5 s, 3 essais). | `backend/src/lib/backup.ts:40-43`, `Dockerfile:44` | Rendu sans objet par EXP-01 ; à défaut, `spawn` asynchrone. |
| ROB-08 | Moyenne | Cinq planificateurs en mémoire dans le processus web (`setInterval`) : moteur d'automatisations, CRM « legacy », abonnements, verrouillage comptable, qualité du dépôt. Le planificateur d'automatisations marque la tâche « tentée aujourd'hui » avant de l'exécuter : après un échec non rejouable, pas de nouvel essai avant le lendemain ou un redémarrage. Les limites de débit sont aussi en mémoire. L'ensemble interdit de fait une seconde instance. | `backend/src/index.ts:619-629`, `backend/src/automation/scheduler.ts:68-69,107`, `backend/src/lib/crmScheduler.ts:1057`, `backend/src/index.ts:211-221` | Acter « instance unique » dans la doc, ou isoler les tâches dans un processus worker ; à terme fusionner le planificateur CRM dans le moteur. |
| ROB-09 | Faible | Front : 97 `catch` muets. Dans `useMissions.ts`, 13 mutations (statut, étapes, fichiers) échouent sans message ni retour d'état : l'utilisateur croit son action enregistrée. Même schéma dans `GestionBriefs.tsx` (5), `CorrectionMode.tsx` (5), `useInternManagement.ts` (4), `useReportManagement.ts` (4). | `src/pages/admin/internal-project-list/useMissions.ts:61,83,137,153,179,194,209,220`, `src/components/admin/GestionBriefs.tsx`, `src/pages/admin/education/CorrectionMode.tsx` | Toast d'erreur systématique sur les mutations ; règle ESLint `no-empty` sans `allowEmptyCatch`. |
| ROB-10 | Faible | Client HTTP front sans délai par défaut (`signal` facultatif) : une requête pendante laisse l'interface en chargement indéfini. | `src/lib/api.ts:102,113-119` | Délai par défaut (30 s, plus long pour envois de fichiers). |
| ROB-11 | Faible | Transport SMTP recréé à chaque appel, sans pool ni délais explicites. | `backend/src/lib/email/transport.ts:8-23` | Transport partagé avec `pool: true` et délais de connexion/socket. |

Points solides à préserver : traitement Stripe (`backend/src/lib/stripe/events.ts:213-262`) avec déduplication par `eventId`, transaction, contrôle de cohérence des montants et file `NEEDS_REVIEW` ; `runInTransaction` qui refuse d'écrire à moitié sans replica set (`backend/src/lib/transaction.ts:15-22`), utilisé dans 28 fichiers ; idempotence des mutations agent et mobile (`backend/src/middleware/idempotentRequest.ts`).

### 3.3 Observabilité

| ID | Sév. | Constat | Emplacement | Recommandation |
| --- | --- | --- | --- | --- |
| OBS-01 | Élevée | Aucune alerte active. Sentry est facultatif (désactivé sans `SENTRY_DSN`, sans contrôle au déploiement) et ne reçoit que les erreurs Express : zéro `captureException` dans le dépôt, donc aucun échec de tâche planifiée, de webhook ou de sauvegarde. Aucune surveillance externe de `/api/health` n'est décrite. | `backend/src/lib/sentry.ts:14-20`, `backend/src/index.ts:568`, `backend/src/automation/scheduler.ts:93-95`, `docs/operations/RUNBOOK.md:52-71` | Rendre `SENTRY_DSN` obligatoire en production ; `captureException` dans les `catch` des planificateurs et sur `DEAD_LETTER` ; sonde externe sur `/api/health` avec alerte. |
| OBS-02 | Moyenne | `/api/health` ne teste que Mongo. Un planificateur arrêté ou une sauvegarde en échec laissent le service « ok ». L'état des planificateurs n'existe que dans `/api/admin/health`, à consulter à la main, et il est perdu à chaque redémarrage (variables en mémoire). | `backend/src/index.ts:283-310`, `backend/src/routes/admin/health.ts:31-60`, `backend/src/automation/scheduler.ts:12-13` | Persister le dernier passage de chaque planificateur ; alerte si aucun passage depuis N minutes. |
| OBS-03 | Moyenne | `SENTRY_RELEASE` n'est pas relié à `VENIO_BUILD_SHA` : les erreurs ne sont pas rattachées à un déploiement. | `backend/src/lib/sentry.ts:24`, `Dockerfile:34-35` | `release: process.env.SENTRY_RELEASE ?? process.env.VENIO_BUILD_SHA`. |
| OBS-04 | Faible | Logs hétérogènes : l'erreur est passée tantôt sous `err` (sérialisée par pino), tantôt sous `data` (objet `Error` rendu `{}`), tantôt interpolée dans le message. | `backend/src/automation/scheduler.ts:94,110`, `backend/src/lib/crmScheduler.ts:996`, `backend/src/automation/engine.ts:138` | Convention unique `logger.error({ err, … }, 'message fixe')`. |
| OBS-05 | Faible | Journal d'audit présent mais partiel : 45 appels `recordAudit` dans 20 fichiers pour 207 fichiers de routes ; l'export FEC porte encore un commentaire « audit applicatif désactivé ». | `backend/src/routes/admin/accounting/fec.ts:55-63`, `backend/src/lib/audit/auditHelpers.ts` | Lister les actions sensibles attendues (exports, rôles, suppressions, jetons) et vérifier leur couverture par un test de contrat. |

Points solides : pino JSON en production avec masquage des en-têtes d'authentification et des jetons d'URL (`backend/src/lib/logger.ts:10-21`, `backend/src/index.ts:255-263`), identifiant de requête sur l'API agent, health admin sans secrets.

### 3.4 Tests et CI

| ID | Sév. | Constat | Emplacement | Recommandation |
| --- | --- | --- | --- | --- |
| TST-01 | Élevée | 40 tâches d'automatisation sur 54 sans aucun test, et `runAutomation` (verrou, réessais, `DEAD_LETTER`) jamais exercé. Les relances d'impayés et la sauvegarde en font partie. | `backend/src/automation/jobs/`, `backend/src/automation/engine.ts:21` | Tester d'abord le moteur (verrou, reprise après arrêt, réessais), puis les tâches facturation et sécurité. |
| TST-02 | Élevée | Modules financiers ou d'entrée sans test : calcul de TVA (515 lignes), verrouillage comptable, ingestion externe HMAC (732 lignes), sauvegarde. | `backend/src/lib/accounting/vatComputation.ts`, `backend/src/lib/accounting/autoLock.ts`, `backend/src/routes/external.ts`, `backend/src/lib/backup.ts` | Tests unitaires de la TVA sur cas réels ; test d'intégration de `/api/external` (signature, rejeu, limite de débit). |
| TST-03 | Moyenne | Le lint ne bloque presque rien : quasi toutes les règles sont en `warn`, y compris `react-hooks/rules-of-hooks`, avec un plafond de 769 avertissements. La configuration ESLint propre au backend (`no-console`) n'est jamais lancée en CI, seule la configuration racine l'est. | `.github/workflows/ci.yml:40-41`, `eslint.config.js:58-60,82`, `backend/eslint.config.js:18` | Passer `rules-of-hooks` et `no-empty` en erreur ; baisser le plafond à chaque nettoyage ; supprimer la configuration backend redondante ou l'exécuter. |
| TST-04 | Moyenne | Aucune mesure de couverture (ni configuration ni seuil), donc aucune détection des zones listées en TST-01/02. | `backend/vitest.config.ts:1-18`, `vite.config.ts` | Activer la couverture v8 avec seuils par dossier sur `lib/accounting`, `lib/projectFinance`, `lib/stripe`, `automation`. |
| TST-05 | Moyenne | Un seul parcours e2e connecté (connexion + table des leads), non bloquant et « jamais encore exécuté en CI ». Aucun e2e sur devis, facture, paiement, espace client. L'audit de dépendances est lui aussi non bloquant. | `.github/workflows/ci.yml:110-112,124-126`, `e2e/connected-crm.spec.ts:3-15` | Stabiliser puis rendre bloquant ; ajouter un parcours devis → signature → facture → paiement en mode test. |
| TST-06 | Moyenne | App Apple : la CI ne lance que `swift test` sur le paquet VenioKit. L'application n'est pas compilée et les 3 UITests ne tournent pas. | `.github/workflows/apple.yml:11-17`, `apps/apple/UITests/` | Ajouter un `xcodebuild build` (simulateur) au minimum. |
| TST-07 | Faible | Tests backend sérialisés (`fileParallelism: false`) dans un job limité à 15 minutes pour 259 fichiers ; la marge se réduit à chaque ajout. La doc recommande Debian + `libcurl4`, la CI utilise `ubuntu-latest` sans étape dédiée. | `backend/vitest.config.ts:13`, `.github/workflows/ci.yml:49`, `docs/TESTS.md:11-15` | Mesurer la durée réelle ; découper en lots (`--shard`) avant d'atteindre la limite. |

Points solides : matrice RBAC partagée front/back et vérifiée des deux côtés (`rbac-matrix.json`, `backend/src/__tests__/rbac-matrix.test.ts`, `src/lib/__tests__/permissions-sync.test.ts`), synchronisation OpenAPI de l'API agent testée, intégrité des index Mongoose testée, typecheck front + back et format bloquants, déploiement conditionné à une CI verte sur le SHA de tête.

### 3.5 Dette et architecture

| ID | Sév. | Constat | Emplacement | Recommandation |
| --- | --- | --- | --- | --- |
| DET-01 | Moyenne | 27 fichiers source dépassent 800 lignes ; composants React de 1 200 à 1 700 lignes et routeur CRM de 1 536 lignes mêlant validation, accès aux données et règles métier. | `src/pages/admin/dev-workspace/index.tsx`, `backend/src/routes/admin/crm.ts`, `src/pages/admin/internal-project-list/MissionDetailDrawer.tsx`, `src/pages/admin/crm-board/rich/RichLeadTable.tsx` | Découper par sous-domaine au fil des évolutions (le modèle `routes/admin/projects/` existe déjà). |
| DET-02 | Moyenne | 63 821 lignes de CSS dans 120 fichiers, dont un fichier de 9 290 lignes. Risque élevé de règles mortes et de régressions visuelles. | `src/pages/admin/AdminPortal.css`, `src/pages/admin/dev-workspace/DevWorkspace.css` | Mesurer le CSS inutilisé ; découper `AdminPortal.css` par écran. |
| DET-03 | Moyenne | Types dupliqués à la main entre front (`src/services/*.ts`, `src/types/*.types.ts`, 38 fichiers de services) et backend (128 modèles), sans génération ni contrat, sauf pour le RBAC et l'OpenAPI agent. | `src/services/education.ts`, `src/services/dev.ts`, `backend/src/models/` | Générer les types front depuis les schémas zod ou l'OpenAPI, en commençant par facturation et CRM. |
| DET-04 | Faible | 236 `any` explicites côté backend hors tests (78 côté front) ; `noUnusedLocals` et `noUnusedParameters` désactivés des deux côtés ; `knip` installé mais sans script ni étape CI. | `backend/tsconfig.json:9-10`, `tsconfig.json:17-18`, `package.json:74` | Brancher `knip` en CI (non bloquant d'abord) ; passer `no-explicit-any` en erreur sur les nouveaux fichiers. |
| DET-05 | Faible | Dépendances vraisemblablement mortes : `jsonwebtoken` et `@types/jsonwebtoken` (sessions opaques, aucun import), `nodemon` (le script `dev` utilise `tsx --watch`), `gantt-task-react` (aucun import dans `src`). `.env.example` documente encore `JWT_SECRET` comme secret principal et `JWT_EXPIRES_IN`. | `backend/package.json:50,71,80`, `package.json:47`, `backend/.env.example:3,7` | Retirer après vérification par `knip` ; mettre à jour l'exemple d'environnement. |
| DET-06 | Faible | Outillage désaligné entre racine et backend : ESLint 9.39 contre ^10.4, `typescript-eslint` 8.67 contre ^8.22, Sentry 10.70 contre 10.69 ; versions tantôt épinglées, tantôt en plage. | `package.json:44,65,78`, `backend/package.json:44,85-88` | Une seule politique de versions (épinglage + mise à jour automatisée). |
| DET-07 | Faible | Deux moteurs d'automatisation coexistent : le planificateur CRM dit « legacy » (1 081 lignes) et le moteur générique, avec deux mécanismes de verrou et deux conventions horaires (voir ROB-02). | `backend/src/index.ts:620-625`, `backend/src/lib/crmScheduler.ts`, `backend/src/automation/` | Plan de convergence vers un seul moteur. |

## 4. Top 5 des actions

1. **Remettre la sauvegarde sur pied et couper la fuite d'URI** (EXP-01 à EXP-04) : sauvegarde externe au conteneur, chiffrée, copiée hors VPS, restauration testée ; message d'erreur neutre ; vérifier les notifications et logs déjà émis.
2. **Arrêt propre et filets globaux** (EXP-05, ROB-01, ROB-03) : `SIGTERM`, `unhandledRejection`, verrou d'automatisation en `RUNNING` puis `SUCCESS`, validation des charges socket.
3. **Alerte réelle** (OBS-01 à OBS-03, ROB-04) : Sentry obligatoire en production et alimenté par les tâches planifiées, sonde externe sur `/api/health`, remplacement des 42 `catch {` → 500 muets par `next(err)`.
4. **Heure de Paris dans le moteur d'automatisations et tests du moteur** (ROB-02, TST-01, TST-02) : généraliser `parisParts()`, tester `runAutomation`, la TVA, l'ingestion externe et les tâches de facturation.
5. **Durcir la CI et l'exploitation des scripts** (TST-03 à TST-05, EXP-06, EXP-08, EXP-10) : règles critiques en erreur, couverture avec seuils sur la finance, e2e connecté bloquant, validation des variables d'environnement au démarrage, registre des migrations, gardes sur les scripts destructifs.
