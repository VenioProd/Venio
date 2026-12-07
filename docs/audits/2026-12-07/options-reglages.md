# Audit des options et réglages — Venio

Date : 2026-12-07 · Périmètre : site public, espace client, back-office admin, espace commercial, app native (apps/apple) · Méthode : lecture seule du code (aucune exécution, aucune modification). Chaque constat cite `fichier:ligne`.

Limites : l'audit porte sur le code du worktree, pas sur la base de production ni sur les variables d'environnement réellement déployées. Les constats « non appliqué » ont été vérifiés par recherche exhaustive des lecteurs du champ dans `backend/src` ; ils n'ont pas été reproduits à l'exécution.

---

## 1. Résumé exécutif

Venio n'a pas de « page Paramètres » : les réglages sont répartis sur une dizaine d'écrans (profil admin, profil client, sécurité, réglages CRM en 17 sections, paramètres de comptabilité, onglet stagiaires, coque de l'app, réglages de l'app native) et sur trois supports de stockage (MongoDB, `localStorage`, variables d'environnement). Le socle est sain sur plusieurs points : 2FA TOTP avec codes de secours, politique de mot de passe partagée front/back, réglages CRM très complets et presque tous réellement lus par le back, préférences in-app et push effectivement respectées.

Les problèmes se concentrent sur cinq sujets :

1. **Réglages affichés mais sans effet.** La colonne « Email » des préférences de notification n'est lue par aucun envoi ; le mois de début d'exercice n'est lu nulle part ; la langue du compte ne s'applique ni aux emails ni aux notifications web.
2. **Réglages lus par le back mais sans interface.** IBAN, email et téléphone de l'agence imprimés sur les factures, six interrupteurs du planificateur, motifs de perte, moteur d'automatisations, couleur d'accent : tous modifiables uniquement en base ou par API.
3. **Parcours cassés autour du compte.** Le changement de mot de passe depuis les pages Profil laisse l'utilisateur sur une session révoquée ; plusieurs notifications de sécurité pointent vers des routes inexistantes (`/admin/profile`, `/admin/users`, `/espace-client/projects/…`).
4. **Sécurité et traçabilité des réglages sensibles.** Changement d'email sans mot de passe, sans vérification et sans journal ; deux API 2FA de niveaux d'exigence différents ; aucun audit sur les réglages CRM (purge RGPD, annonce d'enregistrement) ni sur l'identité légale et les IBAN ; abonnements push conservés après déconnexion.
5. **Manques attendus.** Pas de liste ni de révocation des sessions web, pas d'export ni de suppression de compte en libre-service, pas de fuseau horaire, pas de branding ni de modèles d'emails configurables, URL publique éclatée sur sept variables d'environnement dont une seule est documentée.

---

## 2. Inventaire

Légende « Appliqué ? » : **oui** = lu par le code qui produit l'effet ; **partiel** = lu dans certains cas seulement ; **non** = stocké ou affiché sans lecteur ; **sans UI** = lu par le back mais non modifiable dans l'interface.

### 2.1 Utilisateur (tous rôles)

| Réglage | Portée | UI | Stockage | Appliqué ? |
| --- | --- | --- | --- | --- |
| Nom, email, téléphone, site web, société | Utilisateur | `src/pages/admin/AdminProfile.tsx:286-376`, `src/pages/espace-client/Profile.tsx:37-55` | `User` (`backend/src/models/User.ts:18-42`) via `PATCH /api/auth/profile` (`backend/src/routes/auth.ts:261-320`) | oui |
| Avatar | Utilisateur | `AdminProfile.tsx:224-284` | `User.avatarUrl` (`User.ts:134`) | oui |
| Mot de passe | Utilisateur | En double : `AdminProfile.tsx:396-503`, `Profile.tsx:57-90`, `src/pages/account/AccountSecurity.tsx:229-265` | `User.passwordHash` (`auth.ts:323-374`) | oui, mais parcours cassé depuis les pages Profil (C-03) |
| 2FA TOTP + codes de secours | Utilisateur | `AccountSecurity.tsx:267-422` ; enrôlement forcé `src/pages/admin/MfaSetup.tsx` | `User.twoFactor*` (`User.ts:74-81`) | oui (`backend/src/lib/loginCredentials.ts:83`) |
| Langue web (fr/en) | Utilisateur | Sélecteur dans la coque (`src/components/AdminShell.tsx:136`, `ClientShell.tsx:28`) et dans le profil (`AdminProfile.tsx:380`) | `localStorage venio-lang` + `User.locale` (`src/context/I18nContext.tsx:88-102`, `auth.ts:502-522`) | partiel : interface oui ; emails et notifications non (C-06) |
| Thème clair/sombre | Navigateur | `src/components/ThemeToggle.tsx` | `localStorage venio-theme` seulement (`src/context/ThemeContext.tsx:52-64`) | oui, non synchronisé entre appareils, pas de mode « système » |
| Couleur d'accent | Utilisateur | **Aucune** : `ColorThemePicker` n'est monté nulle part (`src/components/ColorThemePicker.tsx:22`) | `User.colorTheme` (`User.ts:110-127`) + `localStorage venio-accent` | sans UI (C-08) |
| Préférences de notification par type × canal (in-app, push, email) | Utilisateur | `src/components/NotificationPreferencesPanel.tsx` (profil admin et client) | `NotificationPreferences.prefs` (`backend/src/models/NotificationPreferences.ts:27-36`) | in-app **oui** (`backend/src/lib/notifications.ts:52`), push **oui** (`notifications.ts:131`), email **non** (C-01) |
| Push web (activer/désactiver sur ce navigateur) | Navigateur | `src/components/NotificationSettings.tsx` | `PushSubscription` (`backend/src/routes/push.ts:22-65`) | oui ; non révoqué à la déconnexion (C-10) |
| Report de l'invite push (7 jours) | Navigateur | `src/components/PushPermissionPrompt.tsx:6-23` | `localStorage venio-push-snoozed-until` | oui |
| Mode pont du poste d'appel (numéro vérifié) | Utilisateur | `AdminProfile.tsx:384-386` (`BridgeSettings`) | `CallerProfile` (`backend/src/models/CallerProfile.ts:20-40`) | oui |
| Disposition de l'espace de travail, raccourcis, objectif du jour | Utilisateur | Mon espace | `WorkspaceLayout` (`backend/src/models/WorkspaceLayout.ts`) | oui |
| Préférences du tableau de bord (densité, blocs) | Navigateur | `src/pages/admin/AdminDashboard.tsx:118-124` | `localStorage venio-admin-command-dashboard-prefs-v1` | oui, local |
| Barre latérale repliée, navigation CRM, colonnes CRM, couleurs de lignes, projet CRM courant, micro du softphone, mode GPU | Navigateur | divers | `localStorage` : `venio-admin-sidebar-collapsed` (`AdminShell.tsx:26`), `crm.navOpen` (`src/pages/admin/hubs/CrmHub.tsx:63`), `venio.crm.columns.v2` (`crm-board/rich/RichLeadTable.tsx:98`), `venio.crm.rowColors` (`crm-board/callColor.ts:23`), `venio.crm.project` (`src/lib/crmProject.ts:10`), `venio-softphone-mic` (`src/pages/commercial/softphone/engine.ts:72`), `gpu-mode` (`src/components/PerformanceControl.tsx:9-15`) | oui, local, quatre conventions de nommage (C-17) |
| Consentement cookies | Visiteur | Bandeau `src/components/CookieConsent.tsx:14-28` | `localStorage venio_cookie_consent` | oui ; choix non modifiable ensuite (C-19) |

### 2.2 App native (apps/apple)

| Réglage | Portée | UI | Stockage | Appliqué ? |
| --- | --- | --- | --- | --- |
| Thème, fond, accent | Utilisateur | `apps/apple/Packages/VenioKit/Sources/VenioCommercial/SettingsView.swift:17` | `User.appTheme` (`backend/src/routes/mobile/preferences.ts:20-43`, valeurs `backend/src/lib/appTheme.ts:1-17`) | oui, synchronisé |
| Langue de l'app (système/fr/en) | Utilisateur | `SettingsView.swift:54-59` | `User.appLocale` (`User.ts:108`) | oui, y compris la langue des push APNs (`backend/src/lib/apns.ts:127-155`) |
| Traduction automatique | Appareil | `SettingsView.swift:61-63` | Local (`VenioTheme/Theme.swift:26-47`), absent du `PUT /preferences` | oui, non synchronisé |
| Modèles de messages | Appareil | `SettingsView.swift:14` | `UserDefaults venio.messageTemplates` (`VenioCommercial/MessageTemplates.swift:43-61`) | oui, perdu au changement d'appareil |
| Verrouillage de l'app | Appareil | AppLock | `UserDefaults venio.lock.enabled` (`VenioCommercial/AppLock.swift:28-50`) | oui |
| Appareils connectés (liste, révocation) | Utilisateur | `SettingsView.swift:24` | `MobileDevice` (`backend/src/routes/mobileAuth.ts:172-213`) | oui, **app native uniquement** (C-11) |
| Préférences de notification | — | **Absent de l'app** (aucun appel à `/api/notification-preferences` dans `apps/apple`) | — | réglable sur le web seulement |

### 2.3 Organisation / agence

| Réglage | Portée | UI | Stockage | Appliqué ? |
| --- | --- | --- | --- | --- |
| Raison sociale, forme, SIRET, SIREN, APE, RCS, TVA, capital, adresse | Agence | Comptabilité › Paramètres (`src/pages/admin/accounting/Settings.tsx:274-460`) | `CompanySettings` (`backend/src/models/CompanySettings.ts:34-47`) | oui (`backend/src/lib/pdfBilling.ts:137-148`, `backend/src/lib/facturx.ts:187-190`) |
| Email, téléphone, site de l'agence | Agence | **Aucune** | `CompanySettings.contactEmail/contactPhone/website` (`CompanySettings.ts:44-46`) | sans UI ; lus par `pdfBilling.ts:146-147` |
| IBAN / RIB | Agence | **Aucune** | `CompanySettings.ibanList` (`CompanySettings.ts:60`) | sans UI ; imprimé sur les factures (`pdfBilling.ts:366`) et utilisé en écriture comptable (`backend/src/lib/accounting/paymentToEntry.ts:181-182`) |
| Régime fiscal, périodicité TVA | Agence | `Settings.tsx:40-50` | `CompanySettings.fiscalRegime/vatPeriodicity` | oui (`backend/src/routes/admin/accounting/vat.ts`) |
| Mois de début d'exercice | Agence | `Settings.tsx:464-465` | `CompanySettings.fiscalYearStartMonth` (`CompanySettings.ts:58`) | **non** : aucun lecteur dans `backend/src` (C-02) |
| Délai de paiement, mentions légales, pénalités de retard | Agence | `Settings.tsx` | `CompanySettings.paymentTermsDays/legalMentions/latePaymentRateNote` | oui (`pdfBilling.ts`, `backend/src/routes/admin/billing.ts`) |
| Logo, pied de facture | Agence | Aucune | `CompanySettings.logoPath` (`:47`), `invoiceFooterNote` (`:63`) | **non** : ni UI ni lecteur (champs morts) |
| Drapeau « configuré » | Agence | Forcé à `true` à chaque sauvegarde (`Settings.tsx:198`) | `CompanySettings.isConfigured` (`:69`) | **non** : jamais lu |
| Exercices, plan comptable, taux de TVA, sources externes (clé API, secret webhook) | Agence | `Settings.tsx`, `settings-sections/*` | `FiscalYear`, `ChartOfAccount`, `VatRate`, `ExternalSource` | oui |
| Destinataires des rapports de stagiaires | Agence | Stagiaires › Paramètres (`src/pages/admin/intern-list/ParametresTab.tsx`) | `InternSettings` (`backend/src/models/InternSettings.ts:3-8`) | oui (`backend/src/routes/admin/interns/reports.ts`) |
| Webhooks sortants, jetons d'agent, accès outils | Agence | `src/pages/admin/Webhooks.tsx`, `AgentTokensList.tsx`, `ToolAccessList.tsx` | `WebhookEndpoint`, `AgentToken`, `ToolAccess` | oui |
| Rôles et permissions fines des membres, statut associé, périmètre CRM | Membre | `AdminEdit.tsx`, `AdminList.tsx` | `User.role/grantedPermissions/deniedPermissions/crmEntities` (`User.ts:83-88`) | oui (`backend/src/routes/admin/admins.ts:162-200`) |

### 2.4 Module CRM (singleton `CrmSettings`)

Tous les champs ci-dessous sont dans `backend/src/models/CrmSettings.ts` et édités dans `src/pages/admin/crm-settings/`.

| Réglage | UI | Appliqué ? |
| --- | --- | --- |
| Issues d'appel, tags de scripts, région par défaut (`:44-136`) | `CallsSection.tsx` | oui (`backend/src/lib/callSettings.ts`, `lib/telephony/index.ts`) |
| Horaires d'appel, plafonds de tentatives, pays, composeur (`:138-173`) | `TelephonySection.tsx` | oui (`backend/src/lib/callGuards.ts`, `lib/telephony/dialer.ts`) |
| Attribution tournante, closer par défaut (`:174`, `:233`) | `AssignmentSection.tsx` | oui (`backend/src/routes/admin/crm.ts:245`, `lib/closingHandoff.ts`) |
| Qualification auto, automatismes de statut (`:179-189`) | `QualificationSection.tsx`, `StatusSection.tsx` | oui (`backend/src/lib/crmLeadService.ts`) |
| Email à l'assignation, journal d'activité (`:194-195`) | `NotificationsSection.tsx` | oui (`crmLeadService.ts:508`) |
| Alertes leads froids / en retard / dormants, email quotidien (`:200-215`) | `AlertsSection.tsx` | oui (`backend/src/lib/crmAutomations.ts`, `lib/crmScheduler.ts:961`) |
| Escalade (`:220-227`) | `EscalationSection.tsx` | oui (`crmScheduler.ts`) |
| Score (`:254-267`) | `ScoringSection.tsx` | oui (`crmLeadService.ts`) |
| Doublons (`:272-277`) | `DuplicatesSection.tsx` | oui (`crm.ts:252-257`, `crmAutomations.ts`) |
| Relance de proposition (`:282-283`) | `AlertsSection.tsx` | oui (`lib/crmProposalReminder.ts`) |
| Rapport hebdomadaire (`:288-291`) | `ReportsSection.tsx` | oui (`crmScheduler.ts:983-990`) |
| Logiciels proposés (`:246-249`) | `QualificationSection.tsx` | oui |
| Motifs de perte (`:238-241`) | **Aucune** (lecture seule dans `crm-board`, `crm-today`) | sans UI (C-07) |
| Rappels de factures, de tâches, de briefs, notifications projet, santé client auto, délai de relance facture (`:296-301`) | **Aucune** | sans UI ; lus par `crmScheduler.ts:627-841` (C-07) |
| Conservation et purge RGPD des leads (`:307-309`) | `RetentionSection.tsx` | oui (`backend/src/lib/crmRetention.ts`) |
| Enregistrement, annonce, transcription, analyse IA, rapport de scripts (`:315-407`) | `RecordingSection.tsx`, `TranscriptionSection.tsx`, `AnalysisSection.tsx`, `ScriptReportSection.tsx` | oui (`backend/src/lib/callAiSettings.ts`, `lib/telephony/recording.ts`) |
| Liste d'opposition | `SuppressionSection.tsx` | oui (`backend/src/routes/admin/crmSuppression.ts`) |

### 2.5 Automatisations et configuration serveur

| Réglage | UI | Stockage | Appliqué ? |
| --- | --- | --- | --- |
| Activation, canaux, fenêtre d'étranglement, config par automatisation | **Aucune** (aucun appel à `/api/admin/automations` dans `src/`) | `AutomationSettings` (`backend/src/automation/models/AutomationSettings.ts:7-17`) | sans UI ; API seule (`backend/src/routes/admin/automations.ts:82-107`) |
| 2FA obligatoire pour SUPER_ADMIN/ADMIN, durée de grâce | Aucune | `MFA_ENABLED`, `MFA_GRACE_PERIOD_DAYS` (`backend/src/lib/mfa.ts:6-17`) | oui, env seulement |
| URL publique de l'application | Aucune | Sept variables (C-13) | partiel, valeurs de repli incohérentes |
| Expéditeur et nom dans les emails | Aucune | `SMTP_FROM`, `APP_NAME` (`backend/src/lib/email/send.ts:73-74`, `layout.ts:24`) | oui, env seulement |
| Domaines autorisés pour le rapport CRM | Aucune | `CRM_REPORT_ALLOWED_DOMAINS` (`backend/src/routes/admin/crm.ts:1070-1075`) | oui, env seulement |
| Téléphonie, transcription, analyse, Stripe, Nextcloud, APNs, VAPID | État affiché pour trois d'entre eux (`crm.ts:1058-1063`) | env | oui |
| Durées de session (7 j web, 15 min impersonation, 15 min/30 j/180 j mobile), jeton de réinitialisation 1 h, défi MFA 5 min, mot de passe ≥ 12 caractères | Aucune | En dur (`backend/src/lib/session.ts:10-11`, `lib/mobileAuth.ts:12-15`, `lib/auth/passwordReset.ts:7`, `lib/auth/mfaChallenge.ts:6-8`, `lib/auth/passwordPolicy.ts:10`) | oui |
| Fuseau horaire | Aucune | `Europe/Paris` en dur dans 18 fichiers (C-14) | — |

---

## 3. Constats

Impact : **Critique** (réglage trompeur ou faille), **Élevé**, **Moyen**, **Faible**. Effort : S (< 1 j), M (1-3 j), L (> 3 j).

### A. Réglages non appliqués ou cassés

**C-01 — La préférence de notification « Email » n'a aucun effet** · Impact : Critique · Effort : M
- Emplacement : la colonne est affichée avec l'aide « Email envoyé sur ton adresse » (`src/components/NotificationPreferencesPanel.tsx:14-18`, `src/i18n/fr/shared.ts:114`) et enregistrée (`backend/src/routes/notificationPreferences.ts:42`). `shouldNotify` n'est appelé que pour `inApp` et `push` (`backend/src/lib/notifications.ts:52`, `:131` ; `backend/src/services/internalMessaging.ts:286-287`). Les emails partent sans consultation : `backend/src/routes/admin/tasks/crud.ts:108`, `backend/src/routes/admin/tickets.ts:371`, `backend/src/routes/admin/projects/core.ts:513`.
- Conséquence : un utilisateur qui coupe les emails continue de les recevoir. Pour un client, c'est aussi un sujet de conformité.
- Recommandation : faire passer tous les emails transactionnels liés à un type de notification par un point unique qui consulte `shouldNotify(userId, type, 'email')`. En attendant, masquer la colonne.

**C-02 — « Mois de début d'exercice » est éditable mais jamais lu** · Impact : Moyen · Effort : S
- Emplacement : `src/pages/admin/accounting/Settings.tsx:464-465` ; champ `backend/src/models/CompanySettings.ts:58` ; aucun lecteur dans `backend/src` hors modèle, types et route de mise à jour.
- Recommandation : le brancher sur la création d'exercices, ou le retirer. Retirer du même coup `logoPath`, `invoiceFooterNote` et `isConfigured` (`CompanySettings.ts:47`, `:63`, `:69` ; `Settings.tsx:198`), sans lecteur.

**C-03 — Changer son mot de passe depuis « Profil » laisse l'utilisateur sur une session révoquée** · Impact : Élevé · Effort : S
- Emplacement : le serveur révoque toutes les sessions et efface le cookie (`backend/src/routes/auth.ts:357-360`). `AccountSecurity` déconnecte et redirige (`src/pages/account/AccountSecurity.tsx:69-72`), mais `AdminProfile.tsx:89-99` et `src/pages/espace-client/Profile.tsx:75-84` affichent « mot de passe modifié » et restent sur la page : la requête suivante échoue en 401.
- Autre écart : `AdminProfile.tsx:454` porte `minLength={6}` alors que la politique exige 12 caractères (`src/lib/passwordPolicy.ts:7`).
- Recommandation : supprimer les deux formulaires dupliqués et renvoyer vers l'écran Sécurité, déjà lié en `AdminProfile.tsx:399`.

**C-04 — Notifications de sécurité et de projet vers des routes inexistantes** · Impact : Élevé · Effort : S
- Emplacement : `/admin/profile` (`backend/src/routes/admin/twoFactor.ts:93`, `:131` ; `backend/src/routes/admin/admins.ts:315`, `:355` ; `backend/src/routes/admin/interns/core.ts:667`, `:702`) alors que la route est `profil` (`src/App.tsx:389`). `/admin/users` (`twoFactor.ts:137`) n'existe pas. `/espace-client/projects/:id` (`backend/src/routes/admin/projects/core.ts:389`, `:423`, `:519`, `:593`) alors que la route est `projets/:id` (`src/App.tsx:290`).
- Recommandation : centraliser les chemins dans un module partagé, comme le fait déjà `securityPagePath` (`backend/src/routes/accountSecurity.ts:39-42`), et ajouter un test qui confronte ces liens aux routes du front.

**C-05 — Huit types de notification s'affichent sous leur nom technique, et les clients voient les types internes** · Impact : Moyen · Effort : S
- Emplacement : le back expose 26 types (`backend/src/models/NotificationPreferences.ts:40-69`) ; le front n'en libelle que 18 (`src/services/notificationPreferences.ts:12-30`), le repli affiche la constante brute (`NotificationPreferencesPanel.tsx:149-151`). Manquent `CHANGE_REQUEST_*` (6), `CLIENT_FILE_UPLOADED`, `BETA_BLOCKING_FEEDBACK`. La même liste est renvoyée à tous les rôles (`backend/src/routes/notificationPreferences.ts:18`) : un client voit « Lead CRM créé » ou « Webhook désactivé ».
- Par ailleurs, l'énumération `NotificationType` compte environ 90 valeurs (`backend/src/types/enums.ts:89` et suivantes) : les deux tiers ne sont pas réglables et sont toujours envoyés (`backend/src/lib/notificationPreferences.ts:46`).
- Recommandation : un registre unique des types (libellé, rôles concernés, canaux possibles, caractère obligatoire) servi par l'API et filtré par rôle.

**C-06 — La langue du compte ne s'applique qu'à l'interface** · Impact : Moyen · Effort : L
- Emplacement : `User.locale` n'est lu côté serveur que pour les push APNs (`backend/src/lib/apns.ts:127-155`). Les titres de notification sont écrits en français dans le code (`backend/src/routes/accountSecurity.ts:115-116`, `backend/src/routes/admin/tasks/crud.ts:101-102`) ; les modèles d'emails ne reçoivent pas la langue.
- Recommandation : court terme, préciser dans l'interface que le choix porte sur l'affichage ; moyen terme, stocker des clés de message et rendre à la lecture.

**C-07 — Réglages lus par le back mais sans interface** · Impact : Élevé · Effort : M
- IBAN, email, téléphone et site de l'agence : `backend/src/models/CompanySettings.ts:44-46`, `:60`, lus par `backend/src/lib/pdfBilling.ts:146-147`, `:366`. Aucun champ dans `src/pages/admin/accounting/Settings.tsx`. Le RIB des factures ne se règle donc qu'en base.
- Six interrupteurs du planificateur : `backend/src/models/CrmSettings.ts:296-301`, lus par `backend/src/lib/crmScheduler.ts:627`, `:685`, `:743`, `:787`, `:841`. Les relances de factures impayées sont actives par défaut et ne peuvent pas être coupées depuis l'interface.
- Motifs de perte : `CrmSettings.ts:238-241`, sans section d'édition et sans validation dans le `PATCH`.
- Moteur d'automatisations : API complète (`backend/src/routes/admin/automations.ts:22-146`) sans écran.
- Recommandation : ajouter les sections manquantes ; pour l'IBAN, exiger un contrôle de format, une ré-authentification et un audit (C-12).

**C-08 — Couleur d'accent : back et composant prêts, jamais montés** · Impact : Faible · Effort : S
- Emplacement : `src/components/ColorThemePicker.tsx:22-34` n'est importé nulle part ; le champ est validé (`backend/src/routes/auth.ts:270-287`) et appliqué au chargement (`src/App.tsx:28-31`). L'accent est en outre ignoré hors `/admin` et `/espace-client`, donc dans l'espace commercial (`src/context/ThemeContext.tsx:46`).
- Recommandation : monter le composant dans un bloc « Apparence », ou supprimer le champ.

### B. Sécurité et droits

**C-09 — Changement d'email sans mot de passe, sans vérification, sans trace** · Impact : Critique · Effort : M
- Emplacement : `backend/src/routes/auth.ts:300-305` remplace l'email après un simple test d'unicité. Pas de mot de passe demandé, pas de confirmation sur la nouvelle adresse, pas d'alerte sur l'ancienne, pas d'`AuditLog`, pas de révocation de sessions. La route n'a pas non plus le garde-fou d'impersonation que possède la 2FA (`backend/src/routes/accountSecurity.ts:31-37`) : un administrateur qui prend la main sur un compte peut en changer l'email, puis utiliser « mot de passe oublié ».
- Recommandation : flux en deux temps (mot de passe, lien de confirmation sur la nouvelle adresse, avis sur l'ancienne), audit, et refus pendant une impersonation. Téléphone et site ne sont pas validés non plus (`auth.ts:267-269`).

**C-10 — Les abonnements push web survivent à la déconnexion** · Impact : Élevé · Effort : S
- Emplacement : `POST /api/auth/logout` révoque la session sans toucher à `PushSubscription` (`backend/src/routes/auth.ts:227-240`) ; `logout` côté front n'appelle pas `unsubscribePush` (`src/context/AuthContext.tsx:71-73`). Les seules suppressions sont la désinscription explicite et les réponses 404/410 (`backend/src/routes/push.ts:59`, `backend/src/lib/webPush.ts:78`). `sendPushToUser` ne vérifie pas que le compte est actif (`webPush.ts:44-48`).
- Conséquence : sur un poste partagé, les notifications (titres de leads, messages internes) continuent d'arriver après déconnexion ou changement de mot de passe.
- Recommandation : supprimer l'abonnement du navigateur à la déconnexion, et tous les abonnements du compte à la désactivation et au changement de mot de passe.

**C-11 — Pas de liste ni de révocation des sessions et appareils sur le web** · Impact : Élevé · Effort : M
- Emplacement : `AuthSession` n'est interrogé que pour valider un jeton (`backend/src/lib/session.ts:123`). Les appareils mobiles ont leur API (`backend/src/routes/mobileAuth.ts:172-213`) mais elle n'est appelée que par l'app native. `GET /api/push/subscriptions/me`, commenté « utile pour la page Paramètres » (`backend/src/routes/push.ts:67-80`), n'a aucun appelant.
- Recommandation : un bloc « Sessions et appareils » dans l'écran Sécurité (sessions web, appareils mobiles, navigateurs abonnés au push), avec révocation unitaire et globale.

**C-12 — Aucun audit sur les réglages d'organisation** · Impact : Élevé · Effort : S
- Emplacement : `PATCH /api/admin/crm/settings` (`backend/src/routes/admin/crm.ts:1146-1250`) n'écrit aucun journal, alors qu'il active la purge RGPD, coupe l'annonce d'enregistrement ou change les destinataires de rapports. Même absence pour l'identité légale et les IBAN (`backend/src/routes/admin/accounting/settings.ts:55-74`), sans validation de format (SIRET, IBAN, email), pour les automatisations (`backend/src/routes/admin/automations.ts:82-107`) et pour les destinataires des rapports de stagiaires (`backend/src/routes/admin/interns/settings.ts:22-36`).
- Recommandation : `recordAudit` systématique avec valeurs avant/après, déjà utilisé ailleurs dans le même fichier (`crm.ts:527`).

**C-15 — Deux API 2FA concurrentes, d'exigence différente** · Impact : Moyen · Effort : M
- Emplacement : `/api/auth/2fa/*` exige mot de passe et code pour désactiver (`backend/src/routes/accountSecurity.ts:126-135`) ; `/api/admin/2fa/disable` n'exige que le code (`backend/src/routes/admin/twoFactor.ts:104-113`). L'enrôlement admin est refusé si `MFA_ENABLED=false` (`twoFactor.ts:31-40`) alors que l'enrôlement volontaire reste ouvert (`accountSecurity.ts:78-92`). Le message aux super-admins annonce « 7 jours » en dur (`twoFactor.ts:136`) alors que la durée vient de `MFA_GRACE_PERIOD_DAYS` (`backend/src/lib/mfa.ts:6`).
- Recommandation : une seule API de gestion ; `/api/admin/2fa` ne garde que le step-up et la réinitialisation par un administrateur.

**C-16 — Droits sur les réglages vérifiés de quatre façons** · Impact : Moyen · Effort : M
- Emplacement : permission + règle métier pour le CRM (`crm.ts:1148-1155`) ; permission pour la comptabilité (`accounting/settings.ts:57`) ; test de rôle écrit en dur pour les stagiaires (`interns/settings.ts:25`) ; liste de rôles par automatisation (`automations.ts:89`). L'identité légale de l'agence dépend d'une permission comptable.
- Recommandation : une permission `MANAGE_SETTINGS` par domaine dans la matrice RBAC, vérifiée par `requirePermission` partout.

### C. Sauvegarde, validation, cohérence

**C-18 — Trois modes de sauvegarde, aucune protection contre la perte de saisie** · Impact : Moyen · Effort : M
- Emplacement : dans les réglages CRM, les interrupteurs s'enregistrent immédiatement (`src/pages/admin/crm-settings/index.tsx:75-94`) alors que les blocs d'appel ont un bouton (`index.tsx:97-111`) ; profil et comptabilité sont en formulaire avec bouton ; préférences de notification en immédiat. Le hook `useUnsavedChanges` existe (`src/hooks/useUnsavedChanges.ts:4-33`) mais n'est utilisé par aucun écran. Changer de langue remonte tout l'arbre React (`src/context/I18nContext.tsx:112`) et efface toute saisie en cours.
- En cas de refus du serveur, le message précis est remplacé par un texte générique (`index.tsx:87-89`, `:130-135`) : une adresse de rapport hors domaine autorisé est rejetée sans explication.
- Retours visuels hétérogènes : toast de 2 s (`index.tsx:86`), bandeau de 4 s (`AdminProfile.tsx:63`), échec muet pour l'accent (`ColorThemePicker.tsx:31-33`) et la langue (`I18nContext.tsx:100`).
- Recommandation : une convention unique (immédiat pour les interrupteurs, bouton pour les formulaires), un composant de retour commun, et `useUnsavedChanges` sur chaque formulaire.

**C-20 — Validation inégale des réglages CRM et des automatisations** · Impact : Moyen · Effort : S
- Emplacement : le `PATCH` CRM contrôle les nombres (≥ 0) et quelques blocs (`backend/src/routes/admin/crm.ts:1158-1173`), mais ni le jour du rapport (0-6), ni les heures `HH:mm` (`backend/src/models/CrmSettings.ts:209`, `:289-290`), ni les booléens, ni `lostReasons`. Les automatisations acceptent des canaux et une configuration arbitraires (`backend/src/routes/admin/automations.ts:93-98`), la mise à jour se faisant sans `runValidators` (`backend/src/automation/models/AutomationSettings.ts:48`).
- La modification concurrente des préférences de notification est un lire-fusionner-écrire non atomique derrière un cache mémoire de 60 s par processus (`backend/src/lib/notificationPreferences.ts:14-15`, `:58-68`) : avec plusieurs instances, un réglage peut mettre jusqu'à une minute à s'appliquer.
- Recommandation : un schéma de validation par bloc, partagé avec le front ; `$set` par chemin pour les préférences.

**C-21 — Trois mécanismes se recouvrent pour les automatismes CRM** · Impact : Moyen · Effort : L
- Emplacement : interrupteurs `CrmSettings`, `AutomationSettings` et règles `CrmRule`, arbitrés par `backend/src/automation/jobs/crmJobGuards.ts:1-30`. Le champ `escalationEnabled` existe dans les deux premiers (`CrmSettings.ts:220`, `AutomationSettings.ts:13`).
- Conséquence : l'écran ne dit pas quelle source gouverne un comportement donné.
- Recommandation : afficher la source effective de chaque automatisme, puis converger vers les règles.

### D. Configuration en dur et dispersion

**C-13 — L'URL publique dépend de sept variables aux replis incohérents** · Impact : Élevé · Effort : M
- Emplacement : `CORS_ORIGIN` sert de base aux liens (`backend/src/routes/auth.ts:432`, `backend/src/routes/admin/admins.ts:445`, `backend/src/routes/admin/internalProjects.ts:182`) ; s'y ajoutent `CLIENT_URL` (`backend/src/lib/email/templates/project.ts:244`), `CRM_URL` (`backend/src/lib/email/templates/crm.ts:32`), `APP_URL` (`backend/src/lib/callScriptReport/email.ts:15`), `PUBLIC_APP_URL` (`backend/src/lib/crmPrivacy.ts:202`), `ADMIN_LOGIN_URL` (`backend/src/lib/email/transport.ts:28-34`) et `FRONTEND_URL` (`backend/src/automation/jobs/onboardingClientWelcome.ts:44`). Seule `CORS_ORIGIN` figure dans `backend/.env.example:8`. Les replis vont de `http://localhost:5501` à `https://venio.paris`, et jusqu'à `https://app.venio.fr/login`, domaine et chemin qui ne correspondent à aucune route du front.
- Conséquence : en production, une variable oubliée envoie des liens `localhost` dans les emails (réinitialisation de mot de passe comprise si `CORS_ORIGIN` manque).
- Recommandation : une variable `PUBLIC_APP_URL` obligatoire en production, un module `appUrls` qui construit tous les liens, échec au démarrage si elle manque.

**C-14 — Fuseau horaire en dur** · Impact : Moyen · Effort : L
- Emplacement : `Europe/Paris` écrit dans 18 fichiers (par exemple `backend/src/automation/jobs/crmParisTime.ts`, `backend/src/lib/callGuards.ts`, `backend/src/routes/mobile/today.ts`, `src/pages/admin/analytics/crm/constants.ts`) ; aucun champ de fuseau dans `User` ni `CompanySettings`.
- Recommandation : un fuseau d'organisation dans `CompanySettings`, lu par un utilitaire unique ; fuseau par utilisateur à envisager ensuite.

**C-17 — Préférences d'interface dispersées dans `localStorage`** · Impact : Faible · Effort : M
- Emplacement : une quinzaine de clés sous quatre conventions (`venio-…`, `venio.…`, `venio_…`, sans préfixe : `crm.navOpen`, `gpu-mode`), voir l'inventaire 2.1. Le thème clair/sombre n'est pas rattaché au compte (`src/context/ThemeContext.tsx:52-64`) alors que la langue et l'accent le sont ; valeur par défaut sombre, sans option « suivre le système ».
- Recommandation : un module `uiPrefs` typé avec espace de noms unique, et synchronisation serveur pour thème, densité et colonnes.

**C-22 — Branding et contenus d'emails non configurables** · Impact : Moyen · Effort : L
- Emplacement : nom et expéditeur par variables d'environnement (`backend/src/lib/email/send.ts:73-74`), pied de page et lien `venio.paris` en dur (`backend/src/lib/email/layout.ts:104`), modèles d'emails en code (`backend/src/lib/email/templates/*.ts`), `logoPath` inutilisé. Dans l'app native, les modèles de messages restent sur l'appareil (`apps/apple/Packages/VenioKit/Sources/VenioCommercial/MessageTemplates.swift:43-61`).
- Recommandation : un bloc « Identité et emails » (logo, couleurs, signature, expéditeur, pied de page), puis des modèles éditables pour les emails destinés aux clients.

### E. Réglages attendus et absents

**C-19 — Droits RGPD du compte et consentement** · Impact : Élevé · Effort : L
- Emplacement : la politique de confidentialité renvoie à une adresse email pour exercer ses droits (`src/pages/Confidentialite.tsx:116-143`). Aucune route d'export ni de suppression de son propre compte (la gestion RGPD existante concerne les leads : `backend/src/lib/crmPrivacy.ts`, `backend/src/lib/crmRetention.ts`). Le choix du bandeau cookies est enregistré une fois (`src/components/CookieConsent.tsx:14-28`) sans lien pour le modifier.
- Recommandation : « Télécharger mes données » et « Demander la suppression de mon compte » dans l'espace client, avec file de traitement côté admin ; lien « Gérer les cookies » en pied de page.

**C-23 — Autres manques**
- Préférences de notification absentes de l'app native (inventaire 2.2) ; pas de mode « ne pas déranger » ni de résumé groupé.
- Pas de réglage côté client pour la facturation (adresse et email de facturation gérés par l'agence).
- 2FA limitée au TOTP ; pas de clé de sécurité ni de passkey.
- Aucune page d'état des intégrations hors CRM (Stripe, Nextcloud, APNs, VAPID, SMTP) ; seul le trio téléphonie/transcription/analyse est exposé (`backend/src/routes/admin/crm.ts:1058-1063`).
- Sélecteur de langue présent deux fois sur le même écran (coque et profil : `src/components/AdminShell.tsx:136`, `src/pages/admin/AdminProfile.tsx:380`).
- Libellés de rôle incomplets sur le profil : trois rôles libellés (SUPER_ADMIN, ADMIN, VIEWER), les autres affichent la constante (`AdminProfile.tsx:20-24`, `:161-164`).

---

## 4. Architecture cible des paramètres

### 4.1 Quatre portées explicites

| Portée | Contenu | Stockage cible | Qui modifie |
| --- | --- | --- | --- |
| **Appareil** | Repli de la barre latérale, micro, verrouillage de l'app, GPU | `localStorage` / `UserDefaults` via un module `uiPrefs` typé | L'utilisateur, sur l'appareil |
| **Utilisateur** | Identité, langue, fuseau, thème, accent, densité, colonnes, notifications, pont d'appel, modèles de messages | `User` pour l'identité ; une collection `UserPreferences` pour le reste, partagée web et natif | L'utilisateur ; l'admin pour l'identité d'un client |
| **Organisation** | Identité légale, branding, coordonnées bancaires, fuseau, emails, politique de sécurité | `CompanySettings`, découpé en blocs `identity`, `branding`, `billing`, `security`, `email` | `MANAGE_ORG_SETTINGS` ; IBAN et sécurité avec ré-authentification |
| **Module** | CRM, comptabilité, stagiaires, automatisations, projets | Un document de réglages par module, même contrat | `MANAGE_<MODULE>_SETTINGS` |

Les variables d'environnement ne gardent que les secrets et l'infrastructure (clés, SMTP, URL publique unique). Tout ce qui relève d'une décision métier passe en base : durée de grâce 2FA, domaines autorisés, durées de session.

### 4.2 Un contrat d'API commun

- `GET /api/settings/:scope[/:module]` renvoie `{ values, defaults, schema, capabilities, updatedAt, updatedBy }`.
- `PATCH` partiel, validé par un schéma unique partagé front/back, avec version pour détecter les modifications concurrentes.
- Chaque écriture produit une entrée d'audit avec avant/après ; les blocs sensibles exigent un step-up 2FA, déjà disponible (`backend/src/routes/admin/twoFactor.ts:147`).
- Règle de CI : un champ du schéma sans lecteur, ou sans interface alors qu'il n'est pas marqué « interne », fait échouer un test. C'est ce test qui aurait détecté C-01, C-02 et C-07.

### 4.3 Notifications

- Un registre unique des types : libellé, rôles destinataires, canaux possibles, caractère obligatoire (sécurité).
- Un répartiteur unique `notify(userId, type, payload)` qui gère in-app, push web, APNs **et email** selon les préférences ; les routes n'appellent plus `sendXxxEmail` directement.
- Contenu stocké sous forme de clé et paramètres, rendu dans la langue du destinataire.

### 4.4 Navigation

- **Mon compte** (tous rôles) : Profil · Apparence et langue · Notifications · Sécurité (mot de passe, 2FA, sessions et appareils) · Données personnelles.
- **Paramètres de l'agence** (admin) : Identité et branding · Facturation et banque · Emails · Sécurité · Intégrations (état, webhooks, jetons) · Modules (CRM, Comptabilité, Stagiaires, Automatisations).
- Les écrans actuels deviennent des sous-pages de ces deux hubs ; les chemins sont centralisés dans un module partagé.

### 4.5 Convention d'interface

Interrupteurs à effet immédiat avec retour « Enregistré » ; formulaires avec bouton, état modifié visible et `useUnsavedChanges` ; erreurs serveur affichées au niveau du champ ; pour un visiteur sans droit d'écriture, champs désactivés avec la raison.

---

## 5. Top 5 des actions

1. **Rendre vraie la préférence « Email »** (C-01) : un répartiteur de notifications unique qui consulte la préférence avant tout email ; d'ici là, masquer la colonne. Y joindre le registre des types filtré par rôle (C-05).
2. **Sécuriser le changement d'email et le cycle de vie des sessions** (C-09, C-10, C-11) : mot de passe et confirmation par lien, refus pendant une impersonation, suppression des abonnements push à la déconnexion, bloc « Sessions et appareils ».
3. **Réparer les parcours cassés** (C-03, C-04) : retirer les formulaires de mot de passe dupliqués des pages Profil, corriger les liens `/admin/profile`, `/admin/users` et `/espace-client/projects`, centraliser les chemins.
4. **Donner une interface aux réglages fantômes et auditer les réglages sensibles** (C-07, C-12, C-02) : IBAN et coordonnées de l'agence, interrupteurs du planificateur, motifs de perte ; `recordAudit` sur tous les `PATCH` de réglages ; retirer les champs morts.
5. **Unifier la configuration d'URL et poser le socle « Paramètres »** (C-13, C-18, puis §4) : une seule `PUBLIC_APP_URL` obligatoire, puis les hubs « Mon compte » et « Paramètres de l'agence » avec contrat d'API, convention de sauvegarde et test de couverture des champs.

---

## 6. Suivi des correctifs

### 6.1 Langue du compte (C-06) — appliqué / reste à faire

Appliqué :

- **Notifications web (cloche et push web).** `createNotification` lit `User.locale` du destinataire ; pour un compte en anglais, le titre et le message sont recomposés en anglais par `pushTextFor` (`backend/src/lib/pushText.ts`) quand une traduction existe pour le type. Les webhooks sortants gardent le texte d'origine, l'app native garde sa propre règle de langue (`lib/apns.ts`).
- **E-mails.** Le point d'envoi unique (`backend/src/lib/email/notificationEmail.ts`) résout le compte du destinataire et rend le cadre commun (`lib/email/layout.ts`) dans sa langue : attribut `lang`, pied de page, mention « vous recevez cet e-mail car… » des e-mails de notification. Les libellés de type viennent du registre (`lib/notificationRegistry.ts`, `label` / `labelEn`).

Ce qui manque, précisément :

- **Corps des e-mails.** Les 35 gabarits de `backend/src/lib/email/templates/*.ts` sont écrits en français, objet compris ; aucun dictionnaire serveur n'existe. Il faut, par gabarit, extraire objet, titre, paragraphes et libellé du bouton dans un dictionnaire `fr`/`en` et lire `currentEmailLanguage()` (déjà disponible dans le contexte d'envoi). Les gabarits Artosera ont déjà leur propre bilinguisme (`PROSPECT_LABELS`).
- **Texte des notifications.** Seuls 10 types ont une version anglaise (`ENGLISH` dans `lib/pushText.ts` : leads créés/assignés, relance, devis vu/signé, étapes, demandes de changement, tickets). Les autres restent en français : le texte est composé en français à l'émission, dans chaque route. La cible reste celle du §4.3 : stocker une clé et des paramètres, et rendre à la lecture.
- **Dates et montants** dans les e-mails : formatés en `fr-FR` dans chaque gabarit.
- **Envoi à plusieurs destinataires** (rapport de stagiaire, rapports réglés) : un seul message pour tous, donc rendu en français.
