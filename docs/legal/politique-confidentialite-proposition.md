# Politique de confidentialité — proposition

> **À valider par un juriste.** Ce texte est une proposition rédigée à partir du code (audit du 7 décembre 2026, `docs/audits/2026-12-07/rgpd-donnees.md`). Ce n'est pas un avis juridique. Il ne remplace pas la page en ligne (`src/pages/Confidentialite.tsx`), qui n'a reçu que des corrections factuelles.
>
> Avant publication, il faut :
>
> - vérifier chaque prestataire, sa localisation et son contrat de sous-traitance (DPA) ;
> - confirmer les durées de conservation, voir `docs/legal/durees-conservation-proposition.md` ;
> - tenir en parallèle un registre des traitements (art. 30 RGPD).
>
> Les passages entre crochets sont à compléter ou à arbitrer.

## 1. Responsable du traitement

Venio, [forme sociale], SIREN 939 549 473, [adresse du siège]. Contact : contact@venio.paris.

[Préciser si un délégué à la protection des données est désigné. Ce n'est pas obligatoire à ce stade, mais un point de contact unique est recommandé.]

## 2. Données traitées, finalités et bases légales

| Traitement | Personnes concernées | Données | Finalité | Base légale | Durée de conservation |
| --- | --- | --- | --- | --- | --- |
| Formulaire de contact | Visiteurs | Nom, prénom, e-mail, téléphone et société (facultatifs), message | Répondre à la demande | Mesures précontractuelles (6.1.b) ou intérêt légitime (6.1.f) | 3 ans après le dernier contact |
| Prospection commerciale | Professionnels (B2B) ; particuliers seulement avec leur consentement | Identité, coordonnées professionnelles, fonction, société, historique des échanges | Proposer nos services | Intérêt légitime pour les professionnels (6.1.f) ; consentement pour les particuliers (art. L34-5 CPCE) | [36] mois après le dernier contact, puis anonymisation |
| Appels téléphoniques de prospection | Professionnels | Numéro, date, durée, interlocuteur Venio | Prospection et suivi | Intérêt légitime (6.1.f) | Comme la fiche du prospect |
| Enregistrement des appels | Interlocuteurs des appels | Voix | Transcription et qualité, avec annonce en début d'appel | [Intérêt légitime ou consentement, à arbitrer] | Supprimé après transcription, au plus [30] jours |
| Transcription et analyse assistée par IA | Interlocuteurs des appels | Texte de l'appel, propositions de mise à jour de la fiche | Qualifier la demande, préparer le suivi | Intérêt légitime (6.1.f) | [12] mois |
| Liste d'opposition | Personnes ayant refusé d'être contactées | E-mail ou numéro, conservé sous forme d'empreinte après suppression de la fiche | Respecter l'opposition | Obligation légale (6.1.c) | Tant que l'opposition doit être respectée |
| Espace client et exécution des prestations | Clients et leurs contacts | Identité, coordonnées, messages, fichiers, projets | Exécuter le contrat | Contrat (6.1.b) | Durée de la relation, puis [3] ans |
| Facturation et comptabilité | Clients, payeurs | Identité, adresse, SIRET, montants | Obligations comptables et fiscales | Obligation légale (6.1.c) | 10 ans (art. L123-22 C. com.) |
| Paiement en ligne | Payeurs | Données de paiement saisies chez Stripe ; Venio ne reçoit pas le numéro de carte | Encaisser les factures | Contrat (6.1.b) | 10 ans pour la trace comptable |
| Signature électronique de devis | Signataires | Nom, adresse IP, navigateur, date | Preuve de l'acceptation | Intérêt légitime (6.1.f) | 5 ans après la fin du contrat |
| Tests de version bêta | Testeurs invités | Nom, e-mail, retours, captures d'écran | Recette produit | Intérêt légitime (6.1.f) | [12] mois après la campagne |
| Application mobile et notifications | Utilisateurs de l'application | Identifiant de l'appareil, jeton de notification | Envoyer les notifications demandées | Contrat (6.1.b) | Jusqu'à la déconnexion ou la révocation |
| Sécurité et journaux | Utilisateurs connectés | E-mail, adresse IP, navigateur, actions réalisées | Sécurité, preuve, traçabilité | Intérêt légitime (6.1.f) | [12] mois |
| Équipe, stagiaires, commerciaux externes | Collaborateurs | Identité, rôle, documents, activité | Gestion des collaborations | Contrat (6.1.b), obligations légales | [Durée de la collaboration + 5 ans] |
| Suivi pédagogique | Étudiants | Identité, présence, évaluations | Suivi des formations | [Contrat ou intérêt légitime de l'établissement, à qualifier : Venio est peut-être sous-traitant] | 36 mois après la dernière session |
| Mesure d'audience | Visiteurs | Compteurs agrégés par page, sans identifiant ni cookie | Statistiques | Intérêt légitime (exemption CNIL de consentement) | 25 mois |

## 3. Destinataires et sous-traitants

Les données ne sont ni vendues ni cédées. Elles sont accessibles à l'équipe Venio habilitée et aux prestataires suivants, qui les traitent pour notre compte :

| Prestataire | Rôle | Données | Localisation | Transfert hors UE |
| --- | --- | --- | --- | --- |
| [Ionos, à confirmer] | Hébergement du serveur | Toutes | [UE] | [Non] |
| [MongoDB Atlas, si utilisé] | Base de données | Toutes | [Région à confirmer] | [À vérifier] |
| Ionos | Envoi des e-mails (SMTP) | Adresse, contenu des e-mails | UE | Non |
| Twilio | Téléphonie, enregistrement | Numéros, voix | Irlande ; société américaine | Possible : clauses contractuelles types ou Data Privacy Framework [à vérifier] |
| AssemblyAI | Transcription | Voix, texte | UE | [À vérifier] |
| Anthropic | Analyse assistée par IA | Fiche prospect, transcription | États-Unis | Oui : [DPF ou clauses types à vérifier] |
| Stripe | Paiement en ligne | Identifiants de facture et de paiement | UE / États-Unis | Oui : [DPF ou clauses types] |
| Sentry | Suivi des erreurs | Erreurs, URL, adresse IP | [Selon le compte] | [À vérifier] |
| Apple (APNs), services de notification web | Notifications | Jeton d'appareil, texte de la notification | États-Unis | Oui |
| Nextcloud [instance à préciser] | Stockage de documents | Documents clients et stagiaires | [À préciser] | [À préciser] |
| Notion | Import de données pédagogiques | Données d'étudiants | États-Unis | Oui |
| Google Fonts, Fontshare | Polices de caractères | Adresse IP du visiteur | États-Unis / Inde | Oui. [Recommandé : héberger les polices localement, ce qui supprime ce transfert] |

Les autorités compétentes peuvent aussi recevoir des données en cas d'obligation légale.

## 4. Cookies et stockage local

Le site n'utilise que des éléments strictement nécessaires :

- le cookie de session de l'espace client et de l'espace d'administration ;
- le choix sur le bandeau cookies ;
- la préférence d'affichage (thème clair ou sombre), conservée dans le stockage local du navigateur.

La mesure d'audience ne dépose aucun cookie et ne conserve aucun identifiant. Aucun traceur publicitaire n'est utilisé.

## 5. Prospection et opposition

- **Prospection par e-mail :**
  - les professionnels peuvent être contactés sur un sujet lié à leur activité, sauf opposition ;
  - les particuliers ne le sont qu'avec leur consentement préalable.
- **Désinscription :** chaque e-mail de prospection ou groupé contient un lien de désinscription, actif en un clic.
- **Opposition :** une fois exprimée, elle est enregistrée et revérifiée avant chaque envoi ou appel. Si la fiche est supprimée, seule une empreinte de l'adresse ou du numéro est conservée, pour que l'opposition reste respectée.
- **Démarchage téléphonique :** il ne vise que des numéros professionnels. [Préciser la consultation de Bloctel si des particuliers peuvent être appelés.]
- **Enregistrement des appels :** il est annoncé en début d'appel, et vous pouvez vous y opposer à ce moment-là.

## 6. Décisions automatisées

L'analyse assistée par IA propose des mises à jour de la fiche prospect, comme le besoin exprimé ou une prochaine action. Un membre de l'équipe les valide. Aucune décision produisant des effets juridiques n'est prise sur cette seule base.

## 7. Sécurité

Les mesures en place sont les suivantes :

- les mots de passe sont stockés hachés ;
- les échanges sont chiffrés (HTTPS) ;
- l'accès aux données est réservé aux personnes habilitées et protégé par double authentification pour les administrateurs ;
- les actions sensibles sont journalisées ;
- les données sont sauvegardées régulièrement.

## 8. Vos droits

Vous disposez des droits suivants :

- accès ;
- rectification ;
- effacement ;
- limitation ;
- portabilité ;
- opposition, notamment à la prospection, à tout moment et sans justification ;
- directives sur le sort de vos données après votre décès.

Pour les exercer, écrivez à contact@venio.paris. Nous répondons dans un délai d'un mois.

Les données sont exportées dans un format structuré (JSON). L'effacement anonymise la fiche et efface les appels, enregistrements et transcriptions associés. Seule reste l'empreinte qui permet de respecter une opposition, ainsi que les pièces comptables que la loi oblige à conserver.

Vous pouvez introduire une réclamation auprès de la CNIL (www.cnil.fr).

## 9. Modification

[Date de mise à jour.] En cas de changement important, nous informons les clients par e-mail.
