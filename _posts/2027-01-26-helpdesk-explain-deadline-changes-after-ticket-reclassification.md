---
layout: post
title: "Explain SLA Deadline Changes After Reclassification"
date: 2027-01-26 09:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Odoo, Odoo 20, Reporting, Customer Support, Quality, Operations, Best Practices]
hub: services
description: "Explain deadline changes with before-and-after policy evidence. Review priority, team and matching criteria without rewriting the customer commitment."
faqs:
  - q: "Does changing a ticket's priority affect the applicable Odoo SLA?"
    a: "It can. Odoo documents priority as a policy criterion and warns that changing priority can alter the deadline. Verify the actual matching policies and installed behaviour."
  - q: "Does a later displayed deadline prove an earlier breach was erased?"
    a: "No. Review the specific policy results and history. Odoo documents multiple applicable policies and retention of a failed SLA indicator after its target is later reached."
  - q: "Does a new system deadline automatically replace a promise already given to the customer?"
    a: "No. The operational policy calculation and the communicated commitment are separate evidence. Any revised promise needs an authorised decision and accurate explanation."
---

**Short answer:** Explain an SLA deadline change by preserving the ticket's relevant state before and after reclassification, the policies that match and the calculation context. Review priority, team and other criteria alongside the visible deadline and existing policy results. Do not treat a changed display as proof that earlier performance or the customer's communicated commitment has been rewritten.

## Why does a deadline change cause disagreement?

A ticket is moved to another team and its priority is corrected. The deadline on screen changes. One reviewer concludes that the customer now has a longer promise; another believes the system reset the clock to hide a breach.

Neither conclusion follows from the changed display alone. The review needs to identify which policy result was shown, why the ticket matched it and what was previously communicated.

This is a reclassification diagnostic, not another introduction to response and resolution targets or waiting-stage clocks.

## Which Odoo policy mechanics matter?

Odoo's [SLA reference](https://www.odoo.com/documentation/20.0/applications/services/helpdesk/overview/sla.html) defines matching criteria including team, priority and other fields. It describes calculating deadlines from ticket creation and targeted working hours, and displaying the earliest applicable deadline when several policies match.

The same reference says a failed SLA indicator remains after the target stage is subsequently reached. The [ticket-priority guidance](https://www.odoo.com/documentation/20.0/applications/services/helpdesk/overview/receiving_tickets.html) explicitly warns that priority changes can alter an SLA deadline.

Those facts guide the investigation. They do not establish every transition for a customised database; verify its actual rules and any extensions.

## What should be preserved before editing classification?

Where practical, record the relevant existing state through the approved process before a change. Keep enough evidence to explain the decision without exporting unnecessary customer content.

| Before-and-after item | Diagnostic purpose |
| --- | --- |
| Team | Which team's policies can apply? |
| Priority and relevant tags | Which matching criteria changed? |
| Customer or service context | Does the ticket qualify for a different policy? |
| Policy identities and results | Which deadlines are being compared? |
| Calendar and target | What time definition and stage are involved? |
| Customer communication | What commitment was actually given? |

A screenshot can support part of this record, but it should not substitute for understanding the policy identities and relevant field values.

## How does an illustrative priority correction work?

Consider a fictional provider whose general ticket is later confirmed to affect a time-critical business process. An authorised reviewer changes its priority and confirms the appropriate team.

The proposed walkthrough compares the applicable policies and displayed deadlines before and after the correction. It identifies whether a different matching policy is now visible rather than assuming the original clock restarted at the edit time.

The customer update explains the accepted next action and any authorised change to the communicated expectation. It does not claim the original report occurred later or that earlier waiting no longer matters.

These are illustrative checks, not observed deadline calculations or an executed priority change.

## Why should individual policy results be inspected?

A ticket can have more than one applicable policy. The visible deadline can represent a different target as the ticket progresses or circumstances change.

Comparing only two timestamps can therefore compare unlike obligations. Identify the policy and target behind each value, including any result already recorded.

Do not infer that a green, red or missing display tells the complete historical story without checking the documented meaning and actual record. A simplified interface is useful for action but can be insufficient evidence for a performance review.

## How should a team transfer be evaluated?

Establish why the ticket moved and which team accepts the remaining work. Inspect how the installed implementation handles policy applicability, target stages and calendars after the transfer.

Do not assume that every team uses identical stage meanings or working schedules. A new destination may need different internal targets while the original customer obligation still requires attention.

The handover should state the actual outstanding action and relevant deadline context. Changing the team field is incomplete if nobody accepts the remaining commitment.

## What if the original classification was wrong?

Correct it for an evidenced business reason and preserve the explanation. Accurate classification is necessary even when it reveals a more demanding target or an earlier service problem.

Do not alter priority solely to improve the dashboard or remove an inconvenient policy. The review should distinguish a legitimate correction from a reporting workaround.

Where history is incomplete, state what is known and what cannot be reconstructed. Avoid filling the gap with an assumed calculation that the available records do not support.

## How should customer promises be kept separate?

A customer may have received a specific update time outside the system policy's displayed target. That message remains relevant even if reclassification changes the internal deadline.

If the business needs to revise the promise, use the authorised communication process and explain the actual next step. Do not let a screen change silently communicate a new agreement.

For a disputed outcome, connect the policy evidence with messages and execution records. The system calculation is one part of the account, not a substitute for everything the customer was told.

## What evidence supports accepting the workflow?

Rehearse a priority correction, team transfer and ticket matching several policies in an authorised test context. Keep the before-and-after values, policy identities, observed result and intended customer explanation.

Review unexpected deadline changes as specific diagnostic cases. The objective is an explainable service decision rather than identical deadlines after every legitimate edit.

For the distinct first-response event question, see [which event satisfies first response](/blog/2026/12/26/helpdesk-prove-which-event-satisfies-first-response/).

*Saved official Odoo 20 SLA and intake references re-reviewed on 14 December 2026. All reclassification scenarios are illustrative; no live deadline or policy was changed.*

For help making service targets and evidence understandable, see [Odoo consulting](/services/odoo-consulting/).
