---
layout: post
title: "Helpdesk UAT: Balance the Shift Work Ledger"
date: 2027-02-17 08:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Quality, Reporting, Data Quality, Operations, Implementation, Support, Best Practices]
hub: services
description: "Reconcile opening work, accepted arrivals and genuine exits during a support rehearsal. Use a movement ledger to find cases missing from the closing queue."
faqs:
  - q: "Does matching the closing total prove the shift is reconciled?"
    a: "No. An omitted case and an unintended extra case can cancel numerically. Compare the expected references as well as the count and explain each movement."
  - q: "Should every customer reply count as new work entering the ledger?"
    a: "Not as a new case automatically. Define the unit and distinguish a reply on existing work from a reopening, a new issue or another accepted case."
  - q: "Is this a standard Odoo report?"
    a: "No. It is an original UAT reconciliation method. Verify the actual records, search permissions and reporting behaviour in the selected implementation."
---

**Short answer:** Build the expected closing work population from the opening cases and the shift's accepted movements, then compare it with the actual closing view. Explain arrivals, reopened work and genuine exits using identifiable cases. A closing total alone cannot establish that every accepted obligation remains visible or was completed appropriately.

## Why is a healthy-looking closing queue insufficient?

The rehearsal begins with ten cases and ends with ten. The project report says the queue is stable. During the shift, however, a new request disappeared after assignment while a closed case remained in the view.

The two errors cancel numerically. A count-based check misses both the lost work and the stale entry.

[Comparing queue definitions](/blog/2027/01/20/helpdesk-reconcile-queues-across-brands-and-time-windows/) covers differing report populations. This article adds a movement-based UAT ledger: the expected obligations carried through one controlled service shift.

## What must be defined before balancing the ledger?

Choose the unit: this example counts distinct cases requiring continued work, not messages, agent actions or individual tasks. Define the opening and closing snapshots and the permitted team boundary.

Establish which events change membership. A new accepted case enters; a genuine completed case exits; a reopening can re-enter. A customer reply on an already-open case normally changes its content, not the distinct-case population.

Transfers need explicit treatment. Within the whole service they may preserve membership; within one team's queue they may create an exit and a corresponding accepted entry elsewhere. Do not silently count them as resolution.

## Which fictional movement ledger can the team use?

This proposed rehearsal uses safe case labels.

| Ledger component | Distinct references | Count | Membership reasoning |
| --- | --- | ---: | --- |
| Opening work | A, B, C, D, E | 5 | Accepted unresolved cases at the starting snapshot |
| New cases accepted | F, G, H | 3 | Newly accepted obligations during the shift |
| Reopened work | J | 1 | Previously exited case becomes active again |
| Completed and exited | B, D | 2 | Supported completion under the agreed boundary |
| Expected closing work | A, C, E, F, G, H, J | 7 | Five plus three plus one minus two |

The expected set is as important as the arithmetic. A final view containing A, C, E, F, G, J and closed B also has seven cases, but H is missing and B is unexpected.

Do not treat the illustrative labels as actual database identifiers. Use approved references and only the fields needed for reconciliation when performing the exercise.

## What does the application reference constrain?

Odoo 20's [search reference](https://www.odoo.com/documentation/20.0/applications/essentials/search.html) notes that access differences can change results for shared searches and that additional filters can refine a saved search.

Consequently, record the actual closing view, role and active conditions. The documentation does not implement this ledger or establish that a favourite contains every obligation. A missing case may reflect a view problem, access design or an underlying workflow failure.

Do not broaden permissions simply to make the ledger match. Investigate through the appropriate authorised role.

## How does the fictional missing-case review proceed?

The tester compares the expected references with the closing view and identifies H as absent. They trace the accepted intake evidence and subsequent assignment rather than assuming that the case never existed.

Suppose the case moved to a team outside the agreed closing boundary. The next question is whether that transfer was intended and accepted. If it was, the ledger needs the supported movement; if it was not, the workflow needs correction.

Meanwhile B is investigated separately. Its unexpected inclusion does not compensate for H's absence. All observations here are proposed rehearsal outcomes, not results from a tested queue.

## Which movements commonly distort the balance?

A split can create several work records from one customer issue. Decide the counting unit before applying the equation, and retain the relationship so the result does not imply several new customers contacted support.

A merge can remove a record without resolving its underlying issue. Its exit needs a distinct reason, not an automatic completion label. A deleted test record also differs from operational closure.

Changes occurring at the snapshot boundary require consistent event treatment. Keep a safe record of the relevant timing and explain any uncertain membership rather than forcing an apparent perfect balance.

## What evidence supports accepting the rehearsal?

Retain the opening set, input deck, accepted movements, actual closing set and explanation of differences. An expected count calculated after seeing the final queue is weak independent evidence.

Include a reopening, transfer, failed assignment and an ordinary reply. Ask the receiving shift to identify the current next action on representative closing cases. Correct membership without usable context still leaves a handover gap.

A balanced ledger establishes the observed population under the tested conditions. It does not prove throughput capacity, all historical data accuracy or every future routing combination.

*The official Odoo 20 search reference was reviewed on 19 December 2026 from its earlier retrieved cache. Counts and movements are fictional UAT examples; no live queue or report was tested.*

For help reconciling implementation evidence, see [consulting services](/services/).
