# Audit des parcours utilisateurs de bout en bout

Date : 7 décembre 2026. Périmètre : front `src/`, back `backend/src/`, tests `e2e/`.

## Méthode et limites

- Audit en lecture seule : aucun code modifié, aucun test lancé, aucun appel à la production. Tout vient de la lecture du code.
- Les parcours 1 et 2 ont été suivis ligne à ligne. Les parcours 3, 4 et 5 ont été relevés par deux lectures déléguées ; leurs constats bloquants ont tous été recontrôlés dans le code, les constats gênants et mineurs seulement par sondage.
- Les valeurs réelles des variables d'environnement de production (`CLIENT_URL`, `FRONTEND_URL`, `ADMIN_LOGIN_URL`, `CORS_ORIGIN`, `PUBLIC_APP_URL`) ne sont pas dans le dépôt : `backend/.env.example` ne documente que `CORS_ORIGIN`. Plusieurs constats de liens dépendent de ces valeurs et le précisent.
- Les comportements qui dépendent de l'ordre d'exécution dans le navigateur (courses) sont signalés « à confirmer par un test e2e ».
- Sévérités : **Bloquant** = le parcours ne peut pas aboutir ou l'utilisateur est envoyé dans une impasse ; **Gênant** = le parcours aboutit avec un contournement ou une perte ; **Mineur** = finition.

## Résumé exécutif

Les fondations sont solides : session en cookie HttpOnly, jetons hachés, anti-énumération, idempotence Stripe, verrouillage des signatures de devis. Les défauts sont ailleurs : **aux jointures entre les écrans, les emails et les notifications**.

1. **Les liens envoyés aux clients mènent à des pages qui n'existent pas.** Email de bienvenue (`/login`), emails de statut et de mise à jour de projet (`/projects/:id`), bouton « Télécharger la facture » (une adresse sous `/admin`), notifications internes (`/admin/team`, `/admin/profile`, `/admin/billing/…`). Aucun test ne confronte ces liens aux routes de `src/App.tsx`.
2. **Le maillon « devis » du parcours prospect est rompu.** L'envoi d'un devis ne déclenche aucun email, et une proposition de devis interactive n'a aucun point d'entrée dans l'espace client hors demande de changement.
3. **Un lead gagné devient un compte client muet** : mot de passe aléatoire jamais communiqué, aucun email de bienvenue.
4. **Les rappels de tâches ne partent pas** : les trois jobs lisent un champ `assignedTo` qui n'existe pas dans le modèle.
5. **La session expirée efface la saisie** et ne ramène jamais à la page d'origine ; l'espace commercial ne gère pas le cas du tout.
6. **Le paiement Stripe réussi ne prévient personne** : ni l'équipe (notification court-circuitée), ni le payeur (aucun accusé côté Venio) ; un événement Stripe à revoir reste silencieux.
7. **La couverture e2e est quasi nulle** : 2 fichiers, dont celui du parcours connecté désactivé par défaut. Aucun parcours authentifié client, aucun paiement, aucun parcours beta.

Décompte : 12 constats bloquants, 41 gênants, 26 mineurs.

---

## 1. Parcours prospect : site public → contact → lead → devis → paiement

### Étapes réelles

1. Le visiteur arrive sur `/contact` (`src/App.tsx:254`) ; la page monte `QualificationForm` (`src/pages/Contact.tsx:37`).
2. Le formulaire en cinq étapes envoie `POST /api/contact` (`src/components/qualification/QualificationForm.tsx:138`, route montée `backend/src/index.ts:404`).
3. Le back valide, limite à 5 envois par 15 minutes (`backend/src/routes/public/contact.ts:27-33`), puis crée le lead ou rattache la demande à la fiche existante (`contact.ts:65-118`).
4. Effets : activité dans la fiche (`contact.ts:127-141`), notification aux super admins vers `/admin/crm` (`contact.ts:143-151`), accusé de réception par email au prospect (`contact.ts:153-155`).
5. L'équipe traite le lead dans le CRM, le passe en `WON`, puis le convertit : `POST /api/admin/crm/leads/:id/convert-to-client` (`backend/src/routes/admin/crm.ts:1018-1040`), qui crée le compte client (`backend/src/lib/crmClientConversion.ts:64-81`).
6. Devis, deux mécanismes distincts :
   - **document de facturation** de type devis, créé depuis la fiche projet (`src/pages/admin/project-detail/index.tsx:362`) puis « envoyé » (`index.tsx:395` → `backend/src/routes/admin/billing.ts:326`) ;
   - **proposition interactive** (questions, options, signature) : `POST /api/admin/quote-proposals/:id/send` (`backend/src/routes/admin/quoteProposals.ts:322`), lue par le client sur `/espace-client/projets/:projectId/propositions/:proposalId` (`src/App.tsx:291`).
7. Le client signe : `POST /api/projects/:projectId/proposals/:id/sign` (`backend/src/routes/client/quotes.ts:237-310`) ; un document de facturation est généré, le créateur du devis est notifié (`quotes.ts:280-287`).
8. Facture : envoi par `POST /api/admin/billing/:id/send`, email avec lien de téléchargement et, si un lien existe, lien de paiement (`billing.ts:346-365`).
9. Paiement : `/payer/:token` (`src/App.tsx:265`) charge la facture (`backend/src/routes/public/pay.ts:13`), puis crée une session Stripe (`pay.ts:20`, `backend/src/lib/stripe/paymentLinks.ts:120-191`).
10. Retour de Stripe sur `/payer/succes` ou `/payer/:token/annulation` (`paymentLinks.ts:140-141`, `src/App.tsx:266-267`).
11. Le webhook `POST /api/stripe/webhook` (`backend/src/routes/stripe.ts:7`) enregistre l'encaissement (`backend/src/lib/stripe/events.ts:32-103`).

