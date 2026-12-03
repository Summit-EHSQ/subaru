# Supplier Tasks Internal QA – Template and checklist versioning

| Test Case ID: | QA-020 |
|---|---|
| **Title:** | Inactive templates are unavailable |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.4, §7.8 |
| **Prerequisite(s):** | One active and one inactive Supplier Task Template exist with history. |
| **Test Steps:** | 1. Open the new Profile Task Assignment Template selector<br>2. Look for the inactive fixture |
| **Expected Result:** | The inactive Template cannot be selected for a new assignment. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-021 |
|---|---|
| **Title:** | Template authoring mirrors retained fields |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.4–7.5, ST-048 |
| **Prerequisite(s):** | SRM administrator with metadata access. |
| **Test Steps:** | 1. Compare Template authoring fields with the retained Version configuration fields |
| **Expected Result:** | Each retained configuration field, including Internal Owner and Checklist, has its corresponding Template authoring field. Child Template and Version Number are excluded. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-022 |
|---|---|
| **Title:** | Versions grid uses inverse relationship |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.4, ST-048 |
| **Prerequisite(s):** | Template A and Template B each have a published Version. |
| **Test Steps:** | 1. Open the Versions grid on Template A |
| **Expected Result:** | The grid shows the Versions related to Template A through Version.Template. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-023 |
|---|---|
| **Title:** | Deprecated Template fields are absent |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.4, §15, ST-048–ST-050 |
| **Prerequisite(s):** | SRM administrator with metadata access. |
| **Test Steps:** | 1. Inspect Supplier Task Template and Template Version fields |
| **Expected Result:** | Template has no standalone Owner, Reporting Classification, State, or helper version counter. Template Version has no State field. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-024 |
|---|---|
| **Title:** | Review Role condition on Template |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.4 |
| **Prerequisite(s):** | Editable Template with a valid internal Review Role fixture. |
| **Test Steps:** | 1. Turn Review Required on and inspect Review Role<br>2. Set a role, then turn Review Required off and save |
| **Expected Result:** | Review Role is mandatory when review is enabled and is hidden and cleared when review is disabled. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-025 |
|---|---|
| **Title:** | First version number |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.5, ST-050 |
| **Prerequisite(s):** | New Template with valid publish inputs and no Versions. |
| **Test Steps:** | 1. Publish the Template<br>2. Inspect the resulting Version Number |
| **Expected Result:** | The published Version Number is 1. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-026 |
|---|---|
| **Title:** | Version allocation uses the maximum |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.5, ST-050 |
| **Prerequisite(s):** | Approved isolated fixture with prior Version Numbers 1 and 3 on the same Template. |
| **Test Steps:** | 1. Publish the Template<br>2. Inspect the resulting Version Number |
| **Expected Result:** | The new Version Number is 4. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-027 |
|---|---|
| **Title:** | Concurrent version allocation |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.5, ST-050 |
| **Prerequisite(s):** | Valid Template with latest Version 3. Two administrator sessions and an approved concurrent request method. |
| **Test Steps:** | 1. Trigger two distinct Publish requests concurrently<br>2. Compare newly committed Version Numbers |
| **Expected Result:** | Each successful Publish receives a distinct Version Number. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-028 |
|---|---|
| **Title:** | Publish replay is idempotent |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.5, ST-050 |
| **Prerequisite(s):** | A completed Publish operation and its retry identity are available in the test harness. |
| **Test Steps:** | 1. Replay the same Publish operation<br>2. Compare the Versions grid with its pre-retry state |
| **Expected Result:** | The existing Version is returned or completed without allocating another Version. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-029 |
|---|---|
| **Title:** | Only Publish creates versions |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.5, ST-049 |
| **Prerequisite(s):** | SRM administrator with normal configuration access. |
| **Test Steps:** | 1. Inspect supported Version create entry points<br>2. Attempt direct creation where an entry point exists |
| **Expected Result:** | A Version cannot be created directly outside Publish. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-030 |
|---|---|
| **Title:** | Version defaults mirror the Template |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.5, ST-048 |
| **Prerequisite(s):** | A valid Template has distinctive values in all retained configuration fields and a stable Checklist reference. |
| **Test Steps:** | 1. Record the configuration values<br>2. Publish<br>3. Compare every documented defaulted configuration field on the new Version |
| **Expected Result:** | Each configuration value matches its corresponding Template field at Publish. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-031 |
|---|---|
| **Title:** | Published version is immutable |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.5, ST-049 |
| **Prerequisite(s):** | A published Version and access as SRM administrator. |
| **Test Steps:** | 1. Open the published Version<br>2. Attempt to modify Instructions |
| **Expected Result:** | The published Instructions value cannot be changed. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-032 |
|---|---|
| **Title:** | Checklist resolution requires one active version |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.2, §7.5–7.6, §8.1, ST-048 |
| **Prerequisite(s):** | Separate isolated fixtures reference a Checklist with zero active versions and one with two active versions. |
| **Test Steps:** | 1. For each fixture, attempt to issue the templated task<br>2. Inspect its outcome |
| **Expected Result:** | Neither fixture produces an Assigned task with a resolved Checklist Version. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-033 |
|---|---|
| **Title:** | Task freezes the active checklist version |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.2, §7.6, §16, ST-048 |
| **Prerequisite(s):** | An eligible Template Version points to a stable Checklist with one active Checklist Version. |
| **Test Steps:** | 1. Generate a Supplier Task using that Template Version<br>2. Compare the task's stored Checklist Version with the active Version |
| **Expected Result:** | The task stores the single active Checklist Version and exposes it read only. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-034 |
|---|---|
| **Title:** | Later checklist publication applies prospectively |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.6, §16, ST-048 |
| **Prerequisite(s):** | Task A already stores Checklist Version 1. Its Template Version points to the stable Checklist. |
| **Test Steps:** | 1. Publish Checklist Version 2<br>2. Generate Task B using the same Template Version<br>3. Compare the stored Checklist Versions |
| **Expected Result:** | Task A still references Version 1 and Task B references Version 2. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-035 |
|---|---|
| **Title:** | Later template publication preserves issued controls |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §2, §16, ST-008 |
| **Prerequisite(s):** | Task A is issued from Version 1. Version 1 and intended Version 2 differ in at least one completion flag. |
| **Test Steps:** | 1. Publish Version 2<br>2. Reopen Task A<br>3. Compare its stored configuration with the values recorded before Publish |
| **Expected Result:** | The original Template Version, Checklist Version, and copied task controls remain the task's effective configuration. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-036 |
|---|---|
| **Title:** | Publish creates shared checklist snapshots |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.6, §14, ST-027 |
| **Prerequisite(s):** | A shared Checklist has two Questions, one with two generated choices. Record existing active version and snapshot values. |
| **Test Steps:** | 1. Publish the Checklist<br>2. Compare the new question and choice snapshots with the authoring rows |
| **Expected Result:** | The new Checklist Version has a version of each current Question and one version of each current choice under its owning Question Version. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-037 |
|---|---|
| **Title:** | Shared checklist has one active version after publish |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.6, §14, ST-027 |
| **Prerequisite(s):** | A shared Checklist already has one active Version. |
| **Test Steps:** | 1. Publish another Checklist Version<br>2. Filter Versions by Active = Yes |
| **Expected Result:** | Only the new Version is active. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-038 |
|---|---|
| **Title:** | Choice questions require a Choice List |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.6, ST-026 |
| **Prerequisite(s):** | Shared Checklist administrator with an editable question. |
| **Test Steps:** | 1. Set the question type to Choice or Choices<br>2. Leave Choice List blank<br>3. Save |
| **Expected Result:** | The visible Choice List is required for either choice question type. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-039 |
|---|---|
| **Title:** | Generated question choices are idempotent |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.6, §14, ST-026 |
| **Prerequisite(s):** | An editable Choice Question uses a Choice List containing QA Pass and QA Fail. |
| **Test Steps:** | 1. Save the Question<br>2. Save it again without changing the list<br>3. Compare generated choice rows to the list |
| **Expected Result:** | Each source choice appears once under the Question. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-040 |
|---|---|
| **Title:** | Choice List cannot change while generated choices exist |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.6, §14, ST-026 |
| **Prerequisite(s):** | Choice Question already has generated rows for QA List A. QA List B is available. |
| **Test Steps:** | 1. Attempt to replace QA List A with QA List B |
| **Expected Result:** | The current Choice List remains locked while generated choices exist. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-041 |
|---|---|
| **Title:** | Replacement Choice List regenerates choices |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.6, §14, ST-026 |
| **Prerequisite(s):** | A test Choice Question uses QA List A. QA List B has different values. |
| **Test Steps:** | 1. Delete all generated Question Choice rows using the approved administration path<br>2. Select QA List B and save<br>3. Inspect generated rows |
| **Expected Result:** | The rows represent QA List B once each. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-042 |
|---|---|
| **Title:** | Applicable choice Max Points |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.6, §14, ST-026 |
| **Prerequisite(s):** | An editable QA Question Choice is applicable and has Points = 3. |
| **Test Steps:** | 1. Save the choice<br>2. Read Max Points |
| **Expected Result:** | Max Points equals 3. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

| Test Case ID: | QA-043 |
|---|---|
| **Title:** | Choice color and weight references |
| **Application:** | Supplier Relationship Management |
| **Related Requirement:** | supplier-tasks-technical-specification.md, §7.6, §14, ST-026 |
| **Prerequisite(s):** | Known QA Color records exist and a Question Choice has a distinct Weight, Background Color, and Text Color. |
| **Test Steps:** | 1. Save the choice<br>2. Reopen it and inspect the three values |
| **Expected Result:** | The Weight and the selected Background and Text Color references are retained. |
| **Actual Result:** |  |
| **Pass / Fail / Blocked:** |  |
| **Severity:** |  |
| **BugHerd Reference (if applicable):** |  |
| **Tested By:** |  |
| **Tested On:** |  |

## Coverage summary

Template and checklist versioning contains 24 test cases.

Use a QA tenant and synthetic test data. Prepare each case independently using its prerequisites.

## Open questions and assumptions

The Supplier Surveys specification owns the shared Checklist design. Checks here cover the shared behavior named in the Supplier Tasks specification and its effect on Supplier Tasks.

Confirm which principal types Internal Owner may select, title-token validation, and the due-date rule before testing those policies.
