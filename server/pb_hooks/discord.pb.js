/// <reference path="../pb_data/types.d.ts" />

// Connexion avec Discord, réservée aux membres du serveur de l'évènement.
//
// Variables d'environnement :
//   DISCORD_CLIENT_ID, DISCORD_CLIENT_SECRET  application Discord (OAuth2)
//   DISCORD_GUILD_ID                          ID du serveur Discord de l'évènement
//   DISCORD_ROLE_ORGA, DISCORD_ROLE_SCRIBE    ID de rôles Discord, séparés par des virgules
//
// La PWA demande les scopes « identify guilds.members.read » (et pas « email » :
// on ne collecte pas l'adresse). Le hook vérifie ensuite l'appartenance au serveur.

// Configure le fournisseur Discord au démarrage, à partir des variables d'environnement.
onBootstrap((e) => {
  e.next();

  const clientId = $os.getenv("DISCORD_CLIENT_ID");
  const clientSecret = $os.getenv("DISCORD_CLIENT_SECRET");
  if (!clientId || !clientSecret) {
    console.log("[desordre] DISCORD_CLIENT_ID / DISCORD_CLIENT_SECRET absents : connexion Discord désactivée.");
    return;
  }
  if (!$os.getenv("DISCORD_GUILD_ID")) {
    console.log("[desordre] DISCORD_GUILD_ID absent : la connexion sera refusée à tout le monde.");
  }

  const users = e.app.findCollectionByNameOrId("users");
  unmarshal(
    {
      oauth2: {
        enabled: true,
        providers: [{ name: "discord", clientId: clientId, clientSecret: clientSecret }],
      },
    },
    users,
  );
  e.app.save(users);
  console.log("[desordre] Connexion Discord configurée.");
});

// Vérifie l'appartenance au serveur et attribue le rôle à chaque connexion.
onRecordAuthWithOAuth2Request((e) => {
  const roles = require(`${__hooks}/lib/roles.js`);

  if (e.providerName !== "discord") {
    throw new ForbiddenError("Seule la connexion avec Discord est possible.");
  }

  const guildId = $os.getenv("DISCORD_GUILD_ID");
  if (!guildId) {
    throw new ForbiddenError("L'appli n'est pas encore configurée (serveur Discord manquant).");
  }

  const res = $http.send({
    url: "https://discord.com/api/v10/users/@me/guilds/" + guildId + "/member",
    method: "GET",
    headers: { Authorization: "Bearer " + e.oAuth2User.accessToken },
    timeout: 10,
  });

  if (res.statusCode !== 200) {
    throw new ForbiddenError("L'appli est réservée aux membres du serveur Discord du Désordre.");
  }

  const member = res.json || {};
  const role = roles.computeRole(member.roles || [], {
    orga: roles.parseIdList($os.getenv("DISCORD_ROLE_ORGA")),
    scribe: roles.parseIdList($os.getenv("DISCORD_ROLE_SCRIBE")),
  });
  const name = roles.displayName(member) || e.oAuth2User.username || "";

  if (e.record) {
    // Personne déjà connue : on met à jour rôle et nom (les rôles Discord ont pu changer).
    e.record.set("role", role);
    e.record.set("name", name);
    e.app.save(e.record);
  } else {
    // Première connexion : données du nouvel enregistrement.
    e.createData = Object.assign({}, e.createData || {}, {
      role: role,
      name: name,
      discordId: e.oAuth2User.id,
    });
  }

  e.next();
}, "users");
