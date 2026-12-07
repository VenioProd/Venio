# Audit du centre de contrôle (back-office admin) — 2026-12-07

Périmètre : `src/pages/admin/`, `src/components/Admin*`, `src/lib/admin*`, `src/App.tsx` (routes admin), `backend/src/routes/admin/`, `backend/src/routes/agent/`, `backend/src/automation/`, `rbac-matrix.json`.
Méthode : lecture statique du code, sans exécution de l'application ni des tests. Les constats citent `fichier:ligne` ; tout ce qui relève du comportement à l'exécution (temps de réponse, rendu) n'a pas été mesuré.

---

## 1. Résumé exécutif

Le back-office est large et globalement mûr : 13 entrées de barre latérale réparties en 4 zones, 9 hubs à onglets, une palette `⌘K`, une file d'actions unifiée sur l'accueil, des actions groupées sur 7 modules, un RBAC piloté par une matrice unique testée. Les modules CRM, Dev workspace, Comptabilité, Pédagogie et Webhooks sont de niveau production.

Les faiblesses se concentrent sur le **pilotage** et l'**observabilité**, c'est-à-dire précisément ce qui fait d'un back-office un centre de contrôle :

1. **Les chiffres de pilotage ne sont pas fiables.** Trois tableaux de bord calculent le « CA » à partir de trois sources différentes ; celui des non-super-admins somme tout l'historique facturé sous un commentaire « this month » ; l'objectif de CA est une constante codée en dur (60 000 €) ; deux contrôles « Pulse » sur sept sont câblés sur des valeurs fixes (sauvegarde toujours rouge, Qualiopi toujours vert).
2. **54 automatisations tournent sans écran.** L'API d'administration existe (`/api/admin/automations`, `/api/admin/backups`) mais aucun écran web ne la consomme : impossible de voir ce qui tourne, ce qui a échoué, de désactiver ou de relancer un job sans passer par l'API agent.
3. **Le journal d'audit est sous-exploité.** Plus de 60 types d'actions sont journalisés, l'écran n'en filtre que 3, sans plage de dates ni export.
4. **Le modèle « stagiaire » est double et contradictoire.** Le rôle RBAC `STAGIAIRE` (droits restreints) coexiste avec un stagiaire « compte `ADMIN` + tag » créé par l'assistant d'ajout de membre : un stagiaire créé par le parcours principal reçoit les droits d'un admin complet (comptabilité, export FEC, facturation).
5. **Quelques contrôles back sont plus lâches que les gardes front** : données CRM renvoyées par le dashboard sans `view_crm`, fiches stagiaires et liste des e-mails clients lisibles par tout rôle admin, pilotage Arrow modifiable par un `VIEWER`.

Aucun module n'est un pur placeholder. Les éléments morts sont de petite taille (branche KPI inatteignable, clé `arrow`, dossier `mon-espace` vide, compteur `INTERN` toujours à 0).

---

## 2. Inventaire des modules

Maturité : **A** = complet, testé, cohérent front/back · **B** = fonctionnel, lacunes ciblées · **C** = partiel ou incohérent · **D** = API sans écran / écran minimal.

