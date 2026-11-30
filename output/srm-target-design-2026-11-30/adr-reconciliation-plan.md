# ADR Reconciliation Plan

Review scope is the 18 ADRs in the SRM decision set and the supplier-profile decisions recorded during the November 30, 2026 target-design review. The next available identifier in the local repository and draft inventory is ADR-141.

| Existing/Candidate ADR | Current status | New finding | Disposition | Target ADR | Evidence | Rationale |
| --- | --- | --- | --- | --- | --- | --- |
| ADR-001 | Superseded by ADR-083 | Supplier profile changes do not affect the upstream portal decision. | retain unchanged | ADR-001 | ADR-001 and ADR-083, Decision Outcome | Preserve the historical decision and its supersession. |
| ADR-002 | Accepted | Template role generation follows supplier creation. | retain unchanged | ADR-002 | ADR-002, Decision Outcome. Workbook, Design Decisions, Create and populate roles. | The post-award lifecycle boundary remains applicable. |
| ADR-003 | Accepted | SQE and SQA Eng. Group Leader are internal roles. | retain unchanged | ADR-003 | ADR-003, Decision Outcome. Workbook, Design Decisions, SQE and SQA Eng. Group Leader. | The existing external-contact model governs a separate population. |
| ADR-004 | Accepted | The deployment will use two named internal role instances on the exact supplier. | retain unchanged | ADR-004 | ADR-004, Decision Outcome. Workbook, Design Decisions, Supplier Template. | The new decision applies the existing supplier role model. |
| ADR-005 | Accepted | The selected template supplies both internal role assignments on creation. | retain unchanged | ADR-005 | ADR-005, Decision Outcome. Supplier Profile Template model, Post-create generation. | The existing template mechanism covers the new assignments. |
| ADR-006 | Proposed | No change to external self-service or confirmation. | retain unchanged | ADR-006 | ADR-006, Decision Outcome. Workbook, Supplier Template rows. | Internal engineering role membership is outside that proposal. |
| ADR-007 | Accepted | Disabled describes a supplier entity in the import. | retain unchanged | ADR-007 | ADR-007, Decision Outcome. Workbook, Design Decisions, Supplier Status. | Portal account dormancy uses its own controls. |
| ADR-063 | Accepted | No change to current-period scrap visibility. | retain unchanged | ADR-063 | ADR-063, Decision Outcome. | The proposal concerns the supplier profile. |
| ADR-076 | Accepted | Shared profile fields apply to both supplier types. Parent links continue to use the explicit supplier relationship. | retain unchanged | ADR-076 | ADR-076, Decision Outcome. Workbook, Supplier Facilities, Parent Supplier. | The entity hierarchy and upstream code authority are supported. |
| ADR-077 | Accepted | The new fields and lifecycle mapping inform the initial supplier load. | retain unchanged | ADR-077 | ADR-077, Decision Outcome. Workbook, Design Decisions, Migration and cutover. | The existing intake and import boundaries are sufficient. |
| ADR-078 | Accepted | Supplier lookup includes the alternate identifier. | retain unchanged | ADR-078 | ADR-078, Decision Outcome. Workbook, Design Decisions, Alternative Supplier ID. | Search remains within existing supplier access. |
| ADR-079 | Accepted | The client value Disabled maps to the existing target status Inactive. The supplier master workflows are planned for archive, with lifecycle status changes handled by the purpose-built process. | retain unchanged | ADR-079 | ADR-079, Decision Outcome. Supplier Status Updates model, Baseline and compatibility findings and initial records. Workbook, Design Decisions, Supplier Status. | This adds an import mapping and implementation boundary within the accepted lifecycle model. Reactivation is outside this review. |
| ADR-080 | Proposed | No change to supplier information requests. | retain unchanged | ADR-080 | ADR-080, Decision Outcome. | The proposal does not change campaign design. |
| ADR-081 | Proposed | No change to supplier-user account administration. | retain unchanged | ADR-081 | ADR-081, Decision Outcome. | The import status is attached to the supplier entity. |
| ADR-083 | Accepted | No change to the upstream entry point or Intelex workspace arrangement. | retain unchanged | ADR-083 | ADR-083, Decision Outcome. | The supplier profile is part of the existing Intelex workspace. |
| ADR-084 | Accepted | No change to record visibility classification. | retain unchanged | ADR-084 | ADR-084, Decision Outcome. Workbook, Design Decisions, Alternative Supplier ID. | Segment and geography describe the profile. Existing security still governs access. |
| ADR-085 | Accepted | No change to the supplier lot approval process. | retain unchanged | ADR-085 | ADR-085, Decision Outcome. | The profile change adds no lot approval behavior. |
| ADR-103 | Proposed | No change to the shared supplier-task model. | retain unchanged | ADR-103 | ADR-103, Decision Outcome. Workbook, Design Decisions, Supplier Parent Company and Supplier Facility workflows. | Archiving the two object workflows leaves the task proposal outside the change boundary. |
| Supplier profile adaptation | Not applicable | Use the existing supplier entities and shared fields, add client-specific profile data, and hand operational responsibilities to the designated roles and process workflows. | add | [ADR-141](draft-adrs/ADR-141-adapt-srm-supplier-profiles-to-the-sia-supplier-master.md) | November 30 design instructions and [target reconciliation workbook](../../outputs/supplier-srm-reconciliation-2026-11-30/Supplier%20SRM%20Field%20Reconciliation%20-%20Target%20Design.xlsx), both supplier tabs and Design Decisions. | One implementation decision covers how the client profile will be represented and operated in SRM. The upstream hierarchy, role model and lifecycle policy already have separate ADRs. |

## Change Summary

### Added

- ADR-141 proposes the target supplier profile, migration mappings, and workflow cutover boundary.

### Unchanged

- The 18 existing SRM ADRs retain their dispositions. ADR-141 supplements ADR-004, ADR-005, ADR-076, ADR-077, and ADR-079.

## Traceability and Gaps

- The November 30 design instructions are referenced by topic and the workbook by tab and row labels. No registered source identifier or formal approval record was located for this proposal.
- The workbook records 202 source records whose roles could not be determined from the parent links. The draft preserves that review requirement because identifiers and addresses must attach to the correct entity.
- Implementation still needs to confirm the tenant’s geography catalogues, dropdown validation, archive behavior for in-flight workflow instances, and the owners of the replacement workflows.
- The Supplier Profile Template and Supplier Status Updates specifications already document a difference from ADR-079 on template application at reactivation. This draft covers initial creation and the Disabled import mapping. It supplies no new decision on reactivation.
