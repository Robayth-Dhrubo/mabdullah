/**
 * Staff sign-ins on the company's own hosting, in the shape `auth.ts` expects.
 *
 * Passwords are kept only as a scrypt digest with a salt of their own. The two
 * tokens in the browser's cookies are random, and the database holds only their
 * digests, so a copy of the database signs nobody in.
 */

import { localHost, type HostConnection } from "./host";

const HOUR = 60 * 60;
const ACCESS_SECONDS = HOUR;
const REFRESH_SECONDS = 14 * 24 * HOUR;
/** Two tabs renewing at once both present the old token. That is not theft. */
const SAME_MOMENT_SECONDS = 30;

type Account = {
  id: string;
  email: string;
  password_hash: string;
  must_change_password: number;
};
type User = {
  id: string;
  email: string;
  app_metadata: { must_change_password: boolean };
};

const user = (row: Account): User => ({
  id: row.id,
  email: row.email,
  app_metadata: {
    must_change_password: Number(row.must_change_password) === 1,
  },
});

// ------------------------------------------------------------- passwords

const COST = 15;

async function stretch(password: string, salt: Uint8Array, cost: number) {
  const { scrypt } = await import("node:crypto");
  return new Promise<Uint8Array>((done, failed) =>
    scrypt(
      password.normalize("NFKC"),
      salt,
      32,
      { N: 2 ** cost, r: 8, p: 1, maxmem: 2 ** (cost + 11) },
      (error, key) => (error ? failed(error) : done(key)),
    ),
  );
}

export async function passwordDigest(password: string): Promise<string> {
  const { randomBytes } = await import("node:crypto");
  const salt = randomBytes(16);
  const key = await stretch(password, salt, COST);
  return [
    "scrypt",
    COST,
    salt.toString("base64url"),
    Buffer.from(key).toString("base64url"),
  ].join("$");
}

export async function passwordMatches(
  password: string,
  digest: string,
): Promise<boolean> {
  const [kind, cost, salt, key] = digest.split("$");
  if (kind !== "scrypt" || !cost || !salt || !key) return false;
  const { timingSafeEqual } = await import("node:crypto");
  const expected = Buffer.from(key, "base64url");
  const offered = await stretch(
    password,
    Buffer.from(salt, "base64url"),
    Number(cost),
  );
  return (
    offered.length === expected.length && timingSafeEqual(offered, expected)
  );
}

// An address nobody has must take as long to refuse as a wrong password.
let nobody: Promise<string> | undefined;

// --------------------------------------------------------------- sessions

async function token() {
  const { randomBytes } = await import("node:crypto");
  return randomBytes(32).toString("base64url");
}

async function digest(value: string) {
  const { createHash } = await import("node:crypto");
  return createHash("sha256").update(value).digest("hex");
}

async function begin(db: HostConnection, account: Account) {
  const session = await tokens();
  await db.run(
    `insert into sessions (id, account_id, access_hash, access_until, refresh_hash, refresh_until)
     values (?, ?, ?, now(6) + interval ? second, ?, now(6) + interval ? second)`,
    [
      crypto.randomUUID(),
      account.id,
      session.accessHash,
      ACCESS_SECONDS,
      session.refreshHash,
      REFRESH_SECONDS,
    ],
  );
  return answer(session, account);
}

async function tokens() {
  const [access, refresh] = await Promise.all([token(), token()]);
  const [accessHash, refreshHash] = await Promise.all([
    digest(access),
    digest(refresh),
  ]);
  return { access, refresh, accessHash, refreshHash };
}

function answer(
  { access, refresh }: { access: string; refresh: string },
  account: Account,
) {
  const who = user(account);
  return {
    data: {
      session: { access_token: access, refresh_token: refresh, user: who },
      user: who,
    },
    error: null,
  };
}

const refused = (message: string) => ({
  data: { session: null, user: null },
  error: new Error(message),
});

const FIELDS = "a.id, a.email, a.password_hash, a.must_change_password";

async function find(
  by: "id" | "email",
  value: string,
): Promise<Account | undefined> {
  const { rows } = await localHost().use((db) =>
    db.run(`select ${FIELDS} from accounts a where a.${by} = ?`, [value]),
  );
  return rows[0] as Account | undefined;
}

const tidy = (email: string) => email.trim().toLowerCase();

const noUser = (message: string) => ({
  data: { user: null as User | null },
  error: new Error(message) as Error | null,
});
const foundUser = (account: Account) => ({
  data: { user: user(account) as User | null },
  error: null as Error | null,
});

