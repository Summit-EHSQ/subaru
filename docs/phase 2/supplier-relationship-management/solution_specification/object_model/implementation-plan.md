# SRM Supplier Profile implementation plan

Proposed configuration plan · 2026-11-30

## Scope and planning basis

Configure the ADR-141 supplier fields, form layout, six related-record grids, template-generated engineering roles and archival of the two OOTB supplier workflows.

[ADR-141](../../adrs/ADR-141-adapt-srm-supplier-profiles-to-the-sia-supplier-master.md) [Supplier Profile technical specification](supplier-profile-technical-specification.md) [OOTB SRM field inventory](../../ootb-srm-baseline-model/field-inventory.csv) Package evidence describes exported configuration. Target tenant bindings are supplied where the export does not establish them.

Migration, existing data backfill and deployment are separate workstreams. This plan includes configuration result checks in each assignment.

## Task summary

| Task Number | Task Category | Task Name | Objective and Detailed Scope | Recommended Implementer |
|---|---|---|---|---|
| IMP-01 | Catalogue and selector configuration | Configure the Supplier Segment hierarchy and dropdown | **Objective:** Let users select a governed segment while administrators maintain the existing hierarchy.<br><br>**Detailed scope:** Recaption Supplier Category, add Code, Active and Sort, and configure the flat single-select display of the existing required supplier reference. | Consultant |
| IMP-02 | Supplier field configuration | Configure shared supplier fields and address text | **Objective:** Give both supplier forms a searchable alternate ID and independent address details.<br><br>**Detailed scope:** Add Alternative Supplier ID, Region and the warranty and alternate address text fields on Supplier Abstract. Recaption Notes and hide D&B Number from solution views and search. | Consultant |
| IMP-03 | Catalogue configuration | Provide Country and State/Province catalogues | **Objective:** Provide distinct selectable country and subdivision records for all three address panels.<br><br>**Detailed scope:** Use suitable shared Country and State/Province Objects or create the missing catalogues and their country relationship. | Senior Associate Consultant |
| IMP-04 | Supplier relationship and rule configuration | Configure independent address geography and validation | **Objective:** Keep country and subdivision selections valid and independent for each address purpose.<br><br>**Detailed scope:** Add six M:1 address fields on Supplier Abstract, apply country-specific selectors and save rules, and change the calculated primary Address to use the new fields. | Senior Consultant |
| IMP-05 | Template and creation configuration | Generate internal engineering roles from the supplier template | **Objective:** Create separate SQE and SQA Eng. Group Leader roles on each applicable supplier after first save.<br><br>**Detailed scope:** Configure the two Internal Users library roles and active template assignments, validate the template before first save and use post-create role generation independently of the supplier workflows. | Senior Consultant |
| IMP-06 | Form configuration | Lay out both supplier forms | **Objective:** Give users the same supplier details, template placement and three address panels on company and facility forms.<br><br>**Detailed scope:** Arrange the new and reused controls on desktop and mobile create, detail and edit views. Provide the Related Records section for the saved-form grids. | Consultant |
| IMP-07 | Related-record form configuration | Show the six related-record grids | **Objective:** Give users access to authorized related records for the exact company or facility they are viewing.<br><br>**Detailed scope:** Add Tasks, Roles, Contacts, Surveys, Scorecards and NCRs in that order to both saved forms, using existing links and filtered related-record inventories. | Senior Consultant |
| IMP-08 | Workflow configuration | Archive the two supplier object workflows | **Objective:** Move supplier evaluation and deactivation to their owning processes while retaining legacy workflow history.<br><br>**Detailed scope:** Archive the Supplier Parent Company and Supplier Facility workflow definitions, remove their operational controls and retire the dedicated Person Responsible dependencies. | Senior Consultant |

## External inputs and constraints

These inputs are supplied outside the build assignments.

