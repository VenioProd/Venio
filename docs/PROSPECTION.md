# Prospection

Moment « Prospection » du CRM (`/admin/crm/prospection`). Un prospect n'est pas un lead : il le devient quand quelqu'un le convertit.

## Le parcours

| Étape | Qui | Résultat |
| --- | --- | --- |
| Niche | Vous | Un métier, une zone, des critères |
| Recherche | Agents | Entreprises trouvées, doublons et leads existants écartés |
| Jugement du site | Agents | Pas de site, médiocre, pas mal : gardé. Bien, très bien : écarté |
| Enrichissement | Agents | Contact, coordonnées, réseaux, canal conseillé, pages d'origine |
| Maquette | Agents | Une page sur un lien privé (`/api/public/maquettes/…`) |
| Message | Agents | Un brouillon adapté au canal conseillé |
| Envoi | Vous | Les e-mails approuvés partent seuls ; les autres canaux s'envoient à la main |

La recherche enchaîne d'elle-même jugement et enrichissement (case décochable). Maquettes et messages se lancent sur les prospects cochés.

## Installer le poste d'agents sur le Mac mini

Le Mac mini vient chercher le travail : aucun port à ouvrir. Il lui faut Node 22 ou plus récent, Google Chrome (captures des sites) et `claude` ou `codex` déjà connecté à votre compte.

1. Dans `/admin/agents`, créez un jeton avec **seulement** `read:prospecting` et `write:prospecting`. Il ne donne accès ni aux leads, ni aux clients, ni à l'envoi.
2. Copiez le dossier `scripts/prospecting` sur le Mac mini.
3. Lancez :

```bash
VENIO_AGENT_TOKEN=vno_pat_… caffeinate -i node scripts/prospecting/worker.mjs
```

« Mac mini connecté » s'affiche alors dans Niches et agents.

| Variable | Rôle | Défaut |
| --- | --- | --- |
| `VENIO_AGENT_TOKEN` | Jeton du poste | obligatoire |
| `VENIO_BASE_URL` | Adresse de Venio | `https://venio.paris` |
| `PROSPECTION_WORKER_NAME` | Nom affiché dans Venio | nom de la machine |
| `CHROME_PATH` | Chrome, s'il n'est pas dans Applications | détecté |

`--once` traite la file puis s'arrête. Un lot interrompu est repris au bout de dix minutes, sans refaire ce qui est fini.

## Reprendre une base existante

`POST /api/v1/agent/prospecting/niches/:id/import` avec `{ "companies": [{ "company": "…", "city": "…", "website": "…" }] }`, 200 lignes au plus par appel. Mêmes champs et même dédoublonnage que la recherche.

## Règles d'envoi

- Rien ne part sans l'approbation d'un administrateur du CRM. Un jeton d'agent ne peut pas approuver.
- E-mails : du lundi au vendredi, de 8 h à 20 h (Paris), 30 par jour au plus par défaut, trois contacts au plus par prospect.
- Chaque e-mail dit d'où viennent les données et porte un lien de désinscription. Sans page d'origine connue, l'envoi est refusé.
- Les oppositions sont vérifiées à l'approbation puis juste avant l'envoi.
- Un envoi interrompu passe « en échec » et n'est jamais rejoué tout seul.
- WhatsApp, Instagram, Facebook et LinkedIn interdisent le démarchage automatisé : Venio prépare le texte et le lien, une personne envoie.

## Sécurité des agents

Les agents lisent des sites inconnus, qui peuvent contenir des consignes piégées. Ils tournent donc dans un dossier temporaire vide, sans le jeton Venio, avec la seule liste d'outils de leur étape. Celui qui compose les maquettes n'a pas accès au web. Les maquettes sont servies sans script, hors des moteurs de recherche, avec un bandeau « ce n'est pas le site officiel ».

## Essayer en local

`npx tsx backend/src/scripts/devPreviewProspection.ts` démarre une base en mémoire avec des exemples et affiche un jeton jetable. Aucun e-mail ne peut partir de cette démo.
