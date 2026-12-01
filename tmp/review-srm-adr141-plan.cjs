const fs = require('node:fs');
const path = require('node:path');
const gates = require('C:/Users/DaveMcLean/.codex/skills/intelex-implementation-planner/scripts/validate-implementation-task-contract.cjs');
const dir = path.resolve(__dirname, '../docs/phase 2/supplier-relationship-management/solution_specification/object_model');
const plan = JSON.parse(fs.readFileSync(path.join(dir,'implementation-plan.json'),'utf8'));
const markdown = fs.readFileSync(path.join(dir,'implementation-plan.md'),'utf8');
const decisions = new Map();
function reviewed(id, evidenceReview, languageReview, meaningReview, entries) {
  const task = plan.tasks.find(t => t.id === id);
  const instructions = Object.entries(entries).flatMap(([k, units]) => units.map(([requiredChange, mechanism], i) => ({
    path: k === 'scope' ? 'scope' : `${k}.${i}`, requiredChange, mechanism,
  })));
  const actual = gates.units(task).map(x=>x.path).sort();
  const chosen = instructions.map(x=>x.path).sort();
  if(JSON.stringify(actual)!==JSON.stringify(chosen))throw Error('Incomplete review for '+id);
  decisions.set(id, {
    id, taskHash: gates.hash(task), renderedTaskHash: gates.renderedHash(markdown,id),
    evidenceReview, languageReview, meaningReview, instructions,
    checks: {
      standaloneInstructions: true, exactValuesIncluded: true, dependenciesDescribeOutputs: true,
      inputsAreLocalAndNarrow: true, acceptanceDescribesChanges: true, businessLanguageThroughout: true,
      technicalMeaningPreserved: true, coverageOwnershipReviewed: true,
    },
  });
}

reviewed('IMP-01',
  'Package items 55 and 475 support the same stored hierarchy and supplier relation. The latest form and survey designs support the new fields, selector behavior and same record binding. Display settings and approved configuration values remain supplied.',
  'Hierarchy maintenance and everyday selection are explained in separate sentences. The task shows what selecting and retiring a segment do.',
  'The task owns segment metadata, selection behavior and the affected survey bindings. Code lengths, active history and deterministic Sort behavior agree with the profile. Existing category backfill is outside the task.', {
    scope: [['Reuse and recaption the hierarchy while adding governed selection behavior','Supplier Segment Object and required SupCategory reference']],
    configurationRows: [
      ['Give segments a unique stable Text Code with the 100-character limit','Supplier Segment.Code field properties and uniqueness'],
      ['Introduce a default-active switch for new selections and retain historical references','Supplier Segment.Active field and its selection filter'],
      ['Add optional numeric ordering with explicit blank and tie behavior','Supplier Segment.Sort and the selector ordering'],
    ],
    steps: [['Create the three missing proposed configuration entries only on approved values','Supplier Segment administration list']],
    modifications: [
      ['Rename the existing hierarchy and the three user-facing hierarchy captions','SupplierMgmt_SupCategoryObject and hierarchy fields'],
      ['Show the existing required reference as an active flat list on both forms','SupCategory field and both supplier form selector settings'],
      ['Change survey operand and snapshot bindings while keeping stored segment references','Survey Audience Rule and Campaign Audience Entry settings'],
    ],
  });

reviewed('IMP-02',
  'Profile section 4.1 supplies the proposed lengths and fields. The package inventory and parent-company views establish Notes, D&B Number and inherited scope.',
  'Each text field names its business purpose. Search and visibility checks describe what maintainers can find and see on the two supplier types.',
  'Only the added identifier becomes an extra search path. Notes data and D&B values stay on existing properties. Form placement belongs to the layout task and lookup fields to the geography task.', {
    scope: [['Extend Supplier Abstract text fields and recaption or hide two existing properties','Supplier Abstract fields and both supplier view families']],
    configurationRows: [
      ['Add optional searchable 255-character text without replacing supplier identity','Alternative Supplier ID field and scoped search bindings'],
      ['Add independent optional region text with its explicit maximum','Supplier Abstract.Region field'],
      ['Add separate warranty street text with 100-character capacity','Supplier Abstract.Warranty Street field'],
      ['Add separate warranty postal text, preserving formatting','Supplier Abstract.Warranty Zip Code field'],
      ['Add separate 50-character warranty city text','Supplier Abstract.Warranty City field'],
      ['Add optional warranty instructions that can stand alone','Supplier Abstract.Warranty Return Instructions field'],
      ['Add separate alternate street text with 100-character capacity','Supplier Abstract.Alternate Street field'],
      ['Add separate alternate postal text, preserving formatting','Supplier Abstract.Alternate Zip Code field'],
      ['Add separate 50-character alternate city text','Supplier Abstract.Alternate City field'],
      ['Add optional instructions for alternate carrier and contact details','Supplier Abstract.Alternate Address Instructions field'],
    ],
    modifications: [
      ['Recaption the existing Notes field and relevant view captions','Notes metadata and supplier detail views'],
      ['Remove the legacy D&B field from operational user surfaces','DnBNumber view, report and search configuration'],
    ],
  });