- **IN-01 — Segment catalogue values and display:** The catalogue owner supplies reviewed Codes, active settings, ordering and hierarchy placement and confirms when existing records have Codes. The technical team supplies the supported dropdown binding for active filtering, ordering and display of an existing inactive selection. These inputs control catalogue entries, final Code requiredness and dropdown behavior.
- **IN-02 — Geography catalogue bindings:** The technical team supplies the existing Country and State/Province Object and field bindings if suitable catalogues exist. The catalogue owner supplies the approved values where new catalogues are necessary. This controls the catalogue choice and load of configuration Records.
- **IN-03 — Address validation and display settings:** The technical team supplies the supported form binding, server-side save validation for UI, import and API, and calculated Address expression binding. The business owner supplies any Country Codes exempt from primary State/Province. These inputs control selector enforcement and the calculated output.
- **IN-04 — Template assignment settings:** The supplier template owner supplies the templates in scope and the Mandatory? value for each of the two assignments. The technical team supplies the supported create validation and post-create role generation binding. This controls the assignments and creation-time automation.
- **IN-05 — Related-record view bindings:** The technical team supplies supported desktop/mobile inventory bindings and the Scorecards and SupplierNCRs view entry points, including the published-scorecard access path for supplier users. The connected components supply their Objects, record links and access settings. These inputs control grid exposure.
- **IN-06 — Replacement processes and archive behavior:** The evaluation and supplier status owners supply the replacement process entry points and open-instance disposition. The technical team supplies the supported archive operation, its recurrence and history behavior, and the scoped handler bindings. Archive configuration waits for these inputs and replacement process availability.

## Detailed configuration tasks

### IMP-01 — Configure the Supplier Segment hierarchy and dropdown

**Task ID:** IMP-01

**Title:** Configure the Supplier Segment hierarchy and dropdown

**Category:** Catalogue and selector configuration

**Objective:** Let users select a governed segment while administrators maintain the existing hierarchy.

**Detailed scope:** Recaption Supplier Category, add Code, Active and Sort, and configure the flat single-select display of the existing required supplier reference.

**Deliverable:** Supplier Segment hierarchy, catalogue fields, dropdown and updated survey segment bindings.

**Work needed first:** None

**What is waiting:** Partly waiting. The object recaption and field setup can proceed. Catalogue entries, final Code requiredness and the dropdown binding await the supplied settings.

**Recommended implementer role:** Consultant

**Recommended reviewer/approver role:** Senior Consultant (separate build reviewer)

**Why this role is recommended:** The same relationship serves the supplier forms and survey rules. The implementer must preserve stored record references and rule meaning.

**Fields and features to set up:**

| Field or feature | What to set up |
|---|---|
| Code | Add required Text up to 100 characters on Supplier Segment. Set no default. Enforce uniqueness, keep the code non-localizable and lock it after first use. Apply final requiredness once the catalogue owner confirms existing records have Codes. |
| Active | Add required Yes/No on Supplier Segment with default TRUE. Catalogue administrators can edit it. A false value removes the segment from new choices and keeps previous references visible. |
| Sort | Add optional Float on Supplier Segment with no default. Catalogue administrators can edit it. Order lower numbers first, blanks last, then Segment Name and Code. |

**Changes to the existing setup:**

| Existing field or screen | What needs to change |
|---|---|
| Supplier Category (SupplierMgmt_SupCategoryObject) | The export uses Category Name, Parent Category Name and Supplier Category List. Rename the Object to Supplier Segment and recaption these controls Segment Name, Parent Segment and Child Segments. Keep the stored hierarchy and give the catalogue navigation the Supplier Segments caption. |
| Supplier Category on Supplier Abstract (SupCategory) | The export uses a required M:1 to Supplier Category. Recaption the same field Supplier Segment. Keep inverse disabled and display Segment Name in a flat single-select dropdown on both supplier forms. Filter new selections to Active = TRUE, apply Sort ordering and show a currently selected inactive value. |
| Survey audience segment selector and snapshot | The earlier survey design used the Supplier Category label. Use Supplier Segment for the rule attribute and Segment Value for its selector. Apply the same active dropdown and ordering. Bind the create-time snapshot to Supplier.SupCategory under the Supplier Segment caption. Where the platform separates the stored attribute token and caption, keep the token and bind the condition to it. Keep issued evidence. |

**Build instructions:**

1. When approved, configure missing reference Records for Chassis/Body as CHASSIS_BODY with Sort 10, Exterior/Engine as EXTERIOR_ENGINE with Sort 20 and Interior/Electrical as INTERIOR_ELECTRICAL with Sort 30. Use Active = TRUE and the supplied Parent Segment for each. Reuse existing matches.

**How to check the result:**

- An administrator can navigate the existing hierarchy. A maintainer sees active names in Sort order on each supplier form and an existing inactive selection remains visible.
- A duplicate Code is rejected and the survey selector and snapshot use the same segment Record.

**Information needed for this task:** IN-01: Supply the approved catalogue values and hierarchy placements, confirmation that existing records have Codes before making Code required, and the supported flat dropdown binding for sorting and retention of an inactive selection.

