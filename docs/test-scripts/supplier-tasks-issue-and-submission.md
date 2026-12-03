# Supplier Tasks Internal QA – Issuance and submission

| Test Case ID: | QA-080 |
|---|---|
| **Title:** | Manual creation starts in Draft |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §9.1–9.2, ST-003 |
| **Prerequisite(s):** | Internal Owner with valid ad hoc task setup and exact Supplier. |
| **Test Steps:** | 1. Create and save a manual Supplier Task without selecting Issue<br>2. Open its workflow history |
| **Expected Result:** | The task starts in Draft. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-081 |
|---|---|
| **Title:** | Valid issue assigns eligible work |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §9.3 ST-A01/ST-A03, ST-004, ST-012 |
| **Prerequisite(s):** | Valid saved draft with an eligible exact-Supplier Assigned Role member and linked Obligation. |
| **Test Steps:** | 1. As Internal Owner select Issue<br>2. Review workflow history through preparation |
| **Expected Result:** | The task follows Draft → Preparing → Assigned. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-082 |
|---|---|
| **Title:** | Missing exact-Supplier role enters owned Exception |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §2, §9.2–9.3 ST-A03, §16, ST-004, ST-013 |
| **Prerequisite(s):** | Valid Facility task fixture. The needed role exists for its parent but has no matching Facility role. |
| **Test Steps:** | 1. Issue the task<br>2. Inspect Exception stage and responsibility |
| **Expected Result:** | The task enters Exception under its Internal Owner without a parent-role assignment. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-083 |
|---|---|
| **Title:** | Ineligible portal account does not receive work |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §9.3 ST-A03, §16, ST-013 |
| **Prerequisite(s):** | The exact-Supplier Assigned Role has a single contact without an active portal account. |
| **Test Steps:** | 1. Issue the Supplier Task<br>2. Inspect routing outcome |
| **Expected Result:** | No authenticated supplier action is assigned to the inactive contact. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-084 |
|---|---|
| **Title:** | Retry re-enters Preparing |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §9.3 ST-A10, ST-013 |
| **Prerequisite(s):** | Task is in a role-resolution Exception. Correct the missing role and add an eligible member. |
| **Test Steps:** | 1. As Internal Owner use Retry<br>2. Inspect workflow history |
| **Expected Result:** | The retry returns through Preparing. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-085 |
|---|---|
| **Title:** | Retry does not duplicate issued responses |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §9.3 ST-A10, ST-054 |
| **Prerequisite(s):** | Templated task with a recoverable failure after an answer record exists. Use an approved isolated fixture. |
| **Test Steps:** | 1. Correct the failure<br>2. Retry with the same correlation key<br>3. Count answers by Work Item and Question Version |
| **Expected Result:** | Each question still has one answer record for the same task. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-086 |
|---|---|
| **Title:** | Supplier must enter required note |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §9.3 ST-A04, ST-005 |
| **Prerequisite(s):** | Assigned task requires a note. As eligible Assigned Role member, satisfy every other submission control. |
| **Test Steps:** | 1. Leave Completion Note blank<br>2. Select Submit |
| **Expected Result:** | A missing-note validation appears and the task remains Assigned. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-087 |
|---|---|
| **Title:** | Supplier must upload required file |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.2, §9.3 ST-A04, ST-022 |
| **Prerequisite(s):** | Assigned task requires a file. Satisfy every other submission control. Use no task attachments. |
| **Test Steps:** | 1. Select Submit |
| **Expected Result:** | A required-file validation appears and the task remains Assigned. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-088 |
|---|---|
| **Title:** | One native file satisfies the file control |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.2, §9.3 ST-A04, ST-022 |
| **Prerequisite(s):** | Assigned no-review task requires a file. All other controls are satisfied. Prepare one approved harmless QA file. |
| **Test Steps:** | 1. Upload the single file using the native task attachment control<br>2. Select Submit |
| **Expected Result:** | File-presence validation accepts the single attachment. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-089 |
|---|---|
| **Title:** | Required checklist answer blocks submission |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §9.3 ST-A04, ST-005, ST-024 |
| **Prerequisite(s):** | Assigned task has a required published question and satisfies all other controls. |
| **Test Steps:** | 1. Leave the required question unanswered<br>2. Select Submit |
| **Expected Result:** | A missing-answer validation appears and the task remains Assigned. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-090 |
|---|---|
| **Title:** | Conditional Review Role is required |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.1–7.2, §9.3 ST-A04, ST-006 |
| **Prerequisite(s):** | Approved fixture with Review Required enabled and no resolved Review Role. |
| **Test Steps:** | 1. Try progressing the task through its normal issue and submission path |
| **Expected Result:** | The task does not proceed into Review without a resolved Review Role. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-091 |
|---|---|
| **Title:** | Valid no-review submission completes task |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §9.3 ST-A04, ST-006 |
| **Prerequisite(s):** | Assigned task with Review Required off and all controls satisfied. |
| **Test Steps:** | 1. As eligible Assigned Role member select Submit<br>2. Check final stage |
| **Expected Result:** | The task reaches Completed. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-092 |
|---|---|
| **Title:** | Valid review submission routes to Review |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §9.3 ST-A04, ST-006 |
| **Prerequisite(s):** | Assigned task with Review Required on, eligible reviewer, and all controls satisfied. |
| **Test Steps:** | 1. As eligible Assigned Role member select Submit<br>2. Check stage and status |
| **Expected Result:** | The task enters Review with status In Review. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-093 |
|---|---|
| **Title:** | Submission timestamp records the action |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.1, §9.3 ST-A04, ST-044 |
| **Prerequisite(s):** | Assigned task with valid completion inputs. Record a server-time window enclosing submission. |
| **Test Steps:** | 1. Select Submit<br>2. Inspect Date / Time Submitted including timezone |
| **Expected Result:** | The read-only timestamp corresponds to the server-time submission window. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-094 |
|---|---|
| **Title:** | No-review completion timestamp records the action |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.1, §9.3 ST-A04, ST-044 |
| **Prerequisite(s):** | Assigned no-review task with valid inputs. Record a server-time window enclosing submission. |
| **Test Steps:** | 1. Select Submit<br>2. Inspect Date / Time Completed including timezone |
| **Expected Result:** | The read-only timestamp corresponds to the server-time completion window. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-095 |
|---|---|
| **Title:** | Direct completion records the actor |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.1, §9.3 ST-A04, ST-012 |
| **Prerequisite(s):** | Assigned no-review task with valid completion inputs. |
| **Test Steps:** | 1. Submit while signed in as the eligible QA supplier actor<br>2. Read Completed By |
| **Expected Result:** | Completed By identifies that authenticated actor. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-096 |
|---|---|
| **Title:** | Repeated no-review submit completes once |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §9.3 ST-A04, §16, ST-006 |
| **Prerequisite(s):** | Assigned valid no-review task. Approved test tooling can replay the same Submit action. |
| **Test Steps:** | 1. Submit successfully<br>2. Replay the same action<br>3. Inspect terminal workflow history |
| **Expected Result:** | The same task has only one successful completion transition. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

## Coverage summary

Issuance and submission contains 17 test cases.

Use a QA tenant and synthetic test data. Prepare each case independently using its prerequisites.

## Open questions and assumptions

Confirm the due-date calendar and accepted no-due-date configuration. The cases use explicit valid dates and do not assume calendar-day or business-day arithmetic.

The source describes failures as potentially remaining in Draft or entering Exception. Exact outcomes are asserted only where the action or acceptance scenario specifies one.