### Constats

**Bloquant**

- **P1. L'envoi d'un devis n'envoie rien.** `billing.ts:346` ne déclenche l'email que pour `doc.type === 'INVOICE'`. Pour un devis, seul le statut passe à `SENT`, avec une notification in-app dont le lien `/client/billing/:id` (`billing.ts:373`) ne correspond à aucune route, et que l'espace client n'affiche de toute façon nulle part (voir C7). L'admin voit « envoyé », le prospect ne reçoit rien.
  Recommandation : email « devis disponible » avec lien vers `/espace-client/projets/:id/facturation`.
- **P2. Une proposition de devis envoyée est introuvable dans l'espace client.** Le seul lien du front vers la page de proposition est celui d'une demande de changement (`src/pages/espace-client/ChangeRequestDetail.tsx:210`). `listProposals` existe (`src/services/quotes.ts:9`) mais n'est appelé par aucun écran. À l'envoi, la notification ne part que s'il existe une demande de changement liée (`quoteProposals.ts:353-362`), et aucun email. Pour un nouveau projet, le client ne peut ni voir ni signer son devis.
  Recommandation : bloc « Devis à signer » sur le tableau de bord et la fiche projet, plus un email à l'envoi.
- **P3. Aucun écran admin ne crée de proposition de devis.** Le front n'appelle que `/api/admin/quote-proposals/:id/send` (`src/services/changeRequests.ts:126`). Création, modèles et rattachement au projet (`quoteProposals.ts:57`, `:276`) ne sont accessibles que par l'API.
  Recommandation : décider si la proposition interactive est réservée aux demandes de changement, et le dire dans l'interface.
- **P4. Un lead converti reçoit un compte dont personne ne connaît le mot de passe.** `crmClientConversion.ts:65` hache une valeur aléatoire ; l'automation de bienvenue n'est déclenchée que depuis la création manuelle (`backend/src/routes/admin/clients/crud.ts:166`, seul appelant). Sans adresse, le compte est créé en `client-<id>@placeholder.local` (`crmClientConversion.ts:67`), donc impossible à récupérer par « mot de passe oublié ».
  Recommandation : email d'activation avec lien de définition du mot de passe ; refuser la conversion sans email.
- **P5. Le bouton « Télécharger la facture » de l'email pointe vers l'admin.** `billing.ts:350-353` construit `${ADMIN_LOGIN_URL sans /login}/billing/:id/pdf`. Cette adresse n'est pas une route du front (`src/App.tsx:322-743`) et se trouve derrière la connexion admin. Le client tombe sur l'écran de connexion de l'équipe.
  Recommandation : lien vers `/espace-client/projets/:projectId/facturation`, ou PDF en pièce jointe.

**Gênant**

- **P6. Un paiement Stripe réussi ne notifie pas l'équipe.** `recordMovement` n'envoie « Facture payée » que si `!transactionSession` (`backend/src/lib/projectFinance/payments.ts:330`). Le webhook passe toujours une session (`events.ts:83-96`), donc la notification ne part jamais pour Stripe. Son lien `/admin/billing/:id` (`payments.ts:335`) est par ailleurs une route inexistante.
- **P7. Aucun accusé de paiement côté Venio.** Ni email ni notification au payeur après encaissement (`events.ts:77-102`). La page de succès est générique : pas de numéro de facture, pas de lien vers l'espace client (`src/pages/PaymentPage.tsx:59-64`). Tout repose sur le reçu Stripe, si son envoi est activé.
- **P8. Les événements Stripe « à revoir » restent silencieux.** Une incohérence est rangée en `NEEDS_REVIEW` (`events.ts:249-261`) sans alerte : elle n'apparaît que dans la liste comptable (`backend/src/routes/admin/accounting/stripe.ts:46`). Un client débité dont la facture reste « impayée » peut passer inaperçu.
- **P9. Paiement échoué ou expiré non traité.** `checkout.session.async_payment_failed`, `checkout.session.expired` et `payment_intent.payment_failed` tombent dans la branche `IGNORED` (`events.ts:195`). Ni l'équipe ni le payeur ne sont prévenus d'un échec différé (SEPA).
- **P10. Aucun bouton « Payer » dans l'espace client.** `src/pages/espace-client/Billing.tsx:49-57` liste numéro, type, montant et PDF : ni statut, ni reste dû, ni lien de paiement. Le lien n'existe que dans l'email et côté admin (`src/pages/admin/accounting/projects/InvoicePaymentLink.tsx`).
- **P11. Message technique affiché au payeur.** Si Stripe n'est pas configuré, la page affiche « configurez STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET et PUBLIC_APP_URL » (`backend/src/lib/stripe/client.ts:10-12`, rendu par `PaymentPage.tsx:89`).
- **P12. Facture déjà réglée présentée comme une erreur.** Recharger `/payer/:token` après paiement affiche « Cette facture est soldée » en `role="alert"` (`paymentLinks.ts:36`, `PaymentPage.tsx:89`), sans mise en forme de confirmation. Lien révoqué : même traitement, sans contact proposé (`paymentLinks.ts:106`).
- **P13. Erreur d'envoi du formulaire de contact indifférenciée.** Le `catch` de `QualificationForm.tsx:145-146` affiche le même message pour un 429 (limite de 5 envois), un 400 et une panne ; le message du serveur (`contact.ts:32`) est ignoré.

**Mineur**

