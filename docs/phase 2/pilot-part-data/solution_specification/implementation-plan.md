# Pilot Part Data implementation plan

Draft for configuration review · 2026-11-30.

## Scope and planning basis

Build on the existing Shipping, Receiving and Inspection (SRI) application. At cutover, change its display name (Caption) to Pilot Part Data and publish the three replacement tabs on the same deployed application ID. The plan covers ten new Objects, 77 directly declared fields and five inverse grids, with one owner for each. It follows an engineer-authorized PPAP launch through shipment, receipt, inspection and disposition. The application opens through Pilot Part, New Model Program and Settings.

The approved application name and navigation and draft configuration are recorded in the [solution specification](README.md), [Object definitions](objects.md) and [new-model object model](new-model-object-model.md). The [decision traceability and acceptance examples](verification.md) reconcile nine Pilot ADRs, including superseded ownership and migration decisions.

Seven adjacent configuration exports establish candidate SRM, PPAP, Product Management and NCR identities. The exports contain no dedicated SRI application baseline. Proposed Object and field system names, menu destinations, access mechanisms, cross-Object actions and reporting capability require confirmation in the target tenant. The plan describes proposed work. [Evidence and interface contracts](boundaries.md) · [Security design](security.md)

Release one starts with new live PPAP work and governed master data. The owners retain supplier roles, operational Part and Drawing, checklist publication, PPAP evidence acceptance, optional Safe Launch planning and optional NCR creation. Legacy Pilot records, open or closed legacy PPAP work and prior reusable evidence stay in their governed legacy locations. Optional consumers can be enabled separately when their contracts are available.

## Task summary

| Task Number | Task Category | Task Name | Objective and Detailed Scope | Recommended Implementer |
|---|---|---|---|---|
| IMP-01 | Application and Objects | Create the ten Pilot Objects on the existing application | **Objective:** Give Pilot Records a home in the existing application and establish the security and audit settings used by later assignments.<br><br>**Detailed scope:** Create ten instantiable custom Objects with no inheritance parent. Use native Record identity for references and set up private document sections on the Objects that hold packets or inspection evidence. | Consultant |
| IMP-02 | Reference data | Set up shipment methods and failure dispositions | **Objective:** Give shippers and engineers consistent choices that the reference steward can retire without losing history.<br><br>**Detailed scope:** Build the two catalogue forms and their maintenance inventories. Store stable codes separately from localized names, supply sorted active choices and load the approved initial values. | Senior Associate Consultant |
| IMP-03 | Program setup | Set up the pilot program and the parts expected at each build | **Objective:** Give the responsible engineer one place to see which purchased parts are due for each build and which team will inspect them.<br><br>**Detailed scope:** Add the program and event-part fields, Program Setup and Event Scope views, and the selection rules that keep each part within the chosen model, drawing, facility and PPAP. Preserve historical scope when the engineer stops accepting a part. | Consultant |
| IMP-04 | PPAP connection | Open a pilot from PPAP and close supplier intake | **Objective:** Start one pilot for an engineer's deliberate launch and stop new supplier obligations when its PPAP is approved.<br><br>**Detailed scope:** Set up the Pilot side of Launch Pilot Program and Close Intake. Retain the original launch token, recover partial launches, and make a program available for shipment only when its event and part selections are complete. | Senior Consultant |
| IMP-05 | Supplier shipping | Let suppliers submit a consignment and notify the receiving leads | **Objective:** Let an authorized supplier declare several event-specific parts in one physical shipment and deliver the relevant lines to each receiving lead.<br><br>**Detailed scope:** Set up the shipment header, supplier declaration fields, private line packets, supplier-safe part selection and submission workflow. Each line stays with its supplier draft until the header is submitted. | Senior Consultant |
| IMP-06 | Receiving and assignment | Confirm what arrived and assign each inspection | **Objective:** Give the receiving lead a traceable way to confirm actual counts, resolve discrepancies and issue one inspection assignment per eligible line.<br><br>**Detailed scope:** Complete the line workflow, Receiving Queue and Receipt form. Carry the assigned employee and target to the original request, and support audited reassignment and due-date changes while work is open. | Senior Consultant |
| IMP-07 | Objects and workflow stages | Set up inspection requests, physical units and point results | **Objective:** Give each inspection its own assignment and retain a separate answer for every released point on every physical unit.<br><br>**Detailed scope:** Add the fields and related lists to Inspection Request, Unit Inspection and Attribute Result. Create the two working workflow stages so receiving can issue an assignment and the inspector screens can distinguish work in progress. | Consultant |
| IMP-08 | Workflow and automation | Generate and complete the assigned unit inspections | **Objective:** Create exactly the units to inspect with the right released instructions and close the request only when all applicable evidence is complete.<br><br>**Detailed scope:** Build Begin Inspection, Record All Units Excluded and Complete Inspection on Inspection Request. Create or recover the same unit and point Records on a repeated start. Preserve version, evidence and actual outcomes on completion and keep the physical identity of units measured again after rework. | Senior Consultant |
| IMP-09 | Forms and automation | Enter and assess measurements by unit or by attribute | **Objective:** Let the responsible inspector record a result once and see the same saved value in either entry layout, including on a connected phone.<br><br>**Detailed scope:** Build Assigned Work, Inspection Entry, Unit Detail and Point Entry for connected internal use. Bind both entry layouts to one server-side Save Answer action and use the released point definition to determine how the answer is entered and assessed. | Senior Consultant |
| IMP-10 | Fields, forms and workflow stages | Build the failure case and its working forms | **Objective:** Give inspectors, engineers and released supplier contacts an appropriate view of one discrepant condition on one pilot line.<br><br>**Detailed scope:** Configure the twelve fields and one related-results grid on Pilot Inspection Failure. Build the internal and supplier forms, the three working stages and the two terminal outcomes used by the failure actions. | Senior Associate Consultant |
| IMP-11 | Failure review and supplier release | Group inspection findings and route the engineer’s decision | **Objective:** Give the responsible engineer a single case for each condition and control when its supplier first sees it.<br><br>**Detailed scope:** Add Open or Link Failure on internal point and unit entry. Configure initial engineer assignment, Close Internally and Release to Supplier. Restrict grouping to eligible findings on one line and require a recorded basis before closing or releasing a case. | Senior Consultant |
| IMP-12 | Supplier response and replacement | Collect supplier responses and issue replacement shipments | **Objective:** Let the released supplier answer the engineer and place replacement parts in the correct physical consignment while preserving the original failure and delivery.<br><br>**Detailed scope:** Configure Submit Response and Return for Clarification. Apply the released response depth, protect previous rounds and issue or resume a draft replacement line for its original event and failure. Handle distinct dispatches in the same shipment and keep control of additional physical returns with the engineer. | Senior Consultant |
| IMP-13 | Reinspection and failure closure | Issue same-unit reinspection and verify the disposition | **Objective:** Give the engineer traceable evidence that rework or replacement resolved the condition before closing its case.<br><br>**Detailed scope:** Configure Authorize Internal Rework, Issue Reinspection and Close Verified. Keep each rework attempt tied to its affected physical units and original checklist. For replacement, require the new delivery, receipt, inspection and finding outcomes. Provide a Pilot-side NCR entry only if its owner supplies an approved interface. | Senior Consultant |
| IMP-14 | Integration | Connect shared inspections to PPAP evidence and Safe Launch | **Objective:** Allow an authorized PPAP sample or Safe Launch request to use the shared inspection and let PPAP consume completed, versioned evidence.<br><br>**Detailed scope:** Add the optional PPAP sample and Safe Launch request entry points, the completed-result handoff to the PPAP Inspection Result Link and access-controlled history for Safe Launch handover. Bind each connection only when its source, permissions and evidence contract are supplied. | Senior Consultant |
| IMP-15 | Access administration | Define the six Pilot Groups and Rights | **Objective:** Give each Pilot role the minimum reusable Right for its work.<br><br>**Detailed scope:** Create the six Employee Groups and their named Rights. Grant direct catalogue access by role and reserve operational access for authorized Records and workflow actions. | Consultant |
| IMP-16 | Record and field security | Enforce supplier, program and assignment access | **Objective:** Limit Records, actions and files to the supplier, program and work each person is authorized to see.<br><br>**Detailed scope:** Bind the six Pilot Rights to Record, field and stage permissions. Apply current entity and classification together on each line, enforce assignment and release where needed, and reconcile access when a manager hands a program over. | Senior Consultant |
| IMP-17 | Reporting and inventories | Build Event Readiness and Part Inspection History | **Objective:** Show engineers what is still due for a build and let authorized readers trace a part’s results to their source.<br><br>**Detailed scope:** Build Event Readiness from enabled event-part selections and Part Inspection History from Operational Part. Apply access before calculating measures and separate originals, rework and replacement. | Senior Consultant |
| IMP-18 | Application navigation | Rename the application to Pilot Part Data and replace its tabs | **Objective:** Let each role find Pilot Part Data by name and open its authorized work from the three approved tabs.<br><br>**Detailed scope:** At cutover, change the existing Shipping, Receiving and Inspection application’s Caption to Pilot Part Data on its deployed ID. Replace every pre-existing tab with Pilot Part, New Model Program and Settings in that order. Route the eight destinations by role. | Consultant |

## External inputs and constraints

Each item names a decision or site detail supplied by an owner. The affected assignment identifies which part can proceed and which operation must wait.

- **IN-01 — Existing SRI configuration:** The application owner supplies the deployed ID and current System Name for Shipping, Receiving and Inspection, its full legacy tab list with IDs, the target release and cleared Object and field system names. The same application ID identifies the host during setup and the application to rename at cutover.
- **IN-02 — Supply, Part and PPAP identities:** SRM, Product Management, Integration and PPAP supply the actual supplier/facility/depot and contact relationships, operational Part, drawing revision, model, PPAP Part, event and event-link identities. PPAP supplies the launch and acknowledgement interface. Integration owns governed active/in-development part intake and replay.
- **IN-03 — Program authority and intake decisions:** SIA engineering and PPAP specify fallback and reassignment authority, event-date changes, overlapping program selection, and what happens to draft, in-transit, received and replacement lines at approval or cancellation. Approval ends new supplier obligations.
- **IN-04 — Released instructions and evaluation:** Product Management and engineering supply the immutable checklist version and applicable typed point/option identities, units, images, part/drawing/purpose matching, numeric precision, boundary inclusion and evaluation rules.
- **IN-05 — Shipping, receipt and assignment policy:** Receiving and inspection leads supply approved methods and tracking conventions, packet requirements, team/assignee rules, overage, shortage, damage, nonreceipt and adjustment or exclusion policy.
- **IN-06 — Consistent writes and recovery:** The platform and integration owners supply supported uniqueness, transaction, concurrency, repeat-operation keys, partial-write reconciliation and operational import restrictions for actions that affect several Records.
- **IN-07 — Access and attachment controls:** SRM and site security supply current entity and classification memberships, permitted assignees and supervisors, exact permission masks, field/file controls, revocation and safe reclassification for direct access and retained history.
- **IN-08 — Failure and return policy:** Engineering and SIA Quality supply grouping and response rules, disposition and verification authority, correction policy and allocation for split returns or shared physical units when two cases concern the same part.
- **IN-09 — Specialist result and optional consumers:** PPAP supplies the result-link identity, review status, evidence retention and required-element gate. Safe Launch and NCR owners supply authorized optional context, handover or source links where those connections will be enabled.
- **IN-10 — Device and reporting capability:** Site, inspection and reporting owners supply supported browsers, private-file and upload limits, reporting joins and distinct counts, and acceptable response times on representative devices and networks.

## Detailed configuration tasks

### IMP-01 — Create the ten Pilot Objects on the existing application

**Task ID:** IMP-01

**Title:** Create the ten Pilot Objects on the existing application

**Category:** Application and Objects

**Objective:** Give Pilot Records a home in the existing application and establish the security and audit settings used by later assignments.

**Detailed scope:** Create ten instantiable custom Objects with no inheritance parent. Use native Record identity for references and set up private document sections on the Objects that hold packets or inspection evidence.

**Deliverable:** Ten named Objects with audit and Object security enabled on the deployed application that will be displayed as Pilot Part Data.

**Work needed first:** None

**What is waiting:** Object creation requires the deployed application identity and clearance of proposed Object names. Audience-dependent file access requires the site’s private-document controls.

**Recommended implementer role:** Consultant

**Recommended reviewer/approver role:** Senior Consultant acting as build approver

**Why this role is recommended:** A Consultant can configure the Objects and verify the consequences of record-level security, private files and audit across shared and internal records.

**Fields and features to set up:**

| Field or feature | What to set up |
|---|---|
| Pilot Part Program | Create PilotPartProgram for one intentional PPAP launch. Enable Object security and audit. Set Inheritance Parent to None and make the Object instantiable. |
| Pilot Event Part | Create PilotEventPart for one eligible part in an enabled event. Enable Object security and audit. Set Inheritance Parent to None and make the Object instantiable. |
| Pilot Shipment | Create PilotShipment for one physical consignment. Enable Object security and audit. Set Inheritance Parent to None and make the Object instantiable. |
| Pilot Part Data Log | Create PilotPartDataLog for one part and event context within a consignment. Enable Object security and audit. Set Inheritance Parent to None and make the Object instantiable. |
| Inspection Request | Create InspectionRequest for one original inspection or reinspection. Enable Object security and audit. Set Inheritance Parent to None and make the Object instantiable. |
| Unit Inspection | Create UnitInspection for one physical unit in a request. Enable Object security and audit. Set Inheritance Parent to None and make the Object instantiable. |
| Attribute Result | Create AttributeResult for one released inspection point on one unit. Enable Object security and audit. Set Inheritance Parent to None and make the Object instantiable. |
| Pilot Inspection Failure | Create PilotInspectionFailure for one discrepant condition on one pilot line. Enable Object security and audit. Set Inheritance Parent to None and make the Object instantiable. |
| Pilot Shipment Method | Create PilotShipmentMethod for one governed shipping choice. Enable Object security and audit. Set Inheritance Parent to None and make the Object instantiable. |
| Pilot Disposition | Create PilotDisposition for one governed engineering direction. Enable Object security and audit. Set Inheritance Parent to None and make the Object instantiable. |

**Build instructions:**

1. Use the existing application identity. Use stable native Record IDs for cross-Object references. Use a native Record number for an internal display label where the host supports one.
2. Enable multiple private documents on Pilot Part Data Log for supplier packets, Unit Inspection for internal unit evidence, and Attribute Result for internal point evidence. Configure private documents on Pilot Inspection Failure for supplier-cleared attachments and response evidence only. Bind external release to verified audience controls. Keep internal inspection files with their internal owners.
3. Audit governed edits, changes to selections and the outcomes of workflow actions. Preserve the initiating user and the earlier value in the available native history.

**How to check the result:**

- Before cutover, the ten named Objects belong to the deployed Shipping, Receiving and Inspection application ID. Each permits instances and has a distinct native identity.
- On a representative governed edit the audit trail shows the change. A shipment packet is owned by its line, and attaching internal point evidence leaves the failure’s supplier-facing document list empty.

**Information needed for this task:** IN-01: Supply the deployed Shipping, Receiving and Inspection application identity and the cleared Object names so the ten new Objects bind to the correct host. IN-07: Supply the supported private-document ownership and download checks used to separate supplier-cleared files from internal evidence.