reviewed('IMP-03',
  'The exported package has a single Geography hierarchy. Profile sections 4.5–4.7 propose reuse of suitable tenant catalogues or an abstract base for missing Objects.',
  'The task states the user outcome and spells out the settings needed only when a new catalogue is necessary.',
  'Country and State/Province stay distinct. New fields, defaults, catalogue identity, ordering and one-way subdivision reference agree with the fallback contract. Data backfill remains external.', {
    scope: [['Supply two independent catalogue Objects and their country link','Country and State/Province reference Objects']],
    configurationRows: [
      ['Give newly created catalogue entries stable and unique qualified codes','Geography Catalogue Value.Code field'],
      ['Provide a localizable display name with the specified length','Geography Catalogue Value.Name field'],
      ['Set active-by-default for new entries and keep historical references','Geography Catalogue Value.Active? field'],
      ['Allow numeric ordering without requiring an initial value','Geography Catalogue Value.Sort field'],
      ['Require a Country selection for each new State/Province entry','State/Province.Country M:1 with inverse disabled'],
    ],
    steps: [
      ['Apply the supplied shared bindings or create only the missing catalogue Objects','Object inheritance from Geography Catalogue Value for new catalogues'],
      ['Create approved reference records in dependency order under authorized configuration','Country and State/Province administration lists'],
    ],
  });

reviewed('IMP-04',
  'Package items 101, 163 and 223 supply the old reference, validation, and calculation. Profile sections 4.1 and 5.1.2 supply the six replacements and saved-record rules. Native binding and exception codes remain supplied.',
  'Each reference states whose country it uses, and the rule explains what happens when a country changes or an invalid pair is saved.',
  'Required primary country, conditional primary subdivision and optional independent secondary address pairs are preserved. The primary Address output uses the existing format and the new reference names.', {
    scope: [['Replace the single geography dependency with three independent address pairs','Supplier Abstract address fields and save configuration']],
    configurationRows: [
      ['Establish the required primary Country reference and active selector','Supplier Abstract.Country M:1'],
      ['Use the primary Country and supplied exceptions to drive subdivision selection','Supplier Abstract.State/Province M:1 and requiredness'],
      ['Establish a separate optional reference for warranty country','Supplier Abstract.Warranty Country M:1'],
      ['Restrict warranty subdivision to the warranty country','Supplier Abstract.Warranty State/Province M:1'],
      ['Establish a separate optional reference for alternate country','Supplier Abstract.Alternate Country M:1'],
      ['Restrict alternate subdivision to the alternate country','Supplier Abstract.Alternate State/Province M:1'],
      ['Clear invalid choices per panel and enforce exact pairs at saved writes','Dependent selectors and scoped server-side save rules'],
    ],
    modifications: [
      ['Replace legacy geography requiredness and its hierarchy-parent check','Geography metadata and package validation rule 163'],
      ['Bind the continuing output to the new primary country and subdivision fields','Supplier Abstract.Address calculation'],
    ],
  });

reviewed('IMP-05',
  'The existing target role and template models establish the form of the standard roles, active assignment generation, origin tracking, failure handling and exact-supplier uniqueness. The two names and Internal Users classification are supported by ADR-141.',
  'An implementer can distinguish the template choice before save, empty roles after save and subsequent membership management without reading another document.',
  'The role build owns template eligibility and creation-time generation. Outcome, timing, scoped pair, empty membership and recovery align with the existing template behavior. Mandatory settings and technical binding stay supplied.', {
    scope: [['Configure both internal engineering roles and the initial supplier generation path','Supplier Management Role and Supplier Profile Template creation rules']],
    configurationRows: [
      ['Add SQE as a standard Internal Users library role','Supplier Management Role SQE record'],
      ['Add the separate engineering group leader library role','Supplier Management Role SQA Eng. Group Leader record'],
      ['Configure the active SQE link on each applicable supplied template','Supplier Template Role Assignment for SQE'],
      ['Configure the active group leader link on each supplied template','Supplier Template Role Assignment for SQA Eng. Group Leader'],
    ],
    steps: [
      ['Reject an in-scope first save without a template containing both active assignments','Scoped pre-save supplier template validation'],
      ['Generate missing exact-supplier roles with the copied requirement and origin','Existing post-create role generation binding'],
      ['Separate role generation from old workflows and retain supported recovery','Post-create execution and assignment synchronization configuration'],
    ],
  });

