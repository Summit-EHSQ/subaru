# Supplier Profile technical specification

| Item | Reference |
| --- | --- |
| Design status | Proposed configuration traced to ADR-141 |
| Scope | Supplier Abstract, Supplier Parent Company, Supplier Facility, Supplier Segment, shared geography catalogues, and supplier-profile cutover |
| Decision | [ADR-141](../../adrs/ADR-141-adapt-srm-supplier-profiles-to-the-sia-supplier-master.md) |
| Baseline | [SIA OOTB SRM baseline](../../ootb-srm-baseline-model/README.md), export 1.0.0.0, platform 6.6.25.1 |
| Client reconciliation | [Target-design workbook](../../../../../outputs/supplier-srm-reconciliation-2026-11-30/Supplier%20SRM%20Field%20Reconciliation%20-%20Target%20Design.xlsx), both supplier tabs and Design Decisions. Source is client attachment Suppliers.xlsx, Suppliers worksheet, columns A–T. |

## 1. Design boundary and evidence

Supplier Abstract owns the shared profile. Supplier Parent Company and Supplier Facility inherit it and maintain their own addresses, engineering roles and lifecycle status. The existing facility-to-company relationship remains a separate record association. Operational evaluation and deactivation move from the two OOTB supplier object workflows to the designated process workflows.

The baseline is **Extracted** from the UTF-8 JSON SRM package and [field inventory](../../ootb-srm-baseline-model/field-inventory.csv). Item numbers below refer to indices under `/GraphData/Items` unless a nested path is given. The target is **Proposed** under ADR-141. Client counts are **Inferred** using the explicit links and data in the reconciliation workbook. The catalogue identities, form behavior, formula bindings and archive behavior remain **Unresolved** in the target tenant.

| Requirement | Target behavior |
| --- | --- |
| SP-141-01 | Add searchable Alternative Supplier ID and hide D&B Number. Use the governed Supplier ID for record identity and matching. |
| SP-141-02 | Recaption Supplier Category as Supplier Segment and Notes as Overview. Add Region Text (255) and govern segment dropdown selection with Code, Active and Sort. |
| SP-141-03 | Use independent Address, Warranty Address and Alternate Address panels. Select country and state/province separately, with a country-dependent subdivision selector for each panel. |
| SP-141-04 | Generate internal SQE and SQA Eng. Group Leader roles for the exact supplier from its selected template on first save. |
| SP-141-05 | Hide Person Responsible on both supplier forms and archive both supplier object workflows after the process cutover. |
| SP-141-06 | Map every client field to its target and map Disabled to Inactive in the project’s Supplier Status catalogue. |

## 2. Object inventory

This inventory covers the ADR-141 field changes and directly affected relationships. The baseline field inventory remains the reference for unrelated inherited and declared fields. Other target features remain governed by the [template](supplier-profile-template-logical-model.md), [role](supplier-management-role-logical-model.md), and [status](supplier-status-updates-logical-model.md) specifications.

| Object | Internal name or evidence | Inheritance parent | ADR-141 fields and relationships |
| --- | --- | --- | --- |
| Supplier Abstract | `SupplierMgmt_SupAbstractObject` · item 0 nested item 24 · Extracted | None in export | Shared profile, address fields and M:1 catalogue relationships |
| Supplier Parent Company | `SupplierMgmt_ParentCompnyObject` · item 167 · Extracted | Supplier Abstract | D&B Number concealment and Facilities inverse |
| Supplier Facility | `SupplierMgmt_FacilityObject` · item 0 nested item 3 · Extracted | Supplier Abstract | Supplier Parent Company association |
| Supplier Segment | `SupplierMgmt_SupCategoryObject` · item 55 · Extracted object, proposed captions and fields | None in export | Segment Name, Code, Active, Sort, Parent Segment and Child Segments |
| Geography Catalogue Value | Proposed base if the target tenant lacks suitable shared catalogues | None in proposed design | Non-instantiable common Code, Name, Active? and Sort |
| Country | Existing identity unresolved. Proposed object if absent | Geography Catalogue Value when built locally | Common catalogue fields |
| State/Province | Existing identity unresolved. Proposed object if absent | Geography Catalogue Value when built locally | Common catalogue fields and required Country |

## 3. Target logical model

The geography inheritance below represents the fallback if suitable shared catalogues are unavailable. Apply it only to catalogue objects created for this design. Reused catalogues retain their existing inheritance.

