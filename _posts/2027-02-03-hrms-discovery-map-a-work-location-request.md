---
layout: post
title: "HRMS Discovery: Map a Work-Location Request"
date: 2027-02-03 12:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, ERP Implementation, Employees, Activities, Planning, Data Quality, Best Practices]
hub: hr
description: "Map the decisions behind an HRMS work-location request before choosing form fields. Use a discovery sheet for policy, handovers and employee outcomes."
faqs:
  - q: "Should discovery begin by copying the current request form?"
    a: "Use it as evidence of today's process, then establish the decisions and outcomes it supports. Existing fields may reflect old workarounds rather than current requirements."
  - q: "Does changing a work-location field approve the employee's request?"
    a: "Not automatically. Separate the requested change, authorised decision and effective update. The required policy and approval depend on the actual arrangement."
  - q: "Does this article establish a right to work from another location?"
    a: "No. It describes operational discovery. Applicable employment, workplace, tax and other specialist requirements need the appropriate jurisdictional review."
---

**Short answer:** Trace a work-location request from the employee's need through the decisions, handovers and effective outcome before selecting fields or automation. Record what each participant must establish and what happens when information or authority is missing. A clear form is the result of that discovery, not a substitute for it.

## Why can a complete form leave the request unresolved?

In a fictional organisation, an employee requests a temporary move to another worksite. The form collects dates, a location and a manager name. HR marks it processed after updating a profile field, but the receiving site has not confirmed the practical arrangement.

The employee reads “processed” as permission to arrive. The site reads it as an administrative record awaiting its decision. Both interpretations fit the vague status, and the form's required fields did not resolve the difference.

This is a discovery problem. The article does not prescribe the employer's location policy or assume that software should decide the employee's eligibility.

## Which outcome should the workshop define first?

Ask what the employee should be able to understand at the end: whether the request is approved, for which dates and location, with which conditions and remaining actions. Identify who has authority to establish each part.

Separate the employee's requested dates from an authorised effective period. A request can be amended, approved differently or withdrawn. One date field cannot safely mean all three without a defined process.

The [Odoo 20 Employees documentation](https://www.odoo.com/documentation/20.0/applications/hr/employees.html) includes employee and work-location information. It does not establish the approval, receiving-site readiness or specialist checks required for a particular organisation's location change. Treat those as requirements to discover and verify.

## What should the process walk cover?

Follow one normal request, then add an incomplete and a changed request. Ask each participant to describe the evidence they need, the decision they make and the next person who accepts work.

| Stage | Discovery prompt | Output to identify |
| --- | --- | --- |
| Request | What is the employee asking to change? | Clear requested outcome |
| Policy review | Which conditions need a responsible interpretation? | Decision or unresolved rule |
| Site coordination | What must the receiving location confirm? | Readiness or specific blocker |
| Authorisation | Who decides and on which version? | Scoped decision |
| Effective update | Which record or connected service must change? | Supported applied result |
| Employee communication | What is now confirmed and what remains pending? | Accurate next step |

Do not assume every organisation needs the same stages. Remove a stage only when the owner confirms it is unnecessary, not because it does not fit the preferred screen.

## How can the workshop record an actionable discovery sheet?

Complete this sheet for each meaningful decision or handover:

| Field | Workshop entry |
| --- | --- |
| Employee outcome sought | ______ |
| Trigger and request version | ______ |
| Decision required | ______ |
| Facts needed and authoritative source | ______ |
| Responsible decision-maker | ______ |
| Receiving role and acceptance evidence | ______ |
| Missing information or policy question | ______ |
| Effective record change | ______ |
| Employee-facing explanation | ______ |

This is an inline worksheet for the reader to reuse. No download or unseen template is needed.

## What would the fictional site request reveal?

The workshop identifies that HR's profile update is not the receiving site's readiness decision. The participants define what the site actually needs to confirm and how that confirmation reaches the request owner.

They also clarify whether a requested location is temporary or a change to another employment arrangement. Questions with legal, tax or employment consequences go to the appropriate specialists; the implementation team does not resolve them through a dropdown default.

The final workflow meaning can then distinguish “under review”, “approved with conditions” and an effective record update as appropriate. These are proposed meanings, not claims about a native set of Odoo stages.

## How should fields be derived from the map?

For every proposed field, identify the decision it supports and who maintains the value. A preferred desk or site detail may be useful for coordination, while a copied legal declaration might create unnecessary collection and interpretation work.

Record unresolved fields as requirements questions rather than adding them all as mandatory. A mandatory field can prevent an employee raising a legitimate request when they do not yet know the answer.

The earlier [custom-field ownership guide](/blog/2026/12/18/hrms-custom-fields-give-every-change-an-owner/) addresses governing an added field. Discovery comes first: establish why the information is needed before deciding how to store it.

## Which exceptions should be explored before estimating?

Walk a date change after authorisation, receiving-site unavailability, missing decision-maker and withdrawn request. Ask which earlier decisions remain valid and which work must stop or be revisited.

A changed request should not leave an old scheduled update ready to apply silently. The [changed-request approval guide](/blog/2026/12/21/hrms-approvals-recheck-a-changed-request/) supplies a related decision boundary.

Keep the exercise grounded in the release scope. Discovery should reveal dependencies, but it need not turn every possible workplace policy into the first implementation phase.

## What evidence makes discovery useful for delivery?

Have the process owners review the map, unresolved questions and expected outcomes. The implementation estimate should identify which decisions are settled and which assumptions remain.

Then ask someone unfamiliar with the workshop to follow the fictional request. They should be able to identify the next owner and what the employee may reasonably understand from each status.

The map is ready when it can guide a concrete workflow and acceptance case. A list of fields alone cannot establish that the organisation agrees what the request means or who is responsible for deciding it.

*Official Employees text reviewed on 15 December 2026 from the retained December cache. The worksite story and worksheet are fictional; no location entitlement or specialist legal treatment is prescribed.*
