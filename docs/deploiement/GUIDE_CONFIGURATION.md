# Guide de configuration

Les fichiers d'exemple sont les références pour les noms de variables :
`.env.example` à la racine pour Vite et `backend/.env.example` pour Express.
Créer des fichiers `.env` locaux à partir de ces exemples, sans jamais les
committer ni publier leurs valeurs.

## Développement local

Le frontend Vite écoute sur le port 5501. Sa seule variable de connectivité
locale est :

| Variable | Rôle | Valeur par défaut |
| --- | --- | --- |
| `VITE_API_PROXY_TARGET` | Cible du proxy Vite pour `/api` et `/socket.io` | `http://localhost:3000` |

Le backend Express écoute sur le port 3000 par défaut. `MONGODB_URI` est requis
au démarrage. `PORT` peut modifier le port d'écoute ; dans ce cas, adapter aussi
`VITE_API_PROXY_TARGET` si le frontend est lancé localement.

Les paramètres d'observabilité frontend (`VITE_SENTRY_DSN`, `VITE_SENTRY_ENV`,
`VITE_APP_VERSION`) sont optionnels. Le monitoring frontend reste désactivé si
son DSN est vide.

## Backend

La configuration backend est chargée depuis `backend/.env` en local. Regrouper
les variables suivant leur fonction et ne renseigner que les intégrations
utilisées :

| Groupe | Variables concernées |
| --- | --- |
| Runtime | `PORT`, `MONGODB_URI`, `CORS_ORIGIN`, `PUBLIC_APP_URL` |
| Bootstrap administrateur | `SUPER_ADMIN_EMAIL`, `SUPER_ADMIN_PASSWORD`, `SUPER_ADMIN_NAME` |
| Email | `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` |
| Observabilité | `SENTRY_DSN`, `SENTRY_ENV`, `SENTRY_RELEASE`, `LOG_LEVEL` |
| Push | `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT` |
| Stockage distant optionnel | `NEXTCLOUD_URL`, `NEXTCLOUD_USER`, `NEXTCLOUD_APP_PASSWORD`, `NEXTCLOUD_BASE_PATH` |
| Comptabilité | `ACCOUNTING_LOCK_VALIDATED_AFTER_DAYS`, `FACTUR_X_ENABLED` |

`PUBLIC_APP_URL` (ex. `https://venio.paris`, sans barre finale) est la seule
base des liens envoyés par email et des retours de paiement Stripe. Elle est
obligatoire en production : sans elle, ni aucune ancienne variable, le serveur
refuse de démarrer. Les anciennes variables (`APP_URL`, `FRONTEND_URL`,
`CLIENT_URL`, `ADMIN_LOGIN_URL`, `CRM_URL`, puis `CORS_ORIGIN`) sont encore lues
en repli, avec un avertissement au démarrage ; les retirer une fois
`PUBLIC_APP_URL` définie. Les chemins eux-mêmes sont écrits une seule fois dans
`backend/src/lib/appPaths.ts`, vérifiés contre `src/App.tsx` par
`src/lib/__tests__/appPaths.routes.test.ts`.

Les valeurs de bootstrap, SMTP, push, stockage distant et DSN sont sensibles.
Ne pas les afficher dans les logs, issues, captures ou documentation.

`ACCOUNTING_LOCK_VALIDATED_AFTER_DAYS` est lu par le scheduler : 0 désactive le
verrouillage automatique des écritures validées ; sans surcharge, la valeur
interne est 30 jours.

## Production Docker

`docker-compose.prod.yml` charge un `.env` à la racine du checkout VPS pour le
conteneur `venio`. Le workflow de déploiement sauvegarde ce fichier avant son
`git reset --hard` puis le restaure. Vérifier ses permissions sur le VPS et
conserver une copie chiffrée hors du dépôt.

Le compose utilise le réseau hôte et le backend écoute par défaut sur 3000. Les
fichiers applicatifs sont montés dans le volume Docker `venio-uploads` vers
`/app/uploads`. La base MongoDB et le reverse proxy ne sont pas provisionnés
par ce compose : leur configuration relève de l'environnement VPS.

Après tout changement de configuration, reconstruire/recréer le service puis
vérifier le healthcheck :

```bash
docker compose -f docker-compose.prod.yml up -d --build
curl -fsS http://localhost:3000/api/health
```

Le compose active `init: true` et laisse 45 s au conteneur pour s'arrêter
(`stop_grace_period`). À la réception de `SIGTERM`, le serveur cesse
d'accepter des connexions, arrête les planificateurs, ferme socket.io, laisse
finir les requêtes et tâches en cours (30 s au plus, `SHUTDOWN_TIMEOUT_MS`),
puis ferme MongoDB. Une tâche planifiée interrompue au-delà de ce délai est
reprise au démarrage suivant (verrou `RUNNING` libéré, ou repris à l'échéance
de son bail).

## Sauvegarde MongoDB

L'image de production contient `mongodump` et `mongorestore`
(paquet Alpine `mongodb-tools`). L'automatisation `infra.auto_backup` crée
chaque nuit à 01:00 (heure de Paris) une archive compressée
`venio-backup-<date>.archive.gz` ; le bouton admin et la route agent
`POST /api/v1/agent/backup/trigger` (scope `manage:backup`) font de même à la
demande. Une seule sauvegarde tourne à la fois.