```mermaid
classDiagram
direction LR
class Supplier_Abstract {
  <<abstract>>
  +Text AlternativeSupplierID
  +Text Region
  +Text Overview
  +Text Address
  +Text Street
  +Text PostalCode
  +Text City
  +Text WarrantyStreet
  +Text WarrantyZipCode
  +Text WarrantyCity
  +Text WarrantyReturnInstructions
  +Text AlternateStreet
  +Text AlternateZipCode
  +Text AlternateCity
  +Text AlternateAddressInstructions
}
class Supplier_Parent_Company
class Supplier_Facility
class Supplier_Segment {
  +Text SegmentName
  +Text Code
  +Boolean Active
  +Float Sort
}
class Geography_Catalogue_Value {
  <<abstract>>
  +Text Code
  +Text Name
  +Boolean Active
  +Float Sort
}
class Country
class State_Province
Supplier_Abstract <|-- Supplier_Parent_Company
Supplier_Abstract <|-- Supplier_Facility
Supplier_Facility "0..*" --> "1" Supplier_Parent_Company : Supplier Parent Company
Supplier_Abstract "0..*" --> "1" Supplier_Segment : Supplier Segment
Supplier_Segment "0..*" --> "0..1" Supplier_Segment : Parent Segment
Geography_Catalogue_Value <|-- Country
Geography_Catalogue_Value <|-- State_Province
State_Province "0..*" --> "1" Country : Country
Supplier_Abstract "0..*" --> "1" Country : Country
Supplier_Abstract "0..*" --> "0..1" State_Province : State Province
Supplier_Abstract "0..*" --> "0..1" Country : Warranty Country
Supplier_Abstract "0..*" --> "0..1" State_Province : Warranty State Province
Supplier_Abstract "0..*" --> "0..1" Country : Alternate Country
Supplier_Abstract "0..*" --> "0..1" State_Province : Alternate State Province
```

`State_Province` is State/Province. The primary State/Province reference has conditional requiredness in section 4.1. The Facilities and Child Segments inverses navigate their existing associations. The diagram omits legacy metadata retained for history and fields defined in the linked template, role and status models.

### 3.1 Related supplier records and configuration

