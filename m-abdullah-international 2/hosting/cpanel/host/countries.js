/**
 * Which country an internet address belongs to, from a free list (CC0) that
 * comes with the website. It decides the first language a visitor sees. Nothing
 * is sent to anybody, and no address is kept.
 */
"use strict";

const { readFileSync } = require("node:fs");
const { Reader } = require("maxmind");

let list;
try {
  list = new Reader(
    readFileSync(
      require.resolve("@ip-location-db/asn-country-mmdb/asn-country.mmdb"),
    ),
  );
} catch (error) {
  console.error("The country list could not be opened:", error.message);
}

const countryOf = (ip) => list?.get(ip)?.country_code ?? null;

module.exports = { countryOf };