**Specification references:** [ADR-141](../../adrs/ADR-141-adapt-srm-supplier-profiles-to-the-sia-supplier-master.md) [Supplier Segment field contract](supplier-profile-technical-specification.md#44-supplier-segment) [Survey audience rules](supplier-surveys-technical-specification.md#57-survey-campaign-audience-rule) [OOTB SRM field inventory](../../ootb-srm-baseline-model/field-inventory.csv)

**Assumptions and open questions:** The source value Test remains subject to a business decision. The listed codes and sort values are proposed configuration values.

### IMP-02 — Configure shared supplier fields and address text

**Task ID:** IMP-02

**Title:** Configure shared supplier fields and address text

**Category:** Supplier field configuration

**Objective:** Give both supplier forms a searchable alternate ID and independent address details.

**Detailed scope:** Add Alternative Supplier ID, Region and the warranty and alternate address text fields on Supplier Abstract. Recaption Notes and hide D&B Number from solution views and search.

**Deliverable:** Inherited supplier profile fields, additional search behavior, and revised Overview and D&B Number visibility.

**Work needed first:** None

**What is waiting:** Ready.

**Recommended implementer role:** Consultant

**Recommended reviewer/approver role:** Senior Consultant (separate build reviewer)

**Why this role is recommended:** The shared field and view settings affect both supplier types and several search surfaces.

**Fields and features to set up:**

| Field or feature | What to set up |
|---|---|
| Alternative Supplier ID | Add optional Text up to 255 characters on Supplier Abstract with no default. Permit authorized maintenance and include it in supplier inventory and selection search for both concrete Objects. Search within the user’s supplier scope. The existing Supplier ID continues to identify the Record. |
| Region | Add optional Text up to 255 characters on Supplier Abstract with no default. Allow authorized maintenance on both supplier forms. |
| Warranty Street | Add optional Text up to 100 characters on Supplier Abstract with no default. |
| Warranty Zip Code | Add optional Text up to 20 characters on Supplier Abstract with no default. Preserve formatting and leading zeros. |
| Warranty City | Add optional Text up to 50 characters on Supplier Abstract with no default. |
| Warranty Return Instructions | Add optional Long Text on Supplier Abstract with no default. Allow carrier, shipping and contact details even when the other warranty fields are blank. |
| Alternate Street | Add optional Text up to 100 characters on Supplier Abstract with no default. |
| Alternate Zip Code | Add optional Text up to 20 characters on Supplier Abstract with no default. Preserve formatting and leading zeros. |
| Alternate City | Add optional Text up to 50 characters on Supplier Abstract with no default. |
| Alternate Address Instructions | Add optional Long Text on Supplier Abstract with no default for carrier, shipping and contact details. |

**Changes to the existing setup:**

| Existing field or screen | What needs to change |
|---|---|
| Notes (Notes) | The shared field is currently captioned Notes. Recaption the same Text field Overview in metadata and both supplier views. Retain the binding and values. |
| D&B Number (DnBNumber) | The export displays the field on parent-company desktop and mobile detail views. Hide it from solution detail, create, edit, inventory, selection, search and reporting surfaces wherever bound. Retain the field and existing values. |

**How to check the result:**

- An authorized user can find a company or facility using Alternative Supplier ID. Search respects existing access and D&B Number is absent from the affected solution views.
- Overview reads the existing Notes value. Region accepts 255 characters and rejects 256. The warranty and alternate text fields accept independent values.

**Information needed for this task:** None

**Specification references:** [ADR-141](../../adrs/ADR-141-adapt-srm-supplier-profiles-to-the-sia-supplier-master.md) [Supplier Abstract fields](supplier-profile-technical-specification.md#41-supplier-abstract) [Parent company field visibility](supplier-profile-technical-specification.md#42-supplier-parent-company) [OOTB SRM field inventory](../../ootb-srm-baseline-model/field-inventory.csv)

**Assumptions and open questions:** None

### IMP-03 — Provide Country and State/Province catalogues

**Task ID:** IMP-03

**Title:** Provide Country and State/Province catalogues

**Category:** Catalogue configuration

**Objective:** Provide distinct selectable country and subdivision records for all three address panels.

**Detailed scope:** Use suitable shared Country and State/Province Objects or create the missing catalogues and their country relationship.

**Deliverable:** Two approved catalogue targets with stable Codes and a subdivision-to-country relationship.

**Work needed first:** None

**What is waiting:** Waiting for the two catalogue bindings or confirmation that one or both Objects must be created.

**Recommended implementer role:** Senior Associate Consultant

**Recommended reviewer/approver role:** Senior Consultant (separate build reviewer)

**Why this role is recommended:** The task uses standard catalogue metadata and one country relationship. The supplied bindings identify any shared catalogue that can be reused.

**Fields and features to set up:**

| Field or feature | What to set up |
|---|---|
| Code | For a new catalogue, declare required non-localizable Text up to 100 characters on the abstract Geography Catalogue Value base. Give it no default and keep it unique and stable. Use country-qualified subdivision codes. |
| Name | For a new catalogue, declare required localizable Text up to 255 characters on the abstract base with no default. Use it as the display field. |
| Active? | For a new catalogue, declare required Yes/No on the abstract base with default TRUE. Filter new selections to active Records and retain historical references. |
| Sort | For a new catalogue, declare optional Float on the abstract base with no default for selection ordering. |
| State/Province.Country | When constructing State/Province, add a required M:1 to Country with inverse disabled and no default. Use an active Country for new selection and preserve historical references. |

**Build instructions:**

1. Connect the approved shared catalogues when available. For missing catalogues, create a non-instantiable Geography Catalogue Value base and place only the newly created Country or State/Province Object under it. Set the common fields once and preserve any reused Object’s inheritance.
2. Populate approved configuration Records with Country entries available before State/Province entries. Limit catalogue maintenance to authorized configuration users.

**How to check the result:**

- The two address selectors can target distinct Objects. A State/Province Record has one Country and the approved stable Code, and a reused catalogue continues to use its own existing Object.

**Information needed for this task:** IN-02: Supply the approved catalogue Object and field bindings. Where a catalogue must be created, supply its initial Codes, Names, Active? values, Sort values and the subdivision-to-country mapping.

**Specification references:** [Fallback catalogue settings](supplier-profile-technical-specification.md#45-geography-catalogue-value) [State/Province relationship](supplier-profile-technical-specification.md#47-stateprovince)

**Assumptions and open questions:** None

### IMP-04 — Configure independent address geography and validation

**Task ID:** IMP-04

**Title:** Configure independent address geography and validation

**Category:** Supplier relationship and rule configuration

**Objective:** Keep country and subdivision selections valid and independent for each address purpose.

**Detailed scope:** Add six M:1 address fields on Supplier Abstract, apply country-specific selectors and save rules, and change the calculated primary Address to use the new fields.

**Deliverable:** Six shared geography references, three independent selector rules, saved-record validation and updated Address output.

**Work needed first:** IMP-03

**What is waiting:** Partly waiting after the catalogue setup. Relationship fields can be added. Selection bindings, save-rule behavior and the calculated Address expression require the supplied methods and country exception decision.

**Recommended implementer role:** Senior Consultant

**Recommended reviewer/approver role:** Senior Consultant (separate build reviewer)

**Why this role is recommended:** The change must behave consistently on forms and through saved writes, and legacy geography must stop driving the Address calculation and requiredness.

What the earlier tasks provide: The approved Country and State/Province Object bindings, stable Codes, active markers and subdivision-to-country link.

**Fields and features to set up:**

| Field or feature | What to set up |
|---|---|
| Country | Add required M:1 to Country on Supplier Abstract. Allow one value, inverse disabled, no default. Select active Records and retain the compatible current value. |
| State/Province | Add M:1 to State/Province on Supplier Abstract. Allow one value, inverse disabled, no default. Require a value for a selected Country unless that Code is expressly exempt. Filter active subdivisions to Country. |
| Warranty Country | Add optional M:1 to Country on Supplier Abstract. Allow one value, inverse disabled, no default. Select active Records and retain the compatible current value. |
| Warranty State/Province | Add optional M:1 to State/Province on Supplier Abstract. Allow one value, inverse disabled, no default. Filter active subdivisions to Warranty Country. |
| Alternate Country | Add optional M:1 to Country on Supplier Abstract. Allow one value, inverse disabled, no default. Select active Records and retain the compatible current value. |
| Alternate State/Province | Add optional M:1 to State/Province on Supplier Abstract. Allow one value, inverse disabled, no default. Filter active subdivisions to Alternate Country. |
| Address selection and save rule | Disable each subdivision selector until its own country is set. Clear an incompatible subdivision in that panel when the country changes or clears. Retain a compatible inactive historical selection. At create and update, reject a nonmatching pair or a subdivision without its own country. Enforce primary Country and conditional State/Province through UI, import and API saves. |

**Changes to the existing setup:**

| Existing field or screen | What needs to change |
|---|---|
| Province/State (Geography) and Country and Region should Not be Null (package item 163) | The export uses one required Geography reference and a check for its parent Geography. Replace operational requiredness and validation with the three independent reference pairs. Retire the old rule from this supplier path when the new fields are in use. |
| Calculated Address (Address) | The export uses Geography and Geography.ParentGeography. Keep the existing output field read-only. Format Street No. followed by Street, append populated City, State/Province Name and Country Name with comma separators, then append . Postal Code/Zip Code: and Postal Code when populated. Bind this format to the primary fields only. |

**How to check the result:**

- Select different countries in the three panels. A change in one clears only its incompatible subdivision. Invalid pairs are rejected on saved writes, while an instructions-only secondary address remains valid.
- The calculated Address uses the primary subdivision and country names and omits the postal suffix when Postal Code is blank.

**Information needed for this task:** IN-03: Supply the supported dependent selector and save-rule configuration for all three field pairs, the calculation binding, and the approved Country Codes that waive the primary subdivision requirement.

**Specification references:** [ADR-141](../../adrs/ADR-141-adapt-srm-supplier-profiles-to-the-sia-supplier-master.md) [Address field contract](supplier-profile-technical-specification.md#41-supplier-abstract) [Geography behavior](supplier-profile-technical-specification.md#512-address-panels) [OOTB SRM field inventory](../../ootb-srm-baseline-model/field-inventory.csv)

**Assumptions and open questions:** The final Intelex selector, rule and calculated expression bindings require the supplied technical method.

### IMP-05 — Generate internal engineering roles from the supplier template

**Task ID:** IMP-05

**Title:** Generate internal engineering roles from the supplier template

**Category:** Template and creation configuration

**Objective:** Create separate SQE and SQA Eng. Group Leader roles on each applicable supplier after first save.

**Detailed scope:** Configure the two Internal Users library roles and active template assignments, validate the template before first save and use post-create role generation independently of the supplier workflows.

**Deliverable:** Two standard Internal Users roles, configured template assignments and creation-time validation and generation.

**Work needed first:** None

**What is waiting:** Partly waiting. The role library can be configured. Template assignments and create-rule bindings require the supplied settings and mechanism.

**Recommended implementer role:** Senior Consultant

**Recommended reviewer/approver role:** Senior Consultant (separate build reviewer)

**Why this role is recommended:** This work affects first-save behavior and role identity across both supplier Objects and must prevent duplicate operational roles.

**Fields and features to set up:**

| Field or feature | What to set up |
|---|---|
| SQE | Create a standard Supplier Management Role named SQE under Internal Users. Set Allow Supplier-Specific Name? to No. The generated role can accept multiple eligible internal users. |
| SQA Eng. Group Leader | Create a standard Supplier Management Role with this name under Internal Users. Set Allow Supplier-Specific Name? to No. Use the generated role for the group leader assignment. |
| SQE template assignment | For each supplied Supplier Profile Template, configure an active Supplier Template Role Assignment for SQE with the supplied Mandatory? value. Use one assignment per template and library role. |
| SQA Eng. Group Leader template assignment | For each supplied Supplier Profile Template, configure an active Supplier Template Role Assignment for SQA Eng. Group Leader with the supplied Mandatory? value. Use one assignment per template and library role. |

**Build instructions:**

1. For an applicable Supplier Parent Company or Supplier Facility, require an active Supplier Profile Template with both active assignments before accepting the first save. Keep the shared field generally optional outside this intake rule.
2. Run role generation after the first successful save via the supplied post-create binding. For each active assignment, create the role only if the exact Supplier Abstract and Supplier Management Role pair has no match. Link the originating assignment and copy Mandatory?. Use the existing Name and Assignment Status calculation and leave Members empty. Guard against duplicate or ambiguous matches.
3. Keep role generation independent of the OOTB supplier workflows. On generation failure, retain the supplier Record and locked template and use existing support handling. Retain assignment-level synchronization that preserves Members on existing roles.

**How to check the result:**

- Both supplier types create the two roles on the exact saved Record. A save without an eligible template is rejected before creation. Repeating generation cannot create duplicate roles.
- The generated roles start empty, retain the template assignment, and exist when the legacy workflow is unavailable.

**Information needed for this task:** IN-04: Supply the eligible template list, Mandatory? setting for each assignment and the supported pre-save validation and post-create generation bindings.

**Specification references:** [ADR-141](../../adrs/ADR-141-adapt-srm-supplier-profiles-to-the-sia-supplier-master.md) [Engineering roles](supplier-profile-technical-specification.md#52-template-generated-engineering-roles) [Supplier Profile Template generation](supplier-profile-template-logical-model.md#post-create-generation) [Supplier Management Role](supplier-management-role-logical-model.md)

**Assumptions and open questions:** A hard one-member rule for SQA Eng. Group Leader remains a business decision.

### IMP-06 — Lay out both supplier forms

**Task ID:** IMP-06

**Title:** Lay out both supplier forms

**Category:** Form configuration

**Objective:** Give users the same supplier details, template placement and three address panels on company and facility forms.

**Detailed scope:** Arrange the new and reused controls on desktop and mobile create, detail and edit views. Provide the Related Records section for the saved-form grids.

**Deliverable:** Updated Supplier Parent Company and Supplier Facility layouts with a creation-only template selector and saved Related Records section.

**Work needed first:** IMP-01, IMP-02, IMP-04

**What is waiting:** Ready when earlier tasks provide the profile and address fields.

**Recommended implementer role:** Consultant

**Recommended reviewer/approver role:** Senior Consultant (separate build reviewer)

**Why this role is recommended:** The work combines equivalent controls across two forms and their desktop and mobile variants.

What the earlier tasks provide: The recaptioned Supplier Segment dropdown and its stored field binding. Region, Overview and the optional warranty and alternate address text fields. The six address geography fields and their independent selectors.

**Fields and features to set up:**

| Field or feature | What to set up |
|---|---|
| Supplier Profile Template | Place immediately after Supplier Segment and before Address on both forms. Permit authorized selection of an active template on Create. Display the saved name read-only in the same position on detail and edit after the first save, including a read-only blank when no template is stored. |
| Address panel | Order Street (caption Address), City, Country, State/Province and Postal Code (caption Zip Code). Keep Street required at 100 characters, City required at 50 and Postal Code optional Text up to 20. |
| Warranty Address panel | Order Warranty Street, Warranty City, Warranty Country, Warranty State/Province, Warranty Zip Code and Warranty Return Instructions. |
| Alternate Address panel | Order Alternate Street, Alternate City, Alternate Country, Alternate State/Province, Alternate Zip Code and Alternate Address Instructions. |
| Related Records section | Place below the address and contact fields on saved detail and edit views for both Objects. Show the section after first save. |

**Changes to the existing setup:**

| Existing field or screen | What needs to change |
|---|---|
| Supplier Parent Company and Supplier Facility form layouts | The export groups address and contact controls in Address & Contact Details. Configure Address, Warranty Address and Alternate Address as separate ix:Panel sections on desktop and mobile. Keep each existing contact field in the contact area. |

**Build instructions:**

1. Bind Region as editable for authorized profile maintainers in the supplier details area and use the inherited Overview and Supplier Segment controls. Apply the same layout to the applicable desktop and mobile variants.

**How to check the result:**

- The authorized Create user sees the template after Supplier Segment, all three address panels and independently filtered subdivisions. After the first save, the template is read-only and the Related Records section is available.

**Information needed for this task:** None

**Specification references:** [ADR-141](../../adrs/ADR-141-adapt-srm-supplier-profiles-to-the-sia-supplier-master.md) [Supplier form layout](supplier-profile-technical-specification.md#51-supplier-forms-and-geography) [SRM package evidence](../../ootb-srm-baseline-model/README.md)

**Assumptions and open questions:** None

### IMP-07 — Show the six related-record grids

**Task ID:** IMP-07

**Title:** Show the six related-record grids

**Category:** Related-record form configuration

**Objective:** Give users access to authorized related records for the exact company or facility they are viewing.

**Detailed scope:** Add Tasks, Roles, Contacts, Surveys, Scorecards and NCRs in that order to both saved forms, using existing links and filtered related-record inventories.

**Deliverable:** Six ordered grids with exact supplier scope and authorized links on desktop and mobile forms.

**Work needed first:** IMP-06

**What is waiting:** Waiting for the supplied related-record bindings and access behavior for each grid. The layout section is provided by the earlier form task.

**Recommended implementer role:** Senior Consultant

**Recommended reviewer/approver role:** Senior Consultant (separate build reviewer)

**Why this role is recommended:** The six grids span components with different record and workflow visibility requirements. The implementer must preserve those restrictions while exposing supplier-context links.

What the earlier tasks provide: The saved Related Records section on both supplier forms and their desktop and mobile variants.

**Fields and features to set up:**

| Field or feature | What to set up |
|---|---|
| Tasks | Show concrete Supplier Task Records with inherited Supplier equal to the current Supplier Abstract. Open the permitted Task form. |
| Roles | Show Supplier Specific Role Records whose Supplier Abstract equals the current Record. Open the authorized role form for membership and assignment status. Respect internal and supplier-user role access. |
| Contacts | Show the existing SupContacts association restricted to Owning Supplier Entity equal to the current Record. Open authorized contact details. Keep ownership and map updates under the contact request and maintenance processes. |
| Surveys | Show concrete Supplier Survey Records with inherited Supplier equal to the current Supplier Abstract. Open the permitted Survey form and apply its campaign and workflow visibility. |
| Scorecards | Show the Scorecards inverse from Supplier Scorecard.Supplier. For supplier users, require that group’s current View to the exact supplier and Published termination. Open the authorized supplier-context detail link. |
| NCRs | Show the SupplierNCRs inverse of Supplier Nonconformance Base.Supplier. Filter to the Supplier Nonconformance branch and apply release, classification and record-access rules. Open the authorized NCR detail. |

**Build instructions:**

1. Use filtered inventories for Tasks, Roles and Surveys. Use the named existing associations for Contacts, Scorecards and NCRs. Bind all queries to the saved record identity and show each grid in its documented order.
2. Keep profile grids for navigation. Configure authorized detail links so actions run through the owning component and so permissions apply to both the list and the opened Record.

**How to check the result:**

- Both saved forms show all six grids for an authorized maintainer. A company and a facility each show their own records, and Tasks and Surveys are listed separately.
- Supplier users see only authorized Published scorecards. NCRs restricted by release, classification or record permissions remain inaccessible to unauthorized users through both the grid and direct links.

**Information needed for this task:** IN-05: Supply the embedded desktop and mobile inventory bindings, existing links and permission-filtered detail entry points for the six components. Include the supplier-context Published Scorecards link and SupplierNCRs inverse binding.

**Specification references:** [ADR-141](../../adrs/ADR-141-adapt-srm-supplier-profiles-to-the-sia-supplier-master.md) [Six form grids](supplier-profile-technical-specification.md#513-related-records-grids) [Declaring relationships](supplier-profile-technical-specification.md#31-related-supplier-records-and-configuration)

**Assumptions and open questions:** None

### IMP-08 — Archive the two supplier object workflows

**Task ID:** IMP-08

**Title:** Archive the two supplier object workflows

**Category:** Workflow configuration

**Objective:** Move supplier evaluation and deactivation to their owning processes while retaining legacy workflow history.

**Detailed scope:** Archive the Supplier Parent Company and Supplier Facility workflow definitions, remove their operational controls and retire the dedicated Person Responsible dependencies.

**Deliverable:** Two archived workflow definitions, updated supplier forms and handlers, and available replacement paths.

**Work needed first:** IMP-05

**What is waiting:** Waiting for the replacement entry points, open-instance disposition and supported archive operation. Visibility and handler changes that would remove live process access wait for the same cutover inputs.

**Recommended implementer role:** Senior Consultant

**Recommended reviewer/approver role:** Senior Consultant (separate build reviewer)

**Why this role is recommended:** Archival affects recurrence, open workflow instances and shared handler behavior. The implementer must apply the supplied scope and preserve history.

What the earlier tasks provide: Creation-time role generation that runs without a supplier object Workflow Instance.

**Changes to the existing setup:**

| Existing field or screen | What needs to change |
|---|---|
| Supplier Parent Company workflow (package item 348) | The export has an active recurring Open stage with Submit Evaluation and Deactivate Supplier. After replacement routing is available and open-instance disposition is applied, archive the definition using the agreed native operation so new starts and recurrence cease and history remains available. |
| Supplier Facility workflow (package item 0) | The export has the same active recurring Open stage and two actions on the facility. Apply the agreed open-instance disposition and archive this definition independently. Preserve history. |
| Person Responsible (PersResponsible) | The shared Employee reference is displayed on both supplier forms and some views require it. Hide the control on create, detail and edit and remove its form-level requiredness. Retain the property and stored values for history. |
| Copy Person Responsible to Workflow Person Responsible (package items 35 and 353) | These handlers copy the legacy person into the workflow owner. Disable the confirmed handlers where they serve the archived supplier workflows. |
| Default Person Responsible on Create (package item 466) | This handler defaults the creator when Person Responsible is blank. Retire it for the affected supplier paths after replacement processes are ready. |
| Sync Person Responsible and Due Date when workflow is Closed (package items 345 and 664) | These handlers write legacy ownership and due-date values on workflow closure. Disable or narrow only the confirmed bindings for the archived supplier workflows. |
| Sync Person Responsible and Due Date when workflow is Close (package item 494) | This handler also writes legacy ownership and due-date values on closure. Disable or narrow only the confirmed binding for the archived supplier workflows. |

**Build instructions:**

1. Replace the operational Submit Evaluation route with the supplied evaluation entry point and Deactivate Supplier with Supplier Status Transition. Remove the old buttons and rebind operational reports and control logic that read the old Workflow, WFHelper and Date Closed for these two workflows. Keep historical evidence available.
2. Apply the approved treatment of open instances before archiving both definitions. Disable new starts and recurrence through the supported archive mechanism and preserve access to history under existing permissions.

**How to check the result:**

- New supplier Records can be created, produce their template roles and never start either old workflow. Recurrence produces no new work from the archived definitions.
- Evaluation and status changes open in their designated processes. Both supplier forms hide Person Responsible and retain access to authorized archived history.

**Information needed for this task:** IN-06: Supply the replacement evaluation and Supplier Status Transition entry points, authorized routing, open-instance disposition, archive behavior and confirmed scoped handler bindings.

**Specification references:** [ADR-141](../../adrs/ADR-141-adapt-srm-supplier-profiles-to-the-sia-supplier-master.md) [Supplier workflow cutover](supplier-profile-technical-specification.md#53-archive-both-ootb-supplier-workflows) [Parent workflow baseline](../../ootb-srm-baseline-workflows/supplier-parent-company.md) [Facility workflow baseline](../../ootb-srm-baseline-workflows/supplier-facility.md)

**Assumptions and open questions:** The replacement evaluation workflow identity and the platform treatment of in-flight instances are supplied inputs.

## Work that depends on earlier tasks

An arrow means the later task needs a configuration output from the earlier task.

```mermaid
flowchart TD
  IMP_01["IMP-01 Configure the Supplier Segment hierarchy and dropdown"]
  IMP_02["IMP-02 Configure shared supplier fields and address text"]
  IMP_03["IMP-03 Provide Country and State/Province catalogues"]
  IMP_04["IMP-04 Configure independent address geography and validation"]
  IMP_05["IMP-05 Generate internal engineering roles from the supplier template"]
  IMP_06["IMP-06 Lay out both supplier forms"]
  IMP_07["IMP-07 Show the six related-record grids"]
  IMP_08["IMP-08 Archive the two supplier object workflows"]
  IMP_03 --> IMP_04
  IMP_01 --> IMP_06
  IMP_02 --> IMP_06
  IMP_04 --> IMP_06
  IMP_06 --> IMP_07
  IMP_05 --> IMP_08
```

## Who covers each part of the build

| Part of the build | Responsible task | What happens |
|---|---|---|
| Supplier Segment catalogue fields and presentation | IMP-01 | Adds Code, Active and Sort, recaptions the existing hierarchy and configures the supplier dropdown and survey segment binding. |
| Supplier profile Text fields and search | IMP-02 | Adds the alternate search ID, Region, and eight independent warranty and alternate address text fields. |
| Overview and D&B Number presentation | IMP-02 | Recaptions existing Notes and hides D&B Number from user-facing surfaces. |
| Country and State/Province catalogue targets | IMP-03 | Uses suitable shared Objects and builds only the missing catalogue configuration. |
| Supplier address relationships and rules | IMP-04 | Adds six references and replaces geography selection, save validation and Address calculation bindings. |
| SQE and SQA Eng. Group Leader generation | IMP-05 | Adds the internal roles and assignments and configures the first-save rule and post-create generation. |
| Supplier Parent Company and Supplier Facility form layout | IMP-06 | Arranges template and address panels across both form families and provides the saved Related Records section. |
| Related Records grids | IMP-07 | Adds the six authorized grids, each scoped to the exact supplier. |
| Legacy supplier workflows and ownership automation | IMP-08 | Archives both supplier workflows, redirects their operations and hides Person Responsible. |
| Existing supplier identity and component relationships | Reuse | Use the governed Supplier ID, current company/facility association, supplier roles, template and connected applications as the source of related records. |
| Related application build and replacement process ownership | External | The connected component owners supply their Objects, access and entry points. The status catalogue and replacement evaluation process are supplied to the archive task. |
| Migration and backfill | External | Supplier record import, address parsing and backfill, membership loading, existing catalogue value backfill and legacy status mappings sit outside this build plan. |
