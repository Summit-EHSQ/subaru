# Supplier Tasks Internal QA – Onboarding and Meeting generation

| Test Case ID: | QA-063 |
|---|---|
| **Title:** | Profile assignment uses stable Template |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.8, §16, ST-025, ST-052 |
| **Prerequisite(s):** | SRM administrator with active Templates and published Versions. |
| **Test Steps:** | 1. Open the Profile Task Assignment form<br>2. Inspect its Template and entity selectors |
| **Expected Result:** | The form selects a Supplier Task Template and has no Version selector or Applies to Entity Type field. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-064 |
|---|---|
| **Title:** | Unique profile and template assignment |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.8, ST-052 |
| **Prerequisite(s):** | An assignment already pairs QA Profile with QA Template. |
| **Test Steps:** | 1. Attempt to save another assignment for that same pair |
| **Expected Result:** | The duplicate assignment is rejected. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-065 |
|---|---|
| **Title:** | Parent Company receives assigned task |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §8.2, ST-010, ST-052 |
| **Prerequisite(s):** | QA Profile has one active assignment with a valid published Template Version. |
| **Test Steps:** | 1. Create a test Supplier Parent Company using QA Profile<br>2. Find Supplier Tasks for that supplier and assignment |
| **Expected Result:** | A task is generated for the Parent Company. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-066 |
|---|---|
| **Title:** | Facility receives assigned task |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §8.2, ST-010, ST-052 |
| **Prerequisite(s):** | QA Profile has one active assignment with a valid published Template Version. |
| **Test Steps:** | 1. Create a test Supplier Facility using QA Profile<br>2. Find Supplier Tasks for that supplier and assignment |
| **Expected Result:** | A task is generated for the Facility. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-067 |
|---|---|
| **Title:** | Inactive profile assignment is skipped |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.8, §8.2, ST-052 |
| **Prerequisite(s):** | QA Profile has an inactive assignment for QA Template. |
| **Test Steps:** | 1. Create a supplier using QA Profile<br>2. Query tasks for the inactive assignment and new supplier |
| **Expected Result:** | No task is generated from that assignment. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-068 |
|---|---|
| **Title:** | Profile generation uses greatest published version |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.8, §8.2, ST-025, ST-049 |
| **Prerequisite(s):** | One active Profile Task Assignment selects a Template with Versions 1 and 3. |
| **Test Steps:** | 1. Create a supplier using its Profile<br>2. Inspect the generated task's Template Version |
| **Expected Result:** | The generated task stores Version 3. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-069 |
|---|---|
| **Title:** | Later supplier generation uses newer template |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §8.2, §16, ST-008, ST-025 |
| **Prerequisite(s):** | Supplier A already has a task generated with Version 1. One active Profile assignment selects its Template. |
| **Test Steps:** | 1. Publish Version 2<br>2. Create Supplier B with the same Profile<br>3. Compare generated tasks |
| **Expected Result:** | Supplier B uses Version 2 and Supplier A retains Version 1. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-070 |
|---|---|
| **Title:** | Profile retry retains task and version |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.8, §8.2, ST-025 |
| **Prerequisite(s):** | A supplier already has a generated task with Version 1. Publish Version 2 before replaying the generation key. |
| **Test Steps:** | 1. Replay generation for the same supplier and assignment<br>2. Compare task ID, count, and stored version |
| **Expected Result:** | The retry resumes the same task with Version 1 and adds no duplicate. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-071 |
|---|---|
| **Title:** | Missing published version is recoverable |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.8, §8.2, ST-025 |
| **Prerequisite(s):** | A Profile assignment selects an active Template with no published Versions. |
| **Test Steps:** | 1. Create a supplier on that Profile<br>2. Inspect generation evidence for the assignment |
| **Expected Result:** | The missing Version is recorded as an internally visible generation exception with a safe retry key. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-072 |
|---|---|
| **Title:** | Tied greatest versions are rejected |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.8, §8.2, ST-025 |
| **Prerequisite(s):** | Approved isolated corrupt fixture contains two Versions sharing the greatest number on the assigned Template. |
| **Test Steps:** | 1. Run generation for a new supplier using that Profile<br>2. Inspect the generation result |
| **Expected Result:** | A recoverable configuration exception is surfaced rather than selecting an arbitrary Version. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-073 |
|---|---|
| **Title:** | Generation failure preserves supplier creation |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.8, §8.2, ST-010 |
| **Prerequisite(s):** | QA Profile has an invalid task assignment setup that surfaces a generation failure. |
| **Test Steps:** | 1. Create the supplier<br>2. Reopen the supplier after generation fails |
| **Expected Result:** | The supplier record remains created with its resulting lifecycle status. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-074 |
|---|---|
| **Title:** | Completeness flag is no activation gate |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §8.2, §11, ST-010 |
| **Prerequisite(s):** | An otherwise activation-eligible supplier has an incomplete task flagged Required for Completeness. |
| **Test Steps:** | 1. Apply the normal supplier activation operation<br>2. Inspect resulting lifecycle status |
| **Expected Result:** | The incomplete task does not prevent activation. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-075 |
|---|---|
| **Title:** | Meeting-created task stores exact source |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.2, §8.1, §16, ST-007, ST-055 |
| **Prerequisite(s):** | Authorized Meeting creator. Two Meetings exist for the same test supplier. |
| **Test Steps:** | 1. Create a task from one selected Meeting<br>2. Compare the task's Meeting relationship with the source Meeting ID |
| **Expected Result:** | The task references the exact Meeting used to create it. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-076 |
|---|---|
| **Title:** | Meeting supplier mismatch leaves no partial task |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §8.1, §15–16, ST-055 |
| **Prerequisite(s):** | Approved integration fixture can submit a Meeting for Supplier A with the requested task scoped to Supplier B. |
| **Test Steps:** | 1. Invoke the governed creation path with the mismatch<br>2. Search for a task created by that request |
| **Expected Result:** | Creation is rejected and no partial Supplier Task remains. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-077 |
|---|---|
| **Title:** | Meeting context is read only |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.2, §16, ST-055 |
| **Prerequisite(s):** | Existing Meeting-derived task and an authorized Internal Owner. |
| **Test Steps:** | 1. Open the task<br>2. Try to replace its Meeting with another Meeting for the same supplier |
| **Expected Result:** | Meeting cannot be edited on the task. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-078 |
|---|---|
| **Title:** | Manual task has no Meeting link |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.2, ST-055 |
| **Prerequisite(s):** | Internal Owner can create a manual Supplier Task. |
| **Test Steps:** | 1. Create a task from the normal Supplier Task form<br>2. Inspect Meeting |
| **Expected Result:** | Meeting remains null and cannot be supplied on the form. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-079 |
|---|---|
| **Title:** | Recurring task retains initial Meeting |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.2, §8.3, ST-055 |
| **Prerequisite(s):** | The Initial Task of a due recurring Obligation was created from a specific QA Meeting. |
| **Test Steps:** | 1. Generate the next occurrence<br>2. Compare the occurrence's Meeting ID with Initial Task.Meeting |
| **Expected Result:** | The occurrence references the same Meeting. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

## Coverage summary

Onboarding and Meeting generation contains 17 test cases.

Use a QA tenant and synthetic test data. Prepare each case independently using its prerequisites.

## Open questions and assumptions

Confirm the Meetings Management object identifier and historical link retention policy. Run the mismatch scenario through an approved integration fixture.

Confirm the supported way to simulate ambiguous versions safely. Normal Publish must maintain unique version numbers.
