#!/usr/bin/env node
/**
 * gen-analytics-map.mjs
 *
 * Build-time generator for the footer visitor widget's map assets.
 *
 * Reads a Natural Earth 110m admin-0 countries GeoJSON and produces two JSON
 * files under assets/analytics/:
 *
 *   - world-dots.json        : array of [x, y] dot positions forming a dotted
 *                              equirectangular land mass (Antarctica excluded).
 *   - country-centroids.json : array of { iso, name, admin, x, y } giving a
 *                              representative interior point per country, in the
 *                              same projected coordinate space as the dots.
 *
 * Projection: cropped equirectangular (Antarctica trimmed, Arctic trimmed) so
 * the continents fill the frame. Longitude -180..180, latitude -56..84.
 * viewBox is 900 x 350 (exact 18:7 to match 360:140, so there is no distortion).
 *
 * Usage:  node tools/gen-analytics-map.mjs [path/to/countries.geojson]
 */

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");

// ---- configuration -------------------------------------------------------
const GEOJSON_PATH =
  process.argv[2] || resolve(__dirname, "data", "ne_110m_admin_0_countries.geojson");

const OUT_DIR = resolve(ROOT, "assets", "analytics");

// Projection window (cropped equirectangular).
const LON_MIN = -180;
const LON_MAX = 180;
const LON_RANGE = LON_MAX - LON_MIN; // 360
const LAT_MIN = -56;
const LAT_MAX = 84;
const LAT_RANGE = LAT_MAX - LAT_MIN; // 140

// Output canvas. 900 x 350 keeps the exact 360:140 (18:7) aspect so the map is
// not stretched. Dots therefore land on a square grid.
const VIEW_W = 900;
const VIEW_H = 350;

// Dot grid spacing in degrees. Equal lon/lat step => square grid on screen.
const DOT_STEP = 2;

// Countries to skip entirely (no dots, no marker).
const SKIP_NAMES = new Set(["Antarctica"]);

// Natural Earth ships ISO_A2 = "-99" for a handful of countries. GoatCounter
// reports real ISO alpha-2 codes (from MaxMind), so patch these so the
// iso-based lookup on the site still resolves them.
const ISO_OVERRIDES = {
  Norway: "NO",
  France: "FR",
  Kosovo: "XK",
  "Northern Cyprus": "CY",
  Somaliland: "SO",
};

// ---- helpers -------------------------------------------------------------
const projectX = (lon) => ((lon - LON_MIN) / LON_RANGE) * VIEW_W;
const projectY = (lat) => ((LAT_MAX - lat) / LAT_RANGE) * VIEW_H;

function ringBBox(ring) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const [x, y] of ring) {
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
  }
  return { minX, minY, maxX, maxY };
}

function polygonArea(poly) {
  // Shoelace area of the outer ring minus holes, in projected space.
  let a = Math.abs(shoelace(poly[0]));
  for (let i = 1; i < poly.length; i++) a -= Math.abs(shoelace(poly[i]));
  return a;
}

function shoelace(ring) {
  let s = 0;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    s += ring[j][0] * ring[i][1] - ring[i][0] * ring[j][1];
  }
  return s / 2;
}

function pointInRing(x, y, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0], yi = ring[i][1];
    const xj = ring[j][0], yj = ring[j][1];
    const intersect =
      yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function pointInPolygon(x, y, poly) {
  if (!pointInRing(x, y, poly[0])) return false;
  for (let i = 1; i < poly.length; i++) {
    if (pointInRing(x, y, poly[i])) return false;
  }
  return true;
}

function distToSegmentSq(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay;
  const len2 = dx * dx + dy * dy;
  let t = len2 === 0 ? 0 : ((px - ax) * dx + (py - ay) * dy) / len2;
  t = Math.max(0, Math.min(1, t));
  const cx = ax + t * dx, cy = ay + t * dy;
  const ex = px - cx, ey = py - cy;
  return ex * ex + ey * ey;
}

// Approximate "pole of inaccessibility": the interior point farthest from any
// boundary. Grid search + refinement. Works in projected (x, y) space.
function poleOfInaccessibility(poly) {
  const outer = poly[0];
  const bb = ringBBox(outer);
  // All boundary segments (outer ring + holes).
  const segs = [];
  for (const ring of poly) {
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      segs.push([ring[j][0], ring[j][1], ring[i][0], ring[i][1]]);
    }
  }
  const minDistSq = (x, y) => {
    let best = Infinity;
    for (const [ax, ay, bx, by] of segs) {
      const d = distToSegmentSq(x, y, ax, ay, bx, by);
      if (d < best) best = d;
    }
    return best;
  };

  let box = { minX: bb.minX, minY: bb.minY, maxX: bb.maxX, maxY: bb.maxY };
  let best = { x: (box.minX + box.maxX) / 2, y: (box.minY + box.maxY) / 2, d: -1 };

  for (let iter = 0; iter < 6; iter++) {
    const w = box.maxX - box.minX;
    const h = box.maxY - box.minY;
    if (w <= 0.01 && h <= 0.01) break;
    const n = 22;
    const stepX = w / n, stepY = h / n;
    let iterBest = null;
    for (let ix = 0; ix <= n; ix++) {
      const x = box.minX + ix * stepX;
      for (let iy = 0; iy <= n; iy++) {
        const y = box.minY + iy * stepY;
        if (!pointInPolygon(x, y, poly)) continue;
        const d = minDistSq(x, y);
        if (!iterBest || d > iterBest.d) iterBest = { x, y, d };
      }
    }
    if (iterBest && iterBest.d > best.d) best = iterBest;
    // Zoom into the neighborhood of the best point.
    const zoom = Math.max(w, h) * 0.6;
    box = {
      minX: best.x - zoom,
      maxX: best.x + zoom,
      minY: best.y - zoom,
      maxY: best.y + zoom,
    };
  }
  return { x: best.x, y: best.y };
}

