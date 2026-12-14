import assert from "node:assert/strict";
import { test } from "node:test";

import { business, mapsUrl, wazeUrl } from "../src/content/business.ts";
import { rhinoPoints, treatmentGroups } from "../src/content/treatments.ts";

test("WhatsApp number matches its display form", () => {
  const { display, digits, tel } = business.whatsapp.value;
  assert.equal(digits, `55${display.replace(/\D/g, "")}`);
  assert.equal(tel, `+${digits}`);
  assert.match(digits, /^55\d{11}$/);
});

test("both cities are listed with a street and a maps link", () => {
  const cities = business.units.value.map((unit) => unit.city);
  assert.deepEqual(cities, ["Torres", "Osório"]);
  for (const unit of business.units.value) {
    assert.ok(unit.street.length > 0);
    assert.ok(mapsUrl(unit).startsWith("https://www.google.com/maps/search/?api=1&query="));
    assert.ok(wazeUrl(unit).includes(encodeURIComponent(unit.city)));
  }
});

test("facts still unverified stay marked to confirm", () => {
  assert.equal(business.title.status, "toConfirm");
  assert.equal(business.hours.status, "toConfirm");
});

// A health service page must not make promises it cannot keep.
const forbidden = /\b(garantid[oa]s?|definitiv[oa]s?|indolor|sem dor|100%|melhor|mais segur[oa]|resultado imediato|R\$)/i;

test("treatment copy has no guarantees, superlatives or prices", () => {
  const texts = [
    ...treatmentGroups.flatMap((group) => [group.title, group.intro, ...group.items.flatMap((i) => [i.name, i.text])]),
    ...rhinoPoints.flatMap((point) => [point.name, point.text]),
  ];
  for (const text of texts) {
    assert.doesNotMatch(text, forbidden, text);
  }
});
