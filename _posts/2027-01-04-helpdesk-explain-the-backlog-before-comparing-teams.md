---
layout: post
title: "Helpdesk: Explain the Backlog Before Comparing Teams"
date: 2027-01-04 09:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Reporting, Dashboards, Analytics, Operations, Data Quality, Odoo 20, Best Practices]
hub: services
description: "Reconcile support backlog movements before judging team performance. Separate new work, transfers, reopenings and closures with a clear reporting boundary."
faqs:
  - q: "Does a smaller backlog prove that a team resolved more customer issues?"
    a: "No. Transfers, exclusions and closure rules can reduce the visible total. Reconcile movement and inspect the meaning of closed work before drawing a performance conclusion."
  - q: "Can Odoo Hours Open be treated as working hours?"
    a: "The Odoo reporting reference says Hours Open is not specific to working hours. Choose the documented measure appropriate to the question and preserve its definition in comparisons."
  - q: "Should every related ticket count as a separate customer issue?"
    a: "Not necessarily. Ticket volume and issue volume answer different questions. State the reporting unit and avoid changing it silently between periods or teams."
---

**Short answer:** Explain backlog change as a movement of work before using it to compare teams. Define the queue boundary and reporting unit, then reconcile opening work, new arrivals, transfers, reopenings and departures with the closing total. Review age and case mix separately. A dashboard total can fall because work moved elsewhere, not because the customer's issue was resolved.

## Why can two correct dashboards tell different stories?

A manager sees that one team's open-ticket count fell during the week. The team reports improvement, but several older cases were transferred to a specialist queue and excluded from its default view.

Another dashboard counts those same cases within the whole support operation. Both displays can be technically correct while answering different questions.

The problem is the missing boundary and interpretation. Before comparing performance, establish what each total includes and which movements explain the difference.

## What reporting boundary should be written down?

State the included teams, ticket states, channels, dates and exclusions. Specify whether the report counts individual records, distinct customer issues or units of fulfilment work.

Choose a consistent snapshot time and time zone. A closing count taken after an overnight batch will not reconcile cleanly with movements cut off earlier in the evening.

Record how archived, merged, deleted or migrated items are treated where those actions occur. The reconciliation should expose unexplained differences rather than hiding them under a broad “adjustment” label.

## How can a simple movement equation help?

For a defined queue, start with opening backlog. Add genuinely new tickets, incoming transfers and reopened work. Subtract resolved departures and outgoing transfers, with other permitted adjustments identified separately.

| Illustrative weekly movement | Ticket count |
| --- | ---: |
| Opening queue | 80 |
| New arrivals | 35 |
| Incoming transfers | 8 |
| Reopened tickets | 4 |
| Closed tickets | -30 |
| Outgoing transfers | -17 |
| Expected closing queue | 80 |

These numbers are illustrative. The queue is unchanged, but that does not mean nothing happened: it absorbed and passed on substantial work.

For the whole operation, transfers between included teams should cancel rather than appear as new customer demand or resolution. Check that the event definitions and data actually support that calculation.

## What does the Odoo reporting reference establish?

Odoo's [Helpdesk reporting guidance](https://www.odoo.com/documentation/20.0/applications/services/helpdesk/overview/reports.html) describes ticket analysis, grouping and measures. It distinguishes Hours Open from working-hour measures and identifies the access prerequisites for timesheet-based reporting.

That gives useful measure definitions, but it does not establish a complete event-history reconciliation for every custom transfer or integration. Verify whether the required movement events are available through the installed reporting setup.

A current-state report grouped by team may not answer which team held a ticket earlier. Do not infer historical ownership from the present assignee or current queue.

## How should the illustrative week be interpreted?

Suppose the 17 outgoing transfers in the example include 12 old specialist cases and five recently misrouted requests. The first group changes where the work is performed; the second may reveal an intake problem.

A team-only chart can show improvement in older work after the transfers. The overall operation still has that work, and its customers may still be waiting. The manager should therefore inspect the receiving queue and accepted handover, not only the sending team's closure figures.

The team could still have improved service during the week. The reconciliation simply prevents one unexplained total from becoming the evidence for that claim.

No private analytics or real customer results are used in these calculations.

## Why should age be reviewed independently from volume?

A stable backlog can conceal a growing group of old cases while new easy cases are closed quickly. Conversely, a temporary increase can result from a planned intake of complex work rather than worsening service.

Review meaningful age bands and the action expected next. Separate customer-waiting, third-party-waiting and actionable work where the data and operational definitions support it.

Do not silently reset age when ownership changes. Choose whether the measure concerns original customer waiting time, time in the current queue or active handling effort, and label it accordingly.

## What makes team comparisons fairer?

Compare like measures over comparable periods and review differences in case mix, channel and responsibilities. A team handling lengthy investigations should not automatically be judged against a team answering routine information requests by raw closure count.

Review reopenings and transfers alongside throughput. Frequent closure followed by reopening can make a fast-looking queue create more customer work.

Keep staffing context separate from speculation about individual performance. Dashboard patterns can identify questions for investigation without proving why a particular agent or team has a higher workload.

## How can the reconciliation be accepted?

Choose a bounded period and inspect a sample of each movement type. Verify that the definitions match actual records and that the arithmetic reaches the closing snapshot.

Investigate the remaining difference. It may reveal inconsistent cutoffs, missing events, duplicate imports or changed filters. Do not accept the dashboard merely because its chart looks plausible.

Save the reporting definition and known limits with the comparison. If the definitions change, identify that break rather than presenting it as a continuous performance trend.

For queue filtering before comparison, read [finding tickets hidden by queue filters](/blog/2026/12/20/helpdesk-find-tickets-hidden-by-queue-filters/).

*Odoo 20 reporting definitions reviewed on 13 December 2026. All counts and movements are illustrative; no live customer analytics were used.*

For help making service reports understandable and actionable, see [consulting services](/services/).
