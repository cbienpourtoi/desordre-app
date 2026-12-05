/// <reference path="../pb_data/types.d.ts" />

// Schéma initial : comptes (via Discord), réglages / feature flags, pages d'infos, contacts.

const AUTH = "@request.auth.id != ''";
const ORGA = "@request.auth.role = 'orga'";

migrate(
  (app) => {
    // --- users : connexion Discord uniquement, rôle applicatif, pas d'email collecté ---
    const users = app.findCollectionByNameOrId("users");
    users.passwordAuth.enabled = false;
    users.fields.getByName("email").required = false;
    users.fields.add(new SelectField({ name: "role", values: ["pax", "scribe", "orga"], maxSelect: 1 }));
    users.fields.add(new TextField({ name: "discordId", max: 32 }));
    // Chacun·e ne voit que son propre compte (les profils publics viendront en P2).
    users.listRule = "id = @request.auth.id";
    users.viewRule = "id = @request.auth.id";
    users.createRule = ""; // création via OAuth2 uniquement (le hook filtre)
    users.updateRule = null; // modifications via les hooks seulement
    users.deleteRule = "id = @request.auth.id"; // on peut supprimer son compte
    app.save(users);

    // --- settings : feature flags et réglages éditables par l'orga ---
    const settings = new Collection({
      type: "base",
      name: "settings",
      listRule: AUTH,
      viewRule: AUTH,
      createRule: ORGA,
      updateRule: ORGA,
      deleteRule: ORGA,
      fields: [
        { name: "key", type: "text", required: true, max: 64 },
        { name: "value", type: "json", maxSize: 20000 },
        { name: "description", type: "text", max: 500 },
      ],
      indexes: ["CREATE UNIQUE INDEX idx_settings_key ON settings (key)"],
    });
    app.save(settings);

    const flags = [
      ["feature.koink", false, "Bon KOINK numérique (P3)"],
      ["feature.interaction", false, "Mode Interaction (P3) — à activer après validation care / référent·e trigger"],
      ["feature.1312", false, "Clin d'œil quotidien de 13h12 (P3)"],
      ["feature.profiles", false, "Profils et trombi (P2)"],
    ];
    for (const [key, value, description] of flags) {
      const r = new Record(settings);
      r.set("key", key);
      r.set("value", value);
      r.set("description", description);
      app.save(r);
    }

    // --- info_pages : FAQ, lexique, gestes… (markdown, éditable par l'orga) ---
    const infoPages = new Collection({
      type: "base",
      name: "info_pages",
      listRule: AUTH,
      viewRule: AUTH,
      createRule: ORGA,
      updateRule: ORGA,
      deleteRule: ORGA,
      fields: [
        { name: "slug", type: "text", required: true, max: 100 },
        { name: "title", type: "text", required: true, max: 200 },
        { name: "section", type: "text", max: 100 },
        { name: "body", type: "editor", maxSize: 200000, convertURLs: false },
        { name: "order", type: "number" },
        { name: "updated", type: "autodate", onCreate: true, onUpdate: true },
      ],
      indexes: ["CREATE UNIQUE INDEX idx_info_pages_slug ON info_pages (slug)"],
    });
    app.save(infoPages);

    // --- contacts : urgences, pharmacies, hôpitaux, contacts externes, isoloirs ---
    const contacts = new Collection({
      type: "base",
      name: "contacts",
      listRule: AUTH,
      viewRule: AUTH,
      createRule: ORGA,
      updateRule: ORGA,
      deleteRule: ORGA,
      fields: [
        {
          name: "kind",
          type: "select",
          required: true,
          maxSelect: 1,
          values: ["urgence", "pharmacie", "medecin", "hopital", "externe", "isoloir", "orga"],
        },
        { name: "name", type: "text", required: true, max: 200 },
        { name: "phone", type: "text", max: 40 },
        { name: "sms", type: "text", max: 40 },
        { name: "url", type: "url" },
        { name: "address", type: "text", max: 300 },
        { name: "description", type: "text", max: 1000 },
        { name: "warning", type: "text", max: 300 },
        // Horaires : { "mon": [["09:00","13:00"],["14:30","19:30"]], ..., "holidays": "closed" }
        { name: "hours", type: "json", maxSize: 5000 },
        { name: "order", type: "number" },
        { name: "toVerify", type: "bool" },
      ],
    });
    app.save(contacts);
  },
  (app) => {
    for (const name of ["contacts", "info_pages", "settings"]) {
      try {
        app.delete(app.findCollectionByNameOrId(name));
      } catch (_) {}
    }
    const users = app.findCollectionByNameOrId("users");
    for (const f of ["role", "discordId"]) users.fields.removeByName(f);
    app.save(users);
  },
);
