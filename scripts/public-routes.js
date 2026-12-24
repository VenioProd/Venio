// Pages publiques servies avec <meta name="robots" content="noindex"> : prérendues, mais hors sitemap.
export const NOINDEX_PATHS = ['/legal', '/cgu', '/cgv', '/confidentialite']

// Single source of truth for public, indexable pages. It feeds both sitemap.xml
// and the static HTML emitted for crawlers that do not execute JavaScript.
export const SITE_URL = 'https://venio.paris'

/** Les seize plateformes de démonstration. Textes tenus identiques à `src/i18n/fr/pubDemos.ts` par un test. */
const plateformes = [
  {
    slug: 'avocats',
    metier: 'Avocats',
    titre: 'Le cabinet voit venir ses échéances',
    resume: 'Dossiers, délais, temps passé et factures.',
    chapo: 'Un cabinet en droit des affaires suit ses dossiers, et son client sait où en est son affaire.',
  },
  {
    slug: 'photographe',
    metier: 'Photographe',
    titre: 'De la prise de vue au choix des images',
    resume: 'Devis, tri des images et choix du client.',
    chapo: 'Un photographe d’architecture prépare ses devis et livre ses galeries, où le client choisit ses vues.',
  },
  {
    slug: 'architecte',
    metier: 'Architectes',
    titre: 'Le chantier se suit sur la maquette',
    resume: 'Phases, réserves sur la maquette et honoraires.',
    chapo: 'Une agence relie ses phases, ses entreprises et son budget, et le maître d’ouvrage valide en ligne.',
  },
  {
    slug: 'orthodontiste',
    metier: 'Orthodontiste',
    titre: 'Un traitement expliqué dent par dent',
    resume: 'Rendez-vous, traitements, laboratoire et échéanciers.',
    chapo: 'Une clinique suit ses patients, ses fauteuils et ses gouttières, et chaque patient voit sa progression.',
  },
  {
    slug: 'voiliers',
    metier: 'Location de voiliers',
    titre: 'Toute la flotte sur une seule page',
    resume: 'Réservations, flotte, états des lieux et cautions.',
    chapo: 'Un loueur de voiliers place ses séjours et ses entretiens, et le client prépare son départ.',
  },
  {
    slug: 'joaillier',
    metier: 'Joaillier',
    titre: 'La bague suivie du dessin à l’écrin',
    resume: 'Bague composée en direct et suivie à l’établi.',
    chapo: 'Une maison organise son atelier et ses pierres, et le client suit la fabrication de sa bague.',
  },
  {
    slug: 'expert-comptable',
    metier: 'Expert-comptable',
    titre: 'Le client voit sa trésorerie avant qu’elle ne manque',
    resume: 'Trésorerie, échéances, pièces et lettres de mission.',
    chapo: 'Un cabinet suit ses échéances et ses relances, et ses clients lisent leur situation en ligne.',
  },
  {
    slug: 'vigneron',
    metier: 'Vigneron',
    titre: 'De la parcelle à la caisse livrée',
    resume: 'Allocations, commandes, visites, parcelles et chai.',
    chapo: 'Un domaine relie ses vignes, ses cuvées et ses clients, et chacun réserve son allocation.',
  },
  {
    slug: 'coach-sportif',
    metier: 'Coach sportif',
    titre: 'Chaque séance prépare la suivante',
    resume: 'Cours, listes d’attente, programmes et abonnements.',
    chapo: 'Un studio remplit ses cours et construit des programmes, et chaque membre suit ses progrès.',
  },
  {
    slug: 'kinesitherapeute',
    metier: 'Kinésithérapeute',
    titre: 'Le patient voit qu’il progresse',
    resume: 'Rendez-vous, bilans, exercices et ordonnances.',
    chapo: 'Un cabinet suit ses séances et ses bilans, et le patient continue ses exercices chez lui.',
  },
  {
    slug: 'architecte-interieur',
    metier: 'Architecte d’intérieur',
    titre: 'Une ambiance choisie avec son prix',
    resume: 'Planche de matières, validations, achats et livraisons.',
    chapo: 'Un studio compose ses pièces et suit ses achats, et le client valide poste par poste.',
  },
  {
    slug: 'mariages',
    metier: 'Mariages',
    titre: 'Le grand jour tient dans un seul dossier',
    resume: 'Budget partagé, plan de table et déroulé du jour.',
    chapo: 'Une maison d’organisation et les mariés partagent le budget, les invités et les prestataires.',
  },
  {
    slug: 'torrefacteur',
    metier: 'Torréfacteur',
    titre: 'Le café arrive à la bonne date',
    resume: 'Boutique, abonnements, tournées et torréfaction.',
    chapo: 'Une brûlerie relie ses lots et ses tournées à vélo, et l’abonné avance ou saute une livraison.',
  },
  {
    slug: 'tatoueur',
    metier: 'Tatoueur',
    titre: 'Voir le dessin en place avant la séance',
    resume: 'Dessins, essai sur silhouette, acompte et cicatrisation.',
    chapo: 'Un studio reçoit ses demandes avec la zone et la taille, et le client essaie son dessin.',
  },
  {
    slug: 'psychologue',
    metier: 'Psychologue',
    titre: 'Une semaine qui laisse de la place',
    resume: 'Rendez-vous, espace patient et semaine équilibrée.',
    chapo: 'Un cabinet organise ses consultations et ses pauses, et le patient décide de ce qu’il partage.',
  },
  {
    slug: 'immobilier',
    metier: 'Agence immobilière',
    titre: 'Le bon bien trouve le bon acquéreur',
    resume: 'Biens, visites, offres et rapprochement avec les acquéreurs.',
    chapo: 'Une agence relie ses mandats, ses visites et ses offres, que vendeurs et acquéreurs suivent en ligne.',
  },
]

