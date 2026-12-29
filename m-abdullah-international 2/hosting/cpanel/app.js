/**
 * Starts the website on cPanel ("Setup Node.js App", startup file app.js).
 *
 * The settings are in settings.json next to this file. `setup.js` writes them.
 * It holds the database password, so it must never be shared or put on GitHub.
 */
"use strict";

const { readFileSync } = require("node:fs");
const { join } = require("node:path");

const { openDatabase } = require("./host/database.js");

let settings;
try {
  settings = JSON.parse(readFileSync(join(__dirname, "settings.json"), "utf8"));
} catch {
  console.error("settings.json is missing. Run: node setup.js");
  process.exit(1);
}

process.env.NODE_ENV = "production";
process.env.SITE_ADDRESS = settings.address;
for (const [name, value] of Object.entries(settings.extra ?? {}))
  process.env[name] = String(value);

const database = openDatabase(settings.database);

const { countryOf } = require("./host/countries.js");

globalThis.__localHost = {
  use: database.use,
  files: settings.files,
  address: settings.address,
  secret: settings.secret,
  country: countryOf,
};

/** Old sign-ins and yesterday's counts are of no use to anybody. */
function tidy() {
  database
    .use(async (db) => {
      await db.run("delete from sessions where refresh_until < now(6)");
      await db.run(
        "delete from rate_limits where window_start < now(6) - interval 1 day",
      );
    })
    .catch((error) => console.error("Tidying up:", error.message));
}
tidy();
setInterval(tidy, 12 * 60 * 60 * 1000).unref();

// cPanel asks an old copy to stop when the app restarts. It answers whoever is
// still waiting, then goes, instead of staying behind and using up memory.
process.once("SIGTERM", () => setTimeout(() => process.exit(0), 5000).unref());

import("./server/index.mjs").catch((error) => {
  console.error("The website could not start:", error);
  process.exit(1);
});