- **P14.** L'accusé de réception du contact est envoyé sans attendre ; un échec est seulement journalisé (`contact.ts:153-155`). Le prospect lit « bien reçu » dans tous les cas, ce qui est exact, mais ne saura pas que l'email n'est pas parti.
- **P15.** La notification « Nouveau contact site » pointe vers `/admin/crm` et non vers la fiche du lead, alors que `leadId` est dans les métadonnées (`contact.ts:149-150`).
- **P16.** Questionnaire public : toute erreur de chargement devient « introuvable » (`src/pages/PublicQuestionnaire.tsx:38-39`) ; aucun accusé par email au répondant (`backend/src/routes/public/questionnaire.ts:78-86`).
- **P17.** Adresses de contact incohérentes : `contact@venio.paris` sur la page contact (`src/pages/Contact.tsx:39`), `contact@venio.fr` dans l'espace client (`src/components/ClientSidebar.tsx:103`), `https://app.venio.fr` par défaut dans l'email de bienvenue (`backend/src/automation/jobs/onboardingClientWelcome.ts:44`).

### Recommandations

1. Écrire un module unique de construction des liens (client, admin, paiement) et un test qui vérifie chaque lien contre les routes de `App.tsx`.
2. Fermer la boucle devis : email à l'envoi, entrée dans l'espace client, email de confirmation après signature.
3. Fermer la boucle paiement : notification équipe sur encaissement Stripe et sur `NEEDS_REVIEW`, accusé au payeur, statut et bouton « Payer » dans la facturation client.

---

## 2. Parcours client : compte → connexion → espace client → mot de passe oublié → déconnexion

### Étapes réelles

1. Création du compte par un admin : `/admin/comptes-clients/nouveau` → `POST /api/admin/clients` (`backend/src/routes/admin/clients/crud.ts:98-201`). Le mot de passe est saisi par l'admin et affiché une fois (`src/pages/admin/ClientAccountNew.tsx:93-103`).
2. Email de bienvenue par automation, sans mot de passe (`onboardingClientWelcome.ts:44-52`).
3. Connexion sur `/espace-client/login` (`src/App.tsx:270`) → `POST /api/auth/login` (`backend/src/routes/auth.ts:96-150`). Compte inactif ou archivé : 403 avec message (`backend/src/lib/loginCredentials.ts:69-75`). 2FA éventuelle en second temps (`src/pages/espace-client/Login.tsx:65-68`).
4. Redirection : `/espace-client`, ou `/espace-client/securite?renforcer=1` si le mot de passe est trop faible (`Login.tsx:47-57`).
5. Espace client sous `ProtectedRoute role="CLIENT"` (`src/App.tsx:272-293`) : tableau de bord, documents, fichiers, demandes, fiche projet, facturation.
6. Messages : `POST /api/projects/:projectId/messages` (`backend/src/routes/client/messages.ts:37-85`).
7. Invitation d'un collaborateur : le propriétaire génère un lien (`backend/src/routes/client/collaboration.ts:129-152`) ; l'invité ouvre `/espace-client/invitation#<jeton>` (`src/pages/espace-client/ProjectInvitationAccept.tsx:13-24`) puis `POST /api/projects/invitations/accept` (`collaboration.ts:193-270`).
8. Mot de passe oublié : `POST /api/auth/forgot-password` (`auth.ts:417-448`) → email avec `/espace-client/login?reset=<jeton>` → `POST /api/auth/reset-password` (`auth.ts:451-499`), jeton à usage unique valable 1 h.
9. Déconnexion : `POST /api/auth/logout` (`auth.ts:227-243`) puis `/espace-client/login` (`ClientSidebar.tsx:75-76`).

### Constats

**Bloquant**

- **C1. Le lien de l'email de bienvenue mène à une page 404.** `onboardingClientWelcome.ts:44` et les identifiants copiés par l'admin (`ClientAccountNew.tsx:98`, `src/pages/admin/client-detail/index.tsx:110`) pointent vers `/login`. La seule route de connexion client est `/espace-client/login` (`App.tsx:270`). Premier contact du client avec l'outil : « page introuvable ».
- **C2. Les emails de suivi de projet pointent vers `/projects/:id`.** `backend/src/routes/admin/projects/core.ts:388-389` et `:512-519` construisent `${CLIENT_URL}/projects/:id` ; la route réelle est `/espace-client/projets/:id` (`App.tsx:290`). Les emails de changement de statut, de démarrage, de fin et de mise à jour sont concernés.
- **C3. Une adresse Gmail à points ou à `+suffixe` ne peut pas se connecter.** La création passe par `.normalizeEmail()` (`clients/crud.ts:103`, `:246`), qui retire par défaut les points et les sous-adresses Gmail ; la connexion et le mot de passe oublié ne font que minuscules et `trim` (`loginCredentials.ts:56`, `auth.ts:428`). L'adresse stockée diffère de celle que le client saisit. À confirmer par un test : le comportement décrit est celui par défaut d'express-validator.
  Recommandation : même fonction de normalisation à la création, à la connexion et à la réinitialisation.

**Gênant**

- **C4. Session expirée en cours de saisie : tout est perdu.** Sur un 401, `src/lib/api.ts:26-30` recharge la page vers la connexion, sans `returnTo` ni conservation du formulaire. `src/pages/espace-client/ChangeRequestNew.tsx` n'a aucun brouillon. Après reconnexion, le client arrive sur le tableau de bord (`Login.tsx:56`) : `ProtectedRoute` ne mémorise pas la destination (`src/components/ProtectedRoute.tsx:21-23`), donc les liens profonds des emails sont perdus aussi.
- **C5. Le retour vers l'invitation est probablement perdu pour un invité non connecté.** Sur `/espace-client/invitation`, la vérification de session répond 401 et `api.ts:28-29` lance un rechargement vers `/espace-client/login` sans paramètre, en concurrence avec la redirection prévue `?returnTo=…` (`ProjectInvitationAccept.tsx:88`). Le test unitaire ne voit pas le cas, car il remplace `apiFetch` (`ProjectInvitationAccept.test.tsx:8`). À confirmer par un test e2e.
  Recommandation : exclure `/espace-client/invitation` du rechargement, comme les pages de connexion (`api.ts:25`).
