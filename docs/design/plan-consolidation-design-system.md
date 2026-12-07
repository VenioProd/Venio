# Plan de consolidation du design system

Date : 2026-12-07 · Suite de l'audit `docs/audits/2026-12-07/ui.md` (constats UI-05, UI-08) · Statut : proposition, rien n'est engagé.

Ce plan chiffre les deux chantiers laissés hors du lot « nettoyage CSS et fondations » : la migration des styles inline et le démontage de la surcouche `src/styles/portail.css`. Il s'appuie sur les fondations posées par ce lot :

- échelles de jetons non colorimétriques dans `src/styles/theme.css` (`--fs-*`, `--fw-*`, `--sp-*`, `--shadow-*`, `--dur-*`, `--ease-*`, `--z-*`) ;
- primitives `.portal-button`, `.portal-input`, `.portal-card`, `.portal-container` définies une seule fois dans `src/styles/portal-primitives.css` ;
- test de contrat `src/styles/__tests__/cssTokenContract.test.ts` qui bloque toute nouvelle couleur littérale et tout nouveau `z-index` hors échelle dans les feuilles déjà assainies.

## 1. Styles inline (`style={{ … }}`)

### Mesure (2026-12-07)

| Mesure | Valeur |
| --- | --- |
| Occurrences de `style={{` | 3 351 dans 254 fichiers TSX |
| Répartition | admin 2 810, composants 302, espace client 178, reste 61 |
| Propriétés les plus fréquentes | `color` 1 496, `fontSize` 1 188, `margin*` 1 170, `border*` 829, `display` 692, `padding*` 666, `gap` 521, `background` 514, `fontWeight` 380 |
| Modules les plus chargés | comptabilité 464, éducation 337, projets internes (liste 270, détail 223), stagiaires (liste 188, détail 125), détail projet 132, `InternKpi.tsx` 95 |

### Avancement (tranche 5C, 2026-12-07)

