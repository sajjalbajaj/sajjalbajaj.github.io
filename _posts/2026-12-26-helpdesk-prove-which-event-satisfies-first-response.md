---
layout: post
title: "Helpdesk: Prove Which Event Satisfies First Response"
date: 2026-12-26 09:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Odoo, Odoo 20, Support, Customer Support, Reporting, Data Quality, Best Practices]
hub: services
description: "Compare events behind first-response targets and reports. Test public replies, internal notes and acknowledgements before trusting a green service timer."
faqs:
  - q: "Does an automatic acknowledgement always satisfy a first-response promise?"
    a: "No. It depends on the agreed promise. Receipt acknowledgement and a meaningful service response are different events and should be labelled accordingly."
  - q: "Is Odoo's first-response report identical to a configured SLA stage target?"
    a: "Do not assume so. The report has a documented message-based measure, while SLA policies use configured stage targets. Compare the evidence and definitions separately."
  - q: "Does an internal note prove that the customer received a response?"
    a: "No. It can show internal work without any customer communication. Verify the actual audience and delivery evidence required by the service definition."
---

**Short answer:** Define the actual event that satisfies a first-response promise, then compare that definition with the application's report and SLA configuration. An acknowledgement, an internal note, a public reply and a stage change are different pieces of evidence. A green timer is useful only when the event behind it matches the promise being evaluated.

## What exactly was promised?

Consider an illustrative support contract stating that the team will acknowledge receipt promptly and provide an initial service response within a separate working-time target. An automatic email confirms receipt immediately, but no agent examines the issue until later.

Those facts can satisfy the acknowledgement promise while leaving the service-response question open. The team should not report the first event as evidence of the second merely because both are called a response somewhere in the system.

This article examines event evidence, not how to negotiate every service target. Use the existing [support contract and responsibility guide](/blog/2026/10/29/odoo-support-contract-sla/) for the broader agreement.

## What does the documented reporting measure say?

Odoo 20's [Helpdesk reporting documentation](https://www.odoo.com/documentation/20.0/applications/services/helpdesk/overview/reports.html) defines Hours to First Response using working hours between ticket receipt and the first message sent. It states that automatically sent stage emails are not included.

Use that definition precisely. It does not automatically establish every detail of your communication policy, delivery interpretation or custom implementation. Test relevant message types and inspect the resulting measure rather than extending the documented statement by assumption.

Also distinguish report data from the customer's experience. A sent message is evidence of an application action; it may not prove successful delivery or that the content addressed the issue meaningfully.

## How is a stage-based SLA different?

Odoo's [SLA policy documentation](https://www.odoo.com/documentation/20.0/applications/services/helpdesk/overview/sla.html) describes a target stage and time allowance. A configured stage called Responded can be part of a workflow, but its name does not prove a suitable customer message was actually sent.

If agents can move a card to that stage without the required communication, the stage achievement and service promise can diverge. Conversely, a customer reply could exist while the stage remains unchanged, depending on the configuration.

Establish how the business intends those events to relate and what the application actually enforces. Treat a custom automation connecting them as a separate implementation requiring acceptance evidence.

## Which events should the test distinguish?

| Event | Business meaning to examine | Evidence to inspect |
| --- | --- | --- |
| Automatic receipt acknowledgement | Confirms intake if that is what it says | Actual external message and its timing |
| Internal note | Supports investigation or coordination | Audience and content, without assuming customer receipt |
| Human public reply | May provide the initial service response | Approved communication, relevance and actual send evidence |
| Stage transition | Changes operational state | Who changed it and whether the required action occurred |
| Delivery failure | Shows communication did not follow the intended path | Provider or application failure evidence and next owner |

The table defines questions for validation. It is not a claim that every product counts these events in the same way.

## What happens in the illustrative contract case?

The automatic acknowledgement confirms receipt without pretending that an agent has assessed the problem. The team later sends an initial response identifying the issue and the next diagnostic step under its agreed service definition.

The reviewer records the two events separately and compares them with the corresponding report and stage evidence. If the SLA stage was reached before the public response, the discrepancy is investigated rather than ignored because the dashboard looks successful.

In a contrasting case, an agent writes a useful internal analysis but sends nothing to the customer. That can be progress on the issue without satisfying an external communication promise. The case needs a customer update, not a relabelled note.

## How should clocks and calendars be held consistent?

Keep the service window and clock basis explicit in the test. A comparison of working hours with elapsed hours can suggest a failure or success that is only a measurement mismatch.

Use a case received during staffed hours and another near a nonworking boundary according to the approved calendar. Record the expected interpretation before observing the application result. The existing [waiting-time and calendar guide](/blog/2026/11/18/odoo-helpdesk-sla-waiting-time/) covers the broader clock configuration.

Do not change a calendar merely to make a report agree with an assumed result. Resolve which definition is authoritative and which configuration implements it.

## What should acceptance evidence contain?

Preserve the original receipt, selected message event, actual audience, relevant stage history and reported value. Include the configured service definition and the environment reviewed.

Use ordinary agent permissions for the workflow and an authorised reviewer for the evidence. Repeat the case with an internal note, an automatic stage message and a failed outgoing communication where these are in scope. Check the resulting records rather than relying only on a screenshot of a timer.

If the observed product behaviour differs from the requirement, document that gap. It may call for a changed service statement, a different measure or a verified custom control.

## How should the result be reported?

Name the measured event. Report receipt acknowledgement, first message sent, initial service response or stage achievement according to what the evidence actually supports. Avoid combining them under one headline unless the definitions genuinely align.

For broader service outcomes, see [Helpdesk benefits beyond closed tickets](/blog/2026/12/12/helpdesk-benefits-measure-support-results/). For repeated notification risks, use [trigger side-effect testing](/blog/2026/12/26/helpdesk-keep-ticket-triggers-from-repeating-side-effects/).

*Official Odoo 20 reporting and SLA references checked on 13 December 2026. The contract and event matrix are illustrative. No live report, message counter or custom stage control was tested.*

For help connecting a service promise to demonstrable events, see [Odoo consulting](/services/odoo-consulting/).
