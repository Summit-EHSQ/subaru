# Pilot Part Data configuration

**Draft target · 30 November 2026.** The ten objects below belong to the existing application whose target caption is **Pilot Part Data**. The [application inventory and diagrams](README.md#inventory) index the definitions. The [interface contracts](boundaries.md) identify the external objects and the evidence for each binding.

All new object and field system names here are **proposed**, not tenant identifiers. The backticked names on the object headings are the proposed system names. For each directly declared field, concatenate the existing design prefix `SRI` (retained for the caption change), the owning object code (in section order `PRG`, `EVP`, `SHP`, `LOG`, `REQ`, `UNT`, `RES`, `FLR`, `MTH`, `DSP`), and the caption stripped of spaces and punctuation. For example `SRILOGReceivedQuantity` and `SRIRESAssessed` are different fields on different owners. Apply the same convention to newly configured inverse names. Dotted paths in the text use display captions. Check generated names against the global tenant namespace and its length limit before deployment. [Create a Field][fieldcreate] Use stable native record identity for links. Proposed internal display labels may use native record numbers where available. Confirm naming collisions, native identities and reference targets before binding. Each numbered section declares only local fields. “Inverse disabled” is a design choice, including on external targets. Every M:1 permits multiple source records for one target, subject to the business uniqueness rules below. Multi-select is explicitly identified. A grid reads its declaring reference, with no second stored foreign key. [Advanced Relationship Options][rel]

Use object security and audit for each object, including governed edits, selection changes and action outcomes. Restrict file access to the correct record and audience. Proposed scope is supplier entity and PPAP/program classification or the equivalent source classification, with record assignment layered on for changes. Location alone cannot resolve that intersection. The catalogues are internal configuration with the explicitly permitted selector values projected to forms. See the [security model](security.md). [Configuring Audit Trail for Objects][audit] · [Advanced Object Settings][private]

**Physical settings.** Number means whole number. Decimal means a fractional measurement in the author-specified unit. Preserve all source significant digits, test fractional limits and local decimal entry before setting storage precision. Date means calendar date in the operating site's business calendar. A Date/Time stamp uses server time with time zone enabled. Plain Text fields specify maximum characters. The three letter codes in examples do not require new catalogues unless a numbered section defines one. [System Types Options][fields] · [Enable Time Zone][tz]

**Action conventions.** Scope filters and responsive controls help the user enter data. Validate again on the server for workflow actions, editable grids, imports and direct updates. The action tables give business operation order for configuration and acceptance. Use the native workflow for stage, responsible person, action history and termination. “Notify” uses native task/notification delivery after the underlying work becomes available. No general save triggers generation. Use a Unique Field Set Business Rule where supported and validate under concurrency. A cross-object generator or adapter below has a specified outcome and recovery rule. Its transaction, query and retry capabilities remain tenant verification items. [Flow Activities][flow] · [Create a Workflow Stage][stage] · [Create an Action Handler][handler] · [Improve Site Performance][unique]

Private documents are used for multiple files on an appropriately secured record. They are object settings, not additional fields. Evidence retained by Product Management stays on the published content. [Advanced Object Settings][private] · [Form Designer — Design Elements][form]

<a id="program"></a>

## 1. Pilot Part Program

`PilotPartProgram` · One engineer-authorized launch for one new-model PPAP. The launch token is the integration identity. Multiple deliberate launches on the same PPAP are valid. Inheritance parent: None. [ADR-098][a98] · [PPAP pilot interface][ppi]

| Field | Type / relationship | Req | Default / calculation | Editability and visibility | Automation / lifecycle |
|---|---|---:|---|---|---|
| PPAP | M:1 to PPAP, inverse disabled | Y | Calling PPAP identity | Read only | Launch verifies type NEW_MODEL, scope, authority and approval state. |
| Launch Token | Text, 255, unique | Y | Original PPAP launch token | Adapter only, immutable | Matches acknowledgements and retries. Conflicting payload under the same token requires reconciliation. |
| Engineer | M:1 to Employee, inverse disabled | Y | PPAP.Project Owner if eligible | Authorized new-model lead may select a current eligible delegate at launch or formally reassign | Log previous and new accountable engineer. For first-time, absent or vacant owner, require a named eligible engineer before enabling the program. |
| Inspection Team | M:1 to Employee Group, inverse disabled | Y | None | Engineer selects the designated internal inspection team | Lead and inspector membership checked at action time. Retain earlier assignment history. |
| Team Lead | M:1 to Employee, inverse disabled | Y | None | Engineer selects a current lead eligible for Inspection Team | Receives the receipt task for that program’s submitted lines. Authorized delegate must be explicit and audited. |
| Accepting Shipments? | Yes/No | Y | FALSE | System and Close Intake action only | Becomes TRUE after launch and setup succeed. PPAP approval stops ordinary submissions regardless of this flag. Reclassification does not toggle it. |

**Program Setup view.** Show PPAP, supplier facility, drawing revision and model read only, the accountable engineer and team, and the event/eligible-part list queried from [Pilot Event Part](#event-part). Place the internal **Open working checklist** link on each part row. It opens the authorized Product Management authoring record.

**Launch and enable.** The engineer invokes PPAP’s Launch Pilot Program. (1) Before writing, validate the token, current authority, new-model type, facility, model, drawing, selected distinct events and parts, plus the fallback engineer when needed. (2) Create or resume one program by token and return its stable identity. (3) PPAP creates or resumes its existing event links. (4) For each acknowledged event, persist only the selected eligible [event parts](#event-part), set the team and resolve each working checklist. (5) Enable intake after reconciling the requested selections, source releases and event links. Concurrent replays return one program. Partial setup stays closed to suppliers and retry fills only missing rows. A changed selection is an audited setup change, never a silently repurposed token. [PPAP Pilot Program Link, §48][ppf]

**Close Intake.** On PPAP approval, recheck PPAP.Approved At at selector, draft submission and replacement initiation. Stop ordinary new obligations immediately. The engineer reviews open shipments, failures and verification work and closes intake with an audited decision on each outstanding exception. Allow completion of existing SIA work. After approval the system blocks new supplier submissions and replacement obligations. The engineer records how SIA will resolve an already-released, in-transit or outstanding failure internally. Automatic program closure and the treatment of each in-flight state require SIA sign-off. The corresponding physical build start is a readiness deadline for the report, not an automatic release or a PPAP stage. [ADR-098][a98]

<a id="event-part"></a>

## 2. Pilot Event Part

`PilotEventPart` · One purchased, in-scope part enabled for a particular program and build event. The PPAP-owned event association is the event context. Grouping these rows by it provides event navigation and an expected-parts population before any truck arrives. Inheritance parent: None. [ADR-098][a98] · [PPAP part and pilot link, §§41 and 48][ppf]

| Field | Type / relationship | Req | Default / calculation | Editability and visibility | Automation / lifecycle |
|---|---|---:|---|---|---|
| Event Context | M:1 to PPAP Pilot Program Link, inverse disabled | Y | Acknowledged event link at setup | Engineer selects within the authorized launch | Immutable after use. Resolve PPAP, program and PPAP Build Event through the same row. |
| PPAP Part | M:1 to PPAP Part, inverse disabled | Y | Selection from PPAP.Parts | Engineer selects eligible part for this event | Require PPAP Part.PPAP = Event Context.PPAP and drawing/facility eligibility. Unique Event Context + PPAP Part. Operational identity comes from PPAP Part.Part. |
| Working Checklist | M:1 to Product Management working inspection specification, inverse disabled | Y | Engineer selects or requests a governed copy | Engineer selects matching pilot, part, drawing, model and lifecycle context | Stable authoring identity can be shared across successive events. Resolve its released version only at inspection start. Rebinding future unused scope is audited. |
| Enabled? | Yes/No | Y | TRUE | Engineer may withdraw an unused selection or stop future submissions | Exclude disabled scope from new choices. Retain historical line and inspection links, and mark withdrawals separately in readiness reporting. |

**Event Scope view.** Group by program and external Build Event. Use PPAP Part.Part Number and Part Description for selection and a separate authorized link for Operational Part. Display event dates, facility and checklist release state. An in-house or unrelated part, a part from another PPAP on the same drawing, an event from a different model, and ambiguous part/source matches all fail server validation. A newly published checklist changes future starts. Changing a used event/part identity requires a new scope row and retirement of the old row. [ADR-038][p38] · [ADR-098][a98]

<a id="shipment"></a>

## 3. Pilot Shipment

`PilotShipment` · One supplier physical consignment. The shipping entity and logistics facts are common to all its lines. Inheritance parent: None. [ADR-099][a99]

| Field | Type / relationship | Req | Default / calculation | Editability and visibility | Automation / lifecycle |
|---|---|---:|---|---|---|
| Shipping Entity | M:1 to SRM Supplier Abstract, inverse disabled | Y | Current supplier’s authorized shipping entity | Supplier selects eligible facility/depot where more than one is authorized | Lock after adding a line. Validate a governed relationship to the manufacturing facility/depot of every line. |
| Submitted By | M:1 to authenticated supplier user identity, inverse disabled | Conditional | NULL | System read only, required when Submit Shipment succeeds | Capture actual account on submit, immutable. Confirm native User or Employee binding and SRM contact mapping. |
| Creation Token | Text, 255, unique | Y | Stable create-action identity, including a failure dispatch token when that action creates the draft | System read only | Recover the same header if a create response is lost. Additional replacement lines in the same physical consignment have independent dispatch tokens. |
| Shipment Date | Date | Conditional | None | Supplier enters before submission. Required on Submit Shipment, may be empty in draft. | Calendar date of dispatch. Lock on submission. |
| Shipment Method | M:1 to Pilot Shipment Method, inverse disabled | Conditional | None | Supplier selects Active?=TRUE. Required on Submit Shipment, may be empty in draft. | Retain inactive historical reference. Lock on submit. |
| Tracking Reference | Text, 255 | Conditional | None | Supplier enters before submit. Required on Submit Shipment, may be empty in draft. | Trim and reject empty, accept trailer or carrier reference. It need not be globally unique. |
| Data Logs | Inverse 1:M grid from Pilot Part Data Log.Shipment | N | None | Authorized lines only, action opens permitted line | Navigation and line entry over the declaring field. Hide counts of inaccessible lines. |

**Supplier Consignment form.** Put the four editable shipping fields above Data Logs. Supplier-safe pickers show eligible PPAP label → build event → purchased part. Revalidate on each change and clear incompatible unsaved child selections after confirmation. A committed line cannot be silently reassigned. Limit attachments to their line and supplier audience. A mixed-context header shows common logistics only. [ADR-084][p84]

**Shipment workflow.** Start in **Draft**, responsible person is the initiating supplier user. **Submit Shipment** uses the Supplier Consignment form. (1) Check supplier entitlement for every submitted line, active intake and at least one complete line. (2) Stamp Submitted By, freeze logistics and declared line quantities, and publish the submission. (3) Make the submitted lines available to the applicable team leads through their scoped receiving queues and notify each lead once for their own lines. (4) Terminate as **Submitted**. Receipt proceeds on the lines and cannot expose sibling contexts. Duplicate submissions return the existing acknowledgement. A failed validation leaves the draft editable. Notify only for committed line work and reconcile an undelivered notification against the same line task. [Flow Activities][flow] · [ADR-099][a99]

<a id="log"></a>

## 4. Pilot Part Data Log

`PilotPartDataLog` · One declaration for one shipment and one part in one PPAP/build-event context. This is the receiving team’s unit of assignment. Inheritance parent: None. Private documents hold the applicable as-shipped part packet at line grain.

| Field | Type / relationship | Req | Default / calculation | Editability and visibility | Automation / lifecycle |
|---|---|---:|---|---|---|
| Shipment | M:1 to Pilot Shipment, inverse Data Logs | Y | Current consignment | Supplier adds line in its draft, then read only | For an ordinary log enforce one Shipment + Event Part without an originating failure. Replacement lines have their own originating failure and dispatch token. A new physical delivery uses a new consignment. |
| Event Part | M:1 to Pilot Event Part, inverse disabled | Y | Supplier’s eligible part selection in the filtered PPAP and event | Safe labels only. Repeated checks use the current shipping entity, PPAP and enabled event scope | Single binding identifies the exact PPAP, build event, program, part and checklist. Supplier never receives access to the underlying program or scope object. |
| Shipped Quantity | Number, whole units > 0 | Conditional | None | Supplier enters in draft. Required on Submit Shipment, then read only. | Original declaration remains available for reconciliation. Later correction is recorded as a receiving discrepancy. |
| Originating Failure | M:1 to Pilot Inspection Failure, inverse disabled | Conditional | NULL for original delivery | System read only. Required on a replacement line created from a released failure. Hidden on ordinary entry | Replacement action copies the exact affected Event Part. A supplier cannot change or clear the link. |
| Dispatch Token | Text, 255, unique within replacement dispatches | Conditional | NULL on an ordinary line. The authorized replacement action supplies its dispatch identity. | System read only. Required when Originating Failure is populated. | A replay must locate the original line even if it shares a draft header with another replacement. Confirm uniqueness and NULL handling. |
| Received Quantity | Number, whole units ≥ 0 | Conditional | NULL | Team lead enters actual count on Acknowledge Receipt. Required then and retained | Distinct from Shipped Quantity. Zero is a recorded nonreceipt. Excess needs explicit discrepancy review before assignment. |
| Receipt Note | Text, 2000 | Conditional | NULL | Lead must explain any difference on acknowledgement. Optional for matching counts | Persist observed shortage, excess or damage and action taken. Audit authorized corrections before generation. |
| Received By | M:1 to Employee, inverse disabled | Conditional | NULL | Read only, required on acknowledgement | Acknowledge Receipt stamps current eligible lead. |
| Received At | Date/Time, time zone enabled | Conditional | NULL | Read only, required on acknowledgement | Acknowledge Receipt stamps server time. |
| Inspector | M:1 to Employee, inverse disabled | Conditional | NULL | Lead selects eligible active team member on Assign Inspection. Required for positive quantity proceeding to inspection | Copies to Inspection Request.Inspector. Changes after issue use audited reassignment of the request. |
| Target Date | Date | Conditional | NULL | Lead sets a date for each assigned activity. Required on Assign Inspection | Starting due date for the request. Preserve baseline and audit subsequent revisions. |
| Inspection Requests | Inverse 1:M grid from Inspection Request.Data Log | N | None | Internal, scoped read only | Navigation to original and later reinspections. Supplier form omits this grid and its counts. |

**Receiving Queue and Receipt form.** Show submitted lines by inspection team, received status, event start and target date. Group by shipment when useful. An acknowledged line shows its receiver and time. Clicking the logistics header grants no access to other lines. Supplier form exposes only the original line declaration and its packet. Current packet checklist and file rules require owner confirmation. [ADR-099][a99]

**Line workflow.** Supplier line entry belongs to the shipment Draft. The submitted line starts **Awaiting Receipt**, responsible person is its current program lead. **Acknowledge Receipt** checks team eligibility and shipment submission, stamps receiver/time and actual count, validates any discrepancy, then moves to **Awaiting Assignment** for matching or short positive receipts, or **Receipt Reconciliation** for zero or excess. In Receipt Reconciliation, **Accept Excess** requires the lead to document confirmation of the additional physical units in Receipt Note and validate the actual count, then records the decision in workflow history and moves to Awaiting Assignment. An unresolved excess cannot generate units. In Receipt Reconciliation the lead may **Correct Receipt** with an audited explanation and reapply the count-routing rule, or **Close Nonreceipt** on a confirmed zero with reason to terminate as **No Units Received**. Once units have been generated, preserve counts and resolve material errors through a separately traceable inspection or shipment decision.

In **Awaiting Assignment**, **Assign Inspection** checks actual count > 0 and any discrepancy resolution, checks the recorded decision for any overage, validates a named inspector and target, issues exactly one original [request](#request) for the line with Inspector and Target Date, queues its assigned task, then terminates the line as **Assigned**. Replay finds the original request before notifying. Invalid membership, missing due date or generation failure leaves the lead with the line. Physical receipt and inspector assignment may happen in one visit, but each has its own actor, timestamp or workflow action evidence. [ADR-040][a40] · [ADR-099][a99]

<a id="request"></a>

## 5. Inspection Request

`InspectionRequest` · One assignment and one frozen execution context for a set of physical units. Completed Inspection Request is the proposed specialist result supplied to PPAP. Use the same unit/result tables for a PPAP sample or internal Safe Launch invocation. Proposed inheritance parent: None. Confirm the PPAP result relationship can target this object or its owner-approved adapter; its external logical name is Inspection Result. [ADR-040][a40] · [ADR-041][a41]

| Field | Type / relationship | Req | Default / calculation | Editability and visibility | Automation / lifecycle |
|---|---|---:|---|---|---|
| Data Log | M:1 to Pilot Part Data Log, inverse Inspection Requests | Conditional | Calling line on pilot assignment | Read only. Required for a pilot request and its rework. Absent on standalone sample and Safe Launch requests | One original per line. Rework uses the original log and a different, failure-authorized request. |
| Source Element | M:1 to PPAP Element, inverse disabled | Conditional | Calling sample element | Read only. Required only for a PPAP sample invocation, otherwise NULL | Validate selected part/drawing/facility and current element. An independently executed pilot result may later be linked by PPAP without changing this field. |
| Safe Launch Context | M:1 to owner-approved Safe Launch execution source, inverse disabled | Conditional | Safe Launch caller’s governed context | Read only. Required only for Safe Launch. Otherwise NULL | External target identity and authorization unresolved. Keep this path disabled until its owner supplies the contract. |
| Source Failure | M:1 to Pilot Inspection Failure, inverse disabled | Conditional | Calling failure on rework verification | Read only. Required on same-unit reinspection. Otherwise NULL | Create once per approved rework attempt. New replacement units use Data Log.Originating Failure instead. |
| Affected Prior Units | M:N to Unit Inspection, inverse disabled | Conditional | Engineer’s selected physical units when a rework attempt is authorized | System freezes the authorized selection. Required and nonempty when Source Failure is populated, empty otherwise. | Validate distinct units originally affected by that failure. Begin Inspection orders by original Unit Number and stable identity and maps the selection to the new units. |
| Issue Token | Text, 255, unique | Y | Caller’s immutable assignment or authorized reinspection operation identity | System read only | One original token per source assignment and a separate token per deliberate rework attempt. Replay the same token to resume. |
| Operational Part | M:1 to Operational Part, inverse disabled | Y | Pilot: Data Log.Event Part.PPAP Part.Part. Other purposes: validated source part | Read only | Preserve the canonical identity for cross-purpose part history. Reject caller/source mismatch. |
| Inspector | M:1 to Employee, inverse disabled | Y | Pilot: Data Log.Inspector at assignment. Other sources: validated named inspector | Lead may reassign to an eligible employee with audit | Reassign explicitly updates workflow responsibility, alerts the new actor and retires the previous work item. |
| Target Date | Date | Y | Pilot: Data Log.Target Date. Other sources: calling owner’s target | Lead may revise for workload before completion with an audited reason | Keep original assignment evidence and report the current due date. |
| Requested Quantity | Number, whole units ≥ 0 | Conditional | Pilot Start form initially proposes Shipped Quantity. For an acknowledged discrepancy show Received Quantity as the corrected proposal. Rework uses number of affected physical units. Other callers supply their quantity | Assigned inspector confirms at Begin Inspection. Required then, read only afterwards | Validate against acknowledged actual count and exclusions. Do not regenerate a started request by editing quantity. Record zero only on Record All Units Excluded. |
| Quantity Adjustment Reason | Text, 2000 | Conditional | NULL | Required at Begin Inspection when confirmed quantity differs from shipped or received count or there are exclusions. Optional otherwise | Retain the reason with authorized actor and source counts. If all received units are excluded, use the zero-unit decision below. |
| Specification Version | M:1 to released Product Management inspection specification version, inverse disabled | Conditional | NULL until Begin Inspection | Read only. Required at generation and after start | Pin the unique matching released version once at creation of the unit inspections. Same-unit rework uses the original pinned version. |
| Units | Inverse 1:M grid from Unit Inspection.Request | N | None | Internal authorized users only | Unit view and grid navigation. Identity is stable across both entry modes. |

**Source rule.** Require exactly one of Data Log, Source Element or Safe Launch Context. These typed references determine the purpose. The caller supplies resolvable model, drawing/revision, part, supplier/facility where applicable and lifecycle context. Validate against the caller, then resolve one eligible working checklist and one released version. A PPAP sample or Safe Launch request can exist without a development shipment. Store the immutable source keys on the released definition or use a governed snapshot if immutability cannot be established. Disabled external bindings do not prevent enabling development pilots. [ADR-041][a41]

**Assigned Work and Inspection Entry views.** Filter the inbox to the responsible inspector and open items, sort by target date then event. At start show Shipped, Received, Requested, reason, and read-only release context. Unit view shows instructions, image previews, recorded result and general observations on one screen. The consolidated view queries the same [Attribute Results](#result), pivoted or grouped by released attribute and then numbered unit. Changing a saved cell updates that same record in either view. Preserve draft work as acknowledged individual edits, indicate save failures, restore the last acknowledged state on refresh, and prevent stale writes. On a phone let the inspector select one attribute and page through its units with persistent unit labels. Prototype inline editing, access-controlled preview, pagination, keyboard and touch behavior on devices. The proposed starting page size is 25 units, configurable after timing the 500 × 10 case. [ADR-040][a40] · [ADR-043][a43] · [Form Designer — Design Elements][form]

**Request workflow.** Start in **Assigned**, responsible person Inspector. On the Inspection Entry view:

- **Begin Inspection.** (1) Verify current actor, confirmed count, reason for adjustment and applicable origin. A pilot uses the physical receipt as the ceiling. Example: 12 shipped, 10 received, one damaged and excluded → nine units. Acknowledge both the shortage and the exclusion. (2) Resolve and pin Specification Version and the exact applicable published attributes. Empty selection, duplicate point identity, ambiguous release, missing units for numeric rules or missing governed choices stop the action. (3) Create missing Unit Inspection rows 1 through Requested Quantity. On rework, order the frozen Affected Prior Units and bind each new Unit Inspection.Prior Unit before creating its results. For each unit create one Attribute Result per selected released attribute. Resume the same keys and pinned version on retry, including after a newer version publishes. (4) Check expected counts and keys, then move to **In Inspection**. Only a fully prepared grid is editable. Require a unique start/allocation guard and dispatcher reconciliation before permitting parallel starts in production.
- **Record All Units Excluded.** Proposed exception for a positive receipt when every unit is damaged or formally excluded. An authorized lead confirms the inspector’s reason and the excluded count through the controlled action, creates no units or results, then terminates as **Excluded**. Report separately from completed inspections. Confirm the authorized approver before enabling this action.

In **In Inspection**, **Complete Inspection** validates every applicable response on every generated unit and the general-condition/failure rule, including coverage of every failed result by a compatible failure. Count blocked/incomplete work explicitly. Freeze units, raw responses, versions and evidence as one logical result, capture actor/time in workflow history and terminate as **Completed**. All-pass work can complete immediately. An open, linked failure can continue independently. Read-only completion must be enforced through every edit path. Supply the frozen request identity as result version only if child and file immutability is proven. PPAP’s adapter otherwise retains its controlled evidence snapshot. [ADR-045][a45] · [PPAP result link, §47][ppf]

**Retry and correction.** A failed start holds the selected version and unfinished keys on the same request, hides partial rows from entry, and resumes without overwriting answers. A retry of completion returns the same result. Same-unit rework records another measurement through its failure and Prior Unit links. Keep a completed all-pass result immutable. A general post-completion correction route requires an agreed successor/link contract before enabling it. Imports may seed governed configuration only. Block direct operational imports that bypass these actions. [Create an Action Handler][handler] · [Advanced Object Settings][private]

For the development pilot, the linked-failure completion rule is mandatory. For a separate PPAP sample or Safe Launch request, the owning program must supply its accepted failure-routing and completion policy before activating that purpose. Only pilot-origin work can initiate the pilot replacement shipment loop.

<a id="unit"></a>

## 6. Unit Inspection

`UnitInspection` · One identified physical unit in one request. Key is Request + Unit Number, where the number is local to that request. Inheritance parent: None. Enable private documents for unit-condition photographs and supporting files.

| Field | Type / relationship | Req | Default / calculation | Editability and visibility | Automation / lifecycle |
|---|---|---:|---|---|---|
| Request | M:1 to Inspection Request, inverse Units | Y | Begin Inspection binds calling request | System read only | No creation from standalone inventories. |
| Unit Number | Number, whole units ≥ 1 | Y | 1-based ordinal allocated by Begin Inspection | Read only | Persist ordinal. Exclusions before start do not leave unassigned phantom rows. |
| Prior Unit | M:1 to Unit Inspection, inverse disabled | Conditional | From selected affected physical unit on rework | Read only. Required on a same-unit reinspection, otherwise NULL | Validate same original log/part/failure, unique original per attempt. Replacement units are newly received physical units. |
| Condition Notes | Text, 4000 | N | NULL | Assigned inspector until completion | Describe visible damage, packaging or other observations. Preserve corrections in audit. |
| Condition Issue? | Yes/No | Y | FALSE | Assigned inspector until completion | If TRUE, require Condition Notes and Condition Failure before completion. |
| Condition Failure | M:1 to Pilot Inspection Failure, inverse disabled | Conditional | NULL | Assigned inspector selects same-context failure for Condition Issue?=TRUE. Hidden and empty when FALSE | Validate same shipment line/context. Reject clearing an already linked issue without audited internal reconciliation. |
| Attribute Results | Inverse 1:M grid from Attribute Result.Unit | N | None | Assigned inspector enters responses through secured execution view | Navigation only. Completed units are read only in both views. |

**Unit Detail view.** Show Request and Unit Number above the point grid. Render released instructions and reference images alongside each answer. Place condition notes and private evidence beside the unit identity. Preview with the same access checks as download. An inspector may add a photo to the unit or to the individual point to which it belongs. A photo attached to a supplier-visible failure is a separate, deliberately released copy. A general-condition observation may be informational; the inspector explicitly flags a condition requiring engineering disposition. The completion group is the request. A completed unit with an adverse assessed point or Condition Issue? counts as failed for first-pass reporting. [ADR-040][a40] · [ADR-045][a45]

<a id="result"></a>

## 7. Attribute Result

`AttributeResult` · One applicable released attribute for one unit. Unique Unit + Released Attribute. Attach internal photographic or documentary evidence directly to the point. Inheritance parent: None. [ADR-040][a40] · [ADR-038][p38]

| Field | Type / relationship | Req | Default / calculation | Editability and visibility | Automation / lifecycle |
|---|---|---:|---|---|---|
| Unit | M:1 to Unit Inspection, inverse Attribute Results | Y | Generating unit | System read only | Begin Inspection creates this row once. |
| Released Attribute | M:1 to immutable Product Management released specification attribute, inverse disabled | Y | Matching point from Request.Specification Version | Read only | Fixed reference supplies instructions, image, method, response type, options, unit, target and bounds. Confirm released children and files are immutable. |
| Confirmation | Yes/No | Conditional | NULL pending explicit response | Assigned inspector for confirmation points only | Require explicit Yes or No. Test nullable Boolean, including explicit false vs unanswered. If unavailable, bind a versioned Yes/No option as the confirmation control. |
| Measurement | Decimal, precision matches authorized source scale | Conditional | NULL | Assigned inspector for numeric points only | Use authored unit, retain entered precision and raw value even on failure. |
| Date Answer | Date | Conditional | NULL | Assigned inspector for date points only | Calendar date at the site. |
| Time Answer | Time, local time of day | Conditional | NULL | Assigned inspector for time-only points only | Use native Time. Display HH:mm unless the released instructions require seconds. Confirm precision and site-local round-trip behavior on each supported device. |
| Text Answer | Text, 4000 | Conditional | NULL | Assigned inspector for narrative points only | Require nonblank answer. |
| Identifier Answer | Text, 255 | Conditional | NULL | Assigned inspector for identifier/serial points only | Preserve leading zeroes, case and original entered identifier. |
| Selected Option | M:1 to Product Management released point option, inverse disabled | Conditional | NULL | Assigned inspector for governed-choice points only. Show options valid in this published version | Store the option reference. Retired options on a frozen version remain readable. |
| Assessed? | Yes/No | Y | FALSE | System read only | Set TRUE only when the typed answer and the corresponding evaluation are both present. Unanswered rows remain outside pass/fail totals. |
| Passed? | Yes/No | Y | FALSE | System read only. For judgment points the inspector submits an explicit Pass or Fail action with the typed answer. | Stored evaluation on save under the rule below. Interpret only when Assessed?=TRUE. |
| Failure | M:1 to Pilot Inspection Failure, inverse Failed Results | Conditional | NULL | Internal inspector or engineer selects a compatible failure when Assessed?=TRUE and Passed?=FALSE | Required before completion for a failed point. A passing or unanswered point cannot acquire a link. Preserve linked evidence on subsequent investigation. |

**Point Entry view and Save Answer rule.** The released attribute’s immutable response type activates exactly one of the seven controls. Map Product Management’s actual stable codes to the seven cases before loading forms. Every off-type control is hidden, read only and NULL. Never let a control switch discard a saved answer. On completion the applicable answer is mandatory. Changing a unit or attribute identity requires a new governed inspection. Show the authored numeric unit, target and available limits read only, with reference image preview. There is no automatic unit conversion. [ADR-038][p38]

**Server-side evaluation.** On creation by Begin Inspection leave the row unassessed. On an authorized entry or update watch the seven answer fields. For points requiring judgment, the entry operation also requires one explicit Pass or Fail command on the current answer; neither command is preselected. (1) Check assignment, version, concurrency and exactly one nonempty typed answer. (2) For a bounded numeric point compare the measured value with each published limit that exists. Proposed limits are inclusive. Example: 10.00 with limits 9.90 and 10.10 passes, 10.11 fails, an empty value is unanswered. A target alone supplies guidance. For confirmation or a governed choice use the released expected answer/option outcome when specified. For an unbounded numeric, date, time, text, identifier or a point without a deterministic rule, present **Record Pass** and **Record Fail**. A draft answer saved without a command remains unassessed. Changing the raw answer invalidates the previous judgment until a new command is submitted. (3) Store Assessed? and Passed? in the same logical update as the raw answer. An unassessed draft or cleared answer before completion resets both flags to FALSE. A result already linked to a failure requires an engineer-reviewed correction that preserves the original finding. (4) Validate the failure link when populated and preserve rejected out-of-tolerance measurements as recorded failures. No save creates a failure automatically. Repeat save with unchanged inputs produces no new records or tasks.

This is a validation and persisted evaluation contract. Test the chosen server-side handler/editor for typed nulls, published option resolution and decimal precision. The consolidated and unit views must call the same rule. Where the source configuration has no evaluable acceptance criteria or authorized judgment mode, return the point to engineering before generation. [System Types Options][fields] · [Create an Action Handler][handler]

<a id="failure"></a>

## 8. Pilot Inspection Failure

`PilotInspectionFailure` · One condition requiring disposition, scoped to a single pilot line. Multiple points or unit-condition findings may identify the same condition. Proposed direct inheritance parent: None. This concrete binding requires the NCR owner’s fit check for the shared supplier-issue capability. Pilot owns this case throughout engineering review, response and verification. [ADR-045][a45] · [Supplier Nonconformance G-08][ncr]

| Field | Type / relationship | Req | Default / calculation | Editability and visibility | Automation / lifecycle |
|---|---|---:|---|---|---|
| Data Log | M:1 to Pilot Part Data Log, inverse disabled | Y | Calling point or condition → Unit.Request.Data Log | System read only | Reject a different log, part, facility, PPAP or event when adding occurrences. |
| Internal Finding | Text, 4000 | Y | None | Inspector or engineer describes observed condition, internal View/Edit only | Case creation requires at least one selected failed result or adverse unit condition. |
| Failed Results | Inverse 1:M grid from Attribute Result.Failure | N | None | Internal staff with source access only | Navigation to each individual failed point. Unit-only findings use Unit Inspection.Condition Failure. |
| Review Notes | Text, 4000 | Conditional | NULL | Engineer only, required for internal closure, release or verification decision | Document validity, grouping decisions and basis. Withhold from supplier, exports and notifications. |
| Disposition | M:1 to Pilot Disposition, inverse disabled | Conditional | NULL | Engineer selects Active?=TRUE on a valid finding before release or final closure | Retain governed code with case. Present only the released direction to suppliers. A finding determined invalid can close with documented basis and no disposition. |
| Released Description | Text, 4000 | Conditional | NULL | Engineer prepares supplier-safe description. Required before Release to Supplier | Freeze the issued text for the response round. Keep earlier issued text in audit on an authorized return. |
| Supplier Recipient | M:1 to authorized SRM supplier contact, inverse disabled | Conditional | NULL | Engineer selects contact for the exact authorized entity on release. Required then | Server validates effective role, entity, classification and current account. Release starts supplier-response access. |
| Root Cause Required? | Yes/No | Y | FALSE | Engineer sets response depth before release | Deliver requirement with release and freeze for that round. |
| Corrective Action Required? | Yes/No | Y | FALSE | Engineer sets response depth before release | Deliver requirement with release and freeze for that round. |
| Supplier Response | Text, 4000 | Conditional | NULL | Released recipient only in Supplier Response, required to submit | Retain response frozen during verification. An authorized return opens the same case with audit. |
| Root Cause | Text, 4000 | Conditional | NULL | Released recipient during response if Root Cause Required?=TRUE. Required on submit then, otherwise hidden/read only | Retain earlier issued response in history if the engineer changes the requested depth in a later round. |
| Corrective Action | Text, 4000 | Conditional | NULL | Released recipient during response if Corrective Action Required?=TRUE. Required on submit then, otherwise hidden/read only | Keep response evidence and earlier answers through return. |
| Verification Notes | Text, 4000 | Conditional | NULL | Engineer records verification in Verification stage, required to close from that stage | Reference completed reinspection, accepted replacement or other governed disposition. Supplier sees only deliberately released information. |

**Internal Failure Review and Supplier Response views.** Internal view shows Failed Results, general-condition units filtered by Condition Failure, initial observations, internal notes, disposition, and scoped verification work. The external form exposes only released text, appropriate direction, response, required detail and supplier-cleared documents. Store internal photos on Unit Inspection or Attribute Result. Enabling private documents on the failure permits supplier-visible response evidence only, subject to verified release and file controls. [Security and downloads](security.md) · [Advanced Object Settings][private]

**Open or Link Failure.** On the internal point/unit form, select occurrences of the same condition on one line. Propose an existing compatible case for explicit selection or create one case for the selected occurrences using one user-action identity. Validate sources, transactionally link all selected Attribute Result.Failure or Unit Inspection.Condition Failure references, and assign the engineer from the pilot program. On mismatch or partial creation, do not complete any uncovered inspection. Resume only missing links. Example: the same failed dimension on eight units gives eight results and one failure. Two unrelated conditions on the same part call for separate cases. [Day 1 workshop, 5:13–5:18][day1]

**Failure workflow.**

| Stage, actor and working form | Action | Ordered operations and destination |
|---|---|---|
| Engineering Review · program engineer · Internal Failure Review | Close Internally | Check authority and all linked facts. Record validity, notes and governed disposition if valid. Invalid finding or justified use-as-is may terminate as **Closed Internally**. Require Authorize Internal Rework or Release to Supplier when physical verification is necessary. Preserve original failed responses in either case. |
| Engineering Review · program engineer · Internal Failure Review | Release to Supplier | Validate disposition, response depth, cleared message and SRM recipient. Commit the release, apply supplier access to released fields, transition to **Supplier Response**, then notify that recipient. A failed access check prevents release and notification. |
| Engineering Review · program engineer · Internal Failure Review | Authorize Internal Rework | Validate REWORK, affected unit identities and instructions. Issue one assigned reinspection per authorized attempt using the same log and pinned version, with a frozen set of Affected Prior Units. Enter **Verification** and keep supplier access closed. |
| Supplier Response · released and currently entitled supplier · Supplier Response | Submit Response | Check the released requirements, scope, response and governed depth. For REPLACEMENT open a fresh physical consignment or select an authorized, unsubmitted draft for the same shipping entity and physical dispatch. Create one replacement line keyed by the dispatch token with the same Event Part and Originating Failure. Return its draft for normal Submit Shipment. Distinct failures may travel in one consignment, even for the same Event Part: keep separate lines and declare the respective quantities once. A dispatch never reuses the originally received shipment. For REWORK identify the affected units for the engineer. Freeze the response, end supplier Edit and enter **Verification**. Alert the engineer. |
| Verification · program engineer · Internal Failure Review | Issue Reinspection | For rework check approved affected physical units, source failure, pinned version, qualified inspector and target. Issue or resume the new request by Issue Token. Freeze the original units in Inspection Request.Affected Prior Units. Begin Inspection binds each new Unit Inspection.Prior Unit when it creates the records. For a replacement, the fresh shipment’s receipt and assignment issue the request. Stay in Verification. |
| Verification · program engineer · Internal Failure Review | Return for Clarification | Specify supplier-safe feedback and authorized recipient, retain prior evidence, reopen **Supplier Response** and notify. A replay resumes the existing authorized replacement dispatch. A truly additional dispatch requires a separate documented engineer authorization. |
| Verification · program engineer · Internal Failure Review | Close Verified | Verify cleared response and outcome. For REPLACEMENT require traceable submitted shipment, acknowledged receipt, completed new inspection and accepted resolution of any new findings. For REWORK require completed linked reinspection and engineer acceptance. Capture Verification Notes and terminate as **Closed**. A further failed inspection retains its own reviewed finding. |

All actions check access before exposing the record, writing or sending notifications. Reconciliation after a partially issued replacement uses the original dispatch identity, created shipment and originating line. A tracking number alone cannot deduplicate a dispatch. Preserve original inspection results and distinguish a new physical unit from a second measurement of the same unit. An engineer may initiate the separately governed NCR interface when justified. When two cases concern the same physical replacement units, the engineer assigns their quantities to one primary dispatch before submission and documents the other case’s verification against it. Keep any multi-case credit pending an agreed allocation rule. The optional depth flags are a proposal pending SIA criteria for mandatory root cause or corrective action. [ADR-045][a45] · [ADR-099][a99] · [Flow Activities][flow]

<a id="method"></a>

## 9. Pilot Shipment Method

`PilotShipmentMethod` · Governed shipping-method choices. Inheritance parent: None. Prefer a shared shipping-method catalogue only if the owners verify matching values, retirement policy and supplier visibility. The following candidate codes translate workshop examples for SIA review. Tracking remains required for each. [Day 1 workshop, 4:22–4:25][day1]

| Field | Type / relationship | Req | Default / calculation | Editability and visibility | Automation / lifecycle |
|---|---|---:|---|---|---|
| Code | Text, 100, unique | Y | None | Steward edits only before first use | Non-localizable stable code. Validate on import. |
| Name | Text, 255, localizable | Y | None | Reference steward | Display field. Preserve scope of the meaning when renaming. |
| Active? | Yes/No | Y | TRUE | Reference steward | FALSE excludes new selections. Retain historical references. |
| Sort | Float | N | NULL | Reference steward | Order selectors by Sort then Code. |

Initial values:

| Code | Name | Active? | Sort |
|---|---|---|---:|
| FEDEX | FedEx | TRUE | 10 |
| UPS | UPS | TRUE | 20 |
| HAND_CARRY | Hand carry | TRUE | 30 |
| MILK_RUN | Milk run | TRUE | 40 |

**Shipment Methods inventory.** Settings tab, steward-only maintenance. Show code, localized name, active indicator and sort; provide the active list to shipment entry. Approve actual carrier and non-carrier choices before loading.

<a id="disposition"></a>

## 10. Pilot Disposition

`PilotDisposition` · Governed engineer direction for a valid condition. Inheritance parent: None. These three proposed codes express options named in ADR-045. A further option requires an agreed verification/closure rule before activation. [ADR-045][a45]

| Field | Type / relationship | Req | Default / calculation | Editability and visibility | Automation / lifecycle |
|---|---|---:|---|---|---|
| Code | Text, 100, unique | Y | None | Steward edits only before first use | Non-localizable stable code. Validate on import. |
| Name | Text, 255, localizable | Y | None | Reference steward | Display field. Preserve scope of the meaning when renaming. |
| Active? | Yes/No | Y | TRUE | Reference steward | FALSE excludes new selections. Retain historical references. |
| Sort | Float | N | NULL | Reference steward | Order selectors by Sort then Code. |

Initial values:

| Code | Name | Active? | Sort |
|---|---|---|---:|
| USE_AS_IS | Use as-is | TRUE | 10 |
| REWORK | Rework | TRUE | 20 |
| REPLACEMENT | Replacement | TRUE | 30 |

**Dispositions inventory.** Settings tab, steward-only maintenance. Sort by Sort then Code. Workflow branches compare the stable Code. A supplier sees the engineer’s issued direction in the released failure.

[a40]: ../ADR-040-capture-pilot-part-data-as-structured-sample-level-inspection-records.md
[fieldcreate]: https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-community/app-builder/fields--fa3b4706db19.md#create-a-field
[a41]: ../ADR-041-reuse-one-inspection-framework-across-pilot-part-ppap-sample-and-internal-safe-launch.md
[a43]: ../ADR-043-use-a-responsive-connected-browser-experience-for-pilot-inspections.md
[a45]: ../ADR-045-route-pilot-inspection-failures-through-engineer-reviewed-failure-records.md
[a98]: ../ADR-098-initiate-pilot-part-programs-from-ppap-build-event-context.md
[a99]: ../ADR-099-model-pilot-execution-through-event-scoped-shipments-and-receiving-assignment.md
[p38]: ../../product-management/ADR-038-manage-versioned-part-inspection-specifications-in-product-management.md
[p84]: ../../supplier-relationship-management/adrs/ADR-084-apply-mutable-visibility-classifications-to-supplier-related-records.md
[ppf]: ../../ppap/solution_specification/ppap-target-field-contract.md
[ppi]: ../../ppap/solution_specification/ppap-interfaces-security-and-reporting.md
[day1]: ../raw_artifacts/meeting_transcripts/2026-09-29-phase-2a-design-workshop-day-1.md
[ncr]: ../../non-conformance-management/solution_specification/supplier-nonconformances-technical-specification.md
[rel]: https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-community/app-builder/object-relationships--314bc706db19.md#advanced-relationship-options
[fields]: https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-community/app-builder/fields--fa3b4706db19.md#system-types-options
[handler]: https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-community/app-builder/actions-and-events--272b4706db19.md#create-an-action-handler
[flow]: https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-community/app-builder/flow-activities--d33bc306db59.md
[stage]: https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-community/app-builder/create-a-workflow-stage--2d3b4706db19.md#create-a-workflow-stage
[audit]: https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-community/app-builder/enable-audit-trail-for-an-object--783bcfc2db59.md#configuring-audit-trail-for-objects
[private]: https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-community/app-builder/objects--714b0706db59.md#advanced-object-settings
[form]: https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-community/app-builder/form-designer--233bc306db59.md#design-elements
[unique]: https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-community/intelex-setup/improve-site-performance--3e84c45a9777.md#improve-site-performance
[tz]: https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-community/intelex-setup/use-time-zone-for-date-time-fields--0991e3c6475b.md#enable-time-zone
