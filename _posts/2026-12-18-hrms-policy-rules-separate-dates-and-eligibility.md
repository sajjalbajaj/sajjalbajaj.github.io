---
layout: post
title: "HRMS Policy Rules: Separate Dates and Eligibility"
date: 2026-12-18 13:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Employees, Business Automation, Data Quality, ERP Implementation, ERP, Best Practices]
hub: hr
description: "Design HRMS policy rules using eligibility, effective dates and evidence. Explain which version applies before automating employee requests and decisions."
faqs:
  - q: "Does a policy publication date establish when its rule applies?"
    a: "Not necessarily. Publication, effective date and the date of the employee event can be different. Have the authorised policy owner define the intended applicability."
  - q: "Should a current employee category rewrite old decisions?"
    a: "Not automatically. Determine which employee state and policy version governed the original event. Corrections and retrospective changes require an explicit authorised rule."
  - q: "Can an HRMS determine whether a policy is legally valid?"
    a: "No. Software can apply configured conditions, but policy authority, local requirements and exceptions need appropriate business and specialist review."
---

**Short answer:** An HRMS policy rule needs a defined employee population, an effective period and a clear event against which it is evaluated. Establish those decisions before automating the outcome. A current policy document and a current employee category do not necessarily explain which rule governed an earlier request.

## What makes a simple policy rule ambiguous?

Consider an illustrative employer introducing a new reimbursement limit for employees assigned to a particular operating group. The announcement is published on one date, the new policy takes effect later and an employee transfers into that group between the two dates.

The request may have been submitted before the transfer, approved after it and processed after the new policy takes effect. A rule that simply reads today's group and today's policy can produce an answer without establishing that it is the intended one.

This guide concerns policy implementation requirements. It does not prescribe a reimbursement limit, decide employee entitlement or establish legal validity. The authorised policy owner and appropriate local advisers must resolve those matters before configuration.

## Which dates should the policy owner distinguish?

Record the dates that can change the decision:

| Date | Possible purpose |
| --- | --- |
| Publication | When the organisation communicated the policy |
| Effective start and end | The intended period of applicability |
| Employee change | When the relevant category, location or assignment changed |
| Business event | When the underlying activity occurred |
| Request and approval | When the person submitted and the reviewer decided |
| Processing | When the system executed the approved action |

Not every policy uses all these dates. The useful specification identifies which one governs eligibility and explains how the others affect notification, evidence or processing. Avoid choosing a date merely because it is easiest for the implementation to read.

## How should eligibility be described?

Define the population in terms the business can verify. Department, role, location, employment arrangement and service period may carry different meanings. A display label should not substitute for a precise rule when the same label is used inconsistently across companies.

Identify the source of the relevant employee state. If the rule depends on an assignment at the time of an event, determine whether the system preserves that historical state or whether an approved snapshot is required. A current employee form may not answer a historical question reliably.

Odoo's [Employees documentation](https://www.odoo.com/documentation/20.0/applications/hr/employees.html) describes the employee-record foundation. It does not define every organisation's eligibility policy or promise that any requested historical rule exists in the standard configuration.

## What should a rule specification contain?

Write the decision as conditions, evidence and outcome. Include the relevant policy version, eligible population, governing event date, required input and a route for unresolved cases. Have the policy owner approve examples before a developer or administrator implements them.

Use explicit boundaries. If a policy applies from a date, decide how events on that date are treated and which time zone matters where time is significant. If the policy uses service duration, define the start event rather than assuming one employee date serves every purpose.

Keep a manual decision route for evidence gaps. An employee with incomplete historical data should not receive an unexplained automatic rejection merely because the implementation cannot evaluate the conditions.

## How does the illustrative transfer case resolve?

The policy owner decides which event determines the reimbursement treatment and confirms how transfers are handled. The implementation team then prepares examples that vary the event date, transfer date and processing date independently.

For one example, the employee's current group changes, but the earlier event retains its original authorised treatment. Another example uses the new policy because its governing event falls within the new period. A third remains unresolved because the underlying activity date is missing.

The point is not that one of these outcomes is universally correct. The examples expose the policy decision that must be made. Software acceptance follows the approved interpretation rather than silently creating one.

## How do workflow tools fit the rule?

Odoo's [Studio approval rules](https://www.odoo.com/documentation/20.0/applications/studio/approval_rules.html) provide a documented mechanism for configuring approval conditions around actions. Whether that mechanism represents the complete eligibility and historical-date requirement must be verified in the actual implementation.

Do not treat an approval button as the entire policy engine. An approval can be correctly recorded while the underlying request used the wrong employee category or policy version. Validate the evaluated inputs and the action that follows approval.

Where custom development or an external rules service is used, retain the same business examples as acceptance evidence. A different implementation should not change the intended result without an authorised policy decision.

## What should happen after a correction?

Preserve the original decision context and explain the correction. Determine whether dependent records or communications need an update. Do not overwrite historic results simply to make them agree with today's rule or employee state.

Review a sample after release for unresolved cases, unexpected group boundaries and requests that changed between submission and processing. If reviewers repeatedly override the result, investigate whether the rule is incomplete, the source data is weak or the policy itself needs clarification.

For maintainable employee fields, see [HRMS custom-field design](/blog/2026/12/18/hrms-custom-fields-give-every-change-an-owner/). For change evidence, read [HRMS audit reconstruction](/blog/2026/12/16/hrms-audit-evidence-explain-a-sensitive-record-change/).

*Odoo 20 employee and approval sources reviewed on 12 December 2026. The reimbursement and transfer examples are illustrative policy-design exercises. They do not determine entitlement, legal compliance or an actual employee outcome.*

For help documenting the intended rule before configuration, see [Odoo consulting](/services/odoo-consulting/).
