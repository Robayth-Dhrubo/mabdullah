/**
 * Speaks to the database on the company's own hosting in the same words the
 * website already uses for Supabase, so `repository-supabase.ts` and everything
 * above it work unchanged. It knows only what the website asks for: reading,
 * adding, changing and deleting rows, plus files and staff accounts.
 *
 * Table and column names come from `tables.ts`, never from a visitor. Values
 * always travel apart from the SQL.
 */

import type { SupabaseClient } from "@supabase/supabase-js";

import { accounts } from "./accounts";
import { storage } from "./files";
import { localHost, type HostConnection, type HostRow } from "./host";
import { decode, encode, LINKS, TABLES, type Kind } from "./tables";

type Row = Record<string, unknown>;

/** `code` follows PostgreSQL, which the website already checks for. */
export class DatabaseError extends Error {
  constructor(
    message: string,
    /** Empty when it is unknown whether the change was saved. */
    readonly code: string,
  ) {
    super(message);
    this.name = "DatabaseError";
  }
}

const REFUSED: Record<number, [string, string]> = {
  1062: ["23505", "Something with the same name or address already exists."],
  1451: ["23503", "This is still used somewhere else, so it cannot go yet."],
  1452: ["23503", "That selection is no longer available."],
  1048: ["23502", "Something required is missing."],
  1364: ["23502", "Something required is missing."],
  1406: ["22001", "That text is too long."],
  3819: ["23514", "That combination is not allowed."],
  4025: ["23514", "That combination is not allowed."],
};

function refusal(error: unknown): DatabaseError {
  if (error instanceof DatabaseError) return error;
  const { errno, sqlState } = (error ?? {}) as {
    errno?: number;
    sqlState?: string;
  };
  const known = errno === undefined ? undefined : REFUSED[errno];
  if (known) return new DatabaseError(known[1], known[0]);
  console.error("Database error:", error);
  return new DatabaseError(
    "The database could not do that. Please try again.",
    sqlState ?? "",
  );
}

const name = (column: string) => "`" + column + "`";

function kindOf(table: string, column: string): Kind {
  const kind = TABLES[table]?.columns[column];
  if (!kind)
    throw new DatabaseError(`Unknown column ${table}.${column}`, "42703");
  return kind;
}

/** Times leave the database written out in full, so no driver reshapes them. */
function reading(source: string, kind: Kind, label: string) {
  if (kind === "time")
    return `date_format(${source}, '%Y-%m-%dT%H:%i:%s.%f+00:00') as ${name(label)}`;
  if (kind === "date")
    return `date_format(${source}, '%Y-%m-%d') as ${name(label)}`;
  return `${source} as ${name(label)}`;
}

/** Splits "a, b(c, d)" at the commas outside the brackets. */
function pieces(list: string): string[] {
  const out: string[] = [];
  let depth = 0;
  let current = "";
  for (const letter of list) {
    if (letter === "(") depth++;
    if (letter === ")") depth--;
    if (letter === "," && !depth) {
      out.push(current.trim());
      current = "";
    } else current += letter;
  }
  if (current.trim()) out.push(current.trim());
  return out;
}

type Shape = {
  sql: string;
  joins: string;
  read: (row: HostRow) => Row;
};

/** Turns "*, countries(name, slug)" into SQL, and its answer into one object. */
function shapeOf(table: string, wanted: string, address: string): Shape {
  const parts: string[] = [];
  const joins: string[] = [];
  const own: string[] = [];
  const linked: { table: string; columns: string[] }[] = [];
  for (const piece of pieces(wanted)) {
    const link = piece.match(/^(\w+)\((.*)\)$/s);
    if (!link) {
      const columns =
        piece === "*" ? Object.keys(TABLES[table]!.columns) : [piece];
      for (const column of columns) {
        parts.push(reading(`t.${name(column)}`, kindOf(table, column), column));
        own.push(column);
      }
      continue;
    }
    const other = link[1]!;
    const through = LINKS[other];
    if (!through) throw new DatabaseError(`No link to ${other}`, "42703");
    kindOf(table, through);
    const columns = pieces(link[2]!);
    joins.push(
      ` left join ${name(other)} on ${name(other)}.\`id\` = t.${name(through)}`,
    );
    parts.push(`${name(other)}.\`id\` as ${name(`${other}.`)}`);
    for (const column of columns)
      parts.push(
        reading(
          `${name(other)}.${name(column)}`,
          kindOf(other, column),
          `${other}.${column}`,
        ),
      );
    linked.push({ table: other, columns });
  }
  return {
    sql: parts.join(", "),
    joins: joins.join(""),
    read: (row) => {
      const out: Row = {};
      for (const column of own)
        out[column] = decode(kindOf(table, column), row[column], address);
      for (const link of linked)
        out[link.table] =
          row[`${link.table}.`] == null
            ? null
            : Object.fromEntries(
                link.columns.map((column) => [
                  column,
                  decode(
                    kindOf(link.table, column),
                    row[`${link.table}.${column}`],
                    address,
                  ),
                ]),
              );
      return out;
    },
  };
}

