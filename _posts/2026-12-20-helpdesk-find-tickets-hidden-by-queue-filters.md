---
layout: post
title: "Helpdesk: Find Tickets Hidden by Queue Filters"
date: 2026-12-20 08:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Odoo, Odoo 20, Reporting, Data Quality, Customer Support, Operations, Best Practices]
hub: services
description: "Reconcile support queue views against the work they should contain. Inspect filters, ownership and access so unassigned or waiting cases do not disappear."
faqs:
  - q: "Does an empty personal queue mean the team has no work?"
    a: "No. A personal filter can exclude other owners, unassigned cases, waiting work or records the user cannot access. Compare it with the question the queue is supposed to answer."
  - q: "Should saved view totals always be added together?"
    a: "Only when the views form a defined nonoverlapping partition. Views can overlap, so summing them can double count tickets. Reconcile record identities rather than only totals."
  - q: "Can two agents see different results from the same saved filter?"
    a: "Yes, access rights and user-dependent conditions can affect the result. Odoo's search documentation notes that shared searches can produce different results for users with different access."
---

**Short answer:** Treat each queue view as a question with explicit filters and an intended audience. Check that every ticket requiring action appears in an appropriate review path, including unassigned and waiting cases. A clean personal view does not establish that the service backlog is under control.

## What kind of work disappears from useful views?

Consider an illustrative support team whose agents use a favourite called “My open tickets”. The view is useful for individual workload, but nobody regularly reviews cases without an assignee. A second view hides waiting cases to keep the active list short.

When a customer calls again, staff discover that a case was received and never assigned, or was moved to waiting with no next review date. No record was technically lost. The operating views made the work easy to overlook.

The objective is not to put every ticket on every screen. It is to establish that the organisation's collection of review paths covers the responsibilities it has accepted.

## Which question should a queue answer?

Name the decision behind the view. A personal active-work list, an unassigned intake list, an overdue specialist list and a manager's full service review serve different purposes.

Document the intended record population, date interpretation, ownership condition and excluded states. If a view is deliberately narrow, identify which other view or process handles its exclusions.

Odoo's [search, filter and grouping documentation](https://www.odoo.com/documentation/20.0/applications/essentials/search.html) describes configurable filters and saved searches. The organisation must still verify that the selected conditions answer the intended service question.

## What does a reconciliation example show?

An illustrative review population contains 48 tickets: 36 open and twelve closed. For this example only, the open population is partitioned into 24 actively worked cases, eight waiting cases and four unassigned cases. Each open case belongs to exactly one of these three categories.

A dashboard showing only the 24 actively worked cases is not wrong if it says so. It becomes misleading if management interprets that number as all unresolved work. The eight waiting and four unassigned cases still need a defined review process.

Reconcile the actual record identities. If one waiting case also appears in a specialist view, adding the two view totals will double count it. A total that happens to equal 36 can still contain a duplicate and omit another case.

## How should the queue contract be documented?

| View element | What to establish |
| --- | --- |
| Base population | Which teams, brands and case types are in scope? |
| State condition | Which states are included, and what do they mean? |
| Ownership condition | Does the view include unassigned or former-user work? |
| Date rule | Is the filter based on creation, update, deadline or closure? |
| Audience | Which roles can see the intended records? |
| Exclusion owner | Who reviews work outside this view? |

Keep the contract understandable to the people using the list. A complex expression that only its original author can explain is a maintenance risk when teams or statuses change.

## Why do filter combinations deserve attention?

Adding one more condition can narrow or broaden a result depending on how the conditions are combined. Test the actual rule instead of relying on its label. A filter called “urgent or overdue” can behave very differently from a filter requiring both properties.

Use a small known set containing records that meet each individual condition, both conditions and neither. Confirm the returned identities before sharing the view with the team.

Also inspect hidden defaults and archived-record handling where relevant. An agent can share a saved search while another user retains a personal context that changes the apparent result. Compare the complete active criteria, not just the favourite's name.

## How do permissions affect the interpretation?

A restricted agent should not automatically gain access to all cases simply to make their count match an administrator's count. Different visibility may be intentional. Establish what each role is meant to see and reconcile within that scope.

Odoo's search guide notes that access differences can affect shared-search results. Review permission gaps separately from filter errors. A manager's unrestricted screenshot is not evidence that ordinary agents can find their assigned work.

If ownership transfers between teams, test the receiving role's view immediately after the transfer. A correctly updated assignment is not operationally useful when the record drops out of every queue the new owner checks.

## Which changes should trigger a review?

Revisit saved views when the organisation adds a team, retires a stage, changes a brand, introduces a new request type or removes an employee. Existing conditions may contain old values that silently exclude new work.

Review favourites used in procedures and training materials as well. Staff can continue following an outdated screenshot long after the live configuration changes.

Keep one approved way to examine unassigned and unexplained cases. It should have an owner and a review rhythm, not merely exist as a technically possible search.

## What should the acceptance walkthrough prove?

Seed harmless test cases representing active, waiting, unassigned, transferred and restricted work. Ask each relevant role to find the cases they are responsible for, then explain the exclusions in their normal view.

Change a status and an owner, and check which review path now contains the case. Test a record just outside the date boundary. Save and reload the view to establish that the intended criteria persist.

The result is convincing when staff can explain why a case appears or is excluded and identify who reviews it next. A screenshot of a plausible total is insufficient.

For data collection behind routing, read [ticket field design](/blog/2026/12/19/helpdesk-choose-ticket-fields-that-change-the-next-action/). For broader service outcomes, use [Helpdesk benefit measures](/blog/2026/12/12/helpdesk-benefits-measure-support-results/).

*Official Odoo 20 search documentation reviewed on 12 December 2026. The 48-ticket population is an illustrative reconciliation exercise, not a live report or a recommendation to widen access.*

For help making queue definitions and coverage explainable, see [Odoo consulting services](/services/odoo-consulting/).