| Module | Route (canonique) | Maturité | Remarques |
| --- | --- | --- | --- |
| Accueil « Mon espace » | `/admin/mon-espace` | A- | File d'actions unifiée (`backend/src/routes/admin/home.ts:29`), agenda, Pulse. Charge tout `/api/admin/dashboard` pour 2 chiffres (`src/pages/admin/accueil/hooks.ts:82`). |
| Vue business (super-admin) | `/admin/analytics/business` | B- | Riche (alertes, Pulse, tendance CA, charge). Objectif codé en dur, 2 contrôles factices, pas d'impayés ni de trésorerie. |
| Vue business (autres rôles) | `/admin/analytics/business` | C | « CA facturé » = cumul historique ; fuite CRM ; KPI CA inatteignable. |
| Analytics projets / site public | `/admin/analytics/projets` | B | 1 747 lignes, 3 tests. |
| Mes rapports | `/admin/analytics/rapports` | B | Rapports stagiaires, pas de tests. |
| Décisions | `/admin/decisions` | B+ | Actions groupées, raccourcis. Hors hub, 1 283 lignes dans un seul fichier, aucun test front. |
| Inbox — conversations | `/admin/inbox/conversations` | B+ | Messagerie interne temps réel. |
| Inbox — centre d'activité | `/admin/inbox/activite` | B | Seul endroit « transverse » où apparaissent les factures échues (`backend/src/routes/admin/activityCenter.ts:194-200`). |
| Inbox — notifications | `/admin/inbox/notifications` | B+ | Actions groupées, purge. |
| Inbox — envoi groupé | `/admin/inbox/envoi-groupe` | B- | Contrôle RGPD présent ; liste des destinataires lisible par tout rôle admin. |
| CRM (4 moments, 12 onglets) | `/admin/crm/...` | A | ~17 000 lignes front, 32 fichiers de tests, vues sauvegardées, actions groupées, règles avec simulation, téléphonie. |
| Comptes clients | `/admin/crm/suivre/comptes` | B+ | Détail client à onglets ; pas de tests sur `client-detail`. |
| Partenaires (commerciaux externes) | `/admin/crm/suivre/partenaires` | B | |
| Projets clients (portefeuille + tâches) | `/admin/projets/clients` | A- | Vues sauvegardées, actions groupées (`backend/src/routes/admin/projects/portfolio.ts:38,57`). Bascule portefeuille/tâches non reflétée dans l'URL (`src/pages/admin/hubs/ProjetsHub.tsx:16`). |
| Projets internes / missions | `/admin/projets/internes` | B | Héberge le « pilotage Arrow » sans garde de permission côté API. |
| Fiches projets | `/admin/projets/fiches` | B+ | Gardes par rôle en dur, hors matrice de permissions. |
| Plateformes (filiales) | `/admin/projets/plateformes` | B | Super-admin seul. Rangé sous « Projets » alors que c'est de la structure de groupe. |
| Modèles de projet | `/admin/projets/modeles` | B- | 168 lignes, pas de tests. |
| Demandes clients | `/admin/demandes/clients` | B+ | Workflow qualifié/planifié, audit ; pas de tests front. |
| Tickets équipe | `/admin/demandes/equipe` | B+ | Actions groupées, SLA par automatisation. |
| Calendrier | `/admin/calendrier` | B | Hors hub ; garde front `view_projects`, API `requireAdmin` seul (périmètre borné par projets lisibles). |
| Dev workspace | `/admin/dev/workspace` | A | Palette propre, file de revue, cockpit projet, API agent complète. |
| Boîte à idées | `/admin/dev/idees` | B+ | |
| Recette (beta) | `/admin/dev/recette` | B+ | Campagnes, scénarios, testeurs, promotion en issue. |
| Ressources | `/admin/ressources` | B | Hors hub, pas de tests. |
| Comptabilité (16 écrans) | `/admin/comptabilite/...` | A- | Journal d'audit propre, verrouillage, FEC, TVA, Stripe. Navigation interne séparée des hubs. 13 353 lignes pour 2 fichiers de tests front. |
| Finance projets / bénéficiaires | `/admin/comptabilite/projets` | B+ | Seul tableau de bord qui liste les factures en retard. |
| Équipe — membres | `/admin/equipe/membres` | C+ | Assistant d'ajout unifié, mais modèle stagiaire double et API de lecture ouverte à tout rôle admin. |
| Équipe — comptes admin | `/admin/equipe/comptes` | B | Deuxième parcours de création (`AdminNew`) en doublon de l'assistant. |
| Équipe — accès outils | `/admin/equipe/acces-outils` | B+ | Révélation de secrets auditée. |
| Qualiopi | `/admin/formation/qualiopi` | B | Garde de navigation par rôle alors que la permission existe. |
| Pédagogie | `/admin/formation/pedagogie` | A- | 14 219 lignes, mode live, correction. |
| Santé système | `/admin/systeme/sante` | C+ | Mongo, SMTP, push, 3 ordonnanceurs, dossiers. Ni Stripe, ni téléphonie, ni Nextcloud, ni webhooks, ni sauvegardes. Pas de rafraîchissement. |
| Journal d'audit | `/admin/systeme/audit` | C | 3 filtres d'action pour 60+ types, pas de date, pas d'export. |
| Intégrations — tokens agent | `/admin/systeme/integrations` | B+ | Scopes, expiration, révocation, journal d'authentification. Aucun test front. |
| Intégrations — webhooks sortants | `/admin/systeme/integrations` | B+ | Journal de livraisons, rejeu, rotation de secret. |
| Automatisations (54 jobs) | aucune | D | API complète, aucun écran. |
| Sauvegardes | aucune | D | API liste + déclenchement, aucun écran ; contrôle Pulse factice. |
| Objectifs commerciaux | aucune (web) | D | API `sales-targets` consommée par l'app native seulement ; le dashboard utilise une constante. |
| Guide, profil, sécurité, mon relevé | `/admin/guide`, `/admin/profil`, `/admin/securite`, `/admin/mon-releve` | B | Accessibles par le pied de barre latérale. |

Modules les plus faibles : **Automatisations/Sauvegardes (D)**, **Journal d'audit (C)**, **Vue business non-super-admin (C)**, **Équipe — membres (C+)**, **Santé système (C+)**.

---

## 3. Constats

Impact : Critique / Élevé / Moyen / Faible. Effort : S (< 1 j), M (1-3 j), L (> 3 j).

### 3.1 Tableau de bord et chiffres de pilotage

