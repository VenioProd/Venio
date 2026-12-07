# Audit conformité et données personnelles — Venio

Date : 7 décembre 2026. Périmètre : dépôt Venio (site public, CRM, téléphonie, espace client, facturation, Stripe, beta-tests, app mobile). Audit en lecture seule, sur le code de la branche `claude/fable-multi-domain-audit-f14177`.

Avertissement : ce rapport n'est pas un avis juridique. Chaque constat est classé soit **NCP** (non-conformité probable, constatable dans le code), soit **AVJ** (à vérifier avec un juriste ou un DPO : dépend de contrats, de réglages de production ou d'une interprétation). Ce qui tourne réellement en production (variables d'environnement, réglages CRM, contrats signés avec les prestataires) n'a pas été vérifié.

## 1. Résumé exécutif

Le socle technique RGPD du CRM est solide et rare à ce niveau : liste de suppression e-mail et téléphone, lien de désinscription signé en un clic, opposition revérifiée juste avant chaque envoi (séquences, règles, envoi manuel, envoi groupé), anonymisation complète d'un lead, export « droit d'accès », annonce d'enregistrement, transcription cantonnée à l'Europe, mesure d'audience sans identifiant.

Les écarts sont ailleurs :

1. **Les pages légales décrivent un site vitrine, pas l'application réelle.** La politique de confidentialité ne mentionne ni la prospection, ni la téléphonie, ni l'enregistrement et la transcription des appels, ni l'analyse par IA, ni Stripe, Sentry, Twilio, AssemblyAI, Anthropic ou Apple. Elle cite EmailJS, que le code n'utilise pas.
2. **La purge de conservation existe mais est coupée par défaut**, et rien n'est purgé hors CRM (clients, journaux d'audit, messages, testeurs beta, pédagogie).
3. **La suppression d'un lead laisse derrière elle les appels, transcriptions et analyses, et fait perdre l'opposition** posée à la main sur la fiche.
4. **Aucune garde B2C ni de consentement sur les e-mails de prospection** : le téléphone est réservé aux contacts professionnels, pas l'e-mail.
5. **La numérotation des factures peut comporter des trous** (numéro pris à la création du brouillon, brouillons supprimables).

Décompte : 6 risques élevés, 11 moyens, 5 faibles.

## 2. Cartographie des données personnelles

Durées « prévues » : celles de `docs/security/DATA_GOVERNANCE.md` (politiques produit non approuvées) ou des pages légales. « Appliqué » : ce que le code fait réellement.

