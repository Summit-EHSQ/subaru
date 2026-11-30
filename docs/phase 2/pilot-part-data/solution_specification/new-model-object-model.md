# New-model object model

**Draft for SIA design review · 30 November 2026**

Start with **PPAP Model Change** to see everything scheduled for a model. Start with **Pilot Event Part** to answer the operational question, “Which part are we expecting at this build, under which PPAP?” From that record, a receiving lead can find every shipment line, and an engineer can trace each inspected unit to the exact checklist, measurement and failure decision.

[Open the overview at full size](new-model-object-map.svg)

![New-model object map showing how model change, PPAP, selected build events and parts, supplier consignments and individual inspection results are connected.](new-model-object-map.svg)

### Reading the detailed diagrams

The views below are sections of one logical model. A record with the same name in two views is the same record. A solid arrow points **from the record that stores a relationship to the record it references**. The label is the field caption. The multiplicity at the arrowhead gives the number of target records per source record: `1` is required, `0..1` is optional or conditional, and `0..*` permits several. A hollow triangle denotes direct inheritance. A dotted arrow identifies a business handoff, proposed identity match, publication boundary or dependency whose actual field binding belongs to another owner.

**Evidence.** This is the project's target model for new-model development from awarded supplier and released drawing through production handover. It combines package-supported relationships with project proposals. The [package baseline](boundaries.md#package-evidence-and-its-limits) identifies the extracted records. The deployment identities for the operational Part, the released inspection content, the specialist result and the Safe Launch source still need owner confirmation.

<a id="view-1"></a>

## 1. Model schedule and APQP

The **PPAP Model Change** is the model lead’s record. It has two sets of dates. A **PPAP Model Date** stores a planned date for a phase and manufacturing stage. A **PPAP Build Event** identifies the physical build by name and start/end dates. Pilot scope selects the physical event. `PPAP.Type.Code = NEW_MODEL` makes the PPAP eligible for pilot launch, and both the governing model and manufacturing stage are required for that context.

```mermaid
classDiagram
direction LR
class DateCell["PPAP Model Date"]
class Model["PPAP Model Change"]
class Phase["PPAP Schedule Phase"]
class Stage["PPAP Manufacturing Stage"]
class Event["PPAP Build Event"]
class PPAP["PPAP"]
class PType["PPAP Type"]
class APQP["APQP"]
class Task["Integrated Task"]
class APQPSchedule["APQP Model / Program Schedule"]
DateCell "0..*" --> "1" Model : Model Change
DateCell "0..*" --> "1" Phase : Phase
DateCell "0..*" --> "1" Stage : Manufacturing Stage
Event "0..*" --> "1" Model : Model Change
Event "0..*" --> "1" Stage : Manufacturing Stage
PPAP "0..*" --> "0..1" Model : Model Change
PPAP "0..*" --> "0..1" Stage : Manufacturing Stage
PPAP "0..*" --> "1" PType : Type
APQP "0..*" --> "0..1" PPAP : PPAP Abstract
PPAP "0..*" --> "0..1" Task : Task
APQP ..> APQPSchedule : shared milestones proposed
APQPSchedule ..> Model : align model identity
Task ..> APQP : APQP task obligation
```

APQP tracks development for an awarded supplier and item or drawing. Its proposed model/program schedule supplies shared milestones such as start of production. Whether it shares the PPAP model record is unresolved. Where APQP originates the work, a PPAP can reference the initiating Integrated Task. Several PPAPs can refer to one task. [Model-change decision][101] · [APQP scope][009] · [APQP shared schedule][016] · [APQP and PPAP fields][ppf]

<a id="view-2"></a>

## 2. Drawing release and selected parts

A BOMEX drawing or engineering change summary (ECS) supplies the release context. The **PPAP Engineering Release** retains the source key and ECS number. The engineer uses the **PPAP Drawing Review** to decide whether PPAP is required and whether the inspection specification needs revision. Each **PPAP Part** identifies one included **Operational Part** and its source release row. A drawing can contain parts that the engineer excludes from this PPAP.