type Condition = { sql: string; values: unknown[] };
type Result = {
  data: unknown;
  error: DatabaseError | null;
  count: number | null;
};

const COMPARE = { eq: "=", neq: "<>", gt: ">", gte: ">=", lt: "<", lte: "<=" };
type Compare = keyof typeof COMPARE;

class Query implements PromiseLike<Result> {
  private action: "read" | "add" | "change" | "remove" | "keep" = "read";
  private rows: Row[] = [];
  private conditions: Condition[] = [];
  private sorting: string[] = [];
  private window = "";
  private wanted: string | null = null;
  private counting = false;
  private headOnly = false;
  private one: "no" | "maybe" | "exactly" = "no";
  private conflict: string[] = [];
  private skipExisting = false;
  private problem: DatabaseError | null = null;
  private readonly address = localHost().address;

  constructor(private readonly table: string) {
    if (!TABLES[table])
      this.problem = new DatabaseError(`Unknown table ${table}`, "42P01");
  }

  private get about() {
    return TABLES[this.table]!;
  }

  /** A mistake while asking is an answer like any other, never a crash. */
  private safely(work: () => void) {
    try {
      if (!this.problem) work();
    } catch (error) {
      this.problem = refusal(error);
    }
    return this;
  }

  select(columns = "*", options: { count?: string; head?: boolean } = {}) {
    this.wanted = columns;
    this.counting = options.count === "exact";
    this.headOnly = options.head === true;
    return this;
  }

  insert(rows: Row | Row[]) {
    this.action = "add";
    this.rows = [rows].flat();
    return this;
  }

  upsert(
    rows: Row | Row[],
    options: { onConflict?: string; ignoreDuplicates?: boolean } = {},
  ) {
    this.action = "keep";
    this.rows = [rows].flat();
    this.conflict = options.onConflict?.split(",") ?? TABLES[this.table]!.key;
    this.skipExisting = options.ignoreDuplicates === true;
    return this;
  }

  update(row: Row) {
    this.action = "change";
    this.rows = [row];
    return this;
  }

  delete() {
    this.action = "remove";
    return this;
  }

  /** A column, or one text inside a saved object such as "value->>revision". */
  private side(column: string): { sql: string; kind: Kind } {
    const inside = column.match(/^(\w+)->>(\w+)$/);
    if (!inside)
      return { sql: `t.${name(column)}`, kind: kindOf(this.table, column) };
    kindOf(this.table, inside[1]!);
    return {
      sql: `json_unquote(json_extract(t.${name(inside[1]!)}, '$.${inside[2]}'))`,
      kind: "text",
    };
  }

  private compare(column: string, how: Compare, value: unknown): Condition {
    const { sql, kind } = this.side(column);
    return {
      sql: `${sql} ${COMPARE[how]} ?`,
      values: [encode(kind, value, this.address)],
    };
  }

  private where(column: string, how: Compare, value: unknown) {
    return this.safely(() => {
      this.conditions.push(this.compare(column, how, value));
    });
  }

  eq(column: string, value: unknown) {
    return this.where(column, "eq", value);
  }
  neq(column: string, value: unknown) {
    return this.where(column, "neq", value);
  }
  gt(column: string, value: unknown) {
    return this.where(column, "gt", value);
  }
  gte(column: string, value: unknown) {
    return this.where(column, "gte", value);
  }
  lt(column: string, value: unknown) {
    return this.where(column, "lt", value);
  }
  lte(column: string, value: unknown) {
    return this.where(column, "lte", value);
  }

  in(column: string, values: unknown[]) {
    return this.safely(() => {
      const { sql, kind } = this.side(column);
      this.conditions.push(
        values.length
          ? {
              sql: `${sql} in (${values.map(() => "?").join(", ")})`,
              values: values.map((v) => encode(kind, v, this.address)),
            }
          : { sql: "false", values: [] },
      );
    });
  }

