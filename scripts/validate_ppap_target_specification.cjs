const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { isDeepStrictEqual } = require('node:util');

const root = path.resolve(__dirname, '..');
const ppap = path.join(root, 'docs/phase 2/ppap');
const dir = path.join(ppap, 'solution_specification');
const read = file => fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
const doc = name => read(path.join(dir, name));
const json = file => JSON.parse(read(file));
const sha256 = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const model = JSON.parse(doc('ppap-target-model.json'));
const fields = JSON.parse(doc('ppap-target-field-contract.json'));
const objects = model.objects;
const byId = new Map(objects.map(o => [o.id, o]));
const contract = doc('ppap-target-field-contract.md');
const trace = doc('ppap-requirements-and-adr-traceability.md');
const acceptance = doc('ppap-acceptance-scenarios.md');
const security = doc('ppap-application-security-model.md');
const decisions = json(path.join(ppap, 'target-requirements-decisions.json')).decisions;
const errors = [];
const checks = {};

function check(name, failures) {
  checks[name] = failures.length === 0;
  errors.push(...failures.map(message => name + ' — ' + message));
}

function cells(line) {
  return line.split(/(?<!\\)\|/).slice(1, -1).map(cell => cell.trim().replace(/\\\|/g, '|'));
}

function tableRows(markdown) {
  return markdown.split('\n').filter(line => line.startsWith('|') && !/^\|\s*:?-+/.test(line)).map(cells);
}

// Check multiplicities as well as membership (duplicate headings or rows must fail).
function sameMembers(actual, expected) {
  return isDeepStrictEqual([...actual].sort(), [...expected].sort());
}