- **C6. Un invité sans compte client est dans une impasse.** L'acceptation exige un compte `CLIENT` existant (`collaboration.ts:205`) ; il n'existe aucune inscription. La page de connexion ne dit pas quoi faire. Le lien est remis au propriétaire, sans email à l'invité (`collaboration.ts:150-152`).
- **C7. Les notifications in-app destinées au client ne s'affichent nulle part.** Aucun composant de notification dans `src/components/ClientShell.tsx` ni `ClientSidebar.tsx`. Leurs liens sont de toute façon faux : `/client/dashboard` (`onboardingClientWelcome.ts:62`), `/client/billing/:id` (`billing.ts:373`), `/client/projects/:id` (`backend/src/routes/admin/projects/items.ts:331`), `/espace-client/projects/:id` (`core.ts:423`, `:593`).
- **C8. Une réponse de l'équipe dans la messagerie projet ne prévient pas le client.** `backend/src/routes/admin/messages.ts:35-73` n'envoie ni email ni notification. Dans l'autre sens, le message du client ne prévient personne sur le moment (`client/messages.ts:78-79`, choix documenté) ; l'équipe n'est alertée qu'au bout de 24 h par le job quotidien (`backend/src/automation/jobs/messagingUnreadAlert.ts:54-58`).
- **C9. Le client reçoit un email « identifiants administrateur ».** L'envoi d'identifiants depuis la fiche client utilise `sendAdminCredentials` (`clients/crud.ts:424`), dont l'objet et le lien visent `/admin/login` (`backend/src/lib/email/templates/auth.ts:24-34`). Un client qui s'y connecte est déconnecté avec une erreur (`src/pages/admin/AdminLogin.tsx:58-62`).
- **C10. Le client n'est pas prévenu de l'ouverture de son projet.** Aucun envoi à la création (`core.ts:224-318`) ; l'email de démarrage ne part que sur le passage `EN_ATTENTE` → `EN_COURS` (`core.ts:401`), alors que le formulaire crée par défaut en `EN_COURS` (`src/pages/admin/project-form/index.tsx:32`).
- **C11. Les échecs d'envoi d'email sont invisibles.** Les fonctions d'envoi renvoient `{ sent: false }` sans erreur et le résultat est ignoré (`onboardingClientWelcome.ts:47-53`, `core.ts:391`, `:513`, `:581`, `billing.ts:356-364`). Sans SMTP, aucun email client ne part et personne ne le voit.

**Mineur**

- **C12.** Compte désactivé pendant une session : la requête suivante répond 401 (`backend/src/lib/session.ts:119-140`) et le client est renvoyé à la connexion sans explication. Le message « accès désactivé » n'apparaît qu'à la tentative suivante.
- **C13.** Mot de passe oublié pour un compte inactif : réponse identique et aucun email (`auth.ts:429`). C'est voulu contre l'énumération, mais le client attend un email qui n'arrivera pas ; l'indiquer dans le texte (« si votre compte est actif »).
- **C14.** Aucun email « votre mot de passe a été modifié » après réinitialisation (`auth.ts:478-494`).
- **C15.** Le lien de réinitialisation est construit sur `CORS_ORIGIN` (`auth.ts:432`) : si cette variable contient un jour plusieurs origines, le lien est cassé.
- **C16.** Mot de passe à renforcer et retour d'invitation simultanés : le `returnTo` est abandonné (`Login.tsx:52-55`).
- **C17.** Après changement de mot de passe, l'appel de déconnexion reçoit un 401 et le rechargement d'`api.ts` peut devancer la redirection avec `?passwordChanged=1` (`src/pages/account/AccountSecurity.tsx:71-72`). Le message de confirmation est probablement perdu (à confirmer).
- **C18.** La page de facturation n'a ni lien de retour, ni statut de paiement (`Billing.tsx:42-60`).

### Recommandations

1. Corriger les trois familles de liens (`/login`, `/projects/:id`, `/client/...`) et documenter `CLIENT_URL` dans `backend/.env.example`.
2. Ajouter `returnTo` à la redirection sur 401 et dans `ProtectedRoute`, avec une liste blanche de chemins internes.
3. Soit afficher les notifications dans l'espace client, soit cesser de les créer et envoyer des emails à la place.
4. Email au client quand l'équipe répond dans la messagerie projet.

---

## 3. Parcours admin / équipe : connexion → client → projet → membre → tâches → livraison

### Étapes réelles

