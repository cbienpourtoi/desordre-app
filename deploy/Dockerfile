# Image de l'appli : PWA construite + PocketBase officiel + migrations et hooks.
# À construire depuis la racine du dépôt :
#   docker build -f deploy/Dockerfile -t desordre .

# --- 1. Construction de la PWA ---
FROM node:22-alpine AS web
WORKDIR /web
COPY web/package*.json ./
RUN if [ -f package-lock.json ]; then npm ci; else npm install; fi
COPY web/ ./
RUN npm run build

# --- 2. Téléchargement de PocketBase ---
FROM alpine:3 AS pocketbase
ARG PB_VERSION=0.40.6
ARG TARGETARCH
RUN apk add --no-cache curl unzip \
 && curl -fsSL -o /tmp/pb.zip \
    "https://github.com/pocketbase/pocketbase/releases/download/v${PB_VERSION}/pocketbase_${PB_VERSION}_linux_${TARGETARCH}.zip" \
 && unzip /tmp/pb.zip pocketbase -d /usr/local/bin \
 && chmod +x /usr/local/bin/pocketbase

# --- 3. Image finale ---
FROM alpine:3
RUN apk add --no-cache ca-certificates tzdata
ENV TZ=Europe/Paris
COPY --from=pocketbase /usr/local/bin/pocketbase /usr/local/bin/pocketbase
COPY server/pb_migrations /app/pb_migrations
COPY server/pb_hooks /app/pb_hooks
COPY --from=web /web/build /app/pb_public
WORKDIR /app
EXPOSE 8090
VOLUME /app/pb_data
CMD ["pocketbase", "serve", "--http=0.0.0.0:8090", "--dir=/app/pb_data", "--migrationsDir=/app/pb_migrations", "--hooksDir=/app/pb_hooks", "--publicDir=/app/pb_public"]
