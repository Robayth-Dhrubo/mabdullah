/**
 * Running on the company's own hosting (cPanel) instead of Supabase.
 *
 * `hosting/cpanel/app.js` opens the database, then puts this on `globalThis`
 * before it starts the website. The database driver stays there, so it is never
 * part of the Vercel or Lovable builds. When it is absent nothing here is used.
 */

export type HostRow = Record<string, unknown>;

export interface HostConnection {
  /** One statement, with its values sent apart from the SQL. */
  run(
    sql: string,
    values: unknown[],
  ): Promise<{ rows: HostRow[]; affected: number }>;
}

export interface LocalHost {
  /** Lends a connection. With `transaction`, all of the work is saved or none. */
  use<T>(
    work: (connection: HostConnection) => Promise<T>,
    options?: { transaction?: boolean },
  ): Promise<T>;
  /** A private folder outside the public one. CVs live here. */
  files: string;
  /** Where the site opens, such as https://mabdint.com, with no slash after it. */
  address: string;
  /** Signs the short-lived links to CVs. */
  secret: string;
  /** The country of an internet address, as two letters. */
  country?(ip: string): string | null;
}

declare global {
  var __localHost: LocalHost | undefined;
}

export const isLocal = Boolean(globalThis.__localHost);

export function localHost(): LocalHost {
  if (!globalThis.__localHost)
    throw new Error("This deployment does not run on its own hosting");
  return globalThis.__localHost;
}