| Traitement | Données | Où (modèles) | Finalité / base légale déclarée | Durée prévue | Durée appliquée dans le code |
| --- | --- | --- | --- | --- | --- |
| Formulaire de contact | Nom, prénom, e-mail, téléphone, société, message, relevé de qualification | `Lead`, `Interaction`, `LeadActivity` (`backend/src/routes/public/contact.ts:80-141`) | Répondre à la demande, intérêt légitime | 3 ans (Confidentialite.tsx:54) | Aucune tant que la purge CRM est coupée |
| Prospection CRM (leads, écoles) | Contact principal et interlocuteurs, e-mail, téléphone, fonction, notes libres, `extraInfo`, score, consentement, opposition | `Lead`, `LeadActivity`, `Interaction`, `CrmSequenceEnrollment`, `CrmRuleRun`, `PersonalTask` | Prospection B2B, intérêt légitime (`crmPrivacy.ts:52`) | 24 mois (DATA_GOVERNANCE) / 36 mois (réglage) | Anonymisation à 36 mois **si activée** (`crmRetention.ts:64`) ; `CrmRuleRun` 90 jours (TTL) |
| Liste « ne pas contacter » | E-mail ou numéro normalisé, motif | `SuppressionEntry` | Respect de l'opposition | Non définie | Illimitée (justifiable, à documenter) |
| Téléphonie | Numéro appelé, horodatages, durée, auteur | `Call`, `CallerProfile` | Prospection téléphonique B2B | Non définie | Illimitée (numéro neutralisé à l'anonymisation) |
| Enregistrement d'appels | Audio des deux interlocuteurs | Twilio (région `ie1`), cache local | Transcription, suivi | Non mentionnée | Supprimé après transcription, ou `keepAudioDays` ≤ 180 (`CrmSettings.ts:377-384`) |
| Transcription et analyse IA | Texte intégral de l'appel, propositions de mise à jour, citation | `CallTranscript`, `CallAnalysis` ; AssemblyAI (UE), Anthropic | Qualification du prospect | Non mentionnée | 12 mois (`transcription/index.ts:100`, `callAnalysis/index.ts:81`) |
| Comptes clients | Nom, e-mail, téléphone, adresse, société, dernière IP de connexion, contacts, notes internes | `User` (rôle CLIENT), `ClientContact`, `ClientNote`, `ClientActivity`, `ClientUpload` | Exécution du contrat | Relation + 5 ans (Confidentialite.tsx:72) / + 36 mois (DATA_GOVERNANCE) | Illimitée, archivage seul |
| Messages et documents | Messages client et internes, pièces jointes | `Message`, `InternalMessage`, `Document`, Nextcloud | Exécution du contrat | 24 mois après clôture | Illimitée |
| Facturation et compta | Identité et adresse du payeur, SIRET, TVA, montants, écritures | `BillingDocument`, `ProjectPayment`, `AccountingEntry`, PDF sur disque | Obligation légale | 10 ans | Illimitée, pas d'archivage dédié |
| Paiement en ligne | Jeton de lien, identifiants Stripe ; carte saisie chez Stripe | `InvoicePaymentLink`, `StripeEvent` | Exécution du contrat | Non mentionnée | Illimitée |
| Signature de devis | Nom du signataire, IP, user-agent, date | `QuoteProposal.signature` (`QuoteProposal.ts:45-52`) | Preuve | Non mentionnée | Illimitée |
| Beta-tests | Nom, e-mail du testeur, retours, captures d'écran | `BetaTester`, `BetaRun`, `BetaComment` | Recette produit | Non mentionnée | Illimitée, pas de suppression |
| Équipe, stagiaires, commerciaux externes | Identité, rôle, MFA, IP, école, dates, notes, documents, objectifs, commissions | `User`, `Intern`, `ActivityReport`, `SalesCommission`, `Beneficiary` | Gestion RH et commerciale | Non mentionnée | Illimitée |
| Pédagogie | Étudiants : identité, coordonnées, présence, notes, appréciations | `models/education/*` | Suivi pédagogique | 36 mois après la dernière session | Suppression logique seule |
| Sécurité et audit | E-mail, IP, user-agent, copies avant/après des fiches | `AuditLog`, `AuthSession`, `MobileDevice`, `ActivityLog` | Sécurité | 24 mois | `AuditLog` illimité ; sessions et jetons en TTL |
| Push et appareils | Jeton APNs, endpoint web push, modèle, OS, dernière IP | `MobileDevice`, `PushSubscription` | Notifications | Non mentionnée | Jusqu'à révocation |
| Mesure d'audience | Compteur agrégé par jour, chemin, événement | `DailyPublicMetric` | Statistiques | — | Pas de donnée personnelle (`routes/public/analytics.ts:15-17`) |
| Journaux techniques | URL, IP, user-agent | pino (stdout), Sentry | Exploitation | Non définie | Non définie dans le dépôt |
| Sauvegardes | Copie intégrale de la base | `backups/` (`lib/backup.ts:6-7`) | Continuité | Non validée | 7 dernières sauvegardes |

Destinataires et sous-traitants repérés dans le code :

| Prestataire | Données transmises | Localisation indiquée par le code | Cité dans la politique ? |
| --- | --- | --- | --- |
| Hébergeur VPS (Ionos d'après `docs/deploiement/README.md:4`) | Tout | Non précisée | « OVH / Ionos » |
| MongoDB Atlas (possible, `docs/deploiement/replica-set-et-variables.md:18`) | Toute la base | Inconnue | Non |
| SMTP Ionos (`lib/email/transport.ts:9`) | E-mails, dont identifiants de connexion | UE probable | Non (EmailJS cité à tort) |
| Twilio (`lib/telephony/index.ts:42-43`) | Numéros, audio des appels | Irlande par défaut, société américaine | Non |
| AssemblyAI (`lib/transcription/assemblyai.ts:11,27`) | Audio et texte des appels | UE imposée par le code | Non |
| Anthropic (`lib/callAnalysis/model.ts:55`, `lib/callScriptReport/model.ts`) | Fiche du prospect et transcription intégrale | États-Unis par défaut | Non |
| Stripe (`lib/stripe/paymentLinks.ts:124-139`) | Identifiants de facture, paiement | UE / États-Unis | Non |
| Sentry (`src/lib/sentry.ts:17`, `backend/src/lib/sentry.ts:21`) | Erreurs, URL, IP | Selon le DSN | Non |
| Apple APNs, services web push (`lib/apns.ts:54`, `lib/webPush.ts`) | Jeton d'appareil, texte des notifications | États-Unis | Non |
| Google Fonts, Fontshare (`index.html:30-42`) | IP de chaque visiteur | États-Unis / Inde | Non |
| Notion (`lib/education/notion.ts:13`) | Données pédagogiques importées | États-Unis | Non |
| Nextcloud (`lib/nextcloud.ts`) | Documents clients et stagiaires | Selon l'instance | Non |

## 3. Constats

### Risque élevé

| ID | Constat | Emplacement | Nature | Recommandation |
| --- | --- | --- | --- | --- |
| R-01 | La politique de confidentialité ne couvre que le formulaire de contact et l'espace client. Absents : prospection CRM, appels, enregistrement et transcription, analyse par IA, signature de devis (IP), paiement Stripe, beta-tests, app mobile et push, stagiaires, pédagogie, tous les sous-traitants hors hébergeur, transferts hors UE. | `src/pages/Confidentialite.tsx:36-104` | NCP (art. 13 et 14 RGPD) | Réécrire la politique à partir de la cartographie ci-dessus ; un registre des traitements formel doit exister en parallèle. |
| R-02 | La purge de conservation des leads est en simulation par défaut : rien n'est anonymisé tant qu'un admin n'active pas `retentionPurgeEnabled`. Hors CRM, aucune purge n'existe (clients, messages, audit, beta, pédagogie), ce que reconnaît le registre interne. | `backend/src/models/CrmSettings.ts:307-309`, `backend/src/lib/crmRetention.ts:64`, `docs/security/DATA_GOVERNANCE.md:20-25` | NCP (art. 5.1.e) | Vérifier le réglage en production, l'activer après un passage en simulation ; planifier des purges pour les autres domaines ; faire approuver les durées. |
| R-03 | La suppression d'un lead (unitaire, groupée, API agent) efface l'historique mais ni les appels, ni les transcriptions, ni les analyses, ni l'audio chez Twilio, ni les fichiers audio locaux, ni les copies du journal d'audit. Elle n'inscrit pas non plus l'adresse ou le numéro en liste de suppression : une opposition posée à la main (`doNotContact`) disparaît avec la fiche, et un réimport relance la prospection. L'anonymisation, elle, fait tout cela correctement. | `backend/src/lib/crmLeadService.ts:568-575` à comparer à `backend/src/lib/crmPrivacy.ts:385-399` ; `backend/src/routes/admin/crm.ts:429` | NCP (art. 17 et 21) | Faire passer la suppression par les mêmes étapes que `anonymizeLead` (`eraseLeadCalls`, `purgeLeadAudit`, inscription en liste de suppression si opposition), ou interdire la suppression d'une fiche opposée. |
| R-04 | Les e-mails de prospection ne vérifient ni `businessContact`, ni l'état du consentement. Un particulier (le formulaire crée la fiche avec la société « Particulier ») peut être inscrit à une séquence, alors que la prospection par e-mail d'un particulier exige son consentement préalable. Un consentement retiré (`WITHDRAWN`) ne bloque que l'action suggérée par l'analyse d'appel, pas l'inscription directe, les règles ni l'envoi manuel. S'y ajoute la promesse du formulaire : « pour me répondre. Rien d'autre ». | `backend/src/lib/crmSequences.ts:290-323` et `:551-556`, `backend/src/lib/crmRules.ts:306-311`, `backend/src/lib/callAnalysis/actions.ts:48-49`, `backend/src/routes/public/contact.ts:82`, `src/i18n/fr/pubForms.ts:256-257` | NCP (art. L34-5 CPCE, art. 5.1.b RGPD) | Centraliser dans `checkProspectContact` : refus si contact non professionnel sans consentement, si consentement retiré, ou si la fiche vient du formulaire sans accord de prospection. Aligner le texte du formulaire. |
| R-05 | Le numéro de facture est pris à la création du brouillon, hors transaction, et un brouillon peut être supprimé : la série peut avoir des trous et ne plus suivre l'ordre des dates d'émission. Factures et avoirs partagent la série `FAC-`. | `backend/src/routes/admin/billing.ts:166-169`, `backend/src/routes/agent/billing.ts:100-106` et `:447-456`, `backend/src/models/Sequence.ts:18-33` | NCP (art. 242 nonies A du CGI, annexe II : série chronologique et continue) | Attribuer le numéro définitif à l'émission, dans la transaction ; numéro provisoire pour les brouillons. Vérifier en base les trous existants et les documenter. |
| R-06 | La fiche du prospect et la transcription intégrale de l'appel partent chez Anthropic (États-Unis par défaut) ; l'audio passe par Twilio, société américaine. Aucune trace dans le dépôt d'accords de sous-traitance, de clauses contractuelles types ou d'analyse d'impact. L'enregistrement systématique d'appels avec analyse automatisée peut relever d'une AIPD. | `backend/src/lib/callAnalysis/model.ts:55-58`, `backend/src/lib/callAnalysis/prompt.ts:86-109`, `backend/src/lib/telephony/index.ts:42-43` | AVJ (art. 28, 35, 44 et suivants) | Réunir les DPA de chaque prestataire, vérifier leur certification au Data Privacy Framework ou les clauses types, décider d'une AIPD pour téléphonie et IA, informer les personnes. |

### Risque moyen

| ID | Constat | Emplacement | Nature | Recommandation |
| --- | --- | --- | --- | --- |
| R-07 | L'annonce d'enregistrement peut être désactivée dans les réglages alors que l'enregistrement reste actif. L'enregistrement des deux pistes commence au décrochage, avant la fin de l'annonce. Rien dans le code n'atteste l'information des commerciaux (salariés ou externes), eux aussi enregistrés et évalués par les rapports de scripts. | `backend/src/lib/callAiSettings.ts:140-152`, `backend/src/lib/telephony/recording.ts:65-67`, `backend/src/lib/telephony/index.ts:125-128` et `:146-148` | NCP pour le réglage, AVJ pour l'information des salariés | Refuser `callRecording.enabled` sans annonce ; note d'information et, le cas échéant, consultation pour les commerciaux. |
| R-08 | Aucun effacement ni export pour un compte client : seul l'archivage existe. La suppression d'un membre de l'équipe ne cascade pas (appareils, abonnements push, rapports) et l'entrée d'audit garde une copie de la fiche avec l'e-mail. | `backend/src/routes/admin/clients/crud.ts:335-352`, `backend/src/routes/admin/admins.ts:388-389`, `backend/src/routes/agent/users.ts:240-249` | NCP (art. 15, 17, 20) | Créer pour les clients l'équivalent de `anonymizeLead` et `buildPersonalDataExport`, en conservant factures et écritures. |
| R-09 | L'envoi groupé libre n'ajoute de lien de désinscription que si l'adresse correspond à un lead ; une adresse hors CRM reçoit un message sans moyen d'opposition. Le pied des e-mails ne porte ni dénomination complète, ni adresse, ni SIREN, ni origine des données pour une personne dont les coordonnées n'ont pas été collectées auprès d'elle. | `backend/src/routes/admin/emailComposer.ts:92-100`, `backend/src/lib/email/layout.ts:99-108` | NCP (art. L34-5 CPCE, art. 14 et 21 RGPD) | Lien de désinscription par adresse seule ; pied d'e-mail de prospection avec identité, source des données et lien vers la politique. |
| R-10 | Le journal d'audit n'a aucune durée de vie. Il stocke e-mail, IP, user-agent et, pour l'API agent, des copies avant/après de fiches entières. | `backend/src/models/AuditLog.ts:6-7` et `:126-128`, `backend/src/routes/agent/_middleware/audit.ts:113-114` | NCP (art. 5.1.c et 5.1.e) | Index TTL (24 mois prévus), réduire avant/après aux champs modifiés et masquer les champs personnels. |
| R-11 | Les journaux HTTP masquent les jetons de paiement et de désinscription, mais pas ceux des testeurs beta ni des questionnaires Qualiopi, présents dans le chemin de l'URL. Un message de journal contient une adresse e-mail. Aucune durée de conservation des journaux n'est définie. | `backend/src/index.ts:259-266`, `backend/src/routes/beta/index.ts:71`, `backend/src/routes/public/questionnaire.ts:11` et `:50`, `backend/src/routes/admin/members.ts:148` | NCP | Étendre le masquage à `/api/beta/:token` et `/api/public/questionnaire/:token` ; fixer la rétention des journaux. |
| R-12 | Mentions légales incomplètes : pas de forme juridique, de capital, de RCS, de numéro de TVA, de directeur de la publication, de téléphone, ni d'identité de l'hébergeur, que la balise de description annonce pourtant. | `src/pages/Legal.tsx:12` et `:25-38` | NCP (art. 6 III LCEN, art. R123-237 C. com.) | Compléter la page. |
| R-13 | Les mentions obligatoires de la facture dépendent de réglages facultatifs : une facture peut sortir sans SIRET, forme juridique, RCS ou TVA. Pas de date de prestation distincte de la date d'émission, pas de mention d'exonération quand le taux est nul (taux à 0 par défaut), pas d'adresse du client exigée. Les CGV annoncent des pénalités de 3 fois le taux légal, la facture « BCE + 10 points ». Les CGV ne citent que virement et chèque alors que la facture propose le paiement par carte. | `backend/src/lib/pdfBilling.ts:139-150`, `:356-380`, `:410-417` ; `backend/src/routes/admin/billing.ts:179` et `:187` ; `backend/src/models/CompanySettings.ts:64-67` ; `src/pages/CGV.tsx:66-70` ; `src/pages/Legal.tsx:86-90` | NCP (art. L441-9 C. com., art. 242 nonies A CGI) | Bloquer l'émission tant que les réglages société sont incomplets ; ajouter date de prestation et mention d'exonération ; aligner CGV et facture. |
| R-14 | Facture électronique : le Factur-X produit est au profil MINIMUM, non conforme PDF/A-3 d'après le commentaire du code, et désactivé sauf `FACTUR_X_ENABLED=true`. Rien pour la réception par une plateforme agréée (obligatoire pour toutes les entreprises depuis le 1er septembre 2026) ni pour l'émission et l'e-reporting (1er septembre 2027 pour les PME). Les nouvelles mentions (SIREN du client, adresse de livraison, catégorie d'opération, option pour les débits) ne sont pas modélisées. | `backend/src/lib/facturx.ts:1-16`, `backend/src/lib/pdfBilling.ts:484-505`, `backend/src/models/BillingDocument.ts:13-23` | AVJ / expert-comptable | Choisir une plateforme agréée, viser le profil EN 16931, modéliser les nouvelles mentions avant l'été 2027. |
| R-15 | Les identifiants de connexion, mot de passe compris, sont envoyés en clair par e-mail. Le mot de passe Nextcloud d'un stagiaire est stocké tel quel dans la base, alors que `ToolAccess` chiffre les siens. | `backend/src/lib/email/templates/auth.ts:38` et `:52`, `backend/src/models/Intern.ts:41`, `backend/src/routes/admin/interns/core.ts:514-517` | NCP (art. 32) | Lien d'activation à usage unique ; chiffrer avec `secretBox`. |
| R-16 | Nom et e-mail des testeurs beta conservés sans limite ; aucune route de suppression d'un testeur (révocation et rotation seulement), aucune durée par campagne. | `backend/src/models/BetaTester.ts:26-32`, `backend/src/routes/admin/beta/testers.ts` | NCP (art. 5.1.e, 17) | Suppression ou anonymisation à la clôture de la campagne plus un délai ; mention d'information sur la page testeur. |
| R-17 | Sentry est initialisé sur toutes les pages, site public compris, avec traçage des performances, sans information ni choix. Google Fonts et Fontshare sont chargés depuis leurs serveurs : l'IP de chaque visiteur part hors UE avant tout choix. | `src/main.tsx:17`, `src/lib/sentry.ts:17-27`, `index.html:30-42` | AVJ (art. 82 loi Informatique et Libertés, transferts) | Héberger les polices localement (`src/fonts.css` existe déjà) ; limiter Sentry aux espaces connectés ou le déclarer, avec une région UE. |

### Risque faible

| ID | Constat | Emplacement | Nature | Recommandation |
| --- | --- | --- | --- | --- |
| R-18 | Le bandeau cookies propose « Accepter » et « Refuser » alors qu'aucun traceur soumis à consentement n'est posé : les deux boutons n'ont aucun effet. Le site n'utilise d'ailleurs pas de cookie mais le stockage local. Trompeur, sans gravité. | `src/components/CookieConsent.tsx:22-30`, `src/i18n/fr/pubHome.ts:528-532` | AVJ | Remplacer par une simple mention, ou retirer le bandeau. |
| R-19 | Sauvegardes `mongodump` écrites en clair sur le disque du serveur, 7 conservées. Une fiche anonymisée y survit jusqu'à la rotation. | `backend/src/lib/backup.ts:6-7` et `:40` | AVJ (art. 32) | Chiffrer, externaliser, documenter la durée. |
| R-20 | L'activité du formulaire enregistre `consent: true` alors que la fiche porte un consentement `UNKNOWN` : la trace peut être lue à tort comme un accord de prospection. | `backend/src/routes/public/contact.ts:94` et `:136` | NCP mineure | Renommer en accord de traitement de la demande. |
| R-21 | Les PDF de factures sont stockés sur le disque applicatif, sans archivage dédié ni contrôle d'intégrité visible ; la conservation 10 ans repose sur ce disque et sur 7 sauvegardes glissantes. | `backend/src/routes/admin/billing.ts:482`, `docs/security/DATA_GOVERNANCE.md:21` | AVJ (art. L123-22 C. com., L102 B LPF) | Archivage externe horodaté des factures émises. |
| R-22 | Le retrait d'une entrée de la liste de suppression est possible (tracé dans l'audit). Lever l'opposition de quelqu'un sans demande de sa part annule sa désinscription. | `backend/src/routes/admin/crmSuppression.ts:197-212` | AVJ | Exiger un motif et le réserver au super-administrateur si ce n'est pas déjà le cas. |

