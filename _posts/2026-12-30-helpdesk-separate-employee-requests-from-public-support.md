---
layout: post
title: "Helpdesk: Separate Employee and Public Support Requests"
date: 2026-12-30 09:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Employee Experience, Customer Support, Privacy, Operations, Security, Team Communication, Best Practices]
hub: services
description: "Separate employee requests from public support by audience and owner. Check wrong-queue cases, notifications and handovers before opening a portal."
faqs:
  - q: "Does an employee portal make every request confidential automatically?"
    a: "No. The portal entry point, record permissions, followers, notifications and connected channels all need review against the intended audience."
  - q: "Should every employee issue go to the same internal team?"
    a: "No. General service questions and restricted personal concerns may require different owners and visibility. Give employees a usable route without asking them to expose unnecessary details."
  - q: "Can an employee request be transferred by forwarding the full thread?"
    a: "Only where that sharing is appropriate and authorised. A handover may need a limited operational summary while restricted material remains with the responsible team."
---

**Short answer:** Design an employee support entry point around the audience and owner of each request. Keep public customer support separate from internal service work, and give restricted concerns a narrower route than a general employee queue. Test misrouted submissions and notifications as carefully as the correct path. A portal label does not establish confidentiality or assign the work to the right person.

## Why is one convenient support form sometimes the wrong entry point?

A company adds an “employee request” option to its existing customer form. Staff begin using it for access problems, workplace questions and personal concerns. The requests reach a customer-service team whose members follow every new ticket.

The form is convenient, but the audience was inherited from a different process. A category label cannot undo an unsuitable record or notification boundary.

This article covers intake separation and cross-team handover. It does not define grievance handling, employment policy, legal reporting obligations or the HR decision process itself. Those require the organisation's responsible specialists.

## Which boundaries should be defined before opening the portal?

Separate three questions: who can submit, who can work on the request and who receives updates. Their answers may differ.

An employee may be allowed to request an equipment repair, while only the facilities team should inspect its operational details. A personal workplace concern may require a different restricted team altogether. General managers should not acquire access merely because they can see routine service requests.

Identify the ordinary entry route and a fallback for someone unable to use it. The fallback needs its own handling instructions; otherwise a locked-out employee may be told to sign in to report the sign-in failure.

## What does a documented Helpdesk configuration establish?

Odoo's [Helpdesk visibility reference](https://www.odoo.com/documentation/20.0/applications/services/helpdesk.html) describes different team audiences, including invited internal users and all internal users. It also warns that some external followers can receive notifications without being able to view a private team's tickets in the portal.

That is a reason to review followers and communication separately from page visibility. It is not a claim that a private setting automatically supplies a complete employee case-management system.

Verify the actual roles, installed applications and intake channels. Do not widen access to sensitive records just to make a general search or dashboard more convenient.

## How can request choices avoid collecting the wrong details?

Use employee language for the requested outcome, such as “report broken equipment” or “ask about an access request”. Keep descriptions clear about which team receives the submission.

For a restricted route, explain where to submit without placing sensitive examples into a broadly visible form. Ask only for information needed to identify and route the request at that stage.

| Intake situation | Boundary to decide |
| --- | --- |
| Routine internal service | Employee identity and operational owner |
| Personal or restricted matter | Approved narrower audience and escalation route |
| Public customer issue sent internally | Customer-case owner and appropriate transfer summary |
| Employee issue sent publicly | Restricted recovery process and communication review |

Do not promise anonymity or confidentiality beyond what the actual process supports. Those terms have consequences that a generic portal configuration cannot establish on its own.

## What happens in an illustrative wrong-queue submission?

Consider a fictional professional-services company using one support address for customers. An employee sends a message about a personal access concern to that address because the internal portal is unavailable.

The recovery process should minimise further distribution, identify the authorised receiving team and keep a record of the transfer. The customer-service agent should not copy the whole thread into a public collaboration channel to ask who owns it.

A proposed handover includes the request reference and a limited explanation of the access issue. Restricted details remain in the approved location. The employee receives an accurate acknowledgement identifying the next route, without a promise that the underlying concern has already been resolved.

This example illustrates an intake boundary; it is not a reported incident or a legal procedure. Any inappropriate disclosure should follow the organisation's actual incident response requirements.

## Which connected channels can defeat the separation?

Review email aliases, automatic acknowledgements, team followers, chat intake and integrations that copy ticket updates elsewhere. A restricted portal page does not prevent a broad notification rule from distributing its content.

Check attachments, previews and subject lines too. A message can reveal sensitive context even if its detailed body remains behind a sign-in screen.

Include the notification recipients in the acceptance walkthrough. Use harmless representative data and the intended roles rather than sending real employee information through a test.

## How should work move between internal teams?

A request for workplace equipment can involve facilities and IT without requiring both teams to see all employee correspondence. Define which task each team receives and what constitutes an accepted handover.

Keep the employee-facing request owned while related work continues. The requester should not need to reconstruct the service chain by contacting several departments separately.

Where a request changes category, re-evaluate its audience before transferring it. A routine request can acquire restricted information later, so the original route is not a permanent justification for every participant's access.

## What should be measured after launch?

Review misrouted requests, unnecessary transfers and employees who cannot find a suitable route. Separate a confusing request choice from a staffing or policy problem; changing the form cannot solve every delay.

Inspect whether ownership is clear after transfer and whether employees receive a useful next action. Avoid circulating sensitive case-level details in general performance dashboards when aggregated operational measures are sufficient.

For cross-channel ownership, see [accepting chat requests without losing the work](/blog/2026/12/24/helpdesk-accept-chat-requests-without-losing-the-work/).

*Odoo 20 Helpdesk visibility guidance reviewed on 13 December 2026. The company example is illustrative; no employee record, message or portal setting was changed.*

For help defining practical support intake boundaries, see [consulting services](/services/).
