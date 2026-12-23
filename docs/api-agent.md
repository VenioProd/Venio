# API Agent Venio — Spec V1

API REST de pilotage de Venio par des agents externes (Kuro, intégrations tierces). Distincte de l'API d'ingestion comptable HMAC (`/api/external/:sourceSlug/*`) et de l'API admin classique JWT (`/api/admin/*`).

- **Base path** : `/api/v1/agent`
- **Auth** : Bearer token avec scopes purs (PAT). Token indépendant de tout user.
- **Format** : JSON, objets/tableaux directs (pas d'enveloppe `{ data, meta }`).
- **Pagination** : `?page=1&pageSize=50` → `{ items, page, pageSize, total }`. Cap `pageSize=200`.
- **Rate limit** : 120/min par token, configurable (override par token).
- **OpenAPI** : `GET /api/v1/agent/openapi.json` (sans auth).

## Sommaire

1. [Authentification](#1-authentification)
2. [Idempotency](#2-idempotency)
3. [Audit](#3-audit)
4. [Codes d'erreur](#4-codes-derreur)
5. [Pagination & filtrage](#5-pagination--filtrage)
6. [Catalogue des scopes](#6-catalogue-des-scopes)
7. [Catalogue des endpoints](#7-catalogue-des-endpoints)
8. [Gestion des tokens (admin)](#8-gestion-des-tokens-admin)
9. [Plan d'implémentation](#9-plan-dimpl%C3%A9mentation)

---

## 1. Authentification

Chaque requête doit présenter :

```http
Authorization: Bearer vno_pat_<32 caractères base62>
```

Le secret est généré côté serveur à la création (`POST /api/admin/agent-tokens`) et **affiché une seule fois**. Il est stocké en base sous forme :

- `prefix` : `vno_pat_` + 4 caractères discriminants (12 chars total), **en clair**, sert au lookup et à l'affichage UI.
- `tokenHash` : bcrypt du secret entier.

À chaque requête :

1. Parse `Authorization: Bearer …`. Format invalide → `401 INVALID_TOKEN`.
2. `findOne({ prefix, status: 'ACTIVE' })`.
3. `bcrypt.compare(secret, token.tokenHash)`.
4. Vérifier `expiresAt` (si non null).
5. Attacher `req.agentToken`. Update async de `lastUsedAt / lastUsedIp / lastUsedUserAgent`, `$inc: { totalRequests: 1 }`.

### Scopes

Chaque endpoint déclare les scopes requis via `agentRequireScope('read:crm')`. Sémantique :

- `admin:*` octroie tout.
- Sinon, **tous** les scopes déclarés par l'endpoint doivent être présents sur le token.
- `write:X` n'implique pas `read:X` (ils sont indépendants).
- Scope manquant → `403 INSUFFICIENT_SCOPE` avec `{ required, granted }`.

Catalogue figé dans `_middleware/scopes.ts`. La validation à la création de token rejette les scopes hors catalogue.

## 2. Idempotency

`POST`, `PATCH`, `DELETE` doivent inclure `Idempotency-Key` (UUID v4 recommandé). Absent → `400 MISSING_IDEMPOTENCY_KEY`.

Comportement :

- À l'entrée du handler, la clé est **réservée** par insertion atomique (`{ tokenId, key }` unique) : deux requêtes simultanées avec la même clé n'exécutent jamais la mutation deux fois.
- Si la clé existe déjà :
  - même méthode, même endpoint et `requestHash` identique (sha256 du body) → **rejouer** la réponse stockée (mêmes status + body) ; si la première requête n'a pas encore répondu → `409 IDEMPOTENCY_IN_PROGRESS` (`Retry-After: 1`), réessayer avec la même clé.
  - autre méthode ou endpoint, ou `requestHash` différent → `409 IDEMPOTENCY_CONFLICT`.
- Base indisponible pendant ce contrôle → `503 IDEMPOTENCY_UNAVAILABLE` (`Retry-After: 5`), la mutation n'est pas exécutée.
- Sinon : exécuter, stocker `{ status, body }` avec TTL Mongo 24h (`expireAfterSeconds`), puis répondre.
- Réponses porteuses d'un secret (jeton testeur de `POST /beta/campaigns/:id/testers` et `POST /beta/testers/:id/rotate`) : le champ secret est remplacé par `null` avant stockage. Un rejeu renvoie donc `token: null` avec l'en-tête `Idempotency-Replay-Redacted: token` ; le jeton n'est lisible que dans la réponse d'origine (régénérez-le par `rotate` s'il a été perdu).

Modèle séparé `AgentIdempotencyKey` avec index unique `(tokenId, key)`.

## 3. Audit

Toute mutation `2xx` est loggée dans `AuditLog` :

```ts
{
  actor: {
    type: 'AGENT',
    agentTokenId,
    agentTokenName,
    ip,
    userAgent,
  },
  action: '<module>.<verb>',   // ex 'crm.client.create', 'projects.update.delete'
  entityType, entityId,
  summary,
  before, after,                // si applicable, fourni par le handler via res.locals.audit
  metadata: { requestId, idempotencyKey, scopes },
}
```

Les `GET` ne sont **pas** loggés (volume).

L'enum `actor.type` du modèle `AuditLog` est étendu pour inclure `'AGENT'`.

## 4. Codes d'erreur

Format uniforme :

```json
{ "error": "Message lisible", "code": "INSUFFICIENT_SCOPE", "requestId": "req_..." }
```

| HTTP | Code                       | Cas                                          |
|------|----------------------------|----------------------------------------------|
| 400  | `MALFORMED_JSON`           | corps JSON invalide avant authentification   |
| 400  | `MISSING_IDEMPOTENCY_KEY`  | header obligatoire absent sur POST/PATCH/DELETE |
| 400  | `VALIDATION_ERROR`         | body parsé mais champs invalides             |
| 401  | `MISSING_TOKEN`            | Authorization absent ou mal formé            |
| 401  | `INVALID_TOKEN`            | token introuvable / mismatch hash            |
| 401  | `EXPIRED_TOKEN`            | `expiresAt < now`                            |
| 403  | `INSUFFICIENT_SCOPE`       | scope manquant (renvoie `required` + `granted`) |
| 404  | `NOT_FOUND`                | ressource inconnue                           |
| 409  | `IDEMPOTENCY_CONFLICT`     | clé réutilisée sur une autre opération ou avec un body différent |
| 409  | `IDEMPOTENCY_IN_PROGRESS`  | même clé, requête d'origine encore en cours   |
| 503  | `IDEMPOTENCY_UNAVAILABLE`  | contrôle d'idempotence impossible (base)      |
| 422  | `UNPROCESSABLE`            | sémantique invalide (ex : doublon contrainte) |
| 413  | `PAYLOAD_TOO_LARGE`        | corps JSON agent supérieur à 8 MiB           |
| 429  | `RATE_LIMITED`             | quota dépassé (header `Retry-After`)         |
| 500  | `INTERNAL`                 | erreur serveur                               |

## 5. Pagination & filtrage

Toutes les listes :

```http
GET /api/v1/agent/clients?page=1&pageSize=50&q=acme&sort=-createdAt&status=ACTIVE
```

Réponse :

```json
{
  "items": [...],
  "page": 1,
  "pageSize": 50,
  "total": 248
}
```

- `pageSize` capé à 200, défaut 50.
- `q` : recherche full-text si la ressource supporte (cf. catalogue).
- `sort` : `<field>` ou `-<field>` (descendant). Whitelist par ressource.
- Autres filtres dépendent de la ressource (cf. catalogue).

## 6. Catalogue des scopes

| Scope                      | Sens                                   | Notes                  |
|----------------------------|----------------------------------------|------------------------|
| `read:crm` / `write:crm`   | clients, leads, contacts, notes, activities | —                |
| `read:prospecting` / `write:prospecting` | niches, prospects et lots d'agents ; n'approuve et n'envoie aucun message | poste d'agents, voir `docs/PROSPECTION.md` |
| `read:projects` / `write:projects` | projects, sections, items, updates, briefs, templates, internalProjects | — |
| `read:billing` / `write:billing` | devis, factures, avoirs            | —                |
| `read:accounting`          | toute la comptabilité                  | **lecture seule V1**   |
| `read:documents` / `write:documents` | upload, list, download, delete   | —                |
| `read:tasks` / `write:tasks` | tasks + comments + attachments       | —                |
| `read:tickets` / `write:tickets` | internalTickets                    | —                |
| `read:messages` / `write:messages` | admin + client messages          | —                |
| `read:notifications` / `write:notifications` | notifs send/read         | —                |
| `read:calendar` / `write:calendar` | événements                       | —                |
| `read:qualiopi` / `write:qualiopi` | questionnaires, critères, indicateurs | —             |
| `read:interns` / `write:interns` | stagiaires, missions, rapports     | —                |
| `read:toolaccess` / `write:toolaccess` | credentials tiers            | **sensible**     |
| `read:resources` / `write:resources` | ressources entreprise          | —                |
| `read:gestion` / `write:gestion` | tableaux de gestion                | —                |
| `read:arrow` / `write:arrow` | pilotage Arrow uniquement         | —                |
| `read:analytics`           | snapshots, rapports                    | lecture seule    |
| `read:audit`               | AuditLog                               | **lecture seule** (immuable) |
| `read:automations` / `write:automations` / `trigger:automations` | settings + déclenchement | — |
| `read:backup` / `manage:backup` | trigger + restore                  | **très sensible** |
| `read:2fa` / `manage:2fa`  | activer/désactiver 2FA d'un user       | **très sensible** |
| `read:dev` / `write:dev`   | dev tracker (projets, issues) et boîte à idées (suggestions) | — |
| `read:users` / `write:users` | comptes internes sous le rang ADMIN | **sensible** : comptes ADMIN avec `admin:*` seulement, SUPER_ADMIN jamais |
| `admin:*`                  | super-scope (octroie tout)             | tokens master uniquement |

## 7. Catalogue des endpoints

> Le tableau exhaustif des URLs sera tenu à jour dans `backend/src/routes/agent/openapi.json`. Ce qui suit donne la **map module → scopes**.

| Module           | Préfixe                          | Scopes lecture       | Scopes écriture        |
|------------------|----------------------------------|----------------------|------------------------|
| CRM              | `/crm/clients`, `/crm/leads`     | `read:crm`           | `write:crm`            |
| Projets          | `/projects`                      | `read:projects`      | `write:projects`       |
| Billing          | `/billing`                       | `read:billing`       | `write:billing`        |
| Comptabilité     | `/accounting`                    | `read:accounting`    | —                      |
| Documents        | `/documents`                     | `read:documents`     | `write:documents`      |
| Tâches           | `/tasks`                         | `read:tasks`         | `write:tasks`          |
| Tickets          | `/tickets`                       | `read:tickets`       | `write:tickets`        |
| Messages         | `/messages`                      | `read:messages`      | `write:messages`       |
| Notifications    | `/notifications`                 | `read:notifications` | `write:notifications`  |
| Calendrier       | `/calendar`                      | `read:calendar`      | `write:calendar`       |
| Qualiopi         | `/qualiopi`                      | `read:qualiopi`      | `write:qualiopi`       |
| Stagiaires       | `/interns`                       | `read:interns`       | `write:interns`        |
| Tool Access      | `/tool-access`                   | `read:toolaccess`    | `write:toolaccess`     |
| Ressources       | `/resources`                     | `read:resources`     | `write:resources`      |
| Gestion          | `/gestion`                       | `read:gestion`       | `write:gestion`        |
| Arrow (pilotage)  | `/arrow/pilotage`                 | `read:arrow`         | `write:arrow`          |
| Analytics        | `/analytics`                     | `read:analytics`     | —                      |
| Audit            | `/audit`                         | `read:audit`         | —                      |
| Automations      | `/automations`                   | `read:automations`   | `write:automations` + `trigger:automations` |
| Backup           | `/backup`                        | `read:backup`        | `manage:backup`        |
| 2FA              | `/users/:id/2fa`                 | `read:2fa`           | `manage:2fa`           |
| Dev (tracker, idées) | `/dev`                       | `read:dev`           | `write:dev`            |
| Users            | `/users`                         | `read:users`         | `write:users`          |
| Accueil (file d'actions) | `/home/queue`            | un des scopes ci-dessous | —                  |

### Factures : numérotation à l'émission (`/billing`)

La série des factures est continue et sans trou (CGI art. 242 nonies A).

**Brouillon.**

- Une facture créée par `POST /billing` porte un numéro provisoire `BROUILLON-<id>`.
- Un numéro explicite est refusé : `400 NUMBER_ASSIGNED_AT_ISSUE`.
- Un brouillon provisoire se supprime librement.

**Émission.** `POST /billing/:id/issue` attribue le numéro définitif `FAC-NNNN`, dans la même transaction que le passage en `ISSUED`. Elle génère aussi le PDF et l'écriture de vente.

**Mentions obligatoires.** Une mention manquante bloque l'émission : `422 INVOICE_MENTIONS_MISSING`, avec la liste dans `details.missing`. Aucun numéro n'est consommé. Les mentions vérifiées :

- côté agence : raison sociale, forme, adresse, SIRET ou SIREN, TVA ou mention d'exonération, pénalités de retard et indemnité de 40 € ;
- côté client : nom et adresse ;
- échéance ;
- au moins une ligne.

**Facture émise.**

- Elle ne se supprime pas et ne s'annule pas : `409 CREDIT_NOTE_REQUIRED`. On établit un avoir.
- Son numéro ne se modifie jamais.

**Brouillons hérités.** Un brouillon créé avant ce changement porte déjà un `FAC-NNNN`. Il le garde à l'émission. Il ne se supprime pas (`409 NUMBERED_DRAFT`) : on l'annule (`/cancel`) pour qu'il reste dans la série.

Les devis gardent leur numérotation à la création.

### File d'actions de l'accueil (`GET /home/queue`)

Équivalent agent de `GET /api/admin/home/queue` (accueil admin) : une seule
lecture qui agrège ce qui attend une action, triée par score d'urgence. **Aucun
scope dédié** : chaque source est filtrée par le scope de lecture qui la couvre
déjà, et il suffit d'en détenir un pour appeler la route. Sans aucun de ces
scopes : `403 INSUFFICIENT_SCOPE` (`details.anyOf: true`, `details.required` liste
les scopes acceptés).

| Source (`kind`) | Contenu | Scope |
|---|---|---|
| `task` | Tâches projet en retard (échéance avant aujourd'hui, ni `TERMINE` ni `VALIDE`) | `read:tasks` |
| `ticket` | Tickets internes `OUVERT` / `EN_COURS` ; SLA de prise en charge 4 h (`URGENTE`, `HAUTE`) ou 24 h (`NORMALE`), comme l'alerte `ticket.sla_breach_alert` | `read:tickets` |
| `request` | Demandes clients `SOUMISE` (à qualifier) ou `A_CHIFFRER` | `read:projects` |
| `crm` | Leads ouverts dont la prochaine action (`nextActionAt`) est échue ou du jour | `read:crm` |
| `dev` | Issues dev `IN_REVIEW` | `read:dev` |
| `decision` | Décisions `PENDING` | `admin:*` (aucune route agent n'expose les décisions) |

Query : `limit` (défaut 50, max 200 ; les compteurs portent sur la totalité).

```json
{
  "items": [{
    "id": "ticket:<ObjectId>", "kind": "ticket", "sourceId": "<ObjectId>",
    "title": "Paiement indisponible", "subtitle": "Théo L.", "priority": "URGENT",
    "status": "OUVERT", "dueAt": null, "slaDueAt": "2026-11-01T09:00:00.000Z",
    "overdue": true, "dueToday": false, "createdAt": "…", "score": 95,
    "link": "/admin/demandes/equipe", "actions": [], "meta": { "category": "PROBLEME" }
  }],
  "counts": { "all": 9, "decision": 0, "task": 3, "ticket": 2, "request": 1, "crm": 2, "dev": 1 },
  "overdue": 3, "dueToday": 4,
  "kinds": ["task", "ticket", "request", "crm", "dev"],
  "generatedAt": "…"
}
```

- `priority` est normalisée (`LOW` / `NORMAL` / `HIGH` / `URGENT`) ; `status` reste le statut d'origine.
- Score 0–100 : base par type, + priorité, + retard (borné), + échéance du jour ou sous 48 h, + SLA dépassé ou proche. Tri : score, puis échéance, puis ancienneté.
- Un token n'a pas d'utilisateur : la vue est globale (pas de filtre par assigné, pas de tâches personnelles) et `actions` est toujours vide. Pour agir, utiliser les routes d'écriture de chaque module (`PATCH /tasks/:id`, `PATCH /tickets/:id`…).
- Côté interface (session, hors API agent), `GET /api/admin/home/queue` applique les contrôles des routes d'origine : décisions réservées au super-admin, tâches assignées à l'utilisateur (+ ses tâches perso), tickets limités aux siens hors super-admin (`view_tickets`), demandes et projets lisibles (`view_change_requests`), relances qui lui reviennent dans son périmètre CRM (`view_crm`), revue des issues dont il n'est pas l'assigné (`view_dev`). Les actions inline n'y sont proposées que si la route d'écriture les accepterait (`manage_tasks` pour une tâche projet).

### Actions groupées (`/bulk`)

Quatre endpoints appliquent une action à plusieurs ressources en une requête. Ils
exigent le **même scope d'écriture** que les routes unitaires (aucun scope nouveau)
et l'en-tête `Idempotency-Key`, comme toute mutation.

| Endpoint                       | Scope             | Actions                                                  |
|--------------------------------|-------------------|----------------------------------------------------------|
| `POST /tasks/bulk`             | `write:tasks`     | `delete`, `archive`, `unarchive`, `update`               |
| `POST /tickets/bulk`           | `write:tickets`   | `delete`, `archive`, `unarchive`, `update` (`status`)    |
| `POST /documents/bulk`         | `write:documents` | `delete`                                                 |
| `POST /notifications/bulk`     | `write:notifications` | `read`, `unread`, `archive`, `unarchive`, `delete`   |

```http
POST /api/v1/agent/tasks/bulk
Authorization: Bearer vno_pat_...
Idempotency-Key: <uuid>

{ "ids": ["<ObjectId>", "..."], "action": "update",
  "patch": { "status": "EN_COURS", "priority": "HAUTE", "assignee": "<userId>|null", "dueDate": "2026-12-01|null" } }
```

- `ids` : 1 à 200 ObjectId. Un identifiant mal formé refuse toute la requête (`400 VALIDATION_ERROR`) : rien n'est appliqué.
- `patch` : obligatoire pour `update`, interdit sinon ; une clé inconnue est refusée. Tâches : `status`, `priority`, `assignee`, `dueDate` (`null` efface). Tickets : `status` seulement.
- Réponse `200` : `{ "succeeded": ["<id>"], "failed": [{ "id": "<id>", "error": "..." }] }`. Un élément introuvable est reporté dans `failed` sans interrompre le lot : le succès est partiel, jamais tout-ou-rien.
- Mêmes effets de bord que le DELETE / PATCH unitaire de l'API agent (suppression des commentaires de tâche, du fichier d'un document) ; une seule entrée d'audit `AGENT_API_MUTATION` résume le lot (`extra.succeeded`, `extra.failed`).
- Ces routes sont déclarées avant `/:id` ; un rejeu avec la même clé et le même corps renvoie la réponse d'origine, un corps différent donne `409 IDEMPOTENCY_CONFLICT`.

**Notifications** : `POST /notifications/bulk` n'accepte ni `patch` ni autre action que celles du tableau. Comme `PATCH` et `DELETE /notifications/:id` côté agent, il agit sur n'importe quel destinataire (aucune restriction supplémentaire). `archive` / `unarchive` posent ou retirent `archivedAt` ; une notification archivée n'apparaît plus dans la cloche ni dans le compteur de non lues de son destinataire. `GET /notifications` accepte `archived=true|false` pour filtrer. Un `read`/`unread` ne rejoue aucun effet de bord (la route unitaire n'en a pas).

Côté interface admin (JWT, hors API agent), les mêmes actions existent sous
`POST /api/admin/tasks/bulk` et `POST /api/admin/tickets/bulk`, avec les droits
des routes unitaires (`manage_tasks` + accès au projet de chaque tâche ;
`manage_tickets` + SUPER_ADMIN pour les tickets) évalués élément par élément.
Complètent cette liste `POST /api/admin/notifications/bulk` (une notification n'appartient
qu'à son destinataire, même pour un SUPER_ADMIN ; `POST /api/admin/notifications/delete-read`
supprime les lues de l'utilisateur connecté) et `POST /api/admin/decisions/bulk`
(`archive`, `unarchive`, `delete` : l'auteur de la décision ou un SUPER_ADMIN, comme le
`DELETE` unitaire). Les décisions n'ont pas d'API agent, donc pas d'équivalent ici.

La prospection des établissements Arrow utilise désormais les leads du CRM
principal (`/leads`, `project: "ARROW"`), avec `read:crm` / `write:crm`.
Les scopes Arrow restent réservés au pilotage.

### Recette et tickets du Dev Tracker

Chaque dépôt via `POST /beta/scenarios/:id/runs` ou l’espace testeur associe le retour à un ticket du projet de la campagne. `BROKEN` ouvre un bug, `TO_OPTIMIZE` une amélioration et `BLOCKED` une tâche de déblocage. `WORKS` ne crée aucun ticket et ne clôt pas celui des autres testeurs.

Pour une même démarche, le verdict, l’étape et le titre identiques permettent de partager le ticket. Le rapprochement ignore la casse, les accents et les espaces superflus. Sans titre, le texte du retour sert de référence. Si le problème revient après résolution, le ticket repasse à `TODO`. Les tickets archivés ou annulés restent en l’état.

La promotion manuelle `POST /beta/runs/:id/promote` reste disponible pour les anciens retours. Elle renvoie 200 quand un ticket existe déjà et 201 à la création.

Pour rattacher un retour à un ticket déjà identifié, utilisez `POST /beta/runs/:id/link-issue` avec `issueId` et `expectedUpdatedAt` (valeur `updatedAt` du retour lu). Cette opération exige les quatre scopes `read:beta`, `write:beta`, `read:dev` et `write:dev`. Elle ne crée aucun ticket. Le ticket doit être ouvert dans le même projet. Un rejeu vers le même ticket renvoie 200. Un retour modifié, favorable, traité ou lié ailleurs renvoie 409. Les autres démarches rattachées au même ticket restent identifiables lors d’un nouveau signalement.

### Projets du Dev Tracker : archivage

| Méthode + chemin | Scope | Rôle |
|---|---|---|
| `GET /dev/projects` | `read:dev` | Liste paginée. **Les projets archivés sont exclus par défaut** ; `includeArchived=true` les réintègre, `status=ARCHIVED` ne renvoie qu'eux. |
| `GET /dev/projects/:id` | `read:dev` | Détail ; un projet archivé reste consultable. |
| `PATCH /dev/projects/:id` | `write:dev` | `{status: "ACTIVE" \| "ARCHIVED"}` : archive (pose `archivedAt`) ou restaure (`archivedAt: null`). Idempotent. Les tickets ne sont pas modifiés. Tracé dans l'audit (`DEV_PROJECT_ARCHIVED` / `DEV_PROJECT_RESTORED`). `400` pour un autre statut, `404` si le projet n'existe pas. |
| `GET /dev/stats`, `GET /dev/overview` | `read:dev` | Les tickets et compteurs des projets archivés sont exclus par défaut ; `includeArchived=true` les réintègre. `GET /dev/stats?project=<id>` sur un projet archivé reste possible. |

Côté admin, `PATCH /api/admin/dev/projects/:id` (permission `manage_dev`) accepte le même `status`,
et `GET /api/admin/dev/projects|stats|overview` acceptent aussi `includeArchived=true`.

### Roadmap des chantiers

Les chantiers sont indépendants des issues et de la boîte à idées. Leur création ne consomme aucun numéro d’issue.

| Méthode + chemin | Scope | Rôle |
| --- | --- | --- |
| `GET /dev/initiatives` | `read:dev` | Renvoie `items`, le catalogue `models` avec les niveaux de chaque modèle et la liste `efforts`. Filtres facultatifs `project` et `includeArchived=true`. |
| `POST /dev/initiatives` | `write:dev` | Requiert `project` (ID) et `title`. Accepte `description`, `horizon` (`NEXT`, `LATER` par défaut, `EXPLORE`), `recommendedModel` et `reasoningEffort`. |
| `PATCH /dev/initiatives/:id` | `write:dev` | Modifie les champs fournis. Utiliser `archived` pour archiver ou restaurer, et `null` pour retirer une recommandation. |

Pour déclarer le modèle qui crée effectivement un ticket, passer `X-Agent-Model` à la création directe, à la conversion de suggestions ou à la promotion d’un retour de recette. Venio conserve la valeur déclarée dans `createdByModel`. Si elle est absente, le créateur reste inconnu.

Chaque ticket ouvert reçoit deux recommandations indépendantes, une par fournisseur. Les deux choix sont consultables dans `modelRecommendations` sur `GET /dev/issues`. Pour les modifier sur `POST /dev/issues` ou `PATCH /dev/issues/:id`, envoyer les deux couples complets. Le catalogue et les efforts autorisés sont fournis par `GET /dev/initiatives` dans `models`.

```json
{
  "modelRecommendations": {
    "claude": { "recommendedModel": "CLAUDE_OPUS_5_5", "reasoningEffort": "HIGH" },
    "chatgpt": { "recommendedModel": "GPT_6_3_ASTRA", "reasoningEffort": "XHIGH" }
  }
}
```

Un couple absent, un fournisseur incorrect ou un niveau incompatible entraîne une erreur 400. La mise à jour des recommandations seules conserve les consignes, le plan, la vérification, la transmission et le créateur. Elle ne lance aucun agent. Les clients historiques peuvent encore lire `modelRecommendation` et écrire `executionProfile`. L’ancien modèle désigne le fournisseur concerné. L’autre choix est conservé. Si le profil est envoyé, fournir tous ses champs de texte.

### Boîte à idées (suggestions de features)

Scopes inchangés : `read:dev` pour lire, `write:dev` pour écrire. Les tokens
existants y accèdent sans régénération. Une suggestion est distincte d'une issue ;
elle ne devient une `DevIssue` (type `FEATURE`, backlog) qu'à l'acceptation.

| Méthode + chemin | Scope | Rôle |
|---|---|---|
| `GET /dev/suggestions` | `read:dev` | Liste paginée. Filtres `status` (`NEW`/`STUDIED`/`ACCEPTED`/`REJECTED`), `project`, `link` (id lead/client), `q`, `includeArchived`. Tri `sort=impact` (défaut) \| `votes` \| `recent`. |
| `GET /dev/suggestions/:id` | `read:dev` | Détail, historique des statuts inclus. |
| `POST /dev/suggestions` | `write:dev` | Crée (statut `NEW`). Requis : `title`, `problem`. Optionnels : `project`, `link: {kind: "lead"\|"client", ref}`, `requesterName`, `requesterUser`, `amountEur`, `level` (`LOW`/`MEDIUM`/`HIGH`/`CRITICAL`). |
| `PATCH /dev/suggestions/:id` | `write:dev` | Modifie les champs ci-dessus, `status` (`NEW`/`STUDIED`/`REJECTED`), `reason` (obligatoire pour `REJECTED`), `archived`. `ACCEPTED` passe par `/convert`. |
| `POST /dev/suggestions/:id/vote` | `write:dev` | Bascule l'appui de `userId` (requis : un token n'a pas d'utilisateur). |
| `POST /dev/suggestions/:id/convert` | `write:dev` | Crée l'issue. Corps optionnel : `project`, `assignee`. `201` à la création, `200` si l'issue existait déjà (idempotent). |
| `POST /dev/suggestions/bulk` | `write:dev` | `{ids, action}` avec `archive`, `status` (+`status`, `reason`) ou `convert`. Max 100 ids. Réponse `{processed, failed:[{id,error}]}`. La suppression définitive est réservée à l'admin. |
| `POST /dev/issues/bulk` | `write:dev` | `{ids, action}` avec `archive`, `status` (+`status`) ou `assign` (+`assignee`, `null` pour désassigner). Mêmes limites et réponse. |

Le demandeur (`requesterUser`) est notifié à chaque changement de statut, à la
conversion (avec l'identifiant de l'issue) et quand l'issue passe `DONE`. Sans
`requesterName`, le nom du token est utilisé.

### CRM enrichi (vues, actions groupées, règles)

Sous `/api/v1/agent/crm/*`, scopes `read:crm` (GET) et `write:crm` (mutations), sans nouveau scope.

| Endpoint | Rôle |
| -------- | ---- |
| `GET/POST /crm/views`, `PATCH/DELETE /crm/views/:id` | Vues enregistrées (filtres, colonnes, tri, mode ; `PRIVATE`/`TEAM`). |
| `POST /crm/leads/bulk` | `{ ids (≤ 200), action: assign\|status\|tag\|archive\|restore\|delete, payload, confirm }` ; `delete` exige `confirm: true`. Réponse : résultat par lead. |
| `GET /crm/leads/export?columns=&ids=&status=&entity=` | CSV (séparateur `;`, formules neutralisées). Colonne `entity` incluse par défaut. |
| `GET /crm/leads/:id/timeline`, `/tasks`, `/documents` | Fiche lead : échanges + événements + exécutions de règles, tâches, devis et projets liés. |
| `GET/POST /crm/rules`, `GET/PATCH/DELETE /crm/rules/:id`, `GET /crm/rules/catalog` | Règles déclencheur → conditions → actions. |
| `POST /crm/rules/:id/simulate` | Leads concernés aujourd'hui, sans effet (`record: true` consigne des exécutions `SIM`). |
| `GET /crm/rules/runs`, `POST /crm/rules/runs/:id/approve\|reject\|retry` | Journal d'exécution ; validation des e-mails en attente ; relance d'une erreur. |
| `GET /crm/sequences`, `GET /crm/sequences/:id`, `GET /crm/sequences/:id/enrollments?status=&page=&pageSize=`, `GET /crm/leads/:id/sequences` | Séquences d'e-mails (étapes, critères d'arrêt, statistiques) et inscriptions (`read:crm`). |
| `POST /crm/sequences/:id/enroll`, `POST /crm/sequences/:id/unenroll` | `{ leadIds (≤ 200) }` (`write:crm`). Réponse : `enrolled[]` et `refused[] { leadId, reason }` (`NOT_FOUND`, `ANONYMIZED`, `DO_NOT_CONTACT`, `SUPPRESSED`, `NO_EMAIL`, `CLOSED`, `ARCHIVED`, `ENTITY_MISMATCH`, `ALREADY_ENROLLED`). |
| `POST /crm/sequences`, `PATCH/DELETE /crm/sequences/:id` | Créer (toujours `DRAFT`), modifier, activer (`status: ACTIVE`), suspendre, supprimer une séquence : **scope `admin:*` exigé** (403 `CRM_ADMIN_REQUIRED` sinon). |

Garde-fous : une règle créée par l'agent naît en `DRAFT` ; l'activer (`PATCH status: ACTIVE`) exige le scope `admin:*`, et modifier le contenu d'une règle active la remet en `PAUSED`. Les règles `system` ne se suppriment pas. Les leads portent désormais `probability`, `expectedCloseAt`, `tags`, `sourceDetail`, `sector`, `nextActionLabel`, `archivedAt`, `automationPausedAt` (écriture via `PATCH /leads/:id` : `archived`, `automationPaused` booléens). `GET /leads` exclut les leads archivés sauf `?archived=true` et accepte `?tag=`.

**Entité du groupe** : chaque lead porte `entity` (`VENIO`, `CREATIO`, `DECISIO`, `FORMATIO`, `ARROW` ; `VENIO` par défaut), distincte de `project`. Lecture et écriture via `POST /leads` / `PATCH /leads/:id` (valeur hors liste → `400 VALIDATION_ERROR`) ; filtre `GET /leads?entity=`. À la création sans `entity`, un lead `project: "ARROW"` prend `ARROW`, les autres `VENIO`.

**Prospection écoles** (2 déc. 2026) : les leads portent `city` (≤ 120), `schoolGroup` (≤ 120, ex. « IONIS »), `studentCount` (entier ≥ 0 ou `null`), `currentSoftware` (liste de libellés pris dans `CrmSettings.softwareOptions`, dédoublonnés ; hors liste → `400 INVALID_SOFTWARE` avec `details.allowed` ; un logiciel retiré des réglages reste accepté sur un lead qui le porte déjà) et `trialEndsAt` (date ISO ou `null`). Écriture via `POST /leads` / `PATCH /leads/:id` ; `null` efface. Effectif invalide → `400 INVALID_STUDENT_COUNT`, date invalide → `400 INVALID_TRIAL_END`. Filtres `GET /leads?city=&schoolGroup=&software=` (égalité, casse ignorée ; `software` = le lead porte ce logiciel) ; `q` cherche aussi dans la ville et le groupe ; tri `sort=city|schoolGroup|studentCount|trialEndsAt`. L'export CSV accepte les colonnes `city`, `schoolGroup`, `studentCount`, `currentSoftware` (« ; »), `trialEndsAt` et les mêmes filtres.

**Dernier appel** : `lastCallOutcome` (valeur de `CrmSettings.callOutcomes`, ex. `NO_ANSWER`, `VOICEMAIL`, `CALLBACK`, `MEETING_BOOKED`, `NOT_INTERESTED`… ; hors liste → `400 INVALID_CALL_OUTCOME` avec `details.allowed` ; `null` efface) et `lastCallAt` (ISO ; maintenant par défaut quand `lastCallOutcome` est fourni sans date ; date invalide → `400 INVALID_CALL_DATE`). L'écriture pose seulement ces deux champs (couleur de ligne, colonne « Dernier appel ») : aucun appel n'est consigné et l'effet du résultat (statut, relance, ne-pas-appeler) n'est pas appliqué.

```json
POST /api/v1/agent/leads
{
  "company": "École Horizon",
  "project": "ARROW",
  "city": "Lyon",
  "schoolGroup": "IONIS",
  "studentCount": 450,
  "currentSoftware": ["Net-Yparéo", "Moodle"],
  "trialEndsAt": "2027-01-15T00:00:00.000Z",
  "lastCallOutcome": "VOICEMAIL",
  "lastCallAt": "2026-12-02T09:30:00.000Z"
}
```

**Commentaires** : `GET /leads/:id/comments` (`read:crm`, 200 derniers, plus récents d'abord) et `POST /leads/:id/comments` (`write:crm`) `{ content (requis, ≤ 20 000), pinned?, occurredAt? }` → `201 { _id, leadId, content, pinned, occurredAt, createdAt, author }`. Le commentaire s'ajoute à l'historique des échanges du lead (échange `NOTE`, sans auteur côté agent) ; le champ `notes` n'est jamais modifié. Lead anonymisé → `409 LEAD_ANONYMIZED`. La liste admin affiche le dernier commentaire dans la colonne « Commentaire ».

### Comptes internes (`/users`)

`write:users` gère les comptes de rang inférieur à ADMIN : MANAGER, RH,
COMMERCIAL, COMPTABLE, VIEWER, STAGIAIRE. Règles appliquées côté serveur :

| Opération | `write:users` | `write:users` + `admin:*` |
|---|---|---|
| Créer, modifier, supprimer un compte de rang inférieur à ADMIN | oui | oui |
| Créer un ADMIN, promouvoir en ADMIN, modifier ou supprimer un ADMIN | `403 INSUFFICIENT_SCOPE` (`missing: ["admin:*"]`) | oui |
| Accorder `manage_admins` (`grantedPermissions`) | `403 INSUFFICIENT_SCOPE` | oui |
| Créer un SUPER_ADMIN, promouvoir en SUPER_ADMIN | `403 SUPER_ADMIN_PROTECTED` | `403 SUPER_ADMIN_PROTECTED` |
| Modifier un SUPER_ADMIN (mot de passe, rôle, activation, droits, nom) ou le supprimer | `403 SUPER_ADMIN_PROTECTED` | `403 SUPER_ADMIN_PROTECTED` |

`grantedPermissions` et `deniedPermissions` ne retiennent que les permissions du
catalogue (`rbac-matrix.json`) ; toute autre valeur est ignorée. Un compte
SUPER_ADMIN se gère uniquement depuis l'interface, par un super-admin.

## 8. Gestion des tokens (admin)

Routes JWT classiques sous `/api/admin/agent-tokens` :

| Méthode | Path                                  | Effet                                     |
|---------|---------------------------------------|-------------------------------------------|
| GET     | `/api/admin/agent-tokens`             | Liste (sans secrets)                      |
| POST    | `/api/admin/agent-tokens`             | Crée, renvoie le secret **une seule fois**|
| GET     | `/api/admin/agent-tokens/:id`         | Détail                                    |
| PATCH   | `/api/admin/agent-tokens/:id`         | Renomme, change scopes / rateLimit / expiresAt / notes |
| POST    | `/api/admin/agent-tokens/:id/revoke`  | `status=REVOKED`, `revokedAt`, `revokedBy`|

Pas de suppression dure : la révocation suffit (le token reste consultable dans AuditLog).

UI : page `/admin/agents` avec liste + modal de création (révèle le secret avec bouton "Copier" + warning "Ne sera plus affiché") + édition + révocation.

## 9. Plan d'implémentation

Découpage en lots indépendamment mergeables :

1. **Fondations** : modèles `AgentToken` + `AgentIdempotencyKey`, middleware `auth/scopes/idempotency/audit/pagination/errors`, mount `/api/v1/agent`, route `GET /ping`. Tests d'auth/scopes/idempotency/rate-limit.
2. **Admin tokens** : routes `/api/admin/agent-tokens/*` + UI `/admin/agents`. Tests.
3. **CRM** : `agent/crm.ts`. Tests.
4. **Projets** : `agent/projects.ts`. Tests.
5. **Billing + Documents**. Tests.
6. **Tasks + Tickets + Messages + Notifications + Calendar**. Tests.
7. **Comptabilité (read-only)**. Tests.
8. **Qualiopi + Interns + Resources + Gestion + Arrow + Analytics + ToolAccess**. Tests.
9. **Sensibles : Audit (RO), Automations, Backup, 2FA, Users**. Tests.
10. **OpenAPI complet + test de synchronisation routeur ↔ spec**.

L'API est utilisable dès la fin du lot 1 (avec `ping`). Chaque lot suivant ajoute des modules sans casser les précédents.
Une écriture au nom d’un utilisateur hors du périmètre de lecture du projet renvoie 403 `PROJECT_OUT_OF_SCOPE`.