export const publicRoutes = [
  {
    path: '',
    priority: '1.0',
    changefreq: 'weekly',
    title: 'Venio, conseil et studio web à Paris | Venio',
    description:
      'Nous vous aidons à choisir vos priorités et à faire connaître votre offre. À Paris, notre studio conçoit vos sites et vos outils de gestion.',
    h1: 'Une plateforme à la mesure de votre métier',
    content: 'Venio, conseil et studio à Paris. Votre stratégie, votre communication et vos outils de travail.',
  },
  {
    path: '/services/sites',
    priority: '0.9',
    changefreq: 'monthly',
    title: 'Sites web et plateformes sur mesure à Paris | Venio',
    description:
      'Site public, espace client et outil de gestion conçus pour votre métier. Comparez les cinq formules sur devis et les garanties de Venio.',
    h1: 'Votre métier, écran par écran',
    content: 'Des sites et des plateformes sur mesure, de la première fiche client au tableau de bord.',
  },
  {
    path: '/conseil-communication',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Conseil en stratégie et communication à Paris | Venio',
    description:
      'Choisissez les actions à poursuivre et celles à arrêter. Venio vous remet un plan de communication adapté au temps dont dispose votre équipe.',
    h1: 'Choisir ce qui mérite votre budget',
    content: 'Nous examinons vos dépenses de communication et vous aidons à décider lesquelles poursuivre.',
  },
  {
    path: '/realisations',
    priority: '0.8',
    changefreq: 'weekly',
    title: 'Réalisations : sites, logiciels et seize plateformes à essayer | Venio',
    description:
      'Découvrez les sites et logiciels conçus par Venio, puis ouvrez seize plateformes de démonstration imaginées pour autant de métiers.',
    h1: 'Les projets réalisés par Venio',
    content: 'Des sites, des logiciels et des simulations.',
  },
  {
    path: '/methode',
    priority: '0.7',
    changefreq: 'monthly',
    title: 'Les étapes d’un projet web chez Venio | Venio',
    description:
      'Du premier échange à la remise du code, découvrez ce que Venio vous livre à chaque étape et les décisions qui vous reviennent.',
    h1: 'Du premier échange à la livraison',
    content: 'Vous savez quand intervenir et ce que vous pourrez vérifier avant la mise en ligne.',
  },
  {
    path: '/a-propos',
    priority: '0.7',
    changefreq: 'monthly',
    title: 'À propos, conseil et studio web à Paris | Venio',
    description:
      'Découvrez le studio parisien qui conçoit Yumi et Jiraya, ses choix de travail et ses pôles en communication juridique et en formation.',
    h1: 'Venio, conseil et studio web à Paris',
    content:
      'Nous conseillons les entreprises sur leur communication, concevons leurs outils de travail et développons nos propres logiciels.',
  },
  {
    path: '/contact',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Contacter Venio, conseil et studio web à Paris | Venio',
    description:
      'Décrivez votre besoin à Venio, même si vous hésitez encore sur la solution. Nous vous répondons sous 48 h ouvrées, sans engagement.',
    h1: 'Parlez-nous de votre projet',
    content:
      'Vous pouvez nous écrire même si la solution reste à définir. Nous vous répondons sous 48 h ouvrées, sans engagement.',
  },
  ...plateformes.map(({ slug, metier, titre, resume, chapo }) => ({
    path: `/realisations/plateformes/${slug}`,
    priority: '0.6',
    changefreq: 'monthly',
    title: `${metier} : plateforme de démonstration | Venio`,
    description: `${titre}. ${resume} Entreprise fictive, démonstration conçue par Venio.`,
    h1: titre,
    content: chapo,
  })),
  {
    path: '/legal',
    priority: '0.3',
    changefreq: 'yearly',
    title: 'Mentions légales | Venio',
    description: 'Mentions légales du site venio.paris.',
    h1: 'Mentions légales',
    content: 'Informations légales, conditions générales de vente et informations relatives au site venio.paris.',
  },
  {
    path: '/cgu',
    priority: '0.3',
    changefreq: 'yearly',
    title: 'Conditions générales d’utilisation | Venio',
    description: 'Conditions générales d’utilisation du site venio.paris.',
    h1: 'Conditions générales d’utilisation',
    content: 'Conditions d’accès et d’utilisation des services proposés sur venio.paris.',
  },
  {
    path: '/cgv',
    priority: '0.3',
    changefreq: 'yearly',
    title: 'Conditions générales de vente | Venio',
    description: 'Conditions générales de vente de Venio.',
    h1: 'Conditions générales de vente',
    content: 'Conditions applicables aux prestations et services proposés par Venio.',
  },
  {
    path: '/confidentialite',
    priority: '0.3',
    changefreq: 'yearly',
    title: 'Politique de confidentialité | Venio',
    description: 'Politique de confidentialité et informations sur les données personnelles de Venio.',
    h1: 'Politique de confidentialité',
    content: 'Informations sur la collecte, l’utilisation et la protection des données personnelles par Venio.',
  },
  {
    path: '/accessibilite',
    priority: '0.3',
    changefreq: 'yearly',
    title: 'Déclaration d’accessibilité | Venio',
    description:
      'Déclaration d’accessibilité de Venio : état de conformité au RGAA 4.1, non-conformités connues et contact.',
    h1: 'Déclaration d’accessibilité',
    content: 'État de conformité au RGAA 4.1, contenus non accessibles, contact et voies de recours.',
  },
]
