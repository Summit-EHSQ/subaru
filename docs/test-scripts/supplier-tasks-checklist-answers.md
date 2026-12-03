# Supplier Tasks Internal QA – Checklist answers and corrections

| Test Case ID: | QA-114 |
|---|---|
| **Title:** | Text answer persists in the matching field |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.9, §16, ST-024 |
| **Prerequisite(s):** | Assigned task and a published Text question. |
| **Test Steps:** | 1. Enter “Calibration confirmed” and save the answer<br>2. Inspect the answer record |
| **Expected Result:** | Answer - Text stores the response and other answer mechanisms are empty. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-115 |
|---|---|
| **Title:** | Float zero counts as supplied |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.9, ST-024 |
| **Prerequisite(s):** | Assigned task with a required Float question whose configured range includes zero. Other controls are satisfied. |
| **Test Steps:** | 1. Set the answer to 0<br>2. Submit the task |
| **Expected Result:** | Zero satisfies the required Float answer. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-116 |
|---|---|
| **Title:** | Float outside configured limits is rejected |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.9, ST-024 |
| **Prerequisite(s):** | Assigned task with a Float question whose configured minimum is 0 and maximum is 10. |
| **Test Steps:** | 1. Enter 11<br>2. Attempt to save or submit the answer |
| **Expected Result:** | The answer is rejected for exceeding the configured maximum. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-117 |
|---|---|
| **Title:** | No counts as a supplied Boolean |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.9 |
| **Prerequisite(s):** | Assigned task with a required Yes/No question and all other controls satisfied. |
| **Test Steps:** | 1. Enter No<br>2. Submit the task |
| **Expected Result:** | No satisfies the required Yes/No answer. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-118 |
|---|---|
| **Title:** | File answer uses matching field |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.9, §16, ST-024 |
| **Prerequisite(s):** | Assigned task with a File question and an approved harmless QA file. |
| **Test Steps:** | 1. Upload the fixture through the File question<br>2. Inspect the answer record |
| **Expected Result:** | Answer - File stores the file and other answer mechanisms are empty. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-119 |
|---|---|
| **Title:** | Date answer uses matching field |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.9, §16, ST-024 |
| **Prerequisite(s):** | Assigned task with a Date question. |
| **Test Steps:** | 1. Enter 2026-10-14 and save<br>2. Inspect the answer record |
| **Expected Result:** | Answer - Date stores 2026-10-14 and other answer mechanisms are empty. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-120 |
|---|---|
| **Title:** | Single choice uses Answer - Choice |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.9, §16, ST-024 |
| **Prerequisite(s):** | Assigned task with a published Choice question and eligible QA choice. |
| **Test Steps:** | 1. Select one allowed published choice<br>2. Inspect the stored answer relationships |
| **Expected Result:** | Answer - Choice holds the selected published choice and Answer - Choices is empty. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-121 |
|---|---|
| **Title:** | Multiple choice uses Answer - Choices |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.9, §16, ST-024 |
| **Prerequisite(s):** | Assigned task with a published Choices question and two eligible QA choices. |
| **Test Steps:** | 1. Select both allowed published choices<br>2. Inspect the stored relationships |
| **Expected Result:** | Answer - Choices holds both choices and Answer - Choice is empty. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-122 |
|---|---|
| **Title:** | Wrong question choice is rejected |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.9, §9.3 ST-A04, ST-024 |
| **Prerequisite(s):** | Two published Question Versions have distinct choices. Use approved test tooling for out-of-list data. |
| **Test Steps:** | 1. Attempt to save or submit a choice from the other Question Version |
| **Expected Result:** | The incompatible choice does not persist as a valid answer. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-123 |
|---|---|
| **Title:** | Duplicate multiple-choice links are prevented |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.9, §14, ST-024 |
| **Prerequisite(s):** | Assigned task with a Choices answer already linked to one published choice. |
| **Test Steps:** | 1. Try adding the same choice relationship again through the supported test path<br>2. Inspect the relationship links |
| **Expected Result:** | The answer has one link for that published choice. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-124 |
|---|---|
| **Title:** | Incompatible answer field blocks submission |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.9, §9.3 ST-A04, ST-024 |
| **Prerequisite(s):** | Approved QA fixture contains a valid Text answer and an incompatible populated Float field for the same question. |
| **Test Steps:** | 1. As eligible actor select Submit |
| **Expected Result:** | An incompatible-answer validation appears and the task remains Assigned. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-125 |
|---|---|
| **Title:** | Answer uniqueness per work item and question |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.9, ST-054 |
| **Prerequisite(s):** | An answer record exists for a known Work Item and Question Version. |
| **Test Steps:** | 1. Attempt to create a second answer for that same pair through the approved test path |
| **Expected Result:** | Only one answer record exists for the pair. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-126 |
|---|---|
| **Title:** | Text answer is stamped on update |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.9, §14, ST-037 |
| **Prerequisite(s):** | Assigned item with existing Text answer. A second eligible actor and a measured server-time window are available. |
| **Test Steps:** | 1. Update the answer as the second actor<br>2. Read Responded By and Responded At |
| **Expected Result:** | Both fields reflect the authenticated updater and timezone-enabled update timestamp. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-127 |
|---|---|
| **Title:** | Single-choice update triggers answer stamp |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.9, §14, ST-037 |
| **Prerequisite(s):** | Existing Assigned Choice answer, two valid choices, and an eligible actor who differs from the prior updater. |
| **Test Steps:** | 1. Replace the selected choice<br>2. Inspect Responded By and Responded At |
| **Expected Result:** | The recorded actor and timestamp reflect this choice update. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-128 |
|---|---|
| **Title:** | Multiple-choice relationship update triggers stamp |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.9, §14, ST-037 |
| **Prerequisite(s):** | Existing Assigned Choices answer and an eligible actor who differs from the prior updater. |
| **Test Steps:** | 1. Add a second valid choice without changing other answer fields<br>2. Inspect Responded By and Responded At |
| **Expected Result:** | The recorded actor and timestamp reflect the relationship update. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-129 |
|---|---|
| **Title:** | Metadata-only update does not restamp |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.9, §14, ST-037 |
| **Prerequisite(s):** | Existing answer already stamped. Use an approved metadata-only update path that leaves all Answer - fields and relationships unchanged. |
| **Test Steps:** | 1. Record Responded By and Responded At<br>2. Apply the metadata update<br>3. Inspect both values |
| **Expected Result:** | The response stamp remains unchanged. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-130 |
|---|---|
| **Title:** | Review locks supplier answer editing |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.9, §10, ST-054 |
| **Prerequisite(s):** | Reviewed task in Review, with a submitted answer and eligible supplier actor who can view the task. |
| **Test Steps:** | 1. As the supplier actor attempt to edit the submitted answer |
| **Expected Result:** | The submitted answer is read only in Review. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-131 |
|---|---|
| **Title:** | Return reopens the same answer records |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.9, §9.3 ST-A09, ST-054 |
| **Prerequisite(s):** | Task is in Review and answer record IDs have been recorded. |
| **Test Steps:** | 1. Return with a reason<br>2. As the eligible supplier actor open the checklist |
| **Expected Result:** | The same answer records are editable and no replacement correction set exists. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-132 |
|---|---|
| **Title:** | Correction preserves previous value in audit |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.9, §14, ST-054 |
| **Prerequisite(s):** | Task has returned from Review and a previously submitted answer is on record. |
| **Test Steps:** | 1. Edit that same answer<br>2. Read its native object audit |
| **Expected Result:** | The audit retains the prior submitted value. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-133 |
|---|---|
| **Title:** | Retired response field is absent |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.9, §14, ST-054 |
| **Prerequisite(s):** | SRM administrator with answer metadata access. |
| **Test Steps:** | 1. Inspect Supplier Question Answer fields |
| **Expected Result:** | No Response Iteration field exists. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

## Coverage summary

Checklist answers and corrections contains 20 test cases.

Use a QA tenant and synthetic test data. Prepare each case independently using its prerequisites.

## Open questions and assumptions

Confirm physical File field type, approved upload limits, scanning, download authorization, and retention before testing those details. Use a harmless QA file and approved upload controls here.
