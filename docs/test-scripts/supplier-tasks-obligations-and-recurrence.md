# Supplier Tasks Internal QA – Obligations and recurrence

| Test Case ID: | QA-044 |
|---|---|
| **Title:** | One Time task hides recurrence setup |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.2–7.3, ST-045 |
| **Prerequisite(s):** | An Internal Owner can create a manual task. |
| **Test Steps:** | 1. Select One Time on the new task |
| **Expected Result:** | Task recurrence fields are hidden and unavailable. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-045 |
|---|---|
| **Title:** | Recurring task requires Recurrence Definition |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.2–7.3, ST-045 |
| **Prerequisite(s):** | Draft Recurring task with all other required setup inputs. |
| **Test Steps:** | 1. Leave Recurrence Definition blank<br>2. Attempt to save or issue using the configured setup form |
| **Expected Result:** | The visible Recurrence Definition is mandatory for recurring work. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-046 |
|---|---|
| **Title:** | Recurring selector excludes inactive and reserved definitions |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.2, ST-045 |
| **Prerequisite(s):** | Active Weekly, inactive QA Daily, and the reserved active One Time Recurrence Definitions exist. |
| **Test Steps:** | 1. Open Recurrence Definition on a Recurring task |
| **Expected Result:** | Weekly is selectable. Inactive QA Daily and reserved One Time are unavailable. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-047 |
|---|---|
| **Title:** | One Time obligation created on initial save |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.2, §7.7, §16, ST-051 |
| **Prerequisite(s):** | New valid One Time task. Use a unique task name. |
| **Test Steps:** | 1. Save the task without issuing it<br>2. Inspect Task.Obligation and query obligations by Initial Task |
| **Expected Result:** | Exactly one Obligation exists for the new task and the task links to it. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-048 |
|---|---|
| **Title:** | One Time obligation uses reserved recurrence |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.7, ST-051 |
| **Prerequisite(s):** | New valid One Time task and the active shared One Time Recurrence Definition. |
| **Test Steps:** | 1. Save the task<br>2. Read the linked Obligation's Recurrence Definition |
| **Expected Result:** | The obligation references the shared active One Time record. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-049 |
|---|---|
| **Title:** | One Time obligation has no next occurrence |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.7, ST-051 |
| **Prerequisite(s):** | Saved One Time task with its linked Obligation. |
| **Test Steps:** | 1. Issue the task<br>2. Inspect Next Occurrence At on the Obligation |
| **Expected Result:** | Next Occurrence At remains empty. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-050 |
|---|---|
| **Title:** | Scheduler skips One Time obligations |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.7, §8.3, ST-051 |
| **Prerequisite(s):** | Issued One Time task and its linked Obligation. |
| **Test Steps:** | 1. Run the normal recurrence scheduler<br>2. Query Supplier Tasks for that Obligation |
| **Expected Result:** | The scheduler creates no later Supplier Task for the One Time obligation. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-051 |
|---|---|
| **Title:** | Recurring obligation copies selected definition |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.7, §16, ST-051 |
| **Prerequisite(s):** | New valid Recurring task with an active Weekly definition. |
| **Test Steps:** | 1. Save the initial task<br>2. Read Recurrence Definition on the linked Obligation |
| **Expected Result:** | The Obligation stores the selected Weekly definition. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-052 |
|---|---|
| **Title:** | Initial task link exists before issue |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.7, §8.1, ST-051 |
| **Prerequisite(s):** | New valid Recurring task in the standard task form. |
| **Test Steps:** | 1. Save without issuing<br>2. Open the linked Obligation<br>3. Read its Initial Task |
| **Expected Result:** | Initial Task is the saved Supplier Task. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-053 |
|---|---|
| **Title:** | Initial-save retry reuses obligation |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.7, §14, ST-051 |
| **Prerequisite(s):** | Initial save completed for a unique task. An approved retry entry point is available. |
| **Test Steps:** | 1. Replay the create handler for the same task<br>2. Count Obligation records with that Initial Task |
| **Expected Result:** | There is still exactly one Obligation for the Initial Task. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-054 |
|---|---|
| **Title:** | Issue finalizes recurring schedule |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §8.3, §9.3 ST-A03, ST-020 |
| **Prerequisite(s):** | Saved and linked recurring draft with a valid frequency and eligible supplier. Record the approved fixture's next due occurrence. |
| **Test Steps:** | 1. Issue the initial task<br>2. Inspect Next Occurrence At |
| **Expected Result:** | Next Occurrence At equals the next occurrence for the finalized schedule. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-055 |
|---|---|
| **Title:** | Later occurrence is a separate task |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §2, §7.7, §8.3, ST-020 |
| **Prerequisite(s):** | An active Obligation is due within its effective bounds. Its Initial Task is completed. |
| **Test Steps:** | 1. Run the scheduler<br>2. Compare the resulting occurrence and Initial Task record IDs |
| **Expected Result:** | A new Supplier Task represents the later occurrence. The completed Initial Task is not reused. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-056 |
|---|---|
| **Title:** | Generated occurrence reuses obligation |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.7, §8.3, ST-051 |
| **Prerequisite(s):** | An active Recurring Obligation is due, and its Initial Task and Obligation IDs are recorded. |
| **Test Steps:** | 1. Run the scheduler<br>2. Inspect the generated task's Obligation and that Obligation's Initial Task |
| **Expected Result:** | The new task references the existing Obligation, whose Initial Task is unchanged. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-057 |
|---|---|
| **Title:** | Concurrent generation for one occurrence is idempotent |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.7, §8.3, §14, ST-020, ST-051 |
| **Prerequisite(s):** | A due recurring fixture and concurrent retry tooling approved for test. Record the scheduled occurrence. |
| **Test Steps:** | 1. Submit two generation attempts for the same Obligation and occurrence<br>2. Query tasks for that occurrence |
| **Expected Result:** | Exactly one task exists for the occurrence. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-058 |
|---|---|
| **Title:** | Schedule advances only after durable creation |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §8.3, ST-051 |
| **Prerequisite(s):** | A due recurring fixture and an approved simulation of a task-save failure. |
| **Test Steps:** | 1. Record Next Occurrence At<br>2. Trigger generation with the save failure<br>3. Reopen the Obligation |
| **Expected Result:** | Next Occurrence At still points to the outstanding occurrence. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-059 |
|---|---|
| **Title:** | Inactive obligation stops future generation |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.7, §8.3, ST-020 |
| **Prerequisite(s):** | A due recurring Obligation with earlier issued work. |
| **Test Steps:** | 1. Set Active to No<br>2. Run the scheduler<br>3. Count tasks for the due occurrence |
| **Expected Result:** | No new occurrence is created for the inactive Obligation. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-060 |
|---|---|
| **Title:** | Future occurrence reflects series edit |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.7, §8.3, ST-020 |
| **Prerequisite(s):** | A recurring series has an issued occurrence and an active eligible role. Prepare an approved positive Response Days Override. |
| **Test Steps:** | 1. Record the issued task's Due Date<br>2. Set the override through approved series controls<br>3. Generate a later occurrence |
| **Expected Result:** | The later occurrence uses the override and the issued occurrence retains its Due Date. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-061 |
|---|---|
| **Title:** | Recurrence failure uses native diagnostics |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.7, §8.3, ST-051, ST-053 |
| **Prerequisite(s):** | A due recurring fixture and approved injected generation failure. |
| **Test Steps:** | 1. Trigger recurrence generation<br>2. Find execution evidence for the failed occurrence |
| **Expected Result:** | Native Action Handler, workflow, or execution logs identify the failed generation. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-062 |
|---|---|
| **Title:** | Generation Exception field is absent |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.7, §14, ST-051 |
| **Prerequisite(s):** | SRM administrator with metadata access. |
| **Test Steps:** | 1. Inspect Supplier Task Obligation fields |
| **Expected Result:** | No Generation Exception field is configured. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

## Coverage summary

Obligations and recurrence contains 19 test cases.

Use a QA tenant and synthetic test data. Prepare each case independently using its prerequisites.

## Open questions and assumptions

Confirm the Recurrence End On versus Recurrence End At naming discrepancy and Date-to-Datetime boundary semantics in §7.2 and §7.7. Use an approved recurrence fixture for the scheduler checks.
