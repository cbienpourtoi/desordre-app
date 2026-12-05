# Architecture : appli du Désordre

Statut : **validée le 05/12/2026**, puis ajustée le même jour (voir « Ajustement » ci-dessous).

## En une phrase

**PocketBase** (binaire officiel, pas de compilation) fournit la base de données, l'API, l'interface d'admin de l'orga et le temps réel. La logique métier est écrite en **hooks JavaScript** (crons, vérification Discord, expirations, effacement). Un petit **worker Node** gère les notifications push et le bot Discord. Le tout sert une **PWA SvelteKit statique** qui fonctionne hors ligne.

```
┌──────────────────────── 1 machine Linux (VPS ou Raspberry Pi) ───────────────────────┐
│  Caddy (HTTPS auto)                                                                  │
│     │                                                                                │
│  pocketbase (binaire officiel)                                                       │
│   ├─ SQLite + API REST + temps réel (SSE) + admin /_/ + fichiers                     │
│   ├─ pb_migrations/ : schéma + règles d'accès versionnés                             │
│   ├─ pb_hooks/ (JS) : vérif. « membre du serveur Discord » + rôles,                  │
│   │                   crons (expirations, 13h12, effacement 10/01/2027)              │
│   └─ pb_public/ : la PWA statique (SvelteKit build)                                  │
│                                                                                      │
│  worker (Node) — parle à PocketBase via son API                                      │
│   ├─ Web Push (VAPID, lib web-push) : rappels, criée, prochain truc                  │
│   └─ Bot Discord (discord.js) : /propose, /koink, annonces, import des présentations │
└────────────────────────────────────────────────────────────────────────────────────┘
```

### Ajustement par rapport à la version validée
La version validée prévoyait un binaire Go unique. Je suis passé au **binaire PocketBase officiel + hooks JS + worker Node**, pour deux raisons :
- **Plus facile à reprendre par des bénévoles** : du JavaScript, et pas de chaîne de compilation Go à installer.
- **Mise à jour de PocketBase triviale** : il suffit de remplacer le binaire.

Le coût : deux processus au lieu d'un, toujours sur la même machine, dans le même `docker compose`.

## Les choix et leurs raisons

| Besoin (cf. plan) | Choix | Pourquoi |
|---|---|---|
| Admin sans développeur | **Interface d'admin intégrée de PocketBase** | L'orga édite FAQ, contacts, checklists, triggers déclarés et récaps de criée sans code. On peut restreindre l'admin aux comptes orga. |
| Une seule machine, faible coût | **Binaire PocketBase + SQLite**, plus un worker Node | Environ 150 Mo de RAM au total, aucune base externe, une sauvegarde se résume à copier un dossier. Binaires disponibles pour Raspberry Pi (ARM64). |
| Connexion Discord, réservée au serveur | OAuth2 Discord (fourni par PocketBase) + scope `guilds.members.read` | À la connexion, on vérifie l'appartenance au serveur et on lit les rôles (Pax / Scribe / Orga). Une personne hors du serveur est refusée. |
| Temps réel léger | Abonnements temps réel de PocketBase (SSE) | Pour « Maintenant », les annonces KOINK et la liste « Dispos maintenant ». Pas de WebSocket à gérer. |
| Hors ligne, installable | **SvelteKit en mode statique + service worker** (Workbox via `@vite-pwa/sveltekit`) | FAQ, recherche, urgences et dernier planning mis en cache. La recherche plein texte se fait côté client (index MiniSearch embarqué). Le bundle reste léger. |
| Notifications (y compris iPhone) | **Web Push standard** (VAPID, lib `web-push` dans le worker) | Gratuit et sans service tiers. Sur iPhone, l'appli doit être ajoutée à l'écran d'accueil (expliqué à l'onboarding). |
| Expirations, 13h12, effacement | **Crons PocketBase (hooks JS)** | Dans le processus PocketBase. Les rappels push planifiés sont envoyés par le worker, avec le fuseau `Europe/Paris` et les jours fériés (1er janvier) dans une petite table. |
| Bot Discord | **discord.js** dans le worker | Le bot passe par l'API PocketBase et partage donc les mêmes règles d'accès. |
| Photos de profil | Stockage de fichiers PocketBase, **EXIF supprimé** et redimensionnement à l'upload | Pas de stockage objet externe. |
| Effacement J+7 | Cron du 10/01/2027 qui vide les collections personnelles **et les fichiers** + journal minimal de l'opération | Testé automatiquement avec une horloge simulée. |
| Feature flags | Collection `settings` éditable dans l'admin | L'orga active ou désactive le KOINK, le mode Interaction, le 13h12… |

## Structure du dépôt

```
desordre-app/
├─ PLAN.md                 # le plan validé (copie)
├─ ARCHITECTURE.md         # ce document
├─ server/                 # PocketBase
│  ├─ pb_migrations/       # schéma des collections + règles d'accès (JS, versionnés)
│  ├─ pb_hooks/            # logique métier en JS (auth Discord, crons, expirations)
│  └─ scripts/             # téléchargement du binaire, seed, import de la FAQ
├─ worker/                 # Node : Web Push + bot Discord
├─ web/                    # SvelteKit (adapter-static) + PWA → build copié dans pb_public
├─ deploy/
│  ├─ docker-compose.yml   # pocketbase + worker + Caddy
│  └─ Caddyfile
└─ README.md               # installation, config Discord, déploiement, guide orga
```

## Sécurité et vie privée

- **Règles d'accès PocketBase par collection**, versionnées dans les migrations. Exemples : un profil n'est lisible que champ par champ selon la visibilité choisie, et l'intentiomètre n'est visible que par l'auteur·ice et l'orga.
- Aucune analytics, aucun CDN tiers, polices auto-hébergées.
- Les logs applicatifs ne contiennent pas de contenu (seulement des identifiants techniques), et sont supprimés le 10/01/2027 avec le reste.
- Limitation de débit sur la création d'annonces et de statuts.

## Alternatives écartées

- **Stack de la Charrette** (Angular + NestJS + Postgres) : plus lourde à héberger (3 services) et sans interface d'admin prête à l'emploi.
- **Supabase ou Firebase** : données hors de notre maîtrise, ce qui est contraire à la règle 3.3 du plan.
- **Next.js avec rendu serveur** : inutile ici. Une PWA statique est plus simple et plus robuste hors ligne.

## Ce dont j'aurai besoin de toi (pas tout de suite)

1. Une **application Discord** (client ID / secret + token du bot) et l'**ID du serveur**. Je te guiderai pour la créer.
2. Les **ID des rôles Discord** qui correspondent à Orga et Scribe.
3. Le lien du **formulaire de signalement HDVSS** et l'adresse de contact santé.
4. Les **corrections des trois contacts suspects** de la FAQ.

## Ordre de construction

1. Squelette et déploiement local : PocketBase + PWA servie, connexion Discord fonctionnelle (fait le 05/12).
2. **P1** : F2 Infos et urgences (avec la FAQ importée), F3 Préparation et rappels, F4 Planning « Maintenant ». C'est la cible avant le 16/12, date du premier rappel.
3. **P2**, puis **P3**, chacun derrière un feature flag.