| ID | Impact | Effort | Emplacement | Constat | Recommandation |
| --- | --- | --- | --- | --- | --- |
| DASH-01 | Élevé | S | `backend/src/routes/admin/dashboard.ts:63-74` | Le commentaire annonce « Revenue this month », `startOfMonth` est calculé (l. 64) mais jamais utilisé : l'agrégat somme `billing.amountInvoiced` de tous les projets, toutes périodes confondues. Ce total alimente « CA facturé » sur la vue business et sur l'accueil (`src/pages/admin/accueil/Pulse.tsx:56-63`). | Borner à la période, ou renommer « Facturé cumulé ». Mieux : réutiliser l'agrégat `BillingDocument` de la vue super-admin. |
| DASH-02 | Élevé | M | `dashboard.ts:65-74` vs `dashboard.ts:281-290` vs `src/pages/admin/accounting/AccountingDashboard.tsx:282` | Trois définitions du CA : `Project.billing.amountInvoiced` (vue standard), `BillingDocument.total` des factures émises (vue super-admin), écritures comptables (dashboard compta). Deux utilisateurs voient deux « CA » différents sur la même URL. | Une seule fonction `lib/dashboard/revenue.ts` (source : factures émises, période explicite), appelée par les trois écrans. |
| DASH-03 | Élevé | S | `dashboard.ts:162`, `backend/src/routes/admin/salesTargets.ts:9-52` | L'objectif de CA est une constante `CA_OBJECTIVE_MONTHLY = 60000`. Un modèle `SalesTarget` et son API existent mais ne sont lus ni par le dashboard ni par aucun écran web. Le contrôle Pulse « CA sur trajectoire » (`backend/src/lib/dashboard/pulseRules.ts:27-33`) compare donc à un chiffre figé. | Lire l'objectif en base (réglage agence ou `SalesTarget`), et offrir un écran de saisie. |
| DASH-04 | Élevé | S | `dashboard.ts:444-445`, `pulseRules.ts:86-103` | `lastBackupAt: null` et `qualiopiExpiringWithin30Days: 0` sont câblés en dur (TODO). Conséquence : « Backup OK » est **toujours rouge** (« aucun backup récent ») et « Qualiopi conforme » **toujours vert**. Un voyant constamment rouge apprend à ignorer les voyants. | Brancher `listBackups()` (`backend/src/lib/backup.ts:86`) et les indicateurs Qualiopi en retard ; à défaut retirer les deux règles. |
| DASH-05 | Élevé | S | `dashboard.ts:77-95`, `dashboard.ts:133-139` | La vue standard renvoie `hotLeads` (société, contact, budget) et `pipelineValue` à tout rôle admin, sans vérifier `view_crm`. Le commentaire l. 134-135 affirme que le pipeline « relève de view_crm », mais seul `view_billing` est testé (l. 125). RH et COMPTABLE, qui n'ont pas `view_crm` (`rbac-matrix.json`, `rolePermissions`), reçoivent ces données ; l'écran affiche le KPI pipeline sans condition (`src/pages/admin/AdminDashboard.tsx:568-576`). | `userHasPermission(req, VIEW_CRM)` avant les deux requêtes, `null` sinon, et condition côté écran comme pour `totalRevenue`. |
| DASH-06 | Moyen | S | `src/pages/admin/AdminDashboard.tsx:557`, `src/pages/admin/hubs/AnalyticsHub.tsx:13` | Le KPI « CA facturé » n'est rendu que si `isSuperAdmin`, or un super-admin ne voit jamais `AdminDashboard` (il reçoit `SuperAdminDashboard`). Branche morte : ADMIN/MANAGER/COMPTABLE, qui ont `view_billing`, ne voient jamais le CA sur la vue business alors que l'API le leur renvoie. | Conditionner sur `data.totalRevenue !== null`. |
| DASH-07 | Moyen | S | `dashboard.ts:299` | `User.countDocuments({ role: 'INTERN' })` : ce rôle n'existe pas (`backend/src/types/enums.ts:2`). `team.interns` vaut toujours 0. | Compter les fiches `Intern` actives. |
| DASH-08 | Moyen | M | `dashboard.ts:37-121` | La vue standard enchaîne une dizaine de requêtes en série (`await` successifs), et l'accueil l'appelle en entier pour afficher pipeline, facturé et projets actifs (`src/pages/admin/accueil/hooks.ts:82`). Non mesuré, mais la latence de l'accueil dépend de ce chaînage. | `Promise.all`, et un point d'entrée léger `/dashboard/pulse` pour l'accueil. |
| DASH-09 | Moyen | M | `src/pages/admin/SuperAdminDashboard.tsx:159`, `src/pages/admin/AdminDashboard.tsx:381`, `dashboard.ts:142-148` | L'API annonce `freshnessSlaMinutes: 5`, mais aucun des deux dashboards ne se rafraîchit (ni intervalle, ni retour d'onglet). Un écran laissé ouvert affiche des chiffres périmés sans le signaler au-delà de l'horodatage. | Rafraîchir au retour de visibilité et marquer « périmé » au-delà du SLA déclaré. |
| DASH-10 | Élevé | M | `backend/src/routes/admin/activityCenter.ts:194-200`, `src/pages/admin/accounting/projects/ProjectsDashboard.tsx:86-98` | Les impayés n'apparaissent sur aucune vue business : ils existent dans le centre d'activité (liste, sans total) et dans le dashboard finance projets. Aucun KPI encours client / retard moyen / trésorerie sur le poste de pilotage. | Voir section 4. |
| DASH-11 | Moyen | L | `dashboard.ts:320-350`, `pulseRules.ts:58-74` | La « charge équipe » est un nombre de tâches ouvertes par personne, seuil fixe à 10. Pas de notion de temps (aucun modèle de temps passé ou estimé dans `backend/src/models`). Une tâche de 10 minutes pèse autant qu'un chantier d'une semaine. | À court terme pondérer par priorité et échéance ; à terme, estimation en jours sur les tâches. |

