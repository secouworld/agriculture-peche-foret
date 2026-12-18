"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { normalizeRecord, sortRecords, toCsv } = require("../src/field-log.js");

test("validates and trims a manual parcel record", () => {
  assert.deepEqual(
    normalizeRecord({
      date: "2026-12-18",
      parcel: "  Bloc A ",
      activity: "Observation",
      note: "  Feuilles observées ",
    }),
    {
      date: "2026-12-18",
      parcel: "Bloc A",
      activity: "Observation",
      note: "Feuilles observées",
    },
  );
});

test("rejects impossible dates and missing field notes", () => {
  assert.throws(
    () => normalizeRecord({ date: "2026-02-30", parcel: "A", activity: "Observation", note: "Test" }),
    /date valide/,
  );
  assert.throws(
    () => normalizeRecord({ date: "2026-12-18", parcel: "A", activity: "Observation", note: "" }),
    /obligatoires/,
  );
});

test("sorts recent records first without mutating source data", () => {
  const records = [{ date: "2026-12-17" }, { date: "2026-12-18" }];
  assert.deepEqual(sortRecords(records).map((record) => record.date), ["2026-12-18", "2026-12-17"]);
  assert.equal(records[0].date, "2026-12-17");
});

test("exports UTF-8 CSV and neutralizes spreadsheet formulas", () => {
  const csv = toCsv([
    { date: "2026-12-18", parcel: "=1+1", activity: "Autre", note: "Observation, simple" },
  ]);
  assert.ok(csv.startsWith("\uFEFF"));
  assert.match(csv, /"'=1\+1"/);
  assert.match(csv, /"Observation, simple"/);
});
