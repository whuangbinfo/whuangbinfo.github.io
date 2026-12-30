#!/usr/bin/env node
/**
 * fetch-visitors.mjs
 *
 * Pulls visitor-location counts from the GoatCounter stats API and writes the
 * aggregated data consumed by the small footer visitor widget
 * (_includes/visitor-widget.html, shown only at the bottom of the page):
 *
 *   assets/analytics/visitors.json  ->  { generated_at, locations: [{ id, name, count }] }
 *
 * `id` is the ISO-3166-1 alpha-2 country code, which matches the `iso` field of
 * country-centroids.json (the map places each marker from that centroid).
 *
 * GoatCounter API (see tools/_api_schema.json, "GET /api/v0/stats/{page}"):
 *   GET /api/v0/stats/locations?start=...&limit=...&offset=...
 *     -> { more: bool, stats: [{ count, id, name }] }
 *   `id` is the country code, `name` the display name, `count` the number of
 *   visitors from that country. Paginate with offset/limit until `more` is
 *   false. This endpoint is plain JSON and is not rate-limited the way
 *   /api/v0/export is, so a daily refresh is trivial.
 *
 * Auth is HTTP Basic: the username may be any string (empty is fine); the
 * password is a read-only API token created at
 * https://<site>.goatcounter.com/api.
 *
 * Environment variables:
 *   GOATCOUNTER_SITE           required - your site code (https://<SITE>.goatcounter.com)
 *   GOATCOUNTER_TOKEN          required - API token (used as the Basic password)
 *   GOATCOUNTER_USER           optional - Basic-auth username (default "")
 *   GOATCOUNTER_API            optional - API base URL (default https://<SITE>.goatcounter.com)
 *   GOATCOUNTER_LOOKBACK_DAYS  optional - only count visitors from the last N days
 *                               (default: all time)
 *
 * If GOATCOUNTER_SITE or GOATCOUNTER_TOKEN are unset the script exits 0 without
 * writing anything, so the scheduled Action is a harmless no-op until you
 * configure the repository secrets.
 *
 * Requires Node.js 18+ (uses the global fetch).
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "assets", "analytics", "visitors.json");

function fail(msg) {
  console.error("fetch-visitors:", msg);
  process.exit(1);
}

// Country codes the map can actually draw a centroid for. Anything else is
// skipped so visitors.json only contains renderable, known countries.
function loadKnownIsos() {
  try {
    const list = JSON.parse(
      readFileSync(join(ROOT, "assets", "analytics", "country-centroids.json"), "utf8")
    );
    return new Set(
      list.map((c) => String(c.iso).trim().toUpperCase()).filter(Boolean)
    );
  } catch (e) {
    return new Set(); // no centroid file -> keep every code returned
  }
}

// Resolve the `start` query value. Defaults to all time; GOATCOUNTER_LOOKBACK_DAYS
// restricts the window to the last N days. Times are rounded to the hour.
function buildStart() {
  const days = parseInt(process.env.GOATCOUNTER_LOOKBACK_DAYS || "0", 10);
  if (Number.isFinite(days) && days > 0) {
    const now = new Date();
    now.setMinutes(0, 0, 0); // top of the hour
    return new Date(now.getTime() - days * 86400000).toISOString();
  }
  return "1970-01-01T00:00:00Z"; // earlier than any real hit -> all time
}

async function main() {
  // Accept the bare site code as well as a pasted dashboard URL/host
  // ("https://acme.goatcounter.com/" -> "acme").
  const site = (process.env.GOATCOUNTER_SITE || "")
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/[/?#].*$/, "")
    .replace(/\.goatcounter\.com$/i, "")
    .toLowerCase();
  const token = (process.env.GOATCOUNTER_TOKEN || "").trim();

  // No-op when unconfigured, so the scheduled workflow never fails before the
  // repository secrets are set.
  if (!site || !token) {
    console.log(
      "fetch-visitors: GOATCOUNTER_SITE/GOATCOUNTER_TOKEN not set; nothing to do."
    );
    return;
  }

  const user = (process.env.GOATCOUNTER_USER || "").trim();
  const base = (process.env.GOATCOUNTER_API || `https://${site}.goatcounter.com`).trim();
  const auth = Buffer.from(`${user}:${token}`).toString("base64");
  const start = buildStart();
  const knownIsos = loadKnownIsos();

  const api = async (path) => {
    const res = await fetch(base + path, { headers: { authorization: `Basic ${auth}` } });
    if (!res.ok) {
      const body = await res.text().catch(() => "");
      const text = body.replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
      throw new Error(
        `API ${path} returned ${res.status} (site code is ${site.length} chars, token is ${token.length} chars) ${text.slice(0, 300)}`
      );
    }
    return res;
  };

  console.log(`fetch-visitors: fetching location stats since ${start}`);

  // Page through /stats/locations until the API reports no more rows.
  const LIMIT = 100; // API maximum
  let offset = 0;
  const stats = [];
  for (let guard = 0; guard < 500; guard++) {
    const url =
      "/api/v0/stats/locations" +
      `?start=${encodeURIComponent(start)}&limit=${LIMIT}&offset=${offset}`;
    const data = await (await api(url)).json();
    const rows = data && Array.isArray(data.stats) ? data.stats : [];
    stats.push(...rows);
    if (!data || data.more !== true || rows.length === 0) break;
    offset += rows.length;
  }
  console.log(`fetch-visitors: received ${stats.length} location row(s)`);

  // Aggregate by country code, keeping a human-readable name and total count.
  const counts = new Map();
  let dropped = 0;
  for (const row of stats) {
    if (!row || !row.id) continue;
    const count = Number(row.count);
    if (!Number.isFinite(count) || count <= 0) continue;

    const code = String(row.id).trim().toUpperCase();
    if (knownIsos.size > 0 && !knownIsos.has(code)) {
      dropped++; // not a country the map can place
      continue;
    }

    const display =
      row.name && String(row.name).trim() ? String(row.name).trim() : code;
    const entry = counts.get(code) || { count: 0, name: display };
    entry.count += count;
    if (entry.name === code && display !== code) entry.name = display;
    counts.set(code, entry);
  }

  const locations = [...counts.entries()]
    .map(([id, v]) => ({ id, name: v.name, count: v.count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

  // Leave the file untouched when the counts have not changed, so the daily
  // workflow only commits (and redeploys) when there is something new.
  // generated_at therefore means "last time the data changed".
  try {
    const prev = JSON.parse(readFileSync(OUT, "utf8"));
    if (JSON.stringify(prev.locations) === JSON.stringify(locations)) {
      console.log("fetch-visitors: counts unchanged; leaving visitors.json as is.");
      return;
    }
  } catch (e) {
    // missing or unreadable file -> write a fresh one
  }

  const out = { generated_at: new Date().toISOString(), locations };
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, JSON.stringify(out, null, 2) + "\n");

  console.log(`fetch-visitors: wrote ${locations.length} location(s) -> ${OUT}`);
  if (dropped > 0) {
    console.log(
      `fetch-visitors: skipped ${dropped} row(s) whose country code is not in country-centroids.json`
    );
  }
}

main().catch((e) => fail(e && e.message ? e.message : String(e)));