```mermaid
classDiagram
direction LR
class Source["BOMEX / ECS release"]
class Release["PPAP Engineering Release"]
class Revision["Operational Drawing Revision"]
class ReleasePart["PPAP Engineering Release Part"]
class Part["Operational Part"]
class Review["PPAP Drawing Review"]
class SpecVer["Released Inspection Specification Version"]
class PPAP["PPAP"]
class PPAPPart["PPAP Part"]
Source ..> Release : accepted operational intake
Release "0..*" --> "1" Revision : Drawing Revision
ReleasePart "0..*" --> "1" Release : Engineering Release
ReleasePart "0..*" --> "1" Part : Part
Review "0..*" --> "1" Release : Engineering Release
Review "0..*" --> "0..1" SpecVer : Released Inspection Specification Version
PPAP "0..*" --> "0..1" Review : Drawing Review
PPAP "0..*" --> "0..1" Release : Engineering Release
PPAP "0..*" --> "0..1" Revision : Drawing Revision
PPAPPart "0..*" --> "1" PPAP : PPAP
PPAPPart "0..*" --> "1" Part : Part
PPAPPart "0..*" --> "0..1" ReleasePart : Source Release Part
```

Release, drawing revision and the selected part’s release row must resolve by PPAP issue. The review pins a released inspection specification when review of affected instructions is required. Part identity is the canonical operational identity. The isolated Product Integration intake has its own records and identifiers. [Drawing/ECS intake][030] · [Specification review checkpoint][039] · [Canonical part decision][062] · [PPAP release, review and part fields][ppf]

<a id="view-3"></a>

## 3. Supplier, facility and shipping depot

The approved scope identifies the **manufacturing facility**. A **shipping depot** can dispatch for that facility. The **Pilot Shipment** identifies the entity actually shipping. Those roles can belong to different facilities under the same company.

```mermaid
classDiagram
direction LR
class SA["Supplier Abstract"]
class Company["Supplier Parent Company"]
class Facility["Supplier Facility"]
class PPAP["PPAP"]
class Depot["PPAP Shipping Depot"]
class Ship["Pilot Shipment"]
class PartSupplier["Role-qualified part–supplier relationship"]
class Part["Operational Part"]
SA <|-- Company
SA <|-- Facility
Facility "0..*" --> "1" Company : Supplier Parent Company
PPAP "0..*" --> "0..1" Facility : Manufacturing Facility
Depot "0..*" --> "1" PPAP : PPAP
Depot "0..*" --> "1" Facility : Shipping Depot
Ship "0..*" --> "1" SA : Shipping Entity
PartSupplier ..> Part : qualifies operational part
PartSupplier ..> Company : supplier company
PartSupplier ..> Facility : facility or depot when known
```

SRM owns the company and facility records, facility/depot type and supplier contact entitlements. Product Management governs the part’s manufacturing, assembly, sequencing or service relationships. A part can have more than one active supplier in the same role. Dotted edges here express that agreed operational contract while the exact binding is pending. Validate the shipper against each line’s PPAP facility/depot entitlement. [SRM facility fields][srm] · [Role-qualified part suppliers][092] · [PPAP Shipping Depot][ppf] · [Pilot supplier interface][bound]

<a id="view-4"></a>

## 4. Pilot program, build event and expected parts

The engineer launches a **Pilot Part Program** from one eligible PPAP. For each selected physical build event, PPAP records one **PPAP Pilot Program Link**. For each part expected at that event, Pilot records one **Pilot Event Part** and its working checklist. These two associations allow different parts, quantities of work and checklist releases across builds.

