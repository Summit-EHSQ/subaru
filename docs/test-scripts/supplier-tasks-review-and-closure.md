# Supplier Tasks Internal QA – Review, due date, and terminal actions

| Test Case ID: | QA-097 |
|---|---|
| **Title:** | Review approval completes task |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §9.3 ST-A08, ST-006 |
| **Prerequisite(s):** | Task in Review with a frozen valid submission and eligible current exact-Supplier Review Role member. |
| **Test Steps:** | 1. As that reviewer select Approve<br>2. Check resulting stage |
| **Expected Result:** | The task enters Completed. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-098 |
|---|---|
| **Title:** | Approval records completion timestamp |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.1, §9.3 ST-A08, ST-044 |
| **Prerequisite(s):** | Valid task in Review. Record a server-time window enclosing approval. |
| **Test Steps:** | 1. Approve as the eligible reviewer<br>2. Inspect Date / Time Completed |
| **Expected Result:** | Completion stores the timezone-enabled date/time of approval. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-099 |
|---|---|
| **Title:** | Approval records reviewer as completed by |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.1, §9.3 ST-A08, ST-012 |
| **Prerequisite(s):** | Valid task in Review and eligible QA reviewer. |
| **Test Steps:** | 1. Approve<br>2. Inspect Completed By |
| **Expected Result:** | Completed By identifies the authenticated reviewer. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-100 |
|---|---|
| **Title:** | Return requires reason |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §9.3 ST-A09, ST-054 |
| **Prerequisite(s):** | Task in Review and eligible current reviewer. |
| **Test Steps:** | 1. Select Return and leave the reason blank<br>2. Try to confirm the action |
| **Expected Result:** | Return is blocked and the task remains in Review. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-101 |
|---|---|
| **Title:** | Return sends task to Assigned |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §9.3 ST-A09, ST-006 |
| **Prerequisite(s):** | Task in Review and eligible current reviewer. |
| **Test Steps:** | 1. Select Return with reason “Clarify the inspection response.”<br>2. Inspect the resulting stage |
| **Expected Result:** | The task returns to Assigned. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-102 |
|---|---|
| **Title:** | Return preserves Due Date |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §9.3 ST-A09, §16, ST-054 |
| **Prerequisite(s):** | Task in Review with known Due Date. No extension will be requested. |
| **Test Steps:** | 1. Return the task with a valid reason<br>2. Compare Due Date with the value before Return |
| **Expected Result:** | Due Date is unchanged. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-103 |
|---|---|
| **Title:** | Extend Due updates the current date |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §9.3 ST-A06, ST-044 |
| **Prerequisite(s):** | Assigned task with an explicit future Due Date and an authorized Internal Owner. |
| **Test Steps:** | 1. Extend Due to a later allowed date with a reason<br>2. Reopen the task |
| **Expected Result:** | Due Date shows the entered later date. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-104 |
|---|---|
| **Title:** | Extend Due preserves the original date |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.1, §9.3 ST-A06, ST-044 |
| **Prerequisite(s):** | Assigned task with known Original Due Date and an authorized Internal Owner. |
| **Test Steps:** | 1. Apply a valid extension with a reason<br>2. Reopen the task |
| **Expected Result:** | Original Due Date retains the original value. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-105 |
|---|---|
| **Title:** | Extend Due rejects a shorter deadline |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §9.3 ST-A06, ST-044 |
| **Prerequisite(s):** | Assigned task has a future Due Date. Internal Owner has a proposed date later than today but earlier than the current Due Date. |
| **Test Steps:** | 1. Attempt Extend Due using the earlier proposed date and a reason |
| **Expected Result:** | The extension is rejected and current Due Date remains unchanged. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-106 |
|---|---|
| **Title:** | Extend Due requires reason |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §9.3 ST-A06, ST-044 |
| **Prerequisite(s):** | Assigned task has a known Due Date and Internal Owner can extend. |
| **Test Steps:** | 1. Enter a valid later date and leave the reason empty<br>2. Attempt Extend Due |
| **Expected Result:** | Due Date does not change without a reason. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-107 |
|---|---|
| **Title:** | Due-date audit captures prior and new values |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §9.3 ST-A06, §16, ST-053 |
| **Prerequisite(s):** | Assigned task has a known original current Due Date and audit access is available. |
| **Test Steps:** | 1. Apply a valid extension<br>2. Open the native object audit entry |
| **Expected Result:** | The entry identifies the prior and new Date-only values. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-108 |
|---|---|
| **Title:** | Overdue unsubmitted work closes without response |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §9.3 ST-A07 |
| **Prerequisite(s):** | Assigned task is overdue by an explicit past date and has no submission. Sign in as Internal Owner. |
| **Test Steps:** | 1. Select Close No Response with a reason<br>2. Inspect resulting stage |
| **Expected Result:** | The task is Closed No Response. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-109 |
|---|---|
| **Title:** | Current work cannot close without response |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §9.3 ST-A07 |
| **Prerequisite(s):** | Assigned task is due today and has no submission. Sign in as Internal Owner. |
| **Test Steps:** | 1. Attempt Close No Response with a reason |
| **Expected Result:** | The action is blocked because the task is not overdue. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-110 |
|---|---|
| **Title:** | Submitted work cannot close without response |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §9.3 ST-A07 |
| **Prerequisite(s):** | Past-due task was submitted for Review and returned to Assigned. Audit confirms a valid prior submission. |
| **Test Steps:** | 1. Try Close No Response with a reason as Internal Owner |
| **Expected Result:** | The action is blocked because a submission exists. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-111 |
|---|---|
| **Title:** | Draft cancellation requires reason |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §9.3 ST-A02 |
| **Prerequisite(s):** | Internal Owner with a valid manual Draft. |
| **Test Steps:** | 1. Attempt Cancel with an empty reason |
| **Expected Result:** | Cancellation is blocked and the task remains in Draft. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-112 |
|---|---|
| **Title:** | Internal Owner can cancel issued work |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §9.3 ST-A11 |
| **Prerequisite(s):** | Assigned task and authorized Internal Owner. |
| **Test Steps:** | 1. Select Cancel and enter “QA request superseded.”<br>2. Inspect stage |
| **Expected Result:** | The task enters Cancelled. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-113 |
|---|---|
| **Title:** | Capability policy withdraws an ineligible task |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §9.3 ST-A12, §16, ST-015 |
| **Prerequisite(s):** | Assigned task and an approved capability transition that explicitly requires withdrawal. |
| **Test Steps:** | 1. Apply the approved capability transition<br>2. Open the task through an authorized internal view |
| **Expected Result:** | The record remains available with stage Withdrawn. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

## Coverage summary

Review, due date, and terminal actions contains 17 test cases.

Use a QA tenant and synthetic test data. Prepare each case independently using its prerequisites.

## Open questions and assumptions

Confirm whether Request Due-Date Change ships and who approves it before testing that action. Confirm the due-date calculation convention and no-due-date exceptions.

Use the approved capability policy for the withdrawal case. The unresolved continuation policy for other status changes needs its own expected results once approved.
