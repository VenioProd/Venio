# Audit accessibilité — Venio (RGAA 4.1 / WCAG 2.2 AA)

Date : 2026-12-07 · Périmètre : site public, espace client, back-office admin (`src/`, `index.html`) · Mode : lecture seule.

## 0. Méthode et limites

- **Audit statique du code source uniquement.** Aucune page n'a été rendue, aucun lecteur d'écran, aucun test clavier réel, aucun zoom 200 % ni reflow à 320 px n'a été exécuté. Les points qui exigent un rendu (reflow, ordre de tabulation effectif, restitution vocale, contrastes sur dégradés/verre dépoli) sont signalés « à vérifier manuellement » et ne sont pas comptés comme conformes.
- Base analysée : 529 fichiers `.tsx` (hors tests), 120 fichiers `.css`.
- Trois décomptes proviennent d'un script heuristique (analyse des balises JSX ouvrantes) : champs sans étiquette, éléments non interactifs cliquables, boutons sans nom. Ils donnent un **ordre de grandeur** ; chaque exemple cité dans ce rapport a été relu à la main, mais les totaux contiennent des faux positifs (libellé injecté par une ternaire, `{...props}`) et des faux négatifs.
- Les contrastes sont calculés (formule WCAG 2.x) à partir des tokens. Les fonds semi-transparents (`--bg-card` à 3 % d'opacité) sont assimilés au fond de page.
- Les taux de conformité ci-dessous sont des **estimations d'expert**, pas un taux RGAA calculé sur un échantillon de pages.

## 1. Résumé exécutif

L'application présente deux niveaux de maturité très différents :

| Zone | Estimation | Commentaire |
| --- | --- | --- |
| Site public (charte « Système ») | **≈ 70 % — partiellement conforme** | Travail soigné : menu mobile avec piège de focus et restitution, formulaire de qualification exemplaire, `prefers-reduced-motion` respecté, focus visible global. Manquent le landmark `<main>`, le lien d'évitement, quelques contrastes. |
| Espace client | **≈ 50 % — partiellement conforme (limite basse)** | Connexion et profil sans étiquettes de champ, pas de titre de page, pas de lien d'évitement, tiroir mobile non modal. |
| Back-office admin | **≈ 40 % — non conforme** | Socle correct (shell, sidebar, palette de commandes, onglets de hub, `CustomSelect`) mais ~600 champs sans étiquette programmatique, modales artisanales, lignes/cartes cliquables à la souris seulement, kanbans sans alternative clavier. |
| **Global** | **≈ 45–55 % — partiellement conforme** | Niveau AA non atteint ; plusieurs critères de niveau A en échec. |

**32 constats : 4 bloquants, 15 majeurs, 13 mineurs.**

La cause racine est structurelle : **il n'existe pas de composant partagé `Modal`/`Drawer`, ni de champ de formulaire partagé réellement utilisé** (`FormField` : 3 fichiers consommateurs ; le hook `useModalA11y`, pourtant correct, n'a que 2 consommateurs). Chaque écran réimplémente ses modales et ses champs, donc chaque écran reproduit les mêmes défauts. Corriger 5 composants transverses (section 4) traite la majorité des occurrences.

### Points forts constatés (à préserver)

- `index.html:2` `lang="fr"`, synchronisé avec la langue active (`src/context/I18nContext.tsx:69`) ; zoom non bloqué (`index.html:5`, `maximum-scale=5.0`).
- Lien d'évitement et `<main tabIndex={-1}>` dans le shell admin (`src/components/AdminShell.tsx:70`, `:143`).
- Focus visible global par thème (`src/styles/systeme.css:58`, `src/styles/portail.css:803`).
- Réduction des animations : règle globale portail (`src/styles/portail.css:808`), hook `usePrefersReducedMotion` utilisé par les animations JS/canvas du site public (`HeroBackdrop`, `GridCanvas`, `TiltStage`, `HeroFlow`, `Navbar`).
- Menu mobile public : `role="dialog"`, Escape, piège de focus, restitution du focus (`src/components/Navbar.tsx:69-101`, `:172-179`).
- Formulaire de qualification : `label`/`htmlFor`, `fieldset`/`legend`, `aria-invalid` + `aria-describedby`, erreur en `role="alert"`, focus déplacé sur le premier champ en erreur (`src/components/qualification/QualificationForm.tsx:158`, `:181-193`).
- `CustomSelect` : motif combobox/listbox complet au clavier (`src/components/admin/CustomSelect.tsx:75-164`) ; onglets de hub en `tablist` (`src/components/admin/ui/HubTabs.tsx:89-119`).
- Hook `useModalA11y` (arrière-plan `inert`, piège et restitution du focus) : `src/hooks/useModalA11y.ts:23-75` — **mais utilisé par 2 composants seulement** (`AdminCommandPalette.tsx`, `AdminSidebar.tsx`).
- Images : 24 `<img>`, toutes avec un attribut `alt`.

## 2. Constats

Sévérité — **Bloquant** : empêche d'accomplir une tâche avec un clavier ou une aide technique. **Majeur** : gêne forte ou échec d'un critère A/AA sur un parcours courant. **Mineur** : gêne limitée ou contournable.

### 2.1 Bloquants

