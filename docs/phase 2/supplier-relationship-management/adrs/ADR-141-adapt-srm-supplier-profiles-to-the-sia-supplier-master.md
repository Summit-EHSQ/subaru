---
status: proposed
date: '2026-11-30'
decision-date: not-formally-recorded
primary-application: Supplier Relationship Management
source_references:
  - "November 30, 2026 SRM target-design discussion, supplier roles and workflow, address panels and geography, segmentation and overview, Region, and final alternate ID, address and status decisions"
  - "../../../../outputs/supplier-srm-reconciliation-2026-11-30/Supplier SRM Field Reconciliation - Target Design.xlsx | Supplier Parent Companies, Supplier Facilities, Design Decisions"
  - "../../../../ootb_config_packages/SIA - OOTB SRM Export(v1.0.0.0).ipack | Supplier Abstract, Supplier Parent Company, Supplier Facility and Supplier Category"
  - "../solution_specification/object_model/supplier-profile-technical-specification.md#44-supplier-segment | Code, Active, Sort and dropdown behavior"
  - "../solution_specification/object_model/supplier-profile-technical-specification.md#51-supplier-forms-and-geography | Supplier Profile Template placement and Related Records grids"
approval_references: []
---

# ADR-141: Adapt SRM Supplier Profiles to the SIA Supplier Master

## Context and Problem Statement

Intelex SRM already models Supplier Parent Company and Supplier Facility as separate objects that inherit common profile fields from Supplier Abstract. The client supplier export uses distinct engineering roles, multiple address purposes, and a legacy supplier status. The out-of-the-box package supplies a generic Person Responsible field, one primary address backed by a geography hierarchy, and recurring workflows for both supplier objects. Those defaults leave parts of the client profile without a direct destination and tie evaluation and deactivation to workflows that the target solution assigns elsewhere. [Field reconciliation and design decisions](../../../../outputs/supplier-srm-reconciliation-2026-11-30/Supplier%20SRM%20Field%20Reconciliation%20-%20Target%20Design.xlsx) · [SRM baseline model](<../ootb-srm-baseline-model/README.md>)

## Decision Drivers

- Keep each supplier’s information on the correct company or facility and preserve its established supplier code and relationships.
- Use the selected supplier template to create separate, maintainable internal engineering roles on each supplier.
- Keep the supplier’s own, warranty, and alternate addresses distinct and validate each country and subdivision pair.
- Support lookup by the client’s alternate identifier and map legacy status to the governed supplier lifecycle.
- Reuse existing Intelex fields and records where they represent the same business information.

## Considered Options

The alternatives are analytical comparisons for review.

1. **Retain the standard SRM profile and workflows.** This limits configuration changes but leaves one generic workflow owner and one structured address, and requires workarounds for additional client information.
2. **Adapt the existing SRM supplier profile.** Reuse the entity structure and suitable fields, extend the shared profile, and use the project’s supplier role and process workflows.
3. **Build a separate custom supplier profile.** This gives the project control of the schema but adds another supplier record to synchronize with SRM and connected applications.

## Decision Outcome

Choose **Adapt the existing SRM supplier profile** because it preserves the company and facility model while representing the client’s roles, address purposes, and lifecycle in their established project structures.

### Shared supplier profile

- **Alternative Supplier ID.** Add an optional Text field on Supplier Abstract and include it in parent-company and facility inventory and selection searches within existing access scope. Continue to use the governed Supplier ID for entity identification. Hide **D&B Number** from solution views and search. Preserve the existing property and stored data.
- **Supplier Segment.** Rename the existing Supplier Category object to **Supplier Segment**. Administrators maintain its records as a hierarchy. Users select one segment from a flat dropdown on supplier forms and in survey rules. Keep the required M:1 supplier reference and update the relevant captions. Add **Code** as a stable, unique identifier for migration and matching, **Active** to control availability for new selections, and **Sort** to order the dropdown. Display **Segment Name** and keep existing inactive selections visible. Map source **Segmentation** values to the reviewed segment codes.
- **Overview and Region.** Recaption the existing **Notes** field as **Overview** on both supplier forms. Add **Region** as a separate Text field on Supplier Abstract with a 255-character maximum. Region is optional in the proposed design because the client export contains no values.

### Address and geography

Provide three panels on both supplier forms.

