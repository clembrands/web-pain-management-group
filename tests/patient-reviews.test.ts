// Patient reviews are real, whole and anonymous.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { partnerHospitals } from "../src/content/legacy/partners.ts";
import { patientReviews } from "../src/content/patient-reviews.ts";

// inventory/patient-reviews.csv: each review as read on the center's Google profile.
const sourced = readFileSync(
  new URL("../inventory/patient-reviews.csv", import.meta.url),
  "utf8",
)
  .trim()
  .split("\n")
  .slice(1)
  .map((line) =>
    [...line.matchAll(/("(?:[^"]|"")*"|[^,]*)(?:,|$)/g)].map((m) =>
      m[1].replace(/^"|"$/g, "").replace(/""/g, '"'),
    ),
  );

test("every review is word for word the one in the sourced list", () => {
  assert.deepEqual(
    patientReviews.map((r) => [r.partner, r.quote]),
    sourced.map(([partner, , , , , review]) => [partner, review]),
  );
});

test("reviews come only from centers whose Google profile PMG approved", () => {
  for (const r of patientReviews)
    assert.ok(
      partnerHospitals.find((p) => p.name === r.partner)?.googleProfile,
      r.partner,
    );
});

test("no review names a provider", () => {
  for (const r of patientReviews)
    assert.doesNotMatch(r.quote, /\bDr\.?\s|\b(?:Mr|Mrs|Ms)\b/, r.partner);
});