#### A11Y-01 — Champs de formulaire sans étiquette programmatique
- **Critères** : RGAA 11.1, 11.2 · WCAG 1.3.1, 3.3.2, 4.1.2 (A)
- **Ampleur** : sur 1 150 champs (`input`/`select`/`textarea`), ~680 n'ont ni `<label>` englobant, ni `htmlFor` relié, ni `aria-label` (heuristique ; ~600 côté admin, 24 espace client, 9 questionnaires publics). Dans la plupart des cas un `<label>` visuel existe mais n'est **pas relié** au champ.
- **Emplacements vérifiés** :
  - Connexion client, placeholder seul : `src/pages/espace-client/Login.tsx:123`, `:132`, `:212`, `:253`
  - Connexion admin, placeholder seul : `src/pages/admin/AdminLogin.tsx:111`, `:122`, `:211`, `:270`
  - Profil client, `<label>` frère sans `htmlFor` : `src/pages/espace-client/Profile.tsx:254`, `:274`, `:292`, `:312`, `:333`, `:381`, `:401`, `:422`
  - Filtres client : `src/pages/espace-client/Dashboard.tsx:352`, `:361`, `:373` ; `src/pages/espace-client/Documents.tsx:83`, `:91`, `:104` ; dépôt de fichiers `src/pages/espace-client/MyFiles.tsx:109-131`
  - Messagerie projet : `src/components/ClientProjectChat.tsx:186`
  - Questionnaire public : `src/pages/PublicQuestionnaire.tsx:119`, `:128`, `:138`, `:170`
  - `PromptModal` (transverse) : `src/components/PromptModal.tsx:132`, `:148`
  - Fichiers admin les plus touchés : `src/pages/admin/subsidiaries/SubsidiaryFormDrawer.tsx` (40), `src/pages/admin/education/DocumentsView.tsx` (24), `src/pages/admin/accounting/Settings.tsx` (18), `src/pages/admin/project-detail/ProjectDetailsTab.tsx` (18), `src/pages/admin/dev-workspace/index.tsx` (18)
- **Recommandation** : rendre `htmlFor` obligatoire dans `FormField` et générer l'`id` avec `useId` (voir section 4) ; migrer les écrans vers ce composant. Pour les champs de recherche/filtre sans libellé visible : `aria-label`. Ne jamais compter sur `placeholder`.

#### A11Y-02 — Éléments non interactifs cliquables, inaccessibles au clavier
- **Critères** : RGAA 7.1, 7.3 · WCAG 2.1.1, 4.1.2 (A)
- **Ampleur** : 59 `div`/`tr`/`span`/`img` avec `onClick` sans `role`, `tabIndex` ni gestion clavier (hors voiles de modale).
- **Emplacements vérifiés** :
  - Lignes de tableau ouvrant une fiche : `src/pages/admin/ClientAccountList.tsx:295`, `src/pages/admin/ExternalSales.tsx:194`, `src/pages/admin/education/session-parts.tsx:88`, `:447`, `src/pages/admin/internal-project-list/MissionsTab.tsx:226`, `src/pages/admin/crm-board/rich/RichLeadTable.tsx:1067`, `src/components/admin/GestionTable.tsx:179`, `src/components/admin/InternKpi.tsx:597`
  - Accordéons : `src/pages/admin/ticket-list/TicketCard.tsx:68`, `src/pages/admin/ticket-list/TicketDetail.tsx:121`, `src/pages/admin/qualiopi-board/IndicatorRow.tsx:53`, `src/pages/admin/qualiopi-board/CriterionCard.tsx:75`, `src/components/admin/GestionBriefs.tsx:320`, `src/pages/admin/intern-list/InternCard.tsx:40`, `src/pages/admin/intern-list/ReportsTab.tsx:201`, `src/pages/admin/my-reports/index.tsx:332`
  - Cartes : `src/components/admin/TaskBoard.tsx:318`, `src/components/admin/QualiopiQuestionnaires.tsx:431`, `src/pages/admin/education/class-parts.tsx:118`, `src/pages/admin/internal-project-list/ProjectsTab.tsx:62`, `src/pages/admin/education/search-parts.tsx:375`, `:386`, `:399`, `:410`
  - Cases de calendrier : `src/pages/admin/Calendar.tsx:231`
  - Pseudo-boutons radio/cases à cocher en `<span>` : `src/pages/admin/AdminEdit.tsx:522`, `:656`
  - Zones de dépôt cliquables : `src/pages/admin/Resources.tsx:393`, `src/pages/admin/my-reports/index.tsx:185`
  - Images cliquables : `src/pages/admin/ticket-list/TicketCard.tsx:39`, `src/pages/admin/ticket-list/TicketDetail.tsx:61`
- **Recommandation** : utiliser `<button>` (accordéons avec `aria-expanded`), un vrai lien dans la première cellule pour les lignes de tableau (le `onClick` de ligne peut rester en confort souris), `input type="radio"/"checkbox"` pour `AdminEdit`. Le motif `role="button" tabIndex={0}` de `src/pages/admin/dev-workspace/index.tsx:869-872` ne gère que Entrée (pas Espace) : préférer un bouton natif.

#### A11Y-03 — Modales et tiroirs artisanaux sans sémantique ni gestion du focus
- **Critères** : RGAA 7.1, 7.3, 12.8 · WCAG 4.1.2, 2.1.2, 2.4.3 (A)
- **Constat** : pas de composant modal partagé. Au moins 10 fichiers ouvrent une surcouche sans `role="dialog"`, sans Escape, sans déplacement ni piège ni restitution du focus ; le contenu d'arrière-plan reste atteignable.
- **Emplacements** :
  - `src/components/admin/TaskBoard.tsx:371-372` (création/édition de tâche)
  - Module Formation : `src/pages/admin/education/assignment-parts.tsx:261`, `:444` ; `DocumentsView.tsx:549`, `:755` ; `SessionDetailDrawer.tsx:117`, `:161` ; `class-parts.tsx:200`, `:389` ; `session-parts.tsx:193` ; `CalendarView.tsx:650` ; `CalendarEventWorkspaceDrawer.tsx:132` ; `TemplatesView.tsx`
  - `src/pages/admin/crm-board/LostReasonDialog.tsx:28`
  - Surcouches en styles en ligne : `src/components/DocPreviewModal.tsx:42`, `src/pages/admin/ToolAccessList.tsx:476`, `src/pages/admin/Resources.tsx:596`, `src/pages/admin/DecisionsList.tsx:120`, `:1089`, `src/pages/admin/accounting/ExternalSources.tsx:336`, `src/pages/admin/accounting/AccountingAuditLog.tsx:279`, `src/pages/admin/accounting/VatDeclarationDetail.tsx:503`, `src/pages/admin/accounting/external-source-detail/TransactionsTab.tsx:187`, `src/pages/admin/internal-project-list/MissionDetailDrawer.tsx:145`, `src/pages/admin/internal-project-list/ArrowSectionEditorModal.tsx:30`
  - `src/components/admin/TicketFab.tsx:73`, `src/pages/admin/qualiopi-board/index.tsx:705`, `src/pages/admin/AdminDashboard.tsx:703`
