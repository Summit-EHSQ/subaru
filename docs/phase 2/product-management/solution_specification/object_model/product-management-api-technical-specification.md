# Product Integration technical specification

**Proposed logical Intelex object model** · Design decisions dated November 17, 2026 · Specification revised November 30, 2026

## 1 Purpose and application boundary

Product Integration receives Part, standalone Product Family, and Engineering Change Numbers data. Its eleven objects belong to one application. Each has a direct inventory menu item on the single **Product Integration** tab. The Part object’s required display name is **BOMECS Part API Recod**, including the final spelling.

The November 19 SIA-SummitDEV audit located all eleven business objects and matched 67 of the 68 target fields and grids. The missing field was **Include All Facilities?**. The observed **Include All Families?** has a different meaning. The same audit found object auditing disabled on all eleven. These findings affect the Part mapping and the evidence needed to accept the build. [Audit findings and scope](#observed-baseline)

### Configuration boundary

Program Reference, Supplier Reference, Product Family, the catalogues, and every business relationship are local to Product Integration. Product Management, Supplier Management, PPAP, Drawing, ECS, Location, and other application business objects supply no inheritance, lookup, automatic matching, synchronization, or writeback. The existing package baseline and its business objects are outside this build.

The component uses native identity, security, audit, localization, relationship maps, and integration execution evidence. The receive service owns synchronization. The design introduces no business workflow, publishing or version framework, Event Service, reminder, or notification process. Physical storage and executable bindings require tenant evidence.

Use the [application inventory](#app-inventory) to find an object's fields and views. The [API data dictionary](part-api-data-dictionary.md) owns the property-to-field mapping. The [object model](part-api-object-model.md) and [standalone diagram](product-management-api-logical-model.mmd) summarize the target structure. [Build order](#build-sequence) and [acceptance checks](#acceptance) refer back to those definitions.

## 2 Evidence and requirements

### 2.1 Evidence classification

| Evidence | Classification | Use |
|---|---|---|
| [Part example](part-api-payload.example.json) | Supplied payload example | 24 properties, source descriptors, identified revisions, nullable values, and empty arrays |
| [Product Family example](product-family-api-payload.example.json) | Supplied payload example | Name, Notes, and selected part IDs; no family ID or activity in this body |
| [Engineering Change Numbers example](engineering-change-numbers-api-payload.example.json) | Supplied payload example | Three response-envelope properties, eight row properties, and exact descriptor casing |
| User naming instruction | Required target decision | BOMECS Part API Recod is the exact display name, including its spelling |
| User application and isolation instruction | Required target decision | Own all eleven objects in the new Product Integration application, with one tab and eleven direct inventory menu items; no connections to existing business objects |
| Target object structures, field sizes, defaults, keys, and lifecycle rules | Proposed | Configuration choices needed to receive and maintain the supplied data |
| Family member-ID namespace, non-null change Part/Revision DTOs, scope identity, and source ordering | Unresolved | Retain the source evidence and apply the [receive rules](#receive-service) pending [producer confirmation](#open-decisions) |
| Administrators bypass and full control | Supplied (unverified) | Existing behavior reported by the project. The field audit did not test access. [Group and Rights definitions](#security) |
| [SIA-SummitDEV field audit, November 19, 2026](../../../../../outputs/01a1f54f-prodintegration-audit/ProdIntegration-Field-Audit-2026-11-19.json) | Extracted | Dated application, object, field, default detail view and audit metadata. The comparison used the November 17 specification. |
| [Intelex product reference at 03f0ecc](https://github.com/Summit-EHSQ/intelex-product-reference/tree/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform) | Documented platform behavior | Section links beside each setting identify the supported operation. Project values and untested bindings retain their target status. |

<a id="observed-baseline"></a>

#### SIA-SummitDEV observations

The read-only inspection on November 19, 2026 identified application **Product Integration**, URL caption `ProdIntegration`, module ID `d4d16046-89c1-41c4-921d-923a112f835a`. The audit lists each observed object and field ID. Across the eleven business objects, 49 scalar types and 18 reference or grid target types matched. Two infrastructure maps supported the Programs and Tags associations. The audit reported no explicit business inheritance. It did not establish exact cardinalities, inverse pairings, menu configuration, effective access, or receive behavior. [Field comparison and underlying observation details](../../../../../outputs/01a1f54f-prodintegration-audit/ProdIntegration-Field-Audit-2026-11-19.json)

| Audit finding | Observed on November 19 | Where to reconcile against the target |
|---|---|---|
| F01 · Facility applicability | The Part object exposed **Include All Families?** (`InclAllFamilies`). The target **Include All Facilities?** field was absent. | Bind `includeAllFacilities` to the [Part facility applicability field](#obj-part). Inspect the saved Boolean and the source payload in [A01](#pmapi-a01). |
| F02 · Part caption | The observed caption was **BOMECS API Record**. | Compare the native object identity with [the required target caption](#obj-part) before configuring its [inventory menu](#app-inventory). |
| F03 · Source-controlled screens | Of 60 present fields and grids expected to be read only, 59 lacked an explicit read-only field or default-form setting. **Included in Latest Part Feed?** had one. | Check the receiving forms with both administration groups in [A15](#pmapi-a15). Keep the explicitly editable catalogue fields and supplier Role available. |
| F04 · Required values | All 39 present, unconditionally required fields were mandatory on their default forms and optional in the underlying field metadata. | Exercise the [receive validation](#receive-service) with required values omitted on create or explicitly null. Form indicators alone do not establish saved-record enforcement. |
| F05 · Revision navigation | The Part form's Revisions grid had no explicit latest-feed filter in the inspected markup. | Verify the default filter and access to retained revisions on the [Part form](#obj-part), including the removal and reappearance case in [A05](#pmapi-a05). |
| F06 · Native history | Object auditing was disabled on all eleven objects. | Verify the [audit prerequisites and operation settings](#audit-policy) on each object and inspect the resulting evidence in [A19](#pmapi-a19). |

The audit covered configuration metadata only. There were no save tests, permission impersonations, business-payload reads or integration executions. Length limits, decimal precision, compound uniqueness, null-equal matching and transactional persistence remain subject to the [listed checks](#open-decisions). Earlier package findings describe other business applications. They supply no inherited field or relationship for Product Integration.

### 2.2 Requirements interpretation

The [requirements and acceptance matrix](#requirement-matrix) gives the current interpretation and design status for all eighteen requirements. The three source examples establish the observed wire shapes. The project decisions below establish application ownership, isolation, and revision retention.

### 2.3 Superseded assumptions

The 2026-11-17 application and navigation direction supersedes the earlier Product Management / API Data ownership and primary-list/Reference Data navigation. The target is now the standalone Product Integration application with one tab and eleven direct inventory menu items. This is a target-design revision, not a tenant move or data migration.

PMAPI-15 and PMAPI-16 supersede earlier suggestions to reuse existing application masters, reuse an existing supplier-role catalogue, map native Item required fields, or promote intake records into canonical objects as part of this build. The internal object relationships remain in scope. Earlier ADR references do not create dependencies or workflow triggers for this component.

PMAPI-18 refines API-05: removing a revision from the latest incoming collection must not delete a record used by Engineering Change Scope. The proposed Included in Latest Part Feed? field records current source membership independently of source Active?. It is not a current-engineering-revision selector.

<a id="app-inventory"></a>

## 3 Application structure and object inventory

The application and its sole tab are both named **Product Integration**. Enable the tab's menu and use the target caption in the first column for each direct inventory entry. Each entry opens the inventory of the object on the same row. The design has eleven entries at the same level and no Reference Data submenu. The [navigation Rights](#navigation-rights) apply to these targets. [KB0024319 — Create Left-page Menus for an Application Tab](https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-community/app-builder/applications-tabs--703b8706db19.md#create-left-page-menus-for-an-application-tab)

The inventory describes the **target**. In SIA-SummitDEV use the dated native identifiers listed under each object to reconcile existing configuration. In another environment verify its own metadata and allocate collision-free identifiers where creation is needed. A matching display name alone does not establish object identity. Native identity and audit metadata are separate from the declared row counts.

| Menu item → inventory | Definition | Responsibility | Identity / uniqueness | Inheritance parent | Declared field / grid rows |
|---|---|---|---|---|---:|
| [BOMECS Part API Recod](#inv-part) | [Object and fields](#obj-part) | Source Part attributes, associations, and complete received document | [Source System + External ID](#ufs-part) | None | 20 |
| [Program Reference](#inv-program) | [Object and fields](#obj-program) | Reusable local source program descriptor | [Source System + External ID](#ufs-program) | None | 4 |
| [Supplier Reference](#inv-supplier) | [Object and fields](#obj-supplier) | Reusable local source supplier descriptor | [Source System + External ID](#ufs-supplier) | None | 4 |
| [Part Revision Reference](#inv-revision) | [Object and fields](#obj-revision) | Retained part-scoped revision identity, activity, and latest-feed membership | [Part + External ID](#ufs-revision) | None | 5 |
| [Product Family](#inv-family) | [Object and fields](#obj-family) | Local family master, Notes, and inverse part membership | [Native identity; Source System + External ID unique when non-null](#ufs-family) | None | 7 |
| [Part Flag](#inv-flag) | [Object and fields](#obj-flag) | Source-controlled local catalogue; text Code preserves Flag.id | [Source System + Code](#ufs-flag) | None | 5 |
| [Part Tag](#inv-tag) | [Object and fields](#obj-tag) | Reusable exact source tag value | [Source System + Value](#ufs-tag) | None | 2 |
| [Part Supplier Relationship](#inv-part-supplier) | [Object and fields](#obj-part-supplier) | Source part/supplier membership with one optional local Role | [Part + Supplier](#ufs-part-supplier) | None | 3 |
| [Supplier Relationship Role](#inv-role) | [Object and fields](#obj-role) | Component-owned governed role catalogue | [Code](#ufs-role) | None | 4 |
| [Engineering Change Number](#inv-ecn) | [Object and fields](#obj-ecn) | Source number identity and activity with scope navigation | [Source System + External ID](#ufs-ecn) | None | 5 |
| [Engineering Change Scope](#inv-scope) | [Object and fields](#obj-scope) | Attributed engineering-change context and source-row evidence | [Number + Supplier + Part + Revision + Family + Program, with null equality](#ufs-scope) | None | 9 |

Programs and Tags use native M:N relationship storage between new component objects. Their map metadata is not an additional user-managed business object. Part Supplier Relationship is explicit because the association owns Role. Engineering Change Scope is explicit because the context association owns Description, Comment, and row evidence.

Every arrow in the target diagram terminates at a local object. Source System and External ID are scalar values used to resolve source identity.

## 4 Complete proposed logical model

Multiplicities are proposed target rules. Field rows in section 5 are authoritative, including inverse configuration and conditional requiredness. Mermaid identifiers use underscores for spaces. `Active` represents **Active?**, and `IncludedInLatestPartFeed` represents **Included in Latest Part Feed?**. There are no inheritance edges.

```mermaid
classDiagram
%% Owned by Product Integration; one Product Integration tab with eleven direct inventory menu items.
direction LR
class BOMECS_Part_API_Recod {
  +string SourceSystem
  +string ExternalID
  +string PartNumber
  +string PartName
  +boolean Active
  +boolean IncludeAllFacilities
  +json RawPayload
}
class Program_Reference {
  +string SourceSystem
  +string ExternalID
  +string Name
  +boolean Active
}
class Supplier_Reference {
  +string SourceSystem
  +string ExternalID
  +string Name
  +boolean Active
}
class Part_Revision_Reference {
  +string ExternalID
  +string Name
  +boolean Active
  +boolean IncludedInLatestPartFeed
}
class Product_Family {
  +string SourceSystem
  +string ExternalID
  +string Name
  +string Notes
  +boolean Active
  +json RawPayload
}
class Part_Flag {
  +string SourceSystem
  +string Code
  +string Name
  +boolean Active
  +float Sort
}
class Part_Tag {
  +string SourceSystem
  +string Value
}
class Part_Supplier_Relationship
class Supplier_Relationship_Role {
  +string Code
  +string Name
  +boolean Active
  +float Sort
}
class Engineering_Change_Number {
  +string SourceSystem
  +string ExternalID
  +string Name
  +boolean Active
}
class Engineering_Change_Scope {
  +string Description
  +string Comment
  +json RawPayload
}
BOMECS_Part_API_Recod "0..*" --> "0..*" Program_Reference : Programs
BOMECS_Part_API_Recod "0..*" --> "0..1" Product_Family : Product Family
BOMECS_Part_API_Recod "0..*" --> "0..1" Part_Flag : Flag
BOMECS_Part_API_Recod "0..*" --> "0..*" Part_Tag : Tags
Part_Revision_Reference "0..*" --> "1" BOMECS_Part_API_Recod : Part
Part_Supplier_Relationship "0..*" --> "1" BOMECS_Part_API_Recod : Part
Part_Supplier_Relationship "0..*" --> "1" Supplier_Reference : Supplier
Part_Supplier_Relationship "0..*" --> "0..1" Supplier_Relationship_Role : Role
Engineering_Change_Scope "0..*" --> "1" Engineering_Change_Number : Engineering Change Number
Engineering_Change_Scope "0..*" --> "0..1" Supplier_Reference : Supplier
Engineering_Change_Scope "0..*" --> "0..1" BOMECS_Part_API_Recod : Part
Engineering_Change_Scope "0..*" --> "0..1" Part_Revision_Reference : Revision
Engineering_Change_Scope "0..*" --> "0..1" Product_Family : Product Family
Engineering_Change_Scope "0..*" --> "0..1" Program_Reference : Program
```

<a id="fields"></a>

## 5 Canonical field implementation contract

The tables define the **proposed target** for each of the eleven Product Integration objects. Each row identifies one directly declared field or inverse grid. The first column gives the target caption. The system name labelled *Observed* is the field binding extracted from SIA-SummitDEV on 2026-11-19. Use the object system name and ID at the start of each subsection to identify its owner. The audit returned an empty inheritance parent for every object. It also returned `IsAuditEnabled=false` on all eleven. Verify the object audit prerequisite and apply the two-group access and Everyone audit settings in [Security and audit](#security). The target uses native identity and defines no Location relationship or domain inheritance. [November 19 field and object audit](../../../../../outputs/01a1f54f-prodintegration-audit/ProdIntegration-Field-Audit-2026-11-19.json)

**Reading the field rows.** `Y` means the normalized record requires a value, `N` means optional, and `Conditional` identifies the exact condition in the row. Partial-update rules apply to the incoming property. `None` means there is no default. `NULL` means the field starts without a value. Conditional fields remain visible. SIA-SummitDEV's default forms marked all 39 present unconditionally required fields mandatory, while the field metadata marked them optional. Verify persisted requiredness on the receive path. Field lengths and decimal precision are proposed. Preserve identifier spelling, source spaces, and exact cost values. [KB0024330 — Create a Field](https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-community/app-builder/fields--fa3b4706db19.md#create-a-field)

**Who populates and reads the fields.** *Importer* means the dedicated authenticated receive service. The receive-operation links under each object identify which operation supplies its fields. Source controls on receiving forms are read only for both **Administrators** and **Part Integration - Admin Security Group**. Both groups may inspect the inventories, forms, source evidence and retained records. Rows identify their editable catalogue fields and supplier Role. Immutability, selection filters and display rules apply alongside the object Rights in [Security and audit](#security). The November audit found an explicit read-only setting on one of the 60 present fields or grids expected to be source controlled or read only. Check the receiving controls for the other 59. [KB0024334 — Control Properties](https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-community/app-builder/form-designer--233bc306db59.md#control-properties)

The importer stores its results on receipt. The target defines no executable formulas, custom Date/Time fields, publication copies or business workflows.

**Relationships and forms.** Resolve source-owned references within the declaring record's source namespace. Supplier Relationship Role is a local catalogue with no source namespace. Only the importer maintains source-owned links. It may import an inactive value to preserve the source fact. Where a manual selector applies, `Active?=FALSE` prevents a new assignment and existing links remain valid. Configure the stored relation and its inverse as specified in the owning rows. The four inverse grids supply navigation. The dated audit matched 18 relationship or grid target types and found two M:N maps. Verify each cardinality, inverse and receiving-screen control in the tenant. Every inventory below opens from its own menu item on the sole Product Integration tab. The design specifies the listed form contents and revision filter. Inventory columns, sort orders and other display filters are unspecified. [KB0024345 — Object Relationships](https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-community/app-builder/object-relationships--314bc706db19.md#object-relationships) · [KB0024345 — Advanced Relationship Options](https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-community/app-builder/object-relationships--314bc706db19.md#advanced-relationship-options) · [KB0024335 — Detail Views and Inventories (List Views)](https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-community/app-builder/detail-views-and-inventories--bb3b8706db19.md)

<a id="raw-storage"></a>

**Raw Payload storage.** Keep the complete parsed JSON document or row in native Unicode long text or native document storage. The proposed limit is 1 MiB of UTF-8 per retained document. JSON here identifies the source content. The native storage binding remains unresolved. Verify native capacity and access for both administration groups. If text cannot hold the permitted content, use native document storage for the same logical field and verify its access. Reject overflow before mutation and retain the failure through the service. The Raw Payload field stores the latest accepted message within its stated scope. Past messages and complete ECN envelopes rely on native integration retention. Native audit and execution timestamps must preserve the server instant and display through supported user time zones. The audit did not establish storage capacity, precision, retention or these runtime outcomes.

<a id="unique-set-setup"></a>

### Configuring a Unique Field Set

Open the owning object in **Product Integration** and add or inspect a **Unique Field Set** under its **Business Rules**. Each object's subsection below specifies one set. Use the field captions in the selector and check the system names in parentheses against the destination object. Select all listed fields **in the same rule**. For a relationship, select the stored reference field on that object. The [object inventory](#app-inventory) links each identity directly to its rule.

The proposed rule names and English duplicate messages below are ready to enter. Check for an existing rule with the same field combination and for records that would conflict before enabling it. The target setting is **enabled** once the rule meets its object's checks. Intelex documents that a Unique Field Set Business Rule creates an index. Its published configuration example shows an enabled rule, a selected relationship field and an English duplicate message. [KB0028063 — Improve Site Performance, tip 8](https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-community/intelex-setup/improve-site-performance--3e84c45a9777.md#improve-site-performance) · [Parallel Location Access — exported Unique Field Set](https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-community/assets/63/63395f08ec2ccb4d2288ec/Parallel%20Location%20Access%28v1.0.4.0%29.ipack#L815-L829) · [KB0024311 — Action Handlers and Business Rules](https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-community/app-builder/action-and-event-configuration--972bc306db19.md#action-handlers-and-business-rules)

**How to verify each rule.** Save a valid record, then attempt to create a second record with the same complete key through the object and the native write path used by the receiver. The duplicate must be rejected. A permitted update to the original record must succeed. Repeat through the receive operation where applicable. A replay should resolve the existing record. Exercise simultaneous writes to the same key under the [receive locking and retry rules](#receive-service). For text keys, verify the tenant's comparison of case and spaces against the field contract. The November 19 audit did not establish effective uniqueness enforcement. Product Family and Engineering Change Scope have different null requirements, detailed under their rules.

<a id="obj-part"></a>

### 5.1 BOMECS Part API Recod

One source Part is identified by Source System + External ID. SIA-SummitDEV used the caption **BOMECS API Record** and the display field `Name`. The target requires **BOMECS Part API Recod**, including its spelling. Resolve the object by its metadata ID when checking the caption. Inheritance parent: None.

**Observed object** `ProdIntegration_BOMECSAPIRecordObject` (ID `79ac6837-4646-47ce-be48-9bf0dbb8752e`). **Population.** [PMAPI-PART](#pmapi-part) writes the Part and its associations. [PMAPI-FAMILY](#pmapi-family) can update its stored Product Family reference.

| Field | Type / relationship | Req | Default / calculation | Editability and visibility | Automation / lifecycle |
|---|---|---:|---|---|---|
| Source System | Text, max 100 | Y | Connector source namespace | [Importer](#pmapi-part) supplied. Immutable after creation.<br>Observed `SourceSystem` | Immutable. Unique with External ID |
| External ID | Text, max 100 | Y | None | [Importer](#pmapi-part) from `$.id`. Immutable after creation.<br>Observed `ExternalID` | Immutable. Source-scoped upsert key |
| Part Number | Text, max 100 | Y | None | [Importer](#pmapi-part) from `$.partNumber`. Read only on the receiving form.<br>Observed `PartNumber` | Require a nonblank value. Part Number need not be globally unique. Changing it preserves the source record. |
| Part Name | Text, max 255 | N | NULL | [Importer](#pmapi-part) from `$.partName`. Read only on the receiving form.<br>Observed `PartName` | Preserve source spaces. Explicit null clears |
| Future Part Name | Text, max 255; provisional type | N | NULL | [Importer](#pmapi-part) from `$.futurePartName`. Read only on the receiving form.<br>Observed `FuturePartName` | Explicit null clears. Confirm non-null contract |
| LS Part Number | Text, max 100; provisional type | N | NULL | [Importer](#pmapi-part) from `$.lsPartNumber`. Read only on the receiving form.<br>Observed `LSPartNumber` | Explicit null clears. No inferred relationship to another part |
| LE Part Number | Text, max 100; provisional type | N | NULL | [Importer](#pmapi-part) from `$.lePartNumber`. Read only on the receiving form.<br>Observed `LEPartNumber` | Explicit null clears. No inferred relationship to another part |
| Unit Cost | Decimal, precision 19, scale 6; provisional type | N | NULL | [Importer](#pmapi-part) from `$.unitCost`. Read only on the receiving form.<br>Observed `UnitCost` | Convert exactly. Verify currency, unit basis, precision and the negative-value policy before business use. Test that the tenant can store the proposed scale without rounding. [KB0024330 — System Types Options](https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-community/app-builder/fields--fa3b4706db19.md#system-types-options) |
| Drawing Number | Text, max 100 | N | NULL | [Importer](#pmapi-part) from `$.drawingNumber`. Read only on the receiving form.<br>Observed `DrawingNumber` | No automatic Drawing object lookup by name |
| Active? | Yes/No | Y | None | [Importer](#pmapi-part) from `$.status`. Read only on the receiving form.<br>Observed `Active` | False excludes the part from new manual component assignments. Retain its data and existing links. No external application effect |
| Name | Text, max 512; configured display field | Y | Import `$.name`. On creation, use Part Number if `name` is absent or null. | [Importer](#pmapi-part) populated. Read only on the receiving form.<br>Observed `Name` | Store the imported display label. Reject explicit null on update. Match the Part by Source System + External ID. |
| Programs | M:N to Program Reference; inverse disabled | N | Empty collection on creation | [Importer](#pmapi-part) from `$.programs`. Inactive source references allowed for fidelity.<br>Observed `Programs` | Replace the source-owned links on a present array. `[]` clears links and preserves Program Reference records. |
| Flag | M:1 to Part Flag, 0..1 per part; inverse disabled | N | NULL | [Importer](#pmapi-part) from `$.Flag`. No manual selector. Inactive source values accepted.<br>Observed `Flag` | Resolve Source System + Code. Explicit null clears. Never parse resource key into identity |
| Supplier Relationships | Inverse 1:M grid from Part Supplier Relationship.Part | N | None | Read only. Displays memberships maintained by [PMAPI-PART](#pmapi-part).<br><a id="field-part-supplier-links"></a>Observed `SuRelationships` | Navigates the [Part field on each membership](#field-membership-part) without storing a second relationship. |
| Revisions | Inverse 1:M grid from Part Revision Reference.Part | N | None | Read only. Default filter `Included in Latest Part Feed?=TRUE`. Both administration groups may inspect retained rows.<br><a id="field-part-revisions"></a>Observed `Revisions` | Navigates the [Part field on each revision](#field-revision-part). PMAPI-PART updates membership flags on a present identified array and preserves revision records and ECN references. |
| Tags | M:N to Part Tag; inverse disabled | N | Empty collection on creation | [Importer](#pmapi-part) from `$.tags`. Read only on the receiving form.<br>Observed `Tags` | Resolve Source System + exact Value. Replace the source-owned links on a present array, including `[]`. |
| Notes | Plain Unicode long text, proposed max 65,536 characters; provisional format | N | NULL | [Importer](#pmapi-part) from `$.notes`. Read only on the receiving form.<br>Observed `Notes` | Explicit null clears. Treat as text and escape when displayed |
| Product Family | M:1 to Product Family, 0..1 per part; inverse Part Numbers | N | NULL | [Importer](#pmapi-part) from `$.productFamily`. [PMAPI-FAMILY](#pmapi-family) applies `selectedPartNumbersIds` to the same field. Read only. Accept inactive source references.<br><a id="field-part-family"></a>Observed `ProductFamily` | Explicit null clears. Enforce the same source. The [Part Numbers inverse](#field-family-parts) reflects this single stored link. An equal Drawing Number cannot identify a family. |
| Include All Facilities? | Yes/No | Y | None | [Importer](#pmapi-part) from `$.includeAllFacilities`. Read only on the receiving form.<br>Binding unresolved in SIA-SummitDEV | Preserve the supplied Boolean. It grants no permissions and creates no facility association. Verify the facility field before binding this property. |
| Raw Payload | [Raw Payload storage](#raw-storage) | Y | Complete validated request document | [Importer](#pmapi-part) supplied. Read only for both administration groups.<br>Observed `RawPayload` | Update on each accepted Part receive. Preserve unknown properties and exact string contents. Test the native retention binding for prior messages. |

The current projection retains `partClassification`, singular `program`, `customers`, `measures` and `facilities` only in Raw Payload. Obtain non-null or populated examples before defining typed fields for them. The audit found a distinct field labelled **Include All Families?** (`InclAllFamilies`). The target **Include All Facilities?** has no observed field binding. Verify the facility field's identity and map `$.includeAllFacilities` to it. The returned default Part form also lacked the specified `Included in Latest Part Feed?=TRUE` filter. Check that both administration groups can open retained rows after applying the default filter.

<a id="inv-part"></a>

**Inventory and detail view.** The Part inventory opens this object. On the detail form, show source identity and descriptive fields, Programs, Tags, Flag and Product Family. Place the read-only [Supplier Relationships](#field-part-supplier-links) and [Revisions](#field-part-revisions) grids here. The Revisions grid opens on current feed membership. Both administration groups can also inspect retained revisions. The observed default detail view was `ProdIntegration_BOMECSAPIRecordObjectDetailView`. [KB0024334 — Section and Sub-sections](https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-community/app-builder/form-designer--233bc306db59.md#section-and-sub-sections)

#### Business Rules

<a id="ufs-part"></a>

##### Unique Field Sets

- **Rule name** — Unique Field Set (Source System, External ID)
- **Selected fields** — Source System (`SourceSystem`) + External ID (`ExternalID`)
- **Duplicate message (en-US)** — “A Part with this External ID already exists in this Source System.”
- **Build check** — Try to create a second Part with the same source and ID but a different Part Number. The duplicate must be rejected. Replaying the original [Part receive](#pmapi-part) must update or reuse the first record. The same ID in a different source may identify another Part.

<a id="obj-program"></a>

### 5.2 Program Reference

One reusable source program is identified by Source System + External ID. Inheritance parent: None.

**Observed object** `ProdIntegration_PrograReferenceObject` (ID `4ffa4a70-ce44-4304-8657-22fc76762cbc`). **Population.** [PMAPI-PART](#pmapi-part) and [PMAPI-ECN](#pmapi-ecn) can write the same program only when their configured source namespaces agree.

| Field | Type / relationship | Req | Default / calculation | Editability and visibility | Automation / lifecycle |
|---|---|---:|---|---|---|
| Source System | Text, max 100 | Y | Connector namespace. Must match receiving Part or Engineering Change Number.Source System | Importer supplied. Immutable.<br>Observed `SourceSystem` | Unique with External ID. Sharing across feeds requires the same verified namespace |
| External ID | Text, max 100 | Y | None | Importer from Part `programs[*].id` or change row `program.Id`. Immutable.<br>Observed `ExternalID` | Upsert by source + ID. Exact path casing per feed |
| Name | Text, max 255 | Y | None | Importer from Part `programs[*].name` or change row `program.Name`. Read only on the receiving form.<br>Observed `Name` | Descriptor only. Renamed program retains identity |
| Active? | Yes/No | Y | None | Importer from Part `programs[*].status` or change row `program.Status`. Read only on the receiving form.<br>Observed `Active` | Preserve inactive references. No cascade to parts or changes |

**Payload example.** The Part body supplies External ID `e383a96a-4b62-41d1-8c70-af250144eb20`, Name `DA9`, and Active? true. The importer resolves this descriptor at receive time. [Part example](part-api-payload.example.json)

<a id="inv-program"></a>

**Inventory and detail view.** The Program Reference menu item opens the inventory of local program descriptors. The observed default detail view was `ProdIntegration_PrograReferenceObjectDetailView`.

#### Business Rules

<a id="ufs-program"></a>

##### Unique Field Sets

- **Rule name** — Unique Field Set (Source System, External ID)
- **Selected fields** — Source System (`SourceSystem`) + External ID (`ExternalID`)
- **Duplicate message (en-US)** — “A program with this External ID already exists in this Source System.”
- **Build check** — A program received through the Part feed and again through the Engineering Change feed must resolve to one Program Reference when both feeds have the same source and ID. A change to Name or Active? updates that record. The same ID in a different source may identify another program.

<a id="obj-supplier"></a>

### 5.3 Supplier Reference

One reusable source supplier is identified by Source System + External ID. Inheritance parent: None.

**Observed object** `ProdIntegration_SuppliReferenceObject` (ID `1144bbd6-a03a-44d1-b82e-c7c1a6e9f6db`). **Population.** [PMAPI-PART](#pmapi-part) and [PMAPI-ECN](#pmapi-ecn) can write the same supplier only when their configured source namespaces agree.

| Field | Type / relationship | Req | Default / calculation | Editability and visibility | Automation / lifecycle |
|---|---|---:|---|---|---|
| Source System | Text, max 100 | Y | Connector namespace. Must match receiving Part or Engineering Change Number.Source System | Importer supplied. Immutable.<br>Observed `SourceSystem` | Unique with External ID. Sharing across feeds requires the same verified namespace |
| External ID | Text, max 100 | Y | None | Importer from Part `suppliers[*].id` or change row `supplier.id`. Immutable.<br>Observed `ExternalID` | Source key. Not assumed to be an Intelex supplier ID |
| Name | Text, max 255 | Y | None | Importer from Part `suppliers[*].name` or change row `supplier.name`. Read only on the receiving form.<br>Observed `Name` | Local descriptor only. No matching, relationship, or writeback to an existing supplier master |
| Active? | Yes/No | Y | None | Importer from Part `suppliers[*].status` or change row `supplier.status`. Read only on the receiving form.<br>Observed `Active` | Preserve source status within this component. No existing supplier eligibility is read or changed |

**Payload example.** The Part body supplies External ID `d61a1d08-3295-4f7b-8b98-b01300df14bd`, Name `Heartland Automotive, LLC`, and Active? true. The record describes the source supplier inside Product Integration. [Part example](part-api-payload.example.json)

<a id="inv-supplier"></a>

**Inventory and detail view.** The Supplier Reference menu item opens the inventory of local supplier descriptors. The observed default detail view was `ProdIntegration_SuppliReferenceObjectDetailView`.

#### Business Rules

<a id="ufs-supplier"></a>

##### Unique Field Sets

- **Rule name** — Unique Field Set (Source System, External ID)
- **Selected fields** — Source System (`SourceSystem`) + External ID (`ExternalID`)
- **Duplicate message (en-US)** — “A supplier with this External ID already exists in this Source System.”
- **Build check** — Repeating a supplier descriptor with the same source and ID must reuse one local Supplier Reference. Two supplier IDs in the same source may have the same Name. The same ID may also occur in another source.

<a id="obj-revision"></a>

### 5.4 Part Revision Reference

One retained revision is identified by Part + External ID. The Part supplies its source namespace. Inheritance parent: None.

**Observed object** `ProdIntegration_RevisiReferenceObject` (ID `1146aad8-abe2-4f7f-8810-651d3ca1affe`). **Population.** [PMAPI-PART](#pmapi-part) writes the revision. [PMAPI-ECN](#pmapi-ecn) can reference it once the non-null source mapping is confirmed.

| Field | Type / relationship | Req | Default / calculation | Editability and visibility | Automation / lifecycle |
|---|---|---:|---|---|---|
| Part | M:1 to BOMECS Part API Recod, exactly 1; inverse Revisions | Y | Receiving BOMECS Part API Recod | [Importer](#pmapi-part) assigned. Immutable. Target must belong to the current source.<br><a id="field-revision-part"></a>Observed `Part` | No orphan revision records. Source namespace follows Part |
| External ID | Text, max 100 | Y | None | [Importer](#pmapi-part) from `partNumberRevLevels[*].id`. Immutable.<br>Observed `ExternalID` | Unique with Part. Do not manufacture an ID from a string label |
| Name | Text, max 255 | Y | None | [Importer](#pmapi-part) from `partNumberRevLevels[*].name`. Read only on the receiving form.<br>Observed `Name` | Compare exactly with `revLevels` labels when both arrays are supplied |
| Active? | Yes/No | Y | None | [Importer](#pmapi-part) from `partNumberRevLevels[*].status`. Read only on the receiving form.<br>Observed `Active` | Not a current-revision indicator. Retain historical references |
| Included in Latest Part Feed? | Yes/No | Y | TRUE when first received in the identified revision array | [Importer](#pmapi-part) maintained. Visible read only to both administration groups.<br>Observed `iLatestPartFeed` | For a present `partNumberRevLevels` array, set TRUE for listed IDs and FALSE for omitted retained IDs. An omitted array preserves all flags. Reappearance reuses the revision. Preserve source Active? and all scope references. |

**Payload example.** The identified revision array supplies External ID `f2a19293-7d51-48c8-8e9e-b4ca0085337d`, Name `P2460-0.0` and Active? true. On receipt, Included in Latest Part Feed? is true for this revision. When a later **present** array omits the ID, the importer sets only the membership flag to false. Part and every Engineering Change Scope.Revision link survive. Omitting the array preserves the flag. Reappearance restores it on the same record. Neither flag designates a current engineering revision. In SIA-SummitDEV, `iLatestPartFeed` was the only field in the source-controlled/read-only checklist with an explicit read-only setting. [Part example](part-api-payload.example.json)

<a id="inv-revision"></a>

**Inventory and detail view.** The Part Revision Reference menu item opens the revision inventory. The [Revisions grid on the Part form](#field-part-revisions) uses the revision’s [Part field](#field-revision-part) to find revisions belonging to that Part. Its default filter, `Included in Latest Part Feed?=TRUE`, selects current feed members. Both administration groups can inspect historical rows. The observed default detail view was `ProdIntegration_RevisiReferenceObjectDetailView`.

#### Business Rules

<a id="ufs-revision"></a>

##### Unique Field Sets

- **Rule name** — Unique Field Set (Part, External ID)
- **Selected fields** — Part (`Part`) + External ID (`ExternalID`)
- **Duplicate message (en-US)** — “This Part already has a revision with this External ID.”
- **Build check** — Select the stored Part reference. A revision that drops out of the latest feed still reserves its Part and External ID. When it reappears, reuse that record. Another Part may carry the same revision ID. Duplicate identified IDs within one incoming array fail [Part receive validation](#pmapi-part).

<a id="obj-family"></a>

### 5.5 Product Family

Native identity identifies every family. Source System + External ID must be unique when the ID is populated. Inheritance parent: None.

**Observed object** `ProdIntegration_ProductFamilyObject` (ID `d7ee3e7a-24b6-4fef-8601-29a7a5a497ac`). **Population.** [PMAPI-FAMILY](#pmapi-family) owns the standalone command. [PMAPI-PART](#pmapi-part) and [PMAPI-ECN](#pmapi-ecn) can supply nested descriptors.

| Field | Type / relationship | Req | Default / calculation | Editability and visibility | Automation / lifecycle |
|---|---|---:|---|---|---|
| Source System | Text, max 100 | Y | Connector namespace. Equals receiving Part or Engineering Change Number.Source System for nested descriptors | Importer supplied. Immutable.<br>Observed `SourceSystem` | External ID uniqueness is scoped to this source when populated |
| External ID | Text, max 100 | Conditional | NULL on standalone create without verified source identity. None for a nested descriptor, which requires `productFamily.id`. | Importer maps the nested Part/change ID or verified request/response context. Visible read only. A null ID may be populated once, then becomes immutable.<br>Observed `ExternalID` | Required for nested descriptor resolution. External ID is optional on standalone creation or update by native ID. Preserve an assigned ID on a standalone update. Enforce Source System + External ID uniqueness when non-null. Name cannot supply the ID. |
| Name | Text, max 255 | Y | None | Importer from standalone `$.name`, Part `$.productFamily.name`, or change row `productFamily.name`. Read only on the receiving form.<br>Observed `Name` | Require Name on create. Every supplied Name must be nonblank. On update, omission preserves the current Name and explicit null is invalid. Renaming preserves identity. |
| Notes | Plain Unicode long text, proposed max 65,536 characters; provisional format | N | NULL | [Importer](#pmapi-family) from standalone `$.notes`. Read only on the receiving form.<br>Observed `Notes` | Explicit null clears. Omission preserves. Neither nested descriptor clears Notes. Escape when displayed |
| Active? | Yes/No | Y | Proposed TRUE only on standalone create. Otherwise Part/change descriptor `productFamily.status` or existing value | Importer supplied. Read only on the receiving form.<br>Observed `Active` | Standalone update preserves activity. Nested descriptor requires explicit Boolean status. False retains membership/history and prevents new manual operational use. No cascade |
| Part Numbers | Inverse 1:M grid from BOMECS Part API Recod.Product Family; each part has 0..1 family | N | Empty membership on standalone create | Read-only navigation. [PMAPI-FAMILY](#pmapi-family) applies `selectedPartNumbersIds` to [Part.Product Family](#field-part-family).<br><a id="field-family-parts"></a>Observed `PartNumbers` | A present array replaces this family's source-owned links. `[]` clears them, omission preserves and null is invalid. Validate all IDs and family conflicts before changing the stored Part links. |
| Raw Payload | [Raw Payload storage](#raw-storage) | Conditional | NULL if first created only from a nested descriptor | [Importer](#pmapi-family) from the complete standalone family body. Visible read only to both administration groups.<br>Observed `RawPayload` | Required on [PMAPI-FAMILY](#pmapi-family). Keep the latest accepted standalone body when a nested descriptor arrives. The descriptor remains in the originating Part or Scope Raw Payload. |

**Two sources of family data.** The Part body supplies External ID `0cd34a52-452e-4a2a-81fd-b0130113de3b`, Name `94203SL00A`, and Active? true. The standalone body supplies Name `85132SL550`, null Notes and an empty selected-ID array. Neither example establishes a shared family identity. [Part example](part-api-payload.example.json) · [Product Family example](product-family-api-payload.example.json)

**Member resolution.** A non-empty `selectedPartNumbersIds` array provisionally identifies parts by External ID in the same Source System. Confirm that interpretation with a populated example. Resolve all IDs before writing. Reject unknown or cross-source IDs and conflicting family assignments under the reassignment rules in [PMAPI-FAMILY](#pmapi-family). A present empty array on an identified update clears only this family's links. The part records survive. An ID list cannot create a part.

**Create and update identity.** A standalone create requires a stable request key and a retained request-to-record mapping for retries. An update requires a native family ID or a resolved source ID in trusted request context. Name equality cannot identify or merge a family. Verify optional external-ID uniqueness and retention of the creation mapping before enabling this path.

<a id="inv-family"></a>

**Inventory and detail view.** The Product Family menu item opens the family inventory. The detail form shows identity, Name, Notes, activity and the read-only [Part Numbers grid](#field-family-parts). The receive service updates the declaring [Product Family field on Part](#field-part-family). The observed default detail view was `ProdIntegration_ProductFamilyObjectDetailView`.

#### Business Rules

<a id="ufs-family"></a>

##### Unique Field Sets

- **Rule name** — Unique Field Set (Source System, External ID)
- **Selected fields** — Source System (`SourceSystem`) + External ID (`ExternalID`)
- **Duplicate message (en-US)** — “A Product Family with this External ID already exists in this Source System.”
- **Applicability** — Apply the set only when External ID is populated. A standalone family can have a native record ID and a null External ID. Several such families may belong to the same source. The stable create-request key is maintained by [PMAPI-FAMILY](#pmapi-family) outside this field set.
- **Build check** — In the same source, save two standalone families with null External IDs using distinct create requests. Both must persist. Assign an External ID to one and attempt to assign the same ID to the other. The second assignment must fail. If the native set blocks the two null IDs, leave that configuration disabled and keep production writes gated on verified enforcement of the populated-ID rule.

<a id="obj-flag"></a>

### 5.6 Part Flag

One source-controlled catalogue value is identified by Source System + Code. The source supplies values as records arrive. Inheritance parent: None.

**Observed object** `ProdIntegration_PartFlagObject` (ID `a2b1511e-e849-4fc5-9017-0573c56b95b6`). **Population.** [PMAPI-PART](#pmapi-part) supplies the record. Both administration groups may maintain approved translations and Sort.

| Field | Type / relationship | Req | Default / calculation | Editability and visibility | Automation / lifecycle |
|---|---|---:|---|---|---|
| Source System | Text, max 100 | Y | Receiving part's Source System | [Importer](#pmapi-part) supplied. Immutable.<br>Observed `SourceSystem` | Unique with Code |
| Code | Text, max 100, stable and non-localizable | Y | None | [Importer](#pmapi-part) from `Flag.id`. Immutable.<br>Observed `Code` | Preserve the source identifier `"2"` as text. |
| Name | Text, max 255; localizable catalogue display field | Y | None | [Importer](#pmapi-part) supplies the exact source label from `Flag.name`. Both administration groups maintain approved translations.<br>Observed `Name` | Retain the resource key in the source locale. Use the Localizable field setting for approved display translations. [KB0024330 — Create a Field](https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-community/app-builder/fields--fa3b4706db19.md#create-a-field) |
| Active? | Yes/No | Y | None | [Importer](#pmapi-part) from `Flag.status`. Read only on the receiving form.<br>Observed `Active` | Inactive values retained. Exclude from future manual selections |
| Sort | Float | N | NULL | Both administration groups may edit. Not supplied by API.<br>Observed `Sort` | Presentation only. Never participates in source identity |

**Payload example.** The source supplies text Code `2`, Name `[ISOQuest].[PartNumber].Flag.Buy`, and Active? true. Retain the source resource key literally. The full source catalogue and approved display translations remain unconfirmed. Import can receive this value without a seed record. [Part example](part-api-payload.example.json)

<a id="inv-flag"></a>

**Inventory and detail view.** The Part Flag menu item opens the inventory of source flags. Code remains stable across locales. Enable localized Name for approved translations. The observed default detail view was `ProdIntegration_PartFlagObjectDetailView`.

#### Business Rules

<a id="ufs-flag"></a>

##### Unique Field Sets

- **Rule name** — Unique Field Set (Source System, Code)
- **Selected fields** — Source System (`SourceSystem`) + Code (`Code`)
- **Duplicate message (en-US)** — “A flag with this Code already exists in this Source System.”
- **Build check** — Receive flag code `"2"` twice in one source. Both receipts must resolve to one Part Flag, including when its label changes. A different source may reuse the same text Code.

<a id="obj-tag"></a>

### 5.7 Part Tag

One tag is identified by Source System + exact Value. Inheritance parent: None.

**Observed object** `ProdIntegration_PartTagObject` (ID `b4ee3dde-44c2-4f7d-921e-34bd6959f595`). **Population.** [PMAPI-PART](#pmapi-part) maintains the source value and the native M:N links.

| Field | Type / relationship | Req | Default / calculation | Editability and visibility | Automation / lifecycle |
|---|---|---:|---|---|---|
| Source System | Text, max 100 | Y | Receiving part's Source System | [Importer](#pmapi-part) supplied. Immutable.<br>Observed `SourceSystem` | Unique with Value |
| Value | Text, max 100 | Y | None | [Importer](#pmapi-part) from `tags[*]`. Immutable.<br>Observed `Value` | Preserve exact text. Deduplicate identical values. Reject null/blank elements |

**Payload example.** The Part body supplies `942C`. Changing the text identifies a different tag. Removing a link preserves the shared tag record. Source identity derives from namespace and Value, with no source ID or status supplied. [Part example](part-api-payload.example.json)

<a id="inv-tag"></a>

**Inventory and detail view.** The Part Tag menu item opens the inventory of shared source tag values. The observed default detail view was `ProdIntegration_PartTagObjectDetailView`.

#### Business Rules

<a id="ufs-tag"></a>

##### Unique Field Sets

- **Rule name** — Unique Field Set (Source System, Value)
- **Selected fields** — Source System (`SourceSystem`) + Value (`Value`)
- **Duplicate message (en-US)** — “This tag value already exists in this Source System.”
- **Build check** — Two occurrences of `942C` in one source must resolve to one Tag. Another source may use `942C`. In the same source, test `942C` against `942c` and against `942C` followed by a space. The comparison must preserve the exact source text.

<a id="obj-part-supplier"></a>

### 5.8 Part Supplier Relationship

One membership is identified by Part + Supplier. The Role is an attribute of this membership. Inheritance parent: None.

**Observed object** `ProdIntegration_SupRelationshipObject` (ID `a693a3a6-60f4-4e53-8e58-91c526b47186`). **Population.** [PMAPI-PART](#pmapi-part) owns membership. Both administration groups may assign a local Role.

| Field | Type / relationship | Req | Default / calculation | Editability and visibility | Automation / lifecycle |
|---|---|---:|---|---|---|
| Part | M:1 to BOMECS Part API Recod, exactly 1; inverse Supplier Relationships | Y | Receiving BOMECS Part API Recod | [Importer](#pmapi-part) assigned. Immutable.<br><a id="field-membership-part"></a>Observed `Part` | Association scoped to one source part |
| Supplier | M:1 to Supplier Reference, exactly 1; inverse disabled | Y | None | [Importer](#pmapi-part) resolves `suppliers[*].id`. Immutable. Source System must match Part.<br>Observed `Supplier` | Validate source scope. No association by name |
| Role | M:1 to Supplier Relationship Role, 0..1; inverse disabled | N | NULL | Both administration groups may assign a Role. Filter new selections to `Active?=TRUE`. Display an existing inactive Role read only.<br><a id="field-membership-role"></a>Observed `Role` | The supplier array supplies no Role. Preserve an existing assignment on replay. An explicit selection updates the association after the Part + Supplier uniqueness check. No Manufacturing default applies. |

**Replay and removal.** Locate Part + Supplier before considering Role. A replay preserves an existing Role on a retained membership and cannot create another unassigned row. A validated removal deletes the local association, keeps Supplier Reference and records the change through native audit. This component supports one optional Role per membership. Any chosen Role applies locally.

<a id="inv-part-supplier"></a>

**Inventory and detail view.** The Part Supplier Relationship menu item opens the membership inventory. On the receiving screen, keep Part and Supplier read only and allow the two administration groups to edit Role. The [Part form](#inv-part) exposes the same memberships through its read-only grid. The observed default detail view was `ProdIntegration_SupRelationshipObjectDetailView`.

#### Business Rules

<a id="ufs-part-supplier"></a>

##### Unique Field Sets

- **Rule name** — Unique Field Set (Part, Supplier)
- **Selected fields** — Part (`Part`) + Supplier (`Supplier`)
- **Duplicate message (en-US)** — “This supplier is already linked to this Part.”
- **Build check** — Select both stored references. After assigning a Role, replay the supplier membership. The existing row and Role must survive. A second row with the same Part and Supplier must fail even if its Role differs or is empty. The same Part may link to another Supplier.

<a id="obj-role"></a>

### 5.9 Supplier Relationship Role

The catalogue uses unique Code. Its three proposed initial values belong to Product Integration. Inheritance parent: None.

**Observed object** `ProdIntegration_RelationshiRoleObject` (ID `26cecc1a-79a5-482e-a034-da8ffef217ad`). **Population.** Both administration groups maintain this catalogue. The Part Supplier Relationship [Role selector](#field-membership-role) consumes it.

| Field | Type / relationship | Req | Default / calculation | Editability and visibility | Automation / lifecycle |
|---|---|---:|---|---|---|
| Code | Text, max 100, stable and non-localizable | Y | None | Both administration groups may set the code. Immutable after first use.<br>Observed `Code` | Unique. Automation compares Code |
| Name | Text, max 255; localizable | Y | None | Both administration groups may edit.<br>Observed `Name` | Localized display label. [KB0024330 — Create a Field](https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-community/app-builder/fields--fa3b4706db19.md#create-a-field) |
| Active? | Yes/No | Y | TRUE | Both administration groups may edit.<br>Observed `Active` | False prevents new assignments. Existing references remain valid |
| Sort | Float | N | NULL | Both administration groups may edit.<br>Observed `Sort` | Presentation ordering only |

Initial values:

| Code | Name | Active? | Sort |
|---|---|---|---:|
| `MANUFACTURING` | Manufacturing | TRUE | 10 |
| `ASSEMBLY` | Assembly | TRUE | 20 |
| `SEQUENCING` | Sequencing | TRUE | 30 |

These proposed local seed records preserve the existing role vocabulary. The payload supplies no Role. Each sample supplier membership starts with a null Role. Mapping a membership requires an explicit local selection.

<a id="inv-role"></a>

**Inventory and detail view.** The Supplier Relationship Role menu item opens this local catalogue. Its maintenance controls follow the editability rules in this object’s field table. Name supports approved translations. The observed default detail view was `ProdIntegration_RelationshiRoleObjectDetailView`.

#### Business Rules

<a id="ufs-role"></a>

##### Unique Field Sets

- **Rule name** — Unique Field Set (Code)
- **Selected fields** — Code (`Code`)
- **Duplicate message (en-US)** — “A Supplier Relationship Role with this Code already exists.”
- **Build check** — After creating `MANUFACTURING`, try creating a second role with that Code and a different Name. It must fail, including when the original role is inactive. `ASSEMBLY` is a distinct Code. Check the rule before loading the three initial values.

<a id="obj-ecn"></a>

### 5.10 Engineering Change Number

One source change number is identified by Source System + External ID. Activity describes the source number. Inheritance parent: None.

**Observed object** `ProdIntegration_EngChangeNumberObject` (ID `546890c4-66f1-4c44-8818-30a59643e5e1`). **Population.** [PMAPI-ECN](#pmapi-ecn) populates the number and its contexts.

| Field | Type / relationship | Req | Default / calculation | Editability and visibility | Automation / lifecycle |
|---|---|---:|---|---|---|
| Source System | Text, max 100 | Y | Connector source namespace | [Importer](#pmapi-ecn) supplied. Immutable.<br>Observed `SourceSystem` | Unique with External ID. Namespace must be verified before shared-reference reuse |
| External ID | Text, max 100 | Y | None | [Importer](#pmapi-ecn) from `data[*].engineeringChangeNumber.id`. Immutable.<br>Observed `ExternalID` | Source-scoped number identity. Does not identify the complete context row |
| Name | Text, max 255 | Y | None | [Importer](#pmapi-ecn) from `data[*].engineeringChangeNumber.name`. Read only on the receiving form.<br>Observed `Name` | Nonblank label. Retain punctuation. Do not parse segments into revision, drawing, program, or chronological order |
| Active? | Yes/No | Y | None | [Importer](#pmapi-ecn) from `data[*].engineeringChangeNumber.status`. Read only on the receiving form.<br>Observed `Active` | False prevents new manual operational selection. Retains scopes/history. No release, approval, or workflow effect |
| Scopes | Inverse 1:M grid from Engineering Change Scope.Engineering Change Number | N | None | Read-only navigation for both administration groups.<br><a id="field-ecn-scopes"></a>Observed `Scopes` | Displays context rows maintained by [PMAPI-ECN](#pmapi-ecn) through [Engineering Change Scope.Engineering Change Number](#field-scope-number). |

**Payload example.** The response supplies External ID `e98e2611-c94a-4b45-8b4f-b4d40083e905`, Name `CH2-S1397-1.0-26118SL01B`, and Active? true. Several contexts can reference this same number. The label and source activity establish neither an ECS release nor a workflow status. [Engineering Change Numbers example](engineering-change-numbers-api-payload.example.json)

<a id="inv-ecn"></a>

**Inventory and detail view.** The Engineering Change Number menu item opens the number inventory. The detail form shows identity, Name, activity and the read-only [Scopes grid](#field-ecn-scopes). The observed default detail view was `ProdIntegration_EngChangeNumberObjectDetailView`.

#### Business Rules

<a id="ufs-ecn"></a>

##### Unique Field Sets

- **Rule name** — Unique Field Set (Source System, External ID)
- **Selected fields** — Source System (`SourceSystem`) + External ID (`ExternalID`)
- **Duplicate message (en-US)** — “An Engineering Change Number with this External ID already exists in this Source System.”
- **Build check** — Receive two rows for the same source and change-number ID with different valid contexts. They must reference a single Engineering Change Number and retain two [scope records](#ufs-scope). A different source may reuse the number ID.

<a id="obj-scope"></a>

### 5.11 Engineering Change Scope

One context row carries its own Description, Comment and source evidence. Its proposed key is the six-reference tuple below. Inheritance parent: None.

**Observed object** `ProdIntegration_EngiChangeScopeObject` (ID `fe34e943-377f-4f81-85dd-9d9c3acd804d`). **Population.** [PMAPI-ECN](#pmapi-ecn) validates and writes each complete context with its descriptors.

| Field | Type / relationship | Req | Default / calculation | Editability and visibility | Automation / lifecycle |
|---|---|---:|---|---|---|
| Engineering Change Number | M:1 to Engineering Change Number, exactly 1; inverse Scopes | Y | None | [Importer](#pmapi-ecn) resolves source + `engineeringChangeNumber.id`. Read only on the receiving form. Inactive source numbers importable.<br><a id="field-scope-number"></a>Observed `EngChangeNumber` | Required scope anchor and source namespace. Key component. Changing the key needs source correction mapping |
| Supplier | M:1 to Supplier Reference, 0..1 per scope; inverse disabled | N | NULL | [Importer](#pmapi-ecn) from row `supplier`. Read only on the receiving form. Inactive source references importable.<br>Observed `Supplier` | Require same source. No Part Supplier Relationship or role is generated. Key component |
| Part | M:1 to BOMECS Part API Recod, 0..1 per scope; inverse disabled | Conditional | NULL | [Importer](#pmapi-ecn) from row `partNumber` after confirmation of its non-null wire mapping. Visible read only.<br>Observed `Part` | Required when Revision is populated. When Revision becomes null, preserve Part unless the source explicitly clears it. Accept null Part with null Revision. Require the same source. Family membership and Name cannot supply this key component. |
| Revision | M:1 to Part Revision Reference, 0..1 per scope; inverse disabled | N | NULL | [Importer](#pmapi-ecn) from row `partNumberRevLevel` after non-null wire mapping is confirmed. Read only on the receiving form.<br>Observed `Revision` | When populated, require Part and enforce `Revision.Part=Part`. A retained revision with `Included in Latest Part Feed?=FALSE` remains valid. Null selects no revision. This reference participates in the scope key. |
| Product Family | M:1 to Product Family, 0..1 per scope; inverse disabled | N | NULL | [Importer](#pmapi-ecn) resolves row `productFamily.id`. Read only on the receiving form. Inactive source references importable.<br>Observed `ProductFamily` | Require same source. Context only, no family-membership mutation. Key component |
| Program | M:1 to Program Reference, 0..1 per scope; inverse disabled | N | NULL | [Importer](#pmapi-ecn) resolves row `program.Id`. Read only on the receiving form. Inactive source references importable.<br>Observed `Program` | Exact capitalized descriptor keys. Require same source. Does not mutate Part.Programs. Key component |
| Description | Plain Unicode long text, proposed max 65,536 characters | N | NULL | [Importer](#pmapi-ecn) from row `description`. Read only on the receiving form.<br>Observed `Description` | Store exact wording, spacing, and punctuation per scope. Explicit null clears. Omission preserves on an identified update. Escape when displayed |
| Comment | Plain Unicode long text, proposed max 65,536 characters; provisional non-null format | N | NULL | [Importer](#pmapi-ecn) from row `comment`. Read only on the receiving form.<br>Observed `Comment` | Explicit null clears. Omission preserves on an identified update. Retain as scope-level text pending ownership confirmation. Escape when displayed |
| Raw Payload | [Raw Payload storage](#raw-storage) | Y | Complete validated `data[*]` row | [Importer](#pmapi-ecn) supplied. Read only for both administration groups.<br>Observed `RawPayload` | Keep the latest accepted row with its original property casing and nulls. Retain the complete envelope separately through native integration evidence. |

**Scope identity.** Compare the tuple `(Engineering Change Number, Supplier, Part, Revision, Product Family, Program)` with nulls equal. Require all six context properties in a received row, including explicit nulls where permitted. Defer a row missing a context property until the producer defines how to identify a delta. Verify native null-aware uniqueness before use. A text correction updates the same scope. A changed key identifies a different scope pending authoritative correction or removal rules. A stable producer row ID should replace the provisional tuple if supplied.

**Payload example.** The row supplies supplier External ID `2b6b2310-add4-45d1-a457-b01300de4259`, family External ID `a85f9226-0dec-4069-9ddb-b4360083d852`, and program External ID `622556c7-f15a-4297-b8c1-af250144e37e`. Part, Revision and Comment are null. Description retains the supplied harness wire-size change text. The importer creates no part or revision placeholder. [Engineering Change Numbers example](engineering-change-numbers-api-payload.example.json)

**Unresolved source contract.** Only null values for `partNumber` and `partNumberRevLevel` are confirmed. Retain a row with an unconfirmed non-null shape in native response evidence and defer its normalized projection. Confirm the producer's number-to-scope cardinality and ownership of Description and Comment before treating the proposed scope association as final.

<a id="inv-scope"></a>

**Inventory and detail view.** The Engineering Change Scope menu item opens the context inventory. Its detail form shows the internal context references, Description and Comment. All reference targets are local to Product Integration. The observed default detail view was `ProdIntegration_EngiChangeScopeObjectDetailView`.

#### Business Rules

<a id="ufs-scope"></a>

##### Unique Field Sets

- **Rule name** — Unique Field Set (Engineering Change Number, Supplier, Part, Revision, Product Family, Program)
- **Selected fields** — Engineering Change Number (`EngChangeNumber`) + Supplier (`Supplier`) + Part (`Part`) + Revision (`Revision`) + Product Family (`ProductFamily`) + Program (`Program`)
- **Duplicate message (en-US)** — “A scope with this combination of change number, supplier, part, revision, product family and program already exists.”
- **Applicability** — Proposed until the producer confirms this combination identifies one scope. Select the six stored references together. Engineering Change Number is required. For the other five references, two nulls in the same position must compare equal. [PMAPI-ECN](#pmapi-ecn) defers rows with a missing context property and validates that a populated Revision belongs to the selected Part.
- **Build check** — Use the sample context with null Part and Revision. A second direct create with the same six values must fail. Replaying the same source row must reuse the scope. A later correction to Description or Comment updates the identified scope. Conflicting rows with the same key in one receive unit must fail reconciliation. Changing only Program permits a second scope. If the editor cannot include all six fields or accepts duplicate null-bearing combinations, keep the rule pending and verify atomic null-aware enforcement before production writes.

<a id="receive-service"></a>

## 6 Receive operations and synchronization

The separately authenticated integration service runs **PMAPI-PART** and **PMAPI-FAMILY** when the connector submits the respective body, and **PMAPI-ECN** when it processes a retrieved response. These labels identify operations in this document. Endpoint bindings and any polling cadence remain unspecified.

**Service permissions.** Limit create/update to the component objects and fields used by these operations. Source identities are protected after assignment. The service may unlink the specified native M:N associations and delete a Part Supplier Relationship only for validated source-membership removal. Retained revisions and reference masters are protected from service deletion. The two human administration groups have the [object Rights and field behavior specified separately](#security).

Intelex documents API data exchange. The following rules specify what the Subaru receiver must do. Confirm the actual write interface, retained execution evidence, locking, and transaction or staging mechanism before enabling production writes. [KB0023250 — Data Import and Export (Includes Reports)](https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-community/intelex-setup/data-import-and-export-includes-reports--f2b7fa7ddb91.md)

### 6.1 Common receive rules

1. **Authenticate the caller and establish the source.** Enforce the component object and field allowlist. Derive Source System from trusted connector configuration. The body cannot choose its own namespace. The three feeds may share a local reference only when their configured source namespaces agree. Confirm delivery order and field authority before enabling competing producers. The payloads provide neither a source version nor a modification timestamp for detecting stale writes or determining engineering chronology.
2. **Parse and retain the source values.** Require strict JSON and reject duplicate keys or invalid syntax. The saved Part example corrects only the original final trailing comma. Preserve the case of keys, exact strings, nulls, Boolean types and unknown properties in the retained document.
3. **Validate the incoming unit.** Check sizes, required persisted values, source identities, descriptor consistency, relationships and conditional rules before mutation. On update, an omitted scalar preserves its value. Explicit null clears a nullable field and is invalid for a required field. On Part creation only, the **Name** display field can fall back to **Part Number**. [Part field contract](#obj-part)
4. **Resolve local identities.** Match by the compound keys in the [object inventory](#app-inventory). A UUID-shaped source ID still needs local resolution. Neither a display name nor a similar existing master identifies the record. When using the Object Data API, bind the resolved native record through the declaring relationship field's system name. [Intelex API Reference — Create a record](https://developers.intelex.com/#create-a-record)
5. **Serialize and recheck.** Use the object’s [Unique Field Set](#unique-set-setup) when its key applies. For a standalone Family create, resolve the retry by the retained request key. For an update, resolve the Family by the trusted native record ID or a populated source key. A null External ID cannot identify a Family. Protect the affected source identity, membership sets and shared reference records. Recheck uniqueness under the same locking mechanism used for persistence. Compare null components of the proposed ECN scope key as equal.
6. **Commit the validated unit.** Save one Part or one Family operation as a whole. For an ECN response, save one validated context row together with its descriptor updates and retain a result per row. Use a verified transactional batch where available. If the deployed mechanism cannot guarantee a complete write, hold the unit in supported native integration staging until it can. A failed write must remain retryable without exposing partial results, duplicating a record or opening a custom error workflow.

   With the Intelex Object Batch API, writes are atomic within **one change set**. Its published 1 MB limit applies to the whole multipart batch request. The proposed 1 MiB [Raw Payload limit](#raw-storage) applies to a retained document. Test the complete encoded request, including overhead, and verify rollback. A valid receive unit that exceeds the transport limit still needs the same all-or-nothing outcome. [Intelex API Reference — Change Sets](https://developers.intelex.com/#change-sets) · [Batch Limits](https://developers.intelex.com/#batch-limits)

7. **Retain the outcome.** Native audit and execution evidence must identify the actor, changed values, relationship changes and receive outcome. Each Raw Payload field contains the latest accepted message or row within its defined scope. Native retention must preserve earlier accepted evidence where source history is required.

Import labels literally and escape imported text for display. Catalogue Name fields support localization and stable codes are non-localizable. Keep the Part Flag resource key exactly as supplied until an approved translation is available.

<a id="pmapi-part"></a>

### 6.2 PMAPI-PART

The [Part mappings](part-api-data-dictionary.md#11-part-payload) feed the [Part record](#obj-part), its descriptors and memberships. Apply the common validation and persistence rules to the complete Part operation.

On creation require nonblank source `id`, nonblank `partNumber`, Boolean `status`, and Boolean `includeAllFacilities`. Populate Name from the supplied `name`, or use Part Number only on creation when Name is absent/null. Incoming populated descriptors require string ID/Name and Boolean activity with the paths in the dictionary.

Process programs, suppliers, identified revisions, tags, Flag, and Product Family inside the validated operation. A present array replaces that Part's membership in the corresponding association. An empty array (`[]`) clears membership. A null array is invalid. An omitted array preserves existing membership on update and starts empty on create. Do not delete reusable Program, Supplier, Tag, Flag, or Family records because a link is removed.

For `partNumberRevLevels`, upsert each identified revision by Part + External ID, import its Name/Active?, and set Included in Latest Part Feed?=TRUE. Set the flag FALSE on previously retained revisions absent from the present array. An empty array sets all that part's retained revision membership flags FALSE. Do not delete revision records or clear Engineering Change Scope.Revision. If the identified array is omitted, leave revision membership unchanged. A reappearing ID reuses its existing record and becomes included again.

When `revLevels` is also present, its distinct strings must equal the distinct incoming revision Names with exact comparison. Reject duplicate identified IDs, ambiguous duplicate names, or conflicting sets before applying changes. For a strings-only `revLevels` message, retain the labels in Raw Payload. The labels alone cannot supply revision IDs, replace membership, or designate a current revision.

Upsert one Part Supplier Relationship per Part + Supplier. Incoming supplier membership does not supply Role. Preserve the Role on a retained association. On retry, reuse that association, including its Role. Removing membership removes only this component-local association, with native audit. It never deletes Supplier Reference. An explicit Role assignment is a separate edit by Administrators or Part Integration - Admin Security Group, using the [Role selector](#field-membership-role) and [object audit settings](#audit-policy).

Preserve `partClassification`, singular `program`, `customers`, `measures`, and `facilities` in Raw Payload until their non-null/non-empty contracts are supplied. LS/LE definitions, notes format, monetary precision/currency/unit basis, and future name semantics remain provisional. `includeAllFacilities` records source applicability. Its Boolean value has no effect on location access or Facility relationships. Drawing Number remains text.

<a id="pmapi-family"></a>

### 6.3 PMAPI-FAMILY

The [standalone Family mappings](part-api-data-dictionary.md#12-standalone-product-family-payload) affect [Product Family](#obj-family) and the stored family link on each affected [Part](#obj-part).

The standalone Name/Notes/selected-ID body is provisionally treated as a create/update command shape. On create, persistence allocates the native identity and connector configuration supplies Source System. External ID may remain null until verified request or response context supplies it. Name is required. Active? defaults TRUE only for this creation path. On update, identify the existing local family by native record ID or Source System + populated External ID in trusted request context. Name is unsuitable for matching. Omitted Name/Notes/activity preserves existing values, and explicit null Notes clears it.

Family-create retry safety requires a stable request idempotency key and a native retained request-to-created-record mapping. Replaying the same key and body resolves to the original family. Reusing the key with a different body is a conflict. The body alone cannot establish retry identity. A later nested descriptor may attach to a standalone family only through a verified mapping of its external ID. Name equality alone is insufficient.

Provisionally interpret populated `selectedPartNumbersIds` as string External IDs of local BOMECS Part API Recod records in the same Source System. Resolve the complete set first. Reject unknown and cross-source IDs. Reject a part already assigned to another family unless there is an explicit reassignment mapping. Do not create parts from the ID list. An identified Family update with a present array replaces only that family's membership by updating each Part.Product Family. Empty array clears links, omission preserves, and null is invalid. The Part Numbers grid reads those stored references.

The current design permits many parts per family and at most one family per part. A valid Part receive operation may change its own family reference, after which the inverse grid reflects that change. Store the standalone body in Product Family.Raw Payload. Part/ECN family descriptors update the identified Name/Active? only and do not overwrite family Notes, standalone Raw Payload, or membership of other parts.

<a id="pmapi-ecn"></a>

### 6.4 PMAPI-ECN

The [ECN mappings](part-api-data-dictionary.md#13-engineering-change-numbers-response) distinguish the response envelope, [number identity](#obj-ecn) and [individual context rows](#obj-scope). Preserve the envelope before processing its rows.

Require response `data` as an array and proposed nonnegative 32-bit integers `recordsTotal` and `totalPages`. Keep the envelope in native integration retention. Page request parameters, count meaning, and source snapshot consistency remain producer-contract decisions. Counts are not business-object fields, and page omission is never a deletion instruction.

For each row, resolve Engineering Change Number by Source System + `engineeringChangeNumber.id` and import its lowercase `name` and `status`. Resolve Supplier and Product Family using lowercase descriptor keys. Resolve Program using capitalized `Id/Name/Status`. Do not enable global case-insensitive property matching. Conflicting descriptors for the same source/entity ID within a receive unit fail validation rather than depend on iteration order.

Use the proposed scope tuple `(Engineering Change Number, Supplier, Part, Revision, Product Family, Program)`, comparing null components equally. Require all six context properties in the source row, allowing explicit null for nullable context. If context is omitted, defer projection until delta identity is known. Identical repeated rows can converge on the same scope. Conflicting rows with the same tuple fail reconciliation. Description and Comment are stored per scope and are not key components.

The supplied Part/Revision wire values are null. Until the producer confirms a non-null shape, retain affected rows in native response evidence and defer their normalized mutation. Once mapping is agreed, Revision requires Part and must belong to it. Resolve against retained local revisions, including those no longer in the latest Part feed. Neither Active? nor the membership flag identifies a current engineering revision.

A scope's Supplier, Family, and Program do not modify Part supplier links, Role, Part.Product Family, or Part.Programs. Retain the supplied change-number label intact. Its segments do not establish a drawing revision, change level, program identity, or chronological sequence. Activity does not establish release, approval, ECS equivalence, PPAP need, or inspection work.

Rows absent from a page and empty `data` leave existing scopes unchanged. A changed scope-key tuple creates another scope until authoritative source correction/removal rules identify the old one. If separate occurrences can share the same tuple, confirm a stable row ID before using it to distinguish them. Preserve distinct occurrences. No business record is deleted because `recordsTotal` decreases or a poll returns no rows.

<a id="security"></a>

## 7 Forms, views, security, and audit

The [application menu](#app-inventory) targets eleven object inventories. The [Part](#obj-part), [Product Family](#obj-family), [Engineering Change Number](#obj-ecn) and [Engineering Change Scope](#obj-scope) sections define the detail forms, controls and related grids. The access model below applies to all eleven inventories, forms, local selectors, retained records, Raw Payload, source documents and native receive evidence.

### 7.1 Groups and Rights

| Principal | Application responsibility | Access mechanism and source |
|---|---|---|
| **Administrators** | Existing administrators have full control over all eleven objects and can inspect source and execution evidence. | **Supplied (unverified).** The project reports that Intelex permission checks are disabled for this group. Reuse that behavior. Group creation, new Rights and changes to bypass settings are outside this build. |
| **Part Integration - Admin Security Group** | Members administer Product Integration. They inspect incoming Parts, Families and Engineering Changes, review retained evidence, maintain the editable local catalogue fields, and assign supplier roles. | **Target.** Reuse the exact group if present, otherwise set it up under this exact caption. Assign the navigation and object Rights below. Membership administration is external. Permission checks remain active for this group. |
| **Everyone** | Identifies whose Create, Edit and Delete operations are audited. | Use the existing group in each object's Audit Trail Settings. This assigns no navigation or record access. [Audit settings](#audit-policy) |
| **Integration service** | Receives trusted source data and maintains local relationships. | Separate service authentication and a field/operation allowlist. [Receive-service permissions](#receive-service) |

The [Intelex Chief Architect’s Decision Framework](https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-chief-architect/intelex-platform-security-bible.md#decision-framework-how-to-approach-a-security-configuration) places group membership and Rights at the center of an all-records design. The project specifies the group caption and individual grants. The Right name and packaging are unspecified. Verify the exact group is an Employee Group eligible for Rights assignment in the target tenant. Community's Employee Group assignment procedure applies. Its instruction to create a rights set per object is superseded by the Chief Architect's guidance allowing one Right to include permissions from multiple objects. The grant counts below count permissions on targets, independent of how they are bundled. [Chief Architect — 5.2 Rights](https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-chief-architect/intelex-platform-security-bible.md#52-rights) · [KB0024363 — Using Rights](https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-community/app-builder/using-rights--d95bc706db19.md)

<a id="navigation-rights"></a>

### 7.2 Application, tab and menu access

| Target for Part Integration - Admin Security Group | Required grant via Rights | Count |
|---|---|---:|
| Product Integration application | Use | 1 |
| Product Integration tab | Use | 1 |
| Each direct inventory menu item listed individually in the [application inventory](#app-inventory) | Use on the menu item itself | 11 |

**Project requirement.** Keep all 13 Use grants as separate targets for [A18](#pmapi-a18). The Chief Architect identifies **Use Application Tab** on at least one tab as the mechanism that makes the application visible. Application-level permissions can cascade to its objects. This corrects the Community application-first visibility advice. Verify whether the tenant Rights editor exposes distinct application and menu Use targets and inspect their effective scope. A visible tab alone does not verify the other twelve grants. If the tenant cannot represent a required application or menu Use grant separately, record the affected target against A18 for project resolution. [Chief Architect — 5.9 Application-Level Permission Inheritance](https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-chief-architect/intelex-platform-security-bible.md#59-application-level-permission-inheritance) · [KB0024354 — Security Configuration Best Practices](https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-community/app-builder/security-configuration-best-practices--9f4b0706db59.md) · [KB0024347 — Permission Chains](https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-community/app-builder/permission-chains--8a4bc306db59.md) · [KB0024319 — Create Left-page Menus for an Application Tab](https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-community/app-builder/applications-tabs--703b8706db19.md#create-left-page-menus-for-an-application-tab)

<a id="object-rights"></a>

### 7.3 Object Rights

| Object | Part Integration - Admin Security Group |
|---|---|
| **Assignment** | **Via Rights · native Right caption to verify** |
| [BOMECS Part API Recod](#obj-part) | Create, View, Edit, Delete |
| [Program Reference](#obj-program) | Create, View, Edit, Delete |
| [Supplier Reference](#obj-supplier) | Create, View, Edit, Delete |
| [Part Revision Reference](#obj-revision) | Create, View, Edit, Delete |
| [Product Family](#obj-family) | Create, View, Edit, Delete |
| [Part Flag](#obj-flag) | Create, View, Edit, Delete |
| [Part Tag](#obj-tag) | Create, View, Edit, Delete |
| [Part Supplier Relationship](#obj-part-supplier) | Create, View, Edit, Delete |
| [Supplier Relationship Role](#obj-role) | Create, View, Edit, Delete |
| [Engineering Change Number](#obj-ecn) | Create, View, Edit, Delete |
| [Engineering Change Scope](#obj-scope) | Create, View, Edit, Delete |

The group requires these four business operations on every object's records, for **44 object grants** and **57 grants** including navigation. Archive and Restore have no direct grant in this design. Verify the native permission entries for Create, viewing inventories and details, Edit, and Delete in the Rights editor. Inspect the native Delete binding and reference integrity before administrative removal. Administrative removal follows native reference integrity and retention. No user-facing deletion workflow is specified. The human Delete grant and the service allowlist are independent. [Chief Architect — Permission Masks](https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-chief-architect/intelex-platform-security-bible.md#permission-masks)

Both administration groups may inspect all application data and evidence, including retained revisions. Source controls, immutable keys, inverse grids and active-value filters govern data entry. Keep the expressly editable local catalogue fields and supplier Role editable. Check both groups through inventory, form, direct URL, search, export, source documents, evidence and related-record navigation. With an account outside both groups, check that Everyone audit tracking alone confers no access. Check other group memberships and rights when interpreting either result. A separate reader, mapper or catalogue-administrator membership is outside the access model. [A15](#pmapi-a15)

<a id="audit-policy"></a>

### 7.4 Object audit and evidence

On **each of the eleven objects in the matrix**, enable **Audit Trail** and select **Everyone** in Operations for **Create, Edit and Delete**. That gives **33 enabled object-operation settings**. The project assigns no change to View auditing. The November 19 object snapshot reported `IsAuditEnabled=false` on every business object. Verify the object security and audit prerequisites in the target tenant. Community also identifies a location-security prerequisite and an unrestricted **All** setting. Check the tenant control while preserving the design's unrestricted record scope and absence of a business Location relationship. [November 19 audit, F06](../../../../../outputs/01a1f54f-prodintegration-audit/ProdIntegration-Field-Audit-2026-11-19.json) · [KB0024320 — Configuring Audit Trail for Objects](https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-community/app-builder/enable-audit-trail-for-an-object--783bcfc2db59.md#configuring-audit-trail-for-objects) · [KB0023279 — Configuring Audit Trail for Objects](https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-community/intelex-setup/audit-trail--d4d776b9db91.md#configuring-audit-trail-for-objects)

Verify that native audit identifies the actor, changed values, association changes and event time. Native server instants must display through supported user time zones. Confirm retention of prior accepted messages, full ECN response envelopes and failed receive attempts through the service's native execution evidence. Each Raw Payload field stores its latest accepted document or row. The object operation log alone does not establish retention of complete source evidence or pre-write failures. Exercise access to native evidence with both administration groups: the platform lists **View Audit Trail** separately. If either group cannot reach required evidence under the specified access, record the failed binding against A15. [KB0023279 — Viewing Audit Trail Information](https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-community/intelex-setup/audit-trail--d4d776b9db91.md#viewing-audit-trail-information) · [KB0024360 — Permissions and permission masks](https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/intelex-community/app-builder/system-security--e05bc706db19.md#permissions-and-permission-masks) · [A15](#pmapi-a15) · [A19](#pmapi-a19)

## Build sequence

Use the [implementation plan](implementation-plan.md) for task assignments. This sequence identifies the configuration that must exist before each binding can be made.

1. **Identify the application and its eleven objects (IMP-01).** Reconcile the [target inventory](#app-inventory) with the destination environment. In SIA-SummitDEV, start with the identified module and objects in the [dated audit](#observed-baseline). Verify each object's application ownership, native identity, target caption and absence of business inheritance. Establish the sole tab before adding its entries.
2. **Define the fields and local values (IMP-02–06).** With object identities available, use the [field contracts](#fields). Resolve the facility applicability discrepancy before binding its payload property. Verify supported limits for text, Unit Cost and Raw Payload. Define the [role catalogue](#obj-role) and its Code field before configuring its uniqueness rule.
3. **Bind relationships, uniqueness rules, forms and navigation (IMP-01–06, IMP-09).** Configure the fourteen declaring associations after their target objects exist. Once the scalar and relationship fields exist, configure each object’s [Unique Field Set](#unique-set-setup). Check the [role Code rule](#ufs-role) before loading the three catalogue values. Verify the [Family](#ufs-family) and [Scope](#ufs-scope) null cases before enabling their rules for production. Bind the four inverse grids to their declaring fields, apply the latest-feed filter, and point each direct menu item at its object's inventory. Inspect [A14](#pmapi-a14) and [A17](#pmapi-a17) against the model.
4. **Apply access and auditing (IMP-07).** Once the application, tab, menu items and objects exist, resolve the [Rights bindings](#navigation-rights) and the [audit prerequisites](#audit-policy). Check both administration groups, the receive identity and Everyone operation auditing before using source data for acceptance. Use [A15](#pmapi-a15), [A18](#pmapi-a18) and [A19](#pmapi-a19).
5. **Establish how a receive unit is saved (IMP-08–09).** Bind the trusted source namespace, authentication and evidence retention. Verify compound uniqueness, null-equal scope keys, concurrency, rollback or supported staging, and the Family create-request mapping. A forced failure followed by retry must meet [A16](#pmapi-a16) before production writes are enabled.
6. **Bind each feed and exercise its cases (IMP-10–12).** [Part](#pmapi-part) establishes the local Part, memberships and identified revisions. A [Family](#pmapi-family) member list must resolve any selected parts. [ECN](#pmapi-ecn) can receive the supplied null Part/Revision context independently. Use the three source examples and the [acceptance cases](#acceptance). Defer only the mappings or operations affected by the matching [producer or tenant decision](#open-decisions).

## 8 Change summary and impact

| Change ID | Action | Element | Previous target assumption | Proposed target | Requirement | Rationale | Confidence |
|---|---|---|---|---|---|---|---|
| PMAPI-C01 | Modify target design | Application ownership and inventory navigation | Product Management / API Data with primary inventories and Reference Data | New Product Integration application owns all eleven objects; exactly one Product Integration tab has eleven direct inventory menu items | PMAPI-15 | User application and single-tab direction, 2026-11-17 | High |
| PMAPI-C02 | Remove from scope | Existing-object mappings and promotion | Possible master reuse and later canonical promotion dependencies | Zero configured business relationships or inheritance to existing objects | API-06, PMAPI-16 | Explicit isolation direction | High |
| PMAPI-C03 | No structural change | BOMECS Part API Recod name | Exact user-requested name already applied | Preserve exact spelling in every artifact | PMAPI-14 | Stable terminology | High |
| PMAPI-C04 | Modify | Supplier Relationship Role | Potential reuse of an existing governed catalogue | New local catalogue with its own seed values | PMAPI-15, PMAPI-16 | Avoid an existing-object dependency | High |
| PMAPI-C05 | Add | Part Revision Reference.Included in Latest Part Feed? | A revision missing from a supplied list could lose its record even if an ECN scope used it | Retain revision identity and vary current membership separately | API-05, PMAPI-18 | Maintain internal referential integrity | High |
| PMAPI-C06 | Modify | Documentation authority | Full field contract housed in the draft dictionary | Section 5 is canonical; dictionary maps API properties and links to it | PMAPI-17 | One implementation authority | High |
| PMAPI-C07 | Documentation revision, 2026-11-30 | Configuration ownership, evidence and verification | November 17 target and acceptance criteria | Links each requirement to its settings and checks, locates forms with their objects, and records the separate November 19 observations | API-01–13, PMAPI-14–18 | Clarifies implementation and evidence. All prior target decisions and open producer questions retain their status. | High |
| PMAPI-C08 | Configuration detail, 2026-11-30 | Object Business Rules | Section 3 defined each object’s identity | Added the field selections, duplicate messages and build checks for the eleven existing keys | API-03 | Makes the duplicate-entry behavior reproducible and identifies the native checks for nullable keys. | High for field selection. Scope identity remains provisional. |

The target configuration impact is confined to Product Integration, its single tab, eleven direct inventory menu items, and native permissions needed to administer it. The November 30 revision changes documentation only. No existing object, base object, field, inverse grid, report, workflow, or physical table is altered. There is no inheritance propagation to existing descendants. Platform-managed M:N maps connect only local objects.

Changing the revision membership behavior preserves existing internal change references while keeping the latest incoming revision list inspectable. If pilot records exist, initialize each Part's marker values from its latest accepted identified revision array. Leave initialization pending if that array is unavailable. Active? and revision names cannot establish membership. The November 19 audit inspected configuration metadata and did not establish whether any such records exist.

## 9 Requirements traceability and acceptance

Each status describes how fully the logical design addresses the requirement. The acceptance column identifies what to check in the configured environment.

<a id="requirement-matrix"></a>

| Requirement and interpretation | Canonical settings | Design response | Status | Acceptance |
|---|---|---|---|---|
| API-01 · Receive all 24 Part properties, retaining unconfirmed structures in Raw Payload | [Part](#obj-part) · [Part receive](#pmapi-part) | Map all supplied properties; preserve unconfirmed structures | Satisfied | [A01](#pmapi-a01), [A03](#pmapi-a03) |
| API-02 · Support multiple programs, suppliers, identified revisions, tags, and family members through internal relationships | [Part associations](#obj-part) · [Supplier membership](#obj-part-supplier) · [Family members](#obj-family) | Use local native M:N associations, attributed membership, and inverse grids | Satisfied | [A01](#pmapi-a01), [A05](#pmapi-a05), [A07](#pmapi-a07), [A14](#pmapi-a14) |
| API-03 · Match source identities and retry deterministically; distinguish number identity from change-scope identity | [Object rule setup](#unique-set-setup) · [Receive keys and concurrency](#receive-service) · [Family rule](#ufs-family) · [Scope rule](#ufs-scope) | Keys defined; source row/idempotency/version evidence still needs confirmation | Partially satisfied | [A02](#pmapi-a02), [A06](#pmapi-a06), [A10](#pmapi-a10), [A11](#pmapi-a11), [A12](#pmapi-a12), [A16](#pmapi-a16) |
| API-04 · Distinguish omitted properties, explicit null, empty arrays, and unconfirmed wire shapes | [Common receive](#receive-service) · [Part receive](#pmapi-part) · [Family receive](#pmapi-family) | Distinguish omitted/null/empty; retain unconfirmed values | Satisfied | [A03](#pmapi-a03), [A07](#pmapi-a07), [A12](#pmapi-a12) |
| API-05 · Reconcile revision labels and identified revision objects without duplicating revisions | [Revision fields](#obj-revision) · [Part receive](#pmapi-part) | One revision per source ID within Part; membership changes retain scope references | Satisfied | [A04](#pmapi-a04), [A05](#pmapi-a05) |
| API-06 (refined) · Preserve the supplied business meaning within the isolated component; canonical promotion and existing-object mapping are outside this scope | [Application boundary](#1-purpose-and-application-boundary) · [Local objects](#app-inventory) | Refined for a self-contained component with no canonical promotion dependency | Satisfied | [A14](#pmapi-a14) |
| API-07 · Receive standalone Product Family Name, Notes, and selected part IDs | [Family fields](#obj-family) · [Family receive](#pmapi-family) | Receive the three-property standalone family body | Satisfied | [A06](#pmapi-a06), [A07](#pmapi-a07) |
| API-08 · Maintain one stored optional family reference per part and one family-side inverse grid | [Part.Product Family](#field-part-family) · [Family.Part Numbers](#field-family-parts) | Single stored optional M:1; proposed one-family cardinality needs producer confirmation | Requires confirmation | [A01](#pmapi-a01), [A07](#pmapi-a07), [A08](#pmapi-a08) |
| API-09 · Support family create/update bodies without inventing an ID or status property | [Family identity and defaults](#obj-family) · [Family receive](#pmapi-family) | No invented body ID/status; request identity and default activity remain proposed | Partially satisfied | [A06](#pmapi-a06), [A07](#pmapi-a07) |
| API-10 · Receive the Engineering Change Numbers envelope, row fields, and case-sensitive descriptors | [ECN receive](#pmapi-ecn) · [Program casing](#obj-program) | Map all envelope/row/descriptor fields with exact program casing | Satisfied | [A09](#pmapi-a09) |
| API-11 · Preserve multiple contexts for one change number without overwriting another scope | [Change number](#obj-ecn) · [Scope](#obj-scope) · [ECN receive](#pmapi-ecn) | Separate number identity and context; source row key/text ownership remain unconfirmed | Partially satisfied | [A10](#pmapi-a10), [A11](#pmapi-a11), [A12](#pmapi-a12) |
| API-12 · Accept null change Part/Revision and avoid inferred parts, supplier roles, or release status | [Scope context](#obj-scope) · [ECN receive](#pmapi-ecn) | Receive null context without inferred part/revision/release; non-null DTOs unresolved | Partially satisfied | [A09](#pmapi-a09), [A12](#pmapi-a12), [A13](#pmapi-a13) |
| API-13 · Process pages with response retention and retry rules; never delete by page omission | [ECN response and per-row receipt](#pmapi-ecn) · [Evidence retention](#audit-policy) | No deletion by page omission; endpoint paging contract still unconfirmed | Partially satisfied | [A09](#pmapi-a09), [A10](#pmapi-a10), [A16](#pmapi-a16) |
| PMAPI-14 · Preserve BOMECS Part API Recod consistently across the complete implementation contract | [Part identity and inventory](#obj-part) | Preserve exact BOMECS Part API Recod spelling | Satisfied | [A01](#pmapi-a01), [A17](#pmapi-a17) |
| PMAPI-15 · House all eleven objects, forms, views, catalogues, and internal associations in Product Integration; expose each object inventory as a separate menu item on its only tab | [Application and tab inventories](#app-inventory) · [Rights and audit](#security) | Own every integration object in Product Integration and provide eleven direct inventory menu items on its only tab | Satisfied | [A15](#pmapi-a15), [A17](#pmapi-a17), [A18](#pmapi-a18), [A19](#pmapi-a19) |
| PMAPI-16 · Configure no connection or inheritance to pre-existing application business objects | [Target model](#4-complete-proposed-logical-model) · [Field owners](#fields) | Zero configured connections to existing business objects | Satisfied | [A13](#pmapi-a13), [A14](#pmapi-a14) |
| PMAPI-17 · Give every directly declared field and inverse grid one canonical implementation row | [Canonical rows](#fields) · [Reconciliation](#101-document-reconciliation) | One canonical row per field/grid, one numbered subsection per object | Satisfied | [A14](#pmapi-a14), [A17](#pmapi-a17) · [field count](#101-document-reconciliation) |
| PMAPI-18 · Preserve revision records referenced by Engineering Change Scope when current Part-feed membership changes | [Retained revisions](#obj-revision) · [Part.Revisions](#field-part-revisions) · [Scope](#obj-scope) | Retain revision records and their ECN references when the revision is absent from a present source list | Satisfied | [A05](#pmapi-a05), [A13](#pmapi-a13) |

<a id="acceptance"></a>

### 9.1 Acceptance checks

Execute these scenarios against the configured environment. An audit finding is a starting observation. The expected result below is the acceptance criterion.

| Acceptance ID | Scenario | Expected result |
|---|---|---|
| PMAPI-A01 | <a id="pmapi-a01"></a>Import the saved Part example into an empty component | One part; one program, supplier, family, flag, tag, supplier association, and identified revision; source spaces, null cost, false facility flag, and string Flag ID preserved |
| PMAPI-A02 | <a id="pmapi-a02"></a>Replay the same Part receive operation | No duplicate source records or membership links |
| PMAPI-A03 | <a id="pmapi-a03"></a>Send omitted, null, and empty properties on an identified update | Preserve omissions, clear permitted nulls, clear present membership arrays; reject null arrays and required-value nulls |
| PMAPI-A04 | <a id="pmapi-a04"></a>Send conflicting revision label/object sets | Reject the complete normalized Part change before mutation |
| PMAPI-A05 | <a id="pmapi-a05"></a>Omit a retained revision from a present identified array, while an ECN scope references it | Included flag becomes FALSE; record and ECN reference remain valid; reappearance reuses the record and sets TRUE |
| PMAPI-A06 | <a id="pmapi-a06"></a>Create the supplied family body with a stable request key | New family named 85132SL550 with null Notes, empty Part Numbers, proposed TRUE activity, and no invented external ID; replay uses the same record |
| PMAPI-A07 | <a id="pmapi-a07"></a>Apply the family body to an identified existing family | Clear Notes and memberships; retain family identity and activity; no part deletion |
| PMAPI-A08 | <a id="pmapi-a08"></a>Send unknown or conflicting selected part IDs | Reject before changing any family membership |
| PMAPI-A09 | <a id="pmapi-a09"></a>Import the saved ECN response | One change number and one scope; supplier/family/program local references; null Part/Revision/Comment; exact program casing and description preserved; counts retained as response metadata |
| PMAPI-A10 | <a id="pmapi-a10"></a>Replay ECN page or receive empty/partial pages | No duplicate scopes; absent scopes remain unchanged |
| PMAPI-A11 | <a id="pmapi-a11"></a>Receive the same change number with two distinct context tuples | One number, two independently preserved scopes |
| PMAPI-A12 | <a id="pmapi-a12"></a>Receive conflicting duplicate scope tuples or an unconfirmed non-null Part/Revision DTO | Reconcile/defer as specified before normalized row mutation; retain source evidence |
| PMAPI-A13 | <a id="pmapi-a13"></a>Attempt cross-source links or a revision from a different Part | Reject invalid association; no partial update |
| PMAPI-A14 | <a id="pmapi-a14"></a>Inspect every relationship target, configured selector, inverse, and inheritance edge | All business targets belong to the eleven local objects; no existing-object lookup or connector writeback |
| PMAPI-A15 | <a id="pmapi-a15"></a>Exercise forms, direct URLs, search, export, Raw Payload, and retained-evidence access with each administrative group | Administrators and Part Integration - Admin Security Group can inspect all application data/evidence; no separate reader group is required, and source-controlled data rules remain distinct from permissions |
| PMAPI-A16 | <a id="pmapi-a16"></a>Fail persistence mid-operation and retry | Verified transaction/staging strategy prevents exposed partial state and duplicate records; native diagnostics retain the failure |
| PMAPI-A17 | <a id="pmapi-a17"></a>Inspect application ownership, the exact Part object and menu caption, and navigation | All eleven objects belong to Product Integration; its only tab is Product Integration and contains eleven direct inventory menu items, one per object, without a Reference Data submenu |
| PMAPI-A18 | <a id="pmapi-a18"></a>Inspect named-group app/tab entry and object Rights | Part Integration - Admin Security Group has Use via Rights on application, sole tab, and all eleven inventory menu items, plus Create, View, Edit, and Delete on all eleven objects: 57 Rights grants; Administrators full control is reused |
| PMAPI-A19 | <a id="pmapi-a19"></a>Inspect Everyone audit settings on every object | Audit Trail is enabled for Everyone on Create, Edit, and Delete on all eleven objects (33 enabled settings), without granting Everyone object access |

## 10 Validation findings and remaining configuration decisions

### 10.1 Document reconciliation

These checks apply to this specification. For observed tenant settings, see the [November 19 baseline](#observed-baseline).

| Check | Result |
|---|---|
| Object inventory to field sections | 11 objects; 11 matching numbered field subsections |
| Application and inventory navigation | Product Integration owns all 11 objects; exactly 1 tab and 11 direct inventory menu items |
| Field and grid contract | 68 individually declared rows, including 4 inverse grids; no combined field rows |
| Object Business Rules | 11 object-owned Unique Field Sets point to 11 existing logical keys. Each set identifies its stored fields and duplicate test. Product Family and Engineering Change Scope require the stated null-case verification. |
| Mermaid associations | 14 declaring associations; all targets resolve to the eleven local objects |
| Existing business-object targets | 0; no explicit business inheritance |
| Source mapping coverage | 24 Part properties; 3 standalone Family properties; 3 ECN envelope and 8 row properties, including 12 nested ECN descriptor fields |
| Catalogue consumers | Part.Flag and Supplier Relationship.Role have inverses disabled; no catalogue-side consumer grids |
| Revision removal integrity | Membership changes use the inclusion flag; retained revisions remain valid scope targets |
| Artifact consistency | The overview, dictionary and standalone diagram match the target. The dictionary and downstream specification links still resolve. |
| Revision coverage | All 18 requirement IDs and design statuses, the six earlier change records and all 19 acceptance cases are carried forward. |
| Security targets | 13 navigation Use grants and 44 object grants for the named group. Separately, 33 Everyone audit settings. These counts describe the project target. |

There are no inheritance cycles, shared-base modifications, duplicate declared fields, executable formulas, custom workflow-state fields, or catalogue-side consumer grids. Both catalogue-targeting M:1 relationships have inverses disabled. The four inverse grids are navigation over the existing declaring fields, rather than duplicate stored relationships. Native M:N storage covers only Programs and Tags.

The required revision Part link and optional ECN Part/Revision constraints accept the supplied null-part ECN sample. Removing current revision membership preserves records referenced by scopes. Product Family's conditional External ID and Raw Payload rules distinguish descriptor reception from standalone creation. The isolated design avoids the required Location, Item Category, and Owner fields of existing application objects by not inheriting or connecting to those objects.

<a id="open-decisions"></a>

### 10.2 Producer and tenant decisions

| Decision | Effect and current handling |
|---|---|
| Source namespaces, field ownership, and ordering | Configure trusted namespaces and authority per feed; source timestamps/versions are absent, so stale-write guarantees remain unverified |
| Family command endpoint, target identity, and idempotency key | Body has no ID; use verified request/response context and native request mapping; name-based update matching is prohibited |
| Family selected-ID format and cardinality | External Part ID strings and one-family-per-part are proposed; confirm a populated array and producer contract |
| Change scope row identity and text ownership | Compound key and scope-level Description/Comment are proposed; confirm repeated-row cardinality, a stable row ID, and correction/deletion semantics |
| Non-null change Part/Revision DTOs | Null sample is supported; defer unconfirmed non-null projection until wire shapes and source keys are supplied |
| Part null-only/empty structures | Preserve unknown fields in Raw Payload; confirm LS/LE meanings, non-null text/cost formats, currency/unit basis, and non-empty collection shapes before business projection |
| ECN pagination | Confirm page parameters, count interpretation, snapshot consistency, and delivery behavior; omission does not delete records |
| Native storage and types | Verify long-text/document capacity, Decimal(19,6), character limits, localization, and source-identifier case comparison; no silent truncation/rounding |
| Native uniqueness and transactions | Verify the [object rule checks](#unique-set-setup) on the native save and receive paths. The [Family rule](#ufs-family) must allow multiple unassigned external IDs in the same source. The [Scope rule](#ufs-scope) must treat matching nulls as equal across all six references. Verify concurrent enforcement, locks, rollback, native staging and the retained Family create-request mapping before enabling production writes. |
| Native audit, retention, and permissions | The [security policy](#security) specifies the group, targets and counts. Confirm distinct application/menu Rights bindings, Employee Group eligibility, the audit controls, effective access to audit and source documents for both administration groups, and retention of prior messages and relationship changes. [F06](#observed-baseline) identifies the dated object-audit gap. |
| Configuration metadata | Reconcile the destination application, tab, menu, objects and fields by identity. The [SIA-SummitDEV audit](#observed-baseline) supplies dated object and field identifiers. Allocate collision-free identifiers where new configuration is needed. |

The three examples define expected logical results. The November 19 inspection established the [metadata observations](#observed-baseline). The receive, persistence and effective-access scenarios remain acceptance checks to execute in the configured environment.
