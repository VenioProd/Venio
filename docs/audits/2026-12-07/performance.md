# Audit performance — Venio

Date : 2026-12-07 · Branche : `claude/fable-multi-domain-audit-f14177` (commit `9ad323ac`) · Mode : lecture seule.

## 1. Résumé exécutif

L'application a déjà de bonnes bases : toutes les routes sont en `lazy()`, jsPDF et le SDK Twilio sont chargés à la
demande, les assets hashés sont servis en `immutable`, la compression Brotli/gzip est active, les requêtes Mongo
utilisent largement `.lean()` et l'export CSV du CRM est plafonné (5 000 lignes).

Les vrais points de friction sont ailleurs, et ils sont peu nombreux mais structurants :

1. **Chaque page de l'admin paie un coût fixe élevé** : 4 allers-retours Mongo d'authentification/permission par
   requête API, deux connexions WebSocket, et surtout la liste des conversations qui relit **tous** les messages de la
   messagerie interne (B1) à chaque montage de la coque.
2. **Le CRM charge tout, deux fois** : `/pipeline` et `/worklist` renvoient chacun l'intégralité des leads ouverts,
   sans pagination, et le tableau n'est ni virtualisé ni mémoïsé (0 `React.memo` dans tout le front).
3. **Le site public télécharge du code privé** : les dictionnaires i18n de l'admin (≈ 1,15 Mo bruts, FR + EN) sont
   récupérés par tout visiteur, Sentry + tracing est dans le chunk d'entrée, et 95 ko de CSS global (dont la charte
   Portail de l'admin) bloquent le rendu.
