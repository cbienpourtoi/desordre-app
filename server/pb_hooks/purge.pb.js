/// <reference path="../pb_data/types.d.ts" />

// Effacement automatique des données personnelles le 10/01/2027 (J+7).
// Vérifié toutes les heures ; surchargeable avec PURGE_AT (ISO 8601) pour les tests.

cronAdd("desordre-purge", "0 * * * *", () => {
  const purge = require(`${__hooks}/lib/purge.js`);
  const at = purge.purgeDate($os.getenv("PURGE_AT"));
  if (!purge.shouldPurge(new Date(), at)) return;

  let total = 0;
  for (const name of purge.PERSONAL_COLLECTIONS) {
    let records;
    try {
      records = $app.findAllRecords(name);
    } catch (err) {
      continue; // collection pas encore créée
    }
    for (const record of records) {
      $app.delete(record); // supprime aussi les fichiers liés
      total++;
    }
  }
  if (total > 0) {
    // Journal minimal : un compteur, aucun contenu.
    console.log("[desordre] Effacement post-évènement : " + total + " enregistrement(s) supprimé(s).");
  }
});