- **Recommandation** : créer un `Modal`/`Drawer` unique bâti sur le hook existant `src/hooks/useModalA11y.ts` (à compléter par la gestion d'Escape, qu'il ne couvre pas), ou sur `<dialog>` + `showModal()`, et y migrer toutes ces surcouches.

#### A11Y-04 — Kanbans tâches / gestion / formation / rapports : glisser-déposer sans alternative
- **Critères** : RGAA 7.3 · WCAG 2.1.1 (A), 2.5.7 Mouvements de glissement (AA, WCAG 2.2)
- **Emplacements** :
  - `src/components/admin/GestionKanban.tsx:78-91` : carte `draggable`, aucun bouton, aucun menu — changer de statut est impossible au clavier **et** au pointeur simple.
  - `src/components/admin/TaskBoard.tsx:303`, `:318-324` : le statut se change par glisser ou via la modale d'édition, elle-même ouverte par un `div` cliquable non focusable (A11Y-02) et non modale (A11Y-03).
  - `src/pages/admin/education/assignment-parts.tsx:94`, `:109-112` ; `src/pages/admin/intern-list/ReportsTab.tsx:303`, `:368-370`.
  - `src/pages/admin/dev-workspace/index.tsx:1412`, `:1436-1445` : la carte est un `<button>` (ouverture au clavier possible) ; alternative de changement de statut à confirmer dans le panneau de détail.
- **Recommandation** : reprendre le motif déjà en place sur le pipeline CRM (menu « … » par carte avec sélecteur de statut, cf. A11Y-10) et l'étendre par « Monter / Descendre ». Annoncer le résultat dans une région `aria-live`.

### 2.2 Majeurs

#### A11Y-05 — Titre de page jamais mis à jour hors site public
- **Critères** : RGAA 8.5, 8.6 · WCAG 2.4.2 (A)
- **Constat** : seul `SEO.tsx` (Helmet) définit `<title>`, et il n'est utilisé que par les pages publiques, `beta` et `PaymentPage`. Aucun `document.title` ailleurs. Tout l'admin, l'espace client et l'espace commercial conservent le titre statique de `index.html:44` (« Conseil, communication et plateformes métier à Paris | Venio »).
- **Emplacements** : `src/components/SEO.tsx:46` ; `src/components/AdminShell.tsx:59-65` (un `pageTitle` est déjà calculé mais seulement affiché) ; `src/components/ClientShell.tsx`.
- **Recommandation** : dans `AdminShell` et `ClientShell`, poser `<title>{pageTitle} | Venio</title>` via Helmet ; permettre aux pages de détail de le surcharger (nom du client, du lead).

#### A11Y-06 — Pas de landmark `<main>` sur le site public ; pas de lien d'évitement hors admin
- **Critères** : RGAA 9.2, 12.6, 12.7 · WCAG 1.3.1, 2.4.1 (A)
- **Emplacements** : `src/App.tsx:218-232` (les routes publiques ne sont enveloppées par aucun `<main>`) ; pages en `<div>`/`<section>` racine : `src/pages/Home.tsx:88`, `ServicesSites.tsx`, `ConseilCommunication.tsx`, `Methode.tsx`, `APropos.tsx`, `Contact.tsx`, `Legal.tsx`, `CGU.tsx`, `CGV.tsx`, `Confidentialite.tsx` (seul `src/pages/Realisations.tsx:39` a un `<main>`). Lien d'évitement présent uniquement dans `src/components/AdminShell.tsx:70` ; absent de `src/components/Navbar.tsx:103-105`, de `src/components/ClientShell.tsx:15-30` et de `src/pages/commercial/CommercialSpace.tsx`.
- **Recommandation** : envelopper le contenu public dans `<main id="contenu" tabIndex={-1}>` au niveau de `App.tsx` (et retirer celui de `Realisations`/`NotFound` pour éviter les doublons) ; ajouter le lien d'évitement en premier élément de `Navbar` et de `ClientShell`.

#### A11Y-07 — Changement de route (SPA) : ni déplacement du focus ni annonce
- **Critères** : RGAA 12.8 · WCAG 2.4.3 (A), 4.1.3 (AA)
- **Emplacement** : `src/App.tsx:179-191` — au changement de page, seul `window.scrollTo(0, 0)` est exécuté. Le focus reste sur le lien cliqué (ou est perdu si celui-ci disparaît) et, cumulé à A11Y-05, un lecteur d'écran ne perçoit aucun changement.
- **Recommandation** : après navigation, déplacer le focus sur `<main tabIndex={-1}>` (déjà prévu dans `AdminShell.tsx:143`) ou sur le `h1`, et/ou annoncer le nouveau titre dans une région `aria-live="polite"`.