4. **Un appel synchrone bloque tout le serveur** : la sauvegarde (`execSync mongodump`, jusqu'à 120 s) gèle l'event
   loop, donc l'API, les WebSockets et le healthcheck Docker.
5. **Des index manquent sur des collections centrales** (`Project.client`, `Document.project`, `ProjectUpdate.project`,
   `Task.assignee`), alors que `Lead` en porte 22.

Aucun de ces points n'est critique au volume actuel (quelques milliers de leads, équipe réduite), mais B1, B2, B3 et
F1 croissent linéairement avec les données et l'usage : ce sont eux qui dégraderont l'expérience en premier.

## 2. Mesures

**`npm run build` n'a pas été lancé** : `node_modules` est absent à la racine du worktree (et du dépôt principal), et
la consigne interdit une installation réseau. Les tailles de chunks ci-dessous ne sont donc **pas** mesurées ; seules
les valeurs statiques (fichiers sources et assets) le sont. Les dernières mesures de build connues sont celles de
`docs/optimisation/BUNDLE_AUDIT_2026-05-18.md` (Vite 5, antérieures à la migration Vite 8 / rolldown) :
`vendor-charts` 409,6 ko (118,5 gzip), `jspdf` 390,3 ko (128,8 gzip), `vendor-react` 142,4 ko (45,6 gzip).

Mesures statiques relevées sur le code :

| Élément | Valeur | Source |
| --- | ---: | --- |
| Fichiers front (`src/`) / back (`backend/src/`) | 1 135 / 959 | `find` |
| Lignes TSX front (hors tests) | ≈ 124 000 | `wc -l` |
| CSS total du front | 1,39 Mo (211 fichiers CSS importés par des composants) | `find src -name '*.css'` |
| CSS global importé dans `main.tsx` + `App.css` + `fonts.css` | 95,4 ko bruts | `wc -c` |
| Dictionnaire i18n FR complet | 680,6 ko bruts (169 ko gzip) | `src/i18n/fr/*.ts` |
| … dont partie chargée d'emblée (public + coque) | 104,2 ko par langue, FR **et** EN | `src/i18n/fr/index.ts` |
| … dont partie « lazy » (admin/client/beta) | ≈ 576 ko par langue, FR **et** EN | `src/i18n/fr/lazy.ts` |
| `public/filiales/yumi.png` | 978,6 ko, 1254×1254 PNG | `ls -l`, `file` |
| `public/hero-monolithe.mp4` | 581 ko, **aucune référence dans `src/`** | `grep` |
| Captures portfolio | JPEG 1440 px, 38 à 228 ko, aucun WebP/AVIF | `public/portfolio` |
| Polices Cabinet Grotesk auto-hébergées | 8 graisses déclarées + variable, 464 ko | `public/fonts`, `src/fonts.css` |
| `React.memo` dans le front | 0 | `grep` |
| `useEffect` / `AbortController` | 626 / 9 | `grep` |
| `.find(` sans `.limit(` (routes + lib + jobs, heuristique) | 517, contre 178 `.limit(` | script d'analyse |
| Index déclarés sur `Lead` | 22 | `backend/src/models/Lead.ts:54,275-297` |

Les estimations d'impact ci-dessous sont des ordres de grandeur déduits du code, pas des mesures de production.
Avant d'engager les chantiers B1 à B5, un `explain()` sur la base réelle et un profil réseau (onglet Performance) sur
`/admin/crm` confirmeront les priorités.

## 3. Constats front

Échelle : impact Élevé / Moyen / Faible ; effort S (< 0,5 j), M (0,5 à 2 j), L (> 2 j).

### F1 — Les dictionnaires privés sont téléchargés par tous les visiteurs du site public
- **Impact : Élevé** (site public, SEO/LCP) · **Effort : S**
- **Emplacement** : `src/context/I18nContext.tsx:72-81` (l'effet appelle `loadLazyMessages()` sans condition) ;
  `src/i18n/index.ts:27-33` (charge `fr/lazy` **et** `en/lazy` ensemble) ; `src/i18n/index.ts:1-2,10` (FR et EN publics
  tous deux importés statiquement dans le chunk d'entrée).
- **Constat** : `pathNeedsLazyMessages()` ne sert qu'à retarder le rendu ; le téléchargement, lui, part sur toutes les
  pages. Un visiteur de la page d'accueil récupère ≈ 1,15 Mo de JS brut (≈ 290 ko gzip estimés) de libellés admin
  dans les deux langues, en concurrence avec le chunk `Home` et les polices. S'y ajoutent ≈ 104 ko bruts d'anglais
  public dans l'entrée pour un site servi en français par défaut.
- **Recommandation** : ne déclencher `loadLazyMessages()` que si `pathNeedsLazyMessages()` (ou à la connexion), et ne
  charger que la langue active (`import(\`./${locale}/lazy\`)`, FR en repli). Idem pour le dictionnaire public EN.
  Gain estimé : −290 ko gzip sur le public, −145 ko gzip sur l'admin.

### F2 — Sentry et son tracing dans le chunk d'entrée
- **Impact : Moyen** · **Effort : S**
- **Emplacement** : `src/lib/sentry.ts:1` (`import * as Sentry`), `src/lib/sentry.ts:22` (`browserTracingIntegration`),
  `src/main.tsx:7,17`.
- **Constat** : `@sentry/react` avec tracing pèse typiquement 70 à 90 ko minifiés (25 à 30 ko gzip) et est évalué avant
  le premier rendu, sur le site public compris. Il n'a pas de groupe dans `vite.config.ts:35-40` : il tombe dans
  l'entrée.
- **Recommandation** : `import('./lib/sentry')` après le premier rendu (`requestIdleCallback`), ou le limiter aux
  espaces privés ; à défaut, retirer `browserTracingIntegration` du public.

### F3 — Tableau CRM : tout en mémoire, ni virtualisé ni mémoïsé
- **Impact : Élevé** (écran le plus utilisé, croît avec le nombre de leads) · **Effort : M à L**
- **Emplacement** : `src/pages/admin/crm-board/rich/RichLeadTable.tsx:402-424` (filtre + tri de tous les leads à chaque
  changement), `:446-474` (paliers de +100 lignes cumulées, écrits dans l'URL via `setSearchParams`), `:1066-1110`
  (lignes rendues en ligne, avec 3 `<select>` par ligne) ; composant de 1 409 lignes portant tout l'état.
- **Constat** : jusqu'à 200 lignes sont rendues d'un bloc, puis +100 par palier sans jamais démonter les précédentes.
  Aucune ligne n'est un composant mémoïsé : cocher une case, ouvrir un menu ou recevoir les « signaux d'appel »
  re-rend toutes les lignes × toutes les colonnes. Chaque palier passe par `setSearchParams`, donc par un re-rendu du
  routeur. Avec 1 000 lignes affichées × ~15 colonnes, on dépasse 15 000 cellules re-rendues par interaction.
- **Recommandation** : extraire `LeadRow` en `React.memo` (props stables : `lead`, `selected`, `expanded`, `signals`
  de la ligne), garder `rowLimit` en état local (URL mise à jour en différé), puis virtualiser (fenêtrage maison ou
  `@tanstack/react-virtual`). À terme, pagination/tri côté serveur (voir B2).

### F4 — Chargement du CRM : les leads ouverts sont transférés deux fois
- **Impact : Moyen à Élevé** · **Effort : M**
- **Emplacement** : `src/pages/admin/crm-board/index.tsx:189-207` (`/crm/pipeline` + `/admins` + `/crm/worklist` en
  parallèle) ; `:176-187` (`loadWorklist` relancé à part) ; `RichLeadTable.tsx:253-257` (`/crm/leads?archived=true`
  complet à l'ouverture des archives).
- **Constat** : `/pipeline` renvoie tous les leads non archivés, `/worklist` renvoie de nouveau tous les leads ouverts
  regroupés. Le payload JSON du CRM est donc à peu près doublé, et chaque mutation qui rappelle `load()` recharge les
  deux. Aucun cache client (pas de SWR/React Query) : revenir sur l'écran refait tout.
- **Recommandation** : faire renvoyer par `/worklist` des identifiants + compteurs (les fiches sont déjà dans
  `/pipeline`), ou dériver la worklist côté client depuis les seuils. Introduire un cache de requêtes léger
  (stale-while-revalidate) pour `/admins`, `/crm/views`, `/lead-options`, les réglages.

### F5 — Signaux d'appel : rafale de requêtes lors du tri par nombre d'appels
- **Impact : Moyen** · **Effort : S**
- **Emplacement** : `RichLeadTable.tsx:474` (tri `callCount` ⇒ toutes les lignes), `rich/api.ts:93-101`
  (`Promise.all` de lots de 100).
- **Constat** : trier sur « appels » lance N/100 requêtes simultanées ; chacune coûte côté serveur 3 `Lead.find`,
  2 agrégations `Interaction`, 1 `User.distinct`, 1 lecture des réglages
  (`backend/src/routes/admin/callDeskLeadSignals.ts:43-104`). À 3 000 leads : 30 requêtes ≈ 250 opérations Mongo d'un
  coup, et une part notable du plafond global de 200 req/min/IP (`backend/src/index.ts:218-227`).
- **Recommandation** : dénormaliser `callCount` sur `Lead` (incrément à la consignation d'un appel) ou exposer un
  endpoint de tri côté serveur ; à défaut, limiter la concurrence à 3 lots.

### F6 — Coque admin : messagerie chargée et marquée lue sur chaque page
- **Impact : Élevé** (toutes les pages admin) · **Effort : S à M**
- **Emplacement** : `src/components/AdminShell.tsx:241-253` (providers montés sur tout l'admin, seulement pour un
  badge `:48-51`) ; `src/context/MessagingContext.tsx:47-51` (sélectionne d'office la première conversation),
  `:78-87` (charge ses messages puis `markRead`), `:89-136` (socket recréé à chaque changement de conversation) ;
  `src/context/NotificationContext.tsx:46-66` (second socket).
- **Constat** : à chaque chargement d'une page admin, hors messagerie comprise : `GET conversations` (coûteux, voir
  B1), `GET messages` de la première conversation, `POST read` (écriture, et la conversation est marquée lue sans avoir
  été vue), plus **deux** connexions Socket.IO (même URL, même namespace ⇒ pas de multiplexage). Changer de
  conversation déconnecte/reconnecte le WebSocket (nouvelle poignée de main + 2 requêtes d'auth).
- **Recommandation** : un seul socket partagé (provider commun), abonnements dans un effet sans dépendance à
  `activeConversationId` (lire l'id courant via une ref) ; ne pas auto-sélectionner de conversation hors de la page
  Messagerie ; pour le badge, un endpoint `unread-count` léger.

### F7 — Polling sans prise en compte de la visibilité de l'onglet
- **Impact : Moyen** · **Effort : S**
- **Emplacement** : `src/components/admin/ProjectChat.tsx:53-57` et `src/components/ClientProjectChat.tsx:57` (liste
  complète des 100 derniers messages + `populate` toutes les 10 s) ; `src/components/AdminSidebar.tsx:128-145`
  (charge jusqu'à 50 décisions avec 3 `populate` chaque minute pour afficher un compteur —
  `backend/src/routes/admin/decisions.ts:82-87`) ; `AdminSidebar.tsx:147-164` ; `NotificationContext.tsx:24,76-77`
  (2 requêtes/min alors qu'un socket pousse déjà `notification:new`).
- **Constat** : un onglet admin ouvert sur un projet émet ≈ 10 requêtes/min au repos, onglet masqué compris ; chacune
  coûte 4 lectures Mongo d'auth (B3). Trois onglets ouverts dans un bureau partageant une IP consomment ≈ 15 % du
  plafond de 200 req/min.
- **Recommandation** : suspendre les intervalles quand `document.hidden`, passer le chat projet sur le socket existant
  (ou `?after=<date>`), remplacer le fetch des décisions par un `countDocuments`, supprimer le polling des
  notifications (rafraîchir à la reconnexion du socket et au retour de visibilité).

### F8 — CSS global bloquant, charte admin incluse sur le site public
- **Impact : Moyen** (LCP public) · **Effort : M**
- **Emplacement** : `src/main.tsx:8-14` — `theme.css` (18,5 ko), `index.css` (15,4 ko), `portail.css` (35,4 ko, charte
  admin/espace client), `systeme.css`, `theme-monolithe.css`, `monolithe-socle.css`, `brutal-deco.css`.
- **Constat** : ≈ 95 ko de CSS bruts dans la feuille d'entrée, dont au moins 35 ko inutiles au site public (et
  inversement les thèmes Monolithe pour l'admin). Le CSS est bloquant pour le rendu.
- **Recommandation** : importer `portail.css` depuis `AdminShell`/`ClientShell`/pages de login, et les feuilles
  Monolithe/Système depuis `PublicHeader` ; les sélecteurs étant déjà scopés par `.theme-portail` /
  `.theme-monolithe` (`src/App.tsx:194-203`), le découpage est sans risque fonctionnel.

### F9 — Polices : feuilles tierces inutiles ou bloquées, familles non utilisées
- **Impact : Moyen** (chemin critique public) · **Effort : S**
- **Emplacement** : `index.html:30,33` (Satoshi via Fontshare) ; `index.html:38-41` (Google Fonts : Geist, Geist Mono,
  Manrope, DM Mono) ; `index.html:66` + `src/fonts.css` (8 `@font-face` Cabinet Grotesk) ;
  `backend/src/index.ts:170-171` (CSP).
- **Constat** : (a) Satoshi n'est référencée nulle part dans `src/` et la CSP de production n'autorise ni
  `api.fontshare.com` en `style-src` ni son CDN en `font-src` : la feuille est refusée en prod, il reste un
  `preconnect` et une erreur CSP par page. (b) Manrope et DM Mono ne sont utilisées par aucune règle CSS (seules
  Geist / Geist Mono / Cabinet Grotesk le sont : `src/styles/portail.css:126-128`, `theme-monolithe.css:62-63`,
  `src/index.css:8-9`). (c) La feuille Google Fonts est une ressource bloquante tierce (DNS + TLS + CSS) avant le
  premier rendu, sans `preload` des woff2. (d) Cabinet Grotesk : 8 fichiers statiques déclarés alors qu'un fichier
  variable de 42 ko existe (`public/fonts/CabinetGrotesk-Variable.woff2`) ; les `.woff` de repli sont inutiles avec la
  cible navigateur de `vite.config.ts:30`.
- **Recommandation** : supprimer les lignes Fontshare, retirer Manrope/DM Mono de l'URL, auto-héberger Geist et
  Geist Mono (woff2 variables, `preload` + `font-display: swap`) pour éliminer deux origines tierces, déclarer
  Cabinet Grotesk en une seule `@font-face` variable. Gain estimé : 100 à 300 ms de FCP sur mobile.

### F10 — Prérendu SEO minimal remplacé au montage, pages publiques en `lazy`
- **Impact : Moyen** (LCP/CLS public) · **Effort : M à L**
- **Emplacement** : `scripts/generate-prerender.js:71` (un `<h1>` + un `<p>` + un lien dans `#root`) ;
  `src/App.tsx:36-38` (`PublicHeader`, `PublicFooter`, `Home` en `lazy`) ; `src/App.tsx:217-226` (fallback `null`
  puis « chargement »).
- **Constat** : le HTML prérendu sert le SEO textuel mais pas la performance perçue : `createRoot().render` efface le
  contenu prérendu et affiche un fallback le temps de la cascade entrée → `Home` + `PublicHeader` (2 allers-retours
  de plus), d'où un saut de mise en page et un LCP dépendant intégralement du JS. `/api/auth/me` part aussi pour
  chaque visiteur anonyme (`src/context/AuthContext.tsx:33-37`) et répond 401.
- **Recommandation** : court terme — `<link rel="modulepreload">` des chunks `Home`/`PublicHeader` injecté par le
  script de prérendu selon la route, et import statique de `PublicHeader`. Moyen terme — vrai prérendu
  (`renderToString` + `hydrateRoot`) des ~12 pages publiques. Ne lancer `/auth/me` sur le public que si un indice de
  session existe (drapeau non sensible en `localStorage`).

### F11 — Images : un PNG de 979 ko, pas de formats modernes ni de dimensions
- **Impact : Faible à Moyen** · **Effort : S**
- **Emplacement** : `public/filiales/yumi.png` (1254×1254, utilisé comme logo : `src/lib/subsidiaryLogo.ts:2`) ;
  `public/portfolio/*.jpg` (jusqu'à 228 ko, `hanami-desktop.jpg`) ; `src/pages/Realisations.tsx:111` (`<img>` sans
  `width`/`height` ni `srcset`) ; 21 `<img>` sur 25 sans `loading="lazy"` ; `public/hero-monolithe.mp4` (581 ko, non
  référencé) ; `public/logo-source.png` (85 ko, source de travail).
- **Recommandation** : regénérer `yumi.png` en 256 px WebP (< 20 ko) ; convertir le portfolio en AVIF/WebP avec deux
  largeurs (`sharp` est déjà en devDependency) ; ajouter `width`/`height` ; supprimer le MP4 et le PNG source du
  dossier `public/` (ils alourdissent l'image Docker et le cache du service worker).

### F12 — Service worker : « network-first » sur tout, cache non borné
- **Impact : Faible à Moyen** · **Effort : S**
- **Emplacement** : `public/sw.js:30-47`.
- **Constat** : chaque GET même-origine (chunks hashés compris) passe par `fetch` puis est recopié dans le cache
  `venio-v3`, sans stratégie « cache-first » pour les assets immuables ni purge : le cache grossit à chaque
  déploiement (anciens chunks jamais retirés), et le clonage/écriture systématique ajoute du travail par requête
  sans rien accélérer en ligne.
- **Recommandation** : cache-first pour `/assets/*` hashés, network-first uniquement pour les navigations, ne rien
  mettre en cache d'autre ; borner le nombre d'entrées ou versionner le cache par build.

### F13 — Hygiène générale du rendu et des effets
- **Impact : Faible à Moyen** (diffus) · **Effort : M**
- **Emplacement** : `src/context/AuthContext.tsx:80-90` (valeur de contexte recréée, fonctions non stables —
  acceptable) ; `src/context/I18nContext.tsx:113` (`<Fragment key={locale}>` remonte tout l'arbre au changement de
  langue, y compris quand la préférence du compte arrive après `/auth/me` : `:84-87`) ; 626 `useEffect` pour
  9 `AbortController` ; fichiers de 1 400 à 1 700 lignes (`pages/admin/dev-workspace/index.tsx`,
  `internal-project-list/MissionDetailDrawer.tsx`, `intern-detail/index.tsx`).
- **Constat** : un utilisateur dont le compte est en anglais mais le navigateur sans `venio-lang` subit un double
  montage complet de l'admin (toutes les requêtes initiales lancées deux fois). Les requêtes non annulées se
  terminent après navigation (réponses jetées, charge serveur inutile).
- **Recommandation** : attendre `auth.loading === false` avant le premier rendu des espaces privés ; ajouter un
  `signal` à `apiFetch` dans les effets des écrans lourds ; `gantt-task-react` (`package.json`) n'est importé nulle
  part et peut être retiré des dépendances.

## 4. Constats back

### B1 — `listConversations` relit tous les messages de toutes les conversations
- **Impact : Élevé** (appelé à chaque page admin, voir F6 ; coût linéaire avec l'historique) · **Effort : S**
- **Emplacement** : `backend/src/services/internalMessaging.ts:109-123` (`InternalMessage.find({conversation: {$in}})`
  sans limite, trié, avec `populate('sender')`, pour ne garder que le premier par conversation) ; `:125-140`
  (un `countDocuments` par conversation).
- **Constat** : avec 20 000 messages, chaque chargement de page admin transfère et hydrate 20 000 documents puis en
  jette 99,9 %. `InternalConversation` porte déjà `lastMessageAt` mais pas le dernier message.
- **Recommandation** : agrégation `$sort` + `$group {$first}` appuyée sur l'index `{conversation: 1, createdAt: -1}`
  (ou mieux : dénormaliser `lastMessage` sur la conversation à l'écriture), et un seul `aggregate` avec `$facet`/`$or`
  pour les non-lus. Gain attendu : de plusieurs centaines de ms à < 20 ms.

### B2 — Endpoints CRM sans pagination, recherche par regex non ancrées
- **Impact : Élevé** (croît avec la base de leads) · **Effort : M**
- **Emplacement** : `backend/src/routes/admin/crm.ts:106-157` (`GET /leads` : documents complets, `extraInfo` et `utm`
  inclus, aucune limite) ; `:126-136` (7 `$regex` insensibles à la casse et non ancrées, dont deux sur des
  sous-documents) ; `:175-198` (`/pipeline`) ; `:957-971` (`/worklist`) ; `:448-450` (`/leads/:id/activities` sans
  limite, `populate`, non `lean`) ; `backend/src/lib/interactions.ts:22-46` (dernier commentaire recalculé par
  agrégation sur toutes les notes de tous les leads à chaque liste).
- **Constat** : chaque ouverture du CRM lit toute la collection `Lead` deux fois (F4) + une agrégation sur
  `Interaction` couvrant tous les leads. Une recherche déclenche un parcours complet de collection (une regex `i` non
  ancrée n'utilise aucun index). Même motif dans `routes/admin/search.ts:25` et dans une quinzaine de routes agent
  (`routes/agent/crm.ts:154,332`, `projects.ts:112`, `tasks.ts:76`, etc.), ces dernières bornées par `limit`.
- **Recommandation** : pagination par curseur + tri serveur pour `/leads` (le kanban n'affiche que 8 cartes par
  colonne : `PipelineColumn.tsx:27`), projection « liste » stricte, index texte ou champs normalisés préfixés
  (`companyNormalized` existe déjà, `Lead.ts:295`) pour la recherche, dénormalisation de `lastComment` sur le lead.

### B3 — Quatre allers-retours Mongo d'authentification par requête API
- **Impact : Élevé** (multiplicateur sur 100 % du trafic authentifié) · **Effort : S à M**
- **Emplacement** : `backend/src/lib/session.ts:123-133` (`AuthSession.findOne` puis `User.findById`) ;
  `backend/src/middleware/role.ts:22` (`ensureMfaEnrollment` : `User.findById`, document hydraté) ; `:90-92` et
  `:118-120` (`requirePermission` : encore `User.findById`, non `lean`) ; `:66-75` (`userHasPermission`, rappelé dans
  les handlers, p. ex. deux fois dans `routes/admin/search.ts:28-31`).
- **Constat** : une requête d'un admin non SUPER_ADMIN lit trois fois le même document `User` plus la session, avant
  tout travail métier ; le polling (F7) le répète ≈ 10 fois/min par onglet. Soit ≈ 3 à 8 ms incompressibles par
  requête et ≈ 75 % de lectures évitables.
- **Recommandation** : sélectionner `twoFactorEnabled mfaGraceUntil grantedPermissions deniedPermissions` dans
  `authenticateSession` et les poser sur `req.user` ; les middlewares deviennent synchrones. Option : cache mémoire
  30 s indexé par `tokenHash`, invalidé via `sessionVersion`.

### B4 — `execSync mongodump` bloque l'event loop jusqu'à 120 s
- **Impact : Élevé** (indisponibilité totale pendant la sauvegarde) · **Effort : S**
- **Emplacement** : `backend/src/lib/backup.ts:40-43` ; appelants `routes/admin/backup.ts:32`,
  `routes/agent/backup.ts:28`, `automation/jobs/infraAutoBackup.ts:9`. Aussi `backup.ts:89-104` (`readdirSync`/
  `statSync` récursifs dans une route) et `lib/nextcloud.ts:471` (`readFileSync` d'un fichier entier avant envoi).
- **Constat** : pendant le dump, aucune requête HTTP, aucun message Socket.IO, aucun tick du planificateur n'est
  traité ; le healthcheck Docker (timeout 5 s, 3 essais, `Dockerfile:45-46`) peut passer `unhealthy`. La durée croît
  avec la taille de la base.
- **Recommandation** : `spawn`/`execFile` asynchrone (promesse), `fs.promises` pour le listage, `createReadStream`
  pour l'envoi Nextcloud. Idéalement sortir la sauvegarde du processus web (cron hôte).

### B5 — Index manquants sur des requêtes fréquentes ; sur-indexation de `Lead`
- **Impact : Moyen à Élevé** (selon volumes) · **Effort : S**
- **Emplacement et requêtes concernées** :
  - `backend/src/models/Project.ts:63` — seul index : `sourceLead`. Requêtes : `Project.find({client})`
    (`routes/client/vault.ts:42,152`), filtres `status`/`isArchived` + tri `updatedAt`
    (`routes/admin/projects/core.ts:94`, `routes/admin/dashboard.ts:58-119,251-275`).
  - `backend/src/models/Document.ts` — aucun index. Requêtes : `Document.find({project}).sort({uploadedAt:-1})`
    (`routes/projects.ts:86,107`, `routes/admin/projects/core.ts:127`, `routes/client/vault.ts:83`).
  - `backend/src/models/ProjectUpdate.ts` — aucun index. Requêtes : `find({project}).sort({createdAt:-1})`
    (`routes/projects.ts:87`, `routes/admin/projects/core.ts:162,618`).
  - `backend/src/models/Task.ts:42-43` — rien sur `assignee` seul ni `dueDate`. Requêtes :
    `{assignee, status, dueDate}` (`routes/admin/workspace.ts:213,218`, `routes/admin/dashboard.ts:37,266`),
    `{status, dueDate}` (`dashboard.ts:245`).
  - `InternalMission.ts`, `InternalProject.ts` — aucun index.
  - `backend/src/models/Lead.ts:275-297` — 22 index, plusieurs peu sélectifs ou redondants (`{project}`, `{city}`,
    `{schoolGroup}`, `{score}`, `{status, priority}` face à `{archivedAt, status}` et `{entity, status}`) : chaque
    écriture de lead (y compris les imports et actions groupées de 200 fiches) met à jour 22 arbres.
- **Recommandation** : ajouter `Project {client:1}`, `Project {isArchived:1, status:1, updatedAt:-1}`,
  `Document {project:1, uploadedAt:-1}`, `ProjectUpdate {project:1, createdAt:-1}`,
  `Task {assignee:1, status:1, dueDate:1}` ; auditer `Lead` avec `$indexStats` en production et retirer les index à
  0 accès. Le test `models/mongoose-index-integrity.test.ts` peut porter le contrat.

### B6 — Planificateurs dans le processus web, passage chaque minute sans garde de chevauchement
- **Impact : Moyen** · **Effort : M**
- **Emplacement** : `backend/src/lib/crmScheduler.ts:1054-1060` (`setInterval` 60 s, pas de drapeau « en cours ») ;
  `:949` + `:210-248` (`processLeadFollowUps` chaque minute : filtre `$expr` comparant deux champs, non indexable,
  puis un `updateOne` + une notification par lead en série) ; `:1018-1022` (3 à 5 verrous insérés en base par minute
  même sans téléphonie configurée) ; `:964-975` (tâches quotidiennes avec envois d'e-mails en série) ;
  `backend/src/automation/scheduler.ts:75-82` (tous les jobs dus lancés en parallèle) ; `backend/src/index.ts:620-632`
  (cinq planificateurs démarrés dans le serveur HTTP).
- **Constat** : les ~55 jobs et le planificateur CRM partagent l'event loop et le pool Mongo de l'API. Si un passage
  dépasse 60 s (rafale d'e-mails à 08:00), le suivant démarre par-dessus. `processLeadFollowUps` parcourt chaque
  minute tous les leads ouverts à échéance passée.
- **Recommandation** : drapeau `running` pour sauter un tick tant que le précédent n'est pas fini ; remplacer le
  `$expr` par un booléen indexé (`followUpPending`) ou un index partiel sur `nextActionAt` ; ne pas créer les verrous
  du poste d'appel quand les variables d'environnement manquent ; à terme, processus « worker » séparé (même image,
  autre commande dans `docker-compose.prod.yml`).

### B7 — Réglages CRM relus et hydratés à chaque usage
- **Impact : Moyen** · **Effort : S**
- **Emplacement** : `backend/src/models/CrmSettings.ts:415-421` (`findOne()` non `lean`, schéma de ~400 lignes) ;
  64 appels à `getSettings()` hors tests, dont dans des chemins chauds (`routes/admin/crm.ts:963`,
  `routes/admin/callDeskLeadSignals.ts:76`, `lib/crmScheduler.ts:958` chaque minute).
- **Recommandation** : cache mémoire de 30 à 60 s invalidé par `updateSettings` (une seule instance en production :
  `docker-compose.prod.yml`), version `lean` pour les lectures.

### B8 — Tableaux de bord : requêtes en série et agrégats non mis en cache
- **Impact : Moyen** · **Effort : S à M**
- **Emplacement** : `backend/src/routes/admin/dashboard.ts:29-119` (une dizaine de requêtes `await` l'une après
  l'autre) ; `:245-383` (≈ 25 comptages/agrégations par chargement, en parallèle) ;
  `backend/src/routes/admin/analytics.ts:95-186` (≈ 15 agrégations séquentielles, dont cinq `Project.aggregate`
  distincts qui pourraient tenir en un `$facet`).
- **Constat** : latence = somme des requêtes pour les blocs séquentiels (10 × 5 à 20 ms) ; aucun cache alors que ces
  chiffres tolèrent 30 à 60 s de fraîcheur. Plusieurs filtres s'appuient sur des champs non indexés (B5).
- **Recommandation** : `Promise.all` sur les blocs indépendants, `$facet` par collection, cache mémoire court par
  utilisateur/périmètre.

### B9 — Temps réel : présence diffusée à tous, deux sockets par onglet
- **Impact : Faible à Moyen** · **Effort : S**
- **Emplacement** : `backend/src/realtime/internalMessagingSocket.ts:103-106` (`socket.broadcast.emit('presence:update')`
  à chaque connexion/déconnexion, vers tous les sockets) ; `:20-24` (auth = 2 requêtes par poignée de main) ; côté
  client F6.
- **Constat** : pas de fuite d'abonnement détectée (les `socket.disconnect()` sont bien dans les nettoyages d'effet,
  les salons sont libérés par Socket.IO). En revanche chaque navigation qui remonte la coque, et chaque changement
  de conversation, produit une paire offline/online diffusée à toute l'équipe, et l'événement `presence:update`
  n'est écouté par aucun client (`grep` : aucune occurrence dans `src/` ni `apps/`).
- **Recommandation** : supprimer l'émission tant qu'elle n'est pas consommée, ou la limiter aux salons concernés avec
  un anti-rebond ; un seul socket par onglet.

### B10 — HTTP : compression à la volée des assets, limiteur global partagé
- **Impact : Faible à Moyen** · **Effort : S**
- **Emplacement** : `backend/src/index.ts:198-203` (compression dynamique, y compris des chunks statiques immuables) ;
  `:218-227` (200 req/min par IP sur tout `/api`, stockage mémoire) ; `:491-515` (cache HTTP correct : hashés
  `immutable`, HTML `no-cache`, reste 1 jour) ; `:584-585` (`mongoose.connect` sans options : `autoIndex` actif en
  production, construction d'index au démarrage).
- **Constat** : chaque chunk JS est recompressé en Brotli à chaque requête non mise en cache (CPU sur le thread
  unique). Le plafond de 200 req/min est atteignable par un usage légitime (plusieurs onglets admin derrière la même
  IP + polling F7 + rafale F5), avec des 429 perçus comme des pannes. Les réponses JSON de l'API n'ont ni `ETag`
  exploité ni `Cache-Control` privé court.
- **Recommandation** : précompresser `dist/assets` au build (`.br`/`.gz`, servis par le reverse proxy ou
  `express-static-gzip`), ou confier les statiques au proxy déjà présent (`x-forwarded-proto`, `index.ts:188`) ;
  limiter par session plutôt que par IP pour les utilisateurs authentifiés ; `autoIndex: false` en production avec
  une étape de migration explicite.

### B11 — Fichiers et PDF tenus en mémoire
- **Impact : Faible** (volumes actuels) · **Effort : M**
- **Emplacement** : `backend/src/routes/admin/projects/core.ts:58-60` (`multer.memoryStorage`, 20 Mo par fichier) ;
  `routes/mobile/interactions.ts:25` ; `backend/src/index.ts:241-249` (corps JSON base64 jusqu'à 8 Mio sur l'API
  agent et Artosera) ; `routes/crmExtras.ts:396-398` (CSV de 5 000 lignes construit en mémoire puis `res.send`).
- **Constat** : quelques envois simultanés de 20 Mo suffisent à créer une pression mémoire/GC sensible dans un
  processus unique ; le décodage base64 de 8 Mio est synchrone (dizaines de ms de blocage).
- **Recommandation** : `diskStorage` ou flux vers le volume `/app/uploads`, écriture CSV en flux (`res.write` par
  lot avec `cursor()`), garder le plafond de 5 000 lignes.

## 5. Top 5 des actions

| # | Action | Constats | Effort | Gain attendu |
| --- | --- | --- | --- | --- |
| 1 | Alléger la coque admin : `listConversations` par agrégation/dénormalisation, un seul socket, plus d'auto-sélection ni de `markRead` hors messagerie, polling suspendu onglet masqué | B1, F6, F7, B9 | M | Coût fixe de chaque page admin divisé par 3 à 10 ; ≈ −70 % de requêtes au repos |
| 2 | Fusionner les lectures d'auth/permissions en une seule requête utilisateur (+ cache court des réglages CRM) | B3, B7 | S | −3 lectures Mongo sur chaque requête API authentifiée |
| 3 | CRM : ne plus charger les leads deux fois, lignes mémoïsées puis virtualisation, pagination et recherche indexée côté serveur | F3, F4, F5, B2 | L (par étapes) | Écran CRM fluide au-delà de 1 000 fiches ; payload initial divisé par 2 dès la première étape |
| 4 | Site public : ne plus charger les dictionnaires privés, Sentry différé, CSS portail hors du chemin public, polices nettoyées et auto-hébergées | F1, F2, F8, F9 | S à M | ≈ −320 ko gzip de JS et 2 origines tierces en moins sur le chemin critique |
| 5 | Fiabilité serveur : sauvegarde asynchrone, index manquants (`Project`, `Document`, `ProjectUpdate`, `Task`), garde anti-chevauchement du planificateur | B4, B5, B6 | S | Plus de gel de l'API pendant les sauvegardes ; fin des parcours complets sur les écrans projet/tâches |

Ordre conseillé : 2 et 5 d'abord (petits, sans risque fonctionnel), puis 1, puis 4, et 3 en chantier progressif.
Mesurer avant/après avec un `npm run build` (tailles de chunks) et un `explain('executionStats')` sur les requêtes de
B1, B2 et B5.
