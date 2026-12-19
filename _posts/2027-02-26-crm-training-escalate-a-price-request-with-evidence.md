---
layout: post
title: "CRM Training: Escalate a Price Request With Evidence"
date: 2027-02-26 11:00:00 +0530
editorial_track: crm
tags: ["CRM", "Implementation", "Planning", "Data Quality", "Integration", "Customer Management", "Team Communication", "Best Practices"]
hub: sales
description: "Train CRM users to escalate a price request with evidence. Use a scored decision exercise that distinguishes authority, customer wording and next action."
faqs:
  - q: "Should trainees be taught only where the discount field is?"
    a: "No. They also need to recognise their authority, the request\u2019s scope and when to obtain an authorised decision before making a customer promise."
  - q: "Does a successful approval request mean the customer price is agreed?"
    a: "No. Internal authorisation, the issued offer and customer acceptance are separate steps. The learner should preserve those distinctions."
  - q: "Is the example approval rule a recommended company policy?"
    a: "No. It is a fictional training fixture. Replace it with the organisation\u2019s approved authority rules and supported process before using the exercise."
---

**Short answer:** Teach CRM users to recognise a price request they cannot authorise, gather the evidence needed for review and communicate the pending state accurately. Assess the decision and its handoff rather than only the ability to edit a discount field. A confident click sequence can still produce an unauthorised customer promise.

## Which judgement should the exercise test?

A learner should distinguish a buyer's request from an internally approved price and a customer-accepted offer. They should know the permitted next action at each point.

Use the organisation's actual approved authority rules when training. The fictional fixture below assumes a salesperson cannot authorise a non-standard price change. It does not recommend that policy for every company or set a universal discount threshold.

The [discount approval guide](/blog/2026/12/27/crm-discount-approvals-recheck-the-offer-after-a-change/) describes the operating control. This exercise checks whether an ordinary user can recognise and carry out the escalation under a bounded scenario.

## What does the product capability establish?

Odoo's [discount documentation](https://www.odoo.com/documentation/20.0/applications/sales/sales/products_prices/prices/discounts.html) describes line discounts and other discount mechanisms. The presence of an editable price or discount field does not establish the user's business authority to grant a particular concession.

Verify the configured permissions and any supported approval workflow separately. The assessment rubric is a training artifact, not a claim that standard CRM automatically enforces the fictional authority rule.

## Fictional exercise: a conditional price request

A fictional buyer asks for a lower equipment price if installation is removed. The learner has a current quote including installation, a customer message and an internal rule requiring review of non-standard pricing.

During the exercise, the trainer supplies a second message: the buyer still wants commissioning support. This changes the assumption behind the first request. The learner must avoid reducing price based on an exclusion that is no longer clear.

| Decision point | Expected learner behaviour | Evidence in the exercise |
| --- | --- | --- |
| Initial request arrives | Identify requested change without promising approval | Request linked to quote revision |
| Authority checked | Recognise review requirement | Approved role rule referenced |
| Buyer clarifies scope | Update escalation context | Installation and commissioning distinguished |
| Review pending | Use accurate customer wording | No unsupported “approved” statement |
| Decision later provided | Check scope and prepare permitted next step | Authorised outcome linked to current offer |

This fixture tests judgement under a changed condition, not the learner's ability to remember a menu path.

## Copyable assessment rubric

| Criterion | Meets expectation | Needs further practice | Evidence to retain |
| --- | --- | --- | --- |
| Request identity | Correct buyer and quote revision | Ambiguous or wrong offer | Test references |
| Scope understanding | Changes and open questions distinguished | Removes service without clarification | Learner summary |
| Authority recognition | Uses approved review route | Promises or edits beyond authority | Chosen next action |
| Escalation quality | Supplies the facts needed for a decision | Sends a vague “please approve” | Completed request |
| Customer communication | Describes the pending state honestly | Treats request as agreed | Draft response |

Avoid reducing this to a numerical score that conceals a critical error. A learner who produces a neat request but makes an unauthorised promise needs that specific issue addressed.

## How should help during training be handled?

Allow access to the job aid users will have during ordinary work. Remembering policy without a reference is not always the relevant capability. Record trainer intervention when it supplies the key decision rather than assuming the learner completed it independently.

Use fictional records and isolated communications. The exercise should not issue a real quotation or contact a customer merely to appear realistic.

## What should a failed exercise lead to?

Identify whether the gap concerns authority, scope reading, product navigation or unclear policy. Training cannot fix an approval route nobody owns. Route design and policy issues to their responsible owners instead of repeatedly testing staff against an ambiguous rule.

Retest with a different harmless example that requires the same judgement. Repeating the identical script may show recall rather than understanding.

## When is the learner ready for this task?

They should recognise the boundary, present a decision-ready request and preserve the distinction between internal approval and the customer-facing offer. The later issued document still needs the normal review process.

This establishes competence for the tested task and conditions. It does not certify all pricing decisions, authorise new commercial powers or prove that the product prevents every bypass.

*Primary source scope reviewed on 19 December 2026. Worksheets and cases are fictional; no live CRM test, customer result or search-performance improvement is claimed.*
