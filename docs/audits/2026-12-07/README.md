# Audit multi-domaines Venio — 7 décembre 2026

Dix audits en lecture seule du code (aucun build, test ni appel à la prod — `node_modules` absent du worktree). Les constats citent `fichier:ligne` ; ceux marqués « à confirmer » doivent être vérifiés en production.

| Domaine | Rapport | Volume |
| --- | --- | --- |
| Sécurité | [securite.md](securite.md) | 25 (0 critique, 4 hautes, 10 moyennes, 11 basses) |
| Parcours utilisateurs | [parcours-utilisateurs.md](parcours-utilisateurs.md) | 79 (12 bloquants, 41 gênants, 26 mineurs) |
| Centre de contrôle admin | [centre-de-controle.md](centre-de-controle.md) | 40+ |
| Options et réglages | [options-reglages.md](options-reglages.md) | 23 |
| RGPD et données | [rgpd-donnees.md](rgpd-donnees.md) | 22 (6 élevés) |
| Fiabilité, qualité, exploitation | [fiabilite-qualite.md](fiabilite-qualite.md) | métriques + top 5 |
| UX | [ux.md](ux.md) | 38 (9 forts) |
| UI / design system | [ui.md](ui.md) | 26 |
| Accessibilité | [accessibilite.md](accessibilite.md) | 32 (4 bloquants) — AA non atteint |
| Performance | [performance.md](performance.md) | 24 |

## Thèmes transverses (constats confirmés par plusieurs audits)

1. **Escalade de privilèges et RBAC incohérent** — sécurité, centre de contrôle, parcours.
   - Un `ADMIN` peut changer le mot de passe du `SUPER_ADMIN` (`backend/src/routes/admin/admins.ts:217`).
   - Stagiaires/alternants créés en `ADMIN` (29 permissions) au lieu de `STAGIAIRE` (`routes/admin/members.ts:108`, `interns/core.ts:490`).
   - Scope agent `write:users` capable de créer un `SUPER_ADMIN` (`routes/agent/users.ts:107-200`).
   - `customPermissions` envoyé par `AdminEdit` et ignoré par le back (`AdminEdit.tsx:193`, `admins.ts:294-301`).
   - Lectures sans permission (dashboard CRM, e-mails clients, fiches stagiaires) ; `internalNotes` et budget exposés à l'espace client (`routes/projects.ts:25,90`).
2. **Sauvegardes probablement inopérantes** — fiabilité, sécurité, performance. `mongodump` absent de l'image, dossier non monté, échec journalisé `SUCCESS`, URI MongoDB renvoyée dans l'erreur, `execSync` qui gèle l'event loop (`backend/src/lib/backup.ts:40-52`). **À vérifier en prod en premier.**
3. **Liens et e-mails cassés** — parcours, options. Routes inexistantes dans les e-mails et notifications (`/login`, `/projects/:id`, `/admin/profile`, `/admin/users`, `/espace-client/projects/:id`), lien de facture sous `/admin`, sept variables d'URL avec repli `localhost`. → un module unique de liens testé contre `src/App.tsx` + une seule `PUBLIC_APP_URL`.
4. **Pipeline d'e-mails sans point central** — options, parcours, RGPD. Préférence « Email » jamais lue, devis envoyé sans e-mail, client converti depuis le CRM sans e-mail d'activation, langue du compte ignorée, garde B2C/consentement absente des séquences de prospection. → un répartiteur d'envoi unique.
5. **Sécurité du compte** — sécurité, options. MFA inactive tant que `MFA_ENABLED=false`, pas de limite d'essais TOTP, changement d'e-mail sans réauthentification (même en impersonation), abonnements push conservés après déconnexion, aucune vue « sessions et appareils ».
6. **Dialogues, modales et feedback** — UX, UI, accessibilité. ~30 `confirm()` natifs, 22 calques de modale, 5 toasts maison, `useModalA11y` utilisé 2-3 fois sur ~40 modales, suppressions et e-mailing groupé sans confirmation, modales de secret qui se ferment au clic extérieur. → composants `Modal`/`ConfirmDialog`/`Toast` uniques.
7. **Automatisations invisibles et fragiles** — centre de contrôle, fiabilité, parcours. 54 jobs sans écran, verrou posé en `SUCCESS` avant exécution, heure UTC au lieu d'Europe/Paris, rappels de tâches qui lisent `assignedTo` au lieu de `assignee`, 40 jobs sans test, aucun arrêt propre.
8. **Chiffres de pilotage faux** — centre de contrôle. Trois définitions du CA, « CA facturé » sur tout l'historique, objectif 60 000 € en dur, voyants Backup/Qualiopi figés, KPI CA inatteignable pour les non-super-admins.
9. **Conformité** — RGPD. Politique de confidentialité très en retard sur la réalité (prospection, appels transcrits, IA, Stripe, Sentry, beta, mobile), purge CRM en simulation, suppression de lead sans cascade, numérotation de factures à trous possibles.
10. **Design system absent dans les faits** — UI, accessibilité, performance. 0 taille de police tokenisée, 1 400+ couleurs en dur, 3 341 styles inline, règle globale `* { position: relative; z-index: 1; isolation: isolate }` (`src/App.css:2-6`), contrastes insuffisants sur ~10 tokens, CSS admin chargé sur le site public.

## Plan d'action proposé

**Lot 0 — vérifications prod (immédiat, sans code)** : les sauvegardes existent-elles réellement ? valeur de `MFA_ENABLED` ; port 3000 exposé directement ? identifiants dans `MONGODB_URI`.

**Lot 1 — sécurité et intégrité (petits correctifs, fort impact)** : thème 1 complet, sauvegarde (installation `mongodump`, volume, échec réel, URI masquée, `spawn` asynchrone), rate limit TOTP, réauthentification au changement d'e-mail, retrait de `internalNotes`/budget côté client, chiffrement du coffre d'outils via l'API agent, liens secrets hors des logs.

**Lot 2 — parcours cassés** : module de liens, e-mails devis/activation, lien facture, normalisation d'e-mail unifiée, jobs de rappel (`assignee`), route « Terminer » de la boîte de réception, liens beta après prolongation, `returnTo` sur session expirée, `UX-01` (annuler un rejet le rejette quand même).

**Lot 3 — fiabilité et pilotage** : arrêt propre + verrou d'automatisation, fuseau Europe/Paris, Sentry obligatoire, `catch` muets → `next(err)`, écran automatisations/sauvegardes, chiffres du dashboard, journal d'audit filtrable et exportable, index Mongo manquants, `listConversations`, lectures auth fusionnées.

**Lot 4 — conformité** : réécriture de la politique de confidentialité, garde B2C dans `checkProspectContact`, cascade de suppression des leads, purge activée, numérotation de facture à l'émission ; DPA Anthropic/Twilio à voir avec un juriste.

**Lot 5 — chantiers de fond** : répartiteur d'e-mails, composants de dialogue/feedback uniques et accessibles, échelles de tokens et consolidation CSS, labels de formulaires, alternatives clavier des kanbans, tests e2e des parcours client/paiement/beta.