**Specification references:** [Object inventory](README.md#inventory) [Object settings and private documents](objects.md) [File audiences](security.md#4-protected-surfaces-and-dependencies) [Application identity and target name](README.md#application-and-navigation)

**Assumptions and open questions:** System names are proposed. Private attachments requiring different audiences need separate ownership or a verified file-level boundary.

### IMP-02 — Set up shipment methods and failure dispositions

**Task ID:** IMP-02

**Title:** Set up shipment methods and failure dispositions

**Category:** Reference data

**Objective:** Give shippers and engineers consistent choices that the reference steward can retire without losing history.

**Detailed scope:** Build the two catalogue forms and their maintenance inventories. Store stable codes separately from localized names, supply sorted active choices and load the approved initial values.

**Deliverable:** Shipment Methods and Dispositions inventories with steward-editable values and selectors for operational forms.

**Work needed first:** IMP-01

**What is waiting:** Field and inventory setup can proceed once the two Objects exist. Loading the shipping methods and enabling dispositions depend on the owners’ choices.

**Recommended implementer role:** Senior Associate Consultant

**Recommended reviewer/approver role:** Consultant acting as build approver

**Why this role is recommended:** The two catalogues use standard fields, inventories and selectors. Their stable codes drive downstream actions.

What the earlier tasks provide: Pilot Shipment Method and Pilot Disposition exist with audit, native Record identity and Object security.

**Fields and features to set up:**

| Field or feature | What to set up |
|---|---|
| Pilot Shipment Method · Code | Create SRIMTHCode as required unique Text, 100 characters, no default and non-localizable. Validate uniqueness on import and lock the stable code after first use. |
| Pilot Shipment Method · Name | Create SRIMTHName as required localizable Text, 255 characters, no default. Set this as the display field on Pilot Shipment Method. |
| Pilot Shipment Method · Active? | Create SRIMTHActive as required Yes/No with default TRUE. Setting it to FALSE removes the option from new selections while existing references retain the value. |
| Pilot Shipment Method · Sort | Create SRIMTHSort as optional Float with default NULL. Order the selector by Sort then Code. |
| Pilot Disposition · Code | Create SRIDSPCode as required unique Text, 100 characters, no default and non-localizable. Validate uniqueness on import and lock the stable code after first use. |
| Pilot Disposition · Name | Create SRIDSPName as required localizable Text, 255 characters, no default. Set this as the display field on Pilot Disposition. |
| Pilot Disposition · Active? | Create SRIDSPActive as required Yes/No with default TRUE. Setting it to FALSE removes the option from new selections while existing references retain the value. |
| Pilot Disposition · Sort | Create SRIDSPSort as optional Float with default NULL. Order the selector by Sort then Code. |
| Shipment Methods inventory | Build the steward maintenance form and inventory showing Code, localized Name, Active? and Sort. Supply approved active options to shipment entry. |
| Dispositions inventory | Build the steward maintenance form and inventory showing Code, localized Name, Active? and Sort. Supply active directions to engineering review. |

**Build instructions:**

1. On approval, load the shipping candidates with their Code, Name and Sort values. Use FEDEX / FedEx / 10, UPS / UPS / 20, HAND_CARRY / Hand carry / 30 and MILK_RUN / Milk run / 40. Set Active? to TRUE for each approved option. Tracking remains required for each method.
2. Load the approved disposition directions USE_AS_IS / Use as-is / 10, REWORK / Rework / 20 and REPLACEMENT / Replacement / 30. Set Active? to TRUE. Use these stable codes as the values consumed by the engineering workflow when a display name changes.

**How to check the result:**

- A retired option disappears from new selections and continues to display on historical Records. Duplicate codes fail on entry and import.
- A steward can maintain both catalogues. A name change leaves the engineering direction’s stored code intact, and the active options display in Sort then Code order.

**Information needed for this task:** IN-05: SIA supplies its approved carrier and non-carrier list before any candidate shipping method is loaded. IN-08: Engineering approves initial disposition directions and the closure or verification rule for any additional direction before activation.

**Specification references:** [Shipment methods](objects.md#method) [Dispositions](objects.md#disposition) [Direct Object permissions](security.md#2-direct-object-permissions)

**Assumptions and open questions:** Both lists are proposed local catalogues. Reuse of a shared list would require equivalent codes, retirement and visibility.

### IMP-03 — Set up the pilot program and the parts expected at each build

**Task ID:** IMP-03

**Title:** Set up the pilot program and the parts expected at each build

**Category:** Program setup

**Objective:** Give the responsible engineer one place to see which purchased parts are due for each build and which team will inspect them.

**Detailed scope:** Add the program and event-part fields, Program Setup and Event Scope views, and the selection rules that keep each part within the chosen model, drawing, facility and PPAP. Preserve historical scope when the engineer stops accepting a part.

**Deliverable:** Program Setup and Event Scope views with ten new fields and controlled choices for engineers.

**Work needed first:** IMP-01

**What is waiting:** Partly waiting. The fields, layout and historical controls can be configured using their proposed names. The external selectors need confirmed PPAP and checklist identities. Delegate selection and overlapping program choices need the approved business rules.

**Recommended implementer role:** Consultant

**Recommended reviewer/approver role:** Product Build Manager (Senior Consultant)

**Why this role is recommended:** The engineer's selections combine two applications and determine which parts a supplier may ship. Incorrect filtering could send work to the wrong team or checklist.

What the earlier tasks provide: The existing application already contains the audited Pilot Part Program and Pilot Event Part Objects needed for Program Setup. It will appear as Pilot Part Data at cutover.

**Fields and features to set up:**

| Field or feature | What to set up |
|---|---|
| Pilot Part Program · PPAP (SRIPRGPPAP) | Create a required many-to-one link to PPAP. Set it from the calling PPAP when the program is created, make it read only, and leave its reverse link disabled. |
| Pilot Part Program · Launch Token (SRIPRGLaunchToken) | Create required Text, up to 255 characters, unique across programs. Only the launch operation sets the original PPAP launch token. Keep it read only and unchanged throughout the life of the program. |
| Pilot Part Program · Engineer (SRIPRGEngineer) | Create a required many-to-one Employee link with its reverse link disabled. At launch copy PPAP.Project Owner if currently eligible. Allow an authorized new-model lead to choose an eligible delegate or formally reassign the program. Retain both former and new engineers in audit history. A first-time, absent or vacant owner requires an explicit selection before opening intake. |
| Pilot Part Program · Inspection Team (SRIPRGInspectionTeam) | Create a required many-to-one Employee Group link with its reverse link disabled and no default. Let the program engineer select the designated internal inspection team. Use current membership when the lead or inspector acts and preserve past assignments. |
| Pilot Part Program · Team Lead (SRIPRGTeamLead) | Create a required many-to-one Employee link with its reverse link disabled and no default. Limit the engineer's choices to current leads eligible for Inspection Team. Record an explicit authorized delegation in audit history. Send receipt work to the current lead for that program's lines. |
| Pilot Part Program · Accepting Shipments? (SRIPRGAcceptingShipments) | Create required Yes/No with default FALSE. Display it read only. The successful program-opening operation sets TRUE and Close Intake sets FALSE. Visibility reclassification alone cannot change it. PPAP approval stops new obligations even if this field still shows TRUE. |
| Pilot Event Part · Event Context (SRIEVPEventContext) | Create a required many-to-one link to PPAP Pilot Program Link and disable its reverse link. Use the event link returned by PPAP for this launch. Allow the engineer to select only within that program's authorized launch. Lock the link after first use. Its Record identifies the exact PPAP, program and build event. |
| Pilot Event Part · PPAP Part (SRIEVPPPAPPart) | Create a required many-to-one link to PPAP Part with its reverse link disabled. Let the engineer choose from PPAP.Parts for the same PPAP as Event Context. Require the included part, drawing and facility to match. Use PPAP Part.Part for the Operational Part. Make the combination of Event Context and PPAP Part unique. Lock it after use. |
| Pilot Event Part · Working Checklist (SRIEVPWorkingChecklist) | Create a required many-to-one link to the Product Management working inspection specification and disable its reverse link. The engineer selects an existing working checklist or requests a governed copy in Product Management. Require matching pilot purpose, part, drawing, model and lifecycle. Save the stable working identity across events. Audit changes for unused scope. The inspection selects its released version when work begins. |
| Pilot Event Part · Enabled? (SRIEVPEnabled) | Create required Yes/No with default TRUE. Allow the engineer to withdraw an unused selection or stop future shipments. Exclude FALSE from new choices, retain all earlier links and keep withdrawals distinguishable in event readiness. |

**Build instructions:**

1. Create Program Setup for the program engineer as the destination for New Model Program. Show the linked PPAP, supplier facility, drawing revision and model read only. Show the accountable Engineer, Inspection Team and Team Lead, and list eligible event parts by their Event Context. Add an internal Open working checklist link on each part row. Open the linked Product Management working specification only for a user entitled to see it.
2. Create Event Scope grouped by program and external PPAP Build Event. Display the event dates, facility, checklist release state, PPAP Part.Part Number and Part Description. Provide a separate authorized link to Operational Part. Reuse the PPAP-owned event link and the included PPAP Part as the selections.
3. Apply the program and part filters on the forms and enforce them again on server-side changes. Reject in-house or unrelated parts, a part from another PPAP on the same drawing, an event from another model, or an ambiguous source match. When a used event or part identity changes, retire the old selection and create a new one. Prevent edits that would reinterpret past shipments. If two open programs cover the same PPAP, event and part, require the approved rule for selecting the exact program. Leave an ambiguous choice unavailable to the supplier.

**How to check the result:**

- An engineer setting up two builds on one PPAP can give each build its own included parts and see an expected part before any shipment exists. Re-selecting the same PPAP Part for the same Event Context is rejected.
- A part from a different PPAP on the same drawing and an event from another model are rejected on both the form and a direct update. Disabling a used selection removes it from future choices while earlier shipment lines still show it.
- The working checklist opens for an authorized engineer. A later publication leaves the saved working identity and completed inspections intact. Reclassifying the program leaves its accountable engineer and intake flag intact.

**Information needed for this task:** IN-02: Supply the deployed PPAP, PPAP Pilot Program Link, PPAP Part, drawing, model, facility and Operational Part identities and relationships used by the engineer's selectors. IN-03: Supply the authorized delegate or reassignment role, current team and lead eligibility rules, and the rule for overlapping open programs covering the same PPAP, build event and part. IN-04: Supply the Product Management working specification and its release-status and authorization fields so the engineer can select the correct checklist.

**Specification references:** [Program and Event Scope configuration](objects.md#program) [Event-part fields and selectors](objects.md#event-part) [PPAP launch, part and checklist interfaces](boundaries.md#contracts-with-other-owners) [Launch and scope acceptance](verification.md#at-01)

**Assumptions and open questions:** None

### IMP-04 — Open a pilot from PPAP and close supplier intake

**Task ID:** IMP-04

**Title:** Open a pilot from PPAP and close supplier intake

**Category:** PPAP connection

**Objective:** Start one pilot for an engineer's deliberate launch and stop new supplier obligations when its PPAP is approved.

**Detailed scope:** Set up the Pilot side of Launch Pilot Program and Close Intake. Retain the original launch token, recover partial launches, and make a program available for shipment only when its event and part selections are complete.

**Deliverable:** A Pilot launch operation that returns a stable program identity to PPAP, an intake eligibility check and an audited Close Intake action.

**Work needed first:** IMP-03

**What is waiting:** Partly waiting. Configure the engineer's eligibility and intake rules. Connecting the PPAP call, saving partial work safely, choosing delegates and resolving in-flight work need the supplied information below.

**Recommended implementer role:** Senior Consultant

**Recommended reviewer/approver role:** Product Build Manager (Senior Consultant)

**Why this role is recommended:** One action crosses two applications. Concurrent retries must recover the same program and event selections, and a PPAP approval must stop a supplier obligation even when the screen was opened earlier.

What the earlier tasks provide: The program's unique Launch Token, PPAP, accountable Engineer, Inspection Team, Team Lead and Accepting Shipments? fields, plus the scoped event-part selections and Working Checklist, can receive the launch.

**Build instructions:**

1. Configure the proposed Pilot-side launch operation called by PPAP's Launch Pilot Program action. Accept the original launch token, PPAP identity, drawing and revision, facility, model, engineer, and the exact selected build events and included PPAP Parts. Take team, lead and working checklist choices from Program Setup. Validate the acting engineer before writing. Require an open new-model PPAP (PPAP.Type.Code = NEW_MODEL), a current eligible engineer or approved delegate, one or more distinct build events of that PPAP's model, and applicable purchased parts within both drawing and PPAP scope. If the PPAP has no usable engineer, retain the unresolved launch with the owner authorized to appoint one. Prevent unowned work from being issued.
2. Create or resume Pilot Part Program by the original Launch Token. Set PPAP, Engineer, Inspection Team and Team Lead from the validated values and keep Accepting Shipments? FALSE during setup. Return the same program identity for repeated or simultaneous delivery of the same selection. If the token is reused with different selections, stop and retain the earlier program for reconciliation. A later deliberate launch uses a different token.
3. After PPAP acknowledges each PPAP Pilot Program Link for the same PPAP, program and selected event, create only its missing Pilot Event Part Records for the selected PPAP Parts. Save the acknowledged Event Context, eligible PPAP Part, matching Working Checklist and Enabled? TRUE. On a missing acknowledgement keep the program closed, recover the original launch and fill only its missing associations. Enable intake only when the complete requested set, team and checklist release conditions are reconciled. Record later deliberate changes to setup in audit history.
4. At program opening, verify the PPAP is still open and has no Approved At value before setting Accepting Shipments? TRUE. Configure the server-side check for supplier selectors, Submit Shipment, replacement release and dispatch initiation. To expose a choice or accept new work, require an enabled event part, Accepting Shipments? TRUE and an eligible, open PPAP with no Approved At value. Read approval again on commit and retry. Approval immediately stops new submissions and replacements for that PPAP even if its local flag is still TRUE. Preserve permission to complete existing SIA work.
5. Add Close Intake for the authorized program engineer. Set Accepting Shipments? FALSE and use native audit to retain the engineer's decision on each outstanding draft, in-transit or received shipment, open failure and verification item. Preserve previous release, inspection, assignment and failure history. Apply the approved internal handling for open cases and cancellations when supplied. Keep automatic closure disabled pending that decision.

**How to check the result:**

- Launching once for two distinct events, losing the acknowledgement after the first association and retrying returns one program and completes just the missing event and its selected parts. During partial setup no supplier can select the program's parts.
- A drawing release and initial PPAP review alone create no program, request or units. A second, deliberately different launch token can create another program on the same PPAP. A running-change PPAP, an event from a different model, an ineligible engineer and incompatible selections on a reused token cannot open a program.
- Approving one PPAP while a supplier draft is open prevents submitting that PPAP's line and initiating another replacement. Existing internal inspections remain available to their assigned users. Close Intake preserves the separate dispositions for work already under way.

**Information needed for this task:** IN-02: Supply the deployed PPAP launch and acknowledgement operations, PPAP approval indicator and identities for PPAP, included parts and model build events. PPAP must create or resume its event links for the returned program. IN-03: Supply the fallback assignment authority, opening policy, treatment of already-started work on approval or cancellation, and the approved handling of overlapping program scope. IN-04: Supply the working checklist and release lookup for matching pilot purpose, part, model, drawing and lifecycle when opening intake. IN-06: Supply the supported method for saving and resuming one program per launch token and event parts per acknowledged event, including concurrent attempts and an uncertain PPAP acknowledgement.

**Specification references:** [Program launch and closure rules](objects.md#program) [PPAP-owned event associations](../../ppap/solution_specification/ppap-target-field-contract.md#48-ppap-pilot-program-link) [Pilot intake and cutoff cases](verification.md#at-10)

**Assumptions and open questions:** None

### IMP-05 — Let suppliers submit a consignment and notify the receiving leads

**Task ID:** IMP-05

**Title:** Let suppliers submit a consignment and notify the receiving leads

**Category:** Supplier shipping

**Objective:** Let an authorized supplier declare several event-specific parts in one physical shipment and deliver the relevant lines to each receiving lead.

**Detailed scope:** Set up the shipment header, supplier declaration fields, private line packets, supplier-safe part selection and submission workflow. Each line stays with its supplier draft until the header is submitted.

**Deliverable:** A Supplier Consignment form, draft and submitted header stages, saved part declarations, and a handoff that creates one receiving responsibility per submitted line.

**Work needed first:** IMP-02, IMP-04

**What is waiting:** Partly waiting. The fields, form and draft stages can be built. Activating supplier selection, submission, file handling and receiving notices needs the confirmed supplier, receipt and site controls below.

**Recommended implementer role:** Senior Consultant

**Recommended reviewer/approver role:** Product Build Manager (Senior Consultant)

**Why this role is recommended:** One shipment can span several teams and supplier permissions. The implementer must preserve separate line entitlements, validate the whole submission and recover a missing acknowledgement or notice without issuing other work.

What the earlier tasks provide: The Pilot Shipment Method list supplies the active selectable methods and preserves retired selections. Working intake rules identify which PPAP, program and event-part choices can receive shipments and reject new obligations at PPAP approval.

**Fields and features to set up:**

| Field or feature | What to set up |
|---|---|
| Pilot Shipment · Shipping Entity (SRISHPShippingEntity) | Create a required many-to-one link to SRM Supplier Abstract with its reverse link disabled. Default to the current supplier’s authorized shipping entity. Offer a choice among the facilities and depots the user can represent if there is more than one. Lock the entity after the first line is saved. Check its governed relationship to the manufacturing facility and applicable shipping depots for every line. |
| Pilot Shipment · Submitted By (SRISHPSubmittedBy) | Create a many-to-one link to the authenticated supplier user identity with its reverse link disabled. Leave blank on the draft. Set it to the actual signed-in account on successful Submit Shipment, require it at that point and keep it read only thereafter. Bind the site’s confirmed User or Employee identity and its SRM contact mapping. |
| Pilot Shipment · Creation Token (SRISHPCreationToken) | Create required unique Text, 255 characters, read only. Set it from the stable create action identity when the draft is made. Use the authorized dispatch identity if a failure dispatch creates the draft. A repeat uses the same header. Each later replacement line has its own dispatch identity. |
| Pilot Shipment · Shipment Date (SRISHPShipmentDate) | Create a Date field without a default. Allow a blank draft. The supplier records the dispatch calendar date in the site business calendar. Require it on Submit Shipment and lock it on successful submission. |
| Pilot Shipment · Shipment Method (SRISHPShipmentMethod) | Create a many-to-one link to Pilot Shipment Method with its reverse link disabled and no default. Permit a blank draft, offer only methods with Active? selected for new choices and require a method on Submit Shipment. Lock the saved choice on submission and retain its historical label if it is retired. |
| Pilot Shipment · Tracking Reference (SRISHPTrackingReference) | Create Text, 255 characters, with no default. The supplier can leave it blank in draft. Trim the carrier or trailer reference, require a nonblank value on Submit Shipment and lock it after submission. Permit the same tracking reference on different shipments. |
| Pilot Shipment · Data Logs (SRISHPDataLogs) | Expose the optional one-to-many grid over Pilot Part Data Log.Shipment with no default. List and count only lines available to the viewer. Open the permitted line from its row and offer Add Line on the entitled supplier’s draft. Use the existing declaring link for all navigation and creation. |
| Pilot Part Data Log · Shipment (SRILOGShipment) | Create a required many-to-one link to Pilot Shipment, with Data Logs as its reverse grid. Default to the current consignment when the supplier adds a draft line and make the saved link read only. Permit one ordinary line per shipment and event part with Originating Failure empty. Create a separate header for another physical consignment. Replacements carry their own failure and dispatch identity. |
| Pilot Part Data Log · Event Part (SRILOGEventPart) | Create a required many-to-one link to Pilot Event Part with its reverse link disabled. Default from the eligible purchased part selected within the chosen PPAP and build event. Show supplier-safe labels. Recheck shipping entity, PPAP and enabled scope at each selection, save and submission. Freeze the saved relationship so the exact program, event, part and checklist remain traceable. |
| Pilot Part Data Log · Shipped Quantity (SRILOGShippedQuantity) | Create a Number field restricted to whole units greater than zero, without a default. Allow the supplier to enter it in draft. Require it on Submit Shipment and lock the original declaration on submission. Record a later difference as a receiving discrepancy. |
| Pilot Part Data Log · Originating Failure (SRILOGOriginatingFailure) | Create a many-to-one link to Pilot Inspection Failure with its reverse link disabled. Leave it blank and hidden on ordinary entry. Require it on a replacement line issued from a released failure. The dispatch action copies the exact failure and its Event Part. Keep the link system-set and read only. |
| Pilot Part Data Log · Dispatch Token (SRILOGDispatchToken) | Create Text, 255 characters. Leave it blank on ordinary lines. Require the read-only identity supplied by an authorized replacement dispatch when Originating Failure is populated and enforce uniqueness across populated replacement identities. A repeated dispatch retrieves the original line even when it shares a header. Use the site-supported method that permits multiple blank ordinary lines. |

**Build instructions:**

1. Create a Draft initially assigned to the initiating supplier. Put Shipping Entity, Shipment Date, Shipment Method and Tracking Reference above Data Logs on the Supplier Consignment form, the destination for Pilot Part → Shipments. Permit the entitled supplier to save a partially filled draft. Save a stable draft creation identity before reporting success and recover that header on another attempt. Record only common logistics on a header shared across contexts.
2. On Add Line, offer the supplier-safe PPAP label, then an event belonging to that PPAP, then an included purchased part in an enabled scope. Check the signed-in contact’s authority for the shipping entity, process eligibility, visibility classification, manufacturing facility or approved depot relationship and current PPAP intake at each step and again on save. Confirm before clearing an incompatible unsaved child choice. Reject a changed saved context or a direct write outside scope. Return only permitted labels and file links through these controls. Keep underlying program and event-part records internal. Apply the approved overlap rule supplied by program setup and reject a selection that still points to more than one program.
3. Keep the as-shipped packet in the private documents of its own line. Apply the agreed packet checklist, accepted files and supplier audience. Limit the header grid, counts and downloads to that viewer’s permitted lines. Save ordinary lines once per Shipment and Event Part. A released replacement can share an eligible draft header while its line retains its own Originating Failure and unique Dispatch Token.
4. Set up the line workflow’s Awaiting Receipt starting stage for the current program lead. Leave saved supplier lines inactive in Draft. Choose the site-supported workflow start or equivalent stage entry that creates receiving work only after a successful header submission. Put subsequent receiving actions on this line workflow.
5. Add Submit Shipment to the Supplier Consignment form. Validate the date, active method for the current selection, trimmed tracking reference, at least one complete line, packet requirements and a positive whole quantity on every submitted line. Recheck current user, role, entity relationship, classification, open intake, PPAP approval cutoff and event-part scope for each line immediately before commit. A failed check leaves the draft editable. When one PPAP closes, preserve that line for the engineer’s internal decision. Let separately eligible lines on the same physical consignment proceed under the agreed cutoff procedure. Validate the submitted set again and publish only the eligible lines.
6. Stamp Submitted By and freeze common logistics, line declarations and quantities. Publish the submission and terminate the header as Submitted. Make each committed line available to its own current lead under Pilot Part → Receiving. Send each affected lead one notice for that lead’s lines in the shipment with a scoped receiving link. Record the acknowledgement and reconcile a failed delivery against the original line work. Repeat submission returns the existing acknowledgement. Leave physical receipt, assignment and unit generation to the applicable later actions.

**How to check the result:**

- A supplier saves a draft with a blank date, method or tracking reference. A blank tracking reference, missing required packet, zero or fractional quantity, or lack of any complete line prevents submission and leaves all lines out of receiving.
- A permitted depot user submits two eligible PPAP/event parts from different teams in one consignment. There is one immutable submitter, date, method and reference, and two independently traceable quantities and packets. Each lead sees and receives notice for only their own lines. No line has a received count, inspection request or unit yet.
- A facility-only user cannot select or save an out-of-scope part through the form or a direct write. A user with access to one line of a shared header cannot see the sibling, its count or packet by direct link. Revoking entitlement after a draft was saved also prevents its submission.
- Save an ordinary line twice for one shipment and event part and confirm there is one declaration. Distinct authorized replacement dispatches can share that consignment. Retrying a dispatch or retrying submission after a lost reply or notice preserves the same header, line identities and receiving work. An inactive historical method still displays on its submitted record.

**Information needed for this task:** IN-02: Supply the actual PPAP Part, Operational Part, manufacturing facility, shipping depot and SRM relationships used to check each selection and the labels suppliers may see. IN-05: Receiving must supply the accepted packet contents, files required by line and tracking conventions for submission. IN-06: Supply the supported draft-stage start, uniqueness and retry controls that can recover the same committed header, line work and receiving notice. IN-07: Supply the signed-in account and SRM contact mapping, current role, entity and classification checks, record filters and private file download controls. IN-10: Supply the site’s permitted file types, upload sizes and supported private-file controls for the line packet.

**Specification references:** [Shipment fields, supplier form and submission](objects.md#shipment) [Line declarations and receiving handoff](objects.md#log) [SRM and logistics connections](boundaries.md#contracts-with-other-owners) [Mixed consignment](verification.md#at-04) [Replacement identity](verification.md#at-09) [PPAP approval cutoff](verification.md#at-10)

**Assumptions and open questions:** None

### IMP-06 — Confirm what arrived and assign each inspection

**Task ID:** IMP-06

**Title:** Confirm what arrived and assign each inspection

**Category:** Receiving and assignment

**Objective:** Give the receiving lead a traceable way to confirm actual counts, resolve discrepancies and issue one inspection assignment per eligible line.

**Detailed scope:** Complete the line workflow, Receiving Queue and Receipt form. Carry the assigned employee and target to the original request, and support audited reassignment and due-date changes while work is open.

**Deliverable:** A receiving queue by team, an acknowledgement and reconciliation record per line, and one named inspector and target on each issued original request.

**Work needed first:** IMP-05, IMP-07

**What is waiting:** Partly waiting. The fields, queue and stage rules can be configured. The receiving owner’s team pools and exceptions, site controls for issuing one request and current identity rules are needed before activating assignment.

**Recommended implementer role:** Senior Consultant

**Recommended reviewer/approver role:** Product Build Manager (Senior Consultant)

**Why this role is recommended:** This assignment combines count-based routing, an auditable decision on excess units and a handoff between line and request workflows. Retried issuance must preserve one request and the right employee’s work. Each action must honor current team membership.

What the earlier tasks provide: Submitted shipment lines, stable lineage and shipped quantities, together with Awaiting Receipt and its current program lead, supply the starting point for receiving. Inspection Request.Data Log, Issue Token, Operational Part, Inspector and Target Date, related source fields and the Assigned workflow entry supply the record and responsibility to issue.

**Fields and features to set up:**

| Field or feature | What to set up |
|---|---|
| Pilot Part Data Log · Received Quantity (SRILOGReceivedQuantity) | Create a Number field restricted to whole units greater than or equal to zero. Leave it blank until the lead enters the actual count on Acknowledge Receipt. Require it on that action and retain it separately from Shipped Quantity. Zero records a nonreceipt and excess requires a recorded lead decision. |
| Pilot Part Data Log · Receipt Note (SRILOGReceiptNote) | Create Text, 2000 characters, initially blank and internal. Require the lead to explain any difference between declared and received quantities at acknowledgement, including observed loss or damage and action taken. Make it optional for a matching count. Require a reason and retain the audited explanation for authorized corrections before generation. |
| Pilot Part Data Log · Received By (SRILOGReceivedBy) | Create a many-to-one link to Employee with its reverse link disabled. Leave it blank initially, keep it read only, and require and stamp the current eligible lead when Acknowledge Receipt succeeds. |
| Pilot Part Data Log · Received At (SRILOGReceivedAt) | Create Date/Time with time zone enabled. Leave it blank initially and keep it read only. Require and stamp the server time on successful Acknowledge Receipt. |
| Pilot Part Data Log · Inspector (SRILOGInspector) | Create a many-to-one link to Employee with its reverse link disabled and no initial value. On Assign Inspection for a positive receipt, require the lead to select an active eligible team member, and copy this employee to Inspection Request.Inspector. Keep the issued line assignment as the baseline and put later reassignment on the request. |
| Pilot Part Data Log · Target Date (SRILOGTargetDate) | Create a Date field in the site business calendar and leave it blank initially. Require the lead to specify a target for each activity on Assign Inspection. Copy that date to the new request. Preserve the original line date and audit any authorized revisions on the request. |
| Pilot Part Data Log · Inspection Requests (SRILOGInspectionRequests) | Expose the optional one-to-many read-only grid over Inspection Request.Data Log with no default. Show original and later authorized reinspection requests to permitted internal viewers. Omit this grid, its counts and its links from the supplier form. |

**Build instructions:**

1. Configure Receiving Queue as the destination for Pilot Part → Receiving, with the Receipt form and links to permitted work. Filter submitted lines by the viewer’s team and classification. Show receipt status, event start, target date, shipped and received quantities, receiver and time. Let users group their visible rows by consignment. Opening a grouped header shows common logistics and only the viewer’s lines. Expose the original supplier declaration and its packet on the supplier form. Keep receiving controls and the Inspection Requests grid internal.
2. On Awaiting Receipt, restrict Acknowledge Receipt to the current eligible program lead on an actually submitted line. Record actual whole count, Received By and Received At, retain the supplier’s shipped count and require Receipt Note for a difference. Route matching and short positive counts to Awaiting Assignment, and zero or excess to Receipt Reconciliation. Keep unresolved lines with their lead. Preserve separate acknowledgement and assignment action history even when both actions occur in one visit.
3. For a line in Receipt Reconciliation, Accept Excess requires an actual count greater than the declaration, the lead’s explanation confirming the extra physical units and a recorded acceptance decision in the workflow history for that actual count. Move the line to Awaiting Assignment. Correct Receipt requires an authorized actor and an audited reason. Retain the old and revised counts, restore lead accountability and route the revised count by the same rules, requiring a new acceptance for a revised excess. Close Nonreceipt requires a confirmed zero and reason and terminates the line as No Units Received. Once units exist, preserve the count and address a material error through the separately traceable inspection or shipment resolution.
4. On Assign Inspection, require an actual count above zero, resolved discrepancy and explicit recorded acceptance for any excess, an active inspector eligible for the team, and a target date. Set the new request’s Data Log to the current line, Operational Part to Event Part → PPAP Part → Part, and Inspector and Target Date to the line values. Use the stable original-assignment identity as its unique Issue Token. Leave Source Element, Safe Launch Context, Source Failure and Affected Prior Units empty, including for new units arriving on a replacement line. Keep the replacement’s own Originating Failure on its data log.
5. Issue or retrieve the one original request per line and start it in Assigned with the named inspector responsible. Compare the saved identity and source before a retry. Queue the assigned task and alert the inspector only for committed work. End the line as Assigned after the request and its work are secured. An ineligible employee, blank target or unsuccessful issue leaves the lead responsible for the line. Recover a missing task or notice against the same request. Unit generation belongs to Begin Inspection.
6. Provide a Reassign action on an open request for the authorized lead under the team’s remit. Require an eligible active replacement inspector, record actor, time, prior and new inspector, move workflow responsibility and retire the previous task before alerting the replacement. An authorized lead can revise the current target before completion with an audited reason. Retain the initiating line assignment, dated decision and original target and expose the current due date for reporting. Protect completed inspection assignments from ordinary edits.

**How to check the result:**

- For 10 declared and 10 received, the lead can acknowledge and assign. For 10 shipped and 8 received, the lead must explain the shortage. Both cases preserve the declaration and route to Awaiting Assignment. A missing date or inspector outside the team leaves the line with its lead.
- For 10 declared and 12 received, a note alone leaves assignment unavailable. Explicit lead acceptance records the decision and unlocks assignment for 12. An authorized correction records the previous count, reason and new count and repeats the routing check. A confirmed zero requires a reason to close as No Units Received and produces zero requests or units.
- Assign one line twice, including concurrent attempts and an interrupted issue. The named inspector receives one original request and one current task with the same Data Log, canonical Operational Part, due date and identity. Its unit grid is empty until inspection starts. A failed issue leaves recoverable work with the lead, while a different eligible line can proceed.
- Reassign the open request and revise its due date with a reason. The current eligible inspector receives the task, the first inspector’s old work item retires, and the issue and due-date history still show the first inspector and original target. A user outside the team and an ordinary edit of a completed request cannot change the assignment.

**Information needed for this task:** IN-05: Supply authorized receiving leads, assignment pools and the operational rules for shortages, damage, excess, zero receipt, correcting a count and changes after generation. IN-06: Supply the supported method to enforce one original request per line, retain an action identity and recover a partially completed issue or notice. IN-07: Supply the actual team and classification checks for leads, inspectors, queue results, record links and task notices.

**Specification references:** [Line fields, receiving queue and workflow](objects.md#log) [Inspection Request assignment and fields](objects.md#request) [Engineer and assignment tests](verification.md#at-02) [Receipt, exclusions and assignment cases](verification.md#at-05) [Audience tests](verification.md#at-11)

**Assumptions and open questions:** None

### IMP-07 — Set up inspection requests, physical units and point results

**Task ID:** IMP-07

**Title:** Set up inspection requests, physical units and point results

**Category:** Objects and workflow stages

**Objective:** Give each inspection its own assignment and retain a separate answer for every released point on every physical unit.

**Detailed scope:** Add the fields and related lists to Inspection Request, Unit Inspection and Attribute Result. Create the two working workflow stages so receiving can issue an assignment and the inspector screens can distinguish work in progress.

**Deliverable:** Three linked Objects with stable request, unit and point identities and a native request workflow with Assigned and In Inspection stages.

**Work needed first:** IMP-01

**What is waiting:** Partly waiting. The local fields, unit numbering, internal relationships and workflow stages can be set up. The approved source Objects, precision and point options are needed to finish external references and measurement storage. Optional source links can wait independently.

**Recommended implementer role:** Consultant

**Recommended reviewer/approver role:** Senior Consultant

**Why this role is recommended:** These related fields establish how an inspector sees the same units in both entry screens and how earlier measurements can be traced. The linked sources and conditional field settings need to agree across three Objects.

What the earlier tasks provide: The Inspection Request, Unit Inspection, Attribute Result, Pilot Part Data Log and Pilot Inspection Failure Objects exist with their assigned system names.

**Fields and features to set up:**

| Field or feature | What to set up |
|---|---|
| Inspection Request · Data Log (SRIREQDataLog) | Link to one Pilot Part Data Log on pilot assignment and rework. The calling line supplies the value. Make it read only. Leave it empty for a standalone PPAP sample or Safe Launch. The line’s Inspection Requests list uses this field. Keep one original request per line. |
| Inspection Request · Source Element (SRIREQSourceElement) | Link to one PPAP Element, with the inverse disabled. Require and set it from the calling sample element only for a PPAP sample. Keep it read only and empty for other purposes. A later PPAP evidence link to a pilot result leaves this value alone. |
| Inspection Request · Safe Launch Context (SRIREQSafeLaunchContext) | Link to one owner-approved Safe Launch execution source, with the inverse disabled. Require and copy it only on a Safe Launch invocation. Otherwise leave it empty. Make it read only and keep this origin unavailable until the external Object and caller are supplied. |
| Inspection Request · Source Failure (SRIREQSourceFailure) | Link to one Pilot Inspection Failure, with the inverse disabled. Require and set it from the authorizing failure for a reinspection of the same units. Leave it empty otherwise and read only. A newly shipped replacement uses the line’s Originating Failure. |
| Inspection Request · Affected Prior Units (SRIREQAffectedPriorUnits) | Use a many-to-many selection of Unit Inspection Records, with the inverse disabled. Freeze the engineer’s distinct selected units when Source Failure is set. Require at least one unit in that case and an empty set otherwise. Include only units affected by that failure. |
| Inspection Request · Issue Token (SRIREQIssueToken) | Use required Text, maximum 255 characters, unique. Copy the issuing action’s stable identity when assigning the work. Make it read only. A retry keeps the original identity. A separately authorized rework attempt has its own identity. |
| Inspection Request · Operational Part (SRIREQOperationalPart) | Use a required read-only link to one Operational Part, with the inverse disabled. At pilot assignment copy Data Log.Event Part.PPAP Part.Part. For another origin copy the validated source part. Reject a part that differs from the originating scope. |
| Inspection Request · Inspector (SRIREQInspector) | Use a required link to one Employee, with the inverse disabled. At assignment copy the pilot line’s Inspector or the other authorized source’s named inspector. Permit the responsible lead to reassign open work to an eligible inspector with audit. |
| Inspection Request · Target Date (SRIREQTargetDate) | Use a required calendar Date in the operating site’s calendar. Copy the pilot line’s Target Date at assignment or the calling owner’s target for another origin. The responsible lead may revise it before completion with an audited reason. Retain the original assignment in history. |
| Inspection Request · Requested Quantity (SRIREQRequestedQuantity) | Use Number for whole units, zero or greater. At start propose the shipped count, or the acknowledged actual receipt if different. Rework proposes the number of selected affected units. Other callers supply their count. Require the inspector’s confirmed positive count at Begin Inspection, then make it read only. Only Record All Units Excluded can record zero. |
| Inspection Request · Quantity Adjustment Reason (SRIREQQuantityAdjustmentReason) | Use Text, maximum 2,000 characters, initially empty. Let the assigned inspector explain a quantity different from shipped or received, or an exclusion. Require the reason before start in any of those cases and for an all-units exclusion. Otherwise optional. Retain it with the authorized actor and original counts. |
| Inspection Request · Specification Version (SRIREQSpecificationVersion) | Link to one released Product Management inspection specification version, with the inverse disabled. Leave empty before Begin Inspection, then require and fix the unique applicable version. Only the action sets it. On same-unit rework retain the original inspection’s version. |
| Inspection Request · Units (SRIREQUnits) | Add an optional read-only list of Unit Inspection Records related through Unit Inspection.Request. Keep one stored relationship on the unit. Allow internal authorized navigation. Initialize no units when the request is issued. |
| Unit Inspection · Request (SRIUNTRequest) | Use a required read-only link to one Inspection Request. Begin Inspection supplies the calling request. Enable the reverse Units list on Inspection Request. Prevent standalone creation through an inventory. |
| Unit Inspection · Unit Number (SRIUNTUnitNumber) | Use required Number for whole units, minimum 1. Begin Inspection assigns consecutive numbers from 1 within this request only. Make the number read only. Require Request plus Unit Number to identify a single physical unit in an attempt. |
| Unit Inspection · Prior Unit (SRIUNTPriorUnit) | Link to one Unit Inspection, with the inverse disabled. Require and set this read-only field on same-unit reinspection only. Each selected original unit from the same line, part and failure can occur once per attempt. Leave empty on newly received replacement units and other original inspections. |
| Unit Inspection · Condition Notes (SRIUNTConditionNotes) | Use optional Text, maximum 4,000 characters, initially empty. The assigned inspector can describe damage, packaging or other observations until completion. Require a nonblank note for an adverse general condition at completion. Retain earlier entries in audit. |
| Unit Inspection · Condition Issue? (SRIUNTConditionIssue) | Use required Yes/No, initially FALSE. Allow the assigned inspector to flag an adverse condition until completion. TRUE makes a condition note and matching failure necessary to complete the request. |
| Unit Inspection · Condition Failure (SRIUNTConditionFailure) | Link to one Pilot Inspection Failure, with the inverse disabled. Initially empty. Allow the assigned inspector to select a failure on the same shipment line and context for a flagged adverse condition. Require it before completion in that case. When the condition is FALSE, hide the empty field. Reject clearing an already linked issue without audited internal reconciliation. |
| Unit Inspection · Attribute Results (SRIUNTAttributeResults) | Add an optional read-only list of Attribute Result Records related through Attribute Result.Unit. Keep the stored relationship on the result. The assigned inspector edits the underlying result through an authorized entry screen. Freeze both entry routes at completion. |
| Attribute Result · Unit (SRIRESUnit) | Use a required read-only link to one Unit Inspection. Begin Inspection supplies the generating unit. Enable its reverse Attribute Results list. |
| Attribute Result · Released Attribute (SRIRESReleasedAttribute) | Use a required read-only link to one immutable released Product Management specification attribute, with the inverse disabled. Begin Inspection selects a point from the request’s fixed Specification Version. Use Unit plus Released Attribute as the unique result identity. |
| Attribute Result · Confirmation (SRIRESConfirmation) | Use Yes/No for confirmation points only. Start empty and distinguish an explicit No from no answer. Require an explicit response to complete an applicable point. If the field cannot preserve an unanswered state, use the approved versioned Yes/No option for the entry control. |
| Attribute Result · Measurement (SRIRESMeasurement) | Use Decimal for numeric points only, initially empty. Require a value to complete an applicable point. Store the authorized precision in the authored unit, retaining the entered value and significant digits when it fails. |
| Attribute Result · Date Answer (SRIRESDateAnswer) | Use a calendar Date in the site’s business calendar for date points only. Start empty and require a date to complete an applicable point. |
| Attribute Result · Time Answer (SRIRESTimeAnswer) | Use native Time for time-only points. Start empty. Require the local time of day to complete the point. Show HH:mm unless the released instructions require seconds. Preserve the local value across supported devices. |
| Attribute Result · Text Answer (SRIRESTextAnswer) | Use Text, maximum 4,000 characters, for narrative points only. Start empty. Require nonblank text to complete an applicable point. |
| Attribute Result · Identifier Answer (SRIRESIdentifierAnswer) | Use Text, maximum 255 characters, for identifier or serial-number points only. Start empty. Require an identifier to complete the point and preserve case and leading zeroes. |
| Attribute Result · Selected Option (SRIRESSelectedOption) | Link to one released Product Management point option, with the inverse disabled. Start empty. Require a valid option to complete a governed-choice point. Limit selection to that point’s published version and retain readability of an option later retired. |
| Attribute Result · Assessed? (SRIRESAssessed) | Use required read-only Yes/No, initially FALSE. The shared answer-saving rule sets TRUE only once the applicable typed answer and its evaluation are present. An unassessed row contributes to neither pass nor fail totals. |
| Attribute Result · Passed? (SRIRESPassed) | Use required read-only Yes/No, initially FALSE. Save the evaluated outcome with the raw answer. Treat FALSE as a failure only when Assessed? is TRUE. A judgment-based outcome comes from an explicit Record Pass or Record Fail command. |
| Attribute Result · Failure (SRIRESFailure) | Link to one Pilot Inspection Failure. Its reverse list is Failed Results. Initially empty. An authorized inspector or engineer can link a compatible failure when Assessed? is TRUE and Passed? is FALSE. Require it before pilot completion for that point. Prevent a passing or unanswered point from acquiring a link and retain linked evidence through investigation. |

**Build instructions:**

1. On Inspection Request create the native workflow stages Assigned and In Inspection. Use Inspector as the responsible person and Assigned as the entry stage when an eligible source issues a request.
2. Configure required field settings for one primary origin per request. Permit Data Log with the additional Source Failure on same-unit rework. Keep the new links, issue identity and recorded source part read only after issue.
3. Set conditional field editability on Attribute Result so its assigned inspector can edit only the applicable answer field until completion. Keep the other six hidden, read only and empty. Source instructions, version links, evaluation flags and generated identities are read only to the inspector.

**How to check the result:**

- A pilot request carries its line, named inspector, due date, canonical part and unique issue identity. It can be assigned before a version or physical unit exists. A reinspection preserves the same line with its additional failure and selected prior units.
- One request can show several units with distinct local numbers. Each unit can show several released points once each. Both related lists navigate the underlying Records without creating a second stored link.
- A serial-number response retains 0012a. A new confirmation remains unanswered. Both assessment flags start FALSE and a user cannot edit either flag directly.

**Information needed for this task:** IN-02: Supply the operational Part and PPAP Element Object identities so the request can retain its actual part and sample element. IN-04: Supply the released version, point and option Objects, numeric precision and supported handling of an unanswered confirmation. These determine the reference targets and measurement storage. IN-09: Supply the Safe Launch source Object and the permitted caller before enabling that optional relationship.

**Specification references:** [Inspection Request fields and source rules](objects.md#request) [Unit Inspection fields](objects.md#unit) [Attribute Result fields](objects.md#result) [Shared inspection and part identity contracts](boundaries.md#contracts-with-other-owners)

**Assumptions and open questions:** None

### IMP-08 — Generate and complete the assigned unit inspections

**Task ID:** IMP-08

**Title:** Generate and complete the assigned unit inspections

**Category:** Workflow and automation

**Objective:** Create exactly the units to inspect with the right released instructions and close the request only when all applicable evidence is complete.

**Detailed scope:** Build Begin Inspection, Record All Units Excluded and Complete Inspection on Inspection Request. Create or recover the same unit and point Records on a repeated start. Preserve version, evidence and actual outcomes on completion and keep the physical identity of units measured again after rework.

**Deliverable:** A request workflow that generates a complete inspection set, handles an authorized exclusion and preserves an immutable result.

**Work needed first:** IMP-03, IMP-05, IMP-06, IMP-07, IMP-09, IMP-10

**What is waiting:** Partly waiting. The workflow branches and quantity checks can be configured. Checklist selection, safely recovering a partial start, the all-excluded approval and protection of completed files depend on the supplied methods and authorities.

**Recommended implementer role:** Senior Consultant

**Recommended reviewer/approver role:** Principal Consultant

**Why this role is recommended:** A second start, an interrupted save or an incomplete set of results could change the recorded number of units or release incomplete evidence. This requires coordinated workflow, file and multi-Record controls.

What the earlier tasks provide: The event part identifies the eligible part, event and working checklist. The part-level delivery line retains the original Shipped Quantity and event part. The assigned request and acknowledged Received Quantity distinguish a confirmed discrepancy from an unresolved receipt. The request stages, origin fields, unit numbering, released-point links and prior-unit links are available. The entry views and common answer-saving rule supply the assessed result and handle return to the saved value after an interrupted edit. Pilot Inspection Failure identifies its shipment line so completion can check the compatibility of each linked failure.

**Fields and features to set up:**

| Field or feature | What to set up |
|---|---|
| Begin Inspection in Assigned | Allow only the current assigned inspector to start an eligible request. Preserve its selected version and record identities throughout the action. Keep partially generated work closed to entry. |
| Record All Units Excluded in Assigned | Offer this separately from a positive-quantity start for a positive physical receipt. On the authorized lead’s confirmation, store zero and the inspector’s explanation. Record the positive received count, excluded count, decision, actor and time in its action history. End as Excluded with no unit or point Records. Keep this action unavailable until its authorized approver is supplied. |
| Complete Inspection in In Inspection | Offer this to the current inspector once the full set exists. Complete a pilot request only when all required point and adverse-condition evidence is present and each failure belongs to the same line. Close as Completed, with workflow actor and time, including on all-pass work. |

**Build instructions:**

1. Before creating any unit, recheck the acting inspector, the single authorized source and the confirmed quantity. Require a positive whole number. For pilot shipments, propose Shipped Quantity or the acknowledged Received Quantity when they differ. Apply the actual receipt as the ceiling and require an explanation for a difference from shipped or received, or for any exclusion. Hold a zero pilot receipt in receiving. For standalone PPAP or Safe Launch use the authorized caller’s quantity. For rework take exactly the frozen authorized set of affected units.
2. Find exactly one released checklist for the originating purpose, model, drawing revision, part and lifecycle. On pilot work use the Working Checklist on the selected Pilot Event Part. On same-unit rework keep the original specification version. Select only the published points that apply. Stop before generation for an empty selection, repeated point identity, missing or competing release, absent numeric unit, missing choice list, or a point lacking either an evaluation rule or an authorized judgment mode.
3. On the confirmed request, reserve this start and store the selected Specification Version before generating units. Use the supported uniqueness rule for Request plus Unit Number and Unit plus Released Attribute. For numbers 1 through the confirmed quantity, create only missing units. For same-unit rework order the frozen original units by Unit Number then stable identity and link each new unit to its respective Prior Unit. Create only missing results for the fixed point set on each unit.
4. If the operation stops, retain the same request, pinned version and generated identities. Resume missing Records with the original start identity and leave existing answers intact. Keep the grid unavailable until the confirmed count and every unit/point combination match. Then enter In Inspection. A second start returns the same work. Ordinary saves never generate units.
5. On Complete Inspection, check each point on every generated unit has the applicable answer and an assessment. For pilot work, require a matching Failure for every assessed failure and Condition Notes plus Condition Failure for a flagged unit condition. Reject incomplete or mismatched work and identify the affected units and points. An open linked failure can proceed independently of a completed inspection. Apply the originating owner’s approved completion rule on any separately enabled source.
6. When all checks pass, freeze the request, units, results, release references and attached evidence together and end as Completed. Apply the read-only rule to both forms and all enabled direct edit, bulk, import and file paths. Repeating completion returns the same result. Notify the responsible program engineer after completion of a linked reinspection. Keep completed all-pass history fixed. Leave a general post-completion correction unavailable while the successor or correction-link contract is unresolved.

**How to check the result:**

- With 12 shipped, 10 received and one documented exclusion, the confirmed count of nine creates nine units. Three applicable points produce 27 results. A quantity above 10 or an unexplained reduction does not start the request.
- Two simultaneous starts and a retry after partial creation leave the same unit numbers and exact released points, even when a new version publishes in between. An incomplete grid stays closed to editing.
- After a positive receipt, an approved exclusion of all units yields Excluded and no unit or result. A rework attempt creates new unit Records linked to the selected originals and evaluates the original release.
- A pilot with an unassessed point, unlinked failed point or adverse condition missing notes/failure stays open. Linking the matching failure permits completion while the failure remains under review. A subsequent form, direct edit or file replacement cannot change the completed evidence.

**Information needed for this task:** IN-04: Supply the released checklist, point, option and acceptance-rule identities and the applicable purpose, model, drawing revision, part and lifecycle filters. IN-05: Supply the authorized all-units-excluded approver and receipt discrepancy rules determining the available count. IN-06: Supply the native method that prevents overlapping starts, preserves the selected version across partial creation and resumes missing unit/point Records safely. IN-07: Supply the supported way to freeze each completed request’s unit evidence, result Records and files on every enabled write path.

**Specification references:** [Request actions and recovery](objects.md#request) [Unit identity and condition evidence](objects.md#unit) [Released point evidence](objects.md#result) [Acceptance cases for partial generation and grouped failures](verification.md#at-06)

**Assumptions and open questions:** None

### IMP-09 — Enter and assess measurements by unit or by attribute

**Task ID:** IMP-09

**Title:** Enter and assess measurements by unit or by attribute

**Category:** Forms and automation

**Objective:** Let the responsible inspector record a result once and see the same saved value in either entry layout, including on a connected phone.

**Detailed scope:** Build Assigned Work, Inspection Entry, Unit Detail and Point Entry for connected internal use. Bind both entry layouts to one server-side Save Answer action and use the released point definition to determine how the answer is entered and assessed.

**Deliverable:** An inspector inbox and two working entry layouts that save the same typed answer and assessment to each identified unit and released point.

**Work needed first:** IMP-05, IMP-06, IMP-07

**What is waiting:** Partly waiting. The inbox, page layout, unit labels and condition section can be built. Activation of the editor, assessment rules, protected previews and conflict handling depends on the supplied published definitions and supported controls.

**Recommended implementer role:** Senior Consultant

**Recommended reviewer/approver role:** Principal Consultant

**Why this role is recommended:** A common save operation must preserve precision, distinguish a blank answer from an explicit No and handle concurrent edits from two layouts.

What the earlier tasks provide: The shipment line supplies the shipped count and the event context shown at start. The receiving action supplies the acknowledged received count and issues the assigned inspection. The request stages, typed result fields, related units and results, inspector and due date are available.

**Fields and features to set up:**

| Field or feature | What to set up |
|---|---|
| Assigned Work and Inspection Entry | Create the internal inbox filtered to the current responsible inspector and open requests. Sort by Target Date then event. Open the assigned request on Inspection Entry. Before start show shipped, received, proposed quantity, adjustment reason and read-only release context. Once In Inspection, open its fully generated units and points. |
| Unit Detail | Display Request and Unit Number above the unit’s point list. For each applicable point show the released instructions, image preview, method, typed answer and assessment. Alongside the unit show Condition Notes, Condition Issue?, compatible Condition Failure and private unit photos. Allow informational notes without a flagged issue. |
| Consolidated entry | Group the existing Attribute Result Records first by released attribute and then by numbered unit. Keep each edit bound to its existing unit and point across sorting, page changes and layout changes. On a connected phone let the user select one attribute and page through units, with persistent unit labels. Start with a proposed 25 units per page and make the page size adjustable to the supplied timings. |
| Point Entry | Map each published response code to exactly one editor. Use explicit Yes or No for confirmation, decimal for measurement, site calendar date for date, local time of day for time, narrative text for text, unchanged text including leading zeroes for identifiers, and a released option for a governed choice. Show authored unit, target and each available limit read only. Show instructions, preview and private point evidence beside the value. |

**Build instructions:**

1. Wire both views to the same Save Answer operation on the existing Attribute Result. Allow edits only to the assigned inspector on an In Inspection request with the complete generated set. Recheck actor, Record scope, immutable unit/point identities, published version and current revision before accepting any change. Accept at most one nonempty typed answer and keep all off-type fields empty and read only. Refuse an off-type value, an out-of-version choice, a blank narrative submitted as an answer, or a changed unit or point identity.
2. Preserve a genuine unanswered confirmation. If the native Yes/No field cannot distinguish NULL from No, use the released Yes/No option representation authorized by Product Management. Round-trip supplied decimal precision without conversion, local calendar dates and local times, displaying HH:mm or the required seconds. Preserve entered identifiers exactly. An empty draft keeps Assessed? and Passed? FALSE.
3. On a numeric answer, compare the raw decimal in the authored unit against every published bound that exists. Apply the proposed inclusive limits once confirmed by Product Management. An out-of-tolerance answer is saved as assessed and failed. A target alone is guidance. For confirmation or governed choice, evaluate the released expected response or governed option outcome where supplied.
4. For unbounded numeric, date, time, text, identifier and any other approved judgment point, expose Record Pass and Record Fail without a default. Save a typed draft without a decision as unassessed. A change to the answer invalidates the old judgment. Require a new explicit decision on that answer to assess it. Save raw answer and both assessment flags in a single logical update. A failed answer stays recorded and saving it creates no failure Record.
5. If a result is already linked to a failure, reject an ordinary change that would revise the finding and require the engineer-reviewed correction policy before permitting an amendment. Keep linked evidence and completed Records read only to routine edits. Prevent a failed or stale save from replacing the accepted change. Display save success or failure, reload the last server-acknowledged value on refresh and keep repeated saves on the same result.
6. Connect preview, download and upload to the appropriate unit or result private files with the same internal Record and file access checks. Keep draft and internal evidence available only to its authorized readers. Display each page with keyboard and touch navigation on connected devices and require server acknowledgement for a saved edit.

**How to check the result:**

- A unit edit and an attribute-oriented edit open the same stored result. Page changes on a phone preserve unit numbers and values. At an illustrative 500 units across ten shipments with ten applicable points, both layouts stay within supplied device and paging limits.
- A point bounded at 9.90 and 10.10 admits both endpoints as passing. A value of 10.11 stays stored as failed. Explicit No, unanswered confirmation, 0012, a site-local time and a retired option on its frozen version round-trip correctly.
- A target-only measurement saved without a judgment is unassessed. Recording Fail assesses the same value, and a later edit clears the judgment until explicitly renewed. An off-type field or option from another version is rejected.
- After an interrupted save, refresh displays the last acknowledged value. A conflicting second editor receives a conflict. A completed result and private point image remain protected against an unauthorized edit or preview.

**Information needed for this task:** IN-04: Supply the stable codes for all seven responses, source precision and units, governed choices, deterministic or judgment rule and released instructions/images. IN-06: Supply the supported method to save the answer and its assessment together, detect stale writes and return the most recent acknowledged value. IN-07: Supply the internal user, Record and private-file access controls used by both entry layouts and image previews. IN-08: Supply the engineer-reviewed correction policy if a finding that already has a linked failure may be amended. IN-10: Supply the supported connected editor, phone/tablet/desktop behavior and timing and page-size limits for the representative volume.

**Specification references:** [Assigned Work and Inspection Entry](objects.md#request) [Unit Detail](objects.md#unit) [Point Entry and Save Answer](objects.md#result) [Connected device acceptance case](verification.md#at-07) [Representative volume](verification.md#at-12)

**Assumptions and open questions:** None

### IMP-10 — Build the failure case and its working forms

**Task ID:** IMP-10

**Title:** Build the failure case and its working forms

**Category:** Fields, forms and workflow stages

**Objective:** Give inspectors, engineers and released supplier contacts an appropriate view of one discrepant condition on one pilot line.

**Detailed scope:** Configure the twelve fields and one related-results grid on Pilot Inspection Failure. Build the internal and supplier forms, the three working stages and the two terminal outcomes used by the failure actions.

**Deliverable:** A Pilot Inspection Failure Object with a case Record for one pilot line, separate working forms, stage responsibilities and distinct internal and verified closure outcomes.

**Work needed first:** IMP-01, IMP-02, IMP-03, IMP-05, IMP-07

**What is waiting:** Partly waiting. The case fields, forms and workflow structure can be built on their prerequisite Objects. Confirm the supplier contact target and the supported form and private-file controls before connecting the external form to live supplier data.

**Recommended implementer role:** Senior Associate Consultant

**Recommended reviewer/approver role:** Product Build Manager (Senior Consultant)

**Why this role is recommended:** The two forms display different parts of one case, and the workflow selects a different responsible person when it reaches a supplier. A Senior Associate Consultant can configure those relationships, layouts and stage responsibilities.

What the earlier tasks provide: The Pilot Inspection Failure and Pilot Part Data Log Objects, with native workflow history, audit and private-document settings. The Pilot Disposition catalogue with its stable codes and Active? field. The program’s assigned engineer and the event-part links through which a case obtains its program context. The Data Log.Event Part relationship used to obtain the failure’s program and its engineer. The declaring Attribute Result.Failure and Unit Inspection.Condition Failure references, plus the request and unit links used to show affected work.

**Fields and features to set up:**

| Field or feature | What to set up |
|---|---|
| Data Log (SRIFLRDataLog) | Set a required many-to-one relationship to Pilot Part Data Log with its inverse disabled. At case creation copy Unit Inspection.Request.Data Log from the calling point or unit. Keep the value read only. Every linked occurrence must share its line, part, facility, PPAP and event. |
| Internal Finding (SRIFLRInternalFinding) | Set required Text, up to 4,000 characters, with no default. Permit the assigned inspector or responsible program engineer to describe the observed condition on the internal form. Require a selected failed point or adverse unit condition when opening the case. |
| Failed Results (SRIFLRFailedResults) | Add an optional, read-only related-record grid on the case using the inverse of Attribute Result.Failure. It has no default or second stored link. Display each related point only to internal readers with access to that source. |
| Review Notes (SRIFLRReviewNotes) | Set Text, up to 4,000 characters, initially NULL. Restrict View to the responsible engineer. Permit that engineer to edit in Engineering Review or Verification. Require the validity, grouping or decision basis on internal closure, supplier release or a verification decision. Exclude notes from supplier output, exports and notices. |
| Disposition (SRIFLRDisposition) | Set a many-to-one relationship to Pilot Disposition with its inverse disabled, initially NULL. Allow the responsible engineer to choose an active value on a valid finding before release or final closure. Retain a historical selection when its code is retired. Permit an invalid finding to close with a documented basis and an empty disposition. Show the supplier only the direction cleared for release. |
| Released Description (SRIFLRReleasedDescription) | Set Text, up to 4,000 characters, initially NULL. The responsible engineer prepares the description for the supplier. Require it on Release to Supplier, freeze it for the response round and retain the previously issued wording in internal audit if an authorized return changes it. |
| Supplier Recipient (SRIFLRSupplierRecipient) | Set a many-to-one relationship to the authorized SRM supplier contact with its inverse disabled, initially NULL. Only the responsible engineer selects the contact. Require it on release and restrict the selector to the exact authorized shipping entity. Release validates the current account, role, entity and classification. |
| Root Cause Required? (SRIFLRRootCauseRequired) | Set required Yes/No with a default of FALSE. The responsible engineer chooses before release whether root cause is required. Freeze the value sent for that response round and display the requirement with the released instructions. |
| Corrective Action Required? (SRIFLRCorrectiveActionRequired) | Set required Yes/No with a default of FALSE. The responsible engineer chooses before release whether corrective action is required. Freeze the value sent for that response round and display the requirement with the released instructions. |
| Supplier Response (SRIFLRSupplierResponse) | Set Text, up to 4,000 characters, initially NULL. Allow the released, currently entitled recipient to edit in Supplier Response. Require the answer on Submit Response, freeze it in Verification and retain the submitted round in audit when an authorized return permits further editing. |
| Root Cause (SRIFLRRootCause) | Set Text, up to 4,000 characters, initially NULL. Allow the entitled recipient to edit in Supplier Response and require the answer on submission when Root Cause Required? is TRUE. Otherwise hide the control and prevent writes. Preserve earlier submitted answers in audit when a later round changes the requirement. |
| Corrective Action (SRIFLRCorrectiveAction) | Set Text, up to 4,000 characters, initially NULL. Allow the entitled recipient to edit in Supplier Response and require the answer on submission when Corrective Action Required? is TRUE. Otherwise hide the control and prevent writes. Preserve earlier submitted answers in audit when a later round changes the requirement. |
| Verification Notes (SRIFLRVerificationNotes) | Set Text, up to 4,000 characters, initially NULL. Only the responsible engineer can view it and can edit it during Verification. Require it on Close Verified to identify the completed reinspection, accepted replacement or other governed outcome. |
| Internal Failure Review | Show initial observations, Failed Results, internal notes, disposition and linked verification work. Include a separate view of units whose Unit Inspection.Condition Failure equals the current case. Limit every linked row to the reader’s source access. Keep engineer-only notes outside an inspector’s view. |
| Supplier Response form | Show only the issued description, cleared direction, response requirements, permitted answer controls and cleared response documents. Place internal photographs on Unit Inspection or Attribute Result. Keep internal source links, history, notes and internal media out of this form. |
| Engineering Review | Make this the initial stage. Route it to the responsible program engineer reached from the case’s Data Log and Event Part. Use Internal Failure Review. |
| Supplier Response stage | Assign this stage to the released Supplier Recipient while that person remains entitled to the case. Use the Supplier Response working form. |
| Verification | Assign this stage to the responsible program engineer and use Internal Failure Review. Show work linked by Source Failure or Originating Failure within the engineer’s scope. |
| Closed Internally | Create the terminal outcome for an internal finding the engineer can dispose of without physical verification. End stage editing. |
| Closed | Create the terminal outcome for an engineer-verified disposition. End stage editing. |

**Build instructions:**

1. Configure the named fields and the related-results grid on Pilot Inspection Failure. Use stable Record identities to resolve sources and leave each field with its specified initial value until its named action supplies it.
2. Build the two form layouts and assign each to its working stages. Present a unit-level condition through the existing Condition Failure reference so it can appear even when no individual point failed.
3. Set up the initial stage, response stage, verification stage and terminal outcomes. Bind responsibility to the program engineer or the released recipient as specified for that stage. Keep supplier entry unpublished until the effective record, field and file permissions have been applied.

**How to check the result:**

- An engineer can open a case with one failed point and one adverse unit, navigate to each through its own reference and see the correct pilot line. No duplicate occurrence is stored by either form.
- A new case starts in Engineering Review with both response requirements FALSE. The stage definitions route a supplier round to its named recipient and return verification to the program engineer. Both closure outcomes terminate stage editing.
- The external form contains only the released communication and permitted response content. Its layout has no internal observations, photos, review notes or result links. The internal form keeps engineer notes out of the inspector’s view.

**Information needed for this task:** IN-02: Supply the deployed SRM supplier contact identity and its governed relationship to eligible shipping entities for the Supplier Recipient selector. IN-07: Supply the tenant-supported assignment, form selection and private-file protections for routing the two forms and displaying cleared documents only to entitled participants.

**Specification references:** [Pilot Inspection Failure fields, forms and workflow](objects.md#failure) [Field and file access](security.md) [Grouped cases and supplier access](verification.md#at-08)

**Assumptions and open questions:** The field system names are proposed. Use the governed application naming check before deployment.

### IMP-11 — Group inspection findings and route the engineer’s decision

**Task ID:** IMP-11

**Title:** Group inspection findings and route the engineer’s decision

**Category:** Failure review and supplier release

**Objective:** Give the responsible engineer a single case for each condition and control when its supplier first sees it.

**Detailed scope:** Add Open or Link Failure on internal point and unit entry. Configure initial engineer assignment, Close Internally and Release to Supplier. Restrict grouping to eligible findings on one line and require a recorded basis before closing or releasing a case.

**Deliverable:** A grouping action and two Engineering Review decisions that retain every original occurrence, assign the case to its program engineer and release only the authorized supplier communication.

**Work needed first:** IMP-03, IMP-04, IMP-07, IMP-09, IMP-10

**What is waiting:** Partly waiting. Build the action forms, source selection and fixed one-line checks. Final grouping recovery, engineer fallback, disposition criteria and supplier release wait for the approved business rules and supported save and access methods.

**Recommended implementer role:** Senior Consultant

**Recommended reviewer/approver role:** Product Build Manager (Senior Consultant)

**Why this role is recommended:** One decision can link many observations or give an external recipient access to a case. The implementer must preserve earlier evidence through interrupted saves and coordinate access with the notification.

What the earlier tasks provide: The event-part scope, assigned program engineer and governed ownership fields used to check and route a finding. The active program intake and PPAP approval checks used before a new supplier obligation is issued. The unit condition and assessed point fields, including the references that link an occurrence to its failure. The internal point and unit entry views where the inspector selects affected occurrences. The failure fields, stage definitions and working forms used by engineering review and supplier release.

**Fields and features to set up:**

| Field or feature | What to set up |
|---|---|
| Open or Link Failure | Place the action on the internal point and unit entry forms. Permit a currently assigned inspector or authorized program engineer to select a failed assessed point or a unit with an adverse condition and Condition Notes. Require an explicit choice of one compatible existing case or creation of one case for the selected occurrences. |
| Occurrence compatibility | Read the Data Log, operational part, supplier facility, PPAP and build event from each selected source. Require one condition and identical context for the group. Exclude unanswered or passing points and units with Condition Issue? set to FALSE. Reject an occurrence already linked to a different case and route corrections to the authorized audited process. |
| Grouping recovery | Use one stable identity for the user’s action. Reuse the same failure on replay and write only missing Attribute Result.Failure or Unit Inspection.Condition Failure links. Reconcile every selected occurrence before acknowledging the group and keep uncovered inspections ineligible for completion. |
| Initial engineer assignment | For a newly created case, route Engineering Review to the current program engineer after the links have been saved. Where there is no usable engineer, keep the case with the authorized internal owner for explicit assignment. Prevent an unassigned case from being released. |
| Close Internally | Allow the responsible engineer in Engineering Review to record validity and Review Notes after reviewing all linked facts. For an invalid finding accept the documented basis with no disposition. For a valid finding require an active governed disposition and allow justified USE_AS_IS where authorized. Terminate as Closed Internally only when physical verification is unnecessary. |
| Release to Supplier | Allow the responsible program engineer in Engineering Review to issue the released description, disposition direction and both response-depth requirements to the authorized SRM recipient. Require Review Notes, a valid finding, an active disposition and the cleared description. Check the eligibility of this recipient and this case together before applying release and entering Supplier Response. |
| Release notice | After a successful release and its access change, recheck the recipient and send a minimal notification with an authenticated link. Retain internal notes, source observations, files and private audit details internally. Recover an undelivered notification against the original release without creating another release. |

**Build instructions:**

1. At Open or Link Failure, recheck authority over all selected source Records. Require Assessed? = TRUE and Passed? = FALSE for a point, or Condition Issue? = TRUE and a recorded condition description for a unit. Present only compatible cases the actor can access, and capture the internal finding for a new one.
2. Save the case and the selected links together using the supported method. If interrupted, keep the existing case and source measurements, resume missing links by the original action identity, and return success only when all links agree. Assign the responsible engineer when the case is ready for review.
3. On Close Internally, validate the engineer and the permitted internal outcome before closing. When REWORK requires a physical check, direct the engineer to Authorize Internal Rework or supplier release as applicable. For REPLACEMENT, route the finding to supplier release while intake remains eligible.
4. On Release to Supplier, recheck the program, PPAP approval and the shipping entity’s eligibility at the time of saving. Stop new supplier obligations after approval and send the unresolved work to the engineer for internal disposition. Confirm the recipient’s current account, role, entity and classification before disclosing any case or file.
5. Freeze the approved description and response depth for that round, establish narrowly scoped access and move into Supplier Response. Send the authenticated notice after both the release and its access change succeed. If the checks or save fail, keep the case internal and suppress the notice.

**How to check the result:**

- Eight occurrences of one failed dimension on the same pilot line produce one explicitly selected case with eight linked results. A distinct condition has its own case and a documented adverse unit can be linked without a failed point.
- An unassessed point, a passing point, a unit without an adverse condition and a selection spanning different lines or facilities are rejected. A retry after an interrupted grouping completes only the missing links. The original measurements remain available.
- A responsible engineer can close an invalid finding with documented reasons and can close a valid justified USE_AS_IS finding with a disposition. An unresolved material replacement cannot close internally. Each original failure is retained after a permitted closure.
- Before release, the supplier cannot see the case. A valid release enters Supplier Response and sends the named entitled contact a link to the cleared content. An ineligible recipient, missing basis or approved PPAP with a new supplier obligation leaves the case internal without a notice. Grouping and release do not create a supplier NCR.

**Information needed for this task:** IN-03: Supply the approved engineer fallback and internal route for unassigned or approval-cutoff cases. IN-06: Supply the supported method for identifying each grouping action, saving multiple links safely and recovering after simultaneous requests, a missed acknowledgement or a notification failure. IN-07: Supply the supported record, stage and field-access method and actual eligible recipients so a release can establish the intended audience before notification. IN-08: Supply SIA’s rules for compatible grouping, post-link corrections, valid internal dispositions and mandatory response depth so the action can enforce them.

**Specification references:** [Grouping and engineering decisions](objects.md#failure) [Program intake and approval](objects.md#program) [Effective scope and stage access](security.md) [Grouped findings](verification.md#at-08) [Approval cutoff](verification.md#at-10)

**Assumptions and open questions:** The business decision on whether observations describe one condition rests with the authorized reviewer. The proposed action suggests compatible cases and requires an explicit selection.

### IMP-12 — Collect supplier responses and issue replacement shipments

**Task ID:** IMP-12

**Title:** Collect supplier responses and issue replacement shipments

**Category:** Supplier response and replacement

**Objective:** Let the released supplier answer the engineer and place replacement parts in the correct physical consignment while preserving the original failure and delivery.

**Detailed scope:** Configure Submit Response and Return for Clarification. Apply the released response depth, protect previous rounds and issue or resume a draft replacement line for its original event and failure. Handle distinct dispatches in the same shipment and keep control of additional physical returns with the engineer.

**Deliverable:** A supplier response workflow with conditional answers, recoverable replacement draft creation, scoped clarification and engineer notification.

**Work needed first:** IMP-04, IMP-05, IMP-10, IMP-11

**What is waiting:** Partly waiting. Configure response controls, clarification forms and fixed shipment and event mappings. Final dispatch recovery, scoped access, exception handling and quantity allocation depend on the supplied methods and decisions.

**Recommended implementer role:** Senior Consultant

**Recommended reviewer/approver role:** Product Build Manager (Senior Consultant)

**Why this role is recommended:** Submitting one answer can affect a case, a shipment and several independently secured lines. The implementer must distinguish authorized split deliveries from repeated attempts and avoid duplicate quantities.

What the earlier tasks provide: The enabled event and intake status and PPAP approval cutoff that govern new supplier obligations. The Pilot Shipment draft, Creation Token, replacement line fields, Dispatch Token and ordinary Submit Shipment action. The supplier-facing failure fields and form, Supplier Response and Verification stages, and internal review form. A released failure with an eligible Supplier Recipient, frozen requirements for the current round and a governed disposition.

**Fields and features to set up:**

| Field or feature | What to set up |
|---|---|
| Submit Response | Enable only in Supplier Response for the released recipient who remains authorized for this entity and classification. Require Supplier Response plus Root Cause or Corrective Action individually when the released flag for that field is TRUE. Validate the allowed fields, cleared response documents and current case at save. |
| REWORK response | Have the supplier identify the affected physical units in the released response for the engineer. Use cleared unit identifiers in that exchange. Keep the underlying Unit Inspection, Attribute Result and original photographs internal. |
| Replacement dispatch authorization | For REPLACEMENT, tie each deliberate authorized dispatch to one immutable identity. Recheck the exact event part, supplier entity, facility, approved quantity allocation and current intake at selection and at save. Check PPAP.Approved At on replacement initiation and retry. An outstanding obligation after approval goes back to the engineer for internal resolution. |
| Physical consignment selection | Offer a new Pilot Shipment draft or an authorized unsubmitted draft for the same physical dispatch and shipping entity. When the action creates the header, set Pilot Shipment.Creation Token from the stable create identity, which includes the dispatch token for that creation. Resolve the existing header on retry. Exclude the originally received shipment and unrelated or submitted drafts from selection for new lines. |
| Replacement line | Within the selected draft, create one Pilot Part Data Log per authorized dispatch. Set Shipment to that header, Event Part to the affected log’s exact Event Part, Originating Failure to the current failure and Dispatch Token to its authorized identity. Make the failure, event and token read only to the supplier. Return the draft for quantity and packet completion through normal Submit Shipment. |
| Shared physical units | Keep distinct dispatches on separate lines even for the same Event Part. When two failures concern the same physical replacement units, have the engineer assign their quantities to one primary dispatch before submission and document the other case’s verification against it. Hold any multi-case credit pending the agreed allocation rule. |
| Response completion and notice | Once the required response and applicable replacement Records are saved, freeze this round, remove supplier Edit, move the case to Verification and notify its responsible engineer with a minimal authenticated link. Keep any enduring supplier View limited to released content while current entity and classification eligibility holds. |
| Return for Clarification | Enable only in Verification for the responsible program engineer. Capture supplier-safe feedback and requested depth, validate the eligible recipient again, retain earlier issued wording and submitted evidence in internal audit, and reopen the same case in Supplier Response. Notify that recipient after the authorized return is saved. |

**Build instructions:**

1. At Submit Response, validate the current actor, released case, disposition, response and each requested detail before changing a stage or creating a shipment. For REWORK capture the affected unit identification for the engineer. For REPLACEMENT, obtain the approved dispatch identity and reject incompatible source context.
2. Look up the original dispatch by its stable identity before creating anything. If a matching line already exists, validate its failure, event, entity and header, and reuse it. Complete only the missing part of an interrupted operation. If the saved identity belongs to another context, stop for internal reconciliation. A tracking number can describe the shipment but cannot establish dispatch identity.
3. For a genuinely new line, validate the selected draft or create one for this physical consignment and recover it by Creation Token if an acknowledgement is lost. Put the new line under that header with its own Dispatch Token. Prevent simultaneous submissions from creating duplicate headers for the same creation or duplicate replacement lines. A supplier may declare its allocated quantity once per line, then submit the authorized lines in the usual shipment process.
4. Complete the response only after all required Records for that action can be reconciled. Present the authorized draft to its supplier, freeze the response, remove supplier Edit and advance the case to Verification. Send the engineer notice once the save succeeds and recover any missed delivery against that same submission.
5. On Return for Clarification validate the current engineer, cleared feedback and recipient entitlement. Prevent new obligations after PPAP approval. Retain prior response rounds, reopen editing of the current released fields only and notify the current recipient after saving. A repeat of an existing replacement instruction resumes its original dispatch. A genuinely additional dispatch requires a separate documented engineer authorization and its own token.

**How to check the result:**

- A recipient can submit a plain response when both flags are FALSE. When a flag is TRUE, missing just that answer blocks submission. An unrelated supplier or revoked contact cannot act through the form or its direct action.
- Two authorized dispatches to one shipping entity for one consignment can share one header. Each line points to its own event part and originating failure and declares its quantity once. Distinct cases for the same event part keep distinct lines. Reusing the same physical units across cases cannot add another shipped quantity.
- A concurrent retry or a lost acknowledgement after header or line creation recovers the same header and line. An unrelated facility, mismatched event, original received shipment, or approval cutoff prevents a new dispatch. The response cannot advance on an incomplete required dispatch.
- A successful submission freezes the response in Verification. A clarification return preserves the prior round and opens only the allowed fields on the same case. Repeating the dispatch instruction recovers the existing draft or line. A separately authorized additional delivery receives a new dispatch identity.

**Information needed for this task:** IN-03: Supply the approved handling of an already released obligation when PPAP approval or cancellation changes eligibility, including the internal exception route. IN-06: Supply a supported way to enforce unique replacement dispatches with ordinary NULL tokens and recover the same draft, line, round and notification after an interruption or concurrent submission. IN-07: Supply the supported checks for effective supplier access, authorized draft selection, staged edits, document access and withdrawal of response editing on submission. IN-08: Supply mandatory response depth, rules for separately authorized split dispatches, permitted corrections and quantity attribution where distinct cases concern the same physical replacements.

**Specification references:** [Supplier response, replacement and clarification](objects.md#failure) [Shipment identity](objects.md#shipment) [Replacement line and packet](objects.md#log) [Replacement and rework](verification.md#at-09) [Approval cutoff](verification.md#at-10) [Supplier access](security.md)

**Assumptions and open questions:** One physical consignment may carry separate authorized dispatches. Any policy crediting the same physical units to multiple cases remains open.

### IMP-13 — Issue same-unit reinspection and verify the disposition

**Task ID:** IMP-13

**Title:** Issue same-unit reinspection and verify the disposition

**Category:** Reinspection and failure closure

**Objective:** Give the engineer traceable evidence that rework or replacement resolved the condition before closing its case.

**Detailed scope:** Configure Authorize Internal Rework, Issue Reinspection and Close Verified. Keep each rework attempt tied to its affected physical units and original checklist. For replacement, require the new delivery, receipt, inspection and finding outcomes. Provide a Pilot-side NCR entry only if its owner supplies an approved interface.

**Deliverable:** Engineer actions for initiating reinspection, verifying the material outcome and closing the case, with an independently authorized optional entry to Supplier Nonconformance.

**Work needed first:** IMP-06, IMP-07, IMP-08, IMP-10, IMP-12

**What is waiting:** Partly waiting. Configure the internal action forms, unit-selection rules and closure evidence checks. Issuing and recovering reinspection work requires the confirmed method and authority. The optional NCR entry stays disabled until its owner approves and supplies its interface.

**Recommended implementer role:** Senior Consultant

**Recommended reviewer/approver role:** Product Build Manager (Senior Consultant)

**Why this role is recommended:** These actions distinguish a second inspection of the same unit from a replacement unit, and must recover an interrupted assignment without fabricating evidence or allowing premature closure.

What the earlier tasks provide: The acknowledged receipt and assigned inspection for an incoming replacement line, including actual counts and receiver evidence. Inspection Request.Source Failure, Affected Prior Units, Issue Token, Operational Part, Inspector and Target Date, plus the source-unit and specification references. The Assigned request entry point, Begin Inspection unit generation against a fixed version, and completed inspection evidence. The Engineering Review and Verification stages, internal decision form, verification notes and Closed outcome. The frozen supplier response and replacement line carrying the original Event Part, Originating Failure and its traceable shipment.

**Fields and features to set up:**

| Field or feature | What to set up |
|---|---|
| Authorize Internal Rework | Enable in Engineering Review for the responsible program engineer when Disposition is REWORK. Require review basis, rework instructions, the distinct affected source units, the original pinned version, an eligible inspector and a target date. Issue or resume the assignment, then enter Verification while keeping the case internal. |
| Issue Reinspection | Enable in Verification for the responsible program engineer for authorized REWORK. Validate instructions, case, source units, pinned version, qualified inspector and target before issuing or resuming a reinspection request. Keep the case in Verification. Route a physical replacement through its new delivery, receipt and assignment. |
| Issued reinspection request | For each deliberate authorized rework attempt, create one Assigned Inspection Request or resume its existing Issue Token. Set Data Log to the affected line, Source Failure to this case, Operational Part to the line’s canonical part, Inspector and Target Date to the approved assignment and Affected Prior Units to the distinct selected physical units. Freeze that selection and retain the original pinned version as the required version for Begin Inspection. Leave other primary sources empty. |
| Rework unit identity | Propose the number of frozen affected units as the rework Requested Quantity for confirmation at Begin Inspection. Issue the request without creating units or answers. At handoff, Begin Inspection uses the original pinned version and maps each new Unit Inspection.Prior Unit to its affected physical unit. Preserve earlier measurements, instructions and source identity. |
| REWORK closure condition | Require the engineer to accept the completed, linked reinspection of the selected units. Keep a subsequent failed inspection attached to its own reviewed finding. Prevent closure on a merely assigned or incomplete request. |
| REPLACEMENT closure condition | Require a traceable submitted replacement consignment and line, acknowledged receipt, completed inspection of the fresh units and engineer acceptance of the resolution of any new findings. Check the exact Originating Failure and Event Part and any permitted primary dispatch attribution before giving credit. |
| Close Verified | Allow the responsible program engineer to close from Verification after checking the released response where applicable, disposition-specific evidence, Review Notes and Verification Notes. Require the basis and identity of the accepted work. End the case as Closed only after all checks succeed. |
| Optional Pilot entry to Supplier Nonconformance | Only when the NCR owner activates an approved interface, offer an explicit engineer action for a separately justified supplier NCR. Pass the retained Pilot Inspection Failure identity for the NCR owner’s Source Pilot Failure relationship, through the supplied operation. Check both audiences independently. Keep the Pilot entry unavailable while the NCR owner reports PILOT_FAILURE inactive or its receiving operation unapproved. |

**Build instructions:**

1. For either rework action, resolve the current program engineer and approved REWORK disposition. Select only distinct source units recorded against this failure, directly through Condition Failure or through a failed point’s unit. Check the same pilot line, part, original version, instructions, qualified inspector and due date. Reject a missing or incompatible selection before creating work.
2. Save the frozen selection and assignment against the stable Issue Token for this authorized attempt. If the token already exists, validate the original scope and recover the same request. Reject a different scope under that token. Reconcile the saved links, inspector and target before routing the assigned work. A genuinely new approved attempt gets a separate identity.
3. Enter Verification after successful internal rework authorization, or keep Verification active if the engineer issued a reinspection from that stage. Leave supplier access closed on an internal-only case. For a replacement use the new shipment line and its ordinary receipt and assignment. New replacement units have their own identities and empty Prior Unit.
4. At Close Verified, require evidence of inspection completion and verify the appropriate disposition condition. For an additional governed disposition apply its approved closure requirements. Document the basis in Review Notes and Verification Notes and preserve earlier failed results. Hold cases with missing evidence, unresolved new findings or unsupported multi-case credit in Verification.
5. For an independently justified NCR, enable the Pilot-side action only after the NCR owner has supplied a deployed operation and approved its data and audience. Validate the engineer’s access at both ends and pass only the explicitly approved values. The NCR owner controls its separate case, issue type, workflow, links and permissions.

**How to check the result:**

- Internal authorization for two affected units creates one assigned reinspection, freezes both source identities and creates zero new units or results. A simultaneous retry returns the same request. An unrelated unit or different scope under the same token is rejected.
- At Begin Inspection, the assigned inspector obtains two new unit rows against the original version with a distinct correct Prior Unit on each. The original answers remain intact. A replacement entering through a new receipt gets fresh units with empty Prior Unit.
- The engineer cannot close REWORK before a completed linked reinspection is accepted, or REPLACEMENT before the fresh shipment, receipt, completed inspection and resolution of new findings are evidenced. A successful Close Verified saves the engineer’s notes and terminates as Closed.
- A Pilot failure can proceed through verification with the optional NCR interface disabled. With an approved interface, only an explicitly initiated and independently authorized NCR receives the Pilot source identity. Failure creation and closure cannot automatically create a PIR, CAR or NCR.

**Information needed for this task:** IN-06: Supply the supported way to reserve one reinspection request per authorized Issue Token, freeze a multi-unit selection and recover a partially issued request without duplicate work. IN-07: Supply the supported method and actual eligible internal assignments for validating the program engineer, inspector and any independently authorized NCR entry. IN-08: Supply permitted reinspection approvers, correction and other disposition criteria, and the allocation rule governing any secondary case verified against a primary replacement. IN-09: For the optional NCR entry, supply NCR owner approval, the enabled receiving operation, Source Pilot Failure identity, allowed data and independent audience. This decision gates only the optional Pilot-side entry.

**Specification references:** [Failure verification actions](objects.md#failure) [Reinspection request and unit creation](objects.md#request) [NCR ownership and optional interface](boundaries.md) [Replacement and same-unit rework](verification.md#at-09)

**Assumptions and open questions:** The NCR owner’s current design leaves PILOT_FAILURE inactive. Only an approved Pilot-side entry is in scope. The NCR owner controls deployment of its target-side relationship and process.

### IMP-14 — Connect shared inspections to PPAP evidence and Safe Launch

**Task ID:** IMP-14

**Title:** Connect shared inspections to PPAP evidence and Safe Launch

**Category:** Integration

**Objective:** Allow an authorized PPAP sample or Safe Launch request to use the shared inspection and let PPAP consume completed, versioned evidence.

**Detailed scope:** Add the optional PPAP sample and Safe Launch request entry points, the completed-result handoff to the PPAP Inspection Result Link and access-controlled history for Safe Launch handover. Bind each connection only when its source, permissions and evidence contract are supplied.

**Deliverable:** Separately enabled source actions and a completed-result connection that preserve the inspection purpose, original checklist and PPAP review decision.

**Work needed first:** IMP-07, IMP-08

**What is waiting:** Partly waiting. The source mappings and handoff fields can be configured. Activation of each connection waits for its respective external identity, access rules, completion policy and supported proof of the result version or controlled artifact.

**Recommended implementer role:** Senior Consultant

**Recommended reviewer/approver role:** Principal Consultant

**Why this role is recommended:** Three origins share the same unit inspection. A source-specific connector must keep their histories distinct and let the PPAP engineer decide whether a result supports the relevant element.

What the earlier tasks provide: The request provides separate typed source fields, inspector, due date, issue identity, Operational Part and Specification Version. Eligible requests can create and complete unit work, preserving a frozen release and inspection evidence.

**Fields and features to set up:**

| Field or feature | What to set up |
|---|---|
| Request from PPAP Element | Create the request on the Pilot side only when the authorized current sample element calls it. Bind Source Element and leave Data Log and Safe Launch Context empty. Use the caller’s validated part, named inspector, target date, whole-unit quantity and immutable issue identity. Start in Assigned. |
| Request from Safe Launch | When the owner’s governed execution source calls Pilot, bind Safe Launch Context and leave Source Element and Data Log empty. Carry the validated part, named inspector, target date, quantity and issue identity into Assigned. Apply the Safe Launch purpose and its independently released checklist. |
| Completed specialist result for PPAP | Expose the authorized Completed Inspection Request or its owner-approved Inspection Result adapter. Supply the exact result identity, frozen Specification Version Reference and Result Version Reference. Each text reference must fit the PPAP limit of 255 characters. Keep the referenced unit and point evidence under its original access controls. |
| Safe Launch history handover | Expose the authorized pilot history and source checklist version for selection by the Safe Launch owner. Product Management may copy and refine selected pilot characteristics under a separately governed Safe Launch version. Keep the original and in-progress pilot requests on their pinned version. |

**Build instructions:**

1. On each optional issue action validate the acting user and eligible source, purpose, model, drawing/revision, part, supplier/facility where applicable and lifecycle. Require exactly one typed source and resolve its program-specific checklist at Begin Inspection. Reject competing source references and caller/part mismatches. Reuse the issued request and work item on retry of the same source operation.
2. Enable each optional caller only once its owner has supplied the governing failure-routing and completion rules. Leave other independently configured callers available. Keep the pilot shipment and replacement actions available only to eligible pilot-origin work. Keep Safe Launch recurrence and target setting with its owning program.
3. At PPAP attach and submit, recheck reader, authorized assignee/action, element compatibility, result status, part, drawing, purpose and the frozen specification/result identities. Return eligible evidence for PPAP to link to that specific element in Work In Progress. A compatible pilot result can be linked later without changing its Data Log origin or adding Source Element. Reject unresolved versions, mutable latest-version pointers and inaccessible results.
4. At element submission deliver the exact result and version references to the PPAP-owned link and its current Evidence Snapshot. Use the request identity as the immutable result version only when the entire completed result, its children and files are protected. If the supplying system offers a mutable result, deliver a controlled accepted artifact for PPAP to preserve in Evidence Snapshot.Files at Submit with its source/version reference. Return the evidence as ineligible for submission when neither route is available.
5. Return the evidence for review when the inspection completes. PPAP retains Element, Inspection Result, Accepted?, Acceptance Comment and Evidence Snapshot on its own link. Its engineer explicitly accepts evidence for a required associated element. Leave the original review decision with its snapshot. Keep unrelated pilot failures outside that element’s acceptance check.

**How to check the result:**

- A standalone PPAP sample starts with only Source Element and no shipment. A separately enabled Safe Launch starts with only its own context and released checklist. Replaying either issue operation returns the same request. A purpose without an approved source/completion policy stays unavailable while eligible pilot shipment work proceeds.
- An authorized assignee links a compatible completed result to the applicable PPAP element. The submitted record still resolves the same result and checklist after a new release. A mutable specialist result supplies a controlled snapshot artifact at submit. An unauthorized reader is denied protected evidence.
- A later PPAP link to a pilot result preserves its Data Log origin. A required element relying on the result still requires explicit engineer acceptance. An unrelated pilot failure does not block that element. A copied Safe Launch checklist change leaves the pilot inspection intact.

**Information needed for this task:** IN-02: Supply the operational Part, PPAP element, model, revision, facility and lifecycle relationships used to check request scope and compatibility. IN-04: Supply the released purpose-specific checklist identities and stable references to original and copied specifications. IN-06: Supply the supported source issue and acknowledgement method that reuses the same issue identity on retry. IN-07: Supply the current internal user, reader and file authorizations that guard shared history and the evidence handoff. IN-09: Supply the approved PPAP and Safe Launch source actions, source and result bindings, purpose-specific failure and completion rules, and immutable result proof or accepted artifact and submission method.

**Specification references:** [Shared inspection source rules](objects.md#request) [PPAP evidence and Safe Launch handover contracts](boundaries.md#contracts-with-other-owners) [PPAP Inspection Result Link](../../ppap/solution_specification/ppap-target-field-contract.md#47-ppap-inspection-result-link) [PPAP evidence acceptance case](verification.md#at-10) [Safe Launch handover case](verification.md#at-13)

**Assumptions and open questions:** None

### IMP-15 — Define the six Pilot Groups and Rights

**Task ID:** IMP-15

**Title:** Define the six Pilot Groups and Rights

**Category:** Access administration

**Objective:** Give each Pilot role the minimum reusable Right for its work.

**Detailed scope:** Create the six Employee Groups and their named Rights. Grant direct catalogue access by role and reserve operational access for authorized Records and workflow actions.

**Deliverable:** Six assignable role Rights and an explicit direct-permission matrix for both catalogues and all eight operational Objects.

**Work needed first:** IMP-01

**What is waiting:** Groups and Rights can be defined when the Objects exist. Supplier membership and the exact catalogue Create mask depend on site security and SRM.

**Recommended implementer role:** Consultant

**Recommended reviewer/approver role:** Senior Consultant acting as security build approver

**Why this role is recommended:** The assignments combine routine Right administration with catalogue masks and effective access inherited from other memberships.

What the earlier tasks provide: All ten security-enabled Objects exist as distinct grant targets.

**Fields and features to set up:**

| Field or feature | What to set up |
|---|---|
| Pilot Part Data Application - Supplier Participant Group | Create the Employee Group and assign Pilot Part Data Application - Supplier Participant Right through Employee Administration. Use the Group description “Authorized supplier contacts use this Group to prepare and submit their entity's consignments, review their submitted shipment data and respond to failures explicitly released to them.” |
| Pilot Part Data Application - Program Engineer Group | Create the Employee Group and assign Pilot Part Data Application - Program Engineer Right through Employee Administration. Use the Group description “SIA engineers use this Group to establish pilot scope for their assigned PPAPs, maintain the inspection team, review failures and determine disposition within their program remit.” |
| Pilot Part Data Application - Receiving Lead Group | Create the Employee Group and assign Pilot Part Data Application - Receiving Lead Right through Employee Administration. Use the Group description “SIA inspection-team leads use this Group to acknowledge receipt, record discrepancies and allocate inspection work for the teams they lead.” |
| Pilot Part Data Application - Inspector Group | Create the Employee Group and assign Pilot Part Data Application - Inspector Right through Employee Administration. Use the Group description “Assigned SIA inspectors use this Group to begin inspection requests, record unit and attribute results, and link failed responses to a failure for engineering review.” |
| Pilot Part Data Application - History Reader Group | Create the Employee Group and assign Pilot Part Data Application - History Reader Right through Employee Administration. Use the Group description “Authorized SIA staff use this Group to read inspection, receipt and failure history and run reports for the supplier and program contexts they may access.” |
| Pilot Part Data Application - Reference Steward Group | Create the Employee Group and assign Pilot Part Data Application - Reference Steward Right through Employee Administration. Use the Group description “Designated SIA stewards use this Group to maintain shipment methods and dispositions and retire values from future selection.” |
| Operational Objects | Leave direct Create, View, Edit, Delete, Archive and Restore blank on Pilot Part Program, Pilot Event Part, Pilot Shipment, Pilot Part Data Log, Inspection Request, Unit Inspection, Attribute Result and Pilot Inspection Failure for all six Rights. |
| Pilot Shipment Method | Grant View to Supplier Participant, Program Engineer, Receiving Lead and History Reader. Grant Create, View and Edit to Reference Steward. Leave Inspector blank. |
| Pilot Disposition | Grant View to Supplier Participant, Program Engineer and History Reader. Grant Create, View and Edit to Reference Steward. Leave Receiving Lead and Inspector blank. |

**Build instructions:**

1. Map catalogue View to View in Inventory and View Details. For the steward add Edit Details and the site-confirmed narrow Create permission. Leave Delete, Hard Delete, Archive and Restore ungranted on all six Rights.
2. Keep Group membership governed through Employee Administration and SRM. Use distinct membership for a steward who also needs history. Reconcile overlapping or inherited grants before adding users to these Rights.

**How to check the result:**

- A steward can add, read and edit either catalogue and retire a used value by changing Active?. An inspector’s Pilot Right grants direct access to neither catalogue.
- An individual holding only one of these Rights has no blanket operations on the eight operational Objects. A supplier’s catalogue View gives no access to the Settings maintenance screen or another entity’s Records.

**Information needed for this task:** IN-07: The site security owner supplies the narrow Create mask, effective inherited permissions and the mapping from authenticated SRM users to scoped supplier membership.

**Specification references:** [Groups and Rights](security.md#1-groups-rights-and-tabs) [Direct Object permission matrix](security.md#2-direct-object-permissions)

**Assumptions and open questions:** Membership administration and the existing PPAP management-handover role belong to their current owners.

### IMP-16 — Enforce supplier, program and assignment access

**Task ID:** IMP-16

**Title:** Enforce supplier, program and assignment access

**Category:** Record and field security

**Objective:** Limit Records, actions and files to the supplier, program and work each person is authorized to see.

**Detailed scope:** Bind the six Pilot Rights to Record, field and stage permissions. Apply current entity and classification together on each line, enforce assignment and release where needed, and reconcile access when a manager hands a program over.

**Deliverable:** A Record, workflow, field and file access policy for details, inventories, actions, exports, history and downloads.

**Work needed first:** IMP-04, IMP-06, IMP-08, IMP-09, IMP-11, IMP-12, IMP-13, IMP-15

**What is waiting:** Cross-scope routing and external file release wait for demonstrated site support for intersecting permissions, private files and revocation.

**Recommended implementer role:** Senior Consultant

**Recommended reviewer/approver role:** Principal Consultant acting as security design approver

**Why this role is recommended:** A permissive rule could expose another supplier’s program through a shared shipment, historical result or attachment.

What the earlier tasks provide: Program launch, reassignment and closure supply their authority and intake controls. Receipt and assignment supply line-level team, actor and routing fields. Start and completion define when children can be generated or edited. Result and unit views distinguish editable responses from fixed instructions. Failure review and release distinguish private engineering fields from released supplier content. Response and replacement provide actions specific to a released case and recipient. Verification and reinspection expose their action targets and lineage. Named role Rights and direct catalogue grants exist for scoped permission assignments.

**Fields and features to set up:**

| Field or feature | What to set up |
|---|---|
| Shipment submission | Allow an eligible Supplier Participant to create its entity’s draft through the scoped action, edit only its eligible draft lines and submit. Revalidate entity, PPAP, event, part and submission authority together at commit. Retain read-only submitted logistics, permitted own lines and packet files while current scope holds. |
| Released failure response | Grant the current eligible supplier recipient View of released description, issued direction, response depth and cleared evidence. Grant Edit only on approved response fields during Supplier Response. End Edit on submission. Retain scoped View of previously released supplier content. |
| Assigned Program Engineer | Allow launch and maintenance for the assigned PPAP or program. Allow authorized program-scoped logistics, inspection and failure View. Limit disposition and release edits to the responsible engineer at the permitted stage. Protect captured measurements and supplier evidence. |
| Receiving Lead | Grant shared logistics View when at least one submitted line belongs to the lead’s eligible team and context. Permit receipt, discrepancy and initial assignment on that line. On its open Inspection Request grant the authorized lead scoped View/Perform Workflow Action for reassignment and target-date revision, with Edit limited to the eligible inspector and current target. Retain the issued line assignment and original date. |
| Assigned Inspector | Grant necessary line, packet and released instruction View. Permit the assigned inspector to confirm count and begin while Assigned. During In Inspection grant scoped observation, point and evidence entry and failure linking. Remove edit authority on completion or reassignment. |
| History Reader | Apply current supplier entity and program classification to program, event part, shipment, log, request, unit, point and permitted failure history. Filter choices, drilldowns, exports and totals by the same scope. Grant subsequent reads through a separate enduring entitlement. |
| Protected fields and documents | Tag receipt discrepancies, routing, inspector and target dates for internal access. Tag Review Notes and Verification Notes for the responsible engineer. Protect source results and private evidence. Expose supplier-cleared material through the released case only. Keep audit values and workflow history containing private text internal. |
| Mixed-consignment access | Filter each line, child, packet and aggregate independently. Show authorized common logistics on the header. Suppress counts, filenames, filtered choice labels or linked Records that would disclose a withheld line. |
| Program handover | Bind the authorized manager’s existing handover to reclassification of the named contexts, including closed Records. Audit actor, time, old and new classification, affected contexts and exceptions. Withhold newly expanded access during partial processing and reconcile missing updates on retry. Preserve ownership, stages, membership and measurements. |

**Build instructions:**

1. Evaluate current subject, entity, classification and assignment or release together on the same Record on every read and write. Use verified scoped Record grants and stage grants. Leave ordinary M:1 Permission Source unset on all Pilot relationships because separate grants combine by union.
2. Grant View/Perform Workflow Action on the eligible action. Apply server-side field allowlists to updates, imports, bulk actions and APIs. Use the same protection for direct URLs, related grids, reports, audit, previews and downloads. Resolve current notification recipients after commit and send an authenticated link with minimal text.
3. Bind the Person Responsible and Immediate Supervisor to eligible scope. Standard stage security gives both View and Edit, and custom stage security still gives both View. Hold confidential routing until an effective boundary is demonstrated. Revoke former assignees’ action grants and reevaluate any independent enduring View.

**How to check the result:**

- For a shipment with two differently classified lines, a lead sees only the eligible line and its files. A filter, direct URL or export gives the same result and reveals no hidden line count.
- A supplier sees only its released case communication. Direct access to internal point images, engineering notes, private audit and another supplier’s case fails. A former inspector cannot edit through an old link.
- A partially completed handover grants no premature access. After retry, current readers see only the newly eligible contexts, including historical data, with the original ownership and measurements intact.
- The authorized team lead can reassign an open request or revise its target, with a reason recorded and the issued assignment preserved. A lead from another team and the former inspector cannot perform those actions.

**Information needed for this task:** IN-02: SRM and PPAP supply authoritative current entity, classification and assignment identities for each Record. IN-07: Site security supplies the supported intersection, revocation, file controls, supervisor behavior and management-handover mechanism.

**Specification references:** [Eligibility and operations](security.md#3-eligibility-and-record-level-operations) [Protected surfaces](security.md#4-protected-surfaces-and-dependencies) [Direct-access cases](security.md#5-acceptance-at-direct-access-boundaries)

**Assumptions and open questions:** The way the tenant enforces intersecting scopes is open. A limited form or menu cannot enforce this boundary. Apply the same source-specific checks when an optional PPAP sample or Safe Launch connection becomes available.

### IMP-17 — Build Event Readiness and Part Inspection History

**Task ID:** IMP-17

**Title:** Build Event Readiness and Part Inspection History

**Category:** Reporting and inventories

**Objective:** Show engineers what is still due for a build and let authorized readers trace a part’s results to their source.

**Detailed scope:** Build Event Readiness from enabled event-part selections and Part Inspection History from Operational Part. Apply access before calculating measures and separate originals, rework and replacement.

**Deliverable:** Two scoped reporting views with distinct counting rules, empty-result messages and drilldowns to permitted source Records.

**Work needed first:** IMP-03, IMP-06, IMP-08, IMP-09, IMP-12, IMP-13, IMP-16

**What is waiting:** Report layout and measures can be configured using the named source fields. The reporting owner must supply supported joins and distinct counts before the readiness and yield figures can be accepted.

**Recommended implementer role:** Senior Consultant

**Recommended reviewer/approver role:** Senior Consultant serving separately as reporting build approver

**Why this role is recommended:** Cross-Object joins must preserve expected parts with no receipt and prevent totals from revealing restricted lines.

What the earlier tasks provide: Enabled event parts identify expected demand and the PPAP-owned event supplies its physical build start. Receipt logs distinguish actual quantities, nonreceipt, assignment and outstanding lines. Completed original requests provide units due, authorized exclusions and completed units. Assessed points and unit conditions distinguish failed units from individual failed measurements. Replacement lines carry their source failure and separate dispatch identity. Reinspection and closure supply prior-unit links and distinct case outcomes. Access conditions and field permissions filter the sources before grouping and drilldown.

**Fields and features to set up:**

| Field or feature | What to set up |
|---|---|
| Event Readiness | Start from distinct enabled Pilot Event Part Records. Left-match authorized receipts and completed original requests. Keep selected parts with zero shipments. Filter by model, event, PPAP, facility or shipping depot, canonical part, inspection purpose and pinned version. Flag missing or unfinished work against the physical build start. When the model lead changes the event start, show affected open targets to their owners for review through the agreed reporting view. Preserve the original issued target and any subsequent authorized revisions. |
| Expected parts and receipts | Count distinct expected event-part selections. Sum Shipped Quantity and Received Quantity once per eligible line before joining units or points. Show NULL receipt as awaiting acknowledgement and zero as confirmed nonreceipt. List withdrawals and replacement lines separately. |
| Inspection progress | For each acknowledged line show actual receipt, authorized exclusions, resulting units due and completed original units. Flag pending confirmation and unreconciled discrepancies. Keep rework and replacement outside original demand. Display “No eligible units” for an empty unit denominator. |
| First-pass unit rate | Count distinct completed original units with no failed assessed point and no adverse unit condition. Divide by all completed original units in scope. Count a unit once even if it has several failed points. |
| Point pass rate | Divide passed assessed points by all assessed points in the same part, purpose and version scope. Use completed originals for first-pass figures. Label whether a point summary includes in-progress measures. Display “No assessed points” for an empty point denominator. |
| Open and resolved conditions | Count distinct Pilot Inspection Failure Records by stage and disposition. Drill through to permitted point observations, released communication, replacement lines and reinspection. Count repeated observations separately from distinct conditions. |
| Part Inspection History | Start with the authorized Operational Part. Show development, PPAP-sample and Safe Launch results with purpose, exact release and original or reinspection identity. Provide scoped drilldowns to logs, units, points and cases, including from the existing internal part-history and handover entry points when available. |

**Build instructions:**

1. Apply Record and field checks to the source rows before joins, choice lists, counts and export. Use the supported reporting mechanism for left joins and distinct counts. Offer Event Readiness from the scoped reporting workspace alongside Part Inspection History.

**How to check the result:**

- With nine completed original units of ten points each and one point failed on each of two units in one grouped case, first-pass yield is 7/9, point pass rate is 88/90 and the distinct condition count is 1.
- An enabled part with no shipment remains visible as outstanding. A NULL receipt and a confirmed zero display differently. Drilling into a unit leaves the line shipment total unchanged.
- Two users with different classification entitlements receive totals and drilldowns computed from their own allowed lines. Rework adds a linked measurement and leaves the original denominator intact.
- Moving the build date changes the readiness comparison and surfaces affected open targets. The earlier issued target and completed inspection evidence stay available.

**Information needed for this task:** IN-03: The PPAP and receiving owners supply how to surface a changed physical build date to those responsible for outstanding targets. IN-10: The reporting owner supplies supported left joins, distinct counts and approved response times on representative workloads.

**Specification references:** [Event readiness and inspection history](README.md#reporting) [Process acceptance](verification.md#acceptance-cases) [Report security](security.md#4-protected-surfaces-and-dependencies)

**Assumptions and open questions:** Event Readiness is reached through Inspection History in this plan, keeping the approved five Pilot Part menu entries. Inspection History can open with authorized Pilot results. Other purposes appear when their optional connections supply authorized Records.

### IMP-18 — Rename the application to Pilot Part Data and replace its tabs

**Task ID:** IMP-18

**Title:** Rename the application to Pilot Part Data and replace its tabs

**Category:** Application navigation

**Objective:** Let each role find Pilot Part Data by name and open its authorized work from the three approved tabs.

**Detailed scope:** At cutover, change the existing Shipping, Receiving and Inspection application’s Caption to Pilot Part Data on its deployed ID. Replace every pre-existing tab with Pilot Part, New Model Program and Settings in that order. Route the eight destinations by role.

**Deliverable:** The existing application appears as Pilot Part Data with three ordered tabs and eight role-filtered destinations.

**Work needed first:** IMP-02, IMP-03, IMP-05, IMP-06, IMP-09, IMP-10, IMP-15, IMP-16, IMP-17

**What is waiting:** The rename requires the deployed application ID. Tab replacement also requires the legacy tab IDs and the completed destination views and grants.

**Recommended implementer role:** Consultant

**Recommended reviewer/approver role:** Senior Consultant acting as application build approver

**Why this role is recommended:** Replacing a whole application menu affects existing navigation. The implementer must distinguish tab identities, view-level access and Object ownership.

What the earlier tasks provide: Shipment Methods and Dispositions have steward maintenance inventories. Program Setup provides the program, event-part and checklist entry point. The Supplier Consignment form provides the scoped shipment destination. The receiving queue provides line-level receipt and assignment. Inspection work and connected unit forms provide the Inspections destination. Internal Failure Review and Supplier Response provide separate eligible case views. The six named Rights are available for Use Application Tab. Record, field and stage security protect each destination reached from a menu or direct link. Inspection History provides scoped part history and access to Event Readiness.

**Fields and features to set up:**

| Field or feature | What to set up |
|---|---|
| Tab 1 · Pilot Part | Grant Use Application Tab to Supplier Participant, Program Engineer, Receiving Lead, Inspector and History Reader. Display the following five entries in the specified order, filtered by role. |
| Pilot Part → Shipments | Open the authorized shipment list and Supplier Consignment form for Supplier Participant, Program Engineer and Receiving Lead. |
| Pilot Part → Receiving | Open the scoped receipt and assignment queue for Receiving Lead. |
| Pilot Part → Inspections | Open inspection work for Inspector and Program Engineer. Apply assigned action permissions to changes. |
| Pilot Part → Failures | Open the authorized internal view for Inspector and Program Engineer. Route Supplier Participant to the release-filtered Supplier Response view. |
| Pilot Part → Inspection History | Open reporting for History Reader and Program Engineer. Link to Part Inspection History and Event Readiness under current scope. |
| Tab 2 · New Model Program | Grant Use Application Tab to Program Engineer only. Provide one destination, Program Setup, for the engineer’s authorized PPAP-linked programs. |
| Tab 3 · Settings | Grant Use Application Tab to Reference Steward only. Provide Shipment Methods and Dispositions as the two maintenance destinations. |

**Changes to the existing setup:**

| Existing field or screen | What needs to change |
|---|---|
| Existing SRI application tabs | Delete the pre-existing tabs from the verified application and replace them with the three approved tabs. Keep existing Object definitions outside the tab removal. |
| Application Caption (display name) | On the existing application, change Caption from Shipping, Receiving and Inspection to Pilot Part Data. Retain its System Name and deployed application ID. |

**Build instructions:**

1. Bind tab grants to the corresponding Pilot Part Data Application Rights and apply menu-level access to every entry. Use Application Tab supplies application visibility. Retain the separate scoped permission check on each destination.
2. At cutover, open the existing Shipping, Receiving and Inspection application by its verified ID. Set Caption to Pilot Part Data and retain the existing System Name. On that application, remove each legacy tab by its verified tab ID and publish Pilot Part, New Model Program and Settings in that order.

**How to check the result:**

- An engineer sees Pilot Part and New Model Program in order. A receiving lead sees only Pilot Part with Shipments and Receiving. A steward with no other role sees only Settings with the two lists.
- An inspector sees Inspections and Failures. A history-only reader sees Inspection History. A supplier sees Shipments and released Failures, and a direct link enforces the same restrictions.
- Navigation has exactly Pilot Part, New Model Program and Settings in order for a viewer with all six roles. Every legacy tab is absent and each of the eight destinations opens its intended view.
- An authorized user sees Pilot Part Data in the Applications dropdown and opens it. The application ID and System Name match their pre-cutover values, and the three approved tabs open under that application.

**Information needed for this task:** IN-01: Supply the deployed application ID, current System Name and complete legacy tab IDs for Shipping, Receiving and Inspection so the team can apply the rename and verify the same application after cutover.

**Specification references:** [Application and navigation](README.md#application-and-navigation) [Tab and menu grants](security.md#1-groups-rights-and-tabs) [Cutover acceptance](verification.md#at-14) [Application Caption and System Name](https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-community/app-builder/applications-tabs--703b8706db19.md#creating-applications)

**Assumptions and open questions:** The legacy tab names and native IDs were unavailable in the inspected exports.

## Work that depends on earlier tasks

Each arrow connects a configuration output to the assignment that uses it. Independent assignments can proceed together.

```mermaid
flowchart TD
  IMP_01["IMP-01 Create the ten Pilot Objects on the existing application"]
  IMP_02["IMP-02 Set up shipment methods and failure dispositions"]
  IMP_03["IMP-03 Set up the pilot program and the parts expected at each build"]
  IMP_04["IMP-04 Open a pilot from PPAP and close supplier intake"]
  IMP_05["IMP-05 Let suppliers submit a consignment and notify the receiving leads"]
  IMP_06["IMP-06 Confirm what arrived and assign each inspection"]
  IMP_07["IMP-07 Set up inspection requests, physical units and point results"]
  IMP_08["IMP-08 Generate and complete the assigned unit inspections"]
  IMP_09["IMP-09 Enter and assess measurements by unit or by attribute"]
  IMP_10["IMP-10 Build the failure case and its working forms"]
  IMP_11["IMP-11 Group inspection findings and route the engineer’s decision"]
  IMP_12["IMP-12 Collect supplier responses and issue replacement shipments"]
  IMP_13["IMP-13 Issue same-unit reinspection and verify the disposition"]
  IMP_14["IMP-14 Connect shared inspections to PPAP evidence and Safe Launch"]
  IMP_15["IMP-15 Define the six Pilot Groups and Rights"]
  IMP_16["IMP-16 Enforce supplier, program and assignment access"]
  IMP_17["IMP-17 Build Event Readiness and Part Inspection History"]
  IMP_18["IMP-18 Rename the application to Pilot Part Data and replace its tabs"]
  IMP_01 --> IMP_02
  IMP_01 --> IMP_03
  IMP_03 --> IMP_04
  IMP_02 --> IMP_05
  IMP_04 --> IMP_05
  IMP_05 --> IMP_06
  IMP_07 --> IMP_06
  IMP_01 --> IMP_07
  IMP_03 --> IMP_08
  IMP_05 --> IMP_08
  IMP_06 --> IMP_08
  IMP_07 --> IMP_08
  IMP_09 --> IMP_08
  IMP_10 --> IMP_08
  IMP_05 --> IMP_09
  IMP_06 --> IMP_09
  IMP_07 --> IMP_09
  IMP_01 --> IMP_10
  IMP_02 --> IMP_10
  IMP_03 --> IMP_10
  IMP_05 --> IMP_10
  IMP_07 --> IMP_10
  IMP_03 --> IMP_11
  IMP_04 --> IMP_11
  IMP_07 --> IMP_11
  IMP_09 --> IMP_11
  IMP_10 --> IMP_11
  IMP_04 --> IMP_12
  IMP_05 --> IMP_12
  IMP_10 --> IMP_12
  IMP_11 --> IMP_12
  IMP_06 --> IMP_13
  IMP_07 --> IMP_13
  IMP_08 --> IMP_13
  IMP_10 --> IMP_13
  IMP_12 --> IMP_13
  IMP_07 --> IMP_14
  IMP_08 --> IMP_14
  IMP_01 --> IMP_15
  IMP_04 --> IMP_16
  IMP_06 --> IMP_16
  IMP_08 --> IMP_16
  IMP_09 --> IMP_16
  IMP_11 --> IMP_16
  IMP_12 --> IMP_16
  IMP_13 --> IMP_16
  IMP_15 --> IMP_16
  IMP_03 --> IMP_17
  IMP_06 --> IMP_17
  IMP_08 --> IMP_17
  IMP_09 --> IMP_17
  IMP_12 --> IMP_17
  IMP_13 --> IMP_17
  IMP_16 --> IMP_17
  IMP_02 --> IMP_18
  IMP_03 --> IMP_18
  IMP_05 --> IMP_18
  IMP_06 --> IMP_18
  IMP_09 --> IMP_18
  IMP_10 --> IMP_18
  IMP_15 --> IMP_18
  IMP_16 --> IMP_18
  IMP_17 --> IMP_18
```

## Who covers each part of the build

| Part of the build | Responsible task | What happens |
|---|---|---|
| Pilot Object definitions, audit and document ownership | IMP-01 | Add. Create all ten non-inheriting Objects, enable Object security and audit and provide private-document owners for packets, internal evidence and cleared failure material. Required input: IN-01, IN-07. |
| Steward inventories and governed starting values | IMP-02 | Add. Supply Shipment Methods and Dispositions maintenance, sorted selectors, stable codes and retirement behavior. Required input: IN-05, IN-08. |
| Program Setup and Event Scope | IMP-03 | Add. Provide engineer ownership, event-part eligibility, working checklist links and scope withdrawal. Required input: IN-02, IN-03, IN-04. |
| Program launch, acknowledgement and Close Intake | IMP-04 | Add. Recover the same intentional launch, reconcile PPAP-owned event links, enforce approval cutoff and manage eligibility. Required input: IN-02, IN-03, IN-06. |
| Supplier Consignment and submission | IMP-05 | Add. Build scoped draft header and lines, submission and post-commit receiving notices. Handle one consignment across authorized contexts. Required input: IN-02, IN-05, IN-06, IN-07, IN-10. |
| Receiving Queue, Receipt and Assign Inspection | IMP-06 | Add. Acknowledge actual delivery, retain discrepancy evidence and issue or reassign one original request for each eligible line. Required input: IN-05, IN-06. |
| Inspection source binding and working stages | IMP-07 | Add. Provide the Assigned and In Inspection stage identities, controlled origins and generated unit/point structure. Required input: IN-02, IN-04. |
| Begin, exclude and complete inspection | IMP-08 | Add. Pin the release, generate the expected quantity and point set once, recover partial work, validate and freeze the completed result. Required input: IN-04, IN-05, IN-06. |
| Connected unit and point entry and assessment | IMP-09 | Add. Provide responsive unit and consolidated views with a shared save operation, typed evaluation, retained raw values and scoped media. Required input: IN-04, IN-10. |
| Internal Failure Review, Supplier Response and failure stages | IMP-10 | Add. Give internal and supplier audiences distinct case forms and configure stages and terminal outcomes. Required input: IN-07. |
| Open or link a finding, review and release | IMP-11 | Add. Group compatible occurrences once, route decisions to engineering, close internally or release the expressly cleared case to an eligible supplier. Required input: IN-07, IN-08. |
| Supplier response, clarification and replacement dispatch | IMP-12 | Add. Apply the requested response depth, preserve previous rounds and give each authorized replacement dispatch recoverable lineage to its case. Required input: IN-03, IN-06, IN-08. |
| Rework, verification and optional NCR source entry | IMP-13 | Add. Reinspect the same affected physical units on their original version, verify disposition-specific evidence and optionally open a governed NCR source entry. Required input: IN-08, IN-09. |
| Pilot side of specialist-result and Safe Launch connections | IMP-14 | Add. Issue authorized shared inspection work and return stable specialist evidence with a separate PPAP acceptance decision. Supply scoped handover history where enabled. Required input: IN-04, IN-09. |
| Six Employee Groups and six named Rights | IMP-15 | Add. Give role-specific direct catalogue operations and leave blanket operational grants empty. Required input: IN-07. |
| Record, field, attachment and handover permissions | IMP-16 | Add. Intersect supplier and classification scope per Record, constrain action and evidence access and reconcile changes to ownership or classification. Required input: IN-07. |
| Event Readiness and Part Inspection History | IMP-17 | Add. Include expected parts with no activity, compute yields and grouped conditions, and apply current access before counts and drilldown. Required input: IN-03, IN-10. |
| Pilot Part, New Model Program and Settings tabs | IMP-18 | Add. Configure these three tabs in order with the eight authorized menu destinations and role-specific Use Application Tab grants. Required input: IN-01. |
| All pre-existing SRI navigation tabs | IMP-18 | Remove. Remove the verified old tabs from the existing host application at cutover. The removal applies only to tab definitions. Required input: IN-01. |
| Application Caption | IMP-18 | Modify. At cutover, change the existing application Caption from Shipping, Receiving and Inspection to Pilot Part Data. Users see the new name in the Applications dropdown. Required input: IN-01. |
| Deployed application identity | — | Reuse. Use the existing Shipping, Receiving and Inspection application ID for Pilot Part Data and its ten new Objects. |
| Existing shipping, receiving and inspection Objects | — | Not applicable. Existing SRI Objects are outside the Pilot design. Their tab associations can be removed without deleting the Objects or their Records. |
| SRM supplier, facility and approved depot | — | Reuse. Consume authoritative identity, relationships and user eligibility. SRM governs membership and supplier scope. |
| Product Management Operational Part, Drawing and released checklist | — | Reuse. Consume canonical identities and stable immutable instruction content, scoped by purpose, part and drawing. Product Management owns authorship and release. |
| PPAP, model build events, included parts, event link and specialist result link | — | Reuse. Use PPAP-owned selections and links. PPAP owns the upstream launch action, acceptance, mandatory element gate and approval. |
| Safe Launch and Supplier Nonconformance | — | External. Their owners retain planning, optional interfaces, source-side relationships, frequency policies and downstream workflows. |
| Employee, Employee Group, current classification and handover authority | — | Reuse. Resolve assignments and scope through the existing employee directory, SRM and PPAP. |
| Release-one master data and historical information | — | External. Integration supplies the approved active/in-development part population. SIA owns access to legacy information. Historical Pilot execution, PPAP workflows and reusable evidence stay in legacy sources. |
| Pilot Part Program · PPAP | IMP-03 | Add. Declare the field SRIPRGPPAP (M:1 to PPAP, inverse disabled). |
| Pilot Part Program · Launch Token | IMP-03 | Add. Declare the field SRIPRGLaunchToken (Text, 255, unique). |
| Pilot Part Program · Engineer | IMP-03 | Add. Declare the field SRIPRGEngineer (M:1 to Employee, inverse disabled). |
| Pilot Part Program · Inspection Team | IMP-03 | Add. Declare the field SRIPRGInspectionTeam (M:1 to Employee Group, inverse disabled). |
| Pilot Part Program · Team Lead | IMP-03 | Add. Declare the field SRIPRGTeamLead (M:1 to Employee, inverse disabled). |
| Pilot Part Program · Accepting Shipments? | IMP-03 | Add. Declare the field SRIPRGAcceptingShipments (Yes/No). |
| Pilot Event Part · Event Context | IMP-03 | Add. Declare the field SRIEVPEventContext (M:1 to PPAP Pilot Program Link, inverse disabled). |
| Pilot Event Part · PPAP Part | IMP-03 | Add. Declare the field SRIEVPPPAPPart (M:1 to PPAP Part, inverse disabled). |
| Pilot Event Part · Working Checklist | IMP-03 | Add. Declare the field SRIEVPWorkingChecklist (M:1 to Product Management working inspection specification, inverse disabled). |
| Pilot Event Part · Enabled? | IMP-03 | Add. Declare the field SRIEVPEnabled (Yes/No). |
| Pilot Shipment · Shipping Entity | IMP-05 | Add. Declare the field SRISHPShippingEntity (M:1 to SRM Supplier Abstract, inverse disabled). |
| Pilot Shipment · Submitted By | IMP-05 | Add. Declare the field SRISHPSubmittedBy (M:1 to authenticated supplier user identity, inverse disabled). |
| Pilot Shipment · Creation Token | IMP-05 | Add. Declare the field SRISHPCreationToken (Text, 255, unique). |
| Pilot Shipment · Shipment Date | IMP-05 | Add. Declare the field SRISHPShipmentDate (Date). |
| Pilot Shipment · Shipment Method | IMP-05 | Add. Declare the field SRISHPShipmentMethod (M:1 to Pilot Shipment Method, inverse disabled). |
| Pilot Shipment · Tracking Reference | IMP-05 | Add. Declare the field SRISHPTrackingReference (Text, 255). |
| Pilot Shipment · Data Logs | IMP-05 | Add. Configure the related list SRISHPDataLogs (Inverse 1:M grid from Pilot Part Data Log.Shipment). |
| Pilot Part Data Log · Shipment | IMP-05 | Add. Declare the field SRILOGShipment (M:1 to Pilot Shipment, inverse Data Logs). |
| Pilot Part Data Log · Event Part | IMP-05 | Add. Declare the field SRILOGEventPart (M:1 to Pilot Event Part, inverse disabled). |
| Pilot Part Data Log · Shipped Quantity | IMP-05 | Add. Declare the field SRILOGShippedQuantity (Number, whole units > 0). |
| Pilot Part Data Log · Originating Failure | IMP-05 | Add. Declare the field SRILOGOriginatingFailure (M:1 to Pilot Inspection Failure, inverse disabled). |
| Pilot Part Data Log · Dispatch Token | IMP-05 | Add. Declare the field SRILOGDispatchToken (Text, 255, unique within replacement dispatches). |
| Pilot Part Data Log · Received Quantity | IMP-06 | Add. Declare the field SRILOGReceivedQuantity (Number, whole units ≥ 0). |
| Pilot Part Data Log · Receipt Note | IMP-06 | Add. Declare the field SRILOGReceiptNote (Text, 2000). |
| Pilot Part Data Log · Received By | IMP-06 | Add. Declare the field SRILOGReceivedBy (M:1 to Employee, inverse disabled). |
| Pilot Part Data Log · Received At | IMP-06 | Add. Declare the field SRILOGReceivedAt (Date/Time, time zone enabled). |
| Pilot Part Data Log · Inspector | IMP-06 | Add. Declare the field SRILOGInspector (M:1 to Employee, inverse disabled). |
| Pilot Part Data Log · Target Date | IMP-06 | Add. Declare the field SRILOGTargetDate (Date). |
| Pilot Part Data Log · Inspection Requests | IMP-06 | Add. Configure the related list SRILOGInspectionRequests (Inverse 1:M grid from Inspection Request.Data Log). |
| Inspection Request · Data Log | IMP-07 | Add. Declare the field SRIREQDataLog (M:1 to Pilot Part Data Log, inverse Inspection Requests). |
| Inspection Request · Source Element | IMP-07 | Add. Declare the field SRIREQSourceElement (M:1 to PPAP Element, inverse disabled). |
| Inspection Request · Safe Launch Context | IMP-07 | Add. Declare the field SRIREQSafeLaunchContext (M:1 to owner-approved Safe Launch execution source, inverse disabled). |
| Inspection Request · Source Failure | IMP-07 | Add. Declare the field SRIREQSourceFailure (M:1 to Pilot Inspection Failure, inverse disabled). |
| Inspection Request · Affected Prior Units | IMP-07 | Add. Declare the field SRIREQAffectedPriorUnits (M:N to Unit Inspection, inverse disabled). |
| Inspection Request · Issue Token | IMP-07 | Add. Declare the field SRIREQIssueToken (Text, 255, unique). |
| Inspection Request · Operational Part | IMP-07 | Add. Declare the field SRIREQOperationalPart (M:1 to Operational Part, inverse disabled). |
| Inspection Request · Inspector | IMP-07 | Add. Declare the field SRIREQInspector (M:1 to Employee, inverse disabled). |
| Inspection Request · Target Date | IMP-07 | Add. Declare the field SRIREQTargetDate (Date). |
| Inspection Request · Requested Quantity | IMP-07 | Add. Declare the field SRIREQRequestedQuantity (Number, whole units ≥ 0). |
| Inspection Request · Quantity Adjustment Reason | IMP-07 | Add. Declare the field SRIREQQuantityAdjustmentReason (Text, 2000). |
| Inspection Request · Specification Version | IMP-07 | Add. Declare the field SRIREQSpecificationVersion (M:1 to released Product Management inspection specification version, inverse disabled). |
| Inspection Request · Units | IMP-07 | Add. Configure the related list SRIREQUnits (Inverse 1:M grid from Unit Inspection.Request). |
| Unit Inspection · Request | IMP-07 | Add. Declare the field SRIUNTRequest (M:1 to Inspection Request, inverse Units). |
| Unit Inspection · Unit Number | IMP-07 | Add. Declare the field SRIUNTUnitNumber (Number, whole units ≥ 1). |
| Unit Inspection · Prior Unit | IMP-07 | Add. Declare the field SRIUNTPriorUnit (M:1 to Unit Inspection, inverse disabled). |
| Unit Inspection · Condition Notes | IMP-07 | Add. Declare the field SRIUNTConditionNotes (Text, 4000). |
| Unit Inspection · Condition Issue? | IMP-07 | Add. Declare the field SRIUNTConditionIssue (Yes/No). |
| Unit Inspection · Condition Failure | IMP-07 | Add. Declare the field SRIUNTConditionFailure (M:1 to Pilot Inspection Failure, inverse disabled). |
| Unit Inspection · Attribute Results | IMP-07 | Add. Configure the related list SRIUNTAttributeResults (Inverse 1:M grid from Attribute Result.Unit). |
| Attribute Result · Unit | IMP-07 | Add. Declare the field SRIRESUnit (M:1 to Unit Inspection, inverse Attribute Results). |
| Attribute Result · Released Attribute | IMP-07 | Add. Declare the field SRIRESReleasedAttribute (M:1 to immutable Product Management released specification attribute, inverse disabled). |
| Attribute Result · Confirmation | IMP-07 | Add. Declare the field SRIRESConfirmation (Yes/No). |
| Attribute Result · Measurement | IMP-07 | Add. Declare the field SRIRESMeasurement (Decimal, precision matches authorized source scale). |
| Attribute Result · Date Answer | IMP-07 | Add. Declare the field SRIRESDateAnswer (Date). |
| Attribute Result · Time Answer | IMP-07 | Add. Declare the field SRIRESTimeAnswer (Time, local time of day). |
| Attribute Result · Text Answer | IMP-07 | Add. Declare the field SRIRESTextAnswer (Text, 4000). |
| Attribute Result · Identifier Answer | IMP-07 | Add. Declare the field SRIRESIdentifierAnswer (Text, 255). |
| Attribute Result · Selected Option | IMP-07 | Add. Declare the field SRIRESSelectedOption (M:1 to Product Management released point option, inverse disabled). |
| Attribute Result · Assessed? | IMP-07 | Add. Declare the field SRIRESAssessed (Yes/No). |
| Attribute Result · Passed? | IMP-07 | Add. Declare the field SRIRESPassed (Yes/No). |
| Attribute Result · Failure | IMP-07 | Add. Declare the field SRIRESFailure (M:1 to Pilot Inspection Failure, inverse Failed Results). |
| Pilot Inspection Failure · Data Log | IMP-10 | Add. Declare the field SRIFLRDataLog (M:1 to Pilot Part Data Log, inverse disabled). |
| Pilot Inspection Failure · Internal Finding | IMP-10 | Add. Declare the field SRIFLRInternalFinding (Text, 4000). |
| Pilot Inspection Failure · Failed Results | IMP-10 | Add. Configure the related list SRIFLRFailedResults (Inverse 1:M grid from Attribute Result.Failure). |
| Pilot Inspection Failure · Review Notes | IMP-10 | Add. Declare the field SRIFLRReviewNotes (Text, 4000). |
| Pilot Inspection Failure · Disposition | IMP-10 | Add. Declare the field SRIFLRDisposition (M:1 to Pilot Disposition, inverse disabled). |
| Pilot Inspection Failure · Released Description | IMP-10 | Add. Declare the field SRIFLRReleasedDescription (Text, 4000). |
| Pilot Inspection Failure · Supplier Recipient | IMP-10 | Add. Declare the field SRIFLRSupplierRecipient (M:1 to authorized SRM supplier contact, inverse disabled). |
| Pilot Inspection Failure · Root Cause Required? | IMP-10 | Add. Declare the field SRIFLRRootCauseRequired (Yes/No). |
| Pilot Inspection Failure · Corrective Action Required? | IMP-10 | Add. Declare the field SRIFLRCorrectiveActionRequired (Yes/No). |
| Pilot Inspection Failure · Supplier Response | IMP-10 | Add. Declare the field SRIFLRSupplierResponse (Text, 4000). |
| Pilot Inspection Failure · Root Cause | IMP-10 | Add. Declare the field SRIFLRRootCause (Text, 4000). |
| Pilot Inspection Failure · Corrective Action | IMP-10 | Add. Declare the field SRIFLRCorrectiveAction (Text, 4000). |
| Pilot Inspection Failure · Verification Notes | IMP-10 | Add. Declare the field SRIFLRVerificationNotes (Text, 4000). |
| Pilot Shipment Method · Code | IMP-02 | Add. Declare the field SRIMTHCode (Text, 100, unique). |
| Pilot Shipment Method · Name | IMP-02 | Add. Declare the field SRIMTHName (Text, 255, localizable). |
| Pilot Shipment Method · Active? | IMP-02 | Add. Declare the field SRIMTHActive (Yes/No). |
| Pilot Shipment Method · Sort | IMP-02 | Add. Declare the field SRIMTHSort (Float). |
| Pilot Disposition · Code | IMP-02 | Add. Declare the field SRIDSPCode (Text, 100, unique). |
| Pilot Disposition · Name | IMP-02 | Add. Declare the field SRIDSPName (Text, 255, localizable). |
| Pilot Disposition · Active? | IMP-02 | Add. Declare the field SRIDSPActive (Yes/No). |
| Pilot Disposition · Sort | IMP-02 | Add. Declare the field SRIDSPSort (Float). |
