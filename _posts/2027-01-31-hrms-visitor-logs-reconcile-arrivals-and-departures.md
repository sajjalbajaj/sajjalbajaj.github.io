---
layout: post
title: "HRMS Visitor Logs: Reconcile Arrivals and Departures"
date: 2027-01-31 13:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Security, Employees, Reporting, Best Practices, ERP, Data Quality]
hub: hr
description: "Reconcile visitor arrivals, observed exits and automatic checkout records. Keep uncertainty visible when workplace logs cannot prove who remains on site."
faqs:
  - q: "Does automatic checkout establish that a visitor physically left?"
    a: "No. A timer can update an application record without observing departure. Distinguish a system-generated checkout from verified exit evidence."
  - q: "Can a reception log be treated as a complete site-safety register?"
    a: "Do not assume that it can. Its scope, coverage and reliability need review against the organisation's approved security and safety procedures. Missing or uncertain events must remain visible."
  - q: "Should every employee be able to view visitor history?"
    a: "Access should follow the actual reception, host and security responsibilities. Being an employee does not establish a need to browse every visitor's personal information."
---

**Short answer:** Reconcile what a visitor log records with what the business can actually establish about arrival and departure. Keep explicit exits, timer-based checkouts and unresolved cases distinguishable. A clear application screen can still contain assumptions that should not be presented as observed physical presence.

## What question is the visitor log answering?

A reception team may need to notify a host, identify an expected visitor or follow up a missed checkout. Those are different tasks from controlling physical access or maintaining an approved safety register.

Define the log's purpose and the locations it covers. A kiosk at the main entrance may not observe a side-door departure or a visitor moving between buildings. Do not describe that partial coverage as a complete account of the site.

The [Odoo 20 Frontdesk documentation](https://www.odoo.com/documentation/20.0/applications/hr/frontdesk.html) describes stations, check-in and host notification, including an automatic checkout setting. Its timer-based capability requires an explicit interpretation when the business reports departure information.

## What can create uncertainty?

Consider an illustrative workplace where guests check in at reception. Some sign out with the coordinator, some leave with their host and others reach the configured automatic checkout duration. The application may show few open visits even though the record paths differ.

Identify competing explanations for an apparently missing exit. The visitor may still be present, may have departed without recording it, or may have moved to another controlled area. A duplicate entry may also make the log look as though two visitors remain when only one person checked in twice.

These are investigation possibilities, not reasons to assume the outcome most convenient for the dashboard.

## What does an illustrative reconciliation show?

Suppose the log contains fifty arrivals, forty-two explicit departures, five automatic checkouts and three visits still open. The application may classify only three as currently checked in.

If no independent evidence exists for the five timed events, eight arrivals lack an observed departure in this example. That does not prove that eight people remain on site. It establishes a gap in the evidence.

Report both the recorded states and the unresolved interpretation where the decision requires it. Hiding the five timers under a generic departure total would make the data easier to read while obscuring how it was obtained.

## What should the reconciliation record contain?

| Event or concern | Evidence to retain | Decision owner |
| --- | --- | --- |
| Arrival | Station, time and appropriate visitor reference | Reception or site coordinator |
| Host notification | Intended host and delivery or acknowledgement state | Reception and host under the local process |
| Observed departure | Source and time of the exit confirmation | Authorised reception or site role |
| Automatic checkout | The timer rule and generated event | Application owner for interpretation |
| Unresolved visit | What is unknown and the next check | Named operational owner |

Keep personal details limited to the approved purpose. A record can support reconciliation without making a visitor's complete history available to every colleague.

## How should missed checkouts be handled?

Define a proportionate follow up route involving the responsible reception or host role. Avoid mass messaging or disclosure of visitor details to people who have no role in resolving the uncertainty.

When an authorised person corrects a record, retain the basis of the correction under the organisation's record policy. Distinguish a confirmed departure time from an estimated administrative closure. Backfilling a precise time without evidence creates misleading history.

Review repeated causes. A kiosk location, confusing departure instructions or an unavailable host can create a pattern that is better addressed operationally than by shortening the automatic timeout.

## Which walkthroughs should be tested?

Use fictional visits to rehearse a normal arrival and departure, an unavailable host, duplicate check-in, a visit crossing midnight and a record closed by the timer. Include a location outside the kiosk's observation scope if the business expects it to be covered.

Ask the reviewer to explain the difference between an actual notification being delivered and the host accepting responsibility for the visitor. Also verify the displayed time zone and station context; a correct timestamp interpreted for the wrong location can confuse the sequence.

The expected result is a truthful account of what is known and what remains uncertain, with an owner for the next action. It is not simply that the open-visit count becomes zero.

## What belongs in the wider workplace review?

Align the reception process with the organisation's approved access and safety arrangements through the responsible specialists. An HRMS record should not silently redefine physical access authority or replace procedures that require other evidence.

Review ordinary-user access, exports and any connected systems that receive visit information. Correcting the local log does not prove that an integration or downloaded report has the same current state.

For the customer-facing handoff at reception, read [Frontdesk visitor and host notifications](/blog/2026/12/09/odoo-frontdesk-visitor-host-notification/). For traceable corrections, use [HRMS audit evidence](/blog/2026/12/16/hrms-audit-evidence-explain-a-sensitive-record-change/).

*Official Odoo 20 Frontdesk guidance reviewed on 12 December 2026. The event totals and walkthroughs are illustrative. No visitor data, physical access system or safety procedure was tested.*

For help defining the evidence an HR workflow should preserve, see [Odoo consulting](/services/odoo-consulting/).