### Points conformes relevés

- Opposition et liste de suppression revérifiées juste avant chaque envoi : `backend/src/lib/crmSequences.ts:554`, `backend/src/lib/crmRules.ts:371`, `backend/src/routes/admin/interactions.ts:316`, `backend/src/lib/crmBulkEmailGuard.ts:34-56`.
- Désinscription signée, en un clic (RFC 8058), jeton masqué dans les journaux : `backend/src/routes/public/unsubscribe.ts:76`, `backend/src/lib/email/send.ts:96-98`.
- Appels réservés aux contacts professionnels, plages horaires dans le fuseau du prospect, plafond de tentatives, liste de suppression téléphonique : `backend/src/lib/callGuards.ts:85-99`. Le démarchage téléphonique des particuliers, soumis au consentement depuis août 2026, est donc écarté par construction.
- Transcription limitée à l'hôte européen, sans repli : `backend/src/lib/transcription/assemblyai.ts:27-41`. Audio effacé après transcription par défaut, transcriptions et analyses purgées à 12 mois.
- Anonymisation et export d'un lead complets, tiers retirés de l'export : `backend/src/lib/crmPrivacy.ts:377-464` et `:512-646`.
- Mesure d'audience agrégée sans IP ni identifiant : `backend/src/routes/public/analytics.ts:15-36`. Elle ne demande pas de consentement.
- Factures émises non modifiables, correction par avoir : `backend/src/models/BillingDocument.ts:127-134`.