type Changes = {
  password?: string;
  app_metadata?: { must_change_password?: boolean };
};

export const accounts = {
  async signInWithPassword(input: { email: string; password: string }) {
    const account = await find("email", tidy(input.email));
    nobody ??= token().then(passwordDigest);
    const right = await passwordMatches(
      input.password,
      account?.password_hash ?? (await nobody),
    );
    if (!account || !right) return refused("Invalid login credentials");
    return localHost().use(
      async (db) => {
        await db.run("delete from sessions where refresh_until < now(6)", []);
        return begin(db, account);
      },
      { transaction: true },
    );
  },

  async getUser(access: string) {
    const { rows } = await localHost().use(async (db) =>
      db.run(
        `select ${FIELDS} from sessions s join accounts a on a.id = s.account_id
         where s.access_hash = ? and s.access_until > now(6)`,
        [await digest(access)],
      ),
    );
    const account = rows[0] as Account | undefined;
    return account ? foundUser(account) : noUser("Session not found");
  },

  /** Each renewal token works once, so an old copy of a cookie is worthless. */
  async refreshSession({ refresh_token }: { refresh_token: string }) {
    const old = await digest(refresh_token);
    return localHost().use(
      async (db) => {
        const { rows } = await db.run(
          `select s.id as session_id, s.refresh_hash = ? as current, ${FIELDS}
           from sessions s join accounts a on a.id = s.account_id
           where s.refresh_until > now(6)
             and (s.refresh_hash = ?
                  or (s.previous_hash = ?
                      and s.renewed_at > now(6) - interval ? second))
           for update`,
          [old, old, old, SAME_MOMENT_SECONDS],
        );
        const row = rows[0] as
          (Account & { session_id: string; current: number }) | undefined;
        if (!row) return refused("Session not found");
        // Somebody else in the same moment was first: a session of its own.
        if (Number(row.current) !== 1) return begin(db, row);
        const next = await tokens();
        await db.run(
          `update sessions set access_hash = ?, access_until = now(6) + interval ? second,
             refresh_hash = ?, refresh_until = now(6) + interval ? second,
             previous_hash = ?, renewed_at = now(6) where id = ?`,
          [
            next.accessHash,
            ACCESS_SECONDS,
            next.refreshHash,
            REFRESH_SECONDS,
            old,
            row.session_id,
          ],
        );
        return answer(next, row);
      },
      { transaction: true },
    );
  },

  admin: {
    async signOut(access: string) {
      const hash = await digest(access);
      await localHost().use((db) =>
        db.run("delete from sessions where access_hash = ?", [hash]),
      );
      return { data: null, error: null };
    },

    async getUserById(id: string) {
      const account = await find("id", id);
      return account ? foundUser(account) : noUser("User not found");
    },

    async createUser(input: { email: string; password: string } & Changes) {
      const email = tidy(input.email);
      if (await find("email", email))
        return noUser("That email address already exists");
      const id = crypto.randomUUID();
      const password = await passwordDigest(input.password);
      await localHost().use((db) =>
        db.run(
          "insert into accounts (id, email, password_hash, must_change_password) values (?, ?, ?, ?)",
          [
            id,
            email,
            password,
            input.app_metadata?.must_change_password ? 1 : 0,
          ],
        ),
      );
      return this.getUserById(id);
    },

    async updateUserById(id: string, changes: Changes) {
      const password =
        changes.password === undefined
          ? null
          : await passwordDigest(changes.password);
      const mustChange = changes.app_metadata?.must_change_password;
      await localHost().use(
        async (db) => {
          await db.run(
            `update accounts set password_hash = coalesce(?, password_hash),
               must_change_password = coalesce(?, must_change_password)
             where id = ?`,
            [
              password,
              mustChange === undefined ? null : Number(mustChange),
              id,
            ],
          );
          // A new password signs the person out everywhere.
          if (password)
            await db.run("delete from sessions where account_id = ?", [id]);
        },
        { transaction: true },
      );
      return this.getUserById(id);
    },

    async deleteUser(id: string) {
      await localHost().use((db) =>
        db.run("delete from accounts where id = ?", [id]),
      );
      return { data: null, error: null };
    },

    async listUsers({ page, perPage }: { page: number; perPage: number }) {
      const { rows } = await localHost().use((db) =>
        db.run(
          `select ${FIELDS} from accounts a order by a.id limit ${Number(perPage)} offset ${(Number(page) - 1) * Number(perPage)}`,
          [],
        ),
      );
      return {
        data: { users: (rows as Account[]).map(user) },
        error: null,
      };
    },
  },
};
