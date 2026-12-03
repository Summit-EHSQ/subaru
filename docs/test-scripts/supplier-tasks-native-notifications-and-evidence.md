# Supplier Tasks Internal QA – Notifications, reminders, and audit

| Test Case ID: | QA-162 |
|---|---|
| **Title:** | Legacy reminder and event objects are absent |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.9, §14, ST-053 |
| **Prerequisite(s):** | SRM administrator with metadata access. |
| **Test Steps:** | 1. Inspect task-related objects and relationships for Supplier Task Reminder Rule and Supplier Task Event |
| **Expected Result:** | Neither deprecated business object nor its task relationships are configured. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-163 |
|---|---|
| **Title:** | Assignment triggers notice after Assigned |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §9.4 ST-N1, ST-003 |
| **Prerequisite(s):** | Use valid Draft task and one eligible Assigned Role member with a QA inbox. |
| **Test Steps:** | 1. Issue the task<br>2. Compare notification log time with the Assigned workflow transition |
| **Expected Result:** | Assignment notice goes to the eligible member after assignment succeeds. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-164 |
|---|---|
| **Title:** | Review submission notifies current reviewer |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §9.4 ST-N2, ST-006 |
| **Prerequisite(s):** | Review-required task and one eligible Review Role member with a QA inbox. |
| **Test Steps:** | 1. Submit all required inputs as the eligible supplier actor<br>2. Inspect notification evidence |
| **Expected Result:** | The review notice targets the current eligible reviewer after entry to Review. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-165 |
|---|---|
| **Title:** | Return notifies supplier role |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §9.4 ST-N3, ST-054 |
| **Prerequisite(s):** | Review task with one eligible Assigned Role member and QA inbox. |
| **Test Steps:** | 1. Return with valid reason<br>2. Inspect notification evidence |
| **Expected Result:** | A return notice targets the eligible Assigned Role member after transition to Assigned. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-166 |
|---|---|
| **Title:** | Completion notifies Internal Owner |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §9.4 ST-N4, ST-003 |
| **Prerequisite(s):** | No-review task with valid completion data and QA Internal Owner. |
| **Test Steps:** | 1. Submit successfully<br>2. Inspect notification evidence |
| **Expected Result:** | The Internal Owner receives a completion notice after terminal completion. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-167 |
|---|---|
| **Title:** | Exception notifies Internal Owner |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §9.4 ST-N5, ST-013 |
| **Prerequisite(s):** | A draft fixture has a known role-resolution failure and an Internal Owner with a QA inbox. |
| **Test Steps:** | 1. Issue and allow preparation to fail<br>2. Inspect notification evidence |
| **Expected Result:** | The Internal Owner receives an exception notice on entry to Exception. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-168 |
|---|---|
| **Title:** | Issued closure triggers closure notice |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §9.4 ST-N6, ST-053 |
| **Prerequisite(s):** | Issued task has one eligible current Assigned Role member and a QA Internal Owner. |
| **Test Steps:** | 1. Cancel with reason<br>2. Inspect notification evidence |
| **Expected Result:** | A closure notice is recorded for the current Assigned Role member and Internal Owner. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-169 |
|---|---|
| **Title:** | Due extension triggers date-change notice |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §9.3 ST-A06, §9.4 ST-N8, ST-053 |
| **Prerequisite(s):** | Issued Assigned task with one eligible supplier role member and valid later due date. |
| **Test Steps:** | 1. Extend Due with reason<br>2. Check the native notification log after reopen |
| **Expected Result:** | A date-change notice targets the current Assigned Role member after the updated Due Date has persisted. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-170 |
|---|---|
| **Title:** | Due extension recalculates native reminder |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.9, §9.3 ST-A06, §9.4 ST-N9, ST-053 |
| **Prerequisite(s):** | Assigned task has a native reminder derived from Due Date and an approved QA cadence. |
| **Test Steps:** | 1. Record the expected reminder date<br>2. Extend Due with a reason<br>3. Inspect the next scheduled or emitted reminder |
| **Expected Result:** | Reminder timing is recalculated from the new Due Date using the configured cadence. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-171 |
|---|---|
| **Title:** | Terminal task stops native reminders |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.9, §9.4 ST-N9, ST-053 |
| **Prerequisite(s):** | Assigned task has a scheduled native reminder that has not yet fired. |
| **Test Steps:** | 1. Cancel it with a reason<br>2. Allow the original reminder window to pass |
| **Expected Result:** | No reminder is sent after the task becomes terminal. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-172 |
|---|---|
| **Title:** | Native reminder resolves current eligible member |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.9, §9.4 ST-N9, ST-053 |
| **Prerequisite(s):** | Open task has one current eligible Assigned Role member. An eligible replacement with a QA inbox is available. |
| **Test Steps:** | 1. Replace the original member before its reminder window<br>2. Allow the reminder to run<br>3. Inspect the logged recipients |
| **Expected Result:** | The current eligible replacement receives the reminder. The departed member does not. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-173 |
|---|---|
| **Title:** | First successful Exception retry issues once |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §9.3 ST-A10, §9.4 ST-N1, ST-053 |
| **Prerequisite(s):** | An unissued task has a recoverable Exception and one QA supplier recipient. |
| **Test Steps:** | 1. Correct the cause<br>2. Retry successfully<br>3. Replay the same retry and inspect delivery evidence |
| **Expected Result:** | Only the first successful issue generates the assignment notice to that recipient. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-174 |
|---|---|
| **Title:** | Native history retains individual actor |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §2, §9.3, §14, ST-012, ST-053 |
| **Prerequisite(s):** | Task has a recorded supplier action by QA Actor A. QA Actor B later replaces that person in the role. |
| **Test Steps:** | 1. Change role membership<br>2. Inspect the earlier workflow action entry |
| **Expected Result:** | Native workflow history still identifies QA Actor A as the actor of the earlier action. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-175 |
|---|---|
| **Title:** | Delivery failure stays distinct from completion |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §11, ST-053 |
| **Prerequisite(s):** | Assigned task and a QA delivery failure simulated through an approved test mailbox or harness. |
| **Test Steps:** | 1. Trigger the notice<br>2. Check delivery failure reporting and the task's completion status |
| **Expected Result:** | The failed send is visible in delivery reporting and the task is not counted as completed. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

## Coverage summary

Notifications, reminders, and audit contains 14 test cases.

Use a QA tenant and synthetic test data. Prepare each case independently using its prerequisites.

## Open questions and assumptions

Confirm final templates, recipient multiplicity, delivery retries, and cadence. Tests use one eligible recipient per role where practical, approved test mailboxes, and tenant-configured timing. Due-date request notifications depend on release scope.