## 4. Écarts entre pages légales et réalité du code

| Ce que dit la page | Ce que fait le code |
| --- | --- |
| Données du formulaire : nom, e-mail, société, message (`Confidentialite.tsx:43-48`) | Téléphone et relevé de qualification aussi (`backend/src/lib/publicContact.ts:8-13`) ; la demande crée une fiche de prospect dans le CRM. |
| Conservation 3 ans après le dernier contact (`Confidentialite.tsx:54`) | Aucune purge active par défaut ; le réglage vaut 36 mois sans modification, le registre interne dit 24 mois. |
| Clients : relation + 5 ans (`Confidentialite.tsx:72`) | Aucune suppression ; le registre interne dit 36 mois, la compta 10 ans. Trois durées différentes. |
| « Cookies techniques » : jeton d'authentification, thème, consentement (`Confidentialite.tsx:79-86`) | Le consentement et les préférences sont en stockage local ; le bandeau n'a aucun effet (R-18). |
| Partage limité à l'hébergeur « OVH / Ionos » et à EmailJS (`Confidentialite.tsx:100-101`) | EmailJS absent du code ; envoi par SMTP Ionos. Une dizaine d'autres destinataires non cités (tableau du §2). Hébergeur à nommer précisément. |
| Aucune mention de prospection | Séquences d'e-mails, règles, appels sortants, enregistrement, transcription, analyse par IA. |
| Droits : écrire à contact@venio.paris (`Confidentialite.tsx:143`) | Outillage réel pour les leads seulement ; rien pour les clients, testeurs, étudiants. Pas de délai de réponse ni de DPO indiqué. |
| CGU : droits d'accès et de rectification seulement (`CGU.tsx:68-73`) | La politique en liste six ; à aligner. |
| CGV : virement ou chèque, pénalités à 3 fois le taux légal (`CGV.tsx:66-70`) | Paiement par carte via Stripe ; facture à « BCE + 10 points ». |
| CGV présentes deux fois (`Legal.tsx:42-140` et `CGV.tsx`) | Deux textes à tenir synchronisés ; risque de divergence. |
| « Dernière mise à jour : mars 2026 » (`Confidentialite.tsx:158`) | Téléphonie, IA, Stripe, beta et app mobile sont postérieurs. |

## 5. Top 5 des actions

1. **Réécrire la politique de confidentialité et les mentions légales** à partir de la cartographie (R-01, R-12), avec la liste des sous-traitants et des transferts ; faire valider par un juriste et réunir les DPA (R-06).
2. **Bloquer la prospection e-mail hors cadre** : garde B2C et consentement dans `checkProspectContact`, lien de désinscription sur tout envoi groupé, texte du formulaire aligné (R-04, R-09).
3. **Corriger la suppression d'un lead** pour qu'elle efface appels, transcriptions et audio et qu'elle conserve l'opposition (R-03).
4. **Activer et étendre la conservation** : purge CRM en production, TTL sur le journal d'audit, durées pour clients, testeurs, messages ; une seule durée par traitement, identique dans le code, le registre et la politique (R-02, R-10, R-16).
5. **Fiabiliser la facturation** : numéro attribué à l'émission, mentions obligatoires bloquantes, plan facture électronique 2027 avec l'expert-comptable (R-05, R-13, R-14).