### 3.2 Visibilité sur l'état du système

| ID | Impact | Effort | Emplacement | Constat | Recommandation |
| --- | --- | --- | --- | --- | --- |
| SYS-01 | Critique | M | `backend/src/routes/admin/automations.ts:22-157`, `backend/src/index.ts:414`, `backend/src/automation/jobs/` (54 fichiers) | L'API d'administration des automatisations (liste, détail, réglages, déclenchement manuel, journaux, statistiques) n'a aucun consommateur dans `src/`. Les 54 jobs (relances de facture, alertes SLA, purge RGPD, sauvegarde, rotation de mots de passe, synchronisation Nextcloud…) ne sont ni visibles ni pilotables depuis le back-office. L'onglet « Automatisations » du CRM concerne un autre moteur (règles CRM, `src/pages/admin/crm-board/automations/api.ts`). | Onglet « Automatisations » dans le hub Système : tableau par domaine, état activé/désactivé, dernière exécution, taux d'échec, bouton relancer, journal. L'API est prête. |
| SYS-02 | Élevé | S | `backend/src/routes/admin/backup.ts:13-41`, `backend/src/index.ts:400` | Même situation pour les sauvegardes : liste et déclenchement manuel exposés, aucun écran. Combiné à DASH-04, l'agence n'a aucun moyen de vérifier depuis l'outil qu'une sauvegarde récente existe. | Carte « Sauvegardes » dans Santé système (dernière, âge, taille, bouton « lancer »). |
| SYS-03 | Élevé | M | `backend/src/routes/admin/health.ts:49-116` | La santé couvre Mongo, présence des variables SMTP et VAPID, 3 ordonnanceurs et l'écriture dans `uploads`. Absents : Stripe (clé, dernier événement reçu, événements en échec), téléphonie, Nextcloud, clé IA, taux d'échec des webhooks sortants, tokens agent proches de l'expiration, sauvegardes. SMTP et push sont jugés sur la seule présence de variables d'environnement (l. 94-95), pas sur un envoi réussi. | Ajouter un bloc « Intégrations » avec, pour chacune, configuré / dernier succès / dernier échec, à partir de `StripeEvent`, `WebhookDelivery`, `AgentToken`, `Call`. |
| SYS-04 | Moyen | S | `health.ts:53-57`, `health.ts:70-78` | Les « erreurs récentes » ne remontent que la clé d'automatisation et la date (10 dernières), sans message ni lien. On sait qu'un job a échoué, pas pourquoi. | Lien vers le journal du job (SYS-01) et message tronqué. |
| SYS-05 | Élevé | M | `src/pages/admin/AuditLog.tsx:107-110`, `backend/src/routes/admin/audit.ts:18-25` | Le filtre d'action propose 3 valeurs (`LOGIN_SUCCESS`, `LOGIN_FAILED`, `PASSWORD_CHANGED`) alors que le code journalise plus de 60 types (`PERMISSION_CHANGED`, `IMPERSONATION_STARTED`, `MFA_RESET_BY_ADMIN`, `TOOL_ACCESS_REVEALED`, `AGENT_API_MUTATION`, `CRM_LEADS_EXPORT`, `WEBHOOK_ENDPOINT_*`…). L'API ne filtre que par action exacte et e-mail : ni plage de dates, ni acteur, ni cible, ni export. Les événements les plus sensibles sont enregistrés mais introuvables en pratique. | Filtres par famille d'action, période, acteur, cible ; export CSV ; liste d'actions fournie par l'API plutôt que codée dans l'écran. |
| SYS-06 | Moyen | M | `backend/src/models/` (`AuditLog`, `ActivityLog`, `DevIssueEvent`), `src/App.tsx:739`, `src/pages/admin/agent-tokens/AuthLogModal.tsx` | Quatre journaux distincts sans vue commune : audit système, audit comptable, événements dev, authentifications agent. Reconstituer « qui a fait quoi sur ce client » demande de visiter quatre écrans. | Garder les stockages, offrir une recherche transverse par acteur et par entité dans le hub Système. |
| SYS-07 | Faible | S | `backend/src/routes/admin/audit.ts:25` | Le filtre e-mail est injecté tel quel dans `$regex`, sans échappement (contrairement à `search.ts:25`). Route réservée à `manage_admins`, risque limité à une expression coûteuse. | Échapper comme dans `search.ts`. |
| SYS-08 | Faible | S | `src/pages/admin/SystemHealth.tsx` | Pas de rafraîchissement automatique sur un écran de supervision. | Intervalle de 30-60 s tant que l'onglet est visible. |