Supplier Abstract is the shared reference target for the exact supplier record, which may be a Supplier Parent Company or a Supplier Facility. The [relationship diagram](../../entity-relationship-diagram.md#supplier-abstract-relationships) shows cardinalities and documented inverses. Each component specification governs its relationships, access rules and lifecycle. Profile navigation uses the specified inverse or a query against the component's supplier reference. A company-wide view that includes facilities follows the Supplier Facility.Supplier Parent Company association and applies the component's access and visibility rules to each record.

| Component | Declaring field and relationship | Supplier profile use |
| --- | --- | --- |
| Supplier Tasks | `Abstract Supplier Task.Supplier` is a required M:1 to Supplier Abstract, inherited by Supplier Task. `Supplier Task Obligation.Supplier` also references the exact supplier for scheduled generation. | List and open the supplier's tasks through the inherited Supplier reference. Assigned Role and Review Role resolve against the same supplier. Active profile task assignments can generate onboarding tasks for that supplier. [Tasks field contract](supplier-tasks-technical-specification.md#71-abstract-supplier-task) · [Onboarding](supplier-tasks-technical-specification.md#82-supplier-creation-and-onboarding) |
| Supplier Roles | `Supplier Specific Role.Supplier Abstract` is a required M:1 to Supplier Abstract. Standard roles also reference the Supplier Management Role library. | Maintain membership on the operational role in the exact company or facility context, including the generated SQE and SQA Eng. Group Leader roles. Workflows resolve the required library role for that same supplier. [Supplier Management Role](supplier-management-role-logical-model.md#relationship-register) |
| Supplier Template | `Supplier Abstract.Supplier Profile Template` is an M:1 to Supplier Profile Template. The source field is editable during creation and locked after the first save. | Select a template with both engineering role assignments for ADR-141 intake. Template role assignments drive initial role generation. Supplier Profile Task Assignments on the same template drive onboarding tasks under the Tasks specification. [Template on Supplier Abstract](supplier-profile-template-logical-model.md#supplier-abstract---ootb-modification) |
| Supplier Contacts | `Supplier Contact.Owning Supplier Entity` is an M:1 to Supplier Abstract, required for request-created contacts. Existing `Supplier Abstract.SupContacts` is an M:N maintained as a system-derived projection of ownership. | Find the contact in its owning supplier's context. Contact request processing writes ownership and synchronizes the existing map. Use the contact's Employee bridge to resolve the authenticated person where applicable. [Supplier contact relationships](user-access-request-logical-model.md#supplier-relationship-register) |
| Supplier Surveys | Supplier Survey inherits the required `Abstract Supplier Task.Supplier` M:1. It also references a Campaign Audience Entry whose `Supplier` points to the same Supplier Abstract. | Show the exact supplier's surveys using the inherited Supplier reference. The audience entry captures the supplier and its properties used in rule evaluation, including Supplier Segment and Supplier Status, as create-time evidence. [Supplier Survey](supplier-surveys-technical-specification.md#64-supplier-survey) · [Campaign Audience Entry](supplier-surveys-technical-specification.md#63-campaign-audience-entry) |
| Supplier Scorecards | `Supplier Scorecard.Supplier` is a required M:1 to Supplier Abstract, populated from `Supplier Scorecard Participation.Supplier`. The existing design defines the `Scorecards` and `Scorecard Participations` inverse 1:M grids on Supplier Abstract. | Use `Scorecards` for the scored entity's history. Supplier users see Published scorecards only when they have current View access to the exact supplier and meet the Scorecard specification's access rules. [Supplier profile grids](supplier-scorecard-technical-specification.md#102-supplier-abstract--proposed-shared-changes) |
| Supplier NCRs | Supplier Nonconformance inherits `Supplier Nonconformance Base.Supplier` (`SupplierAbs`), an M:1 to Supplier Abstract with the baseline inverse `SupplierNCRs`. The reference is required at Submit Intake and locked after release. | Use the inverse to find NCRs for the exact supplier under NCR access rules. Apply the reporting-entity rule for supplier-originated intake. A separate Responsible Manufacturer relationship can identify the supplier for a downstream PIR. [Supplier Nonconformance Base](<../../../non-conformance-management/solution_specification/supplier-nonconformances-technical-specification.md#537-supplier-nonconformance-base>) |

## 4. Field-level implementation contract

Existing internal names are shown in the behavior column. New field names and lengths are proposed settings. In this section, **maintainer** means an authorized supplier-profile maintainer acting within existing supplier-entity scope. Catalogue administration uses existing authorized SRM configuration roles. Enable or verify native audit for changes to governed profile data and references where supported.

### 4.1 Supplier Abstract

**Inheritance parent:** None in the export. **Directly declared fields:** The profile fields below. Supplier Profile Template, contact association, scorecard navigation and the replacement Supplier Status are defined by their governing specifications. See section 3.1 for the component relationships.

| Field | Type / relationship | Req | Default / calculation | Editability and visibility | Automation / lifecycle |
| --- | --- | ---: | --- | --- | --- |
| Name | Text, max 100 | Y | None | Maintainer editable. Form caption Parent Company Name or Facility Name. | `Name`, item 224. Preserve the client name. |
| Supplier ID | Text, max 50 | Y | None | Maintain under the existing governed identifier rules. Form caption Parent Company ID or Facility ID. | `SupplierID`, item 221. Use the complete Procurement-assigned identifier and preserve punctuation and suffixes. |
| Location | M:1 to Location, existing system inverse Supplier Abstract | Y | Consistent administrative Location under ADR-078. Tenant record unresolved. | Governed platform input. | `Location`, item 546. Populate during intake and migration. Supplier-entity access follows the existing relationship and security model. |
| Alternative Supplier ID | Text, max 255 proposed | N | None | Maintainer editable. Search on both inventories and supplier selection views. | Additional search attribute. No identity, uniqueness or relationship-matching rule in this design. |
| Supplier Segment | M:1 to Supplier Segment, inverse disabled | Y | None | Maintainer selects one authorized segment from a flat dropdown. Display Segment Name, filter new selections to `Active = TRUE` and order by Sort as specified in section 4.4. Show the current segment even when inactive. | Recaption `SupCategory`, item 475. Preserve stored references and resolve source Segmentation through the reviewed Code crosswalk. |
| Overview | Text, no explicit maximum in export | N | None | Maintainer editable on both supplier forms. | Recaption `Notes`, item 474. Keep its data and binding. |
| Region | Text, max 255 | N | None | Maintainer editable on both supplier forms. | Independent attribute. Blank source stays blank. No geography derivation or dropdown. |
| Street | Text, max 100 | Y | None | Maintainer editable in Address panel, caption Address. | `Street`, item 374. Import reviewed primary street text. |
| Postal Code | Text, max 20 | N | None | Maintainer editable in Address panel, caption Zip Code. | `PostalCode`, item 372. Preserve leading zeros, letters and formatting. |
| City | Text, max 50 | Y | None | Maintainer editable in Address panel. | `City`, item 373. Import primary locality. |
| Country | M:1 to Country, inverse disabled | Y | None | Maintainer editable in Address panel. Select active values and retain compatible historical inactive values. | Drives the primary State/Province selector and validation. Requiredness is proposed for the replacement of required geography. |
| State/Province | M:1 to State/Province, inverse disabled | Conditional | None | Maintainer editable in Address panel once Country is set. Required for the selected Country code unless the country is on the approved no-subdivision list. Filter to active subdivisions of this Country and retain compatible historical inactive values. | Apply section 5.1. Start with no country exceptions. Confirm exceptions before enabling final migration validation. |
| Address | Calculated Text, no explicit maximum in export | N | Continuing calculation. Bind the existing format to Street, City, State/Province Name, Country Name and Postal Code. Omit missing optional components. Tenant expression verification pending. | Read-only output for verified consumers. | `Address`, item 223. Replace both old geography dependencies. See section 5.1 for format and cutover. |
| Warranty Street | Text, max 100 proposed | N | None | Maintainer editable in Warranty Address panel. | Independent warranty-return street. |
| Warranty Zip Code | Text, max 20 proposed | N | None | Maintainer editable in Warranty Address panel. | Preserve postal-code text. |
| Warranty City | Text, max 50 proposed | N | None | Maintainer editable in Warranty Address panel. | Independent warranty-return locality. |
| Warranty Country | M:1 to Country, inverse disabled | N | None | Maintainer editable in Warranty Address panel. Select active values and retain compatible historical inactive values. | Drives Warranty State/Province. |
| Warranty State/Province | M:1 to State/Province, inverse disabled | N | None | Maintainer editable once Warranty Country is set. Filter to its active subdivisions and retain compatible historical inactive values. | Reject a selected subdivision without its matching Country. Clear incompatible subdivision on form changes under section 5.1. |
| Warranty Return Instructions | Long Text proposed | N | None | Maintainer editable in Warranty Address panel. | Preserve shipping, carrier and contact details, including instructions-only source entries. |
| Alternate Street | Text, max 100 proposed | N | None | Maintainer editable in Alternate Address panel. | Independent alternate street. |
| Alternate Zip Code | Text, max 20 proposed | N | None | Maintainer editable in Alternate Address panel. | Preserve postal-code text. |
| Alternate City | Text, max 50 proposed | N | None | Maintainer editable in Alternate Address panel. | Independent alternate locality. |
| Alternate Country | M:1 to Country, inverse disabled | N | None | Maintainer editable in Alternate Address panel. Select active values and retain compatible historical inactive values. | Drives Alternate State/Province. |
| Alternate State/Province | M:1 to State/Province, inverse disabled | N | None | Maintainer editable once Alternate Country is set. Filter to its active subdivisions and retain compatible historical inactive values. | Reject a selected subdivision without its matching Country. Clear incompatible subdivision on form changes under section 5.1. |
| Alternate Address Instructions | Long Text proposed | N | None | Maintainer editable in Alternate Address panel. | Preserve carrier and contact details from Address #3. |
| Phone No | Text, max 20 | N | None | Maintainer editable in the existing contact area. | `PhoneNo`, item 470. Preserve source formatting. |
| Fax No. | Text, max 20 | N | None | Maintainer editable in the existing contact area. | `FaxNo`, item 256. Client column is blank. |
| Website | URL, max 200 | N | None | Maintainer editable in the existing contact area. | `Website`, item 467. Client column is blank. |
| Person Responsible | M:1 to Employee, inverse disabled | N | None after the dedicated create handler retires | Hidden on both supplier forms, including create. Remove form-level required setting. | Retain `PersResponsible`, item 0 nested item 7, for history. Archive the workflows and retire the scoped handlers under section 5.3. |

### 4.2 Supplier Parent Company

**Inheritance parent:** Supplier Abstract. **Directly declared fields addressed here:** D&B Number, Facilities and Relationship Start Date. Other directly declared fields remain in the baseline inventory.

| Field | Type / relationship | Req | Default / calculation | Editability and visibility | Automation / lifecycle |
| --- | --- | ---: | --- | --- | --- |
| D&B Number | Text, max 50 | N | None | Hidden in the solution’s detail, edit, inventory, selection, search and report surfaces. | Keep `DnBNumber`, item 357, and historical values. Exclude from the client load. |
| Facilities | Inverse 1:M grid from Supplier Facility.Supplier Parent Company | N | None | Read-only navigation over the required facility reference, under existing record access. | Keep `Facilities`, item 355. No duplicate stored relationship. |
| Relationship Start Date | Date | Y | None | Maintainer editable with the applicable business date. | `RelatStartDate`, item 346. Obtain a reviewed value for migration. |

### 4.3 Supplier Facility

**Inheritance parent:** Supplier Abstract. **Directly declared fields addressed here:** Supplier Parent Company and Facility Type. Other directly declared fields remain in the baseline inventory.

| Field | Type / relationship | Req | Default / calculation | Editability and visibility | Automation / lifecycle |
| --- | --- | ---: | --- | --- | --- |
| Supplier Parent Company | M:1 to Supplier Parent Company, existing inverse Facilities | Y | None | Use existing company selection and access controls. | `ParentCompany`, item 649. Resolve the explicit source parent code against the company’s governed Supplier ID. |
| Facility Type | M:1 to existing Facility Type lookup, inverse disabled | Y | None | Maintainer selects a valid Facility Type using the existing selector. | `FacilityType`, item 585. Obtain a reviewed lookup value for migration. |

### 4.4 Supplier Segment

**Inheritance parent:** None in the export. **Directly declared fields:** Segment Name, Code, Active, Sort and Parent Segment. **Existing inverse grid:** Child Segments. Retain the object identity, hierarchy and its existing administrative views. The consuming Supplier Abstract reference keeps its inverse disabled.

| Field | Type / relationship | Req | Default / calculation | Editability and visibility | Automation / lifecycle |
| --- | --- | ---: | --- | --- | --- |
| Segment Name | Text, max 150 | N | None | Catalogue administrator editable. Retain the extracted requirement setting. Supply a usable name for selectable records. | Recaption `Name`, item 337. Display this name in the dropdown. |
| Code | Text, max 100 | Y | None | Catalogue administrator assigns a unique, non-localizable code. Read-only after first use. | Stable key for imports and crosswalks. Backfill existing records before making Code required. |
| Active | Yes/No | Y | `TRUE` | Catalogue administrator editable. | `FALSE` removes the segment from new selections. Existing references remain visible. Each segment has its own Active setting. |
| Sort | Float | N | None | Catalogue administrator editable. | Lower values display first in dropdowns. Unset values follow numbered values. Use Segment Name and then Code to break ties. |
| Parent Segment | M:1 self-reference to Supplier Segment, existing inverse Child Segments | N | None | Catalogue administrator editable. Blank for a root segment. Preserve existing hierarchy validation and verify cycle prevention. | Recaption `ParentSupplier`, item 54. |
| Child Segments | Inverse 1:M grid from Supplier Segment.Parent Segment | N | None | Read-only navigation over the existing self-reference. | Recaption `ListSupplierCa`, item 338. No duplicate stored relationship. |

Maintain Parent Segment and Child Segments in the catalogue administration hierarchy. On supplier forms, display a single-select, flat dropdown across all hierarchy levels using the Supplier Segment M:1 relationship. Apply the same selection behavior to the survey's Segment Value field. Validate ordering and the display of an existing inactive selection in the target tenant.

Initial values:

The following codes and sort values are proposed from the client labels. Reuse the unique existing segment when present and preserve its current hierarchy placement. Confirm Parent Segment before creating a missing segment.

| Code | Segment Name | Active | Sort | Parent Segment |
| --- | --- | --- | ---: | --- |
| `CHASSIS_BODY` | Chassis/Body | `TRUE` | 10 | Retain existing or confirm placement |
| `EXTERIOR_ENGINE` | Exterior/Engine | `TRUE` | 20 | Retain existing or confirm placement |
| `INTERIOR_ELECTRICAL` | Interior/Electrical | `TRUE` | 30 | Retain existing or confirm placement |

The three source labels match the Segment Name column. Hold source value `Test` for business confirmation before creating or assigning a segment. Record its reviewed Code and migration disposition in the crosswalk.

### 4.5 Geography Catalogue Value

**Inheritance parent:** None in the fallback design. **Directly declared fields:** Code, Name, Active?, Sort. This proposed base is abstract and non-instantiable. Use it only for catalogue objects created for this design. Reuse suitable tenant-owned catalogues where present through bindings to their equivalent identity, display, activity and ordering fields.

| Field | Type / relationship | Req | Default / calculation | Editability and visibility | Automation / lifecycle |
| --- | --- | ---: | --- | --- | --- |
| Code | Text, max 100 | Y | None | Administrator editable on concrete catalogue records until first use. Non-localizable. | Stable unique load key. Use country-qualified subdivision codes. Check inherited uniqueness before load. |
| Name | Text, max 255 | Y | None | Administrator editable and localizable on concrete records. | Selector display field. Use Code or record identity in matching and filtering. |
| Active? | Yes/No | Y | `TRUE` | Administrator editable on concrete records. | Controls new selection. Compatible historical references remain readable. |
| Sort | Float | N | None | Administrator editable on concrete records. | Supplies selector ordering. |

### 4.6 Country

**Inheritance parent:** Geography Catalogue Value in the fallback design. **Directly declared fields:** None in the fallback design. Code, Name, Active? and Sort are inherited. If reused, record the verified target object and equivalent properties before configuration.

Initial values: Load or map the business-approved country catalogue. Bind mixed source labels to stable country codes via the reviewed crosswalk in section 6. The client file supplies aliases and partial coverage.

### 4.7 State/Province

**Inheritance parent:** Geography Catalogue Value in the fallback design. **Directly declared field:** Country. Code, Name, Active? and Sort are inherited. If reused, confirm that every selectable subdivision has a verifiable Country relationship.

| Field | Type / relationship | Req | Default / calculation | Editability and visibility | Automation / lifecycle |
| --- | --- | ---: | --- | --- | --- |
| Country | M:1 to Country, inverse disabled | Y | None | Administrator selects an active country. Retain compatible historical references. | Establishes the subdivision’s country for matching and validation. Use stable references and prevent reassigning a used subdivision without a reviewed migration. |

Initial values: Load or map approved subdivisions after their Country records. A subdivision match must include Country even when a spelling or code looks unique in the source.

## 5. Form behavior, role generation and workflow cutover

### 5.1 Supplier forms and geography

Apply this layout to the desktop and mobile Supplier Parent Company and Supplier Facility forms. Use each view's existing permission and lifecycle settings.

#### 5.1.1 Supplier Profile Template

Place **Supplier Profile Template** in the main supplier details area, immediately after **Supplier Segment** and before the **Address** panel, on both forms. On Create, an authorized user selects an active template. Under ADR-141, supplier intake requires a template with active assignments for SQE and SQA Eng. Group Leader before the first save. After the first save, display the selected template name read-only in the same position on the detail and edit views. For an existing record saved without a template, display a blank read-only field. The [Supplier Profile Template specification](supplier-profile-template-logical-model.md#supplier-abstract---ootb-modification) governs the binding.

#### 5.1.2 Address panels

Apply the following panel captions and field bindings to the applicable detail, create and edit views.

| Panel caption in `ix:Panel` | Field order |
| --- | --- |
| Address | Street (caption Address), City, Country, State/Province, Postal Code (caption Zip Code) |
| Warranty Address | Warranty Street, Warranty City, Warranty Country, Warranty State/Province, Warranty Zip Code, Warranty Return Instructions |
| Alternate Address | Alternate Street, Alternate City, Alternate Country, Alternate State/Province, Alternate Zip Code, Alternate Address Instructions |

For each panel, keep State/Province visible and disabled before that panel’s Country is selected. On a Country change or clear, clear only the subdivision in that panel when the existing choice no longer belongs to the selected country. A compatible historical inactive reference remains visible. A new Country selection must be active. A new subdivision selection must be active and belong to the selected country.

Enforce the same country/subdivision relationship in server-side create and update validation and verify the import and API entry points that use it. Reject inconsistent pairs, including a subdivision with no country. Require primary Country and conditionally require primary State/Province under section 4.1. An instructions-only warranty or alternate record remains valid. Use this behavior to replace the legacy geography validation at item 163. Filter and validation editor settings and executable bindings must be verified in the target tenant.

Keep the existing calculated Address caption and binding for consumers. Its target format follows the existing display: start with `Street No. ` and Street, append populated City, subdivision Name and Country Name with comma separators, and append `. Postal Code/Zip Code: ` and Postal Code when populated. Only the active primary panel supplies these values. The target binding is declarative until validated in the calculated field editor.

On both supplier forms, render Supplier Segment as the dropdown in section 4.4, recaption Overview and show Region. On inventories, selection views and applicable filters, expose Supplier Segment and include Alternative Supplier ID in search. Test permissions through search, direct record navigation and exports. Hiding a field in a view is a presentation setting. Existing role and entity-scope restrictions govern access.

#### 5.1.3 Related Records grids

On each saved Supplier Parent Company and Supplier Facility record, place a **Related Records** section below the address and contact fields. Show the following grids in order on the saved detail and edit views. The unsaved Create form shows the template selector and address panels. Use the saved supplier record's identity to scope each grid to that exact entity. A parent company's grids show its own records. To view a facility's records, open the facility.

| Grid caption | Record source and binding | Grid behavior |
| --- | --- | --- |
| **Tasks** | Filter concrete `Supplier Task` records by their inherited `Supplier` reference to the current Supplier Abstract. | Open the authorized Supplier Task form. Filter to the concrete task type so surveys appear in their own grid. |
| **Roles** | Filter `Supplier Specific Role` by `Supplier Abstract` equal to the current supplier. | Open the operational role to view eligible membership and assignment status. Maintain membership in the authorized role form. Apply the existing internal and supplier-user role rules. |
| **Contacts** | Use the existing `SupContacts` association and restrict the result to contacts whose `Owning Supplier Entity` is the current supplier. | Open authorized contact details. The contact request and maintenance processes manage ownership and the system-derived map. |
| **Surveys** | Filter concrete `Supplier Survey` records by their inherited `Supplier` reference to the current Supplier Abstract. | Open the authorized Supplier Survey form. Use its campaign and workflow rules for actions and visibility. |
| **Scorecards** | Use the `Scorecards` inverse of `Supplier Scorecard.Supplier` for the current supplier. | Open the scorecard through its supplier-context detail link. For supplier users, require current View access to the exact supplier and Published termination under the Scorecard permission rules. |
| **NCRs** | Use the `SupplierNCRs` inverse of `Supplier Nonconformance Base.Supplier`, scoped to the current supplier and the Supplier Nonconformance branch. | Open the authorized Supplier Nonconformance form. Apply its release, classification and record visibility rules. |

Use filtered related-record inventories for Tasks, Roles and Surveys based on the references above. Use the documented supplier-side associations for Contacts, Scorecards and NCRs. The grids provide navigation, with record operations performed in each component's authorized forms and workflows. The [component relationships](#31-related-supplier-records-and-configuration) identify the governing contracts. Verify the grid bindings, embedded inventory support and access filtering on desktop and mobile in the target tenant.

### 5.2 Template-generated engineering roles

Use the existing [Supplier Profile Template creation contract](supplier-profile-template-logical-model.md#post-create-generation) and [Supplier Management Role library](supplier-management-role-logical-model.md#supplier-management-role---new-object). Add active assignments for **SQE** and **SQA Eng. Group Leader** to every in-scope template. Both library roles belong to **Internal Users**. Assignment Mandatory? remains a template setting. Both assignments generate a role whether mandatory or optional. Require selection of a template containing both assignments before first save in ADR-141 supplier intake and migration. The shared template field retains its general optional metadata.

The post-create operation on first save generates one initially empty Supplier Specific Role per active assignment. Resolve by the exact `(Supplier Abstract, Supplier Management Role)` pair. Link the originating assignment, copy Mandatory?, and use the existing Name and Assignment Status rules. Duplicate detection, assignment synchronization and failure recovery remain governed by the template model. The process does not depend on a supplier-object Workflow Instance.

Populate Members only on the generated role through the authorized internal maintenance or migration path. Multiple source SQEs can become members of the same SQE role. The source supplies one group leader per record. A hard single-member validation rule remains a business decision. An authorized maintainer using the existing assignment-level synchronization can generate missing roles for eligible existing suppliers before members are loaded. Supplier records without a template require a reviewed migration disposition.

### 5.3 Archive both OOTB supplier workflows

| Owning object | Workflow to archive | Baseline evidence | Target path |
| --- | --- | --- | --- |
| Supplier Parent Company | Supplier Parent Company | Package workflow item 348. Active recurring Open stage, Submit Evaluation and Deactivate Supplier. [Baseline](../../ootb-srm-baseline-workflows/supplier-parent-company.md) | Designated evaluation process and [Supplier Status Transition](supplier-status-updates-logical-model.md#7-status-application-and-eligibility-contract) |
| Supplier Facility | Supplier Facility | Package workflow item 0. Active recurring Open stage, Submit Evaluation and Deactivate Supplier. [Baseline](../../ootb-srm-baseline-workflows/supplier-facility.md) | Designated evaluation process and Supplier Status Transition |

Before archival, identify the evaluation workflow owner, confirm routing and authorization, and reconcile existing open workflow instances, recurrence, due dates, notifications and history. Preserve closed historical evidence. Archive the two definitions through the supported tenant mechanism and verify that neither new starts nor recurrence can create operational work afterward. Confirm how archival treats open instances before executing the cutover.

Hide shared `PersResponsible` and its form-level required setting on both supplier objects. Retain legacy metadata and values for historical consumers. Trace and retire or revise the dedicated default, copy-to-workflow and close-sync handlers at items 35, 345, 353, 466, 494 and 664 after confirming their concrete scope and any residual dependencies. Remove legacy workflow buttons and operational reliance on Workflow, WFHelper and Date Closed where tied to these two workflows. Recheck reporting, permissions and integrations that read those fields. The designated evaluation process identity and the tenant’s treatment of in-flight instances remain unresolved.

## 6. Migration mappings and sequence

### 6.1 Source-to-target mapping

Parse source identifiers as text. Stage each source row and its original address values. The current source contains 876 supplier rows. Explicit non-self links identify 232 referenced companies and 442 facilities. Review 46 self-references and 156 otherwise unclassified records before assigning entity type or a company association.

| Client column | Target | Load rule |
| --- | --- | --- |
| Name | Supplier Abstract.Name | Apply to the resolved entity. A dash requires review when Name is required. |
| Supplier | Supplier Abstract.Supplier ID | Preserve the complete assigned code. Upsert by the reviewed entity and its governed supplier code. |
| Alternative supplier ID | Supplier Abstract.Alternative Supplier ID | Preserve text. Resolve the owning record first. The unclassified source row with value `1005` needs identity review. |
| Parent Supplier | Supplier Facility.Supplier Parent Company | Use the code in final parentheses to locate the referenced company. A397-01 links to A883 and A951-01 links to A365. |
| SQE | Supplier Specific Role.Members for SQE | Match each source name to an eligible internal user on the exact supplier. Split comma-delimited assignments after confirmation. |
| SQA Eng. Group Leader | Supplier Specific Role.Members for SQA Eng. Group Leader | Resolve the source person separately. Hold ambiguous or ineligible matches for review. |
| Segmentation | Supplier Abstract.Supplier Segment | Map source label to a reviewed Code from section 4.4, then resolve the target record. Retain existing references during recaptioning. Resolve missing or duplicate matches before validating the required reference. |
| Region | Supplier Abstract.Region | Leave blank for this source. |
| Address | Supplier Abstract.Street | Keep exact address text where it fits. A281, A512, A281-01 and A512-01 exceed 100 characters and require a reviewed resolution. |
| Warranty address | Warranty Address fields and Warranty Return Instructions | Split unambiguous parts. Preserve instructions-only entries and stage the original text for review. |
| Address #3 | Alternate Address fields and Alternate Address Instructions | Load A211-03 into the alternate set. Preserve the original text and keep its carrier/contact details with this address. |
| Zip code | Supplier Abstract.Postal Code | Preserve leading zeros, separators and letters. |
| City | Supplier Abstract.City | Load primary locality as text. |
| State | Supplier Abstract.State/Province | Resolve using the source state and country together. If migrating Intelex geography, crosswalk the existing `Geography` reference. |
| Country | Supplier Abstract.Country | Normalize source aliases, including US, USA and United States, to the same reviewed country code. For existing Intelex records, crosswalk `Geography.ParentGeography` and review conflicts. |
| Phone | Supplier Abstract.Phone No | Preserve text and original formatting. |
| Fax | Supplier Abstract.Fax No. | Client column is blank. |
| Status | Replacement Supplier Abstract.Supplier Status | **Active → ACTIVE (Active). Disabled → INACTIVE (Inactive).** Set each supplier’s own status through the migration procedure in the status specification. |
| Url | Supplier Abstract.Website | Client column is blank. |
| Overview | Supplier Abstract.Overview | Copy the client description to `Notes`, with lone dash treated as missing. |

### 6.2 Cutover order

1. Confirm entity assignments, catalogue bindings and reference crosswalks. Resolve missing required inputs using reviewed business data. The source lacks columns for Location, Relationship Start Date and Facility Type. Apply the established administrative Location under ADR-078 and obtain the applicable company date and facility type before enforcing requiredness. Review names, blank Street and City, incomplete primary geography and unknown segments.
2. Configure Supplier Segment recaptions, fields and dropdown. Backfill Code, Active and Sort as applicable on existing segments and validate Code uniqueness before enforcing requiredness. Configure geography catalogues and new fields. Update form, filter, calculated Address, survey and other consumer bindings. Load migration mappings before retiring the old geography inputs or enabling final validation on live records. Keep the old geography and old text fields available to migration and historical evidence until reconciliation is complete.
3. Match or load parent companies first, then facilities, and verify the explicit associations. Resolve each segment and country/subdivision pair and populate each panel independently. Existing primary data and unparsed address strings remain available in staging for comparisons. Re-running a load must update the same supplier and roles through stable identifiers.
4. Generate or synchronize the two roles through the existing template mechanism, then load eligible membership. Deduplicate by supplier, library role and user identity. Check duplicate supplier names against the existing generated Subject Name uniqueness rule before the load. Review collisions and missing assignments with the role owner.
5. Execute status migration through the governed [migration transition](supplier-status-updates-logical-model.md#10-migration-implementation-impact-and-validation). Preserve source and mapping in the event rationale and use actual event date/time. Reconcile parent and facility statuses separately.
6. Verify replacement routing, close out or transfer open work according to the confirmed cutover procedure and archive both supplier workflows. Retire old fields, handlers and reporting paths from operational use once their replacement and historical access checks pass.

## 7. Change summary, impact and validation

| Change ID | Action | Element | Baseline | Proposed | Requirement | Rationale | Confidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SP-141-C01 | Add / hide | Alternative Supplier ID and D&B Number | D&B-specific identifier only | Shared searchable Text field and retained hidden D&B field | SP-141-01 | Preserve source search needs and legacy data | High |
| SP-141-C02 | Modify / add | Segment, Overview and Region | Supplier Category and Notes, with geography carrying a region label | Recaption existing fields, add independent Region, and add Code, Active and Sort to the segment hierarchy for dropdown use | SP-141-02 | Reuse the hierarchy and support governed selection | High |
| SP-141-C03 | Split / add | Addresses and geography | Single editable Street with a hierarchy selector and calculated Address | Three panels, independent references and revised calculated Address | SP-141-03 | Preserve address purpose and validate geography | High, tenant binding pending |
| SP-141-C04 | Add configuration | Engineering roles | Generic Person Responsible | Two role definitions and template assignments, with exact-record generation | SP-141-04 | Preserve role independence and multiple SQEs | High |
| SP-141-C05 | Archive / hide | Object workflows and Person Responsible | Recurring workflows on both supplier objects | Archive definitions after replacement coverage, hide field and retire scoped handlers | SP-141-05 | Move operational work to the owning process | High, cutover behavior pending |
| SP-141-C06 | Map | Legacy Disabled | Client status without a target mapping | Inactive code on each mapped supplier plus audited migration event | SP-141-06 | Apply existing lifecycle policy | High |

The target supersedes the initial candidate-only mappings for Segmentation and Overview, and the unresolved target treatment of Region, Alternative Supplier ID, Address #3 and Disabled. The as-exported baseline remains historical evidence.

| Requirement | Affected model elements | Design response | Status |
| --- | --- | --- | --- |
| SP-141-01 | Supplier Abstract and Supplier Parent Company, forms and search | §§4.1–4.2 and 5.1 define the shared search field and D&B visibility | Satisfied |
| SP-141-02 | Supplier Abstract, Supplier Segment, survey audience rules and snapshots | §§4.1 and 4.4 define captions, Region, segment catalogue fields and dropdown behavior. [Survey specification](supplier-surveys-technical-specification.md#57-survey-campaign-audience-rule) defines the consuming bindings. | Satisfied |
| SP-141-03 | Both supplier forms, geography catalogues, calculated Address and legacy validation | §§4.1, 4.5–4.7 and 5.1 define relationships, independent filtering and save validation | Requires confirmation |
| SP-141-04 | Template assignments and Supplier Specific Role | §5.2 and existing template/role specifications define first-save behavior and migration | Satisfied |
| SP-141-05 | Both OOTB workflows and legacy ownership handlers | §5.3 defines archive scope, replacement routing and history checks | Requires confirmation |
| SP-141-06 | Client import and Supplier Status Transition | §6 maps all 20 columns and defines migration ordering and exceptions | Satisfied |

Document review verified the 20-column crosswalk and the record counts against the client workbook. It also checked the seven object inventory and field-contract sections for consistency, the catalogue inverse settings, and the links to the governing specifications. The acceptance checks below require a configured tenant.

### Acceptance checks for implementation

- **Identity and inherited scope.** Confirm only the intended concrete supplier forms receive the inherited changes. Import parent and facility examples with distinct names, addresses, roles and statuses. Verify the two explicit code-prefix exceptions and ensure repeat import does not create duplicate records or roles.
- **Search and visibility.** Find an authorized supplier using Alternative Supplier ID on both inventory and selection screens. Confirm out-of-scope records remain inaccessible and D&B Number is hidden on the intended surfaces. Check Overview reads and writes the existing Notes value. Verify Region accepts 255 characters and rejects 256.
- **Supplier forms and related records.** On both Create forms, check that Supplier Profile Template appears after Supplier Segment. Verify the template becomes read-only and the six grids appear in the documented order after first save. Test different records on a company and a related facility and confirm task and survey type separation. Verify that supplier users see only authorized Published scorecards and that restricted NCRs are accessible only to authorized users through both the grid and direct links.
- **Segment and reporting.** Verify the hierarchy and reference IDs survive recaptioning. Confirm duplicate Code is rejected and the dropdown lists active segments in Sort order on both supplier forms. Check tied and unset Sort values, and confirm an inactive segment stays visible on an existing supplier. Verify the survey dropdown and snapshot behavior with old and new records.
- **Addresses.** Save different countries across the three panels. Change Country in one panel and verify only its incompatible subdivision clears. Reject submitted inconsistent pairs in UI, import and API. Verify valid inactive historical references, missing required primary inputs, an instructions-only warranty value and the independent alternate address on A211-03. Compare calculated Address before and after binding migration using a complete record and a record with blank postal code.
- **Roles and cutover.** Create a company and facility from applicable templates and confirm two empty internal roles on each exact record. Add multiple eligible SQEs and the applicable group leader. Retry role synchronization and verify membership is preserved. Verify that the two archived workflows no longer start or recur and that evaluation and status changes succeed in their owning processes with history available.
- **Lifecycle.** Load one Disabled company and one Disabled facility. Verify each target status is `INACTIVE`, the migration event is auditable, and company eligibility restrictions do not overwrite any facility’s stored status.
