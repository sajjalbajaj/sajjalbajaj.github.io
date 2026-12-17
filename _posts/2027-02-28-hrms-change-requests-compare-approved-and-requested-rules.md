---
layout: post
title: "HRMS Changes: Compare Approved and Requested Rules"
date: 2027-02-28 12:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Implementation, Customization, Employees, Project Management, Quality, Best Practices]
hub: hr
description: "Compare an HRMS change request with the approved rule, effective date and scope. Use a worked decision sheet before calling it a defect or enhancement."
faqs:
  - q: "Is every request to change an HR rule an enhancement?"
    a: "No. It may reveal an implementation mismatch, an unclear baseline or a newly approved rule. Establish the evidence and effective scope before deciding the work route."
  - q: "Does the signed configuration baseline establish that an employment rule is legally correct?"
    a: "No. Delivery acceptance and legal or employment obligations are separate questions. Refer uncertain policy validity and applicability to the appropriate authorised specialists."
  - q: "Should a software administrator decide which policy version applies?"
    a: "Not merely because they can change the configuration. The responsible policy owner must establish the intended rule and scope, with appropriate specialist review where necessary."
---

**Short answer:** Compare the requested HRMS behaviour with the approved requirement, applicable period and implemented configuration before calling it a defect or enhancement. Preserve any disagreement about the baseline. A new rule, an incorrectly implemented rule and an unapproved expectation need different decisions, even when they produce the same requested screen change.

## Why does the label matter after launch?

In a fictional rollout, a manager asks for a new approval step on an equipment request. The delivery team calls it an enhancement because the current workflow works as configured. The manager calls it a defect because they believe the step was agreed before launch.

Neither label resolves the missing evidence. The first task is to establish which requirement was approved, for which employee population and period, and what was actually accepted.

This guide concerns a comparison and work-routing method. It does not decide contractual liability, employment rights or whether a particular policy is legally valid.

## What should the comparison use as its baseline?

Identify the controlled requirement or policy reference, its version and scope. A configuration screenshot shows a setting; it does not necessarily show the decision that authorised that setting.

Keep implementation evidence separate from policy authority. A rule can match the delivered specification while its policy interpretation still needs specialist review. Conversely, a valid new policy can require a deliberate system change rather than proving the original release was defective.

Use the existing [ERP acceptance evidence method](/resources/erp-acceptance-evidence/) to preserve the agreed outcome and test result. The worksheet below focuses on the later comparison between a requested rule and that accepted position.

## How does the worked comparison distinguish the cases?

The following equipment-approval examples are fictional. They use no salary, tax or statutory assumptions.

| Case | Supported baseline | Requested behaviour | Initial review route |
| --- | --- | --- | --- |
| A | Approved requirement includes a budget-owner decision; the released workflow omits it | Add that decision | Investigate the implementation mismatch against the accepted evidence |
| B | Approved first release has one specified approval; a later authorised process adds another | Implement the newly approved process | Plan the change and its effective scope |
| C | A manager recalls a meeting discussion; no authorised decision is established | Add a second approver immediately | Resolve the decision gap before classifying or changing the rule |

The route is not a final commercial conclusion. Case A still requires an appropriately scoped investigation, while case B still needs a priority and implementation decision. Case C should remain visibly unresolved rather than being assigned a convenient label.

## Which worksheet can the owners complete together?

| Field | Entry |
| --- | --- |
| Request reference and business problem | ______ |
| Employee or company population affected | ______ |
| Baseline requirement reference and version | ______ |
| Baseline effective period | ______ |
| Implemented and accepted behaviour | ______ |
| Requested behaviour and supporting authority | ______ |
| Supported difference, or unresolved evidence | ______ |
| Policy, delivery and operational owners | ______ |
| Classification decision and next action | ______ |

Record the actual difference, not a summary such as “make approvals better”. The implementer needs to know which request, decision, audience or sequence changes.

Do not paste private personnel details into a general change board. Use fictional examples and controlled references where those establish the process question.

## How should effective dates be handled?

Distinguish when a rule was approved, when it applies and when the system change can be released. Those dates can differ. The owner should decide how outstanding requests are handled rather than letting the deployment timestamp silently determine their treatment.

For example, the new equipment process might apply only to requests submitted from a defined point. Another arrangement might require review of existing open work. This article does not choose that rule; it requires an explicit authorised decision.

Preserve any transitional exception. Staff should be able to understand why two requests follow different supported routes without assuming one is corrupted.

## What does the product documentation establish?

Odoo's [Employees overview](https://www.odoo.com/documentation/20.0/applications/hr/employees.html) describes personnel records and related HR processes, including configurable settings. It does not establish this organisation's equipment-approval policy or a universal enhancement-versus-defect classification.

Verify the actual application and any configured or custom workflow before implementation. A generic feature name in a requirements list is not evidence that a standard installation enforces the exact rule requested.

Where the change affects payroll, rights or regulated practice, obtain the relevant specialist requirement before defining the software acceptance case. Do not infer the correct policy from the behaviour easiest to configure.

## How should the decision enter the operating backlog?

Keep the problem, supported baseline and chosen route linked. If the decision is to change a rule, identify the affected work, required tests, communication and responsibility for the transition.

If the decision remains blocked by missing authority, record who must supply it. Calling the ticket an enhancement should not conceal that the underlying policy question remains unanswered.

Revisit the classification if new evidence changes the comparison. Preserve why the earlier route was chosen and what later information altered it. That makes the backlog useful for delivery decisions without rewriting the history of what was agreed.

*Official Employees source reviewed on 15 December 2026. Rules and cases are fictional operational examples; no policy validity, employment entitlement, contractual liability or live configuration change is determined.*
