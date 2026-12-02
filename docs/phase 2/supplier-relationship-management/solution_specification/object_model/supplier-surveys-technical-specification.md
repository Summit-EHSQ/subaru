# Supplier Surveys technical specification

| Property | Value |
|---|---|
| Mode | Target design over the OOTB SRM baseline, with the implemented DEV audience-selection configuration identified below |
| As of | 2026-12-01 |
| Scope | Reusable supplier information campaigns, recurring launches, shared checklists, supplier requests and responses, direct governed profile maintenance, Scorecard safety inputs, confirmation, audit, reminders, reporting, and supplier access |
| Primary requirements | ADR-080, ADR-079, ADR-006, ADR-112 and the agreed solution overview |
| Status | Audience selection configured and tested in SIA-SummitDEV. The wider survey lifecycle remains a target design. Supplier delivery and production deployment are unverified. |
| Baseline | [OOTB logical model](../../ootb-srm-baseline-model/README.md), field/relationship/inheritance registers, and the six [OOTB workflows](../../ootb-srm-baseline-workflows/) derived from SIA OOTB SRM Export 1.0.0.0 |
| Related target designs | [Supplier Management Role](supplier-management-role-logical-model.md), [Supplier Profile Template](supplier-profile-template-logical-model.md), [User Access Request](user-access-request-logical-model.md), [Supplier Tasks component](supplier-tasks-technical-specification.md), [Supplier Scorecard](supplier-scorecard-technical-specification.md), and [Supplier Contact Request workflow](../workflow_diagram/supplier-contact-request-workflow.md) |

## 1. Solution overview and evidence boundaries

SIA configures a campaign describing the checklist, eligible audience, responsible supplier role, schedule, deadlines, reminders, and optional supplier profile maintenance. Each launch creates an auditable campaign run and one Supplier Survey per eligible supplier entity. Suppliers answer through Intelex and, when enabled, directly maintain approved profile fields on their owning records. Valid submissions complete without a separate profile-change review or writeback process.

The first SRM business use case is the twice-yearly shutdown survey. Periodic facility/contact/role confirmation uses the same campaign and Supplier Survey mechanism. Supplier Scorecard adds two governed consumers: a recurring monthly safety survey for LTIR/TRIR and a separate semiannual Safety Kaizen survey. These are distinct campaigns and checklists so their cadences and content can evolve independently. The exact shutdown checklist, safety questions, scoring rules, nonresponse treatment, and business calendars are not invented in this specification.

**Extracted** identifies settings supported by the OOTB documentation and registers. **Configured in DEV** identifies settings observed in SIA-SummitDEV on 2026-12-01. Links to Intelex open the relevant configuration or saved test record. **Required** identifies an ADR or agreed requirement. **Proposed** identifies target design beyond the observed configuration. **Unresolved** identifies behavior or policy awaiting verification.