#### A11Y-08 — Boutons-icônes sans nom accessible
- **Critères** : RGAA 11.9 · WCAG 4.1.2 (A), 1.1.1
- **Ampleur** : ~80 boutons candidats sans texte ni `aria-label` (heuristique, faux positifs inclus) ; une cinquantaine d'autres ne reposent que sur `title`.
- **Emplacements vérifiés** :
  - Envoi de message (SVG seul) : `src/components/ClientProjectChat.tsx:195`, `src/components/admin/ProjectChat.tsx:177`
  - Suppression « x » : `src/components/admin/TaskBoard.tsx:330`, `:537`, `:577` ; `src/pages/PublicQuestionnaireBuilder.tsx:205`, `:233` ; `src/components/admin/QualiopiQuestionnaires.tsx:534`, `:560` ; `src/pages/admin/EmailComposer.tsx:494`
  - Fermeture (icône `X`) : `src/pages/admin/education/assignment-parts.tsx:267`, `:495` ; `SessionDetailDrawer.tsx:123`, `:192` ; `class-parts.tsx:206`, `:414` ; `src/pages/admin/DecisionsList.tsx:190`, `:1093` ; `src/components/admin/TicketFab.tsx:77` ; `src/pages/admin/Resources.tsx:623`
  - Navigation « ← / → » : `src/components/admin/GestionGantt.tsx:278`, `:284`
  - Afficher/masquer le mot de passe : `src/pages/admin/ClientAccountNew.tsx:298`, `src/pages/admin/AdminEdit.tsx:752`
  - Lien-icône sans nom : `src/components/Navbar.tsx:238` (`title` seul)
- **Recommandation** : composant `IconButton` imposant `aria-label` par le typage ; règle ESLint `jsx-a11y/control-has-associated-label`.

#### A11Y-09 — Erreurs de formulaire non reliées aux champs et non annoncées
- **Critères** : RGAA 11.10, 11.11 · WCAG 3.3.1 (A), 3.3.3, 4.1.3 (AA)
- **Constat** : `aria-describedby` n'apparaît que 11 fois et `aria-invalid` 5 fois dans toute l'application (essentiellement `QualificationForm`).
- **Emplacements** : `src/components/FormField.tsx:20` (erreur en `<p>` sans `id`, sans `role`, non reliée) ; `src/components/PromptModal.tsx:69-82` (erreur non reliée au champ) ; `src/pages/espace-client/Login.tsx:162`, `:220`, `:264` (`<p style={{ color: '#ef4444' }}>` sans `role="alert"`, et contraste 3,48:1 sur thème clair) ; `src/pages/admin/AdminLogin.tsx:156`, `:184`, `:219`, `:281` (`div.admin-error` sans rôle).
- **Recommandation** : dans `FormField`, donner un `id` à l'erreur et injecter `aria-invalid`/`aria-describedby` sur l'enfant (`cloneElement` ou render-prop) ; erreurs globales de soumission en `role="alert"`.

#### A11Y-10 — Pipeline CRM : alternative clavier partielle au glisser-déposer
- **Critères** : RGAA 7.3 · WCAG 2.1.1 (A), 2.5.7 (AA)
- **Constat nuancé** : contrairement aux autres kanbans, une alternative existe — bouton « … » nommé (`src/pages/admin/crm-board/LeadCard.tsx:123-132`) ouvrant un sélecteur de statut, avec Escape et restitution du focus (`:76-83`, `:142-146`). Restent en défaut : (1) le **réordonnancement dans une colonne** (`dropIndex`, `src/pages/admin/crm-board/PipelineColumn.tsx:71-91`, `:126`) n'a aucun équivalent ; (2) aucun retour `aria-live` après déplacement ; (3) le menu flottant n'a ni rôle ni nom (`LeadCard.tsx:136`) ; (4) l'alternative est conditionnée à `canManageCrm`, comme le glisser — cohérent.
- **Recommandation** : ajouter « Monter / Descendre » au menu, annoncer « {société} déplacé vers {colonne} », donner `role="dialog"` + `aria-label` au menu.

#### A11Y-11 — Dialogues déclarés mais incomplets (nom, Escape, piège, restitution)
- **Critères** : RGAA 7.1, 7.3 · WCAG 4.1.2, 2.1.2, 2.4.3 (A)
- **Emplacements** :
  - `role="dialog"` sans nom accessible ni Escape : `src/pages/admin/agent-tokens/AuthLogModal.tsx:15-22`, `agent-tokens/SecretRevealModal.tsx:14`, `src/pages/admin/AgentTokensList.tsx:443`, `src/pages/admin/webhooks/DeliveryLog.tsx:241`, `webhooks/SecretRevealModal.tsx:28`, `webhooks/EndpointEditorModal.tsx:41`, `src/pages/admin/intern-list/CommentModal.tsx:13`, `intern-list/MemberWizard.tsx:188`, `src/pages/admin/intern-detail/index.tsx:293`, `src/pages/admin/dev-workspace/ProjectCreateModal.tsx`, `src/pages/admin/education/PostSessionFlow.tsx:80`, `StudentProfileDrawer.tsx:133`, `TemplateApplyDrawer.tsx`, `ClassWorkspace.tsx:703`, `:748`, `student-parts.tsx:244`, `:361` (16 fichiers avec rôle et aucune gestion d'Escape ; aucun n'utilise `useModalA11y`).
  - `src/components/ConfirmModal.tsx:31-40` : focus initial et piège corrects, mais **aucune restitution du focus** à la fermeture.
  - `src/components/PromptModal.tsx:86-98` : pas de piège de focus (seul Entrée est géré), pas de restitution.
  - `src/components/admin/NotificationBell.tsx:70` : `role="dialog"` sans Escape ni déplacement de focus.
