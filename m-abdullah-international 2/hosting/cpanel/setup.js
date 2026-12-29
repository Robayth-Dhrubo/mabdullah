/**
 * Prepares the website on cPanel. Run it once in cPanel's Terminal:
 *
 *   node setup.js
 *
 * It asks for the site's address and the new database, creates the tables,
 * loads the company's content into an empty database, makes a private folder for
 * uploads and creates the first administrator. Running it again is safe: it
 * keeps everything that is already there.
 *
 * `node setup.js password someone@example.com` gives somebody a new temporary
 * password. `node setup.js address https://mabdint.com` moves the site.
 */
"use strict";

const {
  randomBytes,
  randomInt,
  randomUUID,
  scryptSync,
} = require("node:crypto");
const {
  chmodSync,
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} = require("node:fs");
const { dirname, join } = require("node:path");
const readline = require("node:readline");

const { openDatabase } = require("./host/database.js");

const SETTINGS = join(__dirname, "settings.json");

function ask(question, { hidden = false, fallback = "" } = {}) {
  const line = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    terminal: process.stdin.isTTY,
  });
  return new Promise((done) => {
    line.question(
      question + (fallback ? ` [${fallback}]` : "") + ": ",
      (answer) => {
        line.close();
        if (hidden) process.stdout.write("\n");
        done(answer.trim() || fallback);
      },
    );
    // Whoever is looking over your shoulder sees nothing.
    if (hidden) line._writeToOutput = () => {};
  });
}

async function until(check, question, options, complaint) {
  for (;;) {
    const answer = await ask(question, options);
    if (check(answer)) return answer;
    console.log(complaint);
  }
}

/** Letters that are hard to confuse when read out on the phone. */
function temporaryPassword() {
  const letters = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ23456789";
  return Array.from({ length: 4 }, () =>
    Array.from({ length: 4 }, () => letters[randomInt(letters.length)]).join(
      "",
    ),
  ).join("-");
}

/** The same form as src/server/local/accounts.ts. */
function digest(password) {
  const salt = randomBytes(16);
  const key = scryptSync(password.normalize("NFKC"), salt, 32, {
    N: 2 ** 15,
    r: 8,
    p: 1,
    maxmem: 2 ** 26,
  });
  return [
    "scrypt",
    15,
    salt.toString("base64url"),
    key.toString("base64url"),
  ].join("$");
}

/** The files hold no text with a semicolon at the end of a line. */
function statements(file) {
  return readFileSync(join(__dirname, file), "utf8")
    .replace(/^--.*$/gm, "")
    .split(/;\s*\n/)
    .map((one) => one.trim())
    .filter(Boolean);
}

const cleanAddress = (text) => {
  try {
    const url = new URL(/^https?:/.test(text) ? text : `https://${text}`);
    return url.protocol === "https:" && url.hostname.includes(".")
      ? url.origin
      : null;
  } catch {
    return null;
  }
};

const isEmail = (text) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text);

function save(settings) {
  writeFileSync(SETTINGS, JSON.stringify(settings, null, 2) + "\n", {
    mode: 0o600,
  });
  chmodSync(SETTINGS, 0o600);
}

const saved = () =>
  existsSync(SETTINGS) ? JSON.parse(readFileSync(SETTINGS, "utf8")) : null;

/**
 * The way in differs between servers. The local socket always counts as
 * "localhost", which is what cPanel's database users are allowed from.
 */
async function connect(database) {
  const ways = [
    ...[
      "/var/lib/mysql/mysql.sock",
      "/tmp/mysql.sock",
      "/run/mysqld/mysqld.sock",
    ]
      .filter((path) => existsSync(path))
      .map((socket) => ({ socket })),
    { host: "127.0.0.1" },
    { host: "localhost" },
  ];
  let problem;
  for (const way of ways) {
    const connection = openDatabase({ ...database, ...way });
    try {
      const answer = await connection.use((db) =>
        db.run("select version() as version, database() as name"),
      );
      delete database.socket;
      delete database.host;
      Object.assign(database, way);
      return { connection, answer };
    } catch (error) {
      problem ??= error;
      await connection.close().catch(() => {});
    }
  }
  throw new Error(
    `The database did not open (${problem.code ?? problem.message}). Check the name, the user and the password, and that the user was added to the database with all privileges.`,
  );
}

async function giveAccount(db, email, name) {
  const password = temporaryPassword();
  const { rows } = await db.run("select id from accounts where email = ?", [
    email,
  ]);
  const id = rows[0]?.id ?? randomUUID();
  if (rows[0]) {
    await db.run(
      "update accounts set password_hash = ?, must_change_password = 1 where id = ?",
      [digest(password), id],
    );
    await db.run("delete from sessions where account_id = ?", [id]);
  } else
    await db.run(
      "insert into accounts (id, email, password_hash, must_change_password) values (?, ?, ?, 1)",
      [id, email, digest(password)],
    );
  if (name)
    await db.run(
      "insert into staff (id, full_name, role, active) values (?, ?, 'super_admin', 1)",
      [id, name],
    );
  return password;
}

