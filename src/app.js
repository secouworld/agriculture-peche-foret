"use strict";

const form = document.querySelector("#record-form");
const list = document.querySelector("#record-list");
const statusMessage = document.querySelector("#status");
const exportButton = document.querySelector("#export-csv");
const records = [];

function renderRecords() {
  list.replaceChildren();
  const sorted = FieldLog.sortRecords(records);
  exportButton.disabled = sorted.length === 0;
  if (!sorted.length) {
    const empty = document.createElement("li");
    empty.className = "empty-state";
    empty.textContent = "Aucun enregistrement. Ajoutez vos observations ou travaux.";
    list.append(empty);
    return;
  }

  for (const record of sorted) {
    const row = document.createElement("li");
    row.className = "record";
    const details = document.createElement("div");
    const heading = document.createElement("h3");
    heading.textContent = `${record.date} · ${record.parcel}`;
    const activity = document.createElement("p");
    activity.textContent = record.activity;
    const note = document.createElement("p");
    note.textContent = record.note;
    details.append(heading, activity, note);

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-button";
    remove.textContent = "Retirer";
    remove.setAttribute("aria-label", `Retirer la note du ${record.date} pour ${record.parcel}`);
    remove.addEventListener("click", () => {
      records.splice(records.indexOf(record), 1);
      statusMessage.textContent = "Enregistrement retiré.";
      renderRecords();
    });
    row.append(details, remove);
    list.append(row);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  statusMessage.textContent = "";
  const data = new FormData(form);
  try {
    records.push(
      FieldLog.normalizeRecord({
        date: data.get("date"),
        parcel: data.get("parcel"),
        activity: data.get("activity"),
        note: data.get("note"),
      }),
    );
    form.reset();
    statusMessage.textContent = "Enregistrement ajouté à la liste temporaire.";
    renderRecords();
  } catch (error) {
    statusMessage.textContent = error.message;
  }
});

exportButton.addEventListener("click", () => {
  const url = URL.createObjectURL(
    new Blob([FieldLog.toCsv(records)], { type: "text/csv;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = "journal-parcelles.csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  statusMessage.textContent = "Export CSV préparé sur cet appareil.";
});

renderRecords();