- **Recommandation** : même composant `Modal` que A11Y-03 ; `ConfirmModal` et `PromptModal` en deviennent des variantes.

#### A11Y-12 — Tiroir de navigation mobile de l'espace client non modal
- **Critères** : RGAA 7.1, 12.8 · WCAG 2.4.3, 4.1.2 (A)
- **Emplacement** : `src/components/ClientSidebar.tsx:145-165` — `<aside>` porté dans `body`, sans `role="dialog"`/`aria-modal`, sans déplacement ni piège de focus (Escape géré, `:68`). Le bouton d'ouverture n'expose pas `aria-expanded` (`src/components/ClientShell.tsx:19-24`, `:56-61`), et son nom diffère du libellé visible (« Support » vs `aria-label` « ouvrir la navigation » — WCAG 2.5.3).
- **Recommandation** : reprendre à l'identique l'implémentation de `src/components/Navbar.tsx:69-101`.

#### A11Y-13 — Contrastes de texte insuffisants (tokens)
- **Critères** : RGAA 3.2 · WCAG 1.4.3 (AA) — seuil 4,5:1 (3:1 pour grand texte)

| Token (thème) | Couleurs | Ratio | Verdict | Définition / usages |
| --- | --- | --- | --- | --- |
| `--sy-dim` (public) | `#646b80` sur `#04050a` | **3,84** | Échec | `src/styles/systeme.css:22` ; 24 usages en `color:` (ex. `src/components/Footer.css:48`, `:86`, `src/styles/refonte-pages.css:108`, `:140`) |
| `--text-muted` (public monolithe) | `#646b80` sur `#04050a` / `#0b0e17` | **3,84 / 3,63** | Échec | `src/styles/theme-monolithe.css:20` ; 14 usages dans les CSS publiques |
| `--primary` (portail clair) | `#0284c7` sur `#f5f6fa` / `#fff` | **3,79 / 4,10** | Échec | `src/styles/portail.css:192` — liens, textes d'accent |
| `--primary-fg` sur `--primary` (portail clair) | `#fff` sur `#0284c7` | **4,10** | Échec | `src/styles/portail.css:195` ; ex. `src/styles/gestion.css:84`, `src/styles/calendar.css:113`, `src/styles/project-chat.css:108` |
| `--primary` sur `--accent-surface` (clair) | `#0284c7` sur ≈`#dfecf5` | **3,40** | Échec | puces/onglets actifs |
| `--cat-3` (portail clair) | `#0d9488` sur `#f5f6fa` | **3,47** | Échec | `src/styles/portail.css:202` |
| `--text-decorative` (portail clair) | `#8a90a3` sur `#f5f6fa` | **2,95** | Échec si porteur de texte | `src/styles/portail.css:189` (alias `--ink-whisper`, `:67`) |
| `--warning` / `--good` sur leur surface (clair) | `#b45309` / `#047857` | **4,08 / 4,42** | Échec (badges de statut) | `src/styles/portail.css:198-199`, `:105-106` |
| Erreur en ligne | `#ef4444` sur `#f5f6fa` | **3,48** | Échec | `src/pages/espace-client/Login.tsx:162` |
| Repli des toasts hors thème | `#22c55e` / `#f59e0b` sur blanc | **2,28 / 2,15** | Échec (icône, 3:1) | `src/components/ToastContainer.tsx:38-43` |

Conformes (pour mémoire) : `--sy-tx` 17,9 ; `--sy-mut`/`--text-secondary` sombre 7,9 ; `--text-muted` portail sombre 5,6 ; `--text-secondary` clair 7,3 ; `--text-muted` clair 5,1 ; statuts sombres 7,7–12,2 ; `--critical` clair 5,6.

- **Recommandation** : `--sy-dim`/`--text-muted` public → ≥ `#7f869b` (5,6:1, valeur déjà retenue côté portail, `src/styles/portail.css:56`) ; `--primary` clair → `#0369a1` (≈ 5,9:1 sur blanc, déjà défini en `--primary-dark-rgb`, `:194`) ; `--cat-3` clair → `#0f766e` ; `--warning` clair → `#92400e`. Facteur aggravant : 358 déclarations `font-size` ≤ 11 px (dont 12 à 9 px), cf. A11Y-29.

