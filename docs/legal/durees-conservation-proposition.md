# Durées de conservation — proposition

> **Proposition à valider par le propriétaire, et par un juriste pour les durées légales.** Ce document fixe les durées par défaut du code. Il n'active aucune suppression réelle : la purge du CRM reste en simulation tant qu'un SUPER_ADMIN ne l'a pas activée.

## Ce que le code applique

| Traitement | Réglage | Défaut proposé | Bornes | Action à l'échéance | Mode |
| --- | --- | --- | --- | --- | --- |
| Leads non gagnés inactifs | `CrmSettings.retentionMonths` | 36 mois sans échange ni modification | 6 à 120 mois | Anonymisation de la fiche ; les statistiques restent | Simulation par défaut |
| Appels (numéro composé) | `CrmSettings.callRetentionMonths` | 24 mois | 6 à 120 mois | Numéro neutralisé | Simulation par défaut |
| Enregistrements audio | `CrmSettings.callRecording.keepAudioDays` | Effacés dès la transcription (0 jour) | 0 à 180 jours | Effacement chez Twilio et en local | Toujours actif |
| Enregistrements encore conservés au-delà de la durée des appels | `CrmSettings.callRetentionMonths` | 24 mois | 6 à 120 mois | Mis à échéance, puis effacés | Simulation par défaut |
| Transcriptions d'appels | `CrmSettings.callTranscription.retentionMonths` | 12 mois | 1 à 36 mois | Suppression | Toujours actif |
| Analyses d'appels (IA) | `CrmSettings.callAnalysis.retentionMonths` | 12 mois | 1 à 12 mois | Suppression | Toujours actif |
| Journal d'audit (`AuditLog`) | Variable `AUDIT_LOG_RETENTION_DAYS` | Aucune expiration tant que la variable est absente ; 730 jours (24 mois) recommandés | 90 à 3650 jours ; 0 ou absente = illimité | Expiration par index TTL MongoDB | Inactif tant que la variable n'est pas définie |
| Exécutions de règles CRM (`CrmRuleRun`) | Fixe | 90 jours | — | Expiration TTL | Toujours actif |
| Liste « ne pas contacter » | — | Tant que l'opposition doit être respectée | — | Après suppression de la fiche, seule une empreinte SHA-256 est conservée | — |

**Mode réel.** Un seul interrupteur, `retentionPurgeEnabled`, couvre les catégories marquées « Simulation par défaut » :

- seul un SUPER_ADMIN peut le basculer, et l'API refuse les autres rôles avec `403 SUPER_ADMIN_REQUIRED` ;
- les durées restent modifiables par un administrateur du CRM.

**Rapport de simulation.** `GET /api/admin/crm/retention/report` renvoie, pour chaque catégorie :

- la durée appliquée ;
- l'action à l'échéance ;
- le nombre d'éléments échus ;
- une ligne de synthèse en français.

Ce rapport ne modifie jamais rien, même en mode réel. La tâche quotidienne `crm.retention_purge` (04:00, heure de Paris) écrit le même rapport dans ses détails d'exécution.

**Journal d'audit.** Rien n'expire tant que `AUDIT_LOG_RETENTION_DAYS` n'est pas définie en production. Dès qu'elle l'est (par exemple 730), MongoDB supprime les entrées plus anciennes que cette durée : la suppression est irréversible.

## Durées proposées et justification

| Traitement | Durée proposée | Référence |
| --- | --- | --- |
| Prospects sans réponse | 3 ans après le dernier contact | CNIL, référentiel « gestion commerciale » : 3 ans à compter du dernier contact émanant du prospect |
| Appels de prospection | 2 ans | À arbitrer. Le numéro reste utile au suivi commercial et au pilotage ; au-delà, seules les statistiques comptent |
| Enregistrements audio | Effacés après transcription ; 6 mois au plus s'ils sont conservés | CNIL, enregistrement des appels : 6 mois au plus |
| Documents d'analyse (transcriptions, analyses) | 1 an | CNIL : 1 an au plus pour les documents d'analyse issus des enregistrements |
| Journal d'audit et de sécurité | 24 mois | Défaut de `docs/security/DATA_GOVERNANCE.md`. La CNIL recommande 6 mois à 1 an pour la journalisation : le propriétaire peut réduire à 365 jours |
| Clients | Durée de la relation, puis 3 à 5 ans | 5 ans (prescription civile) pour la preuve du contrat |
| Factures et pièces comptables | 10 ans | Art. L123-22 du Code de commerce. Non purgées par le code |

## Non couvert par une purge automatique

Ces traitements restent sans purge automatique. Ce sont des décisions à prendre, pas des oublis du code.

- **Comptes clients, messages, documents :**
  - leur suppression touche aux obligations contractuelles et comptables ;
  - l'effacement d'un client se fait au cas par cas, sur demande (voir l'export et l'effacement RGPD du client).
- **Testeurs bêta, stagiaires, pédagogie :** les durées restent à fixer (12 mois après la campagne, 36 mois après la dernière session ?).
- **Journaux techniques (pino, Sentry) :** leur durée se règle chez l'hébergeur et dans Sentry, pas dans le dépôt.
- **Sauvegardes :** les 7 dernières sont conservées. Une donnée effacée disparaît des sauvegardes au plus tard 7 jours après.

## Décisions attendues du propriétaire

1. Valider ou ajuster chaque durée ci-dessus.
2. Après lecture du rapport de simulation, activer la purge réelle (`retentionPurgeEnabled`) en tant que SUPER_ADMIN.
3. Confirmer la durée du journal d'audit (730 ou 365 jours) et régler `AUDIT_LOG_RETENTION_DAYS` en production.
