# Pilot Part Data solution specification

**Draft for SIA design review · 30 November 2026 · Pilot Part Data**

Pilot Part Data answers three questions for each development build: which purchased parts were expected, which physical units were inspected, and what happened to each discrepancy. A new-model engineer starts a pilot from a PPAP, selects its build events and eligible parts, and establishes the inspection team. Suppliers record what they shipped. Receiving leads confirm what arrived and assign the work. Inspectors measure each unit against the checklist released when inspection begins. The responsible engineer decides which findings require supplier action. [ADR-098][a98] · [ADR-099][a99] · [ADR-040][a40] · [ADR-045][a45]

| To find | Read |
|---|---|
| How a new model connects APQP, the drawing, supplier facilities, PPAP, build events, pilot inspections and production handover | [New-model object diagrams](new-model-object-model.md) · [Full-size overview](new-model-object-map.svg) |
| Existing package evidence, source precedence and obligations of each connected application | [Baseline and interface contracts](boundaries.md) |
| Proposed fields, views, record creation, workflow actions, failure grouping and replacement | [Configuration by object](objects.md) |
| Who can see a supplier shipment, edit an inspection or respond to a released failure | [Application security](security.md) |
| Dependency order, all nine ADR dispositions, open decisions and acceptance examples | [Build sequence and acceptance](verification.md) |
| Configuration assignments, build owners, prerequisites and completion checks | [Pilot Part Data implementation plan](implementation-plan.md) |
| Forecast task numbers for the implementation assignments under T24720 | [Pilot Part Data Forecast tasks](forecast-tasks.md) |

## Decisions that shape the build