Les dix fichiers admin les plus chargés ont été migrés vers des feuilles co-localisées, préfixées par module et écrites avec les jetons (aucun littéral couleur : le contrat `cssTokenContract.test.ts` les couvre). Restent inline : les valeurs dynamiques, et les couleurs littérales sans jeton strictement équivalent (blancs translucides, couleurs d'état redéfinies par `portail.css`).

| Fichier | Avant | Après | Feuille |
| --- | --- | --- | --- |
| `intern-detail/index.tsx` | 126 | 13 | `InternDetail.css` |
| `internal-project-list/MissionDetailDrawer.tsx` | 107 | 24 | `MissionDetailDrawer.css` (étendue) |
| `components/admin/InternKpi.tsx` | 95 | 61 | `InternKpi.css` |
| `project-detail/ProjectDetailsTab.tsx` | 73 | 0 | `ProjectDetailsTab.css` |
| `internal-project-detail/MissionsTab.tsx` | 70 | 20 | `MissionsTab.css` |
| `intern-list/DashboardTab.tsx` | 68 | 13 | `DashboardTab.css` |
| `internal-project-list/ArrowTab.tsx` | 66 | 7 | `ArrowTab.css` |
| `DecisionsList.tsx` | 66 | 7 | `DecisionsList.css` |
| `EmailComposer.tsx` | 61 | 9 | `EmailComposer.css` |
| `AdminEdit.tsx` | 59 | 5 | `AdminEdit.css` |
| **Total** | **791** | **159** | |

Compteur global : 3 274 occurrences avant la tranche (dont admin 2 740, composants 313), 2 642 après (admin 2 142, composants 279, espace client 159) dans 257 fichiers TSX. Modules après la tranche : comptabilité 449, éducation 295, projets internes (liste 126, détail 173), stagiaires (liste 133, détail 13), détail projet 59.

Piège relevé : `OrganisationSysteme.css` cible des styles inline par sélecteur d'attribut (`.lot-c-page [style*='grid-template-columns: 1fr 1fr']`, repli en une colonne sous 640 px). Une grille passée en classe perd ce repli : il faut le reproduire dans la feuille du module (fait pour `intern-detail` et `DashboardTab`). Chercher `[style*=` avant chaque lot.

Un style inline dynamique (largeur calculée, couleur venant d'une donnée, `--var` posée en ligne) est légitime : il reste. La cible est le style statique — couleur, taille, espacement, bordure — qui contourne les jetons et le thème clair.

### Règle d'arrêt

1. Règle ESLint (`no-restricted-syntax` sur `JSXAttribute[name.name='style']` contenant `fontSize`, `fontWeight`, `color`, `background`, `padding`, `margin`, `gap` avec une valeur littérale) en **avertissement**, avec un plafond CI égal au compte du jour, puis décroissant à chaque lot.
2. Pas de nouveau fichier avec plus de 5 styles inline statiques (revue).

### Lots proposés

Chaque lot : remplacer les objets `style` statiques par des classes de la feuille du module, écrites avec les jetons ; captures avant/après des écrans touchés ; le plafond ESLint baisse du nombre d'occurrences retirées.

| Lot | Périmètre | Occurrences | Effort estimé |
| --- | --- | --- | --- |
| 1 | Stagiaires : `intern-detail`, `intern-list`, `InternKpi.tsx` | ≈ 410 | 4 j |
| 2 | Projets internes : `internal-project-list`, `internal-project-detail` | ≈ 490 | 4 à 5 j |
| 3 | Comptabilité (dont modales inline `VatDeclarationDetail`, `AccountingAuditLog`, `TransactionsTab`, `integrations-modals`) | ≈ 460 | 4 à 5 j, à coupler avec `<Modal>` |
| 4 | Éducation | ≈ 340 | 3 j |
| 5 | Détail projet, `DecisionsList`, `AdminEdit`, `EmailComposer`, `ToolAccessList`, `AdminProfile`, `Resources` | ≈ 450 | 4 j |
| 6 | Espace client (`Profile.tsx` en tête) et composants partagés | ≈ 480 | 4 j |
| 7 | Reliquat (≈ 120 fichiers à moins de 10 occurrences) | ≈ 720 | 5 j, par petites séries |

Total : 28 à 30 jours-personne, découpables en PR d'une à deux journées. Gain attendu : environ 2 500 occurrences statiques en moins (les ≈ 800 restantes étant dynamiques), et un thème clair qui fonctionne sur les écrans concernés sans surcharge.

## 2. Démontage de `src/styles/portail.css`

### Mesure (2026-12-07)

- 954 lignes, 127 `!important`.
- Rôle double : (a) jetons de la charte Portail (palette, rayons, polices, alias du shell) — à garder ; (b) surcouche qui corrige `AdminPortal.css` et `ClientPortal.css` (rayons forcés, bouton dont l'onde `::before` est annulée, statistiques en `:nth-child(n)`) — à supprimer.
- 272 surcharges `[data-theme='light']` restent dans `AdminPortal.css`.

### Étapes

| Étape | Contenu | Prérequis | Effort |
| --- | --- | --- | --- |
| A | Extraire la partie (a) dans `src/styles/portail-tokens.css`, importée à la même place. Aucun changement de rendu. | — | 0,5 j |
| B | Pour chaque bloc de la partie (b) : reporter la valeur finale dans la règle source (`portal-primitives.css`, `AdminPortal.css`, `ClientPortal.css`) puis supprimer le bloc et ses `!important`. Ordre : primitives (déjà unifiées), rayons, cartes et statistiques, tableaux, en-têtes. | primitives unifiées (fait) | 5 à 6 j |
| C | Supprimer les règles néon mortes d'`AdminPortal.css` neutralisées par la surcouche (onde du bouton et halos animés de `.portal-container`, désormais isolés dans la variante `html.portal-admin` de `portal-primitives.css`) et les surcharges claires devenues inutiles. | B | 3 à 4 j |
| D | Découper `AdminPortal.css` (≈ 9 300 lignes) par domaine et ne charger chaque morceau que là où il sert. | C | 4 à 5 j |
| E | Supprimer `portail.css` (il ne reste que `portail-tokens.css`). Objectif mesurable : 0 `!important` hors liste d'exceptions documentée. | D | 0,5 j |

Total : 13 à 16 jours-personne. Chaque étape se valide par captures d'écran comparées (pages admin et espace client, thèmes sombre et clair) — la suite de comparaison utilisée pour ce lot peut être reprise telle quelle.

## 3. Ordre recommandé

1. Étape A (sans risque) puis lots inline 1 et 2 en parallèle de l'étape B.
2. Lot 3 avec la généralisation de `<Modal>` (constat UI-11).
3. Étapes C et D avant les lots 5 à 7 : moins de surcharges à contourner.
4. Étape E en dernier, une fois le compteur `!important` à zéro.

## 4. Compteurs à suivre

| Compteur | Valeur au 2026-12-07 | Cible |
| --- | --- | --- |
| `style={{` | 3 351 (2 642 après la tranche 5C) | < 900 (dynamiques seulement) |
| `!important` dans `portail.css` | 127 | 0 (fichier supprimé) |
| Valeurs `z-index` distinctes hors jetons et hors plage locale 0–10 | 0 après ce lot | 0 |
| Littéraux couleur dans les feuilles assainies | figés par `cssTokenContract.test.ts` (791 après la tranche 5C, contre 796) | décroissant |