| Variable | Défaut | Rôle |
| --- | --- | --- |
| `BACKUP_DIR` | `/app/backups` (image) | Dossier des archives, monté sur l'hôte |
| `MAX_BACKUPS` | `7` | Nombre d'archives conservées (les plus anciennes sont supprimées) |
| `BACKUP_TIMEOUT_MS` | `600000` (10 min) | Durée maximale d'un dump, au-delà il est interrompu |

Le dossier `/app/backups` est monté sur `/opt/docker/venio-backups` de l'hôte :
une archive survit donc à la recréation du conteneur. **Ce n'est pas une copie
hors site** : copier régulièrement ce dossier hors du VPS (rsync, stockage
objet chiffré), avec le volume `venio-uploads` et `/opt/docker/venio-files`.

L'URI MongoDB n'est jamais passée en ligne de commande (fichier de
configuration temporaire en `0600`) et n'apparaît dans aucun message d'erreur,
journal, réponse HTTP ni notification : un échec renvoie un code fixe
(`MONGODUMP_NOT_FOUND`, `TIMEOUT`, `MONGODUMP_FAILED`, `WRITE_FAILED`…), est
enregistré en échec dans les journaux d'automatisation (visible dans
`/api/admin/health`) et notifié aux super admins.

### Préparer l'hôte (une fois)

```bash
sudo mkdir -p /opt/docker/venio-backups
sudo chmod 700 /opt/docker/venio-backups
```

### Vérifier qu'une sauvegarde existe

```bash
# Sur le VPS : archives présentes, taille non nulle, date de la nuit
ls -lh /opt/docker/venio-backups/
# Dans le conteneur : l'outil est bien installé
docker exec venio-app mongodump --version
# Dernières exécutions de la tâche (statut SUCCESS attendu)
docker logs venio-app 2>&1 | grep -E "Sauvegarde MongoDB|INFRA BACKUP" | tail
```

Par l'API agent : `GET /api/v1/agent/backup` (scope `read:backup`) liste les
archives avec leur date et leur taille. Une archive de quelques octets, ou
aucune archive datée de la nuit, signale un problème : consulter
`/api/admin/health` et les journaux d'automatisation de `infra.auto_backup`.

Pour s'assurer qu'une archive n'est pas tronquée (contrôle de l'enveloppe gzip) :

```bash
docker exec venio-app gzip -t /app/backups/<archive>.archive.gz && echo OK
```

Seule une restauration de test (ci-dessous) prouve qu'une archive est
restaurable : la faire au moins une fois par mois.

### Restaurer

Restaurer d'abord dans une base **isolée** pour valider l'archive, puis, si
nécessaire, sur la base de production. L'URI est lue depuis l'environnement du
conteneur et passée par un fichier de configuration, jamais en argument.

```bash
docker exec -it venio-app sh
# Dans le conteneur :
umask 077
printf 'uri: "%s"\n' "$MONGODB_URI" > /tmp/restore.yaml
ARCHIVE=/app/backups/venio-backup-AAAA-MM-JJTHH-MM-SS.archive.gz

# 1. Test : restaurer dans une base parallèle « venio_restore_test »
mongorestore --config /tmp/restore.yaml --archive="$ARCHIVE" --gzip \
  --nsFrom='venio.*' --nsTo='venio_restore_test.*'

# 2. Production (après arrêt des écritures et sauvegarde de l'état courant) :
#    --drop remplace chaque collection restaurée.
mongorestore --config /tmp/restore.yaml --archive="$ARCHIVE" --gzip --drop

rm -f /tmp/restore.yaml
```

Adapter `venio` au nom de la base de `MONGODB_URI`. Avant une restauration de
production : arrêter les écritures (mode maintenance ou arrêt du conteneur
applicatif après avoir lancé la restauration depuis un conteneur ponctuel de la
même image), conserver une sauvegarde de l'état à remplacer, restaurer aussi les
fichiers (`venio-uploads`, `/opt/docker/venio-files`) à la même date, puis
relancer et contrôler `/api/health`. Supprimer ensuite la base
`venio_restore_test`.

## Nettoyage des données de démo

Le serveur ne supprime aucune donnée de démo à son démarrage. Le nettoyage est
une opération manuelle, disponible dans `backend/src/scripts/cleanupDemoData.ts`.

Le script cible uniquement les comptes, activités, leads et projets identifiés
comme données de démo. Il exige `MONGODB_URI` ainsi qu'une confirmation explicite
par `ALLOW_DEMO_CLEANUP=true`.

Depuis le dossier `backend`, commencer systématiquement par simuler l'opération :

```bash
ALLOW_DEMO_CLEANUP=true npm run cleanup:demo:dry
```

Le mode `--dry-run` liste les données ciblées sans effectuer de suppression.
Après vérification de cette liste et d'un backup MongoDB utilisable, lancer le
nettoyage réel uniquement si cela est intentionnel :

```bash
ALLOW_DEMO_CLEANUP=true npm run cleanup:demo
```

Sans `ALLOW_DEMO_CLEANUP=true`, le script s'arrête avant toute connexion ou
modification de la base. La suppression réelle est irréversible.