  is(column: string, value: null) {
    return this.safely(() => {
      if (value !== null) throw new DatabaseError("Only null", "42601");
      this.conditions.push({
        sql: `${this.side(column).sql} is null`,
        values: [],
      });
    });
  }

  not(column: string, how: "is", value: null) {
    return this.safely(() => {
      if (how !== "is" || value !== null)
        throw new DatabaseError("Only not null", "42601");
      this.conditions.push({
        sql: `${this.side(column).sql} is not null`,
        values: [],
      });
    });
  }

  /** "expires_at.is.null,expires_at.gt.2026-01-01T00:00:00Z" */
  or(list: string) {
    return this.safely(() => {
      const any = list.split(",").map((entry): Condition => {
        const [, column, how, value] = entry.match(/^(\w+)\.(\w+)\.(.*)$/s)!;
        if (how === "is" && value === "null")
          return { sql: `${this.side(column!).sql} is null`, values: [] };
        if (!how || !Object.hasOwn(COMPARE, how))
          throw new DatabaseError(`Unknown comparison ${how}`, "42601");
        return this.compare(column!, how as Compare, value);
      });
      this.conditions.push({
        sql: `(${any.map((c) => c.sql).join(" or ")})`,
        values: any.flatMap((c) => c.values),
      });
    });
  }

  /** Empty values come last going up and first going down, as in PostgreSQL. */
  order(column: string, options: { ascending?: boolean } = {}) {
    return this.safely(() => {
      const { sql } = this.side(column);
      const way = options.ascending === false ? " desc" : "";
      this.sorting.push(`${sql} is null${way}, ${sql}${way}`);
    });
  }

  limit(rows: number) {
    return this.range(0, rows - 1);
  }

  range(from: number, to: number) {
    return this.safely(() => {
      if (!Number.isSafeInteger(from) || !Number.isSafeInteger(to) || from < 0)
        throw new DatabaseError("Not a range", "42601");
      this.window = ` limit ${Math.max(0, to - from + 1)} offset ${from}`;
    });
  }

  maybeSingle() {
    this.one = "maybe";
    return this;
  }

  single() {
    this.one = "exactly";
    return this;
  }

  private get filter(): Condition {
    if (!this.conditions.length) return { sql: "", values: [] };
    return {
      sql: ` where ${this.conditions.map((c) => c.sql).join(" and ")}`,
      values: this.conditions.flatMap((c) => c.values),
    };
  }

  private async read(db: HostConnection, by = this.filter, sorted = true) {
    const shape = shapeOf(this.table, this.wanted ?? "*", this.address);
    const { rows } = await db.run(
      `select ${shape.sql} from ${name(this.table)} t${shape.joins}${by.sql}` +
        (sorted && this.sorting.length
          ? ` order by ${this.sorting.join(", ")}`
          : "") +
        (sorted ? this.window : ""),
      by.values,
    );
    return rows.map(shape.read);
  }

  /** The same rows again, found by what makes each of them unique. */
  private these(rows: Row[]): Condition {
    const key = this.about.key;
    return {
      sql: ` where ${
        rows
          .map(() => `(${key.map((k) => `t.${name(k)} = ?`).join(" and ")})`)
          .join(" or ") || "false"
      }`,
      values: rows.flatMap((row) =>
        key.map((k) => encode(kindOf(this.table, k), row[k], this.address)),
      ),
    };
  }

  private async add(db: HostConnection) {
    // Rows saved together must name the same columns.
    const rows = this.rows.map((row) =>
      this.about.columns["id"] === "text" && !row["id"]
        ? { id: crypto.randomUUID(), ...row }
        : row,
    );
    if (!rows.length) return [];
    const columns = Object.keys(rows[0]!).filter(
      (column) => rows[0]![column] !== undefined,
    );
    // The original text is too long for a unique index, so its digest is kept.
    const digest = this.table === "translations";
    const places = `(${columns.map(() => "?").join(", ")}${digest ? ", sha2(?, 256)" : ""})`;
    const sql = `insert into ${name(this.table)} (${columns.map(name).join(", ")}${digest ? ", `source_hash`" : ""}) values `;
    let tail = "";
    if (this.action === "keep") {
      const changing = this.skipExisting
        ? []
        : columns.filter((column) => !this.conflict.includes(column));
      const same = name(this.conflict[0]!);
      tail = ` on duplicate key update ${
        changing.map((c) => `${name(c)} = values(${name(c)})`).join(", ") ||
        `${same} = ${name(this.table)}.${same}`
      }`;
    }
    const kinds = columns.map((column) => kindOf(this.table, column));
    // A few hundred at a time keeps each statement well under the server's limit.
    for (let at = 0; at < rows.length; at += 200) {
      const some = rows.slice(at, at + 200);
      await db.run(
        sql + some.map(() => places).join(", ") + tail,
        some.flatMap((row) => [
          ...columns.map((c, i) => encode(kinds[i]!, row[c], this.address)),
          ...(digest ? [String(row["source"])] : []),
        ]),
      );
    }
    return rows;
  }