### 3.3 Rôles, membres et cohérence front/back

| ID | Impact | Effort | Emplacement | Constat | Recommandation |
| --- | --- | --- | --- | --- | --- |
| RBAC-01 | Critique | M | `backend/src/routes/admin/members.ts:108-112`, `backend/src/routes/admin/interns/core.ts:484-493`, `src/lib/teamAccess.ts:20`, `rbac-matrix.json` (`rolePermissions.STAGIAIRE`) | Deux modèles de stagiaire. La matrice définit un rôle `STAGIAIRE` restreint (9 permissions, ni compta ni facturation). Mais l'assistant d'ajout et l'API stagiaires créent un compte `role: 'ADMIN'` avec un tag `STAGIAIRE`/`ALTERNANT` : ce compte hérite des 29 permissions d'un admin, dont `manage_accounting`, `export_fec`, `manage_billing`, `manage_clients`. Le rôle restreint n'est attribuable que par l'ancien formulaire `AdminNew`. Le parcours mis en avant est donc le plus permissif. | Créer les stagiaires avec le rôle `STAGIAIRE` et conserver la fiche `Intern` pour le suivi RH ; migrer les comptes existants ; faire reposer les écrans stagiaires sur la fiche plutôt que sur le tag. |
| RBAC-02 | Élevé | S | `backend/src/routes/admin/interns/core.ts:59`, `:373`, `:431`, `rbac-matrix.json:317`, `src/App.tsx:497-502` | L'écran équipe est réservé à SUPER_ADMIN et RH côté front, mais les lectures de l'API (`GET /`, `/:id/detail`, `/:id`, `/kpis`, `/dashboard`) ne demandent que `requireAdmin`. Tout rôle admin, y compris VIEWER et STAGIAIRE, peut lire les fiches (téléphone, école, tuteur, dates). | Appliquer `isInternManager` (`interns/access.ts:3`) aux lectures, hors accès du stagiaire à sa propre fiche. |
| RBAC-03 | Moyen | S | `backend/src/routes/admin/emailComposer.ts:25-43`, `rbac-matrix.json:333` | L'envoi groupé est restreint à SUPER_ADMIN/ADMIN/RH, mais `GET /recipients` renvoie nom et e-mail de tous les clients et de toute l'équipe à n'importe quel rôle admin. | Même garde que l'envoi (`requireComposerSender`). |
| RBAC-04 | Moyen | S | `backend/src/routes/admin/arrowPilotage.ts:66` | `PATCH /api/admin/arrow-pilotage` n'a aucune garde au-delà de `requireAdmin` : un VIEWER peut réécrire le pilotage Arrow. Non journalisé. | `requirePermission(EDIT_PROJECTS)` et entrée d'audit. |
| RBAC-05 | Moyen | S | `backend/src/routes/admin/automations.ts:22-79,134-157` | Liste, détail, journaux et statistiques des automatisations sont lisibles par tout rôle admin. Les écritures sont protégées par `permissionsScope`, une liste de rôles propre à chaque job, hors matrice RBAC (`automations.ts:89,117`). | `requirePermission(MANAGE_ADMINS)` en lecture ; à terme une permission `manage_automations`. |
| RBAC-06 | Moyen | S | `rbac-matrix.json:477`, `backend/src/routes/admin/agentTokens.ts:41`, `src/pages/admin/hubs/SystemeHub.tsx:15` | La navigation ouvre « Agents API » sur `manage_admins`, l'API exige `requireSuperAdmin`. Un admin à qui l'on accorde `manage_admins` par dérogation voit la section et reçoit des 403. Même écart de principe pour Qualiopi et Équipe, gardés par liste de rôles en navigation (`rbac-matrix.json:317,381`) alors que des permissions existent. | Aligner : soit une permission `manage_agent_tokens`, soit garde par rôle des deux côtés. Remplacer les listes de rôles de navigation par des permissions. |
| RBAC-07 | Moyen | M | `backend/src/routes/admin/members.ts:45`, `backend/src/routes/admin/admins.ts:46`, `backend/src/routes/admin/interns/core.ts:444`, `src/pages/admin/AdminNew.tsx:195`, `src/pages/admin/intern-list/index.tsx:170` | Trois points de création de membre (`/members`, `/admins`, `/interns`) et deux écrans (`MemberWizard`, `AdminNew`), avec des règles différentes : mot de passe généré contre saisi, dérogations de permissions présentes d'un seul côté. L'assistant unifié vit dans l'onglet « Membres » (réservé à SUPER_ADMIN et RH en navigation), alors que l'API exige `manage_admins` ou `manage_clients`, que RH n'a pas (`members.ts:66-69`). | Un seul parcours et un seul point d'entrée API ; rediriger `comptes-admin/nouveau` vers l'assistant. |
| RBAC-08 | Moyen | M | `rbac-matrix.json:243-516`, `src/lib/adminHubRoutes.ts:2-30`, `src/lib/adminNavigation.ts:70-84` | Le bloc `navigation` de la matrice décrit l'ancienne arborescence : `screen` pointe vers des URL qui ne sont plus que des redirections (`/admin/dashboard`, `/admin/gestion`, `/admin/stagiaires`…), et ses sections (« Principal », « Outils », « Suivi », « Croissance », « Admin ») ne correspondent plus aux 4 zones réelles. Trois couches à tenir synchronisées à la main : matrice, `ADMIN_MODULE_PATHS`, `ADMIN_NAVIGATION_GROUPS`. | Porter dans la matrice l'URL canonique et la zone, générer les deux autres tables. |
| RBAC-09 | Moyen | M | `rbac-matrix.json:517-639`, `backend/src/__tests__/rbac-matrix.test.ts:63` | `apiActions` ne documente que 12 actions (CRM, projets, compta lecture, dev, messagerie) pour une soixantaine de fichiers de routes. Le test de cohérence ne couvre que ces 12 lignes : les écarts RBAC-02 à RBAC-05 lui échappent. | Test générique : toute route `/api/admin/*` en écriture doit porter `requirePermission` ou figurer dans une liste d'exceptions justifiées. |
| RBAC-10 | Faible | S | `src/App.tsx:343-388`, `src/pages/admin/hubs/AdminHub.tsx:26`, `src/lib/adminHubs.ts:29-34` | Les routes de hub n'ont pas de `RequirePermission` ; le filtrage se fait par onglet dans `AdminHub`, qui ignore le champ `permission` d'un onglet (il teste `tab.modules`), alors que la palette utilise `canAccessHubTab`. Sans effet aujourd'hui (seul le CRM déclare ce champ et a son propre hub), mais piège pour le prochain onglet. | Utiliser `canAccessHubTab` dans `AdminHub`. |
| RBAC-11 | Faible | S | `backend/src/index.ts:360-433` | `requireMfa` (second facteur récent) est monté sur `users`, `admins`, `members`, `backups`, `tool-access`, `accounting`, `agent-tokens`, mais pas sur `webhooks`, `audit`, `health`, `automations`, `subsidiaries`. La création d'un endpoint webhook ou le déclenchement d'une automatisation ne redemandent pas de second facteur. | Aligner la liste sur « tout ce qui relève du hub Système ». |

