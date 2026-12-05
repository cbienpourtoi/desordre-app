# L'appli du Désordre Hivernal

PWA pour le Désordre Hivernal 2026 (du 30 décembre 2026 au 3 janvier 2027) : planning « Maintenant », infos et urgences hors ligne, préparation, puis plus tard criée, profils et Bon KOINK.

L'appli **prolonge** les rituels papier de l'évènement sans les remplacer. Le tableau de la cantine fait foi.

- Ce qu'on construit et pourquoi : [PLAN.md](PLAN.md)
- Comment c'est construit : [ARCHITECTURE.md](ARCHITECTURE.md)

## Avancement

- [x] Squelette : PocketBase + PWA hors ligne servie par PocketBase
- [x] Connexion Discord réservée aux membres du serveur, rôles Pax / Scribe / Orga
- [x] Page Urgences hors ligne et accessible sans connexion (15, 112, SMS 114, 3237, adresse)
- [x] Effacement automatique des données le 10/01/2027
- [ ] **P1** : FAQ et contacts éditables par l'orga, préparation et rappels, planning « Maintenant »
- [ ] **P2** : profils et trombi, criée numérique, intentiomètre, bouton « un peu seul·e »
- [ ] **P3** : Bon KOINK, mode Interaction, binôme, moment 13h12

## Structure

```
server/   PocketBase : migrations (schéma + règles d'accès) et hooks JS
web/      PWA SvelteKit (statique), copiée dans server/pb_public
deploy/   Dockerfile, docker-compose (appli + Caddy), Caddyfile
```

## Développer en local

Il faut Node 22 ou plus récent.

```sh
# 1. Télécharger PocketBase (une seule fois)
cd server && sh scripts/get-pocketbase.sh && cd ..

# 2. Construire la PWA et la copier dans server/pb_public
cd web && npm install && npm run deploy:local && cd ..

# 3. Lancer PocketBase (avec la config Discord si tu l'as)
cd server
DISCORD_CLIENT_ID=… DISCORD_CLIENT_SECRET=… DISCORD_GUILD_ID=… ./pocketbase serve
```

L'appli est alors sur http://127.0.0.1:8090 et l'admin sur http://127.0.0.1:8090/_/.

Pour travailler sur l'interface avec rechargement à chaud : garde PocketBase lancé et fais `npm run dev` dans `web/` (les appels à `/api` sont redirigés vers PocketBase).

Tests des hooks :

```sh
node --test server/tests/*.test.js
```

## Configurer Discord

1. Sur https://discord.com/developers/applications, crée une application (« Le Désordre »).
2. Dans **OAuth2** :
   - copie le **Client ID** et le **Client Secret** ;
   - ajoute les **Redirects** suivants : `https://TON-DOMAINE/auth/callback` (et `http://127.0.0.1:8090/auth/callback` pour le développement).
3. Dans Discord, active le **mode développeur** (Paramètres > Avancés), puis :
   - fais un clic droit sur le serveur > **Copier l'identifiant du serveur** → `DISCORD_GUILD_ID` ;
   - va dans Paramètres du serveur > Rôles, fais un clic droit sur le rôle Orga (puis Scribe) > **Copier l'identifiant** → `DISCORD_ROLE_ORGA` et `DISCORD_ROLE_SCRIBE`.

L'appli demande seulement les autorisations `identify` et `guilds.members.read` : le pseudo et les rôles sur le serveur. Elle ne demande pas l'adresse email. Une personne qui n'est pas sur le serveur est refusée.

## Accès admin pour l'orga

L'interface d'admin (`/_/`) permet de modifier la FAQ, les contacts, les réglages… Elle donne aussi accès à **toutes** les données, donc on ne la donne qu'aux personnes de l'orga.

```sh
# en local
./pocketbase superuser upsert prenom@exemple.org UN-MOT-DE-PASSE-SOLIDE
# en production
docker compose exec app pocketbase superuser upsert prenom@exemple.org UN-MOT-DE-PASSE-SOLIDE --dir=/app/pb_data
```

## Déployer

Il faut une petite machine Linux (VPS ou Raspberry Pi) avec Docker, et un nom de domaine qui pointe vers elle.

```sh
git clone <ce dépôt> && cd desordre-app/deploy
cp .env.example .env    # remplir DOMAIN et les variables Discord
docker compose up -d --build
```

Caddy obtient le certificat HTTPS tout seul. Les données sont dans le volume Docker `pb_data`.

**Sauvegarde** : dans l'admin > Settings > Backups, ou en copiant le volume `pb_data`. Supprime les sauvegardes après le 10/01/2027.

## Données et vie privée

- Données collectées : pseudo Discord, ID Discord, rôle. Rien d'autre pour l'instant.
- **Tout est effacé automatiquement le 10 janvier 2027** (cron horaire, cf. `server/pb_hooks/purge.pb.js`). Chaque nouvelle collection avec des données personnelles doit être ajoutée à `PERSONAL_COLLECTIONS` dans `server/pb_hooks/lib/purge.js`.
- Aucune analytics ni aucun service tiers.
- Chacun·e peut supprimer son compte depuis l'onglet « Moi ».

## Conventions

- Code et identifiants en anglais ; textes de l'interface en français, en écriture inclusive.
- Les principes du [plan](PLAN.md#3-principes-non-négociables) (pas de messagerie, pas de compteurs publics, notifications logistiques uniquement…) priment sur toute nouvelle fonctionnalité.
