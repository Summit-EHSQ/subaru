# Supplier Tasks Internal QA – Task model and setup

| Test Case ID: | QA-001 |
|---|---|
| **Title:** | Direct task inheritance |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §5.1, §7.1, ST-001 |
| **Prerequisite(s):** | SRM administrator with object metadata access. |
| **Test Steps:** | 1. Open Supplier Task object metadata<br>2. Inspect the direct parent |
| **Expected Result:** | The direct parent is Abstract Supplier Task. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-002 |
|---|---|
| **Title:** | Single declaration of common fields |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §2, §7.1, ST-001 |
| **Prerequisite(s):** | SRM administrator with object metadata access. |
| **Test Steps:** | 1. Compare field ownership on Abstract Supplier Task and Supplier Task for Supplier, Name, Assigned Role, and Due Date |
| **Expected Result:** | The fields are declared once on Abstract Supplier Task and inherited by Supplier Task. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-003 |
|---|---|
| **Title:** | Workflow object ownership |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.1, §9.1, ST-002 |
| **Prerequisite(s):** | SRM administrator with workflow configuration access. |
| **Test Steps:** | 1. Open the Supplier Task workflow definition<br>2. Inspect the workflow's configured object |
| **Expected Result:** | The workflow runs on concrete Supplier Task. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-004 |
|---|---|
| **Title:** | Removed Supplier Task fields |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.1, §12, §16, ST-044, ST-045, ST-047 |
| **Prerequisite(s):** | SRM administrator with access to local and inherited fields. |
| **Test Steps:** | 1. Inspect Supplier Task and Abstract Supplier Task for Origin Type, Origin Display, Source Application, Source Record Key, Source Record URL, Configuration Snapshot, Snapshot Schema Version, State, Schedule Generation, Exception Resume State, Exception Result Reason or Exception Reason, Workflow, Occurrence Number, Period Start, and Period End |
| **Expected Result:** | None of the listed fields is configured on either object. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-005 |
|---|---|
| **Title:** | Date field types |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.1, §16, ST-044 |
| **Prerequisite(s):** | SRM administrator with object metadata access. |
| **Test Steps:** | 1. Inspect Original Due Date and Due Date field definitions |
| **Expected Result:** | Both fields are Date. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-006 |
|---|---|
| **Title:** | Submission and completion timestamp types |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.1, §16, ST-044 |
| **Prerequisite(s):** | SRM administrator with object metadata access. |
| **Test Steps:** | 1. Inspect Date / Time Submitted and Date / Time Completed field definitions |
| **Expected Result:** | Both fields store date/time with timezone enabled. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-007 |
|---|---|
| **Title:** | Required task name |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.1 |
| **Prerequisite(s):** | Internal Owner with a new manual task and all other required inputs. |
| **Test Steps:** | 1. Leave Name blank<br>2. Save the task |
| **Expected Result:** | The task cannot be saved without Name. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-008 |
|---|---|
| **Title:** | Maximum task name length |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.1 |
| **Prerequisite(s):** | Internal Owner with a new manual task and all other required inputs. Prepare strings of 255 and 256 ASCII characters. |
| **Test Steps:** | 1. Try saving the 256-character name<br>2. Replace it with the 255-character name and save |
| **Expected Result:** | The first value cannot persist at 256 characters. The 255-character value saves in full. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-009 |
|---|---|
| **Title:** | Supplier is required |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.1, ST-004 |
| **Prerequisite(s):** | Internal Owner with a new manual task and all other required inputs. |
| **Test Steps:** | 1. Leave Supplier blank<br>2. Save the task |
| **Expected Result:** | The task cannot be saved without Supplier. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-010 |
|---|---|
| **Title:** | Supplier locks after workflow starts |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.1, ST-014 |
| **Prerequisite(s):** | An issued Supplier Task linked to a QA Facility. Sign in as Internal Owner. |
| **Test Steps:** | 1. Open the issued task<br>2. Check whether Supplier can be replaced |
| **Expected Result:** | Supplier is read only. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-011 |
|---|---|
| **Title:** | Drawing requires Part |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.2, ST-007 |
| **Prerequisite(s):** | Internal Owner in a tenant with the governed Part and Drawing fixtures configured. |
| **Test Steps:** | 1. Leave Part blank on a new task<br>2. Attempt to associate a Drawing |
| **Expected Result:** | A Drawing cannot be saved without a Part. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-012 |
|---|---|
| **Title:** | Drawing must belong to Part |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.2, ST-007 |
| **Prerequisite(s):** | QA Part A and QA Part B exist, each with a distinct Drawing. |
| **Test Steps:** | 1. Set Part to QA Part A<br>2. Attempt to associate the Drawing for QA Part B |
| **Expected Result:** | The task cannot save the mismatched Drawing. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-013 |
|---|---|
| **Title:** | Active Schedule Type choices |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.2–7.3, ST-045 |
| **Prerequisite(s):** | Active One Time at Sort 1 and Recurring at Sort 2. A third schedule type is inactive. |
| **Test Steps:** | 1. Open Schedule Type on a new Supplier Task |
| **Expected Result:** | One Time appears before Recurring and the inactive entry is unavailable for selection. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-014 |
|---|---|
| **Title:** | Templated completion control defaults |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.2, ST-045 |
| **Prerequisite(s):** | A published Template Version has Note Required = Yes, File Upload Required = No, Review Required = Yes. |
| **Test Steps:** | 1. Select the Template Version on a new Supplier Task<br>2. Read the three completion control values |
| **Expected Result:** | The three controls show Yes, No, and Yes respectively. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-015 |
|---|---|
| **Title:** | Templated completion controls are read only |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.2, ST-045 |
| **Prerequisite(s):** | A Draft Supplier Task has a Template Version. |
| **Test Steps:** | 1. Open the task as Internal Owner<br>2. Attempt to edit each completion flag |
| **Expected Result:** | Each flag is read only. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-016 |
|---|---|
| **Title:** | Ad hoc completion controls are editable |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.2, ST-045 |
| **Prerequisite(s):** | A valid Draft Supplier Task has no Template Version. |
| **Test Steps:** | 1. Change Note Required, File Upload Required, and Review Required during setup<br>2. Save and reopen the draft |
| **Expected Result:** | The entered flag values persist. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-017 |
|---|---|
| **Title:** | Ad hoc task cannot select a checklist |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.2, ST-005 |
| **Prerequisite(s):** | An Internal Owner can create a manual ad hoc task. |
| **Test Steps:** | 1. Open a Draft task without Template Version<br>2. Inspect the checklist area and available selectors |
| **Expected Result:** | Checklist Version is empty, hidden, and unavailable for direct selection. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-018 |
|---|---|
| **Title:** | Completion control required for issue |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.2, §9.3 ST-A01, ST-005 |
| **Prerequisite(s):** | A valid Draft ad hoc task has Note Required and File Upload Required both set to No. |
| **Test Steps:** | 1. Select Issue |
| **Expected Result:** | The task is blocked from issue because no completion control is enabled. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-019 |
|---|---|
| **Title:** | Issued instructions are frozen |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.1, ST-008 |
| **Prerequisite(s):** | An issued task has Instructions Snapshot “Upload the QA calibration note.” |
| **Test Steps:** | 1. Open the issued task as Internal Owner<br>2. Attempt to alter the issued instructions |
| **Expected Result:** | The stored Instructions Snapshot remains unchanged. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

## Coverage summary

Task model and setup contains 19 test cases.

Use a QA tenant and synthetic test data. Prepare each case independently using its prerequisites.

## Open questions and assumptions

Confirm the canonical Drawing target and the approved no-due-date configuration. The tests use the agreed test-tenant fixtures where those dependencies apply.
