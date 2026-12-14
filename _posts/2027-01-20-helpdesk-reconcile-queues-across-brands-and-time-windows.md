---
layout: post
title: "Helpdesk: Reconcile Different Queue Views"
date: 2027-01-20 09:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Reporting, Data Quality, Analytics, Operations, Odoo 20, Customer Support, Best Practices]
hub: services
description: "Reconcile support views by comparing the actual ticket sets. Check brand, date, status and permissions before treating different totals as missing work."
faqs:
  - q: "Does sharing a saved view guarantee everyone sees the same tickets?"
    a: "No. Odoo documents that access-right differences can change results for users of a shared search. Compare the intended role and actual filters."
  - q: "Should the team add two queue totals to get the overall backlog?"
    a: "Only where the sets are known to be disjoint under the same scope. Otherwise overlapping records can be counted twice."
  - q: "Is this the same as reconciling weekly backlog movement?"
    a: "No. This review compares sets of records at a defined snapshot. Movement reconciliation explains how work entered and left a queue over a period."
---

**Short answer:** Compare the actual ticket sets behind two queue views before explaining their different totals. Align the snapshot, included brands, date field, status definition and user permissions, then inspect records present in only one set. A shared view name or similar chart is insufficient. Differences can be legitimate, while equal totals can still conceal different records.

## Why do managers disagree about the number of open cases?

One view counts tickets for a brand received this week. Another counts work currently assigned to that brand's support team, including older tickets and transfers from elsewhere. Both are labelled “brand backlog”.

The numbers differ because the questions differ. Neither total alone establishes missing work or a reporting defect.

A useful review starts by stating each view's question in ordinary language. That often exposes the boundary before anyone changes the filters.

## Which definitions should be aligned?

Write down the record unit, snapshot time, included brands or teams, status rules and date field. A creation-date filter and a latest-update filter can produce very different populations for the same period.

Include the user role and company context where relevant. A report can be filtered correctly and still omit records the reviewer is not permitted to see.

| View property | Comparison question |
| --- | --- |
| Brand or team | Are these the same business boundary? |
| Status | What precisely counts as open? |
| Date field | Does the period concern receipt, update or another event? |
| Time window | Are boundaries and time-zone interpretations aligned? |
| Access | Does the reviewing identity see the intended population? |
| Additional filter | Is a saved or temporary condition still active? |

Do not expand permissions merely to force totals to match. First establish whether the difference reflects the intended audience.

## What does Odoo's shared-search guidance establish?

Odoo's [search and filtering reference](https://www.odoo.com/documentation/20.0/applications/essentials/search.html) describes saved searches, additional filters and the distinction between matching all or any rules. It explicitly notes that access differences can change results for shared searches.

A shared favourite therefore preserves a search definition without guaranteeing an identical visible record set for every user.

Review the actual domain and active filters through the supported interface. Do not assume that a custom view inherits the meaning its creator intended merely because it has a familiar name.

## How does an illustrative set comparison work?

Consider two harmless example exports taken under an approved comparison process at the same snapshot. View A contains 40 ticket references and View B contains 47. They share 35 references.

That means five appear only in A, twelve only in B and the combined distinct set contains 52 records. Adding the two totals would give 87 and double-count the 35 shared items.

| Illustrative set | Count |
| --- | ---: |
| In both views | 35 |
| Only in A | 5 |
| Only in B | 12 |
| In either view, counted once | 52 |

These are invented counts, not private analytics. The next useful task is inspecting why the five and twelve differ, using safe record references and authorised access.

## What should the difference sample reveal?

Classify the cause for each relevant mismatch: a different brand boundary, an older creation date, a status exception, an additional filter or an access limitation.

Use representative records to confirm the filter interpretation. One ticket received before the cutoff but updated afterwards can explain why creation and update views diverge.

Avoid a vague adjustment that simply makes the totals equal. The team needs to know whether each difference is intended or indicates a missing operational view.

## How should time windows be tested?

Choose records near the intended boundary and verify how the selected field is interpreted. Include the relevant time zone and whether the view is a live relative period or a fixed dated range.

A relative “today” view can change while another person is reviewing an earlier export. Record the snapshot rather than treating the disagreement as a data-quality error automatically.

Do not assert a universal storage or timezone rule for every custom report. Verify the installed field and reporting behaviour through the actual implementation.

## What if totals match but records differ?

Equal counts do not prove equivalent views. One can exclude five expected records while including five unintended ones.

Compare identifiers and the conditions that include each group. Where the report serves a customer-service obligation, investigate the missing relevant cases even if the headline total appears correct.

Check blank or newly introduced brand and category values. A filter built before those values existed may silently exclude work that still needs an owner.

## How should exports and comparison files be handled?

Use only the fields required to reconcile membership and meaning. A ticket reference, selected classification and relevant date can often answer the question without copying conversation contents.

Keep the comparison within the approved audience and retention process. Reconciliation is not a reason to distribute an unrestricted customer-data export.

Where the selected user cannot inspect a mismatch, use the authorised application owner rather than forwarding the full record as a workaround.

## What evidence supports accepting the views?

Retain the intended question, filter definition, snapshot and explanation for meaningful differences. Give each maintained view an owner and a change route when the business boundary evolves.

Keep static membership comparison separate from work movement over time. For that second question, see [explaining backlog movements before comparing teams](/blog/2027/01/04/helpdesk-explain-the-backlog-before-comparing-teams/).

The goal is understandable operational scope. Matching every number is unnecessary when the views deliberately answer different questions.

*Odoo 20 filtering guidance reviewed on 13 December 2026. Sets and counts are illustrative; no live support export was created.*

For help making queue reports consistent and useful, see [consulting services](/services/).