1. Connexion sur `/admin/login` (`App.tsx:322`) : `POST /api/auth/login`, 2FA éventuelle par `POST /api/auth/mfa/verify` (`auth.ts:153-221`).
2. Redirection (`src/pages/admin/AdminLogin.tsx:49-65`) : enrôlement 2FA → `/admin/mfa-setup` ; commercial externe → `/commercial` ; rôle non admin → déconnexion avec erreur ; sinon `/admin`.
3. Gardes : `ProtectedRoute` (`App.tsx:326`, `:334`) et `RequirePermission`, qui renvoie vers `/admin` sans message (`src/components/RequirePermission.tsx:22-24`).
4. Compte client : voir parcours 2, étape 1.
5. Projet : `/admin/projets/nouveau` (`App.tsx:438`, permission `EDIT_PROJECTS`) → `POST /api/admin/projects` (`core.ts:224-318`) → retour sur la fiche (`project-form/index.tsx:178`).
6. Ajout d'un membre, **deux parcours concurrents** :
   - page « ajout membre » `AdminNew` sur `/admin/comptes-admin/nouveau` (`App.tsx:413`, permission `MANAGE_ADMINS`) → `POST /api/admin/admins` (`backend/src/routes/admin/admins.ts:46-144`). Aucun email automatique ; écran final avec « copier » ou « envoyer par email » (`src/pages/admin/AdminNew.tsx:155-170`, `admins.ts:398-425`) ;
   - assistant `MemberWizard` sur `/admin/equipe/membres` (`src/pages/admin/intern-list/MemberWizard.tsx:145`) → `POST /api/admin/members` (`backend/src/routes/admin/members.ts:45-180`). Mot de passe généré côté serveur et jamais affiché (`members.ts:104`), email envoyé sauf décoche (`members.ts:145-149`).
7. Tâches : onglet de la fiche projet (`src/pages/admin/project-detail/index.tsx:534`) → `/api/admin/projects/:projectId/tasks` (`backend/src/routes/admin/tasks/crud.ts`). L'assignation notifie par email et in-app (`crud.ts:97-117`).
8. Rappels quotidiens : échéances, escalade, non assignées (`backend/src/automation/jobs/task*.ts`).
9. Livraison : dépôt de document → email et notification au client (`core.ts:579-595`) ; livrable visible → automation (`backend/src/routes/admin/projects/items.ts:317`) ; changement de statut → email et checklist de clôture interne (`core.ts:391-434`).

### Constats

**Bloquant**

- **A1. Les rappels de tâches lisent un champ inexistant.** Le modèle porte `assignee` (`backend/src/models/Task.ts:19`) ; les jobs filtrent et peuplent `assignedTo` (`taskDeadlineReminders.ts:41-43`, `taskOverdueEscalation.ts:44`, `taskUnassignedAlert.ts:35`, `:58`). Conséquences : aucun rappel d'échéance, escalade sans destinataire, et l'alerte « non assignées » signale toutes les tâches ouvertes chaque matin.
- **A2. L'ajustement des droits dans la fiche d'un membre n'a aucun effet.** `src/pages/admin/AdminEdit.tsx:125-127` et `:193` lisent et envoient `customPermissions` ; le back ne connaît que `grantedPermissions` et `deniedPermissions` (`admins.ts:294-301`). Les exceptions posées à la création ne s'affichent pas, les modifications sont ignorées, et l'écran annonce un succès. La page d'ajout promet pourtant que les droits restent modifiables depuis la fiche (`src/i18n/fr/projects.ts:427`).
  Même écran : le rôle `PDG` proposé (`AdminEdit.tsx:384`) est refusé par le back (`admins.ts:166`).
- **A3. Les actions sur une tâche depuis la boîte de réception sont cassées.** « Terminer » appelle `POST /api/admin/tasks/:id/done` (`src/components/dashboard/InboxStream.tsx:71`), qui n'existe pas : seule la route groupée est montée (`backend/src/index.ts:411`, `backend/src/routes/admin/tasksBulk.ts:22`). « Ouvrir » mène à `/admin/tasks/:id` (`backend/src/lib/inbox/sources/tasks.ts:31`), route absente.

**Gênant**

- **A4. Politique de mot de passe incohérente sur la page d'ajout de membre.** Le front accepte 6 caractères (`AdminNew.tsx:59`, aide `src/i18n/fr/projects.ts:399`) ; le back en exige 12 (`backend/src/lib/auth/passwordPolicy.ts:10`). L'erreur revient en bandeau général et non sur le champ. Même écart sur la création de compte client (`ClientAccountNew.tsx:29`). `src/lib/passwordPolicy.ts` et `PasswordStrengthMeter` existent déjà et ne sont pas utilisés ici.
- **A5. Deux parcours d'ajout de membre divergents.**
  - Un stagiaire est un rôle `STAGIAIRE` sans fiche de suivi côté `AdminNew` (`src/lib/teamAccess.ts:21`), mais un compte `ADMIN` avec fiche côté assistant (`members.ts:108-112`).
  - L'assistant propose « Super admin » (`src/pages/admin/intern-list/memberKinds.ts:34`), refusé en 409 après trois étapes (`members.ts:74`).
  - Un clic sur le fond de la modale ferme l'assistant et perd la saisie (`MemberWizard.tsx:188`).
