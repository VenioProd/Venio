// Moment « Suivre » du CRM (lot 3 de la refonte) : pipeline, comptes clients, partenaires.
const crmSuivre = {
  'crmSuivre.pipeline.lede':
    '{count, plural, =0 {Aucun lead ouvert} one {# lead ouvert} other {# leads ouverts}} pour {open}, dont {weighted} une fois pondérés par l’avancement de chaque lead.',
  'crmSuivre.pipeline.viewAria': 'Affichage du pipeline',
  'crmSuivre.pipeline.viewTable': 'Tableau',
  'crmSuivre.pipeline.viewKanban': 'Kanban',
  'crmSuivre.pipeline.colorsOn': 'Couleurs : oui',
  'crmSuivre.pipeline.colorsOff': 'Couleurs : non',
  'crmSuivre.pipeline.colorsHint':
    'Colorer les fiches selon le dernier appel : vert signé, orange à rappeler, jaune sans réponse, rouge a dit non, gris ne pas contacter',
  'crmSuivre.pipeline.filtersAria': 'Filtres du pipeline',
  'crmSuivre.pipeline.quickViewsAria': 'Vues rapides',
  'crmSuivre.stat.count': 'leads ouverts',
  'crmSuivre.stat.open': 'montant total',
  'crmSuivre.stat.weighted': 'pondéré',
  'crmSuivre.stat.idle': 'sans activité depuis 7 j',
  'crmSuivre.stat.late': 'relances en retard',
  'crmSuivre.stat.lateNone': 'tout est à jour',
  'crmSuivre.kanban.hint':
    'Glissez une carte dans une autre colonne pour changer le statut du lead. Les montants et la pondération se recalculent.',
  'crmSuivre.kanban.columnsAria': 'Colonnes du pipeline',
  'crmSuivre.kanban.columnAria': '{status}, {count, plural, =0 {aucun lead} one {# lead} other {# leads}}',
  'crmSuivre.kanban.weighting': 'Pondération {percent} %',
  'crmSuivre.kanban.weighted': '{amount} pondérés',
  'crmSuivre.chip.lateDays': 'Relance en retard de {count, plural, one {# jour} other {# jours}}',
  'crmSuivre.chip.late': 'Relance en retard',
  'crmSuivre.chip.lateShort': 'En retard',
  'crmSuivre.chip.hold': 'Retenue pour opposition à décider',
  'crmSuivre.chip.holdShort': 'Retenue',
  'crmSuivre.chip.handoff': 'Transmise au closer',
  'crmSuivre.table.empty.text': 'Modifiez les filtres ou effacez la recherche pour revoir les leads.',
  'crmSuivre.table.empty.action': 'Réinitialiser les filtres',
  'crmSuivre.accounts.lede':
    'Un compte naît quand un lead est converti en client depuis sa fiche. Retrouvez ici l’état, la santé et le responsable de chaque compte.',
  'crmSuivre.accounts.note':
    'Un compte client ouvre l’espace client, les devis et les factures : tout ce qui suit la signature se gère dans Projets et Comptabilité.',
  'crmSuivre.accounts.filtersAria': 'Filtres des comptes clients',
  'crmSuivre.accounts.viewAria': 'Affichage des comptes',
  'crmSuivre.partners.team': 'Équipe externe',
  'crmSuivre.partners.detailAria': 'Détail du commercial',
  'crmSuivre.stat.wonMonth': '{count, plural, one {# gagné} other {# gagnés}}',
  'crmSuivre.stat.wonMonthHint': 'ce mois, {amount}, et {lost, plural, one {# perdu} other {# perdus}}',
  'crmSuivre.view.mine': 'Mes fiches',
  'crmSuivre.view.unassigned': 'Sans propriétaire',
  'crmSuivre.chip.analysis': 'Analyse à valider',
  'crmSuivre.chip.voicemail': 'Répondeur au dernier appel',
  'crmSuivre.kanban.more': '+ {count, plural, one {# autre lead} other {# autres leads}}, {amount}',
  'crmSuivre.kanban.less': 'Réduire la colonne',
  'crmSuivre.callCheck.aria': 'Pays et heure locale du prospect',
  'crmSuivre.callCheck.outsideTitle': 'Hors plage chez le prospect',
  'crmSuivre.callCheck.outsideBody':
    'Il est {time} chez le prospect ({country}), en dehors de la plage d’appel des réglages du CRM : l’appel sera refusé jusqu’à sa réouverture.',
  'crmSuivre.partners.lists': 'Listes d’appel',
  'crmSuivre.partners.listName': 'Liste',
  'crmSuivre.partners.listLeads': 'Fiches',
  'crmSuivre.partners.listHandedOff': 'Transmises au closer',
  'crmSuivre.partners.noList': 'Fiches hors liste',
  'crmSuivre.partners.noLists': 'Aucune fiche pour ce commercial.',
  'crmSuivre.partners.asideAria': 'Règles des commerciaux externes',
  'crmSuivre.partners.handoffTitle': 'Passage au closer',
  'crmSuivre.partners.handoffBody':
    'Le commercial externe transmet au closer une fiche en cours. Elle est assignée au closer désigné dans les réglages du CRM, ou, à défaut, reste sans responsable et les super-administrateurs sont prévenus. L’externe la garde en lecture seule et ne l’appelle plus ; l’équipe l’appelle et lit les appels qu’il y a passés.',
  'crmSuivre.partners.commissionTitle': 'Commission',
  'crmSuivre.partners.commissionBody':
    '{rate} % du HT encaissé des clients nés de la conversion de ses fiches. Un remboursement reprend la commission au même taux. Les commissions dues sont marquées versées depuis l’onglet Commissions.',
}

export default crmSuivre