  private async change(db: HostConnection) {
    const { rows } = await db.run(
      `select ${this.about.key.map((k) => reading(`t.${name(k)}`, kindOf(this.table, k), k)).join(", ")} from ${name(this.table)} t${this.filter.sql} for update`,
      this.filter.values,
    );
    if (!rows.length) return [];
    const row = this.rows[0]!;
    const columns = Object.keys(row).filter((c) => row[c] !== undefined);
    const by = this.these(rows);
    const sets = columns.map((c) => `t.${name(c)} = ?`);
    if (this.about.touch && !columns.includes("updated_at"))
      sets.push("t.`updated_at` = now(6)");
    await db.run(
      `update ${name(this.table)} t set ${sets.join(", ")}${by.sql}`,
      [
        ...columns.map((c) =>
          encode(kindOf(this.table, c), row[c], this.address),
        ),
        ...by.values,
      ],
    );
    return rows;
  }

  private async answer(db: HostConnection): Promise<Result> {
    if (this.action === "read") {
      let count: number | null = null;
      if (this.counting) {
        const { rows } = await db.run(
          `select count(*) as n from ${name(this.table)} t${this.filter.sql}`,
          this.filter.values,
        );
        count = Number(rows[0]?.["n"] ?? 0);
      }
      return {
        data: this.headOnly ? null : await this.read(db),
        error: null,
        count,
      };
    }
    if (this.action === "remove") {
      // Nothing on the website ever empties a whole table.
      if (!this.conditions.length)
        throw new DatabaseError("Refusing to delete every row", "21000");
      const { affected } = await db.run(
        // MariaDB 10.5 takes no short name in a plain delete.
        `delete t from ${name(this.table)} t${this.filter.sql}`,
        this.filter.values,
      );
      return { data: null, error: null, count: affected };
    }
    if (this.action === "change" && !this.conditions.length)
      throw new DatabaseError("Refusing to change every row", "21000");
    const rows =
      this.action === "change" ? await this.change(db) : await this.add(db);
    if (this.wanted === null) return { data: null, error: null, count: null };
    return {
      data: rows.length ? await this.read(db, this.these(rows), false) : [],
      error: null,
      count: rows.length,
    };
  }

  private async ask(): Promise<Result> {
    try {
      if (this.problem) throw this.problem;
      const attempt = () =>
        localHost().use((db) => this.answer(db), {
          transaction: this.action !== "read",
        });
      let result: Result | undefined;
      // Two people saving at the same moment can block each other. MariaDB undoes
      // one of them completely, so trying that one again is safe.
      for (let tries = 1; !result; tries++)
        try {
          result = await attempt();
        } catch (error) {
          const { errno } = error as { errno?: number };
          if (errno !== 1213 || tries === 5) throw error;
        }
      if (this.one === "no" || this.headOnly) return result;
      const rows = result.data as Row[];
      if (rows.length > 1 || (this.one === "exactly" && !rows.length))
        throw new DatabaseError("Expected one row", "PGRST116");
      return { ...result, data: rows[0] ?? null };
    } catch (error) {
      return { data: null, error: refusal(error), count: null };
    }
  }

  then<A = Result, B = never>(
    done?: ((value: Result) => A | PromiseLike<A>) | null,
    failed?: ((reason: unknown) => B | PromiseLike<B>) | null,
  ): PromiseLike<A | B> {
    return this.ask().then(done, failed);
  }
}

let client: SupabaseClient | undefined;

export function localClient(): SupabaseClient {
  client ??= {
    from: (table: string) => new Query(table),
    storage: { from: storage },
    auth: accounts,
  } as unknown as SupabaseClient;
  return client;
}
