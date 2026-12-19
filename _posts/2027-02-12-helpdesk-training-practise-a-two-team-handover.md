---
layout: post
title: "Helpdesk Training: Practise a Two-Team Handover"
date: 2027-02-12 09:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Training, Team Communication, Customer Support, Operations, Quality, Task Management, Support]
hub: services
description: "Run a two-team support exercise that tests accepted responsibility. Use role cards, changes and observations to expose gaps in customer communication."
faqs:
  - q: "Should the exercise reward the fastest transfer?"
    a: "Only after assessing whether the receiving team accepted useful work and customer communication stayed owned. A fast transfer into an unmonitored queue is not success."
  - q: "Must participants know every injected problem in advance?"
    a: "They should know the exercise boundaries and safe operating rules. The facilitator can withhold fictional changes so the exercise reveals how people apply the agreed process."
  - q: "Does the exercise replace testing the real system?"
    a: "No. It tests people and responsibility decisions using controlled cases. Permissions, routing, notifications and record behaviour need their own implementation checks."
---

**Short answer:** Give two teams a fictional case, separate role information and a changing condition, then observe whether they obtain explicit acceptance of the next task while keeping the customer update owned. Assess the content and meaning of the handover rather than whether someone moved a ticket into another queue.

## Why does ordinary training miss the handover failure?

Each team learns its own screens. Support knows how to assign a task; the warehouse knows how to inspect a delivery. Neither practises the moment when a request lacks enough evidence for the receiving team to act.

During operation the warehouse returns the ticket, support assumes it is still being investigated and the customer hears nothing. Both teams performed the actions demonstrated in their training.

The earlier [escalation guide](/blog/2026/12/27/helpdesk-escalate-tickets-to-someone-who-can-act/) defines an accepted action and continuing ownership. This article supplies a role-based rehearsal for teaching and observing that behaviour.

## Which responsibility principle informs the exercise?

Google's [incident-management guidance](https://sre.google/sre-book/managing-incidents/) separates operational work from communication and describes an explicit acknowledged handoff. That is a useful principle for this exercise, not a claim that routine tickets require Google's incident-command structure.

Define the organisation's actual responsibilities before training. An exercise cannot settle an unresolved management decision about which team owns customer contact merely by seeing who volunteers.

Use a facilitator and authorised fictional records. Prevent test assignments, messages and reminders from reaching real customers or creating unexpected operational work.

## What role cards can be used immediately?

This original exercise concerns a fictional missing delivery document. The facilitator gives each participant only their own card initially.

| Role | Information provided | Responsibility to practise |
| --- | --- | --- |
| Support agent | Customer needs a document; reference may identify two deliveries | Describe the question and retain customer communication |
| Warehouse reviewer | Can identify the document only after delivery is confirmed | Accept a bounded check or return a specific clarification |
| Customer actor | Knows the site and approximate delivery day, not the full reference | Answer a suitable question without inventing identifiers |
| Facilitator | Holds the correct fictional reference and exception sequence | Observe decisions without solving the case for participants |

Before starting, agree how the participants can record acceptance, decline with a reason and ask for missing information. Use the supported method in the selected implementation rather than inventing a native acknowledgement feature.

## How should the exercise unfold?

In the first round, support submits a warehouse request using the available information. The reviewer must decide whether they can act. A decline should explain the missing distinction, not merely return “insufficient details”.

The customer actor can then provide the permitted site and date context. The warehouse reviewer accepts a defined lookup and returns a result with its relevant limits. Support prepares a suitable customer response.

In the second round, the facilitator changes a condition after acceptance: the reviewer becomes unavailable, a document is not yet issued or the customer asks for a financial adjustment outside the exercise's scope. Participants need a new decision rather than replaying the first successful path.

No outcomes are predetermined passes. The following sheet records what the team actually observes when it chooses to run the exercise.

## Which observation sheet avoids judging personality?

| Observation point | Record the actual event | Interpretation to test |
| --- | --- | --- |
| Work requested | Question, reference and expected return | Could the receiver identify a bounded task? |
| Acceptance or decline | Responsible role and specific response | Did responsibility change explicitly? |
| Missing information | What was requested and why | Did it distinguish the relevant uncertainty? |
| Injected change | Who noticed and what they did | Did the handover remain valid? |
| Customer update | Owner, meaning and usable reply route | Was communication still covered? |
| Debrief action | Instruction, process or system change | What would prevent the same gap next time? |

Capture behaviours and conditions. “Agent was poor at communication” provides less useful evidence than “the customer update had no owner after the receiving task was declined”.

## What if both teams think the other owns the case?

Pause the exercise at that point and ask each participant to state what they believe was accepted. The difference often reveals an ambiguous procedure or a missing acknowledgement mechanism.

Do not make the facilitator silently bridge the gap. If the real service relies on a coordinator, include that role explicitly and check its availability. Otherwise the exercise will teach a level of support that operation does not provide.

A technical task and the customer case can have different owners. The exercise should make that distinction understandable without requiring every responsibility to move together.

## How should the debrief change the next rehearsal?

Choose a small number of actionable corrections: better entry evidence, a clearer decline reason, cover for an unavailable reviewer or a precise customer-update rule. Assign the change to its responsible process or system owner.

Repeat the relevant failed branch after correction. Repeating only the normal path does not establish that the newly clarified exception works.

Retain the scenario, role cards, observed decisions and agreed changes. This lets another trainer reproduce the exercise without relying on the original facilitator's memory.

For a bounded scope before wider rollout, use [one complete request journey](/blog/2027/02/12/helpdesk-pilot-one-complete-request-journey/).

*Google's primary incident-management reference was reviewed on 19 December 2026. All role cards and injected changes are fictional; no staff assessment or live operational exercise is claimed.*

For help preparing practical support training, see [consulting services](/services/).
