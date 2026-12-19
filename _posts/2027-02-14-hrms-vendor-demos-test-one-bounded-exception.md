---
layout: post
title: "HRMS Vendor Demos: Test One Bounded Exception"
date: 2027-02-14 12:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, ERP Comparison, ERP Implementation, Employees, Quality, Planning, Best Practices]
hub: hr
description: "Evaluate an HRMS vendor with a bounded fictional exception and evidence. Record the release, configuration and limits behind the demonstrated outcome."
faqs:
  - q: "Does a successful standard feature tour establish support for a difficult arrangement?"
    a: "No. Define a representative exception, expected decision and evidence, then examine what the actual demonstration supports."
  - q: "Should a supplier be judged only on whether the screen reaches the desired status?"
    a: "No. Inspect role, source basis, side effects and the resulting record. A manually forced status can hide missing workflow or integration."
  - q: "Can a proposed customisation be counted as an existing product capability?"
    a: "Keep those claims distinct. Record what is currently demonstrated, what is configuration, what requires custom work and what remains unverified."
---

**Short answer:** Give the vendor one bounded fictional exception with an agreed outcome and request observable evidence through the relevant roles. Record the exact product context and any manual steps or unavailable dependencies. A demonstration should clarify capability and limits rather than turn a plausible screen journey into an unsupported end-to-end promise.

## What makes a useful exception different from a trick question?

A fictional organisation needs a manager to submit their own request while another authorised role decides it. The exception matters because ordinary users can hold several responsibilities, not because the team wants to surprise the supplier.

The brief should describe the business need clearly enough for a fair demonstration. Do not hide policy conditions and then treat the vendor's reasonable assumption as proof of failure.

This article concerns pre-selection evidence. [Combined-role UAT](/blog/2027/02/09/hrms-uat-test-a-manager-who-is-also-an-employee/) is a later acceptance task for the chosen implementation; a sales demonstration does not replace it.

## How should the exception be bounded?

Choose one decision whose outcome could influence selection or scope. Define the relevant population, period, roles and source facts. Keep unrelated payroll or legal interpretation outside the scenario unless it is genuinely part of the evaluation and has responsible specialist input.

Avoid an oversized story containing every desired feature. That makes it difficult to identify what was demonstrated and whether a missing result is a capability gap or an unprepared dependency.

| Brief component | Required detail |
| --- | --- |
| Business question | Which decision should this demonstration inform? |
| Fictional starting facts | What records and relationships exist? |
| Actors | Which ordinary roles perform the work? |
| Expected outcome | What may or must not happen? |
| Evidence | Which result would support the claim? |
| Excluded dependency | What cannot be verified in this session? |

A fair brief permits the supplier to explain product boundaries instead of rewarding confident guesses.

## Which demo worksheet can be used?

Complete the expected side beforehand and the observed side during the session:

| Field | Evaluation entry |
| --- | --- |
| Product, release, edition and deployment | ______ |
| Required modules or extensions | ______ |
| Scenario and fixture version | ______ |
| Expected ordinary-role result | ______ |
| Demonstrated steps and actual identity | ______ |
| Observed record and side effects | ______ |
| Manual, simulated or prepared step | ______ |
| Standard/configured/custom/unverified classification | ______ |
| Follow-up evidence and owner | ______ |

Do not place credentials or real employee documents in the evaluation pack. Fictional data can demonstrate the decision boundary without transferring private personnel information to a prospect environment.

## What does primary documentation contribute?

The [Odoo 20 access-rights documentation](https://www.odoo.com/documentation/20.0/applications/general/users/access_rights.html) describes role and permission concepts. It can guide questions about the demonstrated user's authority, but it does not prove the actual scenario passed.

The [Employees reference](https://www.odoo.com/documentation/20.0/applications/hr/employees.html) establishes application context. Generic feature availability should not be presented as proof that the exception is supported in every edition, localisation or custom workflow.

Use exact documentation alongside observed evidence. Neither a brochure phrase nor a prepared screenshot establishes the complete required behaviour.

## What happens in the manager-own-request example?

The vendor shows the fictional manager submitting through an ordinary account. The evaluator inspects who may decide the request and whether the required independent route exists under the stated process.

If an administrator changes the status behind the scenes, the worksheet records that step. It may demonstrate a manual workaround, but it does not establish that the manager's ordinary route enforces the intended boundary.

If a proposed extension is needed, the supplier identifies its scope and evidence still required. The result can inform a valid selection decision without pretending the feature is already delivered.

## How should unknown results be handled?

A test environment may lack an external identity provider or a relevant localisation. Record what the session establishes and what remains a follow-up.

Do not force every item into pass or fail. “Not demonstrated” and “requires a defined custom implementation” are meaningful findings when supported by the actual session.

The [discovery gap-classification guide](/blog/2027/02/03/hrms-discovery-stop-estimating-undecided-rules/) helps distinguish a missing policy decision from a product question. The vendor should not be expected to decide an organisational rule that the buyer has not established.

## How should demonstrations be compared?

Use the same business question and acceptance basis across products, while allowing their workflows to differ. Identical click sequences are unnecessary; equivalent supported outcomes and clear limitations matter.

Review operating consequences as well as the end screen. A workaround may require ongoing specialist effort or broader authority than the organisation intends. Record that fact so it enters the delivery and cost discussion.

Do not translate one successful fictional scenario into a blanket statement that the system fits every employee arrangement. It supports only the claims and context actually examined.

## What makes the evidence ready for a selection meeting?

Have an independent reviewer follow the worksheet and explain the demonstrated scope, assumptions and remaining questions. Attach the appropriate controlled evidence rather than relying on an enthusiastic summary.

The evaluation is useful when it turns uncertainty into specific, reviewable claims. It should help the organisation choose and scope the next step without confusing a prepared sales journey with accepted production behaviour.

*Official access and employee text re-read on 17 December 2026 from retained December sources. The scenario is fictional; no supplier demonstration, comparative score or procurement recommendation was performed.*
