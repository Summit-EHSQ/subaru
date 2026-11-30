import fs from "node:fs/promises";
import path from "node:path";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { Workbook, SpreadsheetFile } from "@oai/artifact-tool";

const workDir = path.dirname(fileURLToPath(import.meta.url));
const outputDir = path.resolve(workDir, "../../outputs/supplier-field-lists-2026-11-30");
// The source stores some empty cells as shared strings. Read their decoded text.
const python = path.resolve(path.dirname(process.execPath), "../../python/python.exe");
const readSource = [
  "import json, sys",
  "from openpyxl import load_workbook",
  "book = load_workbook(sys.argv[1], read_only=True, data_only=True)",
  "print(json.dumps(list(book['Suppliers'].values)))",
].join("\n");
const [headers, ...sourceRows] = JSON.parse(execFileSync(python,
  ["-c", readSource, "C:/Users/DaveMcLean/Downloads/Suppliers.xlsx"], {encoding:"utf8"}));
const clean = value => String(value ?? "").trim();
const rows = sourceRows.map(values => Object.fromEntries(headers.map((h, i) => [h, clean(values[i])])));
const ids = new Set(rows.map(r => r.Supplier));
assert.equal(ids.size, rows.length);
const parentIDs = new Set();
const facilities = [];
let selfLinks = 0;
for (const row of rows) {
  if (!row["Parent Supplier"]) continue;
  const match = /\(([^()]+)\)\s*$/.exec(row["Parent Supplier"]);
  assert.ok(match && ids.has(match[1]), JSON.stringify([row.Supplier, row["Parent Supplier"]]));
  if (match[1] === row.Supplier) {
    selfLinks++;
  } else {
    parentIDs.add(match[1]);
    facilities.push(row);
  }
}
const parents = rows.filter(r => parentIDs.has(r.Supplier));
assert.deepEqual([rows.length, parents.length, facilities.length, selfLinks], [876, 232, 442, 46]);
assert.ok(parents.every(r => !r["Parent Supplier"]));

// Use the original headings on both lists. A field can have different meanings at each level.
const fields = {
  "Name": ["Text", "Company name as recorded on the parent row.", "Facility name as recorded. One linked facility has only a dash."],
  "Supplier": ["Text identifier", "Unique parent company code. Facilities refer to this code in Parent Supplier.", "Unique facility code. Preserve the complete value, including any suffix."],
  "Alternative supplier ID": ["Text identifier", "Alternate identifier. The export contains both numeric-looking and alphabetic values."],
  "Parent Supplier": ["Reference to parent company", "", "The code in the final parentheses identifies the parent’s Supplier record. For example, A397-01 links to A883."],
  "SQE": ["Person (multiple allowed)", "Assigned quality engineer or engineers. A comma separates names when more than one is assigned."],
  "SQA Eng. Group Leader": ["Person (single)", "One named engineering group leader per populated record."],
  "Segmentation": ["Single choice", "Observed values are Chassis/Body, Exterior/Engine, Interior/Electrical and Test."],
  "Region": ["Text (provisional)", "Blank throughout the export. The heading suggests a geographic region. Its format and ownership are unconfirmed."],
  "Address": ["Address text", "Address recorded for the parent company. The workbook does not identify it as headquarters.", "Address recorded for this facility."],
  "Warranty address": ["Long text", "Free-form warranty return details can include an address, shipping instructions, carrier account or contact."],
  "Address #3": ["Long text", "", "One facility has an additional address with carrier and contact details. Its business purpose is unspecified."],
  "Zip code": ["Text (postal code)", "Preserve leading zeros, letters, spaces and hyphens in postal codes."],
  "City": ["Text", "City or locality in the record’s address."],
  "State": ["Text", "State or province as supplied. Entries include abbreviations and longer values."],
  "Country": ["Text", "Country as supplied. The source uses US, USA and United States for the same country."],
  "Phone": ["Text (telephone number)", "Contact number. Preserve country codes, spaces and punctuation."],
  "Fax": ["Text (telephone number)", "Blank throughout the export. Type inferred from the heading. Ownership is unconfirmed."],
  "Status": ["Single choice", "Active or Disabled. The company and its facilities can have different statuses."],
  "Url": ["URL", "Blank throughout the export. Type inferred from the heading. Ownership is unconfirmed."],
  "Overview": ["Long text", "Brief description, often of parts supplied. A lone dash is common where no description is given."]
};
assert.deepEqual(Object.keys(fields), headers);

