(function (root, factory) {
  const fieldLog = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = fieldLog;
  } else {
    root.FieldLog = fieldLog;
  }
})(typeof globalThis === "undefined" ? this : globalThis, function () {
  "use strict";

  const ACTIVITIES = new Set(["Observation", "Semis", "Irrigation", "Récolte", "Entretien", "Autre"]);

  function normalizeRecord(record) {
    const normalized = {
      date: String(record.date || "").trim(),
      parcel: String(record.parcel || "").trim(),
      activity: String(record.activity || "").trim(),
      note: String(record.note || "").trim(),
    };
    const date = new Date(`${normalized.date}T00:00:00Z`);
    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(normalized.date) ||
      Number.isNaN(date.getTime()) ||
      date.toISOString().slice(0, 10) !== normalized.date
    ) {
      throw new Error("Indiquez une date valide.");
    }
    if (!normalized.parcel || !normalized.note) {
      throw new Error("Le repère de parcelle et la note sont obligatoires.");
    }
    if (!ACTIVITIES.has(normalized.activity)) {
      throw new Error("Choisissez une activité valide.");
    }
    return normalized;
  }

  function sortRecords(records) {
    return [...records].sort((a, b) => b.date.localeCompare(a.date));
  }

  function safeCsvValue(value) {
    const text = String(value ?? "");
    const safeText = /^\s*[=+\-@]/.test(text) ? `'${text}` : text;
    return `"${safeText.replace(/"/g, '""')}"`;
  }

  function toCsv(records) {
    const rows = [
      ["Date", "Parcelle (repère)", "Activité", "Note"],
      ...sortRecords(records).map((record) => [
        record.date,
        record.parcel,
        record.activity,
        record.note,
      ]),
    ];
    return `\uFEFF${rows.map((row) => row.map(safeCsvValue).join(",")).join("\r\n")}\r\n`;
  }

  return { normalizeRecord, sortRecords, toCsv };
});
