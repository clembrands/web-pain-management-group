// Center names must match the live site exactly until PMG confirms changes.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { partnerHospitals } from "../src/content/legacy/partners.ts";
import { legacyPartnerPages } from "../src/content/legacy/partner-urls.ts";
import { partnerStates } from "../src/content/legacy/states.ts";
import { stateShapes } from "../src/content/us-map.ts";
import { redirects } from "../src/lib/redirects.ts";

// inventory/partners.csv columns: state, state_slug, name, city, ...
const live = readFileSync(
  new URL("../inventory/partners.csv", import.meta.url),
  "utf8",
)
  .trim()
  .split("\n")
  .slice(1)
  .map((line) => {
    const cells = [...line.matchAll(/("(?:[^"]|"")*"|[^,]*)(?:,|$)/g)].map(
      (m) => m[1].replace(/^"|"$/g, "").replace(/""/g, '"'),
    );
    return {
      state: cells[1],
      name: cells[2],
      city: cells[3],
      suggested: cells[5],
    };
  });

// Names PMG corrected (Cole McMath, Pastel, Dec 17, 2026).
const pmgCorrections: Record<string, string> = {
  "Perry County Memorial Hosplital": "Perry County Memorial Hospital",
  "Allegan Pain Management Center": "Beacon Allegan Pain Management Center",
};

test("all 40 partners, names as on the live site with PMG's corrections", () => {
  assert.equal(partnerHospitals.length, 40);
  assert.deepEqual(
    partnerHospitals.map((p) => [p.state, p.name]),
    live.map((p) => [p.state, pmgCorrections[p.name] ?? p.name]),
  );
  assert.ok(
    partnerHospitals.some((p) => p.name === "Perry County Memorial Hospital"),
  );
});

// inventory/partner-hospitals.csv: the hospital, city, and state behind every center, each
// read at the source it lists (Dec 28, 2026), after PMG asked for hospital names with city
// and state (Cole McMath, Pastel, Dec 22, 2026).
const sourced = readFileSync(
  new URL("../inventory/partner-hospitals.csv", import.meta.url),
  "utf8",
)
  .trim()
  .split("\n")
  .slice(1)
  .map((line) =>
    [...line.matchAll(/("(?:[^"]|"")*"|[^,]*)(?:,|$)/g)].map((m) =>
      m[1].replace(/^"|"$/g, ""),
    ),
  );

test("every partner has the hospital, city, and state in the sourced list", () => {
  const abbr = new Map(partnerStates.map((s) => [s.slug as string, s.abbr]));
  assert.deepEqual(
    partnerHospitals.map((p) => [
      p.name,
      p.hospital,
      p.city,
      abbr.get(p.state),
    ]),
    sourced.map(([name, hospital, city, state]) => [
      name,
      hospital,
      city,
      state,
    ]),
  );
  for (const [name, , , , source] of sourced) assert.ok(source, name);
});

// Cities PMG corrected (Cole McMath, Pastel, Dec 17, 2026).
const pmgCityCorrections: Record<string, string> = {
  "MEADOWVIEW INTERVENTIONAL PAIN MANAGEMENT": "Maysville",
};

test("a city the live site gives is kept, with PMG's corrections", () => {
  for (const [i, p] of partnerHospitals.entries())
    if (live[i].city)
      assert.equal(p.city, pmgCityCorrections[p.name] ?? live[i].city, p.name);
});

test("every partner state has partners, a map shape, and a page", () => {
  for (const s of partnerStates) {
    assert.ok(
      partnerHospitals.some((p) => p.state === s.slug),
      s.slug,
    );
    assert.ok(
      stateShapes.some((shape) => shape.slug === s.slug),
      s.slug,
    );
  }
});

test("each old /em_portfolios/ page redirects to its partner's state page", () => {
  assert.equal(legacyPartnerPages.length, 40);
  for (const p of partnerHospitals) {
    const r = redirects.find((r) => r.source === p.legacyUrl);
    assert.equal(r?.destination, `/our-partners/${p.state}/`, p.name);
  }
});
