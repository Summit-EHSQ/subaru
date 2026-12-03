# Supplier Tasks Internal QA – Migration and scope validation

| Test Case ID: | QA-176 |
|---|---|
| **Title:** | Migration preserves workflow history |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §14–15, ST-044, ST-053 |
| **Prerequisite(s):** | QA copy of a legacy task with workflow history and an approved migration procedure. |
| **Test Steps:** | 1. Record workflow actions and actors<br>2. Apply the migration<br>3. Reopen workflow history |
| **Expected Result:** | Historical workflow actions and their actors are preserved. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-177 |
|---|---|
| **Title:** | Migration converts due dates in approved timezone |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §14–15, ST-044 |
| **Prerequisite(s):** | Approved business timezone and a legacy due timestamp with different dates in UTC and that timezone. |
| **Test Steps:** | 1. Compute the date in the approved business timezone<br>2. Run the migration<br>3. Inspect the converted due field |
| **Expected Result:** | The stored Date is the calendar date in the approved business timezone. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-178 |
|---|---|
| **Title:** | Migration backfills missing Obligation |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §15, ST-051 |
| **Prerequisite(s):** | QA copy of an existing initial task without Obligation. Note its ID. |
| **Test Steps:** | 1. Run migration<br>2. Query obligations by Initial Task<br>3. Reopen the task |
| **Expected Result:** | One Obligation references the original task and the task links to it. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-179 |
|---|---|
| **Title:** | Existing versions retain their numbers |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §15, ST-050 |
| **Prerequisite(s):** | QA copy of Template Versions with known numbers, including a gap. |
| **Test Steps:** | 1. Record existing Version Numbers<br>2. Apply migration<br>3. Inspect the Versions grid |
| **Expected Result:** | Existing Version Numbers are unchanged. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-180 |
|---|---|
| **Title:** | Unproven Meeting link is not reconstructed |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §15, ST-055 |
| **Prerequisite(s):** | Legacy task has no authoritative Meeting source. |
| **Test Steps:** | 1. Run migration<br>2. Inspect the historical task's Meeting field |
| **Expected Result:** | No Meeting is inferred for the task. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-181 |
|---|---|
| **Title:** | Supplier Surveys design owns its workflow |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §1, §4, §14, §16, ST-002, ST-046 |
| **Prerequisite(s):** | Reviewer can access the Supplier Tasks and Supplier Surveys specifications. |
| **Test Steps:** | 1. Inspect the object model, workflow, permissions, reporting, and acceptance sections of the Supplier Tasks specification |
| **Expected Result:** | These sections define Supplier Tasks and reference shared dependencies without defining the Supplier Survey object or workflow. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

## Coverage summary

Migration and scope validation contains 6 test cases.

Use a QA tenant and synthetic test data. Prepare each case independently using its prerequisites.

## Open questions and assumptions

Run migration cases if the test environment contains earlier target configuration. Confirm the approved business timezone and mappings before rehearsing conversion.