- **A6. Identifiants perdus si l'email échoue.** Via l'assistant, le mot de passe temporaire n'est jamais affiché (`members.ts:104-148`) : email en échec ou case décochée, le compte est inutilisable. Le renvoi d'identifiants change le mot de passe et révoque les sessions avant l'envoi (`admins.ts:473-489`) ; il est réservé au super admin (`admins.ts:464`).
- **A7. Notifications internes vers des routes inexistantes.** Les liens sont suivis tels quels (`src/components/admin/NotificationBell.tsx:36`) : `/admin/team` (`admins.ts:134`, `members.ts:158`), `/admin/profile` au lieu de `/admin/profil` (`admins.ts:315`, `backend/src/routes/admin/twoFactor.ts:93`), `/admin/clients/:id` (`clients/crud.ts:181`), `/admin/taches` (`taskUnassignedAlert.ts:92`), `/admin/billing/:id` (`billing.ts:383`, `payments.ts:335`).
- **A8. Lien de réinitialisation expiré : impasse sur la connexion admin.** En mode réinitialisation, « mot de passe oublié » est masqué (`AdminLogin.tsx:160`) et le mode ne se quitte qu'en cas de succès (`AdminLogin.tsx:257`). Il faut retirer `?reset=` de l'adresse à la main.
- **A9. Portefeuille client : fiche inaccessible juste après création.** Un admin non super admin qui choisit un autre responsable (`ClientAccountNew.tsx:124`) obtient un 404 sur « Voir la fiche » (`clients/crud.ts:127`).
- **A10. « Ajouter un projet » renvoie à l'accueil sans message** pour un rôle qui a `MANAGE_CLIENTS` sans `EDIT_PROJECTS` : le lien est toujours affiché (`client-detail/index.tsx:310`), la garde redirige en silence (`App.tsx:438-442`).
- **A11. Formulaire projet fragile.** Bouton de soumission sans état d'envoi (`project-form/index.tsx:253`) : un double clic peut créer deux projets. La liste des clients ne tient pas compte du portefeuille (`backend/src/routes/admin/users.ts:16-29`) : un client proposé peut être refusé à l'envoi (`core.ts:258`).
- **A12. Session expirée : saisie perdue**, comme côté client (C4). `AdminNew`, `ClientAccountNew` et le formulaire projet n'ont pas de brouillon ; après reconnexion, retour à `/admin` (`AdminLogin.tsx:64`).

**Mineur**

- **A13.** Messages serveur en anglais affichés tels quels : `Email already exists` (`admins.ts:67`, `members.ts:100`), `Invalid role` (`admins.ts:72`), `Forbidden` (`admins.ts:75`). Le doublon d'email n'est pas rattaché au champ.
- **A14.** Un membre de l'équipe désactivé lit « Contactez votre chargé de compte » (`loginCredentials.ts:74`), formulé pour un client.
- **A15.** Aucun moyen de désactiver un membre dans l'admin : seule la suppression existe (`admins.ts:389`).
- **A16.** 2FA obligatoire (si activée) : redirection forcée vers `/admin/mfa-setup` à chaque connexion, même pendant le délai de grâce, sans « plus tard » (`auth.ts:88-90`, `AdminLogin.tsx:50-52`).
- **A17.** Avatar : limite réelle 10 Mo (`auth.ts:57`), message « max 2 Mo » (`auth.ts:531`).
- **A18.** « Annuler » du formulaire projet renvoie à `/admin` et non à la fiche client d'origine.
- **A19.** Un livrable rendu visible crée deux notifications (`items.ts:317` et `:326`).

### Recommandations

1. Renommer `assignedTo` en `assignee` dans les trois jobs, avec un test par job.
2. Brancher `AdminEdit` sur `grantedPermissions` / `deniedPermissions` en réutilisant `src/lib/teamAccess.ts`.
3. Garder un seul parcours d'ajout de membre (la page `AdminNew`), ou aligner les deux sur les mêmes règles et le même écran final.
4. Appliquer la politique de 12 caractères côté front, avec l'erreur sur le champ.

---

## 4. Parcours testeur beta : invitation → scénarios → retour

### Étapes réelles

1. L'admin crée une campagne (`src/pages/admin/beta/index.tsx:170-176` → `backend/src/routes/admin/beta/campaigns.ts:74-102`), ses scénarios, puis l'ouvre (`src/pages/admin/beta/CampaignCockpit.tsx:65-70`).
2. Invitation : `POST /campaigns/:id/testers` (`backend/src/routes/admin/beta/testers.ts:73-104`). Jeton haché, lien affiché une fois (`src/pages/admin/beta/TesterPanel.tsx:148-160`). **Aucun email** : l'admin copie le lien.
3. Le testeur ouvre `/beta/:token` (`App.tsx:264`) → `GET /api/beta/:token` (`backend/src/routes/beta/index.ts:71-93`). Tout refus rend le même 404 (`backend/src/lib/beta/testerAuth.ts:17-30`).
4. Verdict par scénario : `POST /:token/scenarios/:id/runs` (`routes/beta/index.ts:96-157`) ; une nouvelle soumission révise le verdict.
5. Captures après le premier envoi (`routes/beta/index.ts:228-292`), fil de discussion (`:193-225`).
6. Tri côté admin (`src/pages/admin/beta/FindingsQueue.tsx`), promotion en issue (`backend/src/lib/beta/promote.ts:81-126`).
7. Issue terminée → retour `FIXED`, scénario `TO_RETEST` (`promote.ts:133-147`).
8. Rapport PDF (`campaigns.ts:180-197`).

### Constats

**Bloquant**

- **B1. Une campagne prolongée ou rouverte laisse les liens morts, sans réparation possible.** L'expiration du testeur est figée à l'invitation (`testers.ts:58`, `:90`). Modifier la date de fin ne touche pas aux testeurs (`campaigns.ts:162`), la rotation ne recalcule pas l'expiration (`testers.ts:140-143`), et réinviter la même adresse est interdit par l'index unique (`backend/src/models/BetaTester.ts:37`). Même impasse après 30 jours sur une campagne sans date de fin.
  Recommandation : dériver l'expiration de la campagne au moment du contrôle, ou la recalculer à la rotation.

**Gênant**