| Design question | Decision and consequence |
|---|---|
| What starts a pilot? | Drawing/ECS processing can initiate drawing review and an inspection-specification decision. Only the responsible engineer’s action on an eligible new-model PPAP starts the pilot program. Events come from that PPAP’s model change. PPAP elements and pilot work may proceed concurrently. PPAP approval ends new supplier pilot obligations. A separately required inspection element can still require a linked, accepted result. [ADR-098][a98] · [PPAP interface contracts][ppi] |
| Which record represents the part? | The event’s **PPAP Part** row leads to the canonical **Operational Part** and verifies it belongs to the selected drawing and facility. The shipping entity comes from SRM. One part may have several role-qualified suppliers. A part number or company name alone cannot establish which facility can ship it. [PPAP Part, §41][ppf] · [Supplier and Part bindings](boundaries.md#contracts-with-other-owners) |
| Where does shipment scope belong? | One consignment may contain parts for different PPAPs, events and receiving teams. The header holds tracking and common logistics. Each part-level log resolves to exactly one event and PPAP Part, carries its own shipped/received quantity and packet, and can proceed independently. [ADR-099][a99] |
| Which instructions apply? | Product Management owns the editable checklist, publication, released attributes, allowed choices, tolerances, reference images and QMS links. Pilot holds the checklist relationship and pins one released version when physical inspections are generated. A later event can use revised instructions. A completed inspection continues to show the exact instructions used. [ADR-038][p38] · [ADR-041][a41] |
| Who owns work after handover? | The PPAP or explicit program engineer owns pilot decisions. The receiving lead assigns the inspector and due date. Management can expand visibility to mass-production staff at handover while existing assignments and stages stay intact. ADR-098 supersedes ADR-042’s proposed part-level engineer routing. [ADR-042][a42] · [ADR-098][a98] · [ADR-084][p84] |
| What counts as done? | A completed inspection contains all applicable answers and a failure link for each failed point. An engineer can finish disposition later. A replacement starts a new shipment for the same event and failure, while rework leads to a new inspection of the affected physical units. Pilot completion, failure closure and PPAP approval are separate decisions. [ADR-045][a45] · [PPAP evidence contract][ppi] |
| How do recurring work and cutover affect this release? | The proposed frequency plans in ADR-044 belong to recurring inspections such as Safe Launch. Pilot demand follows physical events and receipts. New pilot history starts with live work. PPAP’s release-one AC-47 also keeps legacy closed approvals outside its new evidence baseline. [ADR-044][a44] · [ADR-100][a100] · [PPAP acceptance scenarios][ppac] |

**Example.** One supplier sends parts for two events under the same tracking reference. On one line it declares 12 units. The lead receives 10, records the shortage, names an inspector and sets a target date. One damaged unit is excluded with a reason. Nine units start against revision B. When two units fail the same dimension, the inspector retains both measurements and links them to one failure. The request can then complete. If engineering asks for replacements, the supplier starts a new shipment tied to that failure and original event. The second line continues under its own team and checklist.

## Application and navigation

**Application decision (SRI-NAV-01).** At cutover, change the **Caption** of the existing **Shipping, Receiving and Inspection (SRI)** application to **Pilot Part Data**. Users will see **Pilot Part Data** in the Applications menu. Apply the change to the recorded application ID and retain its deployed System Name. Build the pilot functionality on the ten [new Pilot objects](#inventory). Existing SRI objects are outside the Pilot design. [Intelex KB0024319 — application Caption and System Name](https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-community/app-builder/applications-tabs--703b8706db19.md#creating-applications)

**Tab replacement.** At cutover, delete every pre-existing SRI tab and replace the full navigation with these three tabs, in display order. Within **Pilot Part**, show each user the menu entries authorized for their role. [Tab and menu access](security.md#1-groups-rights-and-tabs)

| Tab, in display order | Menu entries and destinations | Primary use |
|---|---|---|
| Pilot Part | [Shipments](objects.md#shipment), [Receiving](objects.md#log), [Inspections](objects.md#request), [Failures](objects.md#failure), [Inspection History](#reporting) | Submit a supplier consignment, acknowledge and assign its lines, inspect units, review or respond to a failure, and trace inspection history. |
| New Model Program | [Program Setup](objects.md#program) | Engineers manage PPAP-linked pilot programs, build events, eligible parts, inspection teams and checklist readiness. |
| Settings | [Shipment Methods](objects.md#method), [Dispositions](objects.md#disposition) | Reference stewards maintain the values used for shipment entry and failure disposition. |

<a id="inventory"></a>

## Logical object inventory

All ten entries are proposed custom, instantiable objects. A native tenant ID is unresolved for each. The system names below are design names. The source and exact field definitions are in each numbered section. The last column counts directly declared fields plus designed inverse grids. Native platform identity, workflow history, audit and document sections are configured separately. There is no proposed custom inheritance hierarchy. [Extracted baseline fragments](boundaries.md#package-evidence-and-its-limits)

| Object | Proposed system name | Inheritance parent | Record identity and principal relationships | Fields + grids |
|---|---|---|---|---:|
| [Pilot Part Program](objects.md#program) | `PilotPartProgram` | None | One intentional PPAP launch. Uses PPAP, engineer and receiving team. | 6 + 0 |
| [Pilot Event Part](objects.md#event-part) | `PilotEventPart` | None | One enabled PPAP event link × included PPAP Part. Selects the Product Management checklist. | 4 + 0 |
| [Pilot Shipment](objects.md#shipment) | `PilotShipment` | None | One physical consignment for a shipping entity. Contains independently secured lines. | 6 + 1 |
| [Pilot Part Data Log](objects.md#log) | `PilotPartDataLog` | None | One part and quality context in a shipment. Carries quantity, packet and receiving assignment. | 11 + 1 |
| [Inspection Request](objects.md#request) | `InspectionRequest` | None | One issued inspection or reinspection for a pilot line or authorized external source. Pins the release at start. | 12 + 1 |
| [Unit Inspection](objects.md#unit) | `UnitInspection` | None | One physical unit in a request. An optional Prior Unit traces same-unit reinspection. | 6 + 1 |
| [Attribute Result](objects.md#result) | `AttributeResult` | None | One released inspection point on one unit. Can reference a reviewed failure. | 12 + 0 |
| [Pilot Inspection Failure](objects.md#failure) | `PilotInspectionFailure` | None | One discrepant condition on one pilot line. May cover multiple results and launches verification. | 12 + 1 |
| [Pilot Shipment Method](objects.md#method) | `PilotShipmentMethod` | None | One governed logistics option used by the shipment. | 4 + 0 |
| [Pilot Disposition](objects.md#disposition) | `PilotDisposition` | None | One governed direction used by the engineer. | 4 + 0 |

### Launch, shipment and receipt

```mermaid
classDiagram
direction LR
PilotPartProgram "0..*" --> "1" PPAP : PPAP
PPAPPilotProgramLink "0..*" --> "1" PilotPartProgram : Pilot Program
PPAPPilotProgramLink "0..*" --> "1" PPAP : PPAP
PPAPPilotProgramLink "0..*" --> "1" PPAPBuildEvent : Build Event
PilotEventPart "0..*" --> "1" PPAPPilotProgramLink : Event Context
PilotEventPart "0..*" --> "1" PPAPPart : PPAP Part
PPAPPart "0..*" --> "1" OperationalPart : Part
PilotEventPart "0..*" --> "1" WorkingChecklist : Working Checklist
PilotShipment "0..*" --> "1" SupplierAbstract : Shipping Entity
PilotShipment "0..*" --> "0..1" PilotShipmentMethod : Shipment Method
PilotPartDataLog "0..*" --> "1" PilotShipment : Shipment
PilotPartDataLog "0..*" --> "1" PilotEventPart : Event Part
```

PPAP owns the event association and its **PPAP Part** selection. Pilot Event Part reuses that association so an event can expect different parts from the next event. External object labels in these diagrams describe the [bindings](boundaries.md). The relationships point from the record that stores the reference to its target.

### Execution and failure lineage

```mermaid
classDiagram
direction LR
InspectionRequest "0..*" --> "0..1" PilotPartDataLog : Data Log
InspectionRequest "0..*" --> "0..1" PPAPElement : Source Element
InspectionRequest "0..*" --> "0..1" SafeLaunchContext : Safe Launch Context
InspectionRequest "0..*" --> "1" OperationalPart : Operational Part
InspectionRequest "0..*" --> "0..1" ReleasedSpecificationVersion : Specification Version
UnitInspection "0..*" --> "1" InspectionRequest : Request
UnitInspection "0..*" --> "0..1" UnitInspection : Prior Unit
InspectionRequest "0..*" --> "0..*" UnitInspection : Affected Prior Units
AttributeResult "0..*" --> "1" UnitInspection : Unit
AttributeResult "0..*" --> "1" ReleasedAttribute : Released Attribute
AttributeResult "0..*" --> "0..1" PilotInspectionFailure : Failure
UnitInspection "0..*" --> "0..1" PilotInspectionFailure : Condition Failure
PilotInspectionFailure "0..*" --> "1" PilotPartDataLog : Data Log
PilotInspectionFailure "0..*" --> "0..1" PilotDisposition : Disposition
PilotPartDataLog "0..*" --> "0..1" PilotInspectionFailure : Originating Failure
InspectionRequest "0..*" --> "0..1" PilotInspectionFailure : Source Failure
```

A request has exactly one primary source. A pilot reinspection additionally references its originating failure and affected physical units. A replacement has new physical units. A distinct PPAP sample can enter through a required PPAP element. Safe Launch must supply a governed source and independently released checklist before using that entry point. [Configuration by object](objects.md#request)

<a id="reporting"></a>

## Event readiness and inspection history

The **Event Readiness** report starts with authorized Pilot Event Part records. Left-match receipts and completed original requests so a selected part with zero shipments is visible. Filters include model, event, PPAP, facility or shipping depot, canonical part, inspection purpose and pinned version. Use the physical build start to highlight expected parts still missing or unfinished. Drill through authorized logs, units, point measurements and failure cases. The **Part Inspection History** view starts with Operational Part and lists authorized development, PPAP-sample and Safe Launch results with purpose, exact version and original/reinspection identity. Adjacent APQP handover and the NCR internal part-history workspace may link to these results under the same access checks. [ADR-041][a41] · [Day 1 workshop, 5:19–5:22][day1] · [PPAP reporting interfaces][ppi]

| Measure | Counting rule |
|---|---|
| Expected, received, outstanding | Count distinct enabled event-part selections, including those with no activity. Sum Shipped Quantity and Received Quantity once per eligible log. NULL receipt means awaiting acknowledgement. Zero means confirmed nonreceipt. Display withdrawals and replacements separately. |
| Inspection progress | Per acknowledged line, show actual received, authorized exclusions, resulting units due and completed original units. Pending confirmation or unreconciled discrepancy is shown explicitly. A zero denominator displays “No eligible units.” Never inflate original demand with rework or replacement. |
| First-pass unit rate | Among completed originals, count distinct units with no failed assessed point and no adverse unit condition, divided by all completed original units. A unit with two failed points counts once. |
| Point pass rate | Count passed assessed points divided by all assessed points within the same part, purpose and version filters. Show whether the report includes in-progress measures. Use completed original inspections for first-pass reporting. An empty denominator displays “No assessed points.” |
| Open and resolved conditions | Count distinct failure IDs by disposition and stage. Drill into each failed result, supplier release where authorized, replacement line or reinspection. Keep repeated observations and unique conditions as separate counts. |

For the example above, if nine units are complete with ten points each and two units each miss one point, first-pass yield is **7/9**, point pass rate is **88/90**, and the grouped condition count is **1**. Apply access to source rows before aggregation. Verify zero-activity rows, distinct units, nested file permissions and restricted totals in the configured report. Standard inventory grouping supports summaries. The cross-object join, distinct measures and empty contexts require a tested reporting implementation. [Inventory Designer — Summarize Columns][report]

## Shared notifications and release checks

Use the site's native workflow task and notification definitions. The shipment submit action sends the designated lead a link to **Pilot Part → Receiving** for the eligible lines. Assign Inspection or reassignment sends the current inspector the part, target date and authorized work link. Creating a failure sends a review task to the program engineer. Release to Supplier sends the current entitled recipient a minimal notice with a secure response link. Submission or reinspection completion returns the work to the engineer’s verification queue. Internal observations and files stay off external messages. Verify recipient resolution, commit ordering, retry behavior and stale-link access. [Configuration by object](objects.md) · [Security and acceptance checks](security.md)

**Evidence status.** Extracted facts come from the inspected adjacent packages. Inferred relationships are labelled in the [baseline](boundaries.md). Proposed settings, field names, threshold handling, candidate catalogue values and workflow controls describe this draft. The deployed operational Part, release graph, role security, result adapter, multi-row recovery and connected grid performance remain unresolved until checked in a target tenant. Seven packages were reviewed. No live tenant configuration or execution is claimed. The [sign-off register](verification.md#open-inputs-and-sign-off) identifies the owner and test for each material dependency.

[a40]: ../ADR-040-capture-pilot-part-data-as-structured-sample-level-inspection-records.md
[a41]: ../ADR-041-reuse-one-inspection-framework-across-pilot-part-ppap-sample-and-internal-safe-launch.md
[a42]: ../ADR-042-route-inspection-ownership-through-part-level-development-and-production-assignments.md
[a44]: ../ADR-044-use-inspection-plans-and-frequency-targets-instead-of-pre-creating-scheduled-inspections.md
[a45]: ../ADR-045-route-pilot-inspection-failures-through-engineer-reviewed-failure-records.md
[a98]: ../ADR-098-initiate-pilot-part-programs-from-ppap-build-event-context.md
[a99]: ../ADR-099-model-pilot-execution-through-event-scoped-shipments-and-receiving-assignment.md
[a100]: ../ADR-100-begin-pilot-part-data-without-historical-inspection-migration.md
[p38]: ../../product-management/ADR-038-manage-versioned-part-inspection-specifications-in-product-management.md
[p84]: ../../supplier-relationship-management/adrs/ADR-084-apply-mutable-visibility-classifications-to-supplier-related-records.md
[ppf]: ../../ppap/solution_specification/ppap-target-field-contract.md
[ppi]: ../../ppap/solution_specification/ppap-interfaces-security-and-reporting.md
[ppac]: ../../ppap/solution_specification/ppap-acceptance-scenarios.md
[day1]: ../raw_artifacts/meeting_transcripts/2026-09-29-phase-2a-design-workshop-day-1.md
[report]: https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-community/app-builder/inventory-designer--a44bc306db59.md#summarize-columns
