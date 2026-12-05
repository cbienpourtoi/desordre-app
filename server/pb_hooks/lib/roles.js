// Calcul du rôle d'une personne à partir de ses rôles Discord.
// Module CommonJS sans dépendance : utilisé par les hooks PocketBase et testé avec Node.

/**
 * Transforme une liste d'ID séparés par des virgules (variable d'environnement) en tableau.
 * @param {string|undefined} value
 * @returns {string[]}
 */
function parseIdList(value) {
  if (!value) return [];
  return String(value)
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

/**
 * Rôle applicatif d'une personne membre du serveur.
 * L'orga l'emporte sur scribe, scribe sur pax.
 * @param {string[]} memberRoleIds  rôles Discord de la personne sur le serveur
 * @param {{orga: string[], scribe: string[]}} config  ID des rôles Discord correspondants
 * @returns {"orga"|"scribe"|"pax"}
 */
function computeRole(memberRoleIds, config) {
  const roles = new Set(memberRoleIds || []);
  const has = (ids) => (ids || []).some((id) => roles.has(id));
  if (has(config.orga)) return "orga";
  if (has(config.scribe)) return "scribe";
  return "pax";
}

/**
 * Nom affiché : surnom sur le serveur, sinon nom global, sinon nom d'utilisateur·ice.
 * @param {{nick?: string|null, user?: {global_name?: string|null, username?: string}}} member
 * @returns {string}
 */
function displayName(member) {
  if (!member) return "";
  if (member.nick) return member.nick;
  const user = member.user || {};
  return user.global_name || user.username || "";
}

module.exports = { parseIdList, computeRole, displayName };
