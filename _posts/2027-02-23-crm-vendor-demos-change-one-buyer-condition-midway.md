---
layout: post
title: "CRM Vendor Demos: Change One Buyer Condition Midway"
date: 2027-02-23 10:00:00 +0530
editorial_track: crm
tags: ["CRM", "Implementation", "Planning", "Data Quality", "Customer Management", "Team Communication", "Quality", "Best Practices"]
hub: sales
description: "Test a CRM vendor demo by changing one buyer condition midway. Record what updates, what needs manual work and what remains an implementation promise."
faqs:
  - q: "Does a vendor demonstration prove the production setup is ready?"
    a: "No. It shows behaviour under the demonstrated conditions. Record data, configuration, presenter intervention and any proposed future work separately."
  - q: "Should the changed condition be an unexpected trick?"
    a: "No. Agree a realistic scenario and evaluation purpose. The aim is to understand capability and limits, not to create an arbitrary surprise the business does not need."
  - q: "Is a manual step always a failed demo?"
    a: "No. A supported manual decision can be appropriate. Evaluate whether its ownership, effort and evidence fit the business requirement rather than assuming everything should be automated."
---

**Short answer:** Ask the CRM demonstrator to change one realistic buyer condition during an agreed scenario, then trace the resulting records and next decision. Distinguish demonstrated behaviour, manual intervention and work proposed for implementation. A feature tour can look complete while concealing how a revised requirement affects the quote and handoff.

## Which condition should change?

Choose a change that matters to the intended business process. It might be a different buyer, an added delivery site or a request to separate optional work. Avoid a deliberately impossible scenario unrelated to the planned scope.

Write the starting situation and expected decision in advance. This keeps the comparison fair between vendors and prevents the preferred presenter from quietly receiving an easier task.

The [proof-of-concept guide](/blog/2027/02/12/crm-proof-of-concept-define-the-buying-decision/) sets a wider bounded evaluation. This article provides one observation technique within a vendor demonstration: a controlled change and its visible consequences.

## What can the reference product show?

Odoo's [quotation documentation](https://www.odoo.com/documentation/20.0/applications/sales/sales/sales_quotations/create_quotations.html) describes customer, invoice and delivery information and the creation and confirmation flow. It does not establish that every complex buyer change is automatically propagated to every connected process.

A vendor may demonstrate additional modules or custom behaviour. Ask the presenter to identify them and the deployment assumptions. Do not attribute all behaviour on a tailored demo database to standard CRM.

## Fictional demonstration: one additional site

A fictional distributor begins with an enquiry for equipment at one site. The demonstrator creates an opportunity and draft offer. The agreed change then arrives: the buyer wants a second site considered, but has not confirmed its quantities or delivery schedule.

| Observation point | Useful question | Evidence to record |
| --- | --- | --- |
| Opportunity scope | How is the unconfirmed second site represented? | Record before and after |
| Quotation | Does the existing offer change or remain one-site scope? | Visible document and revision context |
| Customer communication | What can be sent while details remain unknown? | Demonstrated output, not a verbal assurance |
| Downstream handoff | Can receiving staff distinguish agreed and provisional work? | Role-specific view |
| Additional implementation | What requires configuration or customisation? | Explicit scope note |

A strong response may preserve the original offer while creating a controlled clarification. Automatically inventing second-site quantities would be a poor outcome even if the screen updates quickly.

## Copyable demonstration observation sheet

| Requirement | Starting fixture | Changed condition | Observed behaviour | Presenter intervention | Capability status | Evidence or follow-up |
| --- | --- | --- | --- | --- | --- | --- |
| [Decision to support] | [Records/roles/settings] | [One agreed change] | [Actual result] | [Manual edits/admin help] | [Shown/configure/custom/unproven] | [Reference and owner] |

Do not combine “shown” and “can be built” in one pass column. Both can be valid commercial responses, but they carry different implementation cost, uncertainty and acceptance work.

## How can manual intervention be assessed fairly?

Ask who would perform the step in normal operation and what information they need. A deliberate sales review may be appropriate; an undocumented administrator repair after every enquiry may not be.

Watch for data changed outside the demonstrated path. A presenter might reset a record or adjust configuration to continue. Record the intervention without assuming misconduct. It can reveal a dependency that should enter the implementation estimate and future test pack.

The [pilot coverage guide](/blog/2027/02/20/crm-adoption-pilots-test-the-tasks-users-actually-need/) helps turn the demonstrated task into representative role-based checks later.

## What if the vendor cannot show the case?

Record it as unproven and ask for a bounded follow-up. Useful evidence might be a second demonstration under the same fixture or a written implementation design with clear limitations. A roadmap statement should remain a roadmap statement rather than a current capability.

Do not fill the gap with an unrelated promotional video. The unanswered question is how this buyer change affects this business outcome.

## What can the evaluation conclude?

It can say which behaviour was observed under the stated conditions and what remains to be confirmed. It cannot certify production access, migration quality or performance at an untested workload.

Preserve the scenario and observation sheet for implementation discussions. The value is a clearer requirement and an honest capability boundary, not a score awarded for the most polished screen transition.

*Primary source scope reviewed on 19 December 2026. Worksheets and cases are fictional; no live CRM test, customer result or search-performance improvement is claimed.*