const workbook = Workbook.create();
const definitions = [
  {
    title: "Supplier Parent Companies",
    records: parents,
    intro: "232 parent companies are identified by a reference from another supplier record.",
    exclude: ["Parent Supplier", "Address #3"],
    foot: [
      ["Relationship", "Other records identify these companies by their Supplier code. Name alone can repeat."],
      ["Field ownership", "Alternative supplier ID is populated on one confirmed parent and one unclassified record. Only a facility supplies Address #3."],
    ],
    ink: "#23405A",
  },
  {
    title: "Supplier Facilities",
    records: facilities,
    intro: "442 facilities explicitly reference a different supplier record as their parent.",
    exclude: ["Alternative supplier ID"],
    foot: [
      ["Relationship", "Two facility codes differ from the linked parent’s prefix. A397-01 links to A883 and A951-01 links to A365."],
      ["Field ownership", "No explicitly linked facility supplies an Alternative supplier ID. The parent list records the observed use of that field."],
    ],
    ink: "#185A5C",
  }
];
for (const [index, spec] of definitions.entries()) {
  const sheet = workbook.worksheets.add(spec.title);
  const selected = headers.filter(h => !spec.exclude.includes(h));
  const data = selected.map(h => {
    const [type, parentNote, facilityNote] = fields[h];
    const populated = spec.records.filter(r => r[h] && r[h] !== "-").length;
    return [h, type, index === 1 ? facilityNote ?? parentNote : parentNote, populated];
  });
  const start = 7;
  const last = start + data.length - 1;
  const notes = [
    ...spec.foot,
    ["Unclassified records", "46 records refer to themselves. Another 156 have no parent entry and no other record identifies them as a parent."],
    ["Source", "Suppliers.xlsx, Suppliers worksheet, columns A–T. All 20 source headings appear across the two lists."]
  ];
  const lastNote = last + 1 + notes.length;
  sheet.showGridLines = false;
  sheet.tabColor = spec.ink;
  const range = sheet.getRange(`A1:D${lastNote}`);
  range.format.font.name = "Arial";
  range.format.font.size = 10;
  range.format.font.color = "#193145";
  range.format.verticalAlignment = "center";
  for (const [i, width] of [236, 194, 510, 132].entries()) {
    sheet.getRangeByIndexes(0, i, lastNote, 1).format.columnWidthPx = width;
  }
  sheet.getRange("A1:D1").format.rowHeight = 8;
  sheet.getRange("A2").values = [[spec.title]];
  sheet.getRange("A2").format.font = { name: "Arial", size: 14, bold: true, color: spec.ink };
  sheet.getRange("A2:D2").format.rowHeight = 29;
  sheet.getRange("A2:D2").format.borders = { bottom: {style: "thin", color: spec.ink} };
  sheet.getRange("A3").values = [[spec.intro]];
  sheet.getRange("A4").values = [[`Rows with a value counts entries among these ${spec.records.length} records, excluding blanks and lone dashes.`]];
  sheet.getRange("A3:D4").format.rowHeight = 18;
  sheet.getRange("A3:D4").format.font.color = "#3C5365";
  sheet.getRange("A5:D5").format.rowHeight = 6;
  sheet.getRange("A6:D6").values = [["Client field", "Suggested field type", "Meaning and source evidence", "Rows with a value"]];
  const head = sheet.getRange("A6:D6");
  head.format.fill = spec.ink;
  head.format.font = {name: "Arial", size: 10, color: "#FFFFFF", bold: true};
  head.format.horizontalAlignment = "center";
  head.format.rowHeight = 25;
  sheet.getRange(`A${start}:D${last}`).values = data;
  sheet.getRange(`A${start}:A${last}`).format.font.bold = true;
  sheet.getRange(`C${start}:C${last}`).format.wrapText = true;
  sheet.getRange(`D${start}:D${last}`).setNumberFormat("#,##0");
  for (const [n, row] of data.entries()) {
    const strip = sheet.getRangeByIndexes(start+n-1, 0, 1, 4);
    if (n % 2 === 0) strip.format.fill = "#EFF4F6";
    strip.format.rowHeight = row[2].length > 66 ? 33 : 23;
  }
  sheet.getRange(`A${last + 1}:D${last + 1}`).format.rowHeight = 9;
  for (const [n, [label, body]] of notes.entries()) {
    const row = last + 2 + n;
    sheet.getRange(`A${row}:B${row}`).values = [[label, body]];
    sheet.getRange(`A${row}`).format.font = { name: "Arial", size: 10, color: spec.ink, bold: true };
    sheet.getRange(`A${row}:D${row}`).format.rowHeight = 21;
  }
  sheet.freezePanes.freezeRows(6);
}
workbook.recalculate();
await fs.mkdir(outputDir, {recursive: true});
for (const [i, spec] of definitions.entries()) {
  const sheet = workbook.worksheets.getItem(spec.title);
  const amount = headers.length - spec.exclude.length;
  const table = await workbook.inspect({ kind: "table", range: `'${spec.title}'!A6:D${6+amount}`, include: "values", tableMaxRows: 3, tableMaxCols: 4, maxChars: 700 });
  console.log(table.ndjson);
  assert.equal(sheet.getRange(`A7:A${6+amount}`).values.length, amount);
  const image = await workbook.render({sheetName:spec.title,range:`A1:D${6+amount+5}`,scale:1,format:"png"});
  await fs.writeFile(path.join(workDir, `sheet-${i+1}.png`), new Uint8Array(await image.arrayBuffer()));
}
const xlsx = await SpreadsheetFile.exportXlsx(workbook);
await xlsx.save(path.join(outputDir, "Supplier Field Lists.xlsx"));
