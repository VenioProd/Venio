/** Écrans admin RGPD : rapport de conservation (R-02), export et effacement d'un client (R-08). */
const fr = {
  'rgpdAdmin.retention.title': 'Rapport de conservation',
  'rgpdAdmin.retention.intro':
    'Ce rapport est une simulation : il compte ce que la purge de conservation traiterait aujourd’hui, sans rien modifier.',
  'rgpdAdmin.retention.adminOnly': 'Le rapport de conservation est réservé aux administrateurs du CRM.',
  'rgpdAdmin.retention.loading': 'Calcul du rapport…',
  'rgpdAdmin.retention.loadError': 'Impossible de calculer le rapport de conservation.',
  'rgpdAdmin.retention.refresh': 'Recalculer',
  'rgpdAdmin.retention.computedAt': 'Calculé le {date}',
  'rgpdAdmin.retention.cutoff': 'Date limite pour les leads : {date}',
  'rgpdAdmin.retention.nextPass': 'Au prochain passage, au plus {count} lead(s) seraient traités.',
  'rgpdAdmin.retention.state.title': 'Purge réelle',
  'rgpdAdmin.retention.state.enabled': 'Activée',
  'rgpdAdmin.retention.state.disabled': 'Désactivée',
  'rgpdAdmin.retention.state.enabledDesc':
    'La tâche quotidienne anonymise et neutralise réellement les éléments échus soumis à la purge.',
  'rgpdAdmin.retention.state.disabledDesc':
    'La tâche quotidienne ne fait que compter : aucun lead n’est anonymisé, aucun appel n’est neutralisé.',
  'rgpdAdmin.retention.state.owner':
    'Activer ou désactiver la purge réelle est une décision qui appartient au propriétaire de Venio. Cet écran l’affiche en lecture seule.',
  'rgpdAdmin.retention.col.category': 'Traitement',
  'rgpdAdmin.retention.col.retention': 'Durée appliquée',
  'rgpdAdmin.retention.col.action': 'À l’échéance',
  'rgpdAdmin.retention.col.due': 'Éléments échus',
  'rgpdAdmin.retention.col.mode': 'Déclenchement',
  'rgpdAdmin.retention.mode.automatic': 'Automatique',
  'rgpdAdmin.retention.mode.purge': 'Purge réelle',
  'rgpdAdmin.retention.automaticNote':
    'Les traitements « Automatique » expirent d’eux-mêmes, que la purge réelle soit activée ou non.',
  'rgpdAdmin.retention.months': '{count} mois',
  'rgpdAdmin.retention.monthsInactive': '{count} mois sans échange ni modification',
  'rgpdAdmin.retention.monthsAtMost': '{count} mois au plus',
  'rgpdAdmin.retention.cat.leads': 'Leads non gagnés inactifs',
  'rgpdAdmin.retention.cat.calls': 'Appels (numéro composé)',
  'rgpdAdmin.retention.cat.recordings': 'Enregistrements audio encore conservés',
  'rgpdAdmin.retention.cat.transcripts': 'Transcriptions et analyses d’appels',
  'rgpdAdmin.retention.cat.auditLogs': 'Journal d’audit',
  'rgpdAdmin.retention.act.leads': 'Anonymisation (statistiques conservées)',
  'rgpdAdmin.retention.act.calls': 'Numéro neutralisé',
  'rgpdAdmin.retention.act.recordings': 'Effacement chez l’opérateur et en local',
  'rgpdAdmin.retention.act.transcripts': 'Suppression par leur purge quotidienne',
  'rgpdAdmin.retention.act.auditLogs': 'Expiration automatique',

  'rgpdAdmin.client.title': 'Données personnelles (RGPD)',
  'rgpdAdmin.client.intro':
    'Droit d’accès et de portabilité : l’export contient tout ce que Venio détient sur ce compte, au format JSON, sans mot de passe ni secret.',
  'rgpdAdmin.client.export': 'Exporter les données',
  'rgpdAdmin.client.exporting': 'Export en cours…',
  'rgpdAdmin.client.exportDone': 'Export des données téléchargé.',
  'rgpdAdmin.client.exportError': 'Impossible d’exporter les données du client.',
  'rgpdAdmin.client.erase': 'Effacer les données',
  'rgpdAdmin.client.erasing': 'Effacement…',
  'rgpdAdmin.client.eraseDone': 'Données personnelles du client effacées.',
  'rgpdAdmin.client.eraseError': 'Impossible d’effacer les données du client.',
  'rgpdAdmin.client.eraseIntro':
    'Droit à l’effacement : le compte est anonymisé, pas supprimé. L’opération est définitive.',
  'rgpdAdmin.client.erased': 'Données personnelles effacées le {date}.',
  'rgpdAdmin.client.notArchived':
    'Archivez d’abord le client : l’effacement intervient après la fin de la relation, jamais avant.',
  'rgpdAdmin.client.superAdminOnly': 'Seul un super-administrateur peut effacer les données d’un client.',
  'rgpdAdmin.client.deletedTitle': 'Effacé',
  'rgpdAdmin.client.deleted.identity': 'Nom, coordonnées, adresse, site et étiquettes du compte',
  'rgpdAdmin.client.deleted.contacts': 'Contacts, notes internes et journal d’activité',
  'rgpdAdmin.client.deleted.access': 'Accès au compte : mot de passe, double authentification, sessions, appareils',
  'rgpdAdmin.client.keptTitle': 'Conservé (obligations légales et contrat)',
  'rgpdAdmin.client.kept.company': 'Raison sociale, qui figure sur les pièces comptables',
  'rgpdAdmin.client.kept.projects': 'Projets, messages et documents (exécution du contrat)',
  'rgpdAdmin.client.kept.billing': 'Factures, avoirs, devis et écritures comptables (10 ans)',
  'rgpdAdmin.client.confirmTitle': 'Effacer les données personnelles de ce client ?',
  'rgpdAdmin.client.confirmMessage':
    'Le compte sera anonymisé et ne pourra plus servir. Cette opération ne peut pas être annulée.',
  'rgpdAdmin.client.confirmTypeLabel': 'Pour confirmer, tapez l’adresse e-mail du client : {email}',
  'rgpdAdmin.client.confirmAction': 'Effacer définitivement',
} as const

export default fr