```mermaid
classDiagram
direction LR
class Program["Pilot Part Program"]
class PPAP["PPAP"]
class Link["PPAP Pilot Program Link"]
class Event["PPAP Build Event"]
class Model["PPAP Model Change"]
class EventPart["Pilot Event Part"]
class PPAPPart["PPAP Part"]
class Part["Operational Part"]
class Checklist["Working Inspection Specification"]
Program "0..*" --> "1" PPAP : PPAP
Link "0..*" --> "1" PPAP : PPAP
Link "0..*" --> "1" Program : Pilot Program
Link "0..*" --> "1" Event : Build Event
Event "0..*" --> "1" Model : Model Change
EventPart "0..*" --> "1" Link : Event Context
EventPart "0..*" --> "1" PPAPPart : PPAP Part
PPAPPart "0..*" --> "1" PPAP : PPAP
PPAPPart "0..*" --> "1" Part : Part
EventPart "0..*" --> "1" Checklist : Working Checklist
```

**Consistency checks.** The event and PPAP belong to the same model. The event link and included part belong to the same PPAP. A link is unique by PPAP, program and build event. An expected part is unique by event link and PPAP Part. These rows support a readiness report before the first shipment arrives. [Pilot initiation][098] · [PPAP event link][pilotlink] · [Pilot Event Part][eventpart]

<a id="view-5"></a>

## 5. Shipment, receipt and inspection evidence

One **Pilot Shipment** is one physical consignment. Its **Pilot Part Data Logs** carry part-specific quantities and packets. A single tracking reference can therefore cover multiple PPAPs or build events. The receiving lead acknowledges and assigns each line. At inspection start the inspector confirms the quantity and freezes the applicable released checklist version.

```mermaid
classDiagram
direction LR
class Log["Pilot Part Data Log"]
class Ship["Pilot Shipment"]
class EventPart["Pilot Event Part"]
class Method["Pilot Shipment Method"]
class Request["Inspection Request"]
class Part["Operational Part"]
class SpecVer["Released Inspection Specification Version"]
class Unit["Unit Inspection"]
class Result["Attribute Result"]
class Attr["Released Specification Attribute"]
class Opt["Released Point Option"]
class Checklist["Working Inspection Specification"]
Log "0..*" --> "1" Ship : Shipment
Log "0..*" --> "1" EventPart : Event Part
Ship "0..*" --> "0..1" Method : Shipment Method
Request "0..*" --> "0..1" Log : Data Log
Request "0..*" --> "1" Part : Operational Part
Request "0..*" --> "0..1" SpecVer : Specification Version
Unit "0..*" --> "1" Request : Request
Result "0..*" --> "1" Unit : Unit
Result "0..*" --> "1" Attr : Released Attribute
Result "0..*" --> "0..1" Opt : Selected Option
Checklist ..> SpecVer : Product Management publishes
SpecVer ..> Attr : version owns released point set
```

A pilot request requires its data log. The type permits separate PPAP-sample and Safe Launch origins shown in view 7. For pilot work, one unit row represents one inspected physical unit and one result row represents one released point on that unit. The result stores the typed answer. The released point supplies the instructions, unit of measure, criteria and reference material. The history remains bound to that version after a later publication. [Shipment and receipt][099] · [Per-unit data][040] · [Released inspection content][038] · [Inspection Request][req]

<a id="view-6"></a>

## 6. Failures, rework and replacements

A **Pilot Inspection Failure** groups one condition on one shipment line. Several failed point results can identify that same condition, and an adverse general condition can be recorded directly on a unit. Closing an inspection requires coverage of its failed results. The engineer’s failure review can continue after inspection completion.

