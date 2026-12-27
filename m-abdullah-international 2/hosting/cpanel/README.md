# Putting the website on cPanel

The website, its database, the staff accounts and the CVs all live on the
company's own hosting. The old WordPress website is not touched: the new one
gets an address, a folder and a database of its own.

It needs Node.js 20.19 or newer (22 is better) and MariaDB 10.5 or
newer.

## Make the package

`bash hosting/cpanel/build.sh` makes `hosting/cpanel/package/mabdullah-website.zip`.

## First time

1. **Domains:** create `new.mabdint.com` as a subdomain with a folder of its own.
   Do not choose `public_html`, which is the old website.
2. **MySQL Databases:** create a new database and a new user, and add the user to
   the database with all privileges. Leave the two that are there alone.
3. **File Manager:** upload the zip to the home folder, next to `public_html` and
   not inside it, and extract it. It makes the folder `mabdullah-website`.
4. **Setup Node.js App, Create Application:**
   - Node.js version: the newest there is
   - Application mode: Production
   - Application root: `mabdullah-website`
   - Application URL: `new.mabdint.com`
   - Application startup file: `app.js`
5. **Terminal:** copy the command shown at the top of that page, run it, then run
   `node setup.js`. It asks for the address, the database and the first
   administrator, and shows a temporary password once.
6. **Setup Node.js App:** press Restart, then open the new address.
7. **SSL/TLS Status:** make sure the new address has a certificate.

Applications start closed. Open them in the staff portal under Settings when the
company is ready.

## Later

- **An update:** stop the app, replace `server`, `public`, `host` and `app.js`
  with the ones in a new package, run `node setup.js` again if `tables.sql`
  changed, and start it. Keep `settings.json`.
- **Moving to the real address:** point the app at `mabdint.com`, then run
  `node setup.js address https://mabdint.com` and restart.
- **Somebody is locked out:** `node setup.js password someone@example.com`.
- **Backups:** both the database and the folder `mabdullah-files`, which holds
  the CVs and pictures.

`settings.json` holds the database password. Never share it, and never put it on
GitHub.

## How it fits together

`app.js` opens the database and hands it to the website, which then uses
`src/server/local` instead of Supabase. Without `app.js` nothing changes: the
site runs on Vercel and Supabase as before.
`TEST_DATABASE_SOCKET=/path/to/mysql.sock bun run test own-hosting` checks it
against a real database.
