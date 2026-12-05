# CLAUDE.md : appli du Désordre Hivernal

PWA pour un évènement queer et kinky du 30/12/2026 au 03/01/2027. Avant de coder, lis **PLAN.md** (ce qu'on construit, les principes non négociables, les priorités P1 → P3) et **ARCHITECTURE.md** (comment c'est construit).

## Règles qui priment sur tout
- Les principes de PLAN.md § 3 passent avant n'importe quelle fonctionnalité :
  - pas de messagerie, pas de compteurs publics ;
  - notifications logistiques uniquement ;
  - le tableau papier fait foi ;
  - jamais de statut IST ou de santé ;
  - effacement de toutes les données le 10/01/2027.
- **Toute nouvelle collection avec des données personnelles** doit être ajoutée à `PERSONAL_COLLECTIONS` dans `server/pb_hooks/lib/purge.js`.
- Interface en français, en écriture inclusive (participataires, toustes, iel…). Code et identifiants en anglais.
- Avancer **lot par lot** (P1, puis P2, puis P3). Chaque lot doit être déployable seul. Les fonctionnalités P2 et P3 sont derrière un feature flag (collection `settings`).

## Commandes
```sh
cd server && sh scripts/get-pocketbase.sh             # télécharge PocketBase (une fois)
cd web && npm install && npm run deploy:local         # build PWA → server/pb_public
cd server && ./pocketbase serve                       # http://127.0.0.1:8090 (admin : /_/)
cd web && npm run dev                                 # dev à chaud (proxy /api → 8090)
node --test server/tests/*.test.js                    # tests des hooks (donner les fichiers, pas le dossier)
```

## Pièges déjà rencontrés
- **SvelteKit 3** : l'alias `$lib` n'existe plus. On utilise `#lib/...` (champ `imports` de `web/package.json`).
- **@vite-pwa/sveltekit v2** : on utilise le wrapper `withPwa(kitOptions, pwaOptions)` dans `vite.config.js` (il n'y a pas de `svelte.config.js`). L'option s'appelle `generateSW`, plus `workbox`. Il faut `globStrict: false` (SPA sans pages pré-rendues) et la dépendance `magicast`.
- **Hooks PocketBase (JSVM)** : chaque handler est isolé, donc il faut faire les `require(\`${__hooks}/lib/…\`)` *à l'intérieur* du handler. Le code partagé est en CommonJS sans dépendance, pour pouvoir le tester avec Node.
- **Connexion Discord** : le fournisseur de PocketBase demande `identify email`. La PWA remplace ce scope par `identify guilds.members.read` avant de rediriger (`web/src/lib/auth.js`), puis le hook vérifie l'appartenance au serveur. Le redirect est `/auth/callback` (flux manuel `authWithOAuth2Code`).
- Les **icônes PNG** sont générées au build (`web/scripts/make-icons.mjs`) et ne sont pas versionnées.

## Prochaine étape : lot P1 (cf. PLAN.md § 5)
1. **F2 Infos** :
   - importer la FAQ dans `info_pages`, découpée par section ;
   - recherche plein texte hors ligne côté client ;
   - remplir `contacts` (pharmacies avec horaires et indicateur ouvert/fermé selon Europe/Paris et le 1er janvier férié, hôpitaux avec l'avertissement trans, contacts externes) ;
   - marquer `toVerify` sur les trois contacts suspects listés dans PLAN.md.
   - La FAQ n'est **pas** dans le dépôt : demande-la à l'humain·e, et ne la versionne pas si le dépôt est public (adresse, noms de l'orga).
2. **F3 Préparation** :
   - checklists « à faire » et « à avoir » (modèles éditables par l'orga + items perso) ;
   - **worker Node** (`worker/`) pour le Web Push (VAPID) et les rappels échelonnés : J-14 = 16/12, J-7, J-2, J-1, J0 ;
   - ajouter le worker au `docker-compose`.
3. **F4 Planning** : collection des ateliers, formulaire de saisie rapide (QR code), écran « Maintenant », « mon prochain truc », photo du tableau, alerte criée de 13h12.
