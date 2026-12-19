---
layout: post
title: "HRMS Project Time: Reconcile Two Team Attestations"
date: 2027-02-08 12:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Timesheets, Project, Employees, Data Quality, Reporting, Best Practices]
hub: hr
description: "Reconcile time evidence when two customer teams review the same work. Use a session worksheet to separate shared participation from duplicated effort."
faqs:
  - q: "Do two project leads confirming a meeting establish two separate blocks of employee effort?"
    a: "No. Their confirmations can concern one shared activity. Establish the underlying work interval and intended allocation before adding accepted quantities together."
  - q: "Should shared work always be divided equally between projects?"
    a: "No universal split is prescribed. Use the authorised allocation basis and relevant evidence. Billing treatment requires its own applicable arrangement and review."
  - q: "Does this article claim Odoo detects overlapping team attestations automatically?"
    a: "No. It proposes a reconciliation method. Verify the actual records, review process and installed functionality before relying on an overlap control."
---

**Short answer:** Reconcile team confirmations against the underlying employee activity before combining time across engagements. Two leads can attest to one shared session without establishing two separate blocks of effort. Preserve the session identity, each team's evidence and the authorised allocation decision so shared participation does not become duplicated time.

## How does shared work become two apparently valid entries?

A fictional consultant attends a ninety-minute planning session involving two customer teams. Each lead confirms that the consultant contributed to their workstream. During weekly review, each project receives an entry for the full ninety minutes.

Both confirmations can be honest. Their sum still describes three hours of effort for a ninety-minute activity. The error arises when evidence of participation is treated as evidence of an independent duration.

This article concerns reconciling competing or overlapping attestations. For choosing the right record in the first place, use [testing lookalike project choices](/blog/2027/02/01/hrms-project-pickers-test-lookalike-work-names/). For handling an allocation already used downstream, see [time-correction reconciliation](/blog/2027/01/29/hrms-timesheet-corrections-keep-payroll-and-billing-aligned/).

## What should the reviewer identify first?

Find the underlying work event and distinguish it from the claims made about it. A calendar invitation can support a planned session without proving attendance or productive duration. A lead's confirmation may support contribution without determining its allocation.

Ask whether the two entries describe one activity, sequential work or genuinely separate events. Similar descriptions alone are insufficient to delete an entry, just as separate project references are insufficient to establish distinct effort.

Do not make the employee resolve contradictory instructions by guessing. Give the appropriate work owners a defined route to agree the allocation basis.

## What product context is established?

The [Odoo 20 Timesheets documentation](https://www.odoo.com/documentation/20.0/applications/services/timesheets.html) describes project and task time entries and the permissions used to view, edit and validate them. It also identifies timesheets as relevant to certain service-invoicing arrangements.

That does not establish that a particular deployment identifies shared sessions or prevents duplicated attestation across projects. A valid project reference and an accepted entry can coexist with a business-level overlap.

This worksheet is an operational review proposal. It does not prescribe a customer charging rule, wage treatment or a standard Odoo control for splitting shared effort.

## Which session worksheet can the teams complete?

Use a harmless event reference and controlled links to supporting records. Avoid putting confidential material from one customer in another customer's project description.

| Field | Session review entry |
| --- | --- |
| Underlying activity reference and date | ______ |
| Supported interval or effort evidence | ______ |
| Entries potentially describing the same activity | ______ |
| Team A confirms which contribution? | ______ |
| Team B confirms which contribution? | ______ |
| Independent work outside the shared session | ______ |
| Authorised allocation basis and decision owner | ______ |
| Accepted quantities and unresolved portion | ______ |
| Downstream records requiring separate review | ______ |

The event reference helps reviewers relate evidence without copying all of it into every project. An entry should contain enough context to support its intended audience and purpose.

## How would the ninety-minute example be resolved?

The reviewer establishes whether both entries refer to the same session and whether additional preparation or follow-up exists. That additional work needs its own supported identity rather than being assumed part of both meeting entries.

The work owners determine an appropriate allocation under the actual arrangement. This article deliberately supplies no equal-split or percentage rule. The combined treatment should be explainable from the supported activity and approved basis.

The two original confirmations remain understandable as evidence of contribution. They are not rewritten to imply that either lead confirmed a duration or split they never reviewed.

If the available evidence cannot establish the allocation, the affected portion remains unresolved with a responsible owner. Making both entries pass merely to complete the weekly dashboard would conceal the issue.

## How should separate legitimate activities be protected?

A second fictional case has two ninety-minute workshops on the same day, one for each customer. Similar titles and the same participant do not make them duplicates. The session references and supported intervals distinguish them.

An overlap review should therefore compare activity identity and context rather than reject every repeated duration. It should also accommodate asynchronous work where a meeting timestamp is not the relevant evidence.

The point is to explain effort, not to infer personal productivity or accuse the employee of double counting without the appropriate review.

## What should happen before billing or cost reports change?

Establish whether the entries have already been consumed. Correcting project effort does not automatically determine the treatment of an invoice, forecast or accounting report.

The relevant owner reviews each affected output and records the authorised correction if needed. A customer-facing explanation should not reveal another engagement's confidential details while describing the supported change.

The earlier [attendance, effort and cost guide](/blog/2027/01/07/hrms-project-time-keep-attendance-and-cost-distinct/) explains why these quantities serve different purposes. The present reconciliation resolves the narrower question of whether two attestations describe one activity.

## What should the rehearsal demonstrate?

Use fictional entries for one shared session, two separate sessions, a shared session plus individual preparation and two conflicting confirmations. Define the expected review questions before running the exercise.

Check that an ordinary reviewer can identify the relationship, preserve legitimate separate work and leave uncertainty visible. The acceptance evidence should explain why quantities were accepted, not merely show that a total now fits an expected day.

*Official Timesheets text reviewed on 17 December 2026 from the retained 13 December cache. Activities and quantities are fictional; no live timesheet, customer billing or employee assessment was performed.*