For audience selection, follow the [campaign calculation](#dev-campaign-evaluation), [rule expressions](#dev-rule-expressions), [run preparation](#dev-run-preparation) and [entry handler](#dev-entry-creation). The [verified results](#dev-verification-results) include the saved parent and facility runs. The OOTB export remains the historical baseline.

ADR-079 is accepted. ADR-006 and ADR-080 remain proposed. Agreement on this technical approach does not silently change their repository status. This document supersedes the campaign portion of the earlier [conceptual ERD](../../entity-relationship-diagram.md) for detailed survey design; the older ERD remains available as historical design context.

Primary source decisions: [ADR-080 — reusable information campaigns](../../adrs/ADR-080-use-reusable-campaigns-for-supplier-information-requests.md), [ADR-079 — lifecycle eligibility](../../adrs/ADR-079-govern-supplier-eligibility-through-auditable-lifecycle-statuses.md), [ADR-006 — profile confirmation](../../adrs/ADR-006-allow-supplier-self-service-maintenance-of-external-roles-with-periodic-confirmation.md), and [ADR-112 — cadence-specific safety surveys](../../../supplier-scorecard/ADR-112-collect-safety-performance-through-cadence-specific-surveys-and-versioned-benchmarks.md). ADR-058 and ADR-086 govern downstream Scorecard capture and publication rather than the Supplier Survey workflow. Supporting ADRs are identified by requirement in §2 and are available in the [SRM ADR directory](../../adrs/) and [Supplier Scorecard directory](../../../supplier-scorecard/).

### Baseline assessment

| Extracted baseline | Target treatment and consequence |
|---|---|
| Supplier Parent Company and Supplier Facility inherit Supplier Abstract and have a separate parent/facility relationship | Reference Supplier Abstract for requests and rules; retain both inheritance and hierarchy |
| Supplier Contact has an Employee reference and OOTB supplier M:N associations | Reuse contact identity and authenticated-user bridge; apply the later ownership target described below |
| Supplier Evaluation captures evaluation description, rating, date, evaluator, and comments | Retain for evaluations; shared supplier checklist answers use their own question structure and work-item lifecycle |
| Parent Company and Facility workflows perform evaluation submission and deactivation | Survey issuance does not complete, restart, or repurpose those workflows |
| Six exported workflows contain no campaign/Supplier Survey lifecycle | New campaign scheduling, Supplier Survey workflow, notifications, and views are required |
| OOTB supplier status expressions refer to Active, InActive, and Suspended; complete lookup values are not exported | ADR-079 lifecycle rollout is a dependency. Do not infer accepted status semantics from old expressions or change those workflows implicitly |

### Alignment with existing target specifications

1. Use Supplier Management Role as the library and Supplier Specific Role as the operational Group descendant. Members remain inherited from Group. Do not introduce a second role-membership structure.
2. Resolve a standard role using the exact `(Supplier Abstract, Supplier Management Role)` pair. No parent-role fallback is permitted. This is distinct from parent-company access to child-facility records.
3. Initial campaign routing accepts only standard library-related roles. Supporting standalone Supplier Specific Roles later requires a direct-reference or other explicit disambiguation rule because those roles have no Supplier Management Role relationship.
4. Supplier Profile Template supplies existing role placeholders. Survey issuance neither applies a new template nor reruns template generation. No Supplier Profile Template Assignment Eligible status field exists.
5. The User Access Request target defines Supplier Contact.Owning Supplier Entity as authoritative and the OOTB contact M:N as a derived projection. Direct profile maintenance must respect this ownership. The broader ADR-078 multiple-facility association model is not fully reconciled with this later single-owner target; additional access relationships require a shared security decision, not a survey-specific workaround.
6. New contacts follow Supplier Contact Request. A survey cannot activate accounts, change supplier ownership, or bypass account authorization. Approved existing profile fields and relationships are edited directly on their owning objects using the same governed self-service permissions, with native audit trails enabled.
7. Checklist, Checklist Version, Checklist Question, Checklist Question Version, Checklist Choice List, Checklist Choice, Checklist Question Choice, Checklist Question Choice Version, and Supplier Question Answer are shared by both Supplier Survey and templated Supplier Task. Neither component creates an independent checklist catalogue or answer model.
8. The Supplier Scorecard specification owns Scorecard KPI Value, safety benchmark resolution, internal scoring, carry-forward, supplier-nonresponse treatment, and the `Source Supplier Survey` relationship. This specification makes completed survey answers queryable and preserves their supplier, campaign/run, checklist/question-version, and submission context; it does not add a reverse Scorecard relationship or a Survey review stage.

## 2. Requirements and design assumptions

| ID | Source | Requirement or design assumption |
|---|---|---|
| SS-01 | ADR-080; shared checklist decision | Reuse versioned checklist configuration and operational answers for one-time and recurring information requests; allow the same published checklist versions and answer model to be used by templated Supplier Tasks |
| SS-02 | ADR-079, ADR-080; refined by SS-21 | Select suppliers using governed Campaign Audience Rules, including explicit Supplier Status criteria where status eligibility is required |
| SS-03 | ADR-003, ADR-080; role target | Resolve authenticated recipients from the exact supplier's standard operational role |
| SS-04 | ADR-080; agreed overview | Preserve the issued audience and create traceable Supplier Surveys, including Owner-visible evidence for pre-Open routing failures |
| SS-05 | ADR-080 | Support deadlines, reminders, escalation visibility, and overdue/completion reporting |
| SS-06 | ADR-006, ADR-080; refined by SS-20 | Show maintained profile data, allow direct edits to approved fields and relationships, and require affirmative confirmation |
| SS-07 | ADR-076, ADR-078, ADR-084 | Respect entity scope and applicable record confidentiality across forms, children, reports, and attachments |
| SS-08 | ADR-083 | Expose assigned work through the Intelex workspace within the retained SIA portal arrangement |
| SS-09 | Agreed overview | Default to notify all eligible members and first authorized response; preserve actor identity |
| SS-10 | Proposed | Freeze published checklist/question versions and run configuration; preserve submitted answers and confirmation evidence on the completed Supplier Survey |
| SS-11 | Proposed | Use explicit Campaign Run/Supplier Survey uniqueness, retry-safe issuance, and delivery deduplication |
| SS-12 | Proposed; refined by SS-29 and SS-32 | Keep pre-Open Supplier Survey routing and processing failures in the Campaign Run Issuing batch with native diagnostic evidence and retry-safe continuation; do not create a Supplier Survey Exception stage |
| SS-13 | Superseded by SS-20 | Do not create a separate review path for supplier profile changes made through a survey |
| SS-14 | Proposed; refined by SS-20 | Valid survey submission completes without mandatory SIA approval |
| SS-15 | User clarification | Supplier Question Answer uses named Text, Float, File, and Date fields plus M:1 `Answer - Choice` and M:N `Answer - Choices` relationships to the published choice instances for its Question Version |
| SS-16 | User clarification | Questions use Guidance, require a reusable Choice List for Choice/Choices answer types, generate question-scoped choices on save, and carry scoring and color metadata on choices |
| SS-17 | User clarification | Checklist Publish creates one immutable Checklist Question Choice Version from each current Checklist Question Choice for the corresponding Checklist Question Version |
| SS-18 | User clarification; superseded in part by SS-20 and SS-34 | Survey Campaign retains Escalation Role and, when recurring, selects an active Recurrence Definition through a Frequency relationship; the previously requested Review Role is removed |
| SS-19 | User clarification | Survey Campaign exposes inverse 1:M relationship grids for its Survey Campaign Audience Rules and Campaign Runs |
| SS-20 | User clarification | A profile-change-enabled Supplier Survey allows authorized suppliers to edit approved profile data directly on the relevant objects with audit trails enabled; no Profile Change Policy, Profile Change Proposal, profile-change review, or deferred writeback is used |
| SS-21 | User clarification | Remove Survey Status Eligibility; a campaign defines Supplier Status eligibility through typed Survey Campaign Audience Rules, and no separate survey capability matrix or automatic status-based continuation policy is used |
| SS-22 | User clarification | Revise Campaign Run identity, scheduling, snapshot helpers, workflow-state ownership, and inverse audience-entry grid; introduce governed Selection Outcome records plus calculated and override selection fields on Campaign Audience Entry; assume campaign configuration is clean and do not model a per-entry configuration-error flag or outcome |
| SS-23 | User clarification | Campaign Audience Entry preserves the Supplier identity and every Supplier property used for audience evaluation as read-only values defaulted from the related Supplier when the entry is created |
| SS-24 | User clarification | Supplier Abstract has a required `Type of Supplier Entity` dropdown containing `Supplier Facility` and `Supplier Parent Company`; formulas branch directly on this field and use supported `IF` expressions for blank-value fallback |
| SS-25 | User clarification; refined by SS-36 | Supplier Survey stores submission and profile-confirmation evidence directly; Supplier Question Answers relate only to the work item, with no intermediate submission child object or response-iteration field |
| SS-26 | User clarification, implemented in DEV through SS-43 | Selection Outcome depends only on `[Helper] Audience Rule Match?`. Selection Reason is populated only for TRUE. Entry-level matched-group and evaluation-detail helpers are unnecessary. The DEV XScript null comparisons and fallback are recorded in §6.3. |
| SS-27 | User clarification; refined by SS-36 | Supplier Question Answer uses unprefixed Work Item, Question Version, Responded By, and Responded At field names; an Update Action Handler sets Responded By and timezone-enabled Responded At whenever any `Answer -` field changes |
| SS-28 | User clarification; refined by SS-36 | Do not configure a dedicated survey-event object, a shared Supplier Task Event object, or related fields; use native workflow history, object audit, execution logs, and platform notification evidence instead |
| SS-29 | User clarification | Campaign Run has only Preparing, Ready, Issuing, and Open workflow stages; Closed and Cancelled are termination states, the Exception stage is removed, Survey Preparation Complete branches immediately to Issuing when Start Date / Time is not in the future and otherwise to Ready, and a 15-minute Event Service advances due Ready runs to Issuing |
| SS-30 | User clarification | In Ready, the hidden Issue Supplier Surveys action rejects a future Start Date / Time and otherwise moves the Campaign Run to Issuing; in Issuing, a separate batch process performs Supplier Survey issuance and invokes the hidden Move to Open action, whose only behavior is the transition to Open; workflow terminology uses Supplier Survey rather than request |
| SS-31 | User clarification | Campaign Run.Owner is the responsible person throughout Preparing, Ready, Issuing, and Open; cancelling an Open Campaign Run first cancels every remaining nonterminal Supplier Survey in that run and terminates the Campaign Run only after the cascade succeeds |
| SS-32 | User clarification | Supplier Survey has exactly one workflow stage, Open, whose responsible person is the current eligible membership of Assigned Role; Completed and Cancelled are termination states rather than stages, and all other previously modelled Supplier Survey stages/outcomes are removed |
| SS-33 | User clarification | The Supplier Survey Open stage exposes exactly two workflow actions: Submit and Cancel Campaign; Save Draft, Extend Due, individual Cancel, and all other Supplier Survey workflow actions are removed |
| SS-34 | User clarification | Rename Survey Recurrence Definition to Recurrence Definition for reuse by Supplier Tasks; align inherited Supplier Survey field references with the revised Abstract Supplier Task model, while retaining this specification as the sole documentation authority for Supplier Survey |
| SS-35 | Shared-object dependency from Supplier Tasks | Add an active `One Time` Recurrence Definition for Supplier Task Obligations, but exclude it from Survey Campaign.Frequency so recurring campaigns retain only the six approved recurring choices |
| SS-36 | Shared-object dependency from Supplier Tasks | Remove the shared Supplier Task Event object and Supplier Question Answer.Response Iteration; each work item has one answer per Question Version, and native platform evidence records workflow and notification activity |
| SS-37 | ADR-112 | Configure separate recurring monthly LTIR/TRIR and semiannual Safety Kaizen Survey Campaigns; do not add and remove Kaizen questions from the monthly checklist |
| SS-38 | ADR-058, ADR-112 | Make completed safety responses queryable by exact Supplier, Campaign Run reporting context, Checklist Question Version.Code, and submitted value; Supplier Scorecard stores its exact Source Supplier Survey and benchmark/scoring evidence |
| SS-39 | ADR-086, ADR-112; user-approved Supplier Survey workflow | Supplier Survey completes on valid supplier submission without internal review; Safety Kaizen review and manual scoring occur in Supplier Scorecard and do not add a Survey Review Role, stage, action, or result field |
| SS-40 | ADR-086, ADR-112 | Survey nonresponse remains visible as an Open/overdue Supplier Survey; any Scorecard cutoff treatment, including a configured zero, is applied in Supplier Scorecard and must not complete, cancel, or alter the source Supplier Survey |
| SS-41 | ADR-113 | Keep the safety campaign's Target Entity Level configurable and require it to match the Scorecard participation being supplied; do not hard-code the proposed monthly-facility/periodic-parent pattern while ADR-113 remains proposed |
| SS-42 | ADR-115, ADR-116 | A Scorecard source reference or drilldown does not broaden Supplier Survey access; source forms, answers, files, URLs, exports, and navigation continue to enforce Supplier Survey entity/classification security |
| SS-43 | SIA-SummitDEV audience configuration, 2026-12-01 | Freeze the campaign’s grouped rules on each new run. Evaluate the entry’s saved supplier details at preparation and current supplier details immediately before issuance. Keep the rule result, base decision, override and effective decision identifiable on each entry. A pre-existing run without saved rules requires a new preparation before issuance. |

SS-20 supersedes the earlier proposed Review All policy and the Review Role portion of SS-18. SS-21 supersedes the proposed Survey Status Eligibility object and its global new-Supplier-Survey and existing-Supplier-Survey policies. SS-39 supersedes any interpretation of ADR-112's internal Safety Kaizen review as a Supplier Survey workflow stage; the review and scoring belong to Supplier Scorecard. The initial recipient behavior remains fixed to SS-09; all-member response and individual-assignee modes are future extensions requiring additional completion semantics.

## 3. Target logical model

Only direct business inheritance is shown. Checklist configuration and operational answers are shared by Supplier Survey and templated Supplier Task. A Supplier Survey stores submission and profile-confirmation evidence directly, without an intermediate submission child. Approved profile changes are written directly to their owning records and rely on those objects' native audit trails. Platform root identity and audit fields are inherited where available and are not redeclared as physical keys.

```mermaid
classDiagram
direction LR
class Supplier_Abstract {
  +Dropdown TypeOfSupplierEntity
}
class Supplier_Parent_Company
class Supplier_Facility
class Supplier_Contact
class Employee
class Supplier_Status
class Supplier_Segment
class Supplier_Type
class Facility_Type
class Supplier_Management_Role
class Supplier_Specific_Role
class Group
class Checklist {
  +Text Name
  +Text Instructions
  +Boolean Active
}
class Checklist_Version {
  +Integer VersionNumber
  +Boolean Active
}
class Checklist_Question {
  +Text Code
  +Text QuestionText
  +Text Guidance
  +Number DisplayOrder
  +Choice AnswerType
  +ChecklistChoiceList ChoiceList
  +Boolean Required
  +Float Minimum
  +Float Maximum
  +Number MaximumAnswerTextLength
}
class Checklist_Question_Version {
  +Text Guidance
  +Choice AnswerType
  +ChecklistChoiceList ChoiceList
  +Boolean Required
}
class Checklist_Choice_List
class Checklist_Choice {
  +Boolean IsNotApplicable
  +Float Points
  +Float MaxPoints
  +Float Weight
}
class Checklist_Question_Choice {
  +Boolean IsNotApplicable
  +Float Points
  +Float MaxPoints
  +Float Weight
}
class Checklist_Question_Choice_Version {
  +Boolean IsNotApplicable
  +Float Points
  +Float MaxPoints
  +Float Weight
}
class Color
class Survey_Campaign {
  +Text Name
  +Text Description
  +Checklist Checklist
  +Choice ScheduleMode
  +RecurrenceDefinition Frequency
  +SurveyCampaignAudienceRule[] AudienceRules
  +Text AudienceEval
  +CampaignRun[] CampaignRuns
  +Boolean Active
}
class Recurrence_Definition {
  +Text Name
  +Float Sort
  +Boolean Active
  +Text Frequency
}
class Campaign_Audience_Rule {
  +Text RulePredicate
  +Text BeginRuleTest
  +Text RuleGroupTest
}
class Campaign_Run {
  +Text DisplayField
  +DateTime StartDateTime
  +ChecklistVersion ChecklistVersion
  +Text ConfigurationSnapshot
  +Text SavedAudEval
  +CampaignAudienceEntry[] CampaignAudienceEntries
}
class Selection_Outcome {
  +Text Name
  +Boolean Active
  +Float Sort
}
class Campaign_Audience_Entry {
  +Boolean AudienRuleMatch
  +Boolean HGenerateSurvey
  +SupplierParentCompany ParentCompany
  +SupplierSegment SupplierSegment
  +SupplierType SupplierType
  +FacilityType FacilityType
  +SupplierStatus SupplierStatus
  +SelectionOutcome SelectionOutcome
  +Text SelectionReason
  +SelectionOutcome OverrideSelectionOutcome
  +Text OverrideReason
  +SelectionOutcome SelectionOutcomeCalculated
  +Text SelectionReasonCalculated
  +DateTime EvaluatedAt
}
class Abstract_Supplier_Task {
  <<shared target abstract>>
}
class Supplier_Survey {
  <<shared target descendant>>
  +SupplierContact RespondingContact
  +Boolean ProfileConfirmed
  +DateTime ProfileConfirmedAt
  +LongText Declaration
}
class Supplier_Question_Answer {
  +Text AnswerText
  +Float AnswerFloat
  +File AnswerFile
  +Date AnswerDate
  +Boolean AnswerBoolean
  +Employee RespondedBy
  +DateTimeTZ RespondedAt
}
Supplier_Abstract <|-- Supplier_Parent_Company
Supplier_Abstract <|-- Supplier_Facility
Supplier_Facility "0..*" --> "1" Supplier_Parent_Company : ParentCompany
Group <|-- Supplier_Management_Role : existing target
Group <|-- Supplier_Specific_Role : existing target
Supplier_Specific_Role "0..*" --> "1" Supplier_Abstract : Supplier
Supplier_Specific_Role "0..*" --> "1" Supplier_Management_Role : LibraryRole
Checklist "1" --> "0..*" Checklist_Version : Versions_grid
Checklist "1" --> "0..*" Checklist_Question : Questions_grid
Checklist_Question "1" --> "0..*" Checklist_Question_Version : Versions_grid
Checklist_Version "1" --> "0..*" Checklist_Question_Version : QuestionVersions_grid
Checklist_Question_Version "0..*" --> "1" Checklist_Version : Version
Checklist_Question_Version "0..*" --> "1" Checklist_Question : Question
Checklist_Question "0..*" --> "0..1" Checklist_Choice_List : ChoiceList_required_for_Choice_or_Choices
Checklist_Question_Version "0..*" --> "0..1" Checklist_Choice_List : ChoiceList_required_for_Choice_or_Choices
Checklist_Choice_List "1" --> "0..*" Checklist_Choice : Choices
Checklist_Question "1" --> "0..*" Checklist_Question_Choice : GeneratedChoices_grid
Checklist_Question_Choice "0..*" --> "1" Checklist_Choice_List : ChoiceList
Checklist_Question_Version "1" --> "0..*" Checklist_Question_Choice_Version : PublishedChoices_grid
Checklist_Question_Choice "1" --> "0..*" Checklist_Question_Choice_Version : PublishedVersions_grid
Checklist_Choice "0..*" --> "0..1" Color : BackgroundColor
Checklist_Choice "0..*" --> "0..1" Color : TextColor
Checklist_Question_Choice "0..*" --> "0..1" Color : BackgroundColor
Checklist_Question_Choice "0..*" --> "0..1" Color : TextColor
Checklist_Question_Choice_Version "0..*" --> "0..1" Color : BackgroundColor
Checklist_Question_Choice_Version "0..*" --> "0..1" Color : TextColor
Survey_Campaign "0..*" --> "1" Checklist : Checklist
Survey_Campaign "0..*" --> "0..1" Supplier_Management_Role : RecipientRole_required_before_run
Survey_Campaign "0..*" --> "0..1" Supplier_Management_Role : EscalationRole_required_when_escalation_enabled
Survey_Campaign "0..*" --> "0..1" Recurrence_Definition : Frequency_required_when_Recurring
Survey_Campaign "1" --> "0..*" Campaign_Audience_Rule : AudienceRules_grid
Survey_Campaign "1" --> "0..*" Campaign_Run : CampaignRuns_grid
Campaign_Audience_Rule "0..*" --> "1" Survey_Campaign : Campaign
Campaign_Audience_Rule "0..*" --> "0..1" Supplier_Status : SupplierStatusValue
Campaign_Run "0..*" --> "1" Survey_Campaign : Campaign
Campaign_Run "0..*" --> "1" Checklist_Version : ChecklistVersion
Campaign_Run "1" --> "0..*" Campaign_Audience_Entry : CampaignAudienceEntries_grid
Campaign_Audience_Entry "0..*" --> "1" Campaign_Run : CampaignRun
Campaign_Audience_Entry "0..*" --> "1" Supplier_Abstract : Supplier
Campaign_Audience_Entry "0..*" --> "0..1" Supplier_Parent_Company : ParentCompany
Campaign_Audience_Entry "0..*" --> "0..1" Supplier_Segment : SupplierSegment
Campaign_Audience_Rule "0..*" --> "0..1" Supplier_Segment : SegmentValue
Campaign_Audience_Entry "0..*" --> "0..1" Supplier_Type : SupplierType
Campaign_Audience_Entry "0..*" --> "0..1" Facility_Type : FacilityType
Campaign_Audience_Entry "0..*" --> "0..1" Supplier_Status : SupplierStatus
Campaign_Audience_Entry "0..*" --> "1" Selection_Outcome : SelectionOutcome
Campaign_Audience_Entry "0..*" --> "0..1" Selection_Outcome : OverrideSelectionOutcome
Campaign_Audience_Entry "0..*" --> "1" Selection_Outcome : SelectionOutcomeCalculated
Abstract_Supplier_Task <|-- Supplier_Survey
Abstract_Supplier_Task "0..*" --> "1" Supplier_Abstract : Supplier
Abstract_Supplier_Task "0..*" --> "0..1" Supplier_Specific_Role : AssignedRole
Supplier_Survey "0..1" --> "1" Campaign_Audience_Entry : AudienceEntry
Supplier_Survey "0..*" --> "1" Campaign_Run : CampaignRun
Supplier_Survey "0..*" --> "0..1" Supplier_Contact : RespondingContact
Abstract_Supplier_Task "0..*" --> "0..1" Checklist_Version : ChecklistVersion
Supplier_Question_Answer "0..*" --> "1" Abstract_Supplier_Task : WorkItem
Supplier_Question_Answer "0..*" --> "1" Checklist_Question_Version : QuestionVersion
Supplier_Question_Answer "0..*" --> "0..1" Checklist_Question_Choice_Version : Answer - Choice
Supplier_Question_Answer "0..*" --> "0..*" Checklist_Question_Choice_Version : Answer - Choices
Supplier_Question_Answer "0..*" --> "0..1" Employee : RespondedBy
```

Cardinalities for new elements are proposed logical constraints. The baseline parent/facility multiplicity follows the baseline register's inference. Auxiliary actor, workflow, and target references are specified below. `Answer - Choice` is the M:1 single-choice relationship and `Answer - Choices` is the M:N multiple-choice relationship; the latter uses platform relationship/map metadata rather than a separate business answer object. Actual Intelex relationship/map identifiers remain build-time metadata.

## 4. Field conventions

All new record objects use platform identity, Created By, Date Created, Modified By, and Date Modified where available. Operational objects have a system-generated Record No. display identifier. Configuration objects use Name, except questions/choices, which display Code and label, and rules, which display a calculated description. Do not declare a second Id if the platform provides one.

In the tables, **Y** is required at creation, **C** is conditionally required at the named transition, and **N** permits null. Ref means a logical M:1 relationship unless explicitly described otherwise. A blank default is null, not a guessed business value. Names/codes use Text(255) unless noted; descriptions and snapshots use long text with platform capacity to be validated. Dates with times are stored consistently in UTC and rendered using the campaign timezone. Business durations use calendar days initially; business-day calendars are not assumed.

Checklist and Checklist Question authoring records remain editable to prepare the next publication. Publish-generated Checklist Version and Checklist Question Version records and issued operational snapshots are immutable. Other configuration follows its stated draft/active lifecycle. Runtime fields are system-maintained except where an authorized action is specified. Supplier Survey and Campaign Run evidence uses native workflow history, object audit trails, execution logs, and platform notification logs; no dedicated campaign, survey, or task event object is configured.

## 5. New configuration objects and fields

### 5.1 Checklist

Reusable authoring record and identity for a checklist. This is shared configuration used by Supplier Surveys and templated Supplier Tasks. It has no business workflow. Its relationship grids are inverse navigation over the child-side M:1 fields; they do not create duplicate relationships.

| Field | Type | Required | Default / behavior |
|---|---|---|---|
| Name | Text | Y | Administrator; display name |
| Description | Text | N | Business purpose |
| Instructions | Text | N | Administrator-authored supplier instructions; copied to a new Checklist Version by default-value expression when Publish runs |
| Active? | Boolean | Y | Yes; controls new selection, preserves historical references |
| Sort | Integer | N | Dropdown order |
| Checklist Versions | 1:M relationship grid to Checklist Version | N | Inverse of Checklist Version.Checklist; displays all published snapshots for this Checklist |
| Checklist Questions | 1:M relationship grid to Checklist Question | N | Inverse of Checklist Question.Checklist; authoring grid used to maintain the current question configuration |

### 5.2 Checklist Version

| Field | Type | Required | Default / behavior |
|---|---|---|---|
| Checklist | Ref Checklist | Y | Parent context; child side of Checklist.Checklist Versions |
| Version Number | Positive integer | Y | Next number within Checklist; unique pair |
| Name | Calculated text | Y | Checklist name plus version; display name |
| Active? | Boolean | Y | System maintained; True only when this is the most recently published version for its Checklist, otherwise False |
| Instructions | Text | N | Defaults from Checklist.Instructions at publication and preserves the supplier instructions for this immutable version |
| Checklist Question Versions | 1:M relationship grid to Checklist Question Version | N | Inverse of Checklist Question Version.Checklist Version; populated by Publish |
| Published By | Ref Employee |  | Set by Publish |
| Published On | Datetime |  | Set by Publish |

Publish validates the Checklist, its current Checklist Questions, and every related Checklist Question Choice. It creates the next immutable Checklist Version, defaults its Instructions from Checklist.Instructions, and creates one Checklist Question Version for every related Checklist Question. Each new question-version scalar and Choice List field is populated automatically from the corresponding Checklist Question field by default-value expression. For each new Checklist Question Version, Publish then creates one Checklist Question Choice Version for every current Checklist Question Choice belonging to its source Checklist Question and defaults all choice fields from that source record. The new Checklist Version is set Active? = TRUE and every older version for the same Checklist is set Active? = FALSE as one publication operation. Version, question-version, and choice-version creation plus active-flag changes are atomic and retry-safe. Changes are made on the Checklist, Checklist Question, or Checklist Question Choice authoring records and require another Publish; prior versions, prepared/issued survey runs, and generated supplier tasks remain unchanged. Profile-only versions may have zero questions, but run preparation then requires Campaign.Supplier Profile Change Enabled? = TRUE.

### 5.3a Checklist Question

| Field | Type | Required | Default / behavior |
|---|---|---|---|
| Checklist | Ref Checklist | Y | Parent; child side of Checklist.Checklist Questions |
| Code | Text | Y | Max 150 char, unique within Checklist |
| Question Text | Text | Y | Supplier-facing label; source for the same field on a published Question Version |
| Guidance | Text | N | Optional supplier guidance |
| Display Order | Number | Y | Unique within Checklist |
| Answer Type | Choice | Y | Text, Float, File, Date, Yes/No, Choice, Choices |
| Choice List | Ref Checklist Choice List | C | Visible and required only when Answer Type is Choice or Choices; otherwise hidden and null |
| Required? | Boolean | Y | Yes; administrator may change before the next publication |
| Minimum / Maximum | Float | N | Float validation only; minimum must not exceed maximum |
| Maximum Answer Text Length (in Characters) | Number | N | Text validation, bounded by 4000, non-negative |
| Checklist Question Versions | 1:M relationship grid to Checklist Question Version | N | Inverse of Checklist Question Version.Checklist Question; displays every published snapshot of this question |
| Checklist Question Choices | 1:M relationship grid to Checklist Question Choice | N | Generated from all Checklist Choices in the selected Choice List on initial save |

Checklist Question is the editable authoring source and mirrors the scalar configuration fields of Checklist Question Version. On initial save of a Choice or Choices question, the system creates one Checklist Question Choice for every Checklist Choice in the selected Choice List. Generation is retry-safe and must not duplicate rows. After generated rows exist, Choice List is locked. A user may change it only after manually deleting every existing Checklist Question Choice for that question; saving the permitted replacement then generates a fresh set from the newly selected list. Initial scope uses a flat ordered checklist. Conditional branching, repeating answer groups, and scoring aggregation require a later extension if the actual shutdown checklist needs them. Yes/No answers are nullable so unanswered and No remain distinct.

### 5.3b Checklist Question Version

| Field                                      | Type               | Required | Default / behavior                                           |
| ------------------------------------------ | ------------------ | -------- | ------------------------------------------------------------ |
| Checklist Version                          | Ref Checklist Version | Y     | Parent; set by Publish and shown in the parent's relationship grid |
| Checklist Question                         | Ref Checklist Question | Y    | Stable question identity; set by Publish; must belong to the same Checklist as Checklist Version |
| Code                                       | Text               | Y        | Defaults from Checklist Question.Code; unique within Version |
| Question Text                              | Text               | Y        | Defaults from Checklist Question.Question Text               |
| Guidance                                   | Text               | N        | Defaults from Checklist Question.Guidance                    |
| Display Order                              | Number             | Y        | Defaults from Checklist Question.Display Order; unique within Version |
| Answer Type                                | Choice             | Y        | Defaults from Checklist Question.Answer Type                 |
| Choice List                                | Ref Checklist Choice List | C   | Defaults from Checklist Question.Choice List; required only when Answer Type is Choice or Choices |
| Required?                                  | Boolean            | Y        | Defaults from Checklist Question.Required?                   |
| Minimum / Maximum                          | Float              | N        | Default from the corresponding Checklist Question fields     |
| Maximum Answer Text Length (in Characters) | Number             | N        | Defaults from the corresponding Checklist Question field     |
| Checklist Question Choice Versions         | 1:M relationship grid to Checklist Question Choice Version | N | Published choice instances created for this Question Version |

Publish creates Checklist Question Version records; administrators do not maintain their mirrored scalar or Choice List fields independently. Default-value expressions populate every mirrored field from the referenced Checklist Question, and publication validation must fail if any required source value is absent or any expression cannot be evaluated. Published question versions are immutable.

### 5.4a Checklist Choice List

| Field | Type | Required | Default / behavior |
|---|---|---|---|
| Code | Text | Y | Unique reusable list code |
| Label | Text | Y | Administrative display name |
| Description | Text | N |  |
| Choices | 1:M relationship grid to Checklist Choice | N | Reusable values copied into Checklist Question Choice when a question is initially saved |

Choice Lists are reusable authoring configuration. Changes to a list do not silently update already generated Checklist Question Choice rows. Administrators must deliberately delete a question's generated rows before changing its selected Choice List and regenerating from the replacement.

### 5.4b Checklist Choice

| Field | Type | Required | Default / behavior |
|---|---|---|---|
| Choice List | Ref Checklist Choice List | Y | Parent |
| Code | Text | Y | Unique within Choice List |
| Label | Text | Y | Display value |
| Display Order | Number | Y | Unique within Choice List |
| Is Not Applicable | Boolean | Y | No |
| Points | Float | N | Scoring value |
| Max Points | Calculated float | N | Equals Points unless Is Not Applicable = TRUE; no calculated value when not applicable |
| Weight | Float | N | Optional weighting value |
| Background Color | Ref existing Color | N | Optional display background color |
| Text Color | Ref existing Color | N | Optional display text color |

### 5.4c Checklist Question Choice

Question-scoped generated copy of a Checklist Choice. These rows allow a question to retain its generated values independently of later changes to the reusable Choice List.

| Field | Type | Required | Default / behavior |
|---|---|---|---|
| Checklist Question | Ref Checklist Question | Y | Parent; appears in Checklist Question.Checklist Question Choices |
| Choice List | Ref Checklist Choice List | Y | Copied from Checklist Choice.Choice List |
| Code | Text | Y | Copied from Checklist Choice.Code; unique within Checklist Question |
| Label | Text | Y | Copied from Checklist Choice.Label |
| Display Order | Number | Y | Copied from Checklist Choice.Display Order; unique within Checklist Question |
| Is Not Applicable | Boolean | Y | Copied from Checklist Choice.Is Not Applicable |
| Points | Float | N | Copied from Checklist Choice.Points |
| Max Points | Calculated float | N | Equals Points unless Is Not Applicable = TRUE; no calculated value when not applicable |
| Weight | Float | N | Copied from Checklist Choice.Weight |
| Background Color | Ref existing Color | N | Copied from Checklist Choice.Background Color |
| Text Color | Ref existing Color | N | Copied from Checklist Choice.Text Color |
| Checklist Question Choice Versions | 1:M relationship grid to Checklist Question Choice Version | N | Inverse history of published instances created from this authoring choice |

### 5.4d Checklist Question Choice Version

Immutable published instance of one Checklist Question Choice for one Checklist Question Version. Publish creates these records; administrators do not maintain them directly. Supplier answers select these versioned records so labels, order, scoring, applicability, weighting, and colors remain aligned with the issued Question Version.

| Field | Type | Required | Default / behavior |
|---|---|---|---|
| Checklist Question Version | Ref Checklist Question Version | Y | Parent created by the same Publish operation; unique with Checklist Question Choice |
| Checklist Question Choice | Ref Checklist Question Choice | Y | Authoring source |
| Choice List | Ref Checklist Choice List | Y | Defaults from Checklist Question Choice.Choice List |
| Code | Text | Y | Defaults from Checklist Question Choice.Code; unique within Checklist Question Version |
| Label | Text | Y | Defaults from Checklist Question Choice.Label |
| Display Order | Number | Y | Defaults from Checklist Question Choice.Display Order; unique within Checklist Question Version |
| Is Not Applicable | Boolean | Y | Defaults from Checklist Question Choice.Is Not Applicable |
| Points | Float | N | Defaults from Checklist Question Choice.Points |
| Max Points | Calculated float | N | Equals Points unless Is Not Applicable = TRUE; no calculated value when not applicable |
| Weight | Float | N | Defaults from Checklist Question Choice.Weight |
| Background Color | Ref existing Color | N | Defaults from Checklist Question Choice.Background Color |
| Text Color | Ref existing Color | N | Defaults from Checklist Question Choice.Text Color |

Checklist Question Choice Version records are immutable. Publication validation requires at least one source Checklist Question Choice for every Choice or Choices question and rejects duplicate Codes or Display Orders within the resulting Checklist Question Version.

### 5.5 Survey Campaign

| Field | Type | Required | Default / behavior |
|---|---|---|---|
| Name | Text | Y | Administrator; display name |
| Description | Long text | N | Optional administrative description |
| Active? | Boolean | Y | The target requires an active campaign before scheduling or preparing runs. DEV allows preparation on an inactive campaign and checks Active? before starting surveys. |
| Checklist | Ref Checklist | Y | M:1 dropdown to the stable Checklist authoring record; run preparation resolves its current Active? = TRUE Checklist Version |
| Target Entity Level | Lookup | Y at run preparation | One level per campaign. DEV uses `TargetEntityLvl` on the existing Supplier Type lookup. Its stored choices are `Parent` and `Facility`, corresponding to Parent Company and Facility/Depot. The campaign field is optional until a run is prepared. |
| Recipient Role | Ref Supplier Management Role | C | Supplier Users classification; standard role only; required before run preparation |
| Internal Owner | Ref Employee | C | Active SIA campaign owner required before run preparation; handles unresolved routing |
| Escalation Role | Ref Supplier Management Role | C | Internal Users, standard role; required when native Intelex escalation is enabled |
| Schedule Mode | Choice | Y | Manual, Once, Recurring; default Manual |
| First Launch At | Datetime with timezone | C | Required for Once/Recurring |
| Frequency | Ref Recurrence Definition | C | M:1 dropdown; visible and required only when Schedule Mode = Recurring; hidden and cleared otherwise; selectable records must have Active? = TRUE and Name must not equal `One Time` |
| Response Days | Positive integer | C | Required before run preparation; no business deadline invented |
| Supplier Profile Change Enabled? | Boolean | Y | No; when Yes, authorized supplier users may edit approved profile fields and relationships directly on their owning records while the Supplier Survey is Open |
| Visibility Classification | Ref Visibility Classification | C | Required if survey security matrix mandates; shared metadata unresolved |
| Survey Campaign Audience Rules | 1:M relationship grid to Survey Campaign Audience Rule | N | Inverse, read-only related-record grid of Survey Campaign Audience Rule.Campaign |
| Campaign Runs | 1:M relationship grid to Campaign Run | N | Inverse, read-only related-record grid of Campaign Run.Campaign |
| [Helper] Campaign | Calculated text | Y | `CONCATENATE([Name], " (", [Record ID], ")")` |
| [Helper] Checklist | Calculated text | Y | `CONCATENATE([Checklist].[Name], " (", [Checklist].[Record ID], ")")` |
| [Helper] Active Checklist Version | Calculated text | Y | `JOIN(FILTER([Checklist].[Checklist Versions], [Active?] = TRUE), CONCATENATE([Name], " (", [Record ID], ")"), "")`; run preparation requires exactly one joined row and stores that same record in Campaign Run.Checklist Version |
| [Helper] Target Entity Level | Calculated text | Y in target | The target calls for a target-level display helper. The DEV run snapshot reads the selected level and its record ID directly from `TargetEntityLvl`. |
| [Helper] Recipient Role | Calculated text | N | When populated: `CONCATENATE([Recipient Role].[Name], " (", [Recipient Role].[Record ID], ")")` |
| [Helper] Internal Owner | Calculated text | N | When populated: `CONCATENATE([Internal Owner].[Display Name], " (", [Internal Owner].[Record ID], ")")` |
| [Helper] Escalation Role | Calculated text | N | When populated: `CONCATENATE([Escalation Role].[Name], " (", [Escalation Role].[Record ID], ")")` |
| [Helper] Visibility Classification | Calculated text | N | When populated: `CONCATENATE([Visibility Classification].[Name], " (", [Visibility Classification].[Record ID], ")")` |
| [Helper] Schedule | Calculated text | Y | `CONCATENATE("Mode=", [Schedule Mode], "<br>First Launch At=", FORMATDATETIME([First Launch At], "yyyy-MM-ddTHH:mm:sszzz"), "<br>Frequency=", [Frequency].[Name], "<br>Frequency Expression=", [Frequency].[Frequency], "<br>Response Days=", [Response Days])`; blank conditional values serialize as blank |
| [Helper] Profile Change | Calculated text | Y | `CONCATENATE("Supplier Profile Change Enabled=", [Supplier Profile Change Enabled?])` |
| [Helper] Audience Rules | Calculated text | N | DEV field `HeAudienceRules` uses `JOIN(CaAudienceRules.HelRuleSnapshot,"<br><br>")` for the readable snapshot. Each row includes its Group Number and Order. The joined rows can appear in any sequence. |

The target scheduling and routing design also requires an active campaign, valid roles, exactly one active Checklist Version and complete schedule and notification settings before preparation. The settings below describe the audience configuration verified in SIA-SummitDEV on December 1, 2026.

#### DEV campaign evaluation

The administrator chooses **Parent** or **Facility** and enters the rules on the campaign. Intelex builds an expression from the related rule rows. The campaign form shows the editable criteria and omits the generated expression. [Survey Campaign form](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Setup/Form/View/7fcb9202-fa08-4dab-ad99-019dd26dbd31)

| Field | Type / relationship | Req | Default / calculation | Editability and visibility | Automation / lifecycle |
|---|---|---|---|---|---|
| [[Helper] Audience Evaluation](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Setup/Field/View/3c2beff8-fdd7-4728-896f-e82ed7d4b03e) (`AudienceEval`) | Calculated Text | N | Field calculation below. Zero rows produce the text `1`. | Read-only, omitted from the campaign form and reporting | Run Create copies the current expression into `SavedAudEval`. Later rule edits apply to future runs. |

```text
IF(COUNT(CaAudienceRules.Id)=0,"1",CONCATENATE("IF(LEN(",JOIN(CaAudienceRules.BeginRuleTest,""),"'|",JOIN(CaAudienceRules.GroupNumber,"||"),"|'",JOIN(CaAudienceRules.RuleGroupTest,""),")>0,1,0)"))
```

The expression starts with a marker for each rule's group. For example, two rules in group 3 and one in group 19 can produce `|3||3||19|`. A failed rule removes every copy of its own marker. A passing rule leaves the markers alone. At least one surviving marker means that every rule in that group passed. The result is independent of the order in which the rows are joined. [DEV rule expressions](#dev-rule-expressions) · [JOIN behavior](https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/summit-practice/xscript/articles/JOIN.md#what-join-does) · [SUBSTITUTE behavior](https://github.com/Summit-EHSQ/intelex-product-reference/blob/03f0ecc1014c32fc1edf7784c9d1bb4fee43eb03/platform/sources/summit-practice/xscript/articles/SUBSTITUTE.md#what-substitute-does)

### 5.6 Recurrence Definition

This administrator-maintained shared configuration object supplies governed schedule choices to Survey Campaign and Supplier Tasks. `One Time` is reserved for Supplier Task Obligations and is not a recurring schedule expression evaluated by either scheduler. Survey Campaign.Frequency excludes it.

| Field | Type | Required | Default / behavior |
|---|---|---|---|
| Name | Text, maximum 255 characters | Y | Display name |
| Sort | Float | Y | Controls dropdown order; lower values appear first |
| Active? | Boolean | Y | Yes; inactive records remain available to history but cannot be newly selected |
| Frequency | Text | C | Recurrence expression; configure the field with `displayas="recurrence"`; required when Name is not `One Time` and null when Name = `One Time` |

Seed the object with the following records. Active? is Yes and Sort is the listed number. For recurring records, Name and Frequency contain the displayed value. The reserved One Time record has a null Frequency because no scheduler interprets it as a recurrence expression.

| Sort | Name | Frequency |
|---:|---|---|
| 0.0 | One Time | null |
| 1.0 | Monthly | Monthly |
| 2.0 | Quarterly | Quarterly |
| 3.0 | Semi Annually | Semi Annually |
| 4.0 | Annually | Annually |
| 5.0 | Every 2 Years | Every 2 Years |
| 6.0 | Every 5 Years | Every 5 Years |

### 5.7 Survey Campaign Audience Rule

Each row belongs to one campaign. Rules in the same group are ANDed; groups are ORed. Supplier Status eligibility is expressed through these rules rather than through a separate global eligibility object. Filters are restricted to governed attributes; arbitrary executable expressions are prohibited.

| Field | Type | Required | Default / behavior |
|---|---|---|---|
| Campaign | Ref Survey Campaign | Y | DEV uses the read-only `SurveyCampaign` relation, with inverse `CaAudienceRules` on the campaign. |
| Group Number | Positive integer | Y | Identifies the rules that must all pass together. Different groups are alternatives. |
| Order | Positive integer | Y | Carries the display order within a campaign and group. The target requires uniqueness within that group. The DEV run guard checks positivity and the evaluator works in any row order. |
| Attribute | Choice | Y | Supplier, Parent Company, Supplier Segment, Supplier Type, Facility Type, Supplier Status |
| Operator | Choice | Y | Equals or Not Equals |
| Supplier Value | Ref Supplier Abstract | C | For Supplier attribute |
| Parent Company Value | Ref Supplier Parent Company | C | For Parent Company attribute |
| Segment Value | M:1 to Supplier Segment, inverse disabled | C | For Supplier Segment. Use the flat dropdown with Segment Name, active values for new selections and the order defined in the [Supplier Segment contract](supplier-profile-technical-specification.md#44-supplier-segment). Show a previously stored inactive segment in existing rules. |
| Supplier Type Value | Ref OOTB Supplier Type | C | For Supplier Type |
| Facility Type Value | Ref OOTB Facility Type | C | For Facility Type |
| Supplier Status Value | Ref replacement Supplier Status | C | For Supplier Status |
| [Helper] Operand Value | Stored Text in DEV | Y | The existing [Set [Helper] Operand Value handler](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Setup/ObjectAction/View/5a866cfd-54e9-4f62-aca5-a783f625ae24) writes `HelOperandValue` on Create and Update. It uses the selected operand's name or lookup caption plus its record ID for display. |
| [Helper] Rule Snapshot | Calculated Text | Y | DEV uses `CONCATENATE("Group=",GroupNumber,"<br>Order=",Order,"<br>Attribute=",Attribute,"<br>Operator=",Operator,"<br>Value=",HelOperandValue)` for `HelRuleSnapshot`. The campaign joins these rows to preserve readable evidence of the criteria. |

ADR-141 recaptions the existing hierarchy as Supplier Segment. Keep its stored record references. Update the audience rule attribute caption, its Segment Value selector, and the create-time Supplier Segment snapshot binding together. Retain the existing attribute identity where the platform supports separate captions. If rules store the caption as text, migrate existing configuration values and update the operand expression in the same deployment. Preserve issued audience entries and stored run configuration snapshots without re-evaluation. The calculated Attribute Snapshot can display the new caption over the same frozen segment reference. [Supplier Segment design](supplier-profile-technical-specification.md#44-supplier-segment)

Exactly one operand appropriate to Attribute is populated. Invalid attribute/entity-level combinations block run preparation. A campaign may use one or more Supplier Status rules and the standard AND-within-group/OR-between-groups semantics to define its eligible statuses. If no Supplier Status rule exists, status does not filter that campaign's audience; there is no hidden global status test. The administrator must see the resulting preview count and applied criteria before launch. Null source values do not satisfy Equals or Not Equals. Audience rules never override record security, and survey code may not edit Supplier Status.

Survey reminders and escalations use native Intelex platform functionality. No Campaign Reminder Rule business object is configured. Native reminder configuration must stop when the Supplier Survey leaves the applicable open stage, respect due-date changes, resolve currently authorized recipients, and retain available platform delivery/audit evidence.

#### DEV rule expressions

Each rule contributes one comparison using the selected attribute, `Operator.Value` (`=` or `<>`) and the selected record's ID. The six allowed field bindings are listed below. The rule-entry form exposes the attribute, operator and corresponding value selector. All three generated fields are read-only Text, excluded from reporting and omitted from the form. [Survey Campaign Audience Rule form](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Setup/Form/View/1d7dd93f-720d-4be9-af24-9a3b153f9421)

| Field | Type / relationship | Req | Default / calculation | Editability and visibility | Automation / lifecycle |
|---|---|---|---|---|---|
| [[Helper] Audience Rule Predicate](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Setup/Field/View/8916c09d-fa2b-4395-be26-44222fac2daf) (`RulePredicate`) | Calculated Text | N | Field calculation selects one binding below and emits a numeric comparison. An unknown attribute, unknown operator or missing selected operand produces the text `0`. | Read-only, internal | Feeds the group comparison. Run Create rejects an invalid row. |
| [[Helper] Begin Audience Group Test](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Setup/Field/View/8f8fd707-da0d-483e-93f0-35f13a1351c2) (`BeginRuleTest`) | Calculated Text | N | Literal `"SUBSTITUTE("`, once per rule | Read-only, internal | Supplies one opening function for each comparison in `AudienceEval`. |
| [[Helper] Audience Group Test](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Setup/Field/View/5d25d9b5-7cb8-481e-b3b0-ad7e0868029f) (`RuleGroupTest`) | Calculated Text | N | Field calculation shown below. A passing rule selects the absent marker `!`. A failed rule selects its own complete group marker. | Read-only, internal | Provides the search term, empty replacement and closing parenthesis for one `SUBSTITUTE`. |

| DEV Attribute.Value | Selected operand ID on the rule | Field on the prepared entry | Current value read before issuance |
|---|---|---|---|
| Supplier | `SupplierValueId` | `SupplierId` | `SupplierId` |
| Parent Company | `ParCompanyValueId` | `ParentCompanyId` | `FETCHVALUE('SupplierMgmt_FacilityObject','ParentCompanyId','Id Ascending','Id','=',SupplierId)` |
| Supplier Category | `CategoryValueId` | `SupplieCategoryId` | `Supplier.SupCategoryId` |
| Supplier Type | `SuppliTypeValueId` | `SupplierTypeId` | `Supplier.SupplierTypeId` |
| Facility Type | `FaciliTypeValueId` | `FacilityTypeId` | `FETCHVALUE('SupplierMgmt_FacilityObject','FacilityTypeId','Id Ascending','Id','=',SupplierId)` |
| Supplier Status | `SuppStatusValueId` | `SupplierStatusId` | `Supplier.NSupplierStatusId` |

`RulePredicate` uses the following field calculation. Only bound field paths, the selected ID and one of the two permitted operators contribute to the comparison.

```text
IF(OR(Operator.Value="=",Operator.Value="<>"),
  IF(AND(Attribute.Value="Supplier Status",SuppStatusValueId<>NULL),
     CONCATENATE("IF(AND(Supplier.NSupplierStatusId<>NULL,CONCATENATE(Supplier.NSupplierStatusId)",IF(Operator.Value="=","=","<>"),"'",SuppStatusValueId,"'),1,0)"),
  IF(AND(Attribute.Value="Supplier",SupplierValueId<>NULL),
     CONCATENATE("IF(AND(SupplierId<>NULL,CONCATENATE(SupplierId)",IF(Operator.Value="=","=","<>"),"'",SupplierValueId,"'),1,0)"),
  IF(AND(Attribute.Value="Parent Company",ParCompanyValueId<>NULL),
     CONCATENATE("IF(AND(FETCHVALUE('SupplierMgmt_FacilityObject','ParentCompanyId','Id Ascending','Id','=',SupplierId)<>NULL,CONCATENATE(FETCHVALUE('SupplierMgmt_FacilityObject','ParentCompanyId','Id Ascending','Id','=',SupplierId))",IF(Operator.Value="=","=","<>"),"'",ParCompanyValueId,"'),1,0)"),
  IF(AND(Attribute.Value="Supplier Category",CategoryValueId<>NULL),
     CONCATENATE("IF(AND(Supplier.SupCategoryId<>NULL,CONCATENATE(Supplier.SupCategoryId)",IF(Operator.Value="=","=","<>"),"'",CategoryValueId,"'),1,0)"),
  IF(AND(Attribute.Value="Supplier Type",SuppliTypeValueId<>NULL),
     CONCATENATE("IF(AND(Supplier.SupplierTypeId<>NULL,CONCATENATE(Supplier.SupplierTypeId)",IF(Operator.Value="=","=","<>"),"'",SuppliTypeValueId,"'),1,0)"),
  IF(AND(Attribute.Value="Facility Type",FaciliTypeValueId<>NULL),
     CONCATENATE("IF(AND(FETCHVALUE('SupplierMgmt_FacilityObject','FacilityTypeId','Id Ascending','Id','=',SupplierId)<>NULL,CONCATENATE(FETCHVALUE('SupplierMgmt_FacilityObject','FacilityTypeId','Id Ascending','Id','=',SupplierId))",IF(Operator.Value="=","=","<>"),"'",FaciliTypeValueId,"'),1,0)"),
  "0")))))),
  "0")
```

For example, the first expression below is the predicate produced for **Supplier Status → Not Equals → Active** in DEV. The ID comes from the selected status record. The null check makes a blank supplier status fail either comparison. The second expression is the saved `RuleGroupTest` calculation, which attaches the comparison to the numeric group.

```text
IF(AND(Supplier.NSupplierStatusId<>NULL,CONCATENATE(Supplier.NSupplierStatusId)<>'9f71cd95-bba1-43fe-8800-d40cb9afb16b'),1,0)

CONCATENATE(",IF(",RulePredicate,"=1,'!','|",GroupNumber,"|'),'')")
```

## 6. New operational objects and fields

### 6.1 Campaign Run

A separate run preserves each recurrence. Reusing a previous run would incorrectly combine different survey periods.

| Field | Type | Required | Default / behavior |
|---|---|---|---|
| Campaign | Ref Survey Campaign | Y | Initiation context |
| Display Field | Calculated text | Y | Concatenate Campaign Name, ` - `, and the renamed Scheduled Occurrence field: `CONCATENATE([Campaign].[Name], " - ", FORMATDATETIME([Start Date / Time], "yyyy-MM-ddTHH:mm:sszzz"))` |
| Start Date / Time | Datetime with timezone enabled | Y | Scheduled or manually selected start of this run; unique with Campaign for idempotent creation |
| Checklist Version | Ref Checklist Version | Y | Frozen active version resolved from Campaign.Checklist at run preparation |
| [Configuration Snapshot](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Setup/Field/View/849a0dc5-aace-4727-9b32-997a04e4e7ec) | Stored Text displayed as HTML | Y | DEV default expression at run creation is shown below. The field is read-only. The target Preparing stage finalizes this human-readable snapshot before moving the run onward. |
| Campaign Audience Entries | 1:M relationship grid to Campaign Audience Entry | N | `AudienceEntries` is the inverse of Campaign Audience Entry.Campaign Run. The DEV columns appear below in display order. |
| Launched At / Closed At | Datetime each | N | Set by successful launch / closure |
| Launched By | Ref Employee | N | Human launch actor; automated initiation is identified through native workflow history and scheduler metadata |
| Owner | Ref Employee | Y | Copied from campaign; responsible person for Preparing, Ready, Issuing, and Open; explicit reassignment is audited |

The **target workflow** uses Preparing, Ready, Issuing and Open, with Closed and Cancelled as termination states. A failed operation stays in its applicable stage with evidence in native history, execution logs and object audit. The target requires preparation to store the complete snapshot or fail, encode interpolated text before adding the literal `<br>` markup, and leave the stored evidence intact for later review. HTML encoding and the full multi-stage workflow remain release acceptance checks. Counts come from related audience entries and surveys. Native reminder settings and delivery logs belong to the platform.

#### DEV run preparation

DEV creates a run in **Ready**. The **Create Campaign Audience Entries** handler executes the following steps on Create. [Create Campaign Audience Entries](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Setup/ObjectAction/View/6f5d0089-7681-49b6-8232-b66042dfcfbc)

1. Validate that the campaign has a target entity level. Reject any rule with `RulePredicate = "0"` or with Group Number or Order less than or equal to zero. For a Parent campaign, also reject rules on Parent Company or Facility Type. A valid campaign with zero rules proceeds.
2. Set `SavedAudEval = SurveyCampaign.AudienceEval` before creating entries. An explicit `1` means the run was prepared with zero rules. A blank on an older run means it has no saved evaluation.
3. Set `AbstractRecords` to `GETDATA("SupplierMgmt_SupAbstractObject","*","Deleted","<>",TRUE,"SupplierTypeId","=",SurveyCampaign.TargetEntityLvl.Id,"SupplierTypeId","<>",NULL)`. This selects every non-deleted supplier with the matching entity level, including suppliers that will eventually be excluded.
4. Set `AbstractRecords.CampRunRecordID = Id`, then `AbstractRecords.AudEntryRecords = TRUE`. The existing Supplier Abstract update handler inserts a Campaign Audience Entry with both the run and supplier references, then clears its generation flags. The existing run/supplier uniqueness rule protects the pair. The entry's Create handler then captures supplier details and records its decision. [Generate Campaign Audience Entry Records](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Setup/ObjectAction/View/ed88108f-c653-445c-91c4-8f41a4eb167c) · [Populate Audience Entry and Update Selection Outcome](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Setup/ObjectAction/View/c6205d09-c151-4a12-8303-577fbdd124b6)

| Field | Type / relationship | Req | Default / calculation | Editability and visibility | Automation / lifecycle |
|---|---|---|---|---|---|
| [[Helper] Saved Audience Evaluation](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Setup/Field/View/579c3360-ecfc-411b-b76e-09fa6e563d9e) (`SavedAudEval`) | Stored Text | N in field settings | No field default. Run Create copies `SurveyCampaign.AudienceEval`. | Read-only, omitted from the run form and reporting | Frozen once for this run. Both entry preparation and the pre-issuance recheck use it. |
| [[Helper] Relation to All Supplier Abstract Records](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Setup/Field/View/b9b21033-9399-49f0-b24f-9a514e41adad) (`AbstractRecords`) | M:M to Supplier Abstract | N | The former all-supplier default was removed. Run Create assigns only suppliers at the selected target level in step 3. | Existing related-record grid | Supplies the records that create audience entries in step 4. |

The separate `ConfiguSnapshot` default uses the expression below to capture the readable criteria, including the target lookup value and ID. The entry handlers evaluate only `SavedAudEval`.

```text
CONCATENATE("Campaign=",SurveyCampaign.HelperCampaign,"<br>Checklist=",SurveyCampaign.HelperChecklist,"<br>Checklist Version=",SurveyCampaign.ChecklisVersion,"<br>Target Entity Level=",SurveyCampaign.TargetEntityLvl.Value," (",SurveyCampaign.TargetEntityLvl.Id,")<br>Recipient Role=",SurveyCampaign.HeRecipientRole,"<br>Internal Owner=",SurveyCampaign.HeInternalOwner,"<br>Escalation Role=",SurveyCampaign.HEscalationRole,"<br>Visibility Classification=",SurveyCampaign.HelperVisClass,"<br>Schedule:<br>",SurveyCampaign.HelperSchedule,"<br>Profile Change=",SurveyCampaign.HeProfileChange,"<br>Audience Rules:<br>",SurveyCampaign.HeAudienceRules)
```

On the run, **Campaign Audience Entries → List All** shows Supplier, [Helper] Audience Rule Match?, Selection Outcome, Override Selection Outcome, Selection Outcome (Calculated) and Selection Reason (Calculated). This lets the owner compare the rule result with the final selection decision and reason before starting surveys. [Campaign Run form](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Setup/Form/View/0409ba7c-fae4-48e1-99df-c3971448d292)

When `HelperStartRun` changes to Yes, the DEV run update handler requires an active campaign and a nonblank `SavedAudEval`. If either check fails it raises an error before changing the stage. A run prepared before this feature needs a newly prepared run to issue surveys. For an eligible run the handler sets workflow stage `SurveInProgress`, sets status **Survey In Progress**, then sets `AudienceEntries.HGenerateSurvey = TRUE` for every entry so each supplier is reconsidered. [Send out Surveys and Start Campaign Run](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Setup/ObjectAction/View/93b5f0ee-7b40-41ec-84c5-00c6ab984cd1)

### 6.2 Selection Outcome

Governed outcomes replace the earlier choice values and allow inactive historical values to remain reportable.

| Field | Type | Required | Default / behavior |
|---|---|---|---|
| Name | Text, maximum 255 characters | Y | Unique display value |
| Active | Boolean | Y | Yes; filters manual Override Selection Outcome choices. The required Included and Excluded system records remain active while the feature is enabled. |
| Sort | Float | Y | Controls display order; lower values appear first |

Seed active records in this order: Included (`1.0`) and Excluded (`2.0`). Enforce Name uniqueness; the base calculation resolves exactly one record by the name produced solely from `[Helper] Audience Rule Match?`.

### 6.3 Campaign Audience Entry

Each entry records one candidate supplier for one run. The grid retains excluded suppliers so the owner can review the decision and record an exception. In SIA-SummitDEV the object is `SupRelationMgmt_CaAudienceEntryObject`. Its existing uniqueness rule covers the Campaign Run and Supplier pair.

| Field | Type / relationship | Req | Default / calculation in DEV | Editability and visibility | Automation / lifecycle |
|---|---|---:|---|---|---|
| Campaign Run (`CampaignRun`) | M:1 to Campaign Run | Y | Bound at insertion through `CampaignRunAudienceEntriesId` | Read only | Appears in the run’s `AudienceEntries` grid |
| [Supplier](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Setup/Field/View/f7b3195a-f023-4fdd-918f-b34671a9386e) | M:1 to Supplier Abstract | Y | Sets `SupplierId` to the candidate supplier ID | Read only | Supplies the identity for both evaluations |
| Type of Supplier Entity (target) | Supplier entity discriminator | Y | SS-24 specifies a separate copy with values Supplier Facility and Supplier Parent Company | Read only in target | DEV uses Supplier Type with values Facility and Parent |
| [Parent Company](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Setup/Field/View/cd013c60-5817-4489-9fc2-8bb3efe4069b) | M:1 to Supplier Parent Company | N | Facility’s `ParentCompanyId`, blank for a parent | Read only | Snapshot on Create |
| [Supplier Category](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Setup/Field/View/ac52d9d9-11e6-4594-9d31-113706a3435e) (target caption Supplier Segment) | M:1 to supplier category/segment, inverse disabled in target | N | `SupplieCategoryId = Supplier.SupCategoryId` | Read only | Snapshot on Create. ADR-141 retains the reference when recaptioned |
| [Supplier Type](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Setup/Field/View/6f2d69fb-5a9d-4d66-a419-b807a4d1f73d) | Supplier Type lookup | N | Resolves `SupplierTypeId` by `Supplier.SupplierType.Value` | Read only | Snapshot on Create |
| [Facility Type](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Setup/Field/View/749a532b-eba0-4710-8fc8-86009cadc404) | Facility Type lookup | N | Facility’s `FacilityTypeId`, blank for a parent | Read only | Snapshot on Create |
| [Supplier Status](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Setup/Field/View/fc4bd416-810f-477f-a9c4-32cfd18765ad) | M:1 to replacement Supplier Status | N | `SupplierStatusId = Supplier.NSupplierStatusId` | Read only | Snapshot on Create. A blank value fails either rule operator |
| [[Helper] Audience Rule Match?](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Setup/Field/View/58897958-cfe7-4515-bc39-408e1f36ac8a) (`AudienRuleMatch`) | Stored Yes/No | Y | True when the saved expression returns 1, otherwise false | Read only | Evaluated on Create and at the pre-issuance recheck |
| [Selection Outcome](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Setup/Field/View/972e14d6-b06a-4959-8b67-cd516d366647) (`SelectioOutcome`) | Stored M:1 to Selection Outcome | Y | Default Excluded. Resolve Included or Excluded from `AudienRuleMatch` | Read only | Base decision before any override |
| [Selection Reason](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Setup/Field/View/7482cc27-e1e8-4989-ab27-762621c88904) (`SelectionReason`) | Stored text | N | `IF(AudienRuleMatch=TRUE,"Included",NULL)` | Read only | Rewritten with the base decision |
| Override Selection Outcome (`OverSelectOut`) | M:1 to Selection Outcome | N | Blank until selected | Editable by an authorized owner while Ready | A changed override must reference an active outcome and have a reason |
| Override Reason (`OverrideReason`) | Text | Conditional | Required with an override, otherwise blank | Editable with the override while Ready | A changed reason must pass the same validation |
| [Selection Outcome (Calculated)](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Setup/Field/View/c2204002-970a-4e9d-bd2a-c03554cb3090) (`OutcoCalculated`) | Stored M:1 to Selection Outcome | Y | Default Excluded. `IFNULL(OverSelectOutId,SelectioOutcomeId)` | Read only | Effective decision used by survey generation |
| [Selection Reason (Calculated)](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Setup/Field/View/2442b65f-0793-4a50-8b1d-17d50e5a6b0d) (`ReasoCalculated`) | Stored text | N | `IF(OverSelectOutId<>NULL,OverrideReason,SelectionReason)` | Read only | Effective reason shown in the run grid |
| Attribute Snapshot (`AttribuSnapshot`) | Calculated text | Y | Displays the supplier and the labels for the saved parent company, category, supplier type, facility type and status references | Read only | The recorded references survive a recheck. The target also displays Type of Supplier Entity and the Supplier Segment caption |
| [Evaluated At](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Setup/Field/View/3dbf1ba6-6620-4eb7-a783-21ea35b0f5bc) (`EvaluatedAt`) | Date and time with timezone | Y | `NOW()` | Read only | Stamped on preparation, pre-issuance evaluation and a change of override outcome. A reason-only edit preserves the timestamp |
| [[Helper] Generate Survey](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Setup/Field/View/49642f31-423b-460a-a41f-0daf4999215f) (`HGenerateSurvey`) | Stored Yes/No | N | False | Read only | Run start sets this flag on every candidate and triggers the entry Update handler |

#### DEV entry creation

**Populate Audience Entry and Update Selection Outcome** runs on Create. [Open the action handler](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Setup/ObjectAction/View/c6205d09-c151-4a12-8303-577fbdd124b6)

1. Copy Supplier Type, Supplier Category and Supplier Status. For Supplier Type use `FETCHVALUE("SupplierMgmt_SupplierTypeObject","Id","Value Ascending","Value","=",Supplier.SupplierType.Value)`. For a facility, look up Parent Company and Facility Type on `SupplierMgmt_FacilityObject` by supplier ID. For a parent supplier, leave those fields blank.
2. Read `CampaignRun.SavedAudEval`. A new run with zero rules has the explicit value `1`. A blank value identifies an older run and skips this branch. When the value is present, the assignment below uses the entry’s saved fields in place of the five current supplier lookups and sets the Boolean. `SupplierId` already addresses the correct supplier.
3. Set `SelectioOutcomeId` with `FETCHVALUE("SupRelationMgmt_SelectOutcomeObject","Id","Sort Ascending","Name","=",IF(AudienRuleMatch=TRUE,"Included","Excluded"))`. Set the base reason, effective outcome, effective reason and evaluation time in that order. A supplier that fails all groups stores **No**, **Excluded** and a blank base reason. An owner can subsequently override that entry to Included while the rule result stays No.

The Set Field Value expression for `AudienRuleMatch` is shown with line breaks for readability.

```text
EVAL(
  SUBSTITUTE(
    SUBSTITUTE(
      SUBSTITUTE(
        SUBSTITUTE(
          SUBSTITUTE(CampaignRun.SavedAudEval,
            "FETCHVALUE('SupplierMgmt_FacilityObject','ParentCompanyId','Id Ascending','Id','=',SupplierId)", "ParentCompanyId"),
          "FETCHVALUE('SupplierMgmt_FacilityObject','FacilityTypeId','Id Ascending','Id','=',SupplierId)", "FacilityTypeId"),
        "Supplier.NSupplierStatusId", "SupplierStatusId"),
      "Supplier.SupCategoryId", "SupplieCategoryId"),
    "Supplier.SupplierTypeId", "SupplierTypeId")
) = 1
```

#### DEV override and pre-issuance evaluation

**Validate audience selection override** runs when either override field changes. The workflow status must be Ready. The owner may clear both fields or choose an active outcome and enter a reason containing non-whitespace text. An invalid edit fails to save. [Open the validation rule](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Setup/ObjectBusinessRule/View/d17552cf-a763-4f6b-947d-64328226dd89)

```text
OR(
  NOT(OR(ISCHANGED(OverSelectOutId),ISCHANGED(OverrideReason))),
  AND(CampaignRun.Workflow.Status.Name="Ready",
    OR(AND(OverSelectOutId=NULL,LEN(TRIM(IFNULL(OverrideReason,"")))=0),
       AND(OverSelectOutId<>NULL,OverSelectOut.Active,LEN(TRIM(IFNULL(OverrideReason,"")))>0))))
```

**Generate Survey for the Candidate Supplier** runs on Update. Its steps execute in this order. [Open the action handler](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Setup/ObjectAction/View/614c7a0b-de59-4251-8ffc-5f13ef01968e)

1. When `HGenerateSurvey` changes to true, a saved evaluation exists and the entry has no non-deleted survey, set `AudienRuleMatch` to `EVAL(CampaignRun.SavedAudEval)=1`. The saved rules now read current supplier values, including current facility details. Refresh the base and effective decisions and reasons, then stamp `EvaluatedAt`. The create-time supplier fields retain their original references.
2. If either override field changed, recompute the effective outcome and reason. Only a change of override outcome stamps the time in this branch.
3. On a change to a true generation flag, require saved rules, an active campaign, the run stage `SurveInProgress`, an effective outcome ID equal to the governed Included record, and zero non-deleted Supplier Surveys for the entry. Only then run the existing supplier-role check. A matching supplier-specific role takes the survey creation path. A missing role writes the supplier identifier and name to `CampaignRun.HSupIssueFail`. The existing unique Audience Entry rule on Supplier Survey also applies. Delivery, role-member authorization and recovery of a partially issued survey require separate acceptance testing.

### 6.4 Supplier Survey

`Supplier Survey` is the survey-specific descendant of `Abstract Supplier Task` defined in the [Supplier Tasks component specification](supplier-tasks-technical-specification.md), but this specification is the sole authority for the Supplier Survey object and workflow. Supplier, Assigned Role, Internal Owner, Visibility Classification, Instructions Snapshot, Checklist Version, Issued At, Original Due Date, Due Date, Date / Time Submitted, Date / Time Completed, Completed By, and Closure Reason are inherited and are not redeclared here. The inherited Review Role is unused. Workflow identity and current stage are platform-managed rather than represented by custom Workflow or State fields. Checklist Version is required for Supplier Survey and copied from Campaign Run.Checklist Version.

| Field | Type | Required | Default / behavior |
|---|---|---|---|
| Audience Entry | Ref Campaign Audience Entry | Y | Unique: at most one survey per entry |
| Campaign Run | Ref Campaign Run | Y | Immutable; must equal Audience Entry.Campaign Run |
| Supplier Profile Change Enabled Snapshot | Boolean | Y | Frozen campaign behavior; when TRUE, the survey form exposes governed direct-edit profile controls |
| Responding Contact | Ref Supplier Contact | C | Contact corresponding to the authenticated submitter and authorized supplier context; set at Submit |
| Profile Confirmed? | Nullable Boolean | C | Must equal TRUE at Submit when Supplier Profile Change Enabled Snapshot = TRUE |
| Profile Confirmed At | Datetime | C | Server timestamp captured when the required affirmative confirmation is submitted |
| Declaration | Long text | C | Frozen confirmation wording captured on Supplier Survey at Submit |

There is no separate manually maintained Completed? flag or intermediate submission child. While Open, the Supplier Survey's Supplier Question Answers remain editable. Submit validates and freezes those answers, stores confirmation evidence directly on Supplier Survey, and uses inherited Date / Time Submitted, Date / Time Completed, and Completed By for submission metadata. Completed Supplier Surveys are not overwritten; a new follow-up Supplier Survey/run captures later responses. Overdue is derived for Open Supplier Surveys whose Date-only Due Date is earlier than the current date. Supplier Survey has no Extend Due workflow action.

### 6.5 Supplier Question Answer

This operational object is shared with templated Supplier Tasks. `Work Item` points to the abstract parent so one answer model serves both concrete descendants. No intermediate survey-submission relationship is configured.

| Object / field | Type | Required | Default / behavior |
|---|---|---|---|
| Work Item | Ref Abstract Supplier Task | Y | Parent Supplier Survey or Supplier Task |
| Question Version | Ref Checklist Question Version | Y | Must belong to Work Item.Checklist Version; unique with Work Item |
| Answer - Text | Text / long text | N | Populated only for Text questions; maximum length comes from Question Version |
| Answer - Float | Float/decimal | N | Populated only for Float questions; `0` is valid and minimum/maximum validation applies |
| Answer - File | File | N | Populated only for File questions; governed platform file controls apply |
| Answer - Date | Date | N | Populated only for Date questions |
| Answer - Boolean | Nullable Boolean | N | Populated only for Yes/No questions; No is a valid supplied answer |
| Answer - Choice | Ref Checklist Question Choice Version | N | M:1 Choice relationship; published choice must belong to Question Version |
| Answer - Choices | M:N Checklist Question Choice Version | N | Choices relationship; every published choice must belong to Question Version; duplicate pairs prohibited |
| Responded By | Ref Employee | N | Read only; on Update, an Action Handler sets this to the authenticated actor when any Answer - Text, Answer - Float, Answer - File, Answer - Date, Answer - Boolean, Answer - Choice, or Answer - Choices field changes |
| Responded At | Datetime with timezone enabled | N | Read only; the same Update Action Handler sets this to the current server date/time when any `Answer -` field changes |

Configure one Action Handler triggered on Update. Its condition is that at least one `Answer -` field changed in the update transaction. The handler sets Responded By and Responded At together; updates limited to metadata or handler-maintained fields do not retrigger it. Confirm that changes to the M:1 Answer - Choice and M:N Answer - Choices relationships invoke the same handler in the deployed platform.

Exactly one answer mechanism corresponding to the question may be populated. A required Choice question requires `Answer - Choice`; a required Choices question requires one or more values in `Answer - Choices`; the two relationships are mutually exclusive. An optional unanswered question may have no value. Survey and task submission validate the single answer set related directly to the work item. If a Supplier Task is returned for correction, its existing answer records are reopened and their changes remain traceable through the audit trail. `Answer - File` is governed checklist evidence and must use approved file security, malware scanning, size, retention, and immutability controls.

### 6.6 Supplier Scorecard safety integration

ADR-112 uses two independently governed Survey Campaigns:

1. A recurring monthly campaign uses a stable safety checklist with distinct Float questions for LTIR and TRIR. The published Checklist Question Version Codes are the non-localizable query keys; their exact approved Codes, wording, validation ranges, target supplier entity, recipient role, issue date, due date, and nonresponse policy remain business configuration.
2. A separate recurring semiannual Safety Kaizen campaign uses its own checklist and may combine structured, narrative, and file-evidence questions. It is not implemented by conditionally adding Kaizen questions to the monthly checklist.

Supplier Scorecard query capture may select only a Completed Supplier Survey for the exact Supplier and approved reporting-period mapping. The safety campaign's Target Entity Level must match the entity selected by the applicable Scorecard participation; it is not assumed to be Facility or Parent Company globally while ADR-113 remains proposed. Capture reads the issued Checklist Version and Supplier Question Answers by immutable Checklist Question Version.Code, and the Scorecard KPI Value stores its exact `Source Supplier Survey`. Campaign Run.Start Date / Time, the Supplier Survey's inherited Due Date and Date / Time Submitted, and the immutable question/version context provide the source evidence. This specification does not add a reverse Scorecard field or grid to Supplier Survey.

Submit remains the end of the Supplier Survey workflow. Safety Kaizen review, manual point scoring, benchmark selection, prior-period carry-forward, and Scorecard publication occur in Supplier Scorecard. They do not create a Supplier Survey Review Role, review stage, action, score field, or reopening path. If a safety Supplier Survey is still Open at the Scorecard cutoff, it remains Open and overdue; any configured Scorecard nonresponse result is stored only on the Scorecard KPI Value and does not mutate the survey or its answers.

### 6.7 Direct supplier profile maintenance and audit

When Supplier Profile Change Enabled? is TRUE, the Open Supplier Survey form exposes secured direct-edit controls for the exact target supplier's approved profile fields and relationships. Changes are saved immediately to the owning Supplier Abstract, Supplier Contact, Supplier Specific Role, or governed membership relationship; they are not staged as survey proposals and do not wait for survey submission or internal approval.

Initial direct-edit allowlist: supplier phone/address information, contact phone/position, and explicit external role-member additions/removals. Contact email, supplier/contact ownership, supplier identifiers, lifecycle status, access rights, account flags, internal role membership, and library-role configuration remain read only and require their governed maintenance processes. New contacts continue through Supplier Contact Request unless a separate approved self-service design explicitly permits direct creation.

Enable the native Intelex audit trail on every directly editable object and relationship. The audit evidence must retain the acting authenticated user, timestamp, changed field or relationship, and previous/new values where supported. Direct profile maintenance uses current record values and normal platform concurrency controls; the survey does not create Profile Review Snapshot, Profile Change Proposal, or Profile Change Member records and does not perform deferred writeback.

Entity ownership and classification security apply to every direct edit, including related-record grids, direct URLs, exports, and relationship membership changes. A facility-scoped user cannot edit parent, sibling, or unrelated supplier data. The Supplier Survey retains the supplier's affirmative profile confirmation and submission evidence, while the master objects' audit trails remain authoritative for the actual changes.

## 7. Existing-object changes

SS-24 proposes the following shared discriminator on Supplier Abstract. The target calls for each concrete descendant to set its value at creation, make it read-only and backfill existing records before switching consumers to it. The verified DEV audience configuration already selects candidates using the existing Supplier Type lookup and its Parent or Facility value. [DEV run preparation](#dev-run-preparation)

| Object | Field | Type | Required | Default / behavior |
|---|---|---|---|---|
| Supplier Abstract | Type of Supplier Entity | Dropdown | Y | Allowed values only: `Supplier Facility`, `Supplier Parent Company`. Supplier Facility creation sets `Supplier Facility`; Supplier Parent Company creation sets `Supplier Parent Company`; inherited and read only after creation. |

Add reverse related-record navigation from Supplier Abstract to surveys and audience entries, and from Supplier Contact to submitted Supplier Surveys through Supplier Survey.Responding Contact where useful. These are inverse views of the child references defined in the applicable field tables, not duplicate stored links. Supplier Parent Company and Supplier Facility inherit the common navigation; test both descendants.

Existing role/contact/template modifications described by other target specifications are dependencies, not additional changes made by this document. Survey Campaign Audience Rule relates to the replacement Supplier Status object through its typed Supplier Status Value operand; it does not add a Supplier Status scalar flag or a cross-campaign eligibility policy. Relationship targets, cardinality, conditional requiredness, inverse grids, uniqueness, and source/default behavior are specified directly in the applicable object field tables in §§5–7.

## 8. Scheduling, selection, and issuance

**Current DEV sequence.** Choose the target level and group the rules on the campaign. Creating a run freezes the rules and generates an entry for every candidate at that level. The entry handler copies the supplier details, evaluates the saved rules and writes the Boolean and base decision. While the run is Ready the owner can review each entry and record an override. Starting an active run sets its status to **Survey In Progress** and flags every entry. The entry Update handler rechecks current supplier details against that same run’s saved rules and uses the effective outcome to decide whether to attempt survey generation. [Preparation](#dev-run-preparation) · [Entry creation](#dev-entry-creation) · [Pre-issuance checks](#dev-override-and-pre-issuance-evaluation)

**Target scheduling and issuance sequence.** The following steps and §8.1 describe the wider workflow design. The December DEV verification covers the audience decisions and inactive-start guard. The scheduler, separate Issuing batch, role-member delivery and recovery behavior below remain release acceptance items.

1. Require Campaign.Active? = TRUE. When Schedule Mode = Recurring, use Campaign.Frequency's `displayas="recurrence"` value; for Manual or Once, Campaign.Frequency is null. Resolve the campaign's assumed-clean Checklist configuration to its single Active? = TRUE Checklist Version. Create or retrieve the run using the unique `(Campaign, Start Date / Time)` pair. A scheduler retry returns the same run and its already resolved version.
2. Store the resolved version as Campaign Run.Checklist Version, evaluate and store Configuration Snapshot from the named helper fields, and evaluate the candidate population. Store one Campaign Audience Entry for each candidate through its separate Campaign Run and Supplier fields. Complete interrupted preparation idempotently before the Owner can successfully run Survey Preparation Complete.
3. Survey Preparation Complete executes all preparation-completion validation and persistence, then compares Start Date / Time with the current server date/time. If Start Date / Time is not in the future, transition immediately to Issuing. If it is in the future, transition to Ready. An Event Service runs every 15 minutes and invokes the hidden Issue Supplier Surveys workflow action for Ready Campaign Runs. That action throws an error while Start Date / Time remains in the future and otherwise moves the Campaign Run to Issuing.
4. Immediately before issuance, evaluate the run’s saved audience rules against the supplier’s current properties, including Supplier Status. Preserve the entry’s create-time fields, refresh its base decision and reason, apply any authorized override and stamp Evaluated At. If the effective outcome is Excluded, retain the entry. The target also requires cancellation of an existing nonterminal, pre-Open survey on an audience mismatch, with a Closure Reason. The DEV entry handler checks for an existing non-deleted survey before rechecking or creating one. Cancellation of a partially issued survey remains a separate recovery requirement.
5. Resolve the exact supplier operational role and eligible active members before starting the Supplier Survey workflow. No role, duplicate role, or no eligible authenticated member records an Issuing-batch failure under Campaign Run.Owner and prevents that Supplier Survey from entering Open. Other valid suppliers may be processed, but the Campaign Run remains Issuing until every included entry is resolved.
6. After routing and security are valid, start the Supplier Survey directly in Open, set issue/deadline timestamps, create one Supplier Question Answer per applicable Question Version, and enqueue one issue notification per eligible member. A Supplier Survey is not considered issued until Open-stage ownership and security context are valid. Retry resumes partial batch processing without duplicate Supplier Surveys or answers.
7. A separate batch process selects only Campaign Runs in the Issuing stage and performs the issuance logic. After the entire population is processed without unresolved issuance failures, the batch invokes the hidden Move to Open workflow action, which contains no issuance logic and only transitions the Campaign Run to Open. A run-level preparation or issuance failure does not change stage: preparation failures remain Preparing and issuance failures remain Issuing, with the failed operation visible to the Owner through native workflow/execution evidence and retry resuming idempotently.

Membership is live for authorization, while platform notification logs preserve who was notified. A replaced member may act only after current membership, account activity, supplier scope, and classification checks pass. If the platform snapshots individuals instead of assigning the group dynamically, controlled reassignment automation is required and must be verified before release.

Audience membership is frozen at issue. A Supplier Status change after issue does not automatically transition the Supplier Survey because the removed Survey Status Eligibility object no longer supplies an existing-Supplier-Survey policy. The Supplier Survey remains Open unless it is submitted or an authorized internal owner cancels it with a documented reason. Cancellation stops further supplier actions/reminders while retaining responses and audit history. A later campaign run evaluates the supplier's then-current status against that campaign's Audience Rules. No survey action regenerates profile templates.

### 8.1 Campaign Run workflow

The following **target workflow** uses four stages. Closed and Cancelled are termination states, and stage history is the authoritative lifecycle record. In the current DEV configuration a newly created run starts in Ready and the run-start handler sets Survey In Progress. The diagram uses native Mermaid `swimlane-beta`, requiring a compatible renderer (11.16.0 or later).

```mermaid
swimlane-beta LR
  accTitle: Campaign Run workflow
  accDescr: The Owner completes preparation; runs due now issue immediately, future runs wait in Ready for the 15-minute Event Service, and Closed and Cancelled are terminal outcomes rather than stages.
  subgraph owner[Campaign Run Owner]
    preparing[Preparing]
    prepcomplete{Survey Preparation Complete}
    ready[Ready]
    issuing[Issuing]
    open[Open]
    closeaction[Close]
    cancelaction[Cancel]
    cancelopen[Cancel Campaign]
  end
  subgraph system[Intelex workflow and automation]
    startdecision{Start Date / Time is in the future?}
    closed([Closed termination])
    cancelled([Cancelled termination])
  end
  subgraph service[Background services]
    issueaction{Issue Supplier Surveys<br/>Hidden workflow action}
    issuancebatch[Issuing-stage batch process]
    moveopen[Move to Open<br/>Hidden workflow action]
    cancelsurveys[Cancel remaining open Supplier Surveys]
  end
  preparing -->|Owner action after completion logic| prepcomplete
  prepcomplete --> startdecision
  startdecision -->|No: start time is now or past| issuing
  startdecision -->|Yes: future start time| ready
  ready -->|Event Service invokes every 15 minutes| issueaction
  issueaction -->|Future: throw error| ready
  issueaction -->|Current or past| issuing
  issuing -->|Batch selects Issuing records only| issuancebatch
  issuancebatch -->|Incomplete or failed: retain stage| issuing
  issuancebatch -->|Complete: invoke hidden action| moveopen
  moveopen --> open
  open -->|All closure criteria satisfied| closeaction
  closeaction --> closed
  preparing -.->|Owner cancellation| cancelaction
  ready -.->|Owner cancellation| cancelaction
  issuing -.->|Owner cancellation| cancelaction
  cancelaction --> cancelled
  open -.->|Owner cancellation| cancelopen
  cancelopen --> cancelsurveys
  cancelsurveys -->|All remaining open Supplier Surveys cancelled| cancelled
  cancelsurveys -->|Any cancellation fails: retain Open| open
```

| Workflow stage | Status / responsibility | Entry condition | Permitted exits and failure behavior |
|---|---|---|---|
| Preparing | Campaign Run.Owner is the responsible person; automation performs preparation on the Owner's record | Campaign Run created or retrieved | Survey Preparation Complete → Issuing when Start Date / Time is not in the future; → Ready when it is in the future; Owner cancellation → Cancelled termination. Validation or persistence failure blocks the action and leaves the run in Preparing. |
| Ready | Campaign Run.Owner remains the responsible person; the 15-minute Event Service invokes the hidden action | Successful Survey Preparation Complete with Start Date / Time in the future | Event Service invokes hidden Issue Supplier Surveys. A future Start Date / Time throws the configured error and leaves the run Ready; a current/past value transitions to Issuing; Owner cancellation → Cancelled termination. |
| Issuing | Campaign Run.Owner remains the responsible person; a separate batch process performs Supplier Survey issuance | Immediate branch from Preparing or successful Issue Supplier Surveys action from Ready | The batch invokes hidden Move to Open after the entire population is processed; Owner cancellation → Cancelled termination. A processing failure leaves the run in Issuing and retry resumes idempotently. |
| Open | Campaign Run.Owner remains the responsible person; Open, Completed, and Cancelled Supplier Surveys plus any run-level issuance evidence remain reportable | Hidden Move to Open action invoked by the completed issuance batch | Close → Closed termination when every effectively Included Supplier Survey is terminal and no unresolved issuance failure remains. Owner cancellation first cancels every Open Supplier Survey in the Campaign Run, then → Cancelled termination only when the cascade succeeds. |

| Termination state | Meaning | Entry |
|---|---|---|
| Closed | Successful or otherwise handled completion of the run | Close from Open after closure validation succeeds |
| Cancelled | Authorized cancellation of a nonterminal run | Cancel from Preparing, Ready, or Issuing with the required reason; from Open, only after every remaining nonterminal Supplier Survey in the run is successfully cancelled |

| Stage / order | Action or trigger | Actor / cadence | Visibility | Ordered behavior and decision | Result / error |
|---|---|---|---|---|---|
| Preparing / 1 | Survey Preparation Complete | Campaign Run.Owner | Visible to Owner | Validate preparation completion; resolve and persist Checklist Version; store Configuration Snapshot; finish the retry-safe candidate population and Campaign Audience Entries; validate required preparation configuration; then evaluate whether Start Date / Time is later than the current server date/time | Future → Ready; now or past → Issuing; any failed completion operation leaves the run in Preparing with no partial transition |
| Ready / 1 | Issue Supplier Surveys | Event Service, every 15 minutes | Hidden | Compare Start Date / Time with the current server date/time | If future, remain Ready and throw `Supplier Surveys cannot be issued before the Campaign Run Start Date / Time.` Otherwise transition to Issuing |
| Issuing / 1 | Move to Open | Issuing-stage batch process after successful processing | Hidden | None. This workflow action contains no issuance, audience, routing, creation, notification, or validation logic; all such behavior belongs to the separate batch process that selects only Campaign Runs in Issuing. | Transition to Open |
| Open / 1 | Close | Campaign Run.Owner | Visible to Owner | Validate that every effectively Included Supplier Survey is terminal and no unresolved issuance failure remains | Closed termination; failed validation leaves the run Open |
| Preparing, Ready, or Issuing / 90 | Cancel | Campaign Run.Owner | Visible to Owner | Require a cancellation reason, stop pending scheduled or issuance work where safe, and retain history | Cancelled termination |
| Open / 90 | Cancel Campaign | Campaign Run.Owner | Visible to Owner | Require a cancellation reason; identify every related Supplier Survey currently in Open; transition each to Cancelled with the campaign cancellation reason, stop its reminders/actions, and retain its history; transition the Campaign Run only after all cancellations succeed | All Open Supplier Surveys → Cancelled, then Campaign Run → Cancelled. If any Supplier Survey cancellation fails, retain the Campaign Run in Open, record the failure in native execution evidence, and allow an idempotent retry without recancelling already terminal Supplier Surveys |

The Issuing-stage batch process is separate from the Campaign Run workflow action configuration. It may select only Campaign Runs whose current stage is Issuing. It performs audience reevaluation, creates or retrieves each unique Supplier Survey, applies routing and security, records execution evidence, and invokes Move to Open only after the complete population has been processed. Move to Open must remain hidden and must not duplicate any batch logic.

Campaign Run.Owner is the configured responsible person in all four Campaign Run stages. Event Service and batch-process identities invoke automation but never replace the stage responsible person. For Open-stage cancellation, a remaining open Supplier Survey means a related Supplier Survey whose sole workflow stage is Open; Completed and Cancelled records are already terminal and are not changed.

## 9. Supplier Survey workflow

The target Supplier Survey workflow contains one stage, Open. Completed and Cancelled are termination states. In that design the Campaign Run’s Issuing-stage batch owns routing, security, initial answers, issue timestamps, notifications and retry before the survey enters Open. The verified DEV audience recheck runs in the [Campaign Audience Entry Update handler](#dev-override-and-pre-issuance-evaluation). Due-date evaluation and native Group recipient behavior require platform verification. The diagram uses native Mermaid `swimlane-beta`, requiring a compatible renderer (11.16.0 or later).

```mermaid
swimlane-beta LR
  accTitle: Supplier Survey workflow
  accDescr: Current eligible Assigned Role members own the single Open stage; Submit completes the Supplier Survey and Cancel Campaign cancels the campaign and its Open Supplier Surveys.
  subgraph supplier[Current eligible Assigned Role members]
    open[Open]
    submit{Submission valid?}
  end
  subgraph internal[Campaign Run.Owner]
    cancel[Cancel Campaign]
  end
  subgraph system[Intelex workflow]
    completed([Completed])
    cancelled([Cancelled])
  end
  open -->|Submit| submit
  submit -->|Invalid: display error| open
  submit -->|Valid| completed
  open -->|Cancel Campaign| cancel
  cancel --> cancelled
```

### Stage details

| Stage | Owner | Due-date logic | Entry and exits |
|---|---|---|---|
| Open | Assigned Role: current eligible members for the exact Supplier; eligibility is evaluated on every view and action | Inherited Date-only Due Date, calculated at issue from the frozen campaign response-days configuration | Initial and only stage after successful Issuing-batch validation; valid Submit → Completed termination; Cancel Campaign → associated Campaign Run cancellation and Cancelled termination for every related Open Supplier Survey |

| Termination state | Meaning | Entry |
|---|---|---|
| Completed | Valid Supplier Survey submission | Submit from Open after all answer, version, authorization, and profile-confirmation validation succeeds |
| Cancelled | Termination without completion | Cancel Campaign from Open, which applies the required campaign cancellation reason to every related Open Supplier Survey; or retry-safe pre-Open cleanup by issuance automation before the record becomes supplier-actionable |

### Ordered actions and validation

| Stage / order | Action and actor | Ordered behavior | Outcome / notification |
|---|---|---|---|
| Open / 1 | Submit — current eligible Assigned Role member | Lock submission → recheck authorization → validate required Supplier Question Answers, exact question version, typed-field/relationship exclusivity, and required profile confirmation → set Responding Contact, confirmation fields, inherited Date / Time Submitted, Date / Time Completed, and Completed By → freeze answers | Completed termination with N3; invalid answers, authorization, or missing confirmation leave the Supplier Survey Open |
| Open / 2 | Cancel Campaign — Campaign Run.Owner | Execute against the associated Campaign Run → require a campaign cancellation reason → identify every related Supplier Survey in Open → transition each to Cancelled with that reason → stop their reminders and supplier actions → preserve answers and previously saved direct profile edits → transition the Campaign Run to Cancelled only after the full cascade succeeds | Every related Open Supplier Survey reaches Cancelled and N7 is issued where applicable; Completed and already-Cancelled Supplier Surveys remain unchanged. If any child cancellation fails, the Campaign Run remains Open and the action can be retried idempotently. |

Submit and Cancel Campaign are the only Supplier Survey workflow actions. Standard form persistence may save answer or approved profile-field edits while the survey remains Open, but it is not configured as a workflow action. There are no Save Draft, Extend Due, individual Cancel, Issue, Retry, Withdraw, or Close No Response actions, and no Preparing, Assigned, Exception, Withdrawn, or Closed No Response stages or termination states. Pre-Open routing or issuance failures remain Campaign Run Issuing-batch failures. Submission validation failure keeps the Supplier Survey's answers editable and displays the question-specific or profile-confirmation error. Validation precedes completion. Concurrent submissions are serialized; only the first valid completion succeeds, and the second user sees that the Supplier Survey has already been submitted. Direct profile edits use the owning objects' normal concurrency behavior and are not rolled back when submission fails or the campaign is cancelled.

## 10. Notifications, permissions, and reporting

### Notification contract

Template names below are proposed logical names. Each requires a configured platform template and confirmed recipient expressions; an existing similarly named OOTB template is not proof of a trigger.

| ID | Trigger | Proposed template | Recipients / condition |
|---|---|---|---|
| N1 | Successful issue | Supplier Survey open | All current eligible Assigned Role members; authenticated link |
| N3 | Supplier Survey completes | Supplier Survey completed | Submitting individual if still authorized; completion remains visible in supplier workspace |
| N6 | Issuing-batch failure | Supplier Survey issuance failure | Campaign Run.Owner; approved escalation role when resolvable; not a Supplier Survey workflow transition |
| N7 | Cancel Campaign | Supplier Survey cancelled through its Campaign Run | Current eligible supplier members when previously issued; Campaign Run.Owner |
| N8 | Native Intelex reminder becomes due | Platform-configured reminder/escalation template | Current eligible assigned or escalation role members, or Run.Owner |

N8 supplier reminders are implemented with native Intelex functionality and apply only while the Supplier Survey is Open; they stop on Completed or Cancelled termination. Revalidate scope before each email and omit sensitive answer/profile content. If no recipient resolves, log the Issuing-batch failure and notify Campaign Run.Owner; never select an arbitrary person. Retry delivery with the same correlation key where the platform supports it; test provider deduplication boundaries because exact-once external email cannot be presumed.

### Permission exceptions and security standard

Comparison standard: ADR-078 entity scope, ADR-084 applicable classification, and existing target role eligibility. OOTB stage ACL numeric enums and empty permission rows are insufficient evidence of runtime grants. New permissions must be explicitly configured and tested.

| Scope | Principal | Proposed permission beyond basic authorized read |
|---|---|---|
| Checklist/version/questions/choices and campaign/rules | SRM campaign administrators | Checklist and question authoring, publication, campaign Active? maintenance, and launch; generated version snapshots are read only |
| Run/audience entries/global counts | Authorized internal owners | Manage assigned campaigns; create-time Supplier property snapshots are read only; may set Override Selection Outcome only with Override Reason before issuance; supplier users cannot browse other suppliers or audience entries |
| Supplier Survey and Supplier Question Answers | Current eligible Assigned Role members within entity/classification scope | Responsible for the Open stage; edit answers and submit only while Open |
| Approved profile fields and relationships | Current eligible Assigned Role members within the exact supplier scope | Edit directly on owning Supplier Abstract, Supplier Contact, Supplier Specific Role, or membership relationship while the Supplier Survey is Open; native object/relationship audit trails required |
| Completed surveys, submitted answers, workflow history, and audit evidence | Authorized readers of associated survey | Read only; internal diagnostic and execution details hidden externally |
| Completed safety surveys used by Supplier Scorecard | Authorized scorecard query/action context | Read exact source survey and answers only through ordinary supplier-entity and classification security; storing a Scorecard source reference does not broaden drilldown access or permit survey edits |
| Failed processing and campaign cancellation | Campaign Run.Owner; scoped support administrators may assist with diagnostics | Campaign Run.Owner remains responsible in every run stage and performs run retry and Cancel Campaign actions; support access does not replace the responsible person. There is no individual Supplier Survey cancellation or due-date-extension workflow action. |

Child records enforce the owning Abstract Supplier Task's supplier/classification boundary, including direct URLs, exports, search, and `Answer - File`. The same Supplier Question Answer object must evaluate the concrete parent's workflow state before allowing edits. Parent campaign/run access is not granted just because a supplier can read one survey. A technical Location value, if required by the platform, must not become the supplier isolation boundary. Actual Location Bound settings remain platform verification items.

The initial shared classification implementation is not defined by the inspected OOTB model. Restricted campaigns may launch only after their classification permissions are configured; ordinary campaigns use the approved ordinary-survey security policy. Configuration snapshots and candidate lists are internal-only.

### Operational views and calculations

**Configured audience review.** On a DEV run, choose **Campaign Audience Entries → List All** to compare the saved rule result with the effective outcome and reason. The grid and its six columns are defined at the [Campaign Run form](#dev-run-preparation). The dashboards and measures below describe the wider reporting target.

- Campaign run dashboard: candidate, excluded, selected, issued, issuance failure, Open, Completed, overdue, and Cancelled counts, with Cancelled grouped by Closure Reason such as campaign cancellation or pre-Open audience mismatch; each count links to its filtered records.
- Supplier workspace: authorized open Supplier Surveys and due dates; completed-response history. The upstream SIA portal retains its Intelex navigation link.
- SIA supplier record: related Supplier Surveys, profile confirmations, and outstanding role/contact issues.
- Shutdown analysis: answers by question code/version and facility/company; no combining differently worded versions without an approved mapping.
- Safety-source view: Completed monthly LTIR/TRIR and semiannual Safety Kaizen Supplier Surveys by exact Supplier, Campaign Run, Checklist Version, Checklist Question Version.Code, Due Date, and Date / Time Submitted; Scorecard capture stores the exact source survey and does not treat Open/nonresponding surveys as completed responses.
- Completion rate: Completed divided by effectively Included Supplier Surveys using Selection Outcome (Calculated), with Cancelled exclusions explicitly reported and a gross effectively Included count retained. Issuance failures and Cancelled reasons never count as Completed.
- Response timeliness: first successful submission versus the issued due date.

Closing a run requires all entries whose Selection Outcome (Calculated) is Included to have Completed or Cancelled Supplier Surveys and no unresolved issuance failure. Merely passing a deadline does not auto-complete or auto-cancel a Supplier Survey. A nonresponding Supplier Survey remains Open unless it is submitted or Campaign Run.Owner invokes Cancel Campaign, which cancels the complete Campaign Run and every related Open Supplier Survey.

## 11. Change summary and traceability

| Change | Action | Baseline / earlier target | Result or target design | Requirements |
|---|---|---|---|---|
| SS-C01 | Add/Modify | No exported shared checklist structure; earlier target named the root Checklist Definition and maintained version state | Checklist authoring root with inverse version/question grids; Publish-generated immutable checklist, question, and question-choice versions; Guidance and conditional Choice List; question-scoped choices with scoring/color metadata; system-maintained single-active-version flag | SS-01, SS-10, SS-16, SS-17 |
| SS-C02 | Add/Modify | No exported campaign scheduling structure; earlier target used Name/Description together, State, Purpose, a Checklist Version reference, one combined Review Role / Escalation Role field, a free-form recurrence definition, and a custom Campaign Reminder Rule | Campaign with separate required Name and optional Description, Active? default Yes, stable Checklist dropdown, Escalation Role, conditional Frequency relationship to a governed Recurrence Definition catalogue, inverse Audience Rules and Campaign Runs grids, typed audience filters including Supplier Status, Supplier Profile Change Enabled?, and native Intelex reminders; each run resolves the active Checklist Version | SS-01, SS-02, SS-05, SS-18–SS-21, SS-34 |
| SS-C03 | Add | Earlier conceptual campaign had no distinct recurrence run | Campaign Run and Audience Entry preserve each occurrence and candidate decision | SS-04, SS-10, SS-11 |
| SS-C04 | Add/Reparent/Merge/Modify | No exported Supplier Survey workflow; earlier target separated survey and task answers and used a selected-choice junction | Supplier Survey descendant and shared Supplier Question Answer with typed `Answer - …`, M:1 `Answer - Choice`, and M:N `Answer - Choices` | SS-03, SS-04, SS-09, SS-15, shared answer decision |
| SS-C05 | Remove/Modify | Earlier target introduced Profile Review Snapshot, Profile Change Proposal, Profile Change Member, Review, Applying Changes, and deferred writeback | Remove proposal/snapshot objects and review/writeback stages; suppliers edit approved fields and relationships directly on their owning audited records | SS-06, SS-13, SS-14, SS-20 |
| SS-C06 | Remove/Modify | Earlier design used a shared Supplier Task Event plus platform audit, workflow, execution-log, and notification infrastructure | Remove Supplier Task Event and use native workflow history, object audit, execution logs, and notification evidence for Supplier Survey and Campaign Run activity | SS-05, SS-11, SS-12, SS-28, SS-36 |
| SS-C07 | Modify views | Supplier Abstract shared by company/facility | Related survey navigation and workspace lists, inherited by both supplier descendants | SS-07, SS-08 |
| SS-C08 | Reuse | Existing target Supplier Specific Role and Members | Exact-entity group routing, live authorization and actor audit | SS-03, SS-09 |
| SS-C09 | Preserve | Other supplier domain workflows | Independent survey lifecycle; shared lifecycle migration handled separately | SS-01, SS-02 |
| SS-C10 | Remove/Modify | Earlier target introduced Survey Status Eligibility with Allow New Requests? and Existing Request Policy | Remove that object and its automatic continuation/withdrawal policy; define campaign-specific status eligibility through Survey Campaign Audience Rule.Supplier Status Value | SS-02, SS-21 |
| SS-C11 | Modify/Add/Remove | Campaign Run used Occurrence Key, Scheduled Occurrence, State, Issued Checklist Version, Snapshot Schema Version, and Last Error; Campaign Audience Entry combined parent/supplier and used choice-based outcomes | Use Display Field, timezone-aware Start Date / Time, workflow stages, Checklist Version, explicit helper-driven Configuration Snapshot, inverse Campaign Audience Entries grid, governed Selection Outcome records, calculated base/effective selection fields, overrides, and action-handler timestamps; remove obsolete fields | SS-04, SS-10–SS-12, SS-22 |
| SS-C12 | Add/Modify | Campaign Audience Entry retained only a free-text attribute snapshot | Add structured, read-only create-time defaults for Type of Supplier Entity, Parent Company, Supplier Segment, Supplier Type, Facility Type, and Supplier Status; Supplier already preserves identity; derive Attribute Snapshot from those fields | SS-02, SS-04, SS-23 |
| SS-C13 | Add | Supplier Abstract lacked an explicit discriminator usable by supported formulas | Add required inherited `Type of Supplier Entity` dropdown; initialize it to the matching literal on each concrete descendant and make it read only after creation | SS-24 |
| SS-C14 | Remove/Modify | An intermediate survey-submission child stored confirmation evidence and Supplier Question Answer referenced it | Eliminate the child object and relationship; store Responding Contact and confirmation evidence directly on Supplier Survey, use inherited submission/completion metadata, and keep survey answers directly under the work item | SS-10, SS-25 |
| SS-C15 | Remove/Modify | Campaign Audience Entry formerly stored matched-group and evaluation-detail helpers. An earlier design called for calculated relationships and `ISNULL` override checks. | Retain just the Boolean match result on the entry. SS-C28 records the DEV implementation of the base and effective fields. | SS-22, SS-26 |
| SS-C16 | Rename/Modify | Supplier Question Answer fields used an unnecessary `Answer.` prefix and response metadata relied on general save behavior | Retain the unprefixed Work Item, Question Version, Responded By, and Responded At names; remove Response Iteration; use an Update Action Handler to stamp actor and timezone-aware timestamp when any `Answer -` field changes | SS-15, SS-27, SS-36 |
| SS-C17 | Modify/Remove | Campaign Run treated Closed, Cancelled, and Exception as workflow stages and routed completed preparation to Ready before a separate launch | Retain only Preparing, Ready, Issuing, and Open as stages; model Closed and Cancelled as termination states; remove Exception; have Survey Preparation Complete branch directly to Issuing when due or to Ready when future; use a 15-minute Event Service to advance due Ready runs | SS-11, SS-12, SS-22, SS-29 |
| SS-C18 | Rename/Modify | Ready used a scheduled due-check action and Issuing used an Issue Included Surveys workflow action containing issuance logic; workflow prose used request for the Supplier Survey record | Rename the hidden Ready action to Issue Supplier Surveys with a future-date error; rename the hidden Issuing action to Move to Open and remove all business logic from it; perform issuance only in the separate Issuing-stage batch process; use Supplier Survey terminology in workflow content | SS-11, SS-22, SS-29, SS-30 |
| SS-C19 | Modify | Campaign Run stage responsibility was associated with service activity, and Open-stage run cancellation did not explicitly disposition remaining open Supplier Surveys | Keep Campaign Run.Owner as responsible person in all four stages; when cancelling from Open, cancel all related nonterminal Supplier Surveys before terminating the run and retain Open on cascade failure | SS-11, SS-12, SS-31 |
| SS-C20 | Remove/Modify | Supplier Survey used Preparing, Assigned, Exception, Withdrawn, and Closed No Response in addition to Completed/Cancelled | Use Open as the only workflow stage, owned by current eligible Assigned Role members; retain only Completed and Cancelled as termination states; move all routing/issuance failures to the Campaign Run Issuing batch | SS-03–SS-05, SS-09, SS-12, SS-20, SS-31, SS-32 |
| SS-C21 | Remove/Rename | Supplier Survey Open exposed Save Draft, Submit, Extend Due, and individual Cancel actions | Retain Submit, rename the campaign-wide cancellation control to Cancel Campaign, and remove every other Supplier Survey workflow action; ordinary form persistence is not a workflow action | SS-31–SS-33 |
| SS-C22 | Rename/Modify | Survey Recurrence Definition was survey-specific and inherited Supplier Survey references used fields removed or renamed in the shared parent | Rename to Recurrence Definition; reference Date-only Due Date and renamed submission/completion timestamps; rely on platform-managed workflow state | SS-34 |
| SS-C23 | Add/Filter | Shared Recurrence Definition contained only six recurring values | Add active `One Time` with Sort 0.0 for Supplier Task Obligations; exclude it from Survey Campaign.Frequency so campaign behavior and ordering remain unchanged | SS-35 |
| SS-C24 | Remove | Shared Supplier Task Event and Supplier Question Answer.Response Iteration remained dependencies of the survey model | Remove the event object, its relationships, and the iteration field; enforce one answer per `(Work Item, Question Version)` and rely on native platform evidence | SS-36 |
| SS-C25 | Reuse/Configure | Supplier safety values were external or not mapped to a governed survey cadence | Configure separate monthly LTIR/TRIR and semiannual Safety Kaizen campaigns using the existing Campaign, Checklist, Supplier Survey, and Supplier Question Answer model | SS-37, SS-38 |
| SS-C26 | No structural change | ADR-112 calls for internal review of Safety Kaizen evidence, while the approved Supplier Survey workflow has no review stage | Complete the Supplier Survey on Submit and perform manual review/scoring, carry-forward, and nonresponse treatment in Supplier Scorecard without adding survey review fields or workflow | SS-39, SS-40 |
| SS-C27 | No structural change | Scorecard hierarchy and aggregate access could be misread as changing the survey target or source security | Match each safety campaign to its configured Scorecard participation entity and retain Supplier Survey security on every source drilldown | SS-41, SS-42 |
| SS-C28 | Configure and verify in SIA-SummitDEV, 2026-12-01 | The earlier setup contained a named pilot campaign, a fixed test expression and a supplier-name condition. The two pilot evaluation handlers and the DNU test field were retired and subsequently deleted by the user. | Normal campaign preparation saves the grouped rules on each run, selects suppliers at its target level, and writes the Boolean, decisions, reasons and timestamp on each entry. The run grid shows base, override and final decisions. Issuance checks the saved rules against live supplier values before using the final decision. See the [entry handler](#dev-entry-creation) and [DEV verification results](#dev-verification-results). | SS-02, SS-04, SS-21–SS-23, SS-26, SS-43 |

| Requirement | Design response | Design status |
|---|---|---|
| SS-01 | Shared Checklist/Version → campaign → independent run → work item, with one Supplier Question Answer model reused by surveys and templated tasks | Satisfied at logical design level |
| SS-02 | [Campaign audience rules](#57-survey-campaign-audience-rule) support typed operands and group membership. Initial evaluation uses entry snapshots. Pre-issue evaluation uses current supplier data and the run’s saved rules. | Verified for DEV parent and facility runs. See [DEV verification results](#dev-verification-results). |
| SS-03 | Exact entity + standard library role; eligible authenticated membership validation | Satisfied at logical level; Group runtime validation required |
| SS-04 | Original supplier snapshots and a unique Audience Entry per supplier/run preserve the decision. Supplier Survey has a unique Audience Entry relationship. | DEV snapshots, decisions and the issuance guard were verified. Actual assignment and concurrent issuance remain open. |
| SS-05 | Due dates, native Intelex reminders, native workflow/audit evidence, escalation, and drilldown reporting | Requires platform reminder cadence/template and evidence-retention configuration |
| SS-06 | Current profile data, governed direct editing, native object audit trails, and affirmative confirmation | Partially satisfied; final allowlist, audit configuration, and ownership/security reconciliation require implementation validation |
| SS-07 | Child permission propagation and current entity/classification checks | Requires target security implementation/testing |
| SS-08 | Task views and Supplier Survey history inside Intelex workspace | Satisfied at design level |
| SS-09 | Notify all eligible members, first authorized response, immutable actor identity | Satisfied at design level |
| SS-10 | Publish-generated immutable Checklist and Question Version snapshots, run snapshots, immutable completed Supplier Survey evidence, and frozen submitted answers | Satisfied at design level |
| SS-11 | Campaign Run/Supplier Survey/answer uniqueness and operation keys | Requires transactional/concurrency verification |
| SS-12 | Supplier Survey has no Exception stage; pre-Open routing or issuance failures remain owned by Campaign Run.Owner in Issuing with native diagnostics and retry-safe continuation | Satisfied at design level as refined by SS-29 and SS-32 |
| SS-13, SS-14 | No profile-change review path; every valid survey submission completes directly | Satisfied; earlier Review All policy superseded by SS-20 |
| SS-15 | Supplier Question Answer typed fields and choice relationships | Satisfied at logical design level; platform File and M:N relationship behavior requires implementation validation |
| SS-16 | Checklist Question, Question Version, Choice List, Checklist Choice, and Checklist Question Choice specify the Guidance rename, conditional Choice List, guarded generation, mirrored version field, scoring metadata, calculated Max Points, and Color relationships | Satisfied at logical design level; generation and deletion controls require validation |
| SS-17 | Checklist Question Choice Version and Publish copy every current question choice into an immutable published instance belonging to the new Question Version within the atomic Publish transaction | Satisfied at logical design level; transactional and retry behavior requires validation |
| SS-18 | Survey Campaign retains Escalation Role and conditionally requires Frequency; the obsolete campaign Review Role is removed under SS-20 | Satisfied at logical design level; recurrence rendering and scheduler interpretation require platform validation |
| SS-19 | Survey Campaign exposes related rules and runs through its two inverse grids. | Rules and runs were created in the context of the DEV verification campaign. Full access testing remains open. |
| SS-20 | Supplier Profile Change Enabled?, direct master-object edit permissions, native audit trails, and simplified Supplier Survey workflow | Satisfied at logical design level; field allowlist, relationship auditing, and platform security require implementation validation |
| SS-21 | Supplier Status is an optional typed campaign criterion. A campaign with no rules includes every non-deleted supplier at its target level. | Grouped criteria and blank status were checked in DEV. Post-issue lifecycle behavior remains a target requirement. |
| SS-22 | [Campaign Run](#61-campaign-run) freezes the eligibility expression and displays the audit snapshot. The entry handler stores the base and effective decisions. | Verified in DEV, including preservation across rule edits. §§8–9 retain the target workflow. See [DEV verification results](#dev-verification-results). |
| SS-23 | The DEV entry handler retains the supplier identity and copies the rule-addressable properties into read-only entry fields. | Verified for both supplier levels using the DEV Supplier Type discriminator and Supplier Category reference. The separate target discriminator and Segment caption remain design dependencies. |
| SS-24 | Supplier Abstract.Type of Supplier Entity is a two-value inherited dropdown initialized by concrete descendant configuration and referenced directly by `IF` expressions before Facility-only relationships are read | Satisfied at logical design level; descendant defaults, backfill, and inherited-field formula access require implementation validation |
| SS-25 | Supplier Survey owns profile-confirmation evidence directly, no intermediate submission child exists, and shared answers relate directly to the work item without response iterations | Satisfied at logical design level; submit-time locking and direct-field audit behavior require implementation validation |
| SS-26 | The Boolean determines the base outcome and base reason. The entry handler stores the effective outcome and reason using the override when present. | Verified Yes/No, both override directions, reason validation and timestamp refresh in DEV. |
| SS-27 | Supplier Question Answer uses the four retained unprefixed field names; an Update handler stamps authenticated actor and timezone-aware server time when any `Answer -` field changes | Satisfied at logical design level; multi-field update and M:N relationship-change triggers require implementation validation |
| SS-28 | No dedicated survey event object, shared Supplier Task Event object, or related relationships are present; Supplier Survey and Campaign Run rely on native workflow history, object audit, execution logs, and notification logs | Satisfied at logical design level; native evidence retention/reporting requires implementation validation |
| SS-29 | Campaign Run workflow diagram, stage table, termination table, and action table define the four stages, two terminal results, Survey Preparation Complete decision, 15-minute Ready check, and same-stage failure behavior | Satisfied at logical design level; Event Service scheduling, server-time comparison, concurrent execution, and retry behavior require implementation validation |
| SS-30 | Campaign Run action table and diagram define hidden Issue Supplier Surveys and Move to Open actions, the future-date error, the separate Issuing-only batch process, and Supplier Survey workflow terminology | Satisfied at logical design level; hidden-action invocation, batch cadence, batch completion detection, and error logging require implementation validation |
| SS-31 | Campaign Run stage table and diagram retain Campaign Run.Owner across all four stages; the Open cancellation action cascades to every Open Supplier Survey before run termination and defines retry behavior for partial failure | Satisfied at logical design level; bulk child-action execution, transaction boundaries, reminder cancellation, concurrency, and retry behavior require implementation validation |
| SS-32 | Supplier Survey diagram, stage table, termination table, actions, permissions, notifications, and reporting define Open as the sole stage owned by current eligible Assigned Role members and Completed/Cancelled as the only termination states | Satisfied at logical design level; stage ownership, dynamic role eligibility, termination configuration, and migration of in-flight legacy stages require implementation validation |
| SS-33 | Supplier Survey action table contains only Submit and Cancel Campaign; the diagram, notifications, permissions, validation, and acceptance criteria remove Save Draft, Extend Due, and individual Cancel as workflow actions | Satisfied at logical design level; campaign-wide cancellation transaction and standard non-workflow form persistence require implementation validation |
| SS-34 | Recurrence Definition object, Survey Campaign.Frequency, diagrams, inherited Supplier Survey field references, change summary, implementation sequence, and acceptance criteria use the shared name and revised parent fields | Satisfied at logical design level; cross-component metadata rename and date conversion require implementation validation |
| SS-35 | Seeds One Time in shared Recurrence Definition for task obligations while filtering it out of Survey Campaign.Frequency; the six recurring survey values retain their original order | Satisfied at logical design level; relationship filtering and reserved-value handling require platform validation |
| SS-36 | Supplier Task Event and Supplier Question Answer.Response Iteration are absent; answer uniqueness is `(Work Item, Question Version)` and native platform facilities retain operational evidence | Satisfied at logical design level; uniqueness, returned-task audit behavior, and native evidence retention require implementation validation |
| SS-37 | Survey Campaign, Checklist, and Recurrence Definition use independent Monthly and Semi Annually configurations and stable published checklists; no dynamic monthly-checklist mutation | Satisfied at logical design level; exact questions, roles, audience, dates, and nonresponse policy require business configuration |
| SS-38 | Supplier Survey, Supplier Question Answer, Checklist Question Version.Code, Campaign Run, and downstream Source Supplier Survey preserve the exact completed source and immutable question/version context needed for Scorecard query capture | Satisfied at logical design level; reporting-period mapping, query logic, and source-reference population require cross-component validation |
| SS-39 | Supplier Survey keeps Open as its sole stage and delegates Kaizen review/manual scoring to Supplier Scorecard | Satisfied; supersedes any interpretation that ADR-112 requires a Supplier Survey review stage |
| SS-40 | Overdue reporting keeps a nonresponding survey Open and the Scorecard boundary prevents a cutoff rule from mutating the source survey | Satisfied at logical design level; cutoff orchestration and retry timing require cross-component validation |
| SS-41 | Survey Campaign.Target Entity Level and Scorecard participation remain independently governed but must identify the same exact supplier entity for capture | Satisfied at logical design level; ADR-113 remains proposed and program-specific entity mapping requires confirmation |
| SS-42 | Permission rules and safety-source reporting preserve Supplier Survey security when Scorecard stores or opens a source reference | Satisfied at logical design level; cross-application drilldown and export security require implementation validation |
| SS-43 | Rule and campaign helpers build a reusable check, the run saves it, the [entry handler](#dev-entry-creation) applies it to each entry, and the issuance handler applies it again to current values. | Configured and verified in SIA-SummitDEV. Actual supplier delivery and production rollout are outside the [DEV verification results](#dev-verification-results). |

## 12. Deployment, migration, and validation

### Implementation sequence

1. Verify the target platform's Group inheritance/assignment behavior, audit metadata, record security, scheduler, notification templates, child creation, uniqueness, and transaction semantics. The inspected export targets platform 6.6.25.1; it does not prove available runtime capabilities in the deployment environment.
2. Verify shared supplier dependencies, including governed status, hierarchy, role membership, contact ownership and classification. For the DEV audience build, bind Parent and Facility through the existing Supplier Type lookup. The broader target adds and backfills Supplier Abstract.Type of Supplier Entity and the two descendant defaults under SS-24.
3. Configure checklist/version publishing, the Recurrence Definition and Selection Outcome seed records, and native reminders. For audience selection, create the typed rule operands and read-only rule helpers first, then the campaign evaluation, run snapshot and supplier collection. Configure the run Create handler, entry Create and Update handlers, override validation and start guard in that order. Expose the six review columns on the run. Confirm the linked DEV cases below before loading a business campaign.
4. For the full target workflow, implement Preparing, Ready, Issuing and Open with the run Owner responsible throughout, Closed and Cancelled as termination states, due-time branching, the 15-minute Ready Event Service, the Issuing batch and the Open-stage cancellation cascade. Configure Supplier Survey’s Open stage, responsible eligible role members, Submit and Cancel Campaign actions, and Completed/Cancelled termination. Verify run and answer uniqueness, idempotent issuance and cancellation, answer validation and response metadata, native evidence and reporting. Test future/current/past start times, scheduler boundaries, missing recipients, partial cancellation and retry. The DEV audience handlers use the existing Ready and Survey In Progress workflow.
5. Configure and publish separate monthly LTIR/TRIR and semiannual Safety Kaizen Checklists and Survey Campaigns. Validate immutable Question Version Codes, Float answer handling for LTIR/TRIR, approved structured/narrative/file evidence for Kaizen, exact supplier/reporting-period matching, completed-response query filters, Scorecard `Source Supplier Survey` population, source-security enforcement, and the boundary that keeps scoring and nonresponse treatment in Supplier Scorecard.
6. Configure the approved direct-edit profile allowlist, exact-supplier permissions, relationship security, and native audit trails on every editable object and relationship. Add profile-change-enabled campaigns only after audit and scope testing succeeds.
7. Transition future survey occurrences from the existing Forms/email process. Import historical survey data only with a separate mapping that preserves original dates, question wording, source identifiers, and provenance; no automatic history migration is assumed.

Pause campaign scheduling to roll back issuance. Preserve issued Supplier Surveys and published versions. Disabling the new feature must not remove existing supplier/profile records or cancel unrelated OOTB workflows. Configuration changes to Supplier Abstract views affect both concrete descendants; regression-test both and existing requirements/contact navigation.

### DEV verification results

On December 1, 2026, six runs were saved under one inactive manual campaign in SIA-SummitDEV. Dates on the run records are future test start dates in December 2030. Open **Campaign Audience Entries → List All** to see the match, base outcome, override, effective outcome and effective reason for each supplier. [Verification campaign](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Forms/SupRelationMgmt_SurveyCampaignObjectDetailView/View/4a9dd774-dfd4-4009-a30e-dc7e0b0e3003)

| Check | Observed result |
|---|---|
| No audience rules, Parent | All 13 non-deleted parent suppliers stored an Included base outcome, including the entry with blank status. [No-rules run](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Forms/SupRelationMgmt_CampaignRunObjectDetailView/View/9228c0fb-3330-4f7b-b173-95f5a73adca2) |
| Two groups, Parent | Group 3 required Active status and a supplier other than AAAA. Group 19 allowed qwdwwd. Of 13 parents, 10 matched and 3 were excluded before overrides. AAAA failed one rule in group 3. Inactive qwdwwd passed group 19. Blank status failed the status rule. [Grouped parent run](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Forms/SupRelationMgmt_CampaignRunObjectDetailView/View/8c276b35-750d-4c03-b319-631170e1484e) |
| Both overrides and reason validation | AAAA retained No and Excluded with a final outcome of Included. BBBB retained Yes and Included with a final outcome of Excluded. Clearing the reason on AAAA’s saved override was rejected. Rechecking BBBB refreshed Evaluated At and preserved its original attributes and override. [AAAA](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Forms/SupRelationMgmt_CaAudienceEntryObjectDetailView/View/cdad5f9c-668e-40b8-94e3-80c362f82f9c) · [BBBB](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Forms/SupRelationMgmt_CaAudienceEntryObjectDetailView/View/d2b37cb3-01cc-47bb-8511-2d07b3d64025) |
| Facility rules and frozen criteria | Both runs contained seven facilities. HN 123 was Excluded under the first two groups. It became Included on a new run after group 27 required Parent Company = Test HN, Facility Type = Warehouse, Supplier Category = Test Category and Supplier Type = Facility. Rechecking its earlier entry still gave Excluded. The seven-rule, three-group run gave 4 Included and 3 Excluded. [Earlier facility run](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Forms/SupRelationMgmt_CampaignRunObjectDetailView/View/137907fd-adca-4ec7-8544-4ec47abf4160) · [New facility run](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Forms/SupRelationMgmt_CampaignRunObjectDetailView/View/9159b6e5-9647-43a7-ac52-a301e893d0c3) |
| Final preparation and start checks | Saving a Parent run with facility-only criteria was rejected. With Facility restored, preparation succeeded, the readable Configuration Snapshot recorded the target value and ID, and the final check again gave 4 Included and 3 Excluded. Attempting to start the inactive campaign raised an error and left the run Ready. [Snapshot verification](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Forms/SupRelationMgmt_CampaignRunObjectDetailView/View/ebce6fc5-982e-4491-8ba7-99b250e2c0e0) · [Final facility run](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Forms/SupRelationMgmt_CampaignRunObjectDetailView/View/335357a9-0366-4bd6-9a7d-beefa2f860f0) |

Before the general configuration, the separate one-rule pilot tested Supplier Status Not Equals Active against 20 candidates. Active stored No, a populated non-Active status stored Yes, and blank status stored No. That pilot run remains Ready by request. [Original pilot campaign](https://preprod-na.intelex.com/Login3/SIA-SummitDEV/Application/NewSetup/AppConfig/Forms/SupRelationMgmt_SurveyCampaignObjectDetailView/View/3fe098c4-ff6b-460d-a918-ff9c8573dcfa)

**Launch and migration.** An explicitly empty rule set saves the expression `1` and includes every candidate at the target level. A blank saved evaluation identifies an older run without frozen criteria. Starting it is blocked. Prepare a fresh run if surveys are required. Preserve the older entries, decisions and history.

**Verification limits.** The six runs generated zero Supplier Surveys. The checks exercised preparation, overrides and the pre-issuance recheck on an inactive campaign. The HN 123 test changed the campaign rules between runs. A change to a supplier’s master data between preparation and issuance remains a separate acceptance case. Active recipient delivery, concurrent retries, production-scale rule sets, and the target four-stage workflow and scheduler also require qualification. No production rollout was performed.

### Validation findings and unresolved choices

| Finding | Result / required resolution |
|---|---|
| Baseline source | The preserved OOTB export establishes the baseline. The [dated DEV checks](#dev-verification-results) establish the deployed audience behavior described here. |
| Relationship integrity | Every proposed reference target is named; validate M:1 `Answer - Choice` versus M:N `Answer - Choices` exclusivity, same-Question-Version membership, duplicate prevention, and platform relationship/map behavior |
| Field-contract reconciliation | The scorecard ADR revision added no Supplier Survey fields or inverse grids. This audience revision adds read-only helper fields on Survey Campaign Audience Rule, Survey Campaign and Campaign Run. Older field tables elsewhere in the component retain their legacy format and some combined rows. |
| Cross-specification Kaizen wording | The current Supplier Scorecard specification still states that semiannual Safety Kaizen is reviewed and scored in the Supplier Survey process. That wording conflicts with the approved one-stage Supplier Survey workflow and SS-39; reconcile it in the Scorecard specification so review/scoring is owned by Scorecard rather than by a nonexistent Survey review stage. |
| Answer response metadata | Verify the four retained unprefixed field names and absence of Response Iteration; an Update Action Handler must stamp Responded By and timezone-enabled Responded At when any scalar or relationship `Answer -` field changes, must not stamp for metadata-only changes, and must not recursively retrigger itself |
| Inheritance | Supplier Survey directly inherits Abstract Supplier Task as defined by the shared Supplier Tasks specification; checklist configuration uses relationships rather than inheritance; no proposed cycle |
| Requiredness | Draft records permit incomplete answers and routes; issue/submit/publish enforce conditional requirements without preventing exception capture |
| Question scope | Actual shutdown checklist may require repeating shutdown periods or conditional questions; add explicit structures only if supplied requirements establish them |
| Role ambiguity | Standard library-related roles only initially; standalone unlinked roles are rejected for campaign routing unless a future design supplies a direct-reference or other explicit selector |
| Contact model conflict | Later single-owner target does not fully implement ADR-078 arbitrary multi-facility associations; resolve centrally before enabling affected users, never broaden survey permissions implicitly |
| Reactivation conflict | Profile Template target explicitly diverges from ADR-079 automatic template reapplication; survey design follows the later target and does not regenerate templates |
| Supplier Status audience rules | Configure campaign-specific Supplier Status criteria against the governed replacement status object; do not infer mappings from OOTB Suspended/InActive labels and do not apply a hidden global status filter |
| Supplier Survey workflow completeness | Open is the sole stage; Submit and Cancel Campaign are its only workflow actions; Completed and Cancelled are the only termination states; routing/issuance failures remain in the Campaign Run batch; no Save Draft, Extend Due, individual Cancel, Preparing, Assigned, Exception, Withdrawn, Closed No Response, Review, or Applying Changes action/stage/outcome remains |
| Notifications | Trigger/recipient contracts defined; native Intelex reminder/template configuration, delivery behavior, audit evidence, and business cadence require environment validation |
| Operational event consolidation | Confirm dedicated Survey Event and shared Supplier Task Event objects and all their relationships are absent; Supplier Survey and Campaign Run processing use native workflow, audit, execution, and notification evidence |
| Answer identity | Confirm Response Iteration is absent, `(Work Item, Question Version)` is unique, issuance is retry-safe, and returned Supplier Tasks reopen the same audited answer records rather than creating another answer set |
| Native reminder dependency | Confirm Intelex can recalculate reminders after a due-date change, stop them on Completed or Cancelled, resolve current eligible recipients, and expose sufficient delivery evidence without a custom Campaign Reminder Rule object |
| Direct profile maintenance | Verify each allowlisted field and relationship is editable only by an eligible exact-supplier user while the Supplier Survey is Open, every edit produces sufficient native audit evidence, and cancellation or failed submission does not imply rollback |
| Concurrent edits | Verify publish locking, one-draft/one-submit constraints, unique Campaign Run/Supplier Survey creation, native master-record concurrency, action idempotency, and notification deduplication under races |
| Checklist publication atomicity | Verify that Publish creates the Checklist Version, all Checklist Question Versions, and all Checklist Question Choice Versions, evaluates every default-value expression, sets exactly the newest version Active? = TRUE, and deactivates older versions in one recoverable transaction |
| Generated choice lifecycle | Verify initial-save generation is idempotent, Choice List cannot change while any generated Checklist Question Choice exists, deliberate deletion is permission-controlled and audited, and replacement-list save regenerates exactly once |
| Published choice snapshot | Checklist Question Choice Versions provide immutable version-scoped copies; validate uniqueness per `(Checklist Question Version, Checklist Question Choice)` and prohibit modification after Publish |
| Campaign checklist resolution | Validate Campaign stores Checklist rather than Checklist Version, run preparation resolves exactly one Active? = TRUE version, retry preserves the previously resolved run version, and later publication does not alter existing runs |
| Campaign frequency configuration | Validate `displayas="recurrence"` renders and stores each approved recurring Frequency expression, the One Time record has null Frequency, the seeded Sort order is preserved, inactive definitions and One Time cannot be selected, and the scheduler interprets all six campaign values as intended |
| Conditional campaign fields | Validate Frequency is shown and required only for Schedule Mode = Recurring and is cleared for Manual/Once; validate Escalation Role retains its stated conditional requirement; confirm no campaign Review Role or Profile Change Policy remains |
| Campaign inverse grids | Validate Survey Campaign Audience Rules and Campaign Runs are read-only 1:M grids backed only by the existing child Campaign fields, show no unrelated records, and do not create duplicate stored relationships |
| Campaign status eligibility | DEV copies the replacement Supplier Status ID onto each entry. Status affects the match only if the campaign has a status rule. Grouping, blank source handling and pre-issue rechecking are covered in [DEV verification results](#dev-verification-results). |
| Campaign Run field migration | Migrate Occurrence Key/Scheduled Occurrence/Issued Checklist Version where applicable to Display Field/Start Date / Time/Checklist Version; remove State, Snapshot Schema Version, and Last Error only after native workflow history, execution logging, and audit evidence are verified |
| Campaign Run snapshot | DEV stores the readable snapshot and saved evaluation separately. The tested target level and its ID appear in the readable snapshot. The existing Checklist helper rendered the campaign ID beside the checklist name in the verification run. Correct that helper before relying on it for checklist identity. Verify HTML encoding, timezone formatting and snapshot capacity at deployment volume. |
| Selection calculation | DEV verified the stored Boolean, Included/Excluded records, conditional reason, effective override values and timestamps on a recheck. Inspect the two governed system outcomes and validate concurrency and scale in the deployment environment. |
| Supplier entity discriminator | DEV uses the existing shared Supplier Type lookup for Parent/Facility. The separate inherited Type of Supplier Entity dropdown, descendant defaults and legacy backfill are target checks under SS-24. |
| Audience property snapshot | DEV stores read-only supplier identity, supplier type, category, status and facility-only parent company and facility type. The pre-issue recheck preserved the entry’s values. Recheck the mapping if the Supplier Segment recaption or entity-discriminator migration is deployed. |
| Campaign Run workflow | Validate that Preparing, Ready, Issuing, and Open are the only stages and Campaign Run.Owner is responsible in every stage; Closed and Cancelled are termination states; no Exception stage or duplicate State field remains; Survey Preparation Complete runs all completion logic before comparing Start Date / Time with current server time; a current/past value transitions directly to Issuing; a future value transitions to Ready; the hidden Issue Supplier Surveys action throws the specified error while Start Date / Time is future and otherwise transitions to Issuing; the separate batch selects only Issuing records; and hidden Move to Open contains no business logic beyond its transition |
| Open Campaign Run cancellation | With related Supplier Surveys in Open, Completed, and Cancelled, validate that the Owner's Cancel Campaign action requires a reason, cancels every Open Supplier Survey, leaves terminal Supplier Surveys unchanged, stops cancelled-survey reminders/actions, and moves the run to Cancelled only after the cascade succeeds; force one child failure and confirm the run remains Open and retry does not recancel terminal children |
| Supplier Survey workflow | Validate Open is the only stage and its responsible person is the current eligible membership of Assigned Role; validate Submit and Cancel Campaign are its only workflow actions; validate Completed and Cancelled are termination states rather than stages; confirm all other actions and stages are absent and routing/issuance failure remains a Campaign Run Issuing-batch condition |
| Safety campaign separation | Validate monthly LTIR/TRIR and semiannual Safety Kaizen are separate Campaigns with independently published Checklists and Monthly/Semi Annually Recurrence Definitions; no scheduled operation modifies a published monthly Checklist to add or remove Kaizen questions |
| Safety source mapping | Validate only Completed Supplier Surveys can supply Scorecard values; match exact Supplier, Campaign.Target Entity Level to Scorecard participation entity, and approved reporting period; resolve LTIR/TRIR by immutable Question Version.Code; store the exact Source Supplier Survey; reject duplicates, missing responses, wrong versions, wrong suppliers, entity-level mismatches, and ambiguous period matches without guessing |
| Safety workflow boundary | Validate Supplier Survey Submit completes without internal review; no Review Role, review stage, scoring field, or reopening action exists; Kaizen review/manual scoring and prior-period carry-forward occur only in Supplier Scorecard |
| Safety nonresponse boundary | At Scorecard cutoff, confirm an Open safety survey remains Open/overdue and any configured Scorecard zero or missing treatment changes only the Scorecard KPI Value, never the Supplier Survey or Supplier Question Answers |
| Scorecard source security | Validate a Scorecard Source Supplier Survey link, aggregate-scorecard permission, and responsive-browser drilldown never bypass Supplier Survey entity scope, classification, field/file permissions, direct-URL controls, export restrictions, or source-record read-only state |
| Storage/performance | Validate structured snapshot capacity, `Answer - File` controls and volume, candidate population size, batch limits, rule evaluation, report indexes, and security-filtered queries |
| Retention | Retention period remains governed by SIA policy; prohibit ordinary deletion of referenced versions and submitted evidence; retain native master-object audit history according to the approved audit policy |
| ADR status | ADR-006/080 still Proposed; final campaign ownership, calendar, role taxonomy, direct-edit allowlist, and audit-retention policy remain business configuration choices |

### Acceptance scenarios

The table gives expected outcomes for the full target. Rows marked DEV describe the saved audience configuration. Observed results and verification limits are recorded in [DEV verification results](#dev-verification-results).

| Scenario | Expected result |
|---|---|
| Publish a Checklist | Publish creates the next Checklist Version, one Checklist Question Version per current Checklist Question, and one Checklist Question Choice Version per current choice for each new Question Version; all mirrored fields default from their authoring records |
| Publish a newer Checklist version | The new Checklist Version is Active? = TRUE, every older version for that Checklist is Active? = FALSE, and prior responses and generated tasks remain unchanged |
| Configure a Survey Campaign | Name and Checklist are mandatory; Description is optional; Active? defaults to Yes; no State, Purpose, or Checklist Version field is present |
| Open a Survey Campaign | Survey Campaign Audience Rules and Campaign Runs grids show all and only child records whose Campaign field references the open campaign |
| Configure campaign routing | Recipient Role and Escalation Role remain available as specified; no campaign Review Role or Profile Change Policy field exists |
| Configure a recurring Survey Campaign | Frequency appears and is mandatory; its dropdown shows active Recurrence Definitions in Sort order: Monthly, Quarterly, Semi Annually, Annually, Every 2 Years, Every 5 Years |
| Configure Scorecard safety collection | Monthly LTIR/TRIR and semiannual Safety Kaizen use two separate recurring Campaigns and separately published Checklists; the monthly Checklist is never republished merely to add or remove the Kaizen questions |
| Inspect shared Recurrence Definitions | One Time exists as an active Sort 0.0 record with null Frequency for Supplier Task Obligations but does not appear in Survey Campaign.Frequency |
| Change Schedule Mode from Recurring | For Manual or Once, Frequency is hidden and cleared so a stale recurrence definition cannot drive scheduling |
| Prepare a Campaign Run | Display Field concatenates Campaign Name, ` - `, and timezone-aware Start Date / Time; the campaign's single Active? = TRUE version is stored in Checklist Version; Configuration Snapshot is stored from the named helper fields with HTML-encoded values and renders its literal `<br>` separators as line breaks; Survey Preparation Complete advances directly to Issuing when Start Date / Time is current/past and to Ready when it is future |
| Wait for a future Campaign Run | The Event Service invokes hidden Issue Supplier Surveys every 15 minutes; while Start Date / Time is future the action throws `Supplier Surveys cannot be issued before the Campaign Run Start Date / Time.` and the run remains Ready; on the first current/past check the action advances it to Issuing |
| Process an Issuing Campaign Run | Only the separate Issuing-stage batch performs audience reevaluation, Supplier Survey creation/routing, and execution logging; after successful population processing it invokes hidden Move to Open, whose only behavior is the transition to Open |
| Cancel Campaign | From an Open Campaign Run, the Owner supplies a reason; every related Supplier Survey in Open is cancelled; Completed and already-Cancelled Supplier Surveys remain unchanged; the Campaign Run reaches Cancelled only after the cascade succeeds, otherwise remains Open for retry |
| Open a Campaign Run (DEV) | In Campaign Audience Entries, List All shows Supplier, Audience Rule Match?, Selection Outcome, Override Selection Outcome, Selection Outcome (Calculated) and Selection Reason (Calculated) for this run. |
| Calculate an audience entry (DEV) | The Create handler copies supplier properties, evaluates the run’s saved rules against the entry, stores the Boolean, writes the base and effective outcomes and reasons, and stamps Evaluated At. Yes resolves Included with reason `Included`. No resolves Excluded with an empty base reason. An empty rule set evaluates to Yes. |
| Create Supplier Facility and Supplier Parent Company records | Their inherited Type of Supplier Entity values default respectively to `Supplier Facility` and `Supplier Parent Company`, contain no other value, and cannot be changed after creation |
| Create an audience entry property snapshot (DEV) | The run and supplier identify the entry. Supplier type, category and status are copied at creation. Facility entries also copy their parent company and facility type. These fields and the decision fields are read-only. |
| Change supplier properties after entry creation | On the pre-issue check, evaluate current supplier values against the original run’s saved rules. Refresh the base and effective decisions and Evaluated At, preserve an authorized override, and retain the original supplier snapshot. |
| Override an audience entry (DEV) | While the run is Ready, select an active outcome and supply a nonblank reason. The effective fields follow the override and the Boolean/base result remain visible. Changing the override outcome stamps Evaluated At. Editing only its reason updates the effective reason and preserves that timestamp. Clearing an override also requires clearing its reason. |
| Deactivate a Survey Campaign | Target scheduler checks campaign activity before initiation. DEV permits preparation for internal inspection. Attempting to start an inactive campaign is blocked before survey generation. |
| Configure campaign reminders | Native Intelex functionality provides the approved cadence and templates; no Campaign Reminder Rule records or relationships exist |
| Reuse one Checklist in a survey campaign and task template | Campaign and Supplier Task Template both reference the stable Checklist; Campaign Run and each generated Supplier Task independently resolve and freeze its single current Active? = TRUE Checklist Version, and both consumers persist answers through Supplier Question Answer |
| Save a new Choice or Choices question | Choice List is visible and mandatory; one Checklist Question Choice is generated per source Checklist Choice without duplicates |
| Change a question's Choice List | Change is blocked while any generated Checklist Question Choice remains; after all are manually deleted, selecting and saving a replacement list generates its values |
| Calculate choice metadata | Max Points equals Points unless Is Not Applicable = TRUE; Weight and optional background/text Color relationships are retained on source and generated choices |
| Submit Choice and Choices answers | Choice uses only M:1 `Answer - Choice`; Choices uses only M:N `Answer - Choices`; cross-question choices are rejected |
| Submit Text, Float, File, and Date answers | Each response is stored only in its matching `Answer - …` field and incompatible fields remain empty |
| Update any Supplier Question Answer value | The Update Action Handler sets Responded By to the authenticated actor and Responded At to the current timezone-aware server timestamp; metadata-only updates do not retrigger it |
| Run same Campaign and Start Date / Time twice | The unique pair returns the existing Campaign Run; one survey exists per effectively Included supplier and retries resume work |
| Change a campaign rule after preparing a run (DEV) | The existing run keeps its saved rules. A new run evaluates the revised campaign. A pre-issue check on the old run still uses the earlier rule set. |
| Campaign includes a Supplier Status rule | The status check contributes to its configured group. Another complete group may qualify the supplier independently. A blank source value fails Equals and Not Equals. The Boolean determines the base reason, and only the effective outcome of Included can proceed to issuance. |
| Campaign has no Supplier Status rule | Supplier Status does not filter the campaign audience; other Audience Rules and record security still apply |
| Missing or ambiguous supplier role | The affected Supplier Survey does not enter Open; the Campaign Run remains Issuing with an Owner-visible batch failure, other valid suppliers may be processed idempotently, and no parent-role fallback is used |
| Role includes notification-only contact | Contact receives no authenticated work assignment |
| Two eligible members submit together | One accepted submission; actor retained; second receives already-submitted feedback |
| Role membership changes after issue | Removed user loses action access; eligible replacement can act; original notification history remains |
| Required Boolean is FALSE / Number is 0 | Both are valid supplied values |
| Answer references another version's question/choice | Save/submit blocked; no cross-version contamination |
| Ordinary survey submits | Completes without mandatory internal approval; response becomes immutable |
| Submit monthly LTIR/TRIR safety survey | The completed survey retains the exact Supplier, Campaign Run, Checklist Version, Float answers, Question Version Codes, Due Date, and Date / Time Submitted; Scorecard capture stores the exact Source Supplier Survey or reports an ambiguous/missing match |
| Submit semiannual Safety Kaizen survey | The Supplier Survey completes on Submit and its evidence becomes immutable; no Survey review stage starts, and authorized internal scoring occurs in Supplier Scorecard |
| Safety survey misses Scorecard cutoff | The Supplier Survey remains Open and overdue; the Scorecard's configured nonresponse handling affects only its KPI Value and does not submit, cancel, score, or alter the survey |
| Capture safety data for the wrong scorecard entity | A Parent Company/Facility mismatch between Campaign.Target Entity Level, Supplier Survey.Supplier, and Scorecard participation is rejected; no fallback or cross-level value is guessed |
| Open a source survey from an aggregate Scorecard | The source link succeeds only for a user independently authorized to the Supplier Survey and its answers/files; aggregate Scorecard access does not grant source access |
| Confirm profile without changes | Supplier reviews current governed profile data, records affirmative confirmation, and the valid survey completes without internal review |
| Edit profile through an Open Supplier Survey | An eligible exact-supplier user changes an allowlisted field or relationship directly on its owning record; the change is immediately effective and its native audit trail records the actor, time, and prior/new value where supported |
| Attempt a prohibited profile edit | Ownership, identifiers, lifecycle status, access rights, account flags, internal roles, and other non-allowlisted data remain read only or inaccessible |
| Cancel after a direct profile edit | The survey is cancelled but the already saved master-data change remains effective and auditable; no proposal, approval, deferred apply, or automatic rollback occurs |
| Create a new contact during profile maintenance | The existing Supplier Contact Request process governs creation unless a separately approved direct-create design is implemented |
| Supplier Status changes before issue | A pending entry is rechecked against its run’s saved criteria. If all groups fail and no override includes it, the entry remains and no new survey is created. The DEV handler skips existing non-deleted surveys. The target Issuing batch also cancels an existing nonterminal pre-Open retry record on an audience mismatch. That cancellation remains unverified. |
| Supplier Status changes after issue | The issued Supplier Survey remains Open with no automatic status-driven transition; there is no individual Cancel action, although Campaign Run.Owner may invoke Cancel Campaign for the complete run |
| Deadline passes without response | The Supplier Survey remains Open and overdue; there is no individual no-response closure or Extend Due workflow action |
| Inspect survey operational evidence | No dedicated Survey Event or shared Supplier Task Event object or relationships exist; Supplier Survey and Campaign Run processing evidence is available through native workflow, audit, execution, and notification logs |
| Inspect Supplier Question Answer identity | Response Iteration is absent and only one answer may exist for each `(Work Item, Question Version)` pair |
| Facility user opens another supplier's answer or profile URL/export | Access denied, including direct-edit profile controls and related records |
| User has parent access but no facility role | May read only as permitted by security; cannot substitute parent role for facility assignment |
| Run has a nonresponding Supplier Survey | The run cannot close while that Supplier Survey remains Open; Campaign Run.Owner may instead invoke Cancel Campaign, cancelling every related Open Supplier Survey and the run |
| Survey feature disabled | Existing SRM supplier, evaluation, document, certification, and role records remain intact |

These are build acceptance criteria, not claims of executed tests. Final internal names, stable IDs, formulas, workflow operations, permissions, and physical constraint mechanisms will be assigned and validated during implementation.
