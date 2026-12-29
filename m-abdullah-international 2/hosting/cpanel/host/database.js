/**
 * The connection to the company's MariaDB (MySQL) database, shared by `app.js`
 * and `setup.js`.
 */
"use strict";

const mysql = require("mysql2/promise");

function openDatabase({ host = "localhost", name, user, password, socket }) {
  const pool = mysql.createPool({
    ...(socket ? { socketPath: socket } : { host }),
    database: name,
    user,
    password,
    charset: "utf8mb4",
    // Shared hosting allows only a few connections for each account.
    connectionLimit: 8,
    maxIdle: 2,
    idleTimeout: 60_000,
    enableKeepAlive: true,
    dateStrings: true,
    maxPreparedStatements: 200,
    // One statement at a time, always. Never switch this on here.
    multipleStatements: false,
  });
  // Sent before the first question on every new connection. Times are UTC, and a
  // value that does not fit is refused instead of being cut short.
  pool.pool.on("connection", (connection) =>
    connection.query(
      "set time_zone = '+00:00', sql_mode = 'STRICT_ALL_TABLES,NO_ENGINE_SUBSTITUTION,ERROR_FOR_DIVISION_BY_ZERO'",
      (error) => error && console.error("Database settings:", error.message),
    ),
  );

  const wrap = (connection) => ({
    async run(sql, values = []) {
      const [answer] = await connection.execute(sql, values);
      return Array.isArray(answer)
        ? { rows: answer, affected: answer.length }
        : { rows: [], affected: answer.affectedRows };
    },
  });

  return {
    /** Lends a connection. With `transaction`, all of the work is saved or none. */
    async use(work, { transaction = false } = {}) {
      const connection = await pool.getConnection();
      try {
        if (!transaction) return await work(wrap(connection));
        await connection.beginTransaction();
        const result = await work(wrap(connection));
        await connection.commit();
        return result;
      } catch (error) {
        if (transaction)
          // A connection that cannot be undone is thrown away, never reused.
          await connection.rollback().catch(() => connection.destroy());
        throw error;
      } finally {
        connection.release();
      }
    },
    close: () => pool.end(),
  };
}

module.exports = { openDatabase };