function section(text, heading) {
  return text.split(/^## /m).find(block => block.startsWith(heading + '\n')) || '';
}

const objectSections = contract.split(/^## \d+\. /m).slice(1);
const sectionByName = new Map(objectSections.map(text => [text.split('\n')[0], text]));
check('numbered_object_sections', sameMembers(objectSections.map(s => s.split('\n')[0]), objects.map(o => o.name))
  ? [] : ['Numbered headings must match the model inventory exactly.']);
const declarationErrors = [];
const seedErrors = [];
const inheritanceErrors = [];
const catalogueErrors = [];
const relationErrors = [];
let documentedRows = 0;
const canonicalHeader = ['Field', 'Type / relationship', 'Req', 'Default / calculation', 'Editability and visibility', 'Automation / lifecycle'];
const flatFields = objects.flatMap(o => o.fields.map(f => ({ object_id: o.id, object: o.name, ...f })));
for (const o of objects) {
  const objectSection = sectionByName.get(o.name) || '';
  const parts = objectSection.split(/^Initial values:\s*$/m);
  const rows = tableRows(parts[0]);
  if (o.fields.length && !isDeepStrictEqual(rows.shift(), canonicalHeader)) declarationErrors.push(o.name + ' field-table header');
  documentedRows += rows.length;
  if (!sameMembers(rows.map(row => row[0]), o.fields.map(f => f.name))) declarationErrors.push(o.name + ' field names or row multiplicity');
  if (o.inheritance_parent) {
    const base = byId.get(o.inheritance_parent);
    if (!base || !objectSection.includes(base.name) || !objectSection.includes('Directly declared')) inheritanceErrors.push(o.name + ' base or direct-declaration description');
  }
  const seen = new Set([o.id]);
  for (let current = o; current.inheritance_parent; ) {
    if (!byId.has(current.inheritance_parent) || seen.has(current.inheritance_parent)) { inheritanceErrors.push(o.name + ' missing base or inheritance cycle'); break; }
    seen.add(current.inheritance_parent);
    current = byId.get(current.inheritance_parent);
  }
  if (parts.length !== 2) seedErrors.push(o.name + ' needs exactly one ordinary Initial values paragraph.');
  const seedRows = tableRows(parts[1] || '');
  if (o.initial_values.length) {
    const header = Object.keys(o.initial_values[0]);
    const expected = [header, ...o.initial_values.map(record => header.map(k => String(record[k])))];
    if (!isDeepStrictEqual(seedRows, expected)) seedErrors.push(o.name + ' seed columns/values differ from the model.');
    if (o.domain === 'catalogue' && !sameMembers(header, o.fields.map(f => f.name))) seedErrors.push(o.name + ' seed columns differ from catalogue definition.');
  } else if (seedRows.length) seedErrors.push(o.name + ' unexpected seed rows.');
  for (const f of o.fields) {
    const fieldName = o.name + '.' + f.name;
    const row = rows.find(r => r[0] === f.name);
    const provenance = f.stable_id ? ' Existing field ' + f.stable_id + '; ' + f.source_pointer + '.' : '';
    const expected = [f.name, f.type, f.required, f.default, f.edit, f.lifecycle + provenance].map(v => v.replace(/\r?\n/g, '<br>'));
    if (!row || row.some(v => !v) || !isDeepStrictEqual(row, expected)) declarationErrors.push(fieldName + ' canonical cells differ.');
    if (f.required === 'Conditional' && (!f.condition || !f.otherwise || !f.edit.includes(f.condition) || !f.edit.includes(f.otherwise))) declarationErrors.push(fieldName + ' conditional gate or other-state behavior missing.');
    if (!['Y', 'N', 'Conditional'].includes(f.required) || / \/ /.test(f.name)) declarationErrors.push(fieldName + ' requiredness or combined field.');
    if (f.target && !byId.has(f.target)) relationErrors.push(fieldName + ' unknown target.');
    if (f.relationship === '1:M') {
      const source = byId.get(f.source)?.fields.find(ref => ref.name === f.source_field);
      if (!source || source.target !== o.id || source.inverse !== f.name) relationErrors.push(fieldName + ' source-side mismatch.');
    }
    if (f.inverse && !byId.get(f.target)?.fields.some(inv => inv.source === o.id && inv.source_field === f.name && inv.name === f.inverse)) relationErrors.push(fieldName + ' inverse-side mismatch.');
    if (f.catalogue || byId.get(f.target)?.domain === 'catalogue') {
      if (f.inverse || !f.type.includes('inverse disabled') || !/Active\?\s*=\s*TRUE/.test(f.edit)) catalogueErrors.push(fieldName + ' catalogue filter or inverse.');
    }
  }
}
if (!isDeepStrictEqual(fields, flatFields)) declarationErrors.push('Flat JSON differs from model fields or their declaring objects.');
check('canonical_field_rows_match_machine_contract', declarationErrors);
check('seeds_match_their_object', seedErrors);
check('direct_inheritance_resolves', inheritanceErrors);
check('catalogue_selection_and_inverses', catalogueErrors);
check('paired_relationship_ends', relationErrors);
check('no_unverified_formula_functions', fields.filter(f => /\b(TYPEOF|COALESCE|ISBLANK)\s*\(/i.test(f.default)).map(f => f.object + '.' + f.name));

const inventory = doc('ppap-target-object-inventory.csv').trimEnd().split('\n').map(line =>
  [...line.matchAll(/(?:^|,)"((?:[^"]|"")*)"/g)].map(m => m[1].replace(/""/g, '"')));
const inventoryHeader = inventory.shift();
const column = name => inventoryHeader.indexOf(name);
const inventoryErrors = [];
if (!sameMembers(inventory.map(r => r[column('Logical ID')]), objects.map(o => o.id))) inventoryErrors.push('CSV IDs differ from model.');
for (const row of inventory) {
  const o = byId.get(row[column('Logical ID')]);
  if (!o) continue;
  const base = row[column('Inheritance parent')] || '';
  if (row[column('Object')] !== o.name || (o.inheritance_parent ? base !== byId.get(o.inheritance_parent)?.name : !/^(None|Unresolved)\b/.test(base))) inventoryErrors.push(o.id + ' name or direct inheritance parent.');
}
check('object_inventory_matches_contract', inventoryErrors);

const diagrams = fs.readdirSync(dir).filter(f => /^ppap-target-model-\d+\.mmd$/.test(f)).sort();
const overview = doc('ppap-target-object-model.md');
const diagramNodes = new Set();
const diagramEdges = new Set();
const diagramLines = new Set();
const diagramErrors = [];
let edgeCount = 0;
for (const filename of diagrams) {
  const text = doc(filename).trimEnd();
  const lines = text.split('\n');
  const nodes = new Set();
  if (!overview.includes(text) || lines[0] !== 'classDiagram' || lines[1] !== 'direction LR') diagramErrors.push(filename + ' inline diagram or preamble.');
  for (const line of lines.slice(2)) {
    diagramLines.add(line);
    const node = line.match(/^class (\w+)\["([^"]+)"\]$/);
    if (node) {
      if (byId.get(node[1])?.name !== node[2] || nodes.has(node[1])) diagramErrors.push(filename + ' unknown, mislabeled or duplicate node ' + node[1]);
      nodes.add(node[1]);
      diagramNodes.add(node[1]);
      continue;
    }
    const annotation = line.match(/^<<(?:external|abstract)>> (\w+)$/);
    if (annotation && nodes.has(annotation[1])) continue;
    const edge = line.match(/^(\w+) (?:"0\.\.\*" --> "(0\.\.1|0\.\.\*|1)"|<\|--) (\w+) : (.+)$/);
    if (!edge || !nodes.has(edge[1]) || !nodes.has(edge[3])) { diagramErrors.push(filename + ' invalid or unresolved edge: ' + line); continue; }
    edgeCount++;
    diagramEdges.add([edge[1], edge[2] || 'inherits', edge[3], edge[2] ? edge[4] : ''].join('|'));
  }
}
for (const o of objects) {
  if (!diagramNodes.has(o.id)) diagramErrors.push('Missing node ' + o.id);
  if (o.inheritance_parent && !diagramEdges.has([o.inheritance_parent, 'inherits', o.id, ''].join('|'))) diagramErrors.push('Missing direct inheritance edge for ' + o.id);
  for (const f of o.fields.filter(f => ['M:1', 'M:N'].includes(f.relationship))) {
    const cardinality = f.relationship === 'M:N' ? '0..*' : f.required === 'Y' ? '1' : '0..1';
    const label = f.name.replace(/[?()]/g, '');
    if (!diagramEdges.has([o.id, cardinality, f.target, label].join('|'))) diagramErrors.push('Missing or mismatched edge ' + o.name + '.' + f.name);
  }
}
const overviewDiagrams = [...doc('ppap-target-technical-specification.md').matchAll(/^```mermaid\n([\s\S]*?)^```/gm)];
for (const diagram of overviewDiagrams) {
  for (const line of diagram[1].trimEnd().split('\n').slice(2)) {
    if (!diagramLines.has(line)) diagramErrors.push('Overview differs from detailed partitions: ' + line);
  }
}
check('diagram_objects_inheritance_and_associations', diagramErrors);

const traceErrors = [];
const confirmed = decisions.filter(d => d.status === 'confirmed');
const superseded = decisions.filter(d => d.status === 'superseded');
const requirementTable = trace.split(/^## 2\. /m)[1]?.split(/^## /m)[0] || '';
const requirementRows = tableRows(requirementTable).slice(1);
if (!sameMembers(requirementRows.map(r => r[0]), confirmed.map(d => d.id))) traceErrors.push('Current decision table differs from the confirmed register.');
if (!sameMembers(model.source_decision_ids, confirmed.map(d => d.id))) traceErrors.push('Model decisions differ from the confirmed register.');
const retired = trace.split(/^## 3\. /m)[1]?.split(/^## /m)[0] || '';
for (const d of superseded) if (!tableRows(retired).some(r => r[0] === d.id)) traceErrors.push('Missing supersession ' + d.id);

const adrSection = trace.split(/^## 4\. /m)[1]?.split(/^## /m)[0] || '';
const ppapADRs = fs.readdirSync(ppap).filter(f => /^ADR-\d{3}-.*\.md$/.test(f));
for (const file of ppapADRs) {
  const source = read(path.join(ppap, file));
  const status = source.match(/^status:\s*['"]?([a-z]+)/im)?.[1].toLowerCase();
  const matches = tableRows(adrSection).filter(r => r[0].includes('](../' + file + ')'));
  if (matches.length !== 1 || matches[0][1].toLowerCase() !== status) traceErrors.push(file + ' missing, duplicate or wrong source status.');
}
const scenarios = [...acceptance.matchAll(/^### (AC-\d+)\b/gm)].map(m => m[1]);
if (new Set(scenarios).size !== scenarios.length) traceErrors.push('Duplicate acceptance scenario heading.');
for (const text of [trace, security]) {
  for (const match of text.matchAll(/\bAC-\d+\b/g)) if (!scenarios.includes(match[0])) traceErrors.push('Undefined acceptance scenario ' + match[0]);
}
for (const r of requirementRows) if (!r.some(c => /\bAC-\d+/.test(c))) traceErrors.push('No acceptance criterion for ' + r[0]);
check('current_requirements_adr_dispositions_and_acceptance', traceErrors);

const rightsSection = section(security, '2. Direct permissions by object');
const matrix = tableRows(rightsSection).filter(row => row.length > 2);
const headers = matrix.shift() || [];
const grantsByGroup = headers.slice(1);
const owned = objects.filter(o => o.domain !== 'external');
const external = objects.filter(o => o.domain === 'external');
const permissionErrors = [];
const operations = ['Create', 'View', 'Edit', 'Delete', 'Archive', 'Restore'];
const descriptionRows = tableRows(section(security, '1. Groups and responsibilities')).slice(1);
const documentedSources = new Set();
if (!grantsByGroup.length || new Set(grantsByGroup).size !== grantsByGroup.length) permissionErrors.push('Missing or duplicate Group columns.');
for (const header of grantsByGroup) {
  const [group, right] = header.split(/<br\s*\/?>/i);
  if (!/^PPAP Application - .+ Group$/.test(group) || right !== group.replace(/ Group$/, ' Right')) permissionErrors.push('Invalid exact Group/Right pair ' + header);
  if (!descriptionRows.some(r => r[0] === group && r[1] === right && r[2])) permissionErrors.push('Group / Right is missing its definition: ' + group);
}
if (!sameMembers(matrix.map(row => row[0]), owned.map(o => o.name))) permissionErrors.push('Direct permission rows differ from PPAP-owned object inventory.');
for (const row of matrix) {
  if (row.length !== headers.length) permissionErrors.push(row[0] + ' matrix width.');
  const o = owned.find(o => o.name === row[0]);
  for (const cell of row.slice(1).filter(Boolean)) {
    const chunks = cell.split(/<br\s*\/?>/i);
    for (const chunk of chunks) {
      const inherited = chunk.match(/^Inherited \(source: (.+)\)$/);
      if (inherited) {
        const f = o?.fields.find(f => f.relationship === 'M:1' && f.name === inherited[1]);
        if (!f || !isDeepStrictEqual(f.permission_source?.operations, ['View'])) permissionErrors.push(row[0] + ' undeclared View permission source ' + inherited[1]);
        documentedSources.add(row[0] + '.' + inherited[1]);
      } else {
        const listed = chunk.split(/,\s*/);
        if (!isDeepStrictEqual(listed, operations.filter(op => listed.includes(op)))) permissionErrors.push(row[0] + ' invalid direct operations ' + chunk);
      }
    }
  }
}
const fieldSources = fields.filter(f => f.permission_source).map(f => f.object + '.' + f.name);
if (!sameMembers([...documentedSources], fieldSources)) permissionErrors.push('Permission sources differ between the matrix and field declarations.');
const externalSection = section(security, '4. Access to externally owned records');
const externalRows = tableRows(externalSection).slice(1);
if (!sameMembers(externalRows.map(r => r[0]), external.map(o => o.name))) permissionErrors.push('External dependency rows differ from boundary inventory.');
check('group_right_pairs_and_object_permission_coverage', permissionErrors);

const linkErrors = [];
let links = 0;
const slug = s => s.toLowerCase().replace(/<[^>]*>/g, '').replace(/[^\p{L}\p{N}_\-\s]/gu, '').replace(/\s/g, '-');
for (const filename of fs.readdirSync(dir).filter(f => f.endsWith('.md')).concat('../README.md')) {
  for (const m of doc(filename).matchAll(/\[[^\]\n]+\]\(([^)\n]+)\)/g)) {
    const target = m[1].replace(/^<|>$/g, '');
    if (/^(https?:|mailto:|codex:)/.test(target)) continue;
    const [rawPath, anchor] = target.split('#');
    const file = rawPath ? path.resolve(dir, path.dirname(filename), decodeURIComponent(rawPath)) : path.join(dir, filename);
    links++;
    if (!fs.existsSync(file)) linkErrors.push(filename + ' missing file ' + target);
    else if (anchor && file.endsWith('.md')) {
      const anchors = [...read(file).matchAll(/^#{1,6}\s+(.+)$/gm)].map(h => slug(h[1]));
      if (!anchors.includes(anchor)) linkErrors.push(filename + ' missing heading ' + target);
    }
  }
}
check('local_document_links', linkErrors);

const baseline = path.join(ppap, 'ootb-ppap-baseline-model');
const baselineHash = sha256(fs.readFileSync(path.join(baseline, 'baseline-model.json')));
check('baseline_hash_preserved', baselineHash === model.baseline_sha256 ? [] : ['Target fingerprint differs from baseline.']);
const manifest = json(path.join(baseline, 'source-manifest.json'));
const packageErrors = [];
for (const entry of manifest) {
  const file = path.join(root, 'ootb_config_packages/APQP & PPAP Manager v1.0.0', entry.file);
  if (!fs.existsSync(file)) { packageErrors.push(entry.file + ' missing'); continue; }
  const bytes = fs.readFileSync(file);
  if (bytes.length !== entry.bytes || sha256(bytes) !== entry.sha256.toLowerCase()) packageErrors.push(entry.file + ' differs from extracted source.');
}
check('source_package_hashes_match_manifest', packageErrors);

const result = {
  date: model.date,
  result: errors.length ? 'FAIL' : 'PASS (static documentation validation)',
  model_objects: objects.length,
  active_field_rows: fields.length,
  documented_field_rows: documentedRows,
  object_subsections: objectSections.length,
  mermaid_diagrams: diagrams.length,
  overview_diagrams: overviewDiagrams.length,
  mermaid_nodes_covered: diagramNodes.size,
  mermaid_declared_edges: edgeCount,
  mermaid_validation: 'Structural grammar, display labels, direct inheritance and declaring-field edges checked across the published partitions.',
  current_decisions_covered: confirmed.length,
  ppap_source_adrs: ppapADRs.length,
  acceptance_scenario_ids: scenarios.length,
  human_group_right_pairs: grantsByGroup.length,
  object_permission_rows: matrix.length,
  external_permission_dependencies: externalRows.length,
  proposed_view_permission_sources: fieldSources.length,
  local_links_checked: links,
  preserved_packages_verified: manifest.length - packageErrors.length,
  checks, errors, warnings: [],
  runtime_acceptance_executed: false
};
fs.writeFileSync(path.join(dir, 'ppap-target-document-validation.json'), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify(result, null, 2));
if (errors.length) process.exitCode = 1;