// Normalize a feature geometry into an array of polygons; each polygon is an
// array of rings; each ring is an array of [lon, lat].
function featurePolygons(geom) {
  if (geom.type === "Polygon") return [geom.coordinates];
  if (geom.type === "MultiPolygon") return geom.coordinates;
  return [];
}

// ---- main ----------------------------------------------------------------
function main() {
  const gj = JSON.parse(readFileSync(GEOJSON_PATH, "utf8"));
  const features = gj.features.filter((f) => {
    const name = f.properties.ADMIN || f.properties.NAME || "";
    return !SKIP_NAMES.has(name);
  });

  // Pre-project every polygon so both dots and markers share one coordinate
  // space, and precompute bounding boxes for a fast grid test.
  const countries = [];
  for (const f of features) {
    const polys = featurePolygons(f.geometry);
    if (!polys.length) continue;
    const projected = polys.map((poly) =>
      poly.map((ring) => ring.map(([lon, lat]) => [projectX(lon), projectY(lat)]))
    );
    // Bounding box over all projected points.
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const poly of projected)
      for (const ring of poly)
        for (const [x, y] of ring) {
          if (x < minX) minX = x;
          if (y < minY) minY = y;
          if (x > maxX) maxX = x;
          if (y > maxY) maxY = y;
        }
    const props = f.properties;
    let iso = props.ISO_A2;
    if (!iso || iso === "-99") {
      iso = ISO_OVERRIDES[props.ADMIN] || ISO_OVERRIDES[props.NAME] || null;
    }
    countries.push({
      iso,
      name: props.NAME || props.ADMIN || "",
      admin: props.ADMIN || props.NAME || "",
      projected,
      bbox: { minX, minY, maxX, maxY },
    });
  }

  // --- dot grid ---
  const dots = [];
  for (let lon = LON_MIN; lon <= LON_MAX; lon += DOT_STEP) {
    for (let lat = LAT_MIN; lat <= LAT_MAX; lat += DOT_STEP) {
      const x = projectX(lon);
      const y = projectY(lat);
      for (const c of countries) {
        const b = c.bbox;
        if (x < b.minX || x > b.maxX || y < b.minY || y > b.maxY) continue;
        // Test in projected space (equivalent to lon/lat for this projection).
        let hit = false;
        for (const poly of c.projected) {
          if (pointInPolygon(x, y, poly)) { hit = true; break; }
        }
        if (hit) { dots.push([Math.round(x * 10) / 10, Math.round(y * 10) / 10]); break; }
      }
    }
  }

  // --- country centroids (pole of inaccessibility of the largest polygon) ---
  const centroids = [];
  for (const c of countries) {
    let bestPoly = null, bestArea = -1;
    for (const poly of c.projected) {
      const a = polygonArea(poly);
      if (a > bestArea) { bestArea = a; bestPoly = poly; }
    }
    if (!bestPoly) continue;
    const { x, y } = poleOfInaccessibility(bestPoly);
    centroids.push({
      iso: c.iso,
      name: c.name,
      admin: c.admin,
      x: Math.round(x * 10) / 10,
      y: Math.round(y * 10) / 10,
    });
  }

  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(resolve(OUT_DIR, "world-dots.json"), JSON.stringify(dots));
  writeFileSync(
    resolve(OUT_DIR, "country-centroids.json"),
    JSON.stringify(centroids, null, 1)
  );

  // ---- report ----
  const noIso = centroids.filter((c) => !c.iso).map((c) => c.name);
  console.log(`countries:        ${centroids.length}`);
  console.log(`dots:             ${dots.length}`);
  console.log(`viewBox:          0 0 ${VIEW_W} ${VIEW_H}`);
  console.log(`centroids w/o iso:${noIso.length ? " " + noIso.join(", ") : " none"}`);
  const sample = centroids
    .filter((c) => ["US", "GB", "DE", "FR", "NO", "JP", "CN", "BR", "AU", "IN"].includes(c.iso))
    .map((c) => `${c.iso}=(${c.x},${c.y})`);
  console.log(`sample centroids: ${sample.join("  ")}`);
}

main();