### 3.4 Navigation et architecture de l'information

| ID | Impact | Effort | Emplacement | Constat | Recommandation |
| --- | --- | --- | --- | --- | --- |
| NAV-01 | Moyen | S | `src/lib/adminNavigation.ts:302-350` | La palette liste à la fois les modules et les onglets de hub, qui mènent aux mêmes écrans : « Messages » et « Inbox · Conversations », « Audit » et « Système · Audit ». « Agents API », « Webhooks » et « Système · Intégrations » pointent tous trois vers `/admin/systeme/integrations` (`src/lib/adminHubRoutes.ts:59-60`). | Dédupliquer par URL de destination. |
| NAV-02 | Moyen | M | `src/lib/adminNavigation.ts:266-295` | Les 4 « actions » de la palette sont des navigations : « Créer un lead » ouvre le pipeline, « Créer un ticket » la liste. Aucune n'ouvre le formulaire, et il n'y a pas d'action pour créer un client, une tâche, une facture, une issue dev ou inviter un membre. | Actions réelles (ouverture du formulaire par paramètre d'URL) et catalogue élargi. |
| NAV-03 | Moyen | M | `backend/src/routes/admin/search.ts:31-55` | La recherche globale couvre projets, clients, tâches et leads (5 résultats chacun). Hors périmètre : tickets, demandes clients, issues dev, factures et devis, documents, membres, fiches projets. | Étendre par type, en respectant les permissions comme pour CRM et clients (l. 28-31). |
| NAV-04 | Moyen | S | `src/components/AdminShell.tsx:223-229` | Deux raccourcis globaux seulement (`⌘K`, `⌘\`). Les raccourcis existent localement (décisions, dev, CRM) mais rien de transverse : pas de « aller à », pas de création rapide, pas d'aide `?`. | Séquences `g` + lettre vers les 13 entrées, `c` pour créer, `?` pour l'aide. |
| NAV-05 | Moyen | M | `src/pages/admin/projects-portfolio/ProjectsPortfolio.tsx:90`, `src/pages/admin/crm-board/rich/api.ts:43-48` | Les vues sauvegardées existent pour le CRM et le portefeuille projets, avec deux modèles et deux API distincts. Rien pour tickets, demandes clients, tâches transverses, audit. | Un modèle `SavedView` générique (module, filtres, tri, partage) et un composant commun. |
| NAV-06 | Faible | M | `src/App.tsx:430`, `:512`, `:592`, `src/lib/adminNavigation.ts:77-80` | Calendrier, Ressources et Comptabilité sont des entrées de premier niveau hors du modèle hub ; la Comptabilité a sa propre navigation interne (16 écrans) absente de la palette, qui ne connaît que le module racine. | Indexer les sous-écrans comptables dans la palette. |
| NAV-07 | Faible | S | `src/lib/adminNavigation.ts:118`, `src/pages/admin/hubs/ProjetsHub.tsx:40` | « Plateformes » (filiales) est un onglet du hub Projets alors qu'il s'agit de la structure du groupe ; le sélecteur d'espace de la barre latérale y mène aussi (`src/components/AdminSidebar.tsx:268`). Deux chemins, deux logiques de rangement. | Rattacher à Organisation. |
| NAV-08 | Faible | S | `src/lib/adminNavigation.ts:71`, `src/App.tsx:342` | « Décisions » est rattaché au groupe Accueil sans entrée ni onglet : on y arrive par la file d'actions, un lien du dashboard ou la palette. Le badge de l'entrée Accueil compte pourtant les décisions en attente (`src/components/AdminSidebar.tsx:175-176`). | En faire un onglet d'Accueil ou d'Inbox. |
| NAV-09 | Faible | S | `src/components/AdminSidebar.tsx:128-164` | Deux compteurs interrogés toutes les 60 s par la barre latérale, indépendamment de la visibilité de l'onglet, en plus de la cloche de notifications. | Suspendre quand l'onglet est masqué, ou mutualiser dans un point d'entrée « compteurs ». |

### 3.5 Code mort et résidus

| ID | Impact | Effort | Emplacement | Constat | Recommandation |
| --- | --- | --- | --- | --- | --- |
| DEAD-01 | Faible | S | `src/lib/adminNavigation.ts:53`, `:303` | La clé `arrow` est traduite et filtrée alors qu'aucun module `arrow` n'existe dans la matrice. | Supprimer. |
| DEAD-02 | Faible | S | `src/pages/admin/mon-espace/` | Le dossier ne contient plus que `MonEspace.css`, référencé seulement par deux tests de style. | Supprimer ou déplacer dans `accueil/`. |
| DEAD-03 | Faible | S | `src/lib/adminHubRoutes.ts:2-30` | 27 redirections d'anciennes URL, toujours référencées par la matrice (RBAC-08) et par au moins un lien interne (`src/pages/admin/AdminNew.tsx:481`). | Corriger le lien interne, puis dater la fin de vie des redirections. |
| DEAD-04 | Faible | — | — | Aucun drapeau de fonctionnalité dans le code admin (les occurrences `FEATURE_` sont un statut de fiche filiale, `backend/src/models/Subsidiary.ts:112`). Rien à nettoyer ; à l'inverse, aucun moyen d'activer progressivement un module. | Sans objet. |

### 3.6 Cohérence entre modules

| ID | Impact | Effort | Emplacement | Constat | Recommandation |
| --- | --- | --- | --- | --- | --- |
| COH-01 | Moyen | M | `backend/src/routes/admin/tasksBulk.ts:22`, `tickets.ts:487`, `decisions.ts:98`, `notifications.ts:82`, `projects/portfolio.ts:38`, `backend/src/routes/crmExtras.ts:231`, `dev/suggestions.ts:139-153` | Les actions groupées couvrent tâches, tickets, décisions, notifications, projets, leads et dev. Manquent : demandes clients, comptes clients, membres, factures (relance en lot). L'idempotence (`idempotentRequest`) n'est appliquée qu'à décisions et notifications. | Étendre aux demandes clients et aux relances de facture ; généraliser l'idempotence. |
| COH-02 | Moyen | M | `backend/src/routes/agent/` (30 fichiers) vs `backend/src/routes/admin/` | L'API agent pilote les automatisations et les sauvegardes (`agent/automations.ts`, `agent/backup.ts`), ce que l'interface humaine ne permet pas (SYS-01, SYS-02). À l'inverse, décisions, demandes clients, webhooks et santé n'ont pas d'équivalent agent. | Viser la parité sur le hub Système dans les deux sens. |
| COH-03 | Faible | M | `src/pages/admin/accounting/`, `src/pages/admin/DecisionsList.tsx`, `src/pages/admin/webhooks/`, `src/pages/admin/agent-tokens/` | Couverture de tests front inégale : 2 fichiers de tests pour 13 353 lignes de comptabilité, aucun pour décisions (1 283 lignes), webhooks, tokens agent, demandes clients, Qualiopi. | Prioriser compta (verrouillage, FEC) et tokens agent. |

---

## 4. Propositions d'évolution du dashboard

### 4.1 Ce qui manque à une agence

| KPI | Aujourd'hui | Source disponible | Proposition |
| --- | --- | --- | --- |
| Encours client et impayés | Absent des vues business | `BillingDocument` (`status`, `dueAt`, `total`) | Total échu, nombre de factures, retard moyen, 5 plus gros retards avec bouton « relancer ». |
| Trésorerie prévisionnelle | Absent | Échéanciers finance projet, job `billingTreasurySummary` | Encaissements attendus à 30/60/90 jours. |
| CA de la période contre objectif | Présent, objectif figé | `BillingDocument`, `SalesTarget` | Objectif paramétrable, même calcul pour tous les rôles ayant `view_billing`. |
| Pipeline pondéré | Somme brute des budgets | Statut et score des leads, onglet Prévisions | Montant pondéré par étape, taux de conversion et durée de cycle sur 90 jours. |
| Reste à facturer | Absent | `Project.billing`, devis signés | Signé non facturé, par projet. |
| Charge et capacité | Nombre de tâches par personne | Tâches, briefs, missions | Charge pondérée par priorité et échéance sur 2 semaines, par personne. |
| Retards de production | Compteurs globaux | `projects/overview` (`late`, `dueIn7Days`) | Projets en retard classés par enjeu (montant × jours), jalons en attente côté client. |
| Rentabilité projet | Dans la finance projets uniquement | Coûts et parts bénéficiaires | Marge par projet, alerte sous un seuil. |
| Demandes clients et SLA | Badge en barre latérale | `change-requests/stats`, `tickets/stats` | Délai moyen de qualification, tickets hors SLA. |
| État du système | Écran séparé | `health`, `AutomationLog`, `WebhookDelivery`, `StripeEvent` | Bandeau unique vert/orange/rouge sur l'accueil du super-admin, avec lien vers le détail. |

### 4.2 Structure cible

1. **Un seul service de chiffres** (`backend/src/lib/dashboard/`) : CA, pipeline, impayés, charge. Les trois dashboards et l'accueil l'appellent ; chaque chiffre porte sa période, sa source et son horodatage.
2. **Une seule vue business**, modulée par permissions plutôt que par un aiguillage sur le rôle (`AnalyticsHub.tsx:13`). Les blocs finance s'affichent avec `view_billing`, les blocs commerciaux avec `view_crm`, le bloc système avec `manage_admins`.
3. **Chaque alerte est actionnable** : un clic mène à la liste filtrée correspondante (vue sauvegardée), avec l'action groupée adéquate (relancer, réassigner, reporter).
4. **Pulse honnête** : ne conserver que les contrôles réellement calculés ; seuils paramétrables (charge > 10, objectif, délai de relance) au lieu des constantes de `pulseRules.ts`.
5. **Fraîcheur visible** : rafraîchissement au retour sur l'onglet, mention « périmé » au-delà du SLA que l'API déclare déjà.

---

## 5. Top 5 des actions

1. **Aligner le modèle stagiaire sur le RBAC** (RBAC-01), puis fermer les lectures trop ouvertes (RBAC-02 à RBAC-05, DASH-05). C'est le seul sujet où des comptes ont aujourd'hui plus de droits que prévu. Effort M + 4 × S.
2. **Donner un écran aux automatisations et aux sauvegardes** (SYS-01, SYS-02) dans le hub Système. L'API existe ; c'est le plus gros gain de visibilité pour le moins de travail back. Effort M.
3. **Fiabiliser les chiffres du dashboard** (DASH-01 à DASH-04, DASH-06, DASH-07) : une seule définition du CA, objectif paramétrable, retrait ou branchement des deux contrôles Pulse factices. Effort M.
4. **Rendre le journal d'audit exploitable** (SYS-05) : filtres par famille d'action, période, acteur, export. Effort M.
5. **Ajouter impayés, encours et santé des intégrations au poste de pilotage** (DASH-10, SYS-03) : les données existent déjà en base. Effort M.

Ensuite, par ordre d'intérêt : palette et recherche (NAV-01 à NAV-03), source unique de navigation (RBAC-08), test générique des gardes de routes (RBAC-09).