- **B2. Aucun écran ne modifie une campagne après création** : `updateCampaign` ne sert qu'au statut (`CampaignCockpit.tsx:68`). Si la date de fin est dépassée, « Rouvrir » remet le statut en cours mais le contrôle refuse toujours (`testerAuth.ts:30`), et la bannière d'avertissement disparaît (`CampaignCockpit.tsx:116`).
- **B3. La campagne ferme au début du jour de fin.** Le champ date envoie `AAAA-MM-JJ` (`src/pages/admin/beta/index.tsx:230`), lu comme minuit UTC (`backend/src/routes/admin/beta/shared.ts:20-24`) : la coupure tombe vers 1 h ou 2 h du matin à Paris, alors que le testeur lit « se termine le {date} » (`src/pages/beta/index.tsx:133-138`).
- **B4. La boucle « corrigé → à retester » ne se ferme pas par l'API agent.** `applyIssueResolutionToBetaRuns` n'est appelé que depuis l'admin (`backend/src/routes/admin/dev/issues.ts:300`, `backend/src/lib/dev/suggestions.ts:459`) ; le `PATCH` agent change le statut sans cet effet (`backend/src/routes/agent/dev.ts:408-411`). Cela contredit `AGENTS.md`.
- **B5. Le jeton testeur est écrit en clair dans les journaux serveur.** Le masquage couvre `/payer/…` et `/api/public/pay/…` mais pas `/beta/…` ni `/api/beta/…` (`backend/src/index.ts:262-264`).
- **B6. Pas d'email d'invitation, et le lien se perd facilement.** Le lien n'existe que dans l'état local du panneau (`TesterPanel.tsx:28`), perdu au changement d'onglet (`CampaignCockpit.tsx:141`) ; « Copier » ne confirme rien (`TesterPanel.tsx:154`).
- **B7. « Nouveau lien » agit sans confirmation** : un clic invalide le lien en service (`TesterPanel.tsx:125-129`) et réactive en silence un testeur révoqué (`testers.ts:142`).
- **B8. L'admin ne voit pas qu'un lien est expiré** : `expiresAt` n'est pas affiché (`TesterPanel.tsx:110-119`).
- **B9. Toute erreur de chargement devient « lien plus valable ».** Le `catch` de `src/pages/beta/index.tsx:35-38` ne distingue pas panne réseau, 429 ou 500, et n'offre pas de « Réessayer ». Le rechargement après chaque envoi (`index.tsx:162`) peut remplacer la page par cet écran alors que le verdict est enregistré.
- **B10. Capture impossible avant le premier envoi, et rejet silencieux** : un collage ou un glisser-déposer est ignoré sans message (`src/pages/beta/ScenarioCard.tsx:93`).
- **B11. Fichier de plus de 8 Mo : erreur 500 générique.** L'erreur de taille (`backend/src/lib/beta/uploads.ts:76-79`) n'est pas interceptée par la route (`routes/beta/index.ts:230`) et finit dans le gestionnaire global (`backend/src/index.ts:568-581`).
- **B12. Le brouillon n'est restauré qu'à moitié** : titre et texte reviennent mais restent masqués tant que le verdict n'est pas recliqué (`ScenarioCard.tsx:63-68`, `:134`) ; gravité et étape ne sont jamais conservées.
- **B13. Le testeur n'est prévenu de rien** : ni accusé, ni réponse de l'équipe (`backend/src/routes/admin/beta/runs.ts:177-184`), ni demande de nouveau test (`promote.ts:141`).
- **B14. L'équipe n'est prévenue que des retours « cassé » et « bloquant » cumulés** (`backend/src/lib/beta/notify.ts:14`) : un verdict `BLOCKED`, un message de testeur ou un nouveau test négatif ne déclenchent rien.
- **B15. Un nouveau test négatif reste lié à l'issue fermée** : le retour repasse en `OPEN` (`routes/beta/index.ts:138`) mais l'issue n'est pas rouverte et le bouton de promotion est masqué (`FindingsQueue.tsx:156`).
- **B16. Limite de débit par adresse IP** (`routes/beta/index.ts:34-40`) : plusieurs testeurs dans les mêmes locaux partagent le quota, et le 429 retombe sur B9.

**Mineur**

- **B17.** Le filtre admin par verdict ignore `BLOCKED` (`runs.ts:38`).
- **B18.** Aucun champ obligatoire pour un verdict « cassé » (`ScenarioCard.tsx:368-369`, `routes/beta/index.ts:127-128`).
- **B19.** Double envoi simultané du premier verdict : erreur de doublon rendue en 500 (`routes/beta/index.ts:132-146`).
- **B20.** Impossible de supprimer une capture (aucune route de suppression).
- **B21.** La clé de brouillon repose sur le nom du testeur (`src/pages/beta/index.tsx:52`) : collision possible entre homonymes.
- **B22.** Mobile : champs en 15 px (`src/pages/beta/BetaTester.css:442`, zoom automatique sur iOS), aide qui parle de Ctrl+V (`src/i18n/fr/beta.ts:77`), erreurs sans `role="alert"` (`ScenarioCard.tsx:366`).

### Recommandations

1. Corriger l'expiration des liens (B1) et ajouter l'édition de campagne (B2, B3).
2. Email d'invitation et de demande de nouveau test.
3. Distinguer le 404 des autres erreurs côté testeur, avec « Réessayer ».
4. Masquer le jeton beta dans les journaux, comme les jetons de paiement.

---

## 5. Autres parcours : commercial externe et mobile

### Commercial externe

1. Connexion par `/admin/login`, redirection vers `/commercial` (`AdminLogin.tsx:54-56`).
2. Garde front `role="COMMERCIAL_EXTERNE"` (`App.tsx:299`) ; garde back en liste blanche (`backend/src/middleware/auth.ts:74-85`, `backend/src/routes/commercial/index.ts:49-50`).
3. Onglets tous routés (`src/pages/commercial/CommercialSpace.tsx:8-14`, `App.tsx:304-319`).
4. Déconnexion vers `/admin/login` (`CommercialSpace.tsx:28-29`).