```mermaid
classDiagram
direction LR
class Fail["Pilot Inspection Failure"]
class Log["Pilot Part Data Log"]
class Result["Attribute Result"]
class Unit["Unit Inspection"]
class Disp["Pilot Disposition"]
class Contact["Supplier Contact"]
class Request["Inspection Request"]
class NCR["Supplier Nonconformance Base"]
Fail "0..*" --> "1" Log : Data Log
Result "0..*" --> "0..1" Fail : Failure
Unit "0..*" --> "0..1" Fail : Condition Failure
Fail "0..*" --> "0..1" Disp : Disposition
Fail "0..*" --> "0..1" Contact : Supplier Recipient
Log "0..*" --> "0..1" Fail : Originating Failure
Request "0..*" --> "0..1" Fail : Source Failure
Request "0..*" --> "0..*" Unit : Affected Prior Units
Unit "0..*" --> "0..1" Unit : Prior Unit
NCR "0..*" --> "0..1" Fail : Source Pilot Failure
```

**Rework** results in another inspection of the same units. Its request preserves the authorized set of prior units and each new unit row points to the original. **Replacement** creates a new shipment line with the originating failure and the same event part. Fresh units go through receipt and inspection. The NCR owner defines an optional source link for a separately justified NCR. Its pilot issue-type adapter awaits owner sign-off. [Failure and supplier release decision][045] · [Pilot Inspection Failure][fail] · [Supplier Nonconformance interface][ncr]

<a id="view-7"></a>

## 7. PPAP acceptance and Safe Launch handover

A **PPAP Element** records the obligation. If it requires a specialist inspection, its **PPAP Inspection Result Link** records the selected inspection result, exact specification/result version identifiers and the engineer’s acceptance. The issued evidence can be retained with the **PPAP Evidence Snapshot**.

```mermaid
classDiagram
direction LR
class Elem["PPAP Element"]
class PPAP["PPAP"]
class ReqVer["PPAP Requirement Version"]
class Answer["PPAP Answer"]
class Snap["PPAP Evidence Snapshot"]
class EvidenceAnswer["PPAP Evidence Answer"]
class ResultLink["PPAP Inspection Result Link"]
class InspResult["Inspection Result"]
class Request["Inspection Request"]
class Safe["Safe Launch execution source"]
class SpecVer["Released Inspection Specification Version"]
Elem "0..*" --> "1" PPAP : PPAP
Elem "0..*" --> "1" ReqVer : Requirement Version
Answer "0..*" --> "1" Elem : Element
Snap "0..*" --> "1" Elem : Element
EvidenceAnswer "0..*" --> "1" Snap : Evidence Snapshot
ResultLink "0..*" --> "1" Elem : Element
ResultLink "0..*" --> "0..1" Snap : Evidence Snapshot
ResultLink "0..*" --> "1" InspResult : Inspection Result
Request ..> InspResult : completed request is proposed binding
Request "0..*" --> "0..1" Elem : Source Element
Request "0..*" --> "0..1" Safe : Safe Launch Context
Request "0..*" --> "0..1" SpecVer : Specification Version
```

The request has exactly one primary origin: a pilot data log, a PPAP sample element, or a governed Safe Launch source. A completed pilot result may later support an applicable PPAP element without changing its origin. **Specification Version Reference** and **Result Version Reference** on the PPAP link are stored text. The actual version relationship belongs to the inspection request. Only an explicitly required, accepted result contributes to PPAP approval. Safe Launch can copy and refine the pilot checklist into its independently released version. Its execution source and proposed recurring plan require owner confirmation. [PPAP result-link fields][resultlink] · [Shared inspection framework][041] · [Safe Launch planning proposal][044] · [PPAP interface limits][ppi]

<a id="view-8"></a>

## 8. New-model template and engineer selection

The PPAP Type catalogue displays **Model change** for code `NEW_MODEL`. A matching PPAP template supplies the requirements. The PPAP records the exact published template version used at issue. Separately, the operating policy identifies the Model Engineer Role. The routing entity and that role identify the eligible supplier-specific role, whose current membership provides the internal Project Owner.

