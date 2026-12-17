---
layout: post
title: "CRM Tender Losses: Separate No Bid From Lost Bid"
date: 2027-02-02 10:00:00 +0530
editorial_track: crm
tags: ["CRM", "Sales Management", "Reporting", "Lead Management", "Data Quality", "Planning", "Customer Management", "Best Practices"]
hub: sales
description: "Separate CRM tender outcomes before reporting bid success. Use a decision tree for no invitation, no submission, withdrawal and an unsuccessful bid."
faqs:
  - q: "Should a tender the company never submitted count as a lost bid?"
    a: "Not under a submitted-bid win-rate definition. Keep no-bid and withdrawn decisions visible with their own reasons rather than mixing every opportunity closure into one denominator."
  - q: "Does a software lost reason define the tender reporting policy?"
    a: "No. The team must decide which outcome categories and population answer its question. Product fields can store a classification without validating its business meaning."
  - q: "Can a withdrawn bid be counted separately from a competitive loss?"
    a: "Yes, under a clearly defined reporting model. Preserve why and when it was withdrawn, and avoid treating the label as proof of what the buyer ultimately purchased."
---

**Short answer:** Separate tender participation decisions from the buyer's selection outcome before reporting bid success. Establish whether the business was invited, chose to bid, submitted a valid response or withdrew. A lost CRM opportunity can represent several of these states, and mixing them hides whether the issue is selection, capacity or competitiveness.

## What is the tender report supposed to explain?

A manager asks why the team wins so few tenders. One report includes every identified procurement notice, while another includes only submitted responses. Their percentages differ because the populations differ, not necessarily because one calculation is wrong.

Choose the decision first. The business may want to improve which opportunities it pursues, whether it can complete submissions or how competitive its valid bids are. Those questions need different counts and reasons.

Do not erase no-bid decisions because they are outside the submitted-bid win rate. They remain important workload and strategy evidence in their own report.

## What does the CRM product establish?

Odoo's [lost opportunity guidance](https://www.odoo.com/documentation/20.0/applications/sales/crm/pipeline/lost_opportunities.html) documents lost reasons and closing notes. It does not supply a universal tender lifecycle or decide which commercial outcomes belong in a bid-success denominator.

The earlier [lost-reason guide](/blog/2026/11/13/odoo-crm-lost-reasons-review/) addresses general evidence quality. This article supplies a tender-specific participation decision tree and a worked reporting bridge.

Treat the proposed categories as a business model to implement and test, rather than predefined native Odoo states.

## Copyable tender decision tree

Apply the questions in order, retaining the source for each answer:

| Question | If no | If yes |
| --- | --- | --- |
| Was an eligible opportunity identified? | Outside this review population or unresolved eligibility | Assess invitation and participation requirements |
| Could the business legitimately participate? | Not eligible or not invited, with reason | Record the bid or no-bid decision |
| Did the business choose to submit? | No-bid, with decision owner and basis | Track submission readiness |
| Was a valid response submitted? | Not submitted, invalid or withdrawn under the agreed definition | Await the buyer's selection outcome |
| Is the buyer's outcome evidenced? | Pending or unknown | Won or unsuccessful submitted bid |

The exact eligibility and procurement rules need the responsible specialist. This worksheet does not interpret public procurement law or establish whether a submission was legally valid.

## Worked example: twenty identified tenders

The following fictional population contains twenty identified tenders in a defined review period:

| Outcome | Count | Treatment for this example |
| --- | ---: | --- |
| Not eligible or not invited | 3 | Participation boundary, not a submitted loss |
| Deliberate no-bid | 4 | Selection decision |
| Chosen but not submitted | 2 | Submission-process issue |
| Withdrawn before the agreed valid-submission point | 1 | Separate withdrawal outcome |
| Submitted, won | 4 | Completed buyer decision |
| Submitted, unsuccessful | 5 | Completed buyer decision |
| Submitted, result pending | 1 | Unresolved outcome |

The counts reconcile to twenty. Ten were submitted under this example's definition, and nine have a known result. The report can show four wins among nine decided submitted bids, while separately showing one pending result. It should not silently treat the pending bid as lost or present four out of twenty as the same success measure.

These counts are invented to explain classification, not tender benchmarks. A different business may classify a later withdrawal differently, provided the definition and timing are explicit.

## Why do withdrawal timing and evidence matter?

A response withdrawn before submission can expose capacity or qualification problems. A withdrawal after negotiation may reflect a changed requirement or unacceptable terms. Preserve the reason and relevant point in the process rather than assuming one label explains both.

Likewise, “unsuccessful” should not automatically become “competitor cheaper”. The buyer may not have provided a reason, or the business may not know whether an award occurred. Keep the selection outcome and explanation separate.

Avoid backfilling unknown outcomes with the most convenient reason just to complete a chart.

## Which action follows each finding?

Many no-bids may prompt a review of pursuit criteria. Repeated incomplete submissions can justify investigating document readiness, deadlines or specialist capacity. A pattern among evidenced submitted losses may need another commercial or technical investigation.

Do not require every team to improve the same percentage. Deliberately declining unsuitable tenders can reduce activity while improving focus, but that conclusion still needs evidence beyond a reduced denominator.

Keep decision authority clear. A salesperson recording a no-bid is not necessarily the person authorised to make the pursuit decision.

## What evidence accepts the classification?

Use a no-invitation case, deliberate no-bid, missed submission, withdrawal, known loss and pending result. Two reviewers should reach the same outcome from the agreed definitions and available records, or mark the ambiguity for resolution.

The completed review should reconcile the identified population and preserve the separate questions it answers. It does not guarantee better tender performance or convert a CRM status into proof of procurement compliance.

*Primary source scope reviewed on 15 December 2026. Worksheets and cases are fictional; no live CRM test, customer result or search-performance improvement is claimed.*
