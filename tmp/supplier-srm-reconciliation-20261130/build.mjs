import fs from "node:fs/promises";
import path from "node:path";
import assert from "node:assert/strict";
import {fileURLToPath} from "node:url";
import {execFileSync} from "node:child_process";
import {Workbook, SpreadsheetFile, FileBlob} from "@oai/artifact-tool";

const work = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(work, "../..");
const out = path.join(root, "outputs/supplier-srm-reconciliation-2026-11-30");
const sourcePath = path.join(root, "outputs/supplier-field-lists-2026-11-30/Supplier Field Lists.xlsx");
const baseline = "docs/phase 2/supplier-relationship-management/ootb-srm-baseline-model";
const source = await SpreadsheetFile.importXlsx(await FileBlob.load(sourcePath));
const python = path.resolve(path.dirname(process.execPath), "../../python/python.exe");
const extract = [
  "import csv,json,pathlib,sys",
  "p=pathlib.Path(sys.argv[1])",
  "pkg=json.loads(next((p/'ootb_config_packages').glob('*SRM*.ipack')).read_text(encoding='utf-8-sig'))",
  "inv=list(csv.DictReader((p/sys.argv[2]/'field-inventory.csv').open(encoding='utf-8-sig')))",
  "rows={}",
  "for f in inv:",
  " if f['owner_display_name'] not in ['Supplier Abstract','Supplier Parent Company','Supplier Facility','Geography']: continue",
  " v=pkg",
  " for k in f['source_path'].split('/')[1:]: v=v[int(k)] if isinstance(v,list) else v[k]",
  " fd=v['FieldData']",
  " assert fd['Id']==f['stable_metadata_id'] and fd['Name']==f['field_internal_name']",
  " rows[f['owner_display_name']+'.'+fd['Name']]={'caption':f['display_name'],'type':f['type'],'max':fd.get('MaxLength'),'req':fd['IsRequired'],'readOnly':fd['IsReadOnly']}",
  "print(json.dumps(rows))",
].join("\n");
const meta = JSON.parse(execFileSync(python, ["-c", extract, root, baseline], {encoding:"utf8"}));
const book = Workbook.create();
const suffix = {base: "Supplier Abstract", facility: "Supplier Facility", parent: "Supplier Parent Company", geo:"Geography"};
function field(key, owner="base") {
  const f = meta[suffix[owner]+"."+key];
  assert.ok(f, key);
  const type = f.type === "SupplierMgmt_Supplier Status" ? "Lookup → Supplier Status"
    : ["Supplier Category", "Supplier Parent Company", "Geography"].includes(f.type) ? "Reference → "+f.type : f.type;
  return {key, caption:f.caption, type: type+(f.max ? " ("+f.max+")" : ""), required:f.req, readOnly:f.readOnly};
}
function gap(note, flag="Gap", detail="No target") { return [flag,"—","—",detail,note,"—"]; }
function map(match, key, comparison, note, owner="base", title=null) {
  const f = field(key, owner);
  return [match, title ?? f.caption, f.type, comparison, note, key];
}
const scopes = [
  {name:"Supplier Parent Companies",size:232,count:18,ink:"#23405A",facility:false},
  {name:"Supplier Facilities",size:442,count:19,ink:"#185A5C",facility:true},
];
const target = {
  "Alternative supplier ID": "Add an optional Text field on Supplier Abstract. Include it in supplier inventory and selection search for both supplier types.",
  "SQE": "Generate an Internal Users Supplier Specific Role from the selected Supplier Profile Template at creation. Assign all matching internal users to its Members grid.",
  "SQA Eng. Group Leader": "Generate a separate Internal Users Supplier Specific Role from the selected template at creation. Use the Members grid for the client’s one group leader per supplier.",
  "Segmentation": "Rename the existing Supplier Category hierarchy to Supplier Segment. Keep the required M:1 SupCategory relationship and recaption the field and both forms to Supplier Segment.",
  "Region": "Add optional Region as a separate Text field with a 255-character maximum on Supplier Abstract. Show it on both supplier forms.",
  "Overview": "Reuse Notes as Text and recaption the field and both supplier forms to Overview. Map source Overview values to Notes.",
  "Address": "Address panel • retain editable Street. Review missing and over-length source values before migration.",
  "Zip code": "Address panel • retain Postal Code.",
  "City": "Address panel • retain City.",
  "State": "Address panel • replace the Geography input with an M:1 State/Province dropdown. Filter to the selected Country.",
  "Country": "Address panel • add an editable M:1 Country dropdown. The selected country controls available State/Province values.",
  "Warranty address": "Warranty Address panel • add separate street, postal code, city, state/province and country fields. Capture non-address content in Warranty Return Instructions.",
  "Address #3": "Alternate Address panel • map to separate street, postal code, city, state/province and country fields. Preserve carrier and contact details in Alternate Address Instructions.",
  "Status": "Map source Disabled to Inactive (INACTIVE) in the target Supplier Status catalogue. Map Active to Active (ACTIVE). Apply this to both supplier types.",
};
function reconciliation(s, name, n) {
  const fac=s.facility;
  const blanks=s.size-n;
  switch(name){
    case "Name": return map("Direct","Name","Compatible",
      fac ? "The form calls this Facility Name. The field is required. One linked facility (A441-07) supplies only a dash."
      : "The form calls this Parent Company Name. All 232 linked parent companies have a name. The field is required.");
    case "Supplier": return map("Direct","SupplierID","Compatible",
      `The form calls this ${fac?"Facility ID":"Parent Company ID"}. This required text identifier preserves the full client code. Record No. is a separate auto-number.`);
    case "Alternative supplier ID": return gap("D&B Number is Text (50) and specifically identifies a Dun & Bradstreet number. The sole confirmed parent value is “test”. The export establishes no D&B meaning.");
    case "Parent Supplier": return map("Direct","ParentCompany","Compatible",
      "Required link to one parent company. Resolve the code in the final parentheses against the parent’s Supplier ID. A397-01 links to A883 and A951-01 links to A365 despite their prefixes.","facility");
    case "SQE": return gap(`Person Responsible is a single Employee reference for the workflow owner. ${fac?41:22} ${fac?"facilities":"parents"} list multiple SQEs. The standard field loses both the named role and the additional assignments.`,"Gap","Multiple → single¹");
    case "SQA Eng. Group Leader": return gap("Person Responsible accepts one Employee and controls workflow responsibility. The client tracks the group leader separately from SQE, and SRM has no dedicated group-leader field.","Gap","Single person fits¹");
    case "Segmentation": return map("Candidate","SupCategory","Choice → reference",
      "Supplier Category is the existing required relationship for supply-chain groupings. Client values are Chassis/Body, Exterior/Engine, Interior/Electrical and Test."+
      (fac ? " Three facilities lack this required value." : ""));
    case "Region": return gap("Blank in the client export. The OOTB Province/State description mentions region and the form uses Geography for State. The export has no dedicated Region field.","Gap","No target");
    case "Address": return map("Direct","Street","Length limit",
      `The form labels Street as Address. The separate Address property is calculated and read-only. ${blanks} ${fac?"facilities":"parents"} lack the required street. A281${fac?"-01":""} (102 characters) and A512${fac?"-01":""} (101) exceed the limit.`);
    case "Warranty address": return gap("No dedicated warranty-return address or instructions field. Client values can combine an address, carrier account, shipping directions and contact. A single Street field cannot preserve both address purposes.");
    case "Address #3": return gap("Facility A211-03 has a third address with carrier and contact details. SRM provides one primary Street address and no independent field for this value.");
    case "Zip code": return map("Direct","PostalCode","Compatible","The form calls this Postal/Zip Code. Text preserves leading zeros, letters, spaces and hyphens. All populated values fit.");
    case "City": return map("Direct","City","Compatible",`All supplied city names fit the text limit. City is required and ${blanks} ${fac?"facilities":"parents"} have no value.`);
    case "State": return map("Direct","Geography","Text → reference",
      `Resolve each value to a geography under the correct country. The form uses this required reference. An optional Text property, ProvinceState, has the same caption. ${blanks} ${fac?"facilities":"parents"} lack a State value.`);
    case "Country": return ["Derived","Country (Parent Geography)","Reference → Geography","Text → read-only",
      "The form displays the parent of the selected Province/State. Use source values such as US, USA and United States to identify or verify the geography."+
      (fac ? " Five facilities supply Country with no State." : " There is no independent country input on the supplier."),"Geography.ParentGeography"];
    case "Phone": return map("Direct","PhoneNo","Compatible","The form calls this Company Phone No. The standard field stores text. All supplied phone numbers fit with their original formatting.");
    case "Fax": return map("Direct","FaxNo","Compatible","The form calls this Company Fax No. The client type was inferred from the heading. All source values are blank.");
    case "Status": return map("Direct","SupplierStatus","Choice → lookup",
      "The OOTB export defines the Supplier Status lookup and omits the lookup records. The project’s replacement Supplier Status catalogue supplies the migration destination.");
    case "Url": return map("Direct","Website","Compatible","The form calls this Company Website. The source column is empty. The URL type matches the client list’s inferred type.");
    case "Overview": return map("Candidate","Notes","Long text → Text","The package defines a general-purpose Notes field of type Text with no explicit maximum. Client Overview values, often descriptions of parts, reach 45 characters.");
    default: throw Error("Unmapped client field: "+name);
  }
}
const results=[];
for (const s of scopes){
  const input=source.worksheets.getItem(s.name);
  const clients=input.getRange(`A7:D${6+s.count}`).values;
  const data=clients.map(([name,type,,n])=>[name,type,...reconciliation(s,name,n),target[name]??""]);
  const counts=Object.fromEntries(["Direct","Candidate","Derived","Gap","Unresolved"].map(k=>[k,data.filter(r=>r[2]===k).length]));
  assert.deepEqual(counts,{Direct:s.facility?11:10,Candidate:2,Derived:1,Gap:5,Unresolved:0});
  const sheet=book.worksheets.add(s.name);
  sheet.showGridLines=false;
  sheet.tabColor=s.ink;
  const first=7, last=first+data.length-1;
  const foot=[
    ["Engineering roles", "¹ Type comparison refers to the closest standard field, Person Responsible. The two client roles appear together on every confirmed record."],
    ["Required fields without a client column", `SRM also marks Location and ${s.facility?"Facility Type":"Relationship Start Date"} as required on the ${s.facility?"facility":"parent company"}. The client list has no field for either.`],
    ["Intelex configuration", `SIA - OOTB SRM Export v1.0.0.0 (platform 6.6.25.1). Both objects inherit Supplier Abstract fields. ${s.facility?"ParentCompany is declared on Supplier Facility.":"D&B Number is declared on Supplier Parent Company."}`],
    ["Client evidence", `Supplier Field Lists.xlsx, ${s.name}. Counts refer to the ${s.size} records confirmed by links in Suppliers.xlsx. The 202 records whose roles are unresolved are excluded from these counts.`],
  ];
  const end=last+1+foot.length;
  const used=sheet.getRange(`A1:I${end}`);
  used.format.font={name:"Arial",size:10,color:"#243746"};
  used.format.verticalAlignment="center";
  [180,167,104,183,192,137,410,186,392].forEach((w,i)=>sheet.getRangeByIndexes(0,i,end,1).format.columnWidthPx=w);
  sheet.getRange("A1:H1").format.rowHeight=8;
  sheet.getRange("A2").values=[[`${s.name} — SRM field reconciliation`]];
  sheet.getRange("A2").format.font={name:"Arial",size:15,bold:true,color:s.ink};
  sheet.getRange("A2:H2").format.rowHeight=30;
  sheet.getRange("A2:H2").format.borders={bottom:{style:"thin",color:s.ink}};
  sheet.getRange("A3").values=[[`${data.length} client fields   |   ${counts.Direct} direct OOTB matches   ·   2 OOTB candidates adopted in target   ·   1 derived field   ·   5 OOTB gaps`]];
  sheet.getRange("A4").values=[["OOTB match and type columns describe the baseline. The Target design column records the agreed changes. See Design Decisions for shared settings."]];
  sheet.getRange("A3:H4").format.rowHeight=19;
  sheet.getRange("A3").format.font.bold=true;
  sheet.getRange("A5:H5").format.rowHeight=7;
  const head=sheet.getRange("A6:I6");
  head.values=[["Client field","Client field type","OOTB match","Intelex field","Intelex field type","Type comparison","Baseline reconciliation note","Intelex property","Target design"]];
  head.format.fill=s.ink;
  head.format.font={name:"Arial",size:10,bold:true,color:"#FFFFFF"};
  head.format.horizontalAlignment="center";
  head.format.rowHeight=27;
  const body=sheet.getRange(`A${first}:I${last}`);
  body.writeValues(data.map(row=>row.map(v=>v===""?null:v)));
  body.format.wrapText=true;
  sheet.getRange(`A${first}:A${last}`).format.font.bold=true;
  const shades={Direct:["#E7F1EA","#28533C"],Candidate:["#FFF1D8","#6E500F"],Derived:["#E4EFF7","#305773"],Gap:["#F8E7E4","#823F36"],Unresolved:["#F0EBF6","#594774"]};
  for(const [i,row] of data.entries()){
    const n=first+i;
    const block=sheet.getRange(`A${n}:I${n}`);
    const length=Math.max(row[6].length,row[8].length);
    block.format.rowHeight=length>180?66:length>115?51:36;
    if(i%2===0)block.format.fill="#F3F6F8";
    const status=sheet.getRange(`C${n}`);
    const [bg,fg]=shades[row[2]];
    status.format.fill=bg;
    status.format.font={name:"Arial",size:10,bold:true,color:fg};
    if(row[5]!=="Compatible")sheet.getRange(`F${n}`).format.font.bold=true;
    if(row[8])sheet.getRange(`I${n}`).format.fill="#E7F1F5";
  }
  sheet.getRange(`A${last+1}:H${last+1}`).format.rowHeight=8;
  for(const [i,[label,val]] of foot.entries()){
    const n=last+2+i;
    sheet.getRange(`A${n}`).values=[[label]];
    sheet.getRange(`C${n}`).values=[[val]];
    sheet.getRange(`A${n}`).format.font={name:"Arial",size:10,bold:true,color:s.ink};
    sheet.getRange(`A${n}:H${n}`).format.rowHeight=21;
  }
  sheet.freezePanes.freezeRows(6);
  results.push({s, data, end});
}
const design=book.worksheets.add("Design Decisions");
const detail=[
  ["Supplier Segment","Supplier Category hierarchy","Rename to Supplier Segment","Keep the existing hierarchy object, IDs and self-reference. Recaption Category Name to Segment Name, Parent Category Name to Parent Segment and Supplier Category List to Child Segments."],
  ["Supplier Segment","Catalogue views and navigation","Recaption Supplier Segments","Update the Supplier Categories menu and the catalogue detail, inventory, and selection views, including mobile where used. Keep existing bindings and verify the hierarchy still displays correctly."],
  ["Both supplier forms","Segmentation","Existing SupCategory • required M:1 to Supplier Segment","Recaption SupCategory to Supplier Segment on Supplier Abstract. Update form labels, selection and inventory headings, and related filter labels. Map the source values to Supplier Segment records."],
  ["Both supplier forms","Overview","Existing Notes • Text","Recaption Notes to Overview on Supplier Abstract and update explicit labels on both supplier forms, including desktop and mobile. Keep the Notes property binding and existing values."],
  ["Both supplier forms","Region","New Text (255) on Supplier Abstract","Show Region on both forms as a separate, editable field. Optional because the source provides no values. Apply the 255-character maximum at save and leave it blank for the supplied records."],
  ["Supplier Abstract","Alternative Supplier ID","New Text • optional","Allow authorized maintainers to edit the field. Include it in parent-company and facility inventory and selection searches. Preserve the source text. Resolve the supplier record before loading an ID."],
  ["Supplier Parent Company","D&B Number","Existing field • hidden","Remove D&B Number from all in-scope user-facing views and search. The package exposes it on the parent-company desktop and mobile detail forms. Retain the property and any existing data."],
  ["Supplier Abstract","Supplier Status","Target M:1 to Supplier Status","Map source Disabled to Inactive (INACTIVE) and Active to Active (ACTIVE) on both supplier types. Resolve by target catalogue code and keep each record’s own status."],
  ["Supplier Template","SQE","Supplier Management Role • Internal Users","Add an active assignment to each in-scope Supplier Profile Template. At creation, generate one Supplier Specific Role on the exact supplier. Its Members grid supports multiple internal SQEs."],
  ["Supplier Template","SQA Eng. Group Leader","Supplier Management Role • Internal Users","Add an active assignment to each in-scope template. Generate a separate Supplier Specific Role on that supplier. Preserve the source’s single-leader pattern. A hard one-member rule and Mandatory? settings require a business decision."],
  ["Supplier Template","Create and populate roles","Existing template and membership mechanism","Generate from active assignments after the initial supplier save, independently of the archived workflows. For existing supplier data, resolve names to internal users and populate the matching Supplier Specific Role. Treat ambiguous names as exceptions."],
  ["Both supplier forms","Person Responsible","Existing Employee field • hidden","Remove the field and its form-level required setting from both objects’ operational forms. Check actions, notifications and reports that use it before removing any operational dependency."],
  ["Supplier Parent Company","Supplier Parent Company workflow","Archive OOTB workflow","Move evaluation and deactivation handling to the replacement processes. Confirm how existing instances and recurrence are handled at cutover and retain workflow history."],
  ["Supplier Facility","Supplier Facility workflow","Archive OOTB workflow","Move evaluation and deactivation handling to the replacement processes. Check that supplier creation and role generation run without the archived workflow."],
  ["Address","Address","Existing Street • Text (100)","Place the editable Street field in the Address panel. Keep requiredness. The calculated Address output must use the new State/Province and Country inputs wherever it is still consumed."],
  ["Address","Zip Code","Existing Postal Code • Text (20)","Place in Address. Keep optional text and retain postal-code formatting."],
  ["Address","City","Existing City • Text (50)","Place in Address. Keep requiredness."],
  ["Address","Country","New M:1 to Country","Select a country first. Proposed required alongside the existing required primary geography. Migrate from Geography.ParentGeography and source country aliases."],
  ["Address","State/Province","New M:1 to State/Province","Show only State/Province records for Address Country. Carry forward existing requiredness where applicable. Define exceptions for countries without subdivisions before enforcing requiredness."],
  ["Warranty Address","Warranty Street","New Text (100), proposed","Optional. Capture the street address when it can be identified. Hold over-length or ambiguous values for review."],
  ["Warranty Address","Warranty Zip Code","New Text (20), proposed","Optional. Preserve leading zeros, spaces, letters and punctuation."],
  ["Warranty Address","Warranty City","New Text (50), proposed","Optional. May differ from the supplier’s primary city."],
  ["Warranty Address","Warranty Country","New M:1 to Country","Optional. Use the same Country catalogue as Address and store an independent value."],
  ["Warranty Address","Warranty State/Province","New M:1 to State/Province","Optional. Show only State/Province records for Warranty Country. A warranty state/province requires a selected warranty country."],
  ["Warranty Address","Warranty Return Instructions","New Long Text, proposed","Optional. Retain shipping directions, carrier accounts and contact details. A hand-carry instruction can be recorded with every structured warranty address field blank."],
  ["Alternate Address","Alternate Street","New Text (100), proposed","Optional. Capture the street from Address #3. Review values that exceed the limit or cannot be parsed confidently."],
  ["Alternate Address","Alternate Zip Code","New Text (20), proposed","Optional. Preserve leading zeros, spaces, letters and punctuation."],
  ["Alternate Address","Alternate City","New Text (50), proposed","Optional. Store the city from Address #3 independently of the primary and warranty cities."],
  ["Alternate Address","Alternate Country","New M:1 to Country","Optional. Use the shared Country catalogue with a separate selection for this panel."],
  ["Alternate Address","Alternate State/Province","New M:1 to State/Province","Optional. Show only subdivisions for Alternate Country. An alternate state/province requires a selected alternate country."],
  ["Alternate Address","Alternate Address Instructions","New Long Text, proposed","Optional. Preserve carrier, account and contact details from Address #3 alongside the structured address."],
  ["Geography catalogues","Country and State/Province","Two distinct relationship targets","The export shows a single Geography hierarchy. Reuse suitable separate catalogues if available in the target tenant. Otherwise configure Country and State/Province catalogues with a required M:1 Country reference on State/Province."],
  ["All three address panels","Dependent filters and validation","M:1 relationship dropdowns","Disable State/Province until that panel’s Country is selected. On a country change, clear an incompatible subdivision in that panel only. Validate each pair on save, including imports and API writes."],
  ["Migration and cutover","Existing geography dependencies","Migrate, verify, then retire legacy inputs","Backfill both new primary lookups from legacy geography and reviewed client data. Update the calculated Address, geography validation, filters, reports and interfaces that use the old path. Keep legacy values for migration verification."],
  ["Migration and cutover","Warranty source text","Preserve original in staging","Parse only unambiguous address components. Retain original text for review. Verify samples with carrier/contact details and with instructions only."],
  ["Migration and cutover","Address #3 source text","Map to Alternate Address","Preserve the original value in staging. Load A211-03’s address components and instructions separately from its warranty address, and review any component that cannot be parsed confidently."],
  ["Acceptance checks","Segment, Overview and Region","Verify on both supplier objects","Select an existing segment and confirm its hierarchy is preserved. Verify the Overview label reads and writes Notes. Check that Region accepts 255 characters, rejects 256, and can be blank."],
  ["Acceptance checks","Creation, geography and workflows","Verify on both supplier objects","Create from a template and confirm two separate internal roles. Change countries in each panel and test invalid pairs. Confirm the old workflows no longer start or recur, and the replacement flows handle evaluation and deactivation."],
  ["Acceptance checks","Alternate ID, D&B and Disabled","Verify search, visibility and migration","Find parent and facility test records by Alternative Supplier ID. Verify D&B Number is hidden. Load a Disabled parent and facility and confirm each stores INACTIVE in the target catalogue."],
];
design.showGridLines=false;
design.tabColor="#23405A";
const designLast=6+detail.length;
const designEnd=designLast+6;
const designRange=design.getRange(`A1:D${designEnd}`);
designRange.format.font={name:"Arial",size:10,color:"#243746"};
designRange.format.verticalAlignment="center";
[220,230,264,540].forEach((w,i)=>design.getRangeByIndexes(0,i,designEnd,1).format.columnWidthPx=w);
design.getRange("A1:D1").format.rowHeight=8;
design.getRange("A2").values=[["Supplier Parent Companies and Facilities — Target design"]];
design.getRange("A2").format.font={name:"Arial",size:15,bold:true,color:"#23405A"};
design.getRange("A2:D2").format.rowHeight=30;
design.getRange("A2:D2").format.borders={bottom:{style:"thin",color:"#23405A"}};
design.getRange("A3").values=[['On both objects, use <ix:Panel> with the titles "Address", "Warranty Address" and "Alternate Address" on the applicable detail views.']];
design.getRange("A4").values=[["Declare shared address fields on Supplier Abstract for inheritance by both objects. Verify any other descendants in the target tenant before changing the base."]];
design.getRange("A3:D4").format.rowHeight=21;
const h=design.getRange("A6:D6");
h.values=[["Configuration area","Component or field","Target configuration","Behavior and migration"]];
h.format.fill="#23405A";
h.format.font={name:"Arial",size:10,bold:true,color:"#FFFFFF"};
h.format.horizontalAlignment="center";
h.format.rowHeight=27;
const designBody=design.getRange(`A7:D${designLast}`);
designBody.values=detail;
designBody.format.wrapText=true;
design.getRange(`B7:B${designLast}`).format.font.bold=true;
detail.forEach((row,i)=>{
  const range=design.getRangeByIndexes(6+i,0,1,4);
  range.format.rowHeight=row[3].length>180?55:42;
  if(i%2===0)range.format.fill="#EFF4F6";
});
const citations=[
  ["Project specifications","Supplier Profile Template and Supplier Management Role logical models, ADR-004 and ADR-005, and Supplier Status Updates (Supplier Status initial records)."],
  ["Package baseline","SIA - OOTB SRM Export v1.0.0.0. Graph items 55 (Supplier Category), 475 (SupCategory), 474 (Notes), 102 (Geography), 223 (Address), 163 (geography validation)."],
  ["Product guidance","Intelex Community KB0024345 (Object Relationships), KB0024394 (dependent selection example) and KB0024367 (Workflow Configuration)."],
  ["Tenant confirmation","Confirm catalogue object identities, the dependent dropdown configuration, exact workflow archive behavior and replacement workflow owners during implementation."],
];
citations.forEach(([label,value],i)=>{
  const n=designLast+2+i;
  design.getRange(`A${n}:B${n}`).values=[[label,value]];
  design.getRange(`A${n}`).format.font.bold=true;
  design.getRange(`A${n}:D${n}`).format.rowHeight=20;
});
design.freezePanes.freezeRows(6);
book.recalculate();
await fs.mkdir(out,{recursive:true});
for (const [i,{s,data,end}] of results.entries()){
  const sheet=book.worksheets.getItem(s.name);
  assert.deepEqual(sheet.getRange(`A7:I${6+data.length}`).values.map(r=>r.map(v=>v??"")),data);
  const x=await book.inspect({kind:"table",range:`'${s.name}'!A6:H${6+data.length}`,include:"values",tableMaxRows:2,tableMaxCols:7,maxChars:1000});
  console.log(x.ndjson);
  const preview=await book.render({sheetName:s.name,range:`A1:I${end}`,scale:1,format:"png"});
  await fs.writeFile(path.join(work,`review-${i+1}.png`),new Uint8Array(await preview.arrayBuffer()));
}
const designPreview=await book.render({sheetName:design.name,range:`A1:D${designEnd}`,scale:1,format:"png"});
await fs.writeFile(path.join(work,"review-design.png"),new Uint8Array(await designPreview.arrayBuffer()));
const file=path.join(out,"Supplier SRM Field Reconciliation - Target Design.xlsx");
await (await SpreadsheetFile.exportXlsx(book)).save(file);
console.log(file);