function show(settings, email, password) {
  console.log(`
  Staff sign-in      ${settings.address}/admin/login
  Email              ${email}
  Temporary password ${password}

  It is shown only once. The site asks for a new password at the first sign-in.`);
}

async function prepare() {
  const old = saved();
  console.log("\nM Abdullah International website: setup\n");
  const address = cleanAddress(
    await until(
      cleanAddress,
      "Address of the new website, such as new.mabdint.com",
      { fallback: old?.address ?? "" },
      "Type an address such as new.mabdint.com",
    ),
  );
  let database = old?.database;
  if (
    !database ||
    (await ask("Keep the saved database details? (yes/no)", {
      fallback: "yes",
    })) !== "yes"
  )
    database = {
      name: await until(
        Boolean,
        "Name of the new MySQL database",
        {},
        "Type its full name",
      ),
      user: await until(Boolean, "Its user", {}, "Type the full user name"),
      password: await until(
        Boolean,
        "The user's password (stays hidden)",
        { hidden: true },
        "Type the password",
      ),
    };

  const { connection, answer } = await connect(database);
  try {
    console.log(
      `\nConnected to ${answer.rows[0].name}, version ${answer.rows[0].version}`,
    );

    // The old website keeps its own databases. This one must be new.
    const { rows: others } = await connection.use((db) =>
      db.run(
        "select table_name as name from information_schema.tables where table_schema = database() and (table_name like '%\\_options' or table_name like '%\\_posts') limit 1",
      ),
    );
    if (others.length)
      throw new Error(
        "This database belongs to the old WordPress website. Nothing was changed. Create a new, empty database and use that one.",
      );

    await connection.use(async (db) => {
      for (const one of statements("tables.sql")) await db.run(one);
    });
    console.log("The tables are ready.");

    const { rows } = await connection.use((db) =>
      db.run("select count(*) as n from countries"),
    );
    if (Number(rows[0].n) === 0) {
      await connection.use(
        async (db) => {
          for (const one of statements("content.sql")) await db.run(one);
        },
        { transaction: true },
      );
      console.log("The company's content is loaded.");
    } else console.log("There is content already, so it stays as it is.");

    const files = old?.files ?? join(dirname(__dirname), "mabdullah-files");
    for (const folder of ["cvs", "posters", "media", "attachments"])
      mkdirSync(join(files, folder), { recursive: true, mode: 0o700 });
    chmodSync(files, 0o700);
    console.log(`Uploads go to ${files}`);

    const settings = {
      ...old,
      address,
      database,
      files,
      secret: old?.secret ?? randomBytes(32).toString("hex"),
    };
    save(settings);

    const { rows: admins } = await connection.use((db) =>
      db.run(
        "select id from staff where role = 'super_admin' and active = 1 limit 1",
      ),
    );
    if (!admins.length) {
      console.log("\nThe first administrator:");
      const name = await until(Boolean, "Full name", {}, "Type a name");
      const email = (
        await until(isEmail, "Email address", {}, "Type an email address")
      ).toLowerCase();
      const password = await connection.use(
        (db) => giveAccount(db, email, name),
        { transaction: true },
      );
      show(settings, email, password);
    }
    console.log(
      "\nDone. Now restart the app in cPanel under Setup Node.js App.\n",
    );
  } finally {
    await connection.close();
  }
}

async function newPassword(email) {
  const settings = saved();
  if (!settings) throw new Error("Run node setup.js first.");
  if (!isEmail(email ?? ""))
    throw new Error("Usage: node setup.js password someone@example.com");
  const connection = openDatabase(settings.database);
  try {
    const password = await connection.use(
      async (db) => {
        const { rows } = await db.run(
          "select id from accounts where email = ?",
          [email.toLowerCase()],
        );
        if (!rows.length) throw new Error("Nobody signs in with that address.");
        return giveAccount(db, email.toLowerCase());
      },
      { transaction: true },
    );
    show(settings, email.toLowerCase(), password);
  } finally {
    await connection.close();
  }
}

function move(text) {
  const settings = saved();
  const address = cleanAddress(text ?? "");
  if (!settings || !address)
    throw new Error(
      "Usage, after the setup: node setup.js address https://mabdint.com",
    );
  save({ ...settings, address });
  console.log(
    `The website now answers as ${address}. Restart the app in cPanel.`,
  );
}

const [task, value] = process.argv.slice(2);
Promise.resolve()
  .then(() =>
    task === "password"
      ? newPassword(value)
      : task === "address"
        ? move(value)
        : prepare(),
  )
  .catch((error) => {
    console.error("\n" + error.message);
    process.exitCode = 1;
  });