reviewed('IMP-06',
  'Exported parent-company and facility layouts establish the existing address and contact area. The approved form design establishes the new panel order, template position and saved-record presentation.',
  'The assignment names each panel and describes what users see before and after save. The scope and result can be read without reference links.',
  'Layout owns existing field placement, create versus read-only template binding and the Related Records section. Its dependencies supply actual fields and dropdown controls. A separate task provides grid queries.', {
    scope: [['Arrange fields and position the Related Records section on both supplier forms','Supplier Parent Company and Supplier Facility form layouts']],
    configurationRows: [
      ['Place the template and lock its control after first save','Supplier Profile Template control in both form families'],
      ['Arrange reused primary address controls with the new geography references','Address ix:Panel and field captions'],
      ['Place six dedicated warranty controls together','Warranty Address ix:Panel'],
      ['Place six dedicated alternate controls together','Alternate Address ix:Panel'],
      ['Provide a saved-record container under address and contact fields','Related Records section on detail and edit views'],
    ],
    steps: [['Place the new shared profile controls across desktop and mobile views','Region control and inherited profile view bindings']],
    modifications: [['Split the exported mixed address block into purpose-specific panels','Exported desktop and mobile supplier detail forms']],
  });

reviewed('IMP-07',
  'The component contracts and Supplier Abstract relationship diagram name the exact supplier fields, SupContacts map, Scorecards inverse, and SupplierNCRs inverse. The supplier form specification gives the requested order and selection boundary.',
  'Each row says what records a user sees and opens. The task explains filtered inventories alongside related-record associations.',
  'The six grid bindings retain exact entity scope and component authority. Concrete task/survey lists remain distinct, contact ownership governs the projection, and publication and NCR restrictions apply to both list and detail access.', {
    scope: [['Expose six authorized related-record lists in the saved-form section','Desktop and mobile Related Records section']],
    configurationRows: [
      ['Show only concrete supplier tasks for the exact current supplier','Supplier Task inventory scoped by inherited Supplier'],
      ['Expose the correct supplier’s operational roles and authorized links','Supplier Specific Role inventory scoped by Supplier Abstract'],
      ['Restrict projected contact links to the owning supplier entity','SupContacts association and Owning Supplier Entity filter'],
      ['Separate surveys from tasks using the concrete survey Object','Supplier Survey inventory scoped by inherited Supplier'],
      ['Provide authorized published-scorecard paths for supplier users','Scorecards inverse and supplier-context permission binding'],
      ['Limit related NCRs by supplier, branch and visibility restrictions','SupplierNCRs inverse and NCR detail authorization'],
    ],
    steps: [
      ['Bind and order the six grids against the current supplier identity','Filtered inventories and existing association hosts'],
      ['Enable scoped navigation while keeping changes in the owning processes','Component detail links and access filters'],
    ],
  });

reviewed('IMP-08',
  'Both exported workflows and their dedicated ownership handlers are listed by package identity. ADR-141 and the status specification establish the archive decision and replacement status process. Evaluation entry and closure behavior remain supplied.',
  'The instructions connect each old button and workflow to the business process that replaces it. Checks describe what staff can still start and what history remains visible.',
  'Archive owns legacy buttons, view-level Person Responsible visibility and scoped handler retirement. Workflow definitions and history are retained. Existing replacement processes, open-instance decision and precise tenant bindings are inputs.', {
    scope: [['Retire recurring supplier-object work and route users to independent processes','Two native supplier workflows and their associated views and handlers']],
    steps: [
      ['Switch evaluation and deactivation to their supplied process entries and rebind old operational readers','Supplier workflow controls and affected reports'],
      ['Apply approved open-instance treatment and prevent new starts and recurrence','Supported workflow archive setting for both definitions'],
    ],
    modifications: [
      ['Archive the recurring company workflow after its replacement routes are available','Supplier Parent Company workflow definition 348'],
      ['Archive the recurring facility workflow independently','Supplier Facility workflow definition 0'],
      ['Suppress the legacy owner control and its form-level requirement','PersResponsible form binding on both Objects'],
      ['Disable owner-copy handling where used by the archived workflows','Package 35 and 353 copy handlers'],
      ['Retire creator defaulting from the affected supplier paths','Package 466 Person Responsible create handler'],
      ['Disable or scope the two Closed-state owner and date handlers','Package 345 and 664 Closed workflow handlers'],
      ['Disable or scope the similarly named closure handler','Package 494 Close workflow handler'],
    ],
  });

if(decisions.size!==plan.tasks.length)throw Error('Review scope differs from the plan');
fs.writeFileSync(path.join(dir,'implementation-content-review.json'),JSON.stringify({version:1,tasks:plan.tasks.map(t=>decisions.get(t.id))},null,2)+'\n');