| Panel | Target design |
| --- | --- |
| **Address** | Reuse the editable Street, Postal Code, and City fields for the entity’s own address. Replace the supplier geography hierarchy input and its derived Country display with separate editable M:1 **Country** and **State/Province** dropdowns. |
| **Warranty Address** | Store street, ZIP code, city, country, and state/province in dedicated fields. The workbook proposes a separate instructions field to preserve shipping directions, carrier accounts, and contact details. |
| **Alternate Address** | Map client **Address #3** to a third set of street, ZIP code, city, country, and state/province fields. The workbook proposes a separate instructions field for the carrier and contact details supplied with Address #3. |

Use distinct Country and State/Province catalogue targets. Filter each State/Province dropdown to the Country selected in the same panel. Clear a subdivision when a country change makes it incompatible and validate the pair on save, including during import. Update any retained calculated Address output and consumers to use the new primary geography references.

### Supplier form navigation

On both the **Supplier Parent Company** and **Supplier Facility** forms, place **Supplier Profile Template** immediately after **Supplier Segment** and before the **Address** panel. Authorized users select the template during creation. After the first save, the field is read-only in the same position on the detail and edit views.

On both saved forms, place **Related Records** below the address and contact fields. Display **Tasks**, **Roles**, **Contacts**, **Surveys**, **Scorecards**, and **NCRs** in that order. Each grid shows records for the exact company or facility being viewed and applies the owning component’s access and visibility rules.

### Engineering accountability and supplier lifecycle

- Add **SQE** and **SQA Eng. Group Leader** as separate internal Supplier Management Roles. The selected **Supplier Profile Template** generates one initially empty Supplier Specific Role for each assignment after the first save of the exact parent-company or facility record. Populate membership separately with the applicable internal users. The source can supply multiple SQEs and one group leader per record.
- Hide **Person Responsible** on both supplier forms. Archive the out-of-the-box **Supplier Parent Company** and **Supplier Facility** workflows. The designated process workflows handle evaluation and deactivation. Supplier creation and template role generation must operate independently of the archived workflows.
- Map the client’s **Disabled** status to **Inactive** (`INACTIVE`) in the target Supplier Status catalogue on both types of supplier record. Apply the mapping to each record’s own status and use the existing status-transition design for subsequent changes.

## Consequences

- Supplier records retain their established relationships and can be found by the additional client identifier. The new search path must follow the existing record access rules.
- Backfill Code, Active and Sort as applicable on existing segments before enabling the dropdown and enforcing Code uniqueness and requiredness. Preserve their hierarchy links and existing supplier references.
- Data migration must resolve each source record to the correct company or facility and load independent role memberships and address components. Retain the original warranty and alternate address text in staging for review. The four primary source addresses longer than the existing 100-character Street field require review.
- Geography consumers must move to the new references before retiring the legacy input. Confirm catalogue identities, dependent filtering, and any requiredness exceptions for countries without applicable subdivisions.
- Workflow cutover must preserve existing history and confirm how open and recurring instances are handled. Verify the replacement workflow owners and remove reliance on Person Responsible from the affected processes before archiving the defaults.

## More Information

- The [target reconciliation workbook](../../../../outputs/supplier-srm-reconciliation-2026-11-30/Supplier%20SRM%20Field%20Reconciliation%20-%20Target%20Design.xlsx) records the field-by-field baseline and target and the shared settings in **Design Decisions**. The source is the client attachment **Suppliers.xlsx**, worksheet **Suppliers**, columns A–T. The November 30, 2026 design discussion is the source for the decisions in this draft.
- ADR-004 and ADR-005 govern internal role ownership and template generation. ADR-076 and ADR-077 govern supplier hierarchy and intake. ADR-078 and ADR-084 govern visibility. ADR-079 governs lifecycle status and auditable transitions. [Existing SRM decisions](<../adrs/>)
- The role generation and status choices use the [Supplier Profile Template model, Post-create generation](<../solution_specification/object_model/supplier-profile-template-logical-model.md#post-create-generation>) and the [Supplier Status Updates model, Object inventory and field specification](<../solution_specification/object_model/supplier-status-updates-logical-model.md#5-object-inventory-and-field-specification>).
- The field definitions, proposed initial values and selection behavior are in the [Supplier Segment specification](../solution_specification/object_model/supplier-profile-technical-specification.md#44-supplier-segment).
- The [supplier form specification](../solution_specification/object_model/supplier-profile-technical-specification.md#51-supplier-forms-and-geography) defines the template binding, grid sources and tenant acceptance checks.
- The archive scope is the two workflows documented in the [Supplier Parent Company baseline](<../ootb-srm-baseline-workflows/supplier-parent-company.md>) and the [Supplier Facility baseline](<../ootb-srm-baseline-workflows/supplier-facility.md>). Test workflow history and replacement routing during cutover.
