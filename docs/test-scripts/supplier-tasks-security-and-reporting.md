# Supplier Tasks Internal QA – Permissions, visibility, and reporting

| Test Case ID: | QA-134 |
|---|---|
| **Title:** | Assigned Role member can edit completion input |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §10, ST-012–ST-014 |
| **Prerequisite(s):** | Authenticated eligible Assigned Role member has exact-Supplier scope and allowed classification on an Assigned task. |
| **Test Steps:** | 1. Open the task<br>2. Enter and save a permitted Completion Note |
| **Expected Result:** | The eligible actor can save the permitted supplier completion input. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-135 |
|---|---|
| **Title:** | Nonmember cannot submit |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §10, §9.3 ST-A04, ST-012–ST-014 |
| **Prerequisite(s):** | Authenticated supplier user can view an Assigned task within scope but is not in its Assigned Role. |
| **Test Steps:** | 1. Open the task<br>2. Check availability of Submit and attempt through normal controls if shown |
| **Expected Result:** | The supplier user cannot submit. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-136 |
|---|---|
| **Title:** | Out-of-scope supplier task is inaccessible |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §10, ST-014 |
| **Prerequisite(s):** | Supplier portal user has application access and scope for Facility A only. Facility B has a task with a known ID. |
| **Test Steps:** | 1. Search the supplier work queue for the task<br>2. Try the known task link while signed in as the Facility A user |
| **Expected Result:** | The task is inaccessible to that user. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-137 |
|---|---|
| **Title:** | Portal classification restricts in-scope task visibility |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §10–11, ST-017 |
| **Prerequisite(s):** | Portal user has supplier scope but lacks access to the target task's classification. |
| **Test Steps:** | 1. Locate the task in the work queue or use its known link |
| **Expected Result:** | The task is inaccessible while the classification forbids it. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-138 |
|---|---|
| **Title:** | Departed member loses access to task action |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §2, §16, ST-012–ST-013 |
| **Prerequisite(s):** | Assigned task has a current eligible role member and a replacement with valid supplier scope. |
| **Test Steps:** | 1. Remove the first member from the role<br>2. Refresh that person's session<br>3. Check Submit access |
| **Expected Result:** | The departed member can no longer submit that open task. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-139 |
|---|---|
| **Title:** | Replacement member can act on existing task |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §2, §16, ST-012–ST-013 |
| **Prerequisite(s):** | Existing Assigned task and eligible replacement for its exact Supplier role. Record the task ID. |
| **Test Steps:** | 1. Make the replacement a current member<br>2. Sign in as that person and open the existing task |
| **Expected Result:** | Submit is available on the same task. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-140 |
|---|---|
| **Title:** | Reviewer with wrong exact-Supplier role cannot approve |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §10, §9.3 ST-A08, ST-012–ST-014 |
| **Prerequisite(s):** | Internal user has application access and equivalent Review Role for a different Supplier. |
| **Test Steps:** | 1. Open the Review-stage task if visible<br>2. Check or attempt Approve through normal controls |
| **Expected Result:** | Approval is unavailable to the nonmatching reviewer. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-141 |
|---|---|
| **Title:** | Supplier user cannot cancel Assigned work |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §9.3 ST-A11, §10 |
| **Prerequisite(s):** | Eligible supplier actor can act on an Assigned task. |
| **Test Steps:** | 1. Open the task and inspect available actions |
| **Expected Result:** | Cancel is unavailable to the supplier actor. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-142 |
|---|---|
| **Title:** | Terminal tasks are read only |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §10 |
| **Prerequisite(s):** | Eligible authorized viewer can see a Completed task. |
| **Test Steps:** | 1. Open the record and attempt to change its Completion Note |
| **Expected Result:** | The completed record is read only. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-143 |
|---|---|
| **Title:** | Portal hides internal Exception diagnostics |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §10, ST-013, ST-053 |
| **Prerequisite(s):** | An internal Exception includes diagnostic evidence. Use a supplier portal account in the same supplier context. |
| **Test Steps:** | 1. Inspect the portal views and known task or detail link |
| **Expected Result:** | Internal Exception diagnostics are inaccessible to the portal user. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-144 |
|---|---|
| **Title:** | Operational user cannot publish template |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §10, ST-049 |
| **Prerequisite(s):** | SRM operational user without configuration role and a valid draft Template fixture. |
| **Test Steps:** | 1. Check Publish and template administration access as the operational user |
| **Expected Result:** | The operational user cannot publish the Template. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-145 |
|---|---|
| **Title:** | Task permission does not grant Meeting access |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §10–11, ST-055 |
| **Prerequisite(s):** | User can view a Meeting-derived Supplier Task but has no access to the source Meeting. |
| **Test Steps:** | 1. Open the task and try the known source Meeting link as that user |
| **Expected Result:** | The source Meeting remains inaccessible. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-146 |
|---|---|
| **Title:** | Meeting permission does not grant task access |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §11, ST-055 |
| **Prerequisite(s):** | User has source Meeting permission without supplier-task scope. Task ID is known. |
| **Test Steps:** | 1. Open the authorized Meeting<br>2. Try the Supplier Task link or known address |
| **Expected Result:** | The Supplier Task remains inaccessible. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-147 |
|---|---|
| **Title:** | Authorized user can navigate from task to Meeting |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.2, §11, ST-055 |
| **Prerequisite(s):** | User can view both the Supplier Task and its linked Meeting. |
| **Test Steps:** | 1. Open the task and select its Meeting link |
| **Expected Result:** | The exact source Meeting opens. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-148 |
|---|---|
| **Title:** | Reclassification changes visibility without rerouting |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.1, §16, ST-017 |
| **Prerequisite(s):** | Authorized classification administrator and existing task with known role, stage, and Due Date. Portal user can initially see it. |
| **Test Steps:** | 1. Change to a classification excluding that portal user<br>2. Recheck portal visibility and internal routing |
| **Expected Result:** | Portal visibility changes while assigned role, workflow stage, and Due Date stay the same. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-149 |
|---|---|
| **Title:** | Ineligible supplier cannot receive new Assigned task |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §8.1, §9.3 ST-A03, ST-015 |
| **Prerequisite(s):** | Supplier is in a status that expressly disallows issuing Supplier Tasks under the approved capability matrix. |
| **Test Steps:** | 1. Try to issue an otherwise valid new task for that supplier |
| **Expected Result:** | No new Assigned task is issued. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-150 |
|---|---|
| **Title:** | Supplier queue opens concrete task |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §11, §16, ST-016 |
| **Prerequisite(s):** | Authorized user with an accessible Supplier Task visible to the abstract query. |
| **Test Steps:** | 1. Find the test task in My open supplier work<br>2. Open its row |
| **Expected Result:** | The row opens the concrete Supplier Task form for the same record. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-151 |
|---|---|
| **Title:** | Queue displays required task data |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §11, ST-016 |
| **Prerequisite(s):** | Accessible Supplier Task appears in the work queue with known values. |
| **Test Steps:** | 1. Compare the queue row to the Supplier Task form and workflow stage |
| **Expected Result:** | The row exposes the required identity, supplier, role, Due Date, overdue flag, platform stage, and permitted context. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-152 |
|---|---|
| **Title:** | My open work reflects current role membership |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §11, ST-016 |
| **Prerequisite(s):** | User can view open tasks for two roles and is eligible for one role only. |
| **Test Steps:** | 1. Open My open supplier work<br>2. Compare the two fixtures |
| **Expected Result:** | Only the current eligible role's task appears. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-153 |
|---|---|
| **Title:** | Overdue calculation uses date-only logic |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §11, ST-044 |
| **Prerequisite(s):** | Configure nonterminal tasks due yesterday and today, plus a terminal task due yesterday. |
| **Test Steps:** | 1. Compare the three records' overdue flags |
| **Expected Result:** | Only the nonterminal task due yesterday is overdue. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-154 |
|---|---|
| **Title:** | Internal review queue includes review work |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §11, ST-006 |
| **Prerequisite(s):** | Authorized reviewer has a task in Review and a comparable task in Assigned. |
| **Test Steps:** | 1. Open the internal review queue<br>2. Search for the two record numbers |
| **Expected Result:** | The Review task appears and the Assigned task does not. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-155 |
|---|---|
| **Title:** | Exceptions view shows owner and age |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §11, ST-053 |
| **Prerequisite(s):** | Internal Owner has an attributable Exception with native diagnostic evidence. |
| **Test Steps:** | 1. Open exceptions by owner and age<br>2. Inspect the matching row |
| **Expected Result:** | The exception is visible under the owner with age and native diagnostic detail accessible internally. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-156 |
|---|---|
| **Title:** | Onboarding completeness uses required assignments |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §8.2, §11, ST-010 |
| **Prerequisite(s):** | Supplier has an incomplete task from a required assignment and an incomplete task from an optional assignment. |
| **Test Steps:** | 1. Open onboarding completeness reporting for that supplier |
| **Expected Result:** | The required assignment contributes to completeness reporting and the optional assignment does not count as a requirement. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-157 |
|---|---|
| **Title:** | Recurring history follows the Obligation |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §11, ST-020 |
| **Prerequisite(s):** | An obligation has an initial task and at least one generated occurrence. |
| **Test Steps:** | 1. Open recurring-obligation history<br>2. Find entries for the test Obligation |
| **Expected Result:** | The initial task and generated occurrence appear under the same Obligation. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-158 |
|---|---|
| **Title:** | Completion counts include only Completed |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §11, ST-003 |
| **Prerequisite(s):** | Fixtures include Completed, Cancelled, Withdrawn, and Closed No Response tasks for the same reporting scope. |
| **Test Steps:** | 1. Run completion reporting and compare classifications against fixture statuses |
| **Expected Result:** | Only Completed contributes to the completion count. The other terminal outcomes are reported separately. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-159 |
|---|---|
| **Title:** | Completed work is reportable by Meeting |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §11, ST-055 |
| **Prerequisite(s):** | Authorized user has two completed tasks from different Meetings of the same supplier. |
| **Test Steps:** | 1. Filter completed work to one Meeting |
| **Expected Result:** | The completed task for the selected Meeting is returned in that filter. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-160 |
|---|---|
| **Title:** | Scorecard contribution stays outside task model |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §2, §11, §16, ST-018, ST-056 |
| **Prerequisite(s):** | SRM administrator with configuration access and a Scorecard Contribution Task fixture. |
| **Test Steps:** | 1. Inspect its direct ancestry and the Supplier Task work view |
| **Expected Result:** | The Scorecard Contribution Task does not inherit Abstract Supplier Task or appear as Supplier Task work. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-161 |
|---|---|
| **Title:** | Safety campaigns generate Supplier Surveys |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §2, §16, ST-056 |
| **Prerequisite(s):** | Approved test runs exist for monthly LTIR/TRIR and semiannual Safety Kaizen collection. |
| **Test Steps:** | 1. Run each in a QA tenant<br>2. Inspect created work-item types |
| **Expected Result:** | Both create Supplier Surveys and neither creates Supplier Tasks for that collection. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

## Coverage summary

Permissions, visibility, and reporting contains 28 test cases.

Use a QA tenant and synthetic test data. Prepare each case independently using its prerequisites.

## Open questions and assumptions

Confirm exact lifecycle capability fixtures, visibility-classification metadata and reclassification permissions, performance volumes, overdue age-band convention, and permitted review-comment exposure. Use approved test identities and synthetic supplier records.