Constats :

- **Gênant, X1. Session expirée non gérée sous `/commercial`.** `api.ts:26-30` ne traite que `/admin` et `/espace-client` : le commercial reste sur une page en erreur, en plein appel téléphonique, jusqu'au rechargement manuel.
- **Mineur, X2.** Le commercial externe se connecte sur une page intitulée pour l'administration, et son lien de réinitialisation y renvoie (`auth.ts:433`).

### Mobile (application native)

1. `POST /api/auth/mobile/login` (`backend/src/routes/mobileAuth.ts:40-125`), réservé aux rôles admin (`backend/src/lib/mobileAuth.ts:25-27`).
2. Rafraîchissement avec rotation et détection de réutilisation (`mobileAuth.ts:128-148`) ; compte inactif → 401 (`lib/mobileAuth.ts:119-125`).
3. Déconnexion toujours en 204 (`mobileAuth.ts:152-169`).

Ce parcours est cohérent. Un seul constat :

- **Mineur, X3.** Le 403 « compte désactivé » n'a pas de `code` (`loginCredentials.ts:71-75`), contrairement aux autres erreurs de l'application mobile (`mobileAuth.ts:64`, `:72`).

---

## Parcours non couverts par les tests e2e

État des lieux : `e2e/public-site.spec.ts` (accueil à plusieurs largeurs, formulaire de qualification, une redirection d'ancienne adresse) et `e2e/connected-crm.spec.ts` (connexion admin et table des leads, désactivé sans `VENIO_E2E_CONNECTED=1`, `connected-crm.spec.ts:4`).

| Parcours | e2e | Tests unitaires ou d'intégration existants | Manque principal |
| --- | --- | --- | --- |
| Formulaire de contact → lead | Oui (front seul) | — | Création réelle du lead, erreur 429 |
| Questionnaire public | Non | — | Chargement, envoi, lien désactivé |
| Lead gagné → compte client → première connexion | Non | — | Toute la chaîne (P4) |
| Devis : envoi → consultation → signature | Non | `QuoteProposal.test.tsx` | Découverte du devis par le client (P1, P2) |
| Facture → lien de paiement → Stripe → retour | Non | — | Page `/payer`, lien révoqué, facture soldée, annulation |
| Connexion client, 2FA, compte désactivé | Non | `Login.test.tsx`, `auth-hardening` (back) | Liens des emails, redirections |
| Mot de passe oublié → réinitialisation | Non | `auth-hardening` (back) | Lien expiré côté écran |
| Espace client : documents, fichiers, messages, demandes | Non | `Documents.test.tsx`, `Dashboard.test.tsx`, `ChangeRequestNew.test.tsx` | Session expirée en cours de saisie |
| Invitation de collaborateur | Non | `ProjectInvitationAccept.test.tsx` (API simulée) | Invité non connecté (C5), invité sans compte (C6) |
| Connexion admin | Partiel (désactivé par défaut) | `AdminLogin.test.tsx` | Gardes par permission, lien expiré |
| Création client et projet | Non | `ClientAccountList.test.tsx` | `POST /api/admin/clients`, cas Gmail (C3) |
| Ajout d'un membre | Non | `AdminNew.test.tsx` (8), `MemberWizard.test.tsx` (4), `admin-create-member` (back) | Longueur du mot de passe, doublon, envoi d'identifiants, `AdminEdit` |
| Tâches et rappels | Non | — | Les trois jobs de tâches (A1) |
| Livraison au client | Non | `project-documents` (back) | Liens des emails (C2) |
| Testeur beta | Non | Back très couvert (`beta-*.test.ts`), `ScenarioTable.test.tsx` | `src/pages/beta/index.tsx`, `ScenarioCard.tsx`, expiration après prolongation (B1) |
| Commercial externe | Non | `external-sales` (back), tests du poste d'appel | Connexion, session expirée (X1) |
| Mobile | Sans objet | `mobile-auth` (back) | — |
| Cohérence des liens (emails, notifications) avec les routes | Non | Aucun | Test transversal (C1, C2, C7, P5, A3, A7) |

---

## Top 5 des actions

1. **Réparer tous les liens sortants et les verrouiller par un test.** Un module unique de liens (client, admin, paiement) et un test qui vérifie chaque lien d'email et de notification contre les routes de `src/App.tsx`. Corrige C1, C2, P5, C7, A7, A3 (« Ouvrir »).
2. **Fermer la boucle devis → signature → facture → paiement.** Email à l'envoi d'un devis, entrée « devis à signer » dans l'espace client, bouton « Payer » et statut dans la facturation, notification équipe et accusé payeur sur encaissement Stripe, alerte sur `NEEDS_REVIEW`. Corrige P1, P2, P6, P7, P8, P10.
3. **Donner un vrai accès au client créé depuis le CRM** et unifier la normalisation des emails : email d'activation avec définition du mot de passe, conversion refusée sans adresse, même normalisation partout. Corrige P4, C3, C9.
4. **Corriger les jobs de tâches et la fiche membre.** `assignedTo` → `assignee` ; `AdminEdit` branché sur les vrais champs de droits ; politique de mot de passe de 12 caractères côté front ; un seul parcours d'ajout de membre. Corrige A1, A2, A4, A5.
5. **Gérer la session expirée et poser un socle e2e.** `returnTo` sur 401 et dans `ProtectedRoute`, prise en charge de `/commercial` et de `/espace-client/invitation`, brouillon local sur les formulaires longs ; puis cinq scénarios Playwright : prospect jusqu'au paiement, première connexion client, ajout d'un membre, testeur beta, mot de passe oublié. Corrige C4, C5, A12, X1.
