// Effacement automatique des données personnelles après l'évènement.
// Module CommonJS sans dépendance : utilisé par les hooks PocketBase et testé avec Node.

// 10 janvier 2027, 04:00 à Paris (UTC+1 en hiver) = 03:00 UTC.
const DEFAULT_PURGE_AT = "2027-01-10T03:00:00Z";

// Collections dont tous les enregistrements sont supprimés.
// À compléter à chaque nouvelle collection contenant des données personnelles.
const PERSONAL_COLLECTIONS = ["users"];

/**
 * Date d'effacement, surchargeable par la variable d'environnement PURGE_AT (ISO 8601).
 * @param {string|undefined} override
 * @returns {Date}
 */
function purgeDate(override) {
  const value = override && String(override).trim() ? override : DEFAULT_PURGE_AT;
  const d = new Date(value);
  if (isNaN(d.getTime())) {
    throw new Error("PURGE_AT invalide : " + value);
  }
  return d;
}

/**
 * Faut-il effacer maintenant ?
 * @param {Date} now
 * @param {Date} at
 */
function shouldPurge(now, at) {
  return now.getTime() >= at.getTime();
}

module.exports = { DEFAULT_PURGE_AT, PERSONAL_COLLECTIONS, purgeDate, shouldPurge };
