const crmPlan = {
  'crmPlan.title': 'Plan du CRM',
  'crmPlan.lede':
    'Où se trouve chaque fonction d’aujourd’hui dans ce découpage par moments du travail. Les neuf onglets d’hier se répartissent en cinq entrées, et chaque fonction n’a qu’une place.',
  'crmPlan.moment.aujourdhui': 'Ce qu’il faut faire maintenant : retards, rappels, analyses, rendez-vous.',
  'crmPlan.moment.prospection': 'Trouver : niches, prospects repérés par les agents, maquettes et messages.',
  'crmPlan.moment.prospecter': 'Appeler : le poste d’appel, les scripts et leur rapport.',
  'crmPlan.moment.suivre': 'Faire avancer : pipeline, fiches, comptes clients, partenaires.',
  'crmPlan.moment.piloter': 'Régler et mesurer : prévisions, automatisations, réglages.',
  'crmPlan.tableTitle': 'Où se trouve chaque fonction d’avant',
  'crmPlan.col.before': 'Fonction d’avant',
  'crmPlan.col.now': 'Où elle se trouve',
  'crmPlan.col.moment': 'Moment',

  // ── Une ligne par fonction : ce qu'elle était, et ce qu'elle regroupait ──
  'crmPlan.row.queue.old': 'À traiter',
  'crmPlan.row.queue.detail':
    'File de travail : en retard, aujourd’hui, cette semaine, à ne pas laisser filer ; contacté, note, reporter, appeler.',
  'crmPlan.row.table.old': 'Leads, tableau',
  'crmPlan.row.table.detail': 'Colonnes au choix, filtres, vues, édition en ligne, actions groupées, export CSV.',
  'crmPlan.row.kanban.old': 'Leads, Kanban',
  'crmPlan.row.kanban.detail': 'Colonnes par statut, glisser-déposer, montants pondérés.',
  'crmPlan.row.lead.old': 'Fiche lead',
  'crmPlan.row.lead.detail':
    'Statut, entité, chaleur, assignation, prochaine action, écrire, consigner un échange, fusionner, doublons, convertir en client, chaîne commerciale, séquences, données personnelles.',
  'crmPlan.row.desk.old': 'Poste d’appel de l’équipe',
  'crmPlan.row.desk.detail':
    'File, modes Au clic, Aperçu et Power dialer, barre d’appel, transcription en direct, opposition, résultat, pays et heure locale, hors plage.',
  'crmPlan.row.analysis.old': 'Appel analysé',
  'crmPlan.row.analysis.detail':
    'Transcript, résumé, informations champ par champ, chaleur par critère, actions proposées, retenue d’opposition.',
  'crmPlan.row.pilotage.old': 'Pilotage',
  'crmPlan.row.pilotage.detail': 'Prévisions, objectifs, entonnoir, vitesse, pertes, sources et responsables.',
  'crmPlan.row.scripts.old': 'Rapports de scripts',
  'crmPlan.row.scripts.detail':
    'Conversion contre objectif, objections, ce qui fait avancer ou perdre, changements de script.',
  'crmPlan.row.automations.old': 'Automatisations',
  'crmPlan.row.automations.detail':
    'Règles, déclencheurs, actions, simulation, modèles, journal d’exécution ; séquences d’e-mails et leurs inscriptions.',
  'crmPlan.row.accounts.old': 'Comptes clients',
  'crmPlan.row.accounts.detail': 'Comptes issus des leads convertis.',
  'crmPlan.row.partners.old': 'Partenaires',
  'crmPlan.row.partners.detail':
    'Commerciaux externes : listes d’appel, passage au closer, commissions de 10 % de l’encaissé.',
  'crmPlan.row.settings.old': 'Réglages du CRM',
  'crmPlan.row.settings.detail':
    'Dix-sept sections : statuts, qualification, score, assignation, doublons, alertes, escalade, notifications, rapports, conservation, appels, téléphonie, enregistrement, transcription, analyse, rapport de scripts, numéros opposés.',

  // ── Liens (le libellé dit où l'on arrive) ──
  'crmPlan.link.queue.jour': 'Aujourd’hui',
  'crmPlan.link.queue.semaine': 'Cette semaine',
  'crmPlan.link.queue.filer': 'À ne pas laisser filer',
  'crmPlan.link.table': 'Suivre, Pipeline, Tableau',
  'crmPlan.link.kanban': 'Suivre, Pipeline, Kanban',
  'crmPlan.link.lead': 'Suivre, Pipeline : ouvrez un lead',
  'crmPlan.link.desk': 'Appeler, Poste d’appel',
  'crmPlan.link.analysis.lead': 'Sur la fiche, Appels et analyses',
  'crmPlan.link.analysis.validate': 'À valider, dans Aujourd’hui',
  'crmPlan.link.analysis.hold': 'Décision de retenue, dans Aujourd’hui',
  'crmPlan.link.pilotage': 'Piloter, Prévisions et objectifs',
  'crmPlan.link.scripts': 'Appeler, Scripts et rapport',
  'crmPlan.link.automations': 'Piloter, Automatisations',
  'crmPlan.link.automations.regles': 'Règles',
  'crmPlan.link.automations.modeles': 'Modèles',
  'crmPlan.link.automations.sequences': 'Séquences',
  'crmPlan.link.automations.journal': 'Journal',
  'crmPlan.link.accounts': 'Suivre, Comptes clients',
  'crmPlan.link.partners': 'Suivre, Partenaires',
  'crmPlan.link.settings': 'Piloter, Réglages',
  'crmPlan.link.settings.pipeline': 'Pipeline et qualification',
  'crmPlan.link.settings.alerts': 'Alertes et notifications',
  'crmPlan.link.settings.telephonie': 'Téléphonie',
  'crmPlan.link.settings.analyse': 'Analyse et chaleur',
  'crmPlan.link.settings.opposes': 'Numéros opposés',
  'crmPlan.link.settings.conservation': 'Conservation',

  // ── Commercial externe ──
  'crmPlan.external.title': 'Pour un commercial externe',
  'crmPlan.external.text':
    'Un commercial externe n’utilise pas ces écrans : il travaille dans son espace, /commercial, avec ses fiches, son poste d’appel et ses rappels. Cet espace n’a pas changé. Les moments « Piloter », les comptes clients et les partenaires ne lui sont pas montrés.',
  'crmPlan.empty': 'Aucun écran du CRM n’est ouvert à votre profil.',
}

export default crmPlan
