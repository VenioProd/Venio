# Stage 1: Build frontend
FROM node:22-alpine AS frontend-build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: Build backend
FROM node:22-alpine AS backend-build
WORKDIR /app
COPY backend/package.json backend/package-lock.json ./
RUN npm ci
COPY backend/tsconfig.json ./tsconfig.json
COPY backend/src ./src
# Scripts de démonstration destructifs (deleteMany({})) et aperçus de dev
# (mongodb-memory-server) : jamais dans l'image de production. Le reste de
# src/scripts (migrations, diagnostics) reste compilé.
RUN rm -f src/scripts/seed*.ts src/scripts/devPreview*.ts && npx tsc

# Stage 3: Production
FROM node:22-alpine
WORKDIR /app

# wget pour le HEALTHCHECK (déjà fourni par alpine via busybox)
# Pas besoin d'install : `wget` est builtin

# Outils MongoDB (mongodump / mongorestore) pour la sauvegarde planifiée
# (automation infra.auto_backup, 01:00 heure de Paris) et la restauration.
# Les archives sont écrites dans BACKUP_DIR, monté sur l'hôte par
# docker-compose.prod.yml : voir docs/deploiement/GUIDE_CONFIGURATION.md.
RUN apk add --no-cache mongodb-tools && mkdir -p /app/backups
ENV BACKUP_DIR=/app/backups

# Copy compiled backend
COPY --from=backend-build /app/dist ./dist
COPY backend/package.json backend/package-lock.json ./
RUN npm ci --omit=dev

# Copy frontend build
COPY --from=frontend-build /app/dist ./public

ARG VENIO_BUILD_SHA=unknown
ENV VENIO_BUILD_SHA=$VENIO_BUILD_SHA
LABEL org.opencontainers.image.revision=$VENIO_BUILD_SHA
RUN node -e "require('fs').writeFileSync('/app/public/version.json', JSON.stringify({commitSha: process.env.VENIO_BUILD_SHA}))"

ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

# Healthcheck Docker — interroge /api/health enrichi (chantier #5 audit 2026-05-26)
# Retourne 200 si Mongo OK, 503 si dégradé. Le swap dans deploy-ionos.yml utilise ce signal.
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD wget --quiet --tries=1 --spider --server-response http://localhost:${PORT:-3000}/api/health 2>&1 | grep -q "200" || exit 1

CMD ["node", "dist/index.js"]