#### A11Y-14 — Contrastes non textuels : bordures de champ et anneau de focus (thème clair)
- **Critères** : RGAA 3.3, 10.7 · WCAG 1.4.11 (AA), 2.4.7 (AA) — seuil 3:1
- **Emplacements** :
  - Bordure des champs `var(--border-color)` : **1,16:1** (sombre) et **1,23:1** (clair) ; `--line-strong` 1,38 / 1,47 — `src/styles/portail.css:467-475`, tokens `:58-59`, `:190-191`. Le fond du champ (`--bg-card`, 3 % d'opacité) ne le distingue pas davantage.
  - Anneau de focus `--accent-ring` = primaire à 55 % : 3,4:1 en sombre (limite), **2,05:1 en clair** — `src/styles/portail.css:94`, `:803-805`.
- **Recommandation** : bordure de champ ≥ 3:1 (ex. `--text-muted`) ; anneau de focus en couleur pleine (`var(--primary)` corrigé selon A11Y-13).

#### A11Y-15 — Indicateur de focus natif supprimé sur des champs, remplacé par un simple changement de bordure
- **Critères** : RGAA 10.7 · WCAG 2.4.7, 1.4.11 (AA)
- **Constat** : 65 `outline: none` en CSS. Lorsque la règle `:focus` (plus spécifique ou déclarée après) ne laisse qu'un changement de couleur de bordure de 1 px, le focus est peu perceptible.
- **Emplacements** : `src/pages/admin/AdminPortal.css:2500-2503`, `:2522-2525`, `:2542-2545`, `:2562-2565`, `:2627-2629` (réglages CRM) ; `src/styles/portail.css:476-483` (halo à 14 % d'opacité) ; `src/pages/PublicQuestionnaire.css:82`, `:157`, `:361`, `:415` — cette page n'a **aucune classe de thème** (`src/App.tsx:161`, `:175`), donc ne bénéficie ni de la règle `:focus-visible` globale ni de la règle `prefers-reduced-motion` globale.
- **Recommandation** : supprimer ces `outline: none` et laisser s'appliquer la règle globale ; appliquer `theme-portail` au questionnaire public (ou y dupliquer les règles de focus et de mouvement).

#### A11Y-16 — Toasts : disparition automatique sans contrôle utilisateur
- **Critères** : RGAA 13.1 · WCAG 2.2.1 (A), 4.1.3 (AA)
- **Emplacements** : `src/context/ToastContext.tsx:18-23` (4 s succès/info, 6 s erreur/avertissement) ; `src/components/ToastContainer.tsx:57-65` (minuterie sans pause au survol ni au focus). Un message d'**erreur** disparaît en 6 s, sans historique.
- **Recommandation** : erreurs persistantes jusqu'à fermeture manuelle ; pause au survol/focus pour les autres ; voir aussi A11Y-27.

#### A11Y-17 — Tableaux de données sans titre ni en-têtes explicitement associés
- **Critères** : RGAA 5.4, 5.6, 5.7 · WCAG 1.3.1 (A)
- **Ampleur** : 86 `<table>`, 0 `<caption>`, 1 seul `aria-label` ; 24 `<th>` sur 398 portent `scope`.
- **Zones** : comptabilité (`src/pages/admin/accounting/*` — grand livre, balance, bilan, où des en-têtes de ligne sont nécessaires), CRM (`src/pages/admin/crm-board/rich/RichLeadTable.tsx`, qui gère en revanche bien `aria-sort`, `:1055`), tableaux de bord stagiaires.
- **Recommandation** : `<caption className="sr-only">` ou `aria-labelledby` vers le titre de section ; `scope="col"`/`scope="row"` ; un composant `DataTable` partagé réglerait l'ensemble.

#### A11Y-18 — Changements de langue non signalés
- **Critères** : RGAA 8.7, 8.8 · WCAG 3.1.2 (AA)
- **Emplacements** : `src/context/I18nContext.tsx:69` passe `<html lang>` à `en`, mais les pages légales sont rédigées en dur en français et sans `lang="fr"` : `src/pages/Legal.tsx:18`, `src/pages/CGU.tsx:18`, `src/pages/CGV.tsx:17`, `src/pages/Confidentialite.tsx:17`. Accessoirement, capitales non accentuées (« CONDITIONS GENERALES DE VENTE », « CONFIDENTIALITE »), mal restituées par les synthèses vocales.
- **Recommandation** : `lang="fr"` sur le conteneur de ces pages quand la langue active est l'anglais ; accentuer les capitales.

#### A11Y-19 — Aucune déclaration d'accessibilité ni mention de conformité
- **Critères** : RGAA — obligations légales (art. 47 de la loi n° 2005-102, décret n° 2019-768) ; directive (UE) 2019/882 (« European Accessibility Act », applicable depuis le 28 juin 2025)
- **Constat** : aucune page ni route « accessibilité » (`src/App.tsx:255-258` : `/legal`, `/cgu`, `/cgv`, `/confidentialite` uniquement) ; aucune mention en pied de page (`src/components/Footer.tsx:75-81`) ; aucune occurrence de « accessibilité »/« RGAA » dans `src/`.
- **Analyse (à valider par un juriste)** : l'obligation de déclaration et de mention « Accessibilité : non/partiellement/totalement conforme » vise les organismes publics, les délégataires de service public et les entreprises privées dont le chiffre d'affaires en France dépasse 250 M€. L'EAA vise certains services aux consommateurs (dont le commerce électronique) et exempte les microentreprises de services (< 10 personnes et ≤ 2 M€). Venio n'est donc **vraisemblablement pas assujetti en propre**. En revanche : (1) le CRM cible des écoles et organismes de formation, et les clients publics ou parapublics sont eux-mêmes tenus au RGAA pour les services qu'ils achètent — l'espace client et les plateformes livrées peuvent entrer dans leur périmètre ; (2) le paiement en ligne (`/payer/*`) rapproche l'activité du champ de l'EAA si le seuil de microentreprise est franchi.
- **Recommandation** : publier une page « Accessibilité » volontaire (état de conformité, dérogations, contact, voie de recours) et un lien en pied de page ; classée Majeur pour le risque commercial et réglementaire, non pour un blocage d'usage.

### 2.3 Mineurs

| ID | Constat | Critère | Emplacement | Recommandation |
| --- | --- | --- | --- | --- |
| A11Y-20 | Titres de colonnes du pied de page en `h4` sans `h2`/`h3` parent (saut de niveau). | RGAA 9.1 · WCAG 1.3.1 | `src/components/Footer.tsx:32`, `:40`, `:49`, `:62` | `h2` visuellement stylés, ou `<nav aria-label>` par colonne. |
| A11Y-21 | 57 liens `target="_blank"` sans avertissement d'ouverture dans un nouvel onglet (un seul endroit le fait : `src/components/systeme/RefsStrip.tsx:21`). | RGAA 13.2 · WCAG 3.2.5 (AAA, bonne pratique) | `src/components/Footer.tsx:50-63` et 50+ autres | Composant `ExternalLink` ajoutant le texte masqué `pubHome.sys.external`. |
| A11Y-22 | 176 `<svg>` en ligne sur 211 sans `aria-hidden` ni `role="img"` + nom (souvent décoratifs, parfois seuls porteurs de sens). | RGAA 1.2, 1.1 · WCAG 1.1.1 | `src/components/ToastContainer.tsx:7-34`, `src/components/ConfirmModal.tsx:114`, `src/pages/espace-client/ProjectDetail.tsx` (9), `src/pages/espace-client/Dashboard.tsx` (6), `src/pages/admin/ticket-list/TicketDetail.tsx` (10) | `aria-hidden="true"` par défaut ; migrer vers `lucide-react` déjà utilisé. |
| A11Y-23 | Animations infinies hors de toute garde `prefers-reduced-motion` dans des CSS non couvertes par la règle globale portail. | RGAA 13.8 · WCAG 2.2.2 (A) | `src/pages/Legal.css:25` (`neonPulse` sur le `h1`), `src/pages/CGU.css`, `src/pages/ServicesPage.css`, `src/pages/PolesPage.css`, `src/index.css` (2), `src/components/PerformanceControl.css` ; spinner SMIL `src/components/ClientProjectChat.tsx:204-211` | Règle globale `@media (prefers-reduced-motion: reduce)` non scopée à un thème dans `src/index.css`. À confirmer au rendu (certaines règles peuvent être neutralisées par le thème monolithe). |
| A11Y-24 | Attribut `autocomplete` absent des champs d'identité (28 occurrences seulement dans l'application). | RGAA 11.13 · WCAG 1.3.5 (AA) | `src/pages/espace-client/Login.tsx:123`, `:132` ; `src/pages/admin/AdminLogin.tsx:111`, `:122` ; `src/pages/espace-client/Profile.tsx:254-333` ; `src/pages/PublicQuestionnaire.tsx:119`, `:128` | `autoComplete="email"`, `"current-password"`, `"name"`, `"tel"`, `"organization"`, `"url"`. |
| A11Y-25 | Cibles tactiles inférieures à 24 × 24 px. | WCAG 2.5.8 (AA, WCAG 2.2) | `src/styles/task-board.css:133-135` (`.task-card-delete`, « x » de 14 px, padding `0 4px`) ; `src/index.css:391-392` (`.toast-close` 24 px : à la limite) | Zone cliquable ≥ 24 px (idéalement 44 px sur mobile). |
| A11Y-26 | Information portée par la seule couleur. | RGAA 3.1 · WCAG 1.4.1 (A) | `src/components/admin/GestionKanban.tsx:94-98` (pastille de priorité, valeur brute en `title` seulement) ; bordures gauches colorées `src/pages/admin/intern-list/ReportsTab.tsx:152`, `DashboardTab.tsx:447` | Ajouter un libellé texte (visible ou `sr-only`). |
| A11Y-27 | Tous les toasts en `role="alert"` (assertif), y compris succès et info ; le bouton de fermeture est annoncé avec le message. | RGAA 7.5 · WCAG 4.1.3 (AA) | `src/components/ToastContainer.tsx:70`, `:96-106` | Conteneur permanent `role="status"`/`aria-live="polite"` pour succès/info ; `role="alert"` réservé aux erreurs. |
| A11Y-28 | Bandeau cookies : simple `div` sans région nommée, inséré après le contenu 800 ms après le chargement, sans annonce ; boutons sans `type`. | RGAA 12.6, 7.5 · WCAG 1.3.1, 4.1.3 | `src/components/CookieConsent.tsx:17`, `:35-47` ; position dans le DOM `src/App.tsx:747` | `<section role="region" aria-label="Cookies">` ; le placer en début de DOM ou y déplacer le focus. Point positif : « Refuser » est au même niveau qu'« Accepter ». |
| A11Y-29 | Très petits corps de texte : 358 déclarations `font-size` ≤ 11 px (224 à 11 px, 59 à 10,5 px, 63 à 10 px, 12 à 9 px) ; corps de base portail à 13,5 px en unités `px`. | RGAA 10.4 · WCAG 1.4.4 (AA) — non bloquant car le zoom navigateur reste possible ; aggrave A11Y-13 | `src/styles/portail.css:214` et CSS admin | Plancher à 12 px ; unités `rem`. |
| A11Y-30 | `MathCaptcha` (test cognitif arithmétique, sans alternative) : composant non importé à ce jour. | WCAG 3.3.8 (AA, WCAG 2.2), RGAA 13.x si réactivé | `src/components/MathCaptcha.tsx:56-81` | Supprimer le code mort ou ne jamais le réactiver sans alternative ; le pot de miel de `QualificationForm.tsx:502` suffit. |
| A11Y-31 | Champ obligatoire signalé par un simple « * » concaténé, sans légende ni `aria-required`. | RGAA 11.10 · WCAG 3.3.2 (A) | `src/components/FormField.tsx:17` | Astérisque en `aria-hidden` + `required`/`aria-required` sur le champ + légende « * champ obligatoire ». |
| A11Y-32 | Menu flottant de la carte lead et liste déroulante `CustomSelect` : nom de la `listbox` égal à la valeur sélectionnée plutôt qu'au libellé du champ. | RGAA 7.1 · WCAG 4.1.2 | `src/components/admin/CustomSelect.tsx:157` ; `src/pages/admin/crm-board/LeadCard.tsx:136` | Prop `aria-label`/`aria-labelledby` transmise au déclencheur et à la liste. |

### 2.4 Non vérifié (à tester manuellement)

- **Zoom 200 % et reflow 320 px** (RGAA 10.4, 10.11 · WCAG 1.4.4, 1.4.10) : non testable statiquement. Points d'attention : barres de navigation fixes en bas (`sy-nav-bottom`, `admin-mobile-nav`, `client-mobile-nav`) + CTA collant (`StickyCta`) + bandeau cookies qui peuvent masquer le contenu et l'élément focalisé (WCAG 2.4.11, Focus non masqué, AA) ; tableaux comptables larges ; `body { overflow: hidden }` pendant les modales.
- **Espacement du texte** (WCAG 1.4.12) et **contenu au survol** (1.4.13) : infobulles `title` très nombreuses.
- **Graphiques** (`recharts`, 7 fichiers) : présence d'une alternative textuelle ou tabulaire non contrôlée (RGAA 1.6, 3.1).
- **Lecteurs audio/vidéo** des enregistrements d'appels (`src/components/calls/RecordingPlayer.tsx:32`) : transcription à vérifier (RGAA 4.1).
- **Authentification MFA** (`src/pages/admin/MfaSetup.tsx`, `src/pages/account/AccountSecurity.tsx`) : collage du code autorisé à confirmer (WCAG 3.3.8) — aucun `onPaste` bloquant trouvé.
- **Contrastes sur dégradés** (`--sy-grad`, texte en dégradé du hero) et sur surfaces en verre dépoli.

## 3. Synthèse par sévérité

| Sévérité | Nombre | IDs |
| --- | --- | --- |
| Bloquant | 4 | A11Y-01 à 04 |
| Majeur | 15 | A11Y-05 à 19 |
| Mineur | 13 | A11Y-20 à 32 |
| **Total** | **32** | |

## 4. Composants transverses à corriger en priorité (effet multiplicateur)

| # | Composant / fichier | Action | Constats traités | Portée |
| --- | --- | --- | --- | --- |
| 1 | **Nouveau `Modal` / `Drawer` partagé** (à créer à partir de `src/hooks/useModalA11y.ts`, déjà écrit et testé par la palette de commandes), dont `ConfirmModal.tsx` et `PromptModal.tsx` deviennent des variantes | Rôle, nom obligatoire (`aria-labelledby`), Escape, piège, restitution du focus, arrière-plan inerte | A11Y-03, 11, 12 ; partie de 04 et 08 (bouton fermer nommé fourni par le composant) | ≈ 40 surcouches dans ≈ 35 fichiers |
| 2 | **`src/components/FormField.tsx`** | `useId`, `htmlFor` systématique, erreur avec `id` + `aria-describedby` + `aria-invalid`, `required` | A11Y-01, 09, 24 (prop `autoComplete`), 31 | ≈ 680 champs à terme ; commencer par les 2 pages de connexion et le profil client |
| 3 | **Shells : `src/App.tsx`, `AdminShell.tsx`, `ClientShell.tsx`, `Navbar.tsx`** | `<main>` public, lien d'évitement partout, `<title>` par route, focus sur `main` au changement de route | A11Y-05, 06, 07 | 100 % des pages, ~4 fichiers modifiés |
| 4 | **Tokens : `src/styles/portail.css`, `systeme.css`, `theme-monolithe.css`** | Corriger 6 valeurs de couleur, la bordure de champ et l'anneau de focus | A11Y-13, 14, partie de 15 | Tout le produit, ~10 lignes |
| 5 | **`ToastContext.tsx` / `ToastContainer.tsx`** | Erreurs persistantes, pause au survol/focus, `status` vs `alert`, région permanente | A11Y-16, 27 | Tous les retours d'action |
| 6 | **Menu d'actions de carte kanban** (extraire celui de `LeadCard.tsx`) | « Déplacer vers… », « Monter/Descendre », annonce `aria-live` | A11Y-04, 10 | 5 kanbans |
| 7 | **`IconButton` + `DataTable` + `ExternalLink`** | Nom obligatoire ; `caption` + `scope` ; mention « nouvel onglet » | A11Y-08, 17, 21 | ≈ 130 boutons, 86 tableaux, 57 liens |
| 8 | **Outillage** : `eslint-plugin-jsx-a11y` (absent de `package.json`), `vitest-axe` dans la suite `test:admin-accessibility` (2 fichiers aujourd'hui), contrôle de contraste des tokens en test | Empêcher la régression ; `click-events-have-key-events`, `label-has-associated-control`, `control-has-associated-label` détectent A11Y-01, 02, 08 dès l'écriture | Prévention | Tout le dépôt |

## 5. Top 5 des actions

1. **Créer un composant `Modal`/`Drawer` unique (sur le hook `useModalA11y` existant) et y migrer les ≈ 40 surcouches artisanales** (A11Y-03, 11, 12) — plus gros gain clavier/lecteur d'écran du back-office.
2. **Étiqueter les champs** : fiabiliser `FormField` (id, erreurs associées, `autocomplete`) et traiter d'abord les connexions client et admin, le profil client et `PromptModal` (A11Y-01, 09, 24, 31).
3. **Corriger les shells** : `<main>` et lien d'évitement sur le site public et l'espace client, `<title>` par page dans l'admin et l'espace client, focus déplacé à chaque changement de route (A11Y-05, 06, 07).
4. **Rendre tout actionnable au clavier** : remplacer les 59 `div`/`tr` cliquables par des boutons ou liens, nommer les boutons-icônes, et généraliser aux kanbans le menu « Déplacer vers… » déjà présent sur le pipeline CRM (A11Y-02, 04, 08, 10).
5. **Corriger les tokens de couleur et de focus** (≈ 10 lignes : `--sy-dim`, `--primary` clair, bordure de champ, anneau de focus) puis verrouiller par l'outillage (`eslint-plugin-jsx-a11y`, `vitest-axe`) et publier une page « Accessibilité » (A11Y-13, 14, 15, 19).