```mermaid
classDiagram
direction LR
class PPAP["PPAP"]
class Policy["PPAP Operating Policy"]
class MgmtRole["Supplier Management Role"]
class SA["Supplier Abstract"]
class Role["Supplier Specific Role"]
class Person["Employee"]
class Template["PPAP Template"]
class TPVersion["PPAP Template Version"]
class PType["PPAP Type"]
PPAP "0..*" --> "1" Policy : Operating Policy
Policy "0..*" --> "1" MgmtRole : Model Engineer Role
PPAP "0..*" --> "0..1" SA : Engineer Routing Entity
PPAP "0..*" --> "0..1" Role : Engineer Role
PPAP "0..*" --> "0..1" Person : Project Owner
PPAP "0..*" --> "0..1" Template : Template
PPAP "0..*" --> "0..1" TPVersion : Template Version
TPVersion "0..*" --> "1" Template : Authoring Record
Template "0..*" --> "1" PType : Type
TPVersion "0..*" --> "1" PType : Type
```

PPAP owns the operating policy and template. SRM owns the governed role and its entity-specific membership. Pilot takes its accountable engineer from the eligible PPAP owner or an explicit program assignment. [PPAP type, template and policy fields][ppf] · [SRM role definition](../../supplier-relationship-management/solution_specification/object_model/supplier-management-role-logical-model.md) · [Program assignment](objects.md#program)

<a id="view-9"></a>

## 9. Accountability and visibility at handover

A new-model designation has two uses. **PPAP Type** governs eligibility for pilot launch. **Visibility Classification** controls access to new-model information across the model, PPAP and applicable pilot records. The model lead, responsible engineer, receiving lead and assigned inspector each have their own relationship or assignment.

```mermaid
classDiagram
direction LR
class Model["PPAP Model Change"]
class Person["Employee"]
class AccessClass["Shared Record Visibility Classification"]
class PPAP["PPAP"]
class Program["Pilot Part Program"]
class Group["Employee Group"]
class Log["Pilot Part Data Log"]
class Request["Inspection Request"]
class Ship["Pilot Shipment"]
class Account["Supplier user identity"]
Model "0..*" --> "1" Person : Model Lead
Model "0..*" --> "1" AccessClass : Visibility Classification
PPAP "0..*" --> "1" AccessClass : Visibility Classification
PPAP "0..*" --> "0..1" Person : Project Owner
Program "0..*" --> "1" Person : Engineer
Program "0..*" --> "1" Group : Inspection Team
Program "0..*" --> "1" Person : Team Lead
Log "0..*" --> "0..1" Person : Received By
Log "0..*" --> "0..1" Person : Inspector
Request "0..*" --> "1" Person : Inspector
Ship "0..*" --> "0..1" Account : Submitted By
```

The responsible engineer can default from the PPAP or be explicitly assigned. At the declared handover, management can extend visibility to eligible mass-production users while preserving open work, assigned owners and inspection evidence. SRM entity scope still applies, including on mixed consignments. Supplier recipients see released failure content only. [Responsibility and launch][098] · [Visibility handover][084] · [Security and direct-access checks][security]

## Adjacent records and handoffs

| Component | Connection to new-model work |
|---|---|
| Procurement and supplier award | Procurement establishes the award before APQP starts and orders the physical pilot parts. SRM provides the authorized supplier identity. The supplier uses that identity when submitting the shipment. [Supplier award boundary][award] · [APQP scope][009] |
| Part structure and controlled instructions | Product Management can use effective-dated assembly/component relationships to trace a component across assemblies. The engineer still selects eligible PPAP Part records for each event. Engineering can reference a controlled QMS work instruction from the released specification. [Part hierarchy][097] · [Inspection content authority][038] |
| Run-at-rate / TACT-TRI | A new-model APQP task or PPAP element may require capacity evidence. The first PPAP release handles it through task/evidence records. A dedicated TACT-TRI lifecycle and its attempts belong to the separately defined capability. [Run-at-rate decision][tact] · [First-release PPAP interface][ppi] |
| Production handover and part history | APQP preserves development and readiness history. Safe Launch uses independently governed versions. Authorized internal NCR users can reach relevant inspection evidence through the canonical part. Closing a pilot failure and approving a PPAP remain distinct decisions. [APQP handover][handover] · [Internal part history][history] |
| Engineering changes, PCR and tooling | PPAP can retain a predecessor through **Replaces PPAP**. A PCR can originate a process-change PPAP through **Originating PCR**. Pilot launch requires the new-model PPAP type. The proposed tooling/SAP integration consumes future approval and transfer milestones. [PPAP fields][ppf] · [PPAP interfaces][ppi] · [Tooling milestone proposal][tooling] |

[101]: ../../ppap/ADR-101-manage-model-changes-as-scheduled-parents-over-related-ppaps.md
[009]: ../../../apqp/ADR-009-model-each-apqp-for-a-specific-supplier-and-item-or-drawing-combination.md
[016]: ../../../apqp/ADR-016-use-a-master-model-or-program-schedule-record-to-drive-shared-milestones-and-reusable-dashboards.md
[030]: ../../ppap/ADR-030-stage-bomex-drawing-and-ecs-data-and-create-source-linked-draft-ppaps.md
[039]: ../../product-management/ADR-039-make-ecs-processing-gate-inspection-specification-review-and-revision.md
[062]: ../../product-management/ADR-062-create-a-composite-part-master-from-bomex-and-partsmaster-data.md
[092]: ../../product-management/ADR-092-support-role-qualified-multiple-supplier-relationships-per-part.md
[098]: ../ADR-098-initiate-pilot-part-programs-from-ppap-build-event-context.md
[099]: ../ADR-099-model-pilot-execution-through-event-scoped-shipments-and-receiving-assignment.md
[040]: ../ADR-040-capture-pilot-part-data-as-structured-sample-level-inspection-records.md
[038]: ../../product-management/ADR-038-manage-versioned-part-inspection-specifications-in-product-management.md
[045]: ../ADR-045-route-pilot-inspection-failures-through-engineer-reviewed-failure-records.md
[041]: ../ADR-041-reuse-one-inspection-framework-across-pilot-part-ppap-sample-and-internal-safe-launch.md
[044]: ../ADR-044-use-inspection-plans-and-frequency-targets-instead-of-pre-creating-scheduled-inspections.md
[084]: ../../supplier-relationship-management/adrs/ADR-084-apply-mutable-visibility-classifications-to-supplier-related-records.md
[097]: ../../product-management/ADR-097-represent-parent-child-part-hierarchies.md
[ppf]: ../../ppap/solution_specification/ppap-target-field-contract.md
[pilotlink]: ../../ppap/solution_specification/ppap-target-field-contract.md#48-ppap-pilot-program-link
[resultlink]: ../../ppap/solution_specification/ppap-target-field-contract.md#47-ppap-inspection-result-link
[ppi]: ../../ppap/solution_specification/ppap-interfaces-security-and-reporting.md
[srm]: ../../supplier-relationship-management/solution_specification/object_model/supplier-profile-technical-specification.md
[bound]: boundaries.md#contracts-with-other-owners
[eventpart]: objects.md#event-part
[req]: objects.md#request
[fail]: objects.md#failure
[security]: security.md
[ncr]: ../../non-conformance-management/solution_specification/supplier-nonconformances-technical-specification.md
[tact]: ../../../tact-tri/ADR-070-model-tact-tri-as-a-standalone-run-at-rate-application-linked-to-apqp-ppap-and-pcr.md
[tooling]: ../../../tooling-database/ADR-065-expose-ppap-and-tooling-milestones-for-future-sap-payment-automation.md
[award]: ../../supplier-relationship-management/adrs/ADR-002-begin-the-intelex-supplier-lifecycle-after-supplier-award.md
[history]: ../../non-conformance-management/ADR-073-provide-an-internal-part-history-workspace-from-supplier-ncrs.md
[handover]: ../../../apqp/ADR-020-retain-apqp-development-history-for-mass-production-handover-and-cross-functional-visibility.md
