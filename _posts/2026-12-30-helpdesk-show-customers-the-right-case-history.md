---
layout: post
title: "Helpdesk: Show Customers the Right Case History"
date: 2026-12-30 08:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Customer Support, Customer Management, Odoo 20, Website, Privacy, Quality, Best Practices]
hub: services
description: "Help customers follow a case from first contact to its outcome. Review portal history, linked tickets and reply visibility without exposing internal notes."
faqs:
  - q: "Should a customer see every internal event on their ticket?"
    a: "No. The customer needs an accurate service history and next action, while internal investigation notes and restricted records require their own audience controls."
  - q: "Does being part of the same customer company guarantee identical ticket access?"
    a: "Do not assume that it does. Verify the application's ticket sharing rules and intended participants. Company membership alone does not establish the right audience for every case."
  - q: "Does removing portal access also prove that notifications have stopped?"
    a: "No. Portal visibility and communication audiences need separate checks. The Odoo Helpdesk reference specifically distinguishes notification behaviour from portal viewing in some visibility settings."
---

**Short answer:** A customer-facing case history should explain the reported issue, meaningful updates, current outcome and next action without exposing internal investigation material. Test the journey from an earlier message into the current portal record, including reopened and related tickets. Decide what the customer should understand before deciding which internal fields or events to display.

## Why does a customer ask again when the portal contains the ticket?

The ticket exists, but its latest visible entry says “awaiting action” without identifying whose action. A customer cannot tell whether the team needs more information or whether a specialist is still investigating.

Another case was closed and then reopened after the customer replied. A filtered list hides the original case, and a second contact creates a new request. Support now sees two records while the customer experiences one unresolved issue.

These are history and continuity problems. The earlier [portal access review](/blog/2026/11/15/odoo-customer-portal-access-review/) covers invitations and general account boundaries. This article focuses on whether the permitted history explains the ongoing service case.

## What should the customer be able to reconstruct?

Identify the minimum narrative the service promises to provide: what was reported, what information was requested, what was done, which outcome remains outstanding and who needs to act next.

Do not equate transparency with exposing the entire internal activity stream. A staffing discussion, unconfirmed hypothesis or restricted supplier reference may be relevant to the investigation without belonging in a public update.

Translate operational status into a truthful customer meaning. If “pending” can mean waiting for either the customer or an external repairer, the customer-facing explanation needs enough context to distinguish those situations.

## How does the Odoo example constrain the design?

Odoo's [Helpdesk visibility guidance](https://www.odoo.com/documentation/20.0/applications/services/helpdesk.html) describes team settings and ticket followers. For the documented portal-visible setting, portal users can access tickets they follow. The reference also distinguishes notifications from portal viewing in private-team configurations.

That means the portal list, an individual ticket and outbound notifications need their own review. Do not infer one audience simply because another path worked.

The documentation establishes visibility mechanisms, not a custom case-history design for every customer organisation. Confirm the installed implementation and any sharing extensions. A desired consolidated history across branches or related tickets may require additional design rather than a different filter alone.

## Which history scenarios should be tested?

| Scenario | Question for the customer journey |
| --- | --- |
| New request awaiting evidence | Is the required information and reply route clear? |
| Work transferred internally | Does the visible update still identify the next action? |
| Closed case reopened | Can the customer find the continuing case? |
| Two related issues | Is each outcome understandable without exposing another audience? |
| Incorrect public statement corrected | Can the reader identify the current accurate position? |

Include attachments and notification links in the walkthrough. An appropriate message with an inappropriate attachment remains an audience failure.

Use realistic role differences rather than a single administrator account. The person who raised the issue, another authorised participant and an unrelated contact should not automatically produce the same result.

## What does an illustrative multi-contact case reveal?

Consider a fictional distributor supporting a customer with separate receiving and purchasing contacts. Receiving reports damaged cartons, while purchasing asks about the invoice adjustment. Support links the work internally because both concern one delivery.

The operational connection does not mean both contacts should see all correspondence. Receiving needs collection instructions and the damage investigation outcome. Purchasing needs the authorised financial update. The business must confirm the permitted audience for each message and attachment.

A proposed portal walkthrough starts with each contact's previous notification, follows it to the appropriate case and checks whether the current status explains the outstanding action. It also confirms that an internal link between cases does not accidentally present restricted financial discussion to the other participant.

No portal or permission change has been performed for this example. It illustrates the distinction between connected operational work and identical customer visibility.

## How should related tickets be explained?

Where one request becomes several pieces of work, give the customer a clear reference for the issue they still need to follow. Avoid a public message that merely says “see related ticket” when the recipient cannot access it.

If the related record has a different audience, provide an appropriate summary in the customer's own case. The summary should state what affects their outcome without copying restricted material.

For the internal relationship decision, see [linking related tickets without closing them together](/blog/2026/12/18/helpdesk-link-related-tickets-without-closing-them-together/). Related work can be complete at different times, so one solved record should not imply every customer concern is settled.

## How can misleading history be corrected?

Correct the current position through an appropriate visible update and preserve the operational explanation for the change. Editing an internal field alone may leave an earlier customer message as the apparent final answer.

If the wrong audience received information, use the organisation's incident process. Do not treat hiding the portal record as proof that an already delivered message was recalled.

Keep a named owner for unclear public statuses and recurring retrieval problems. Review repeat contacts that ask only for progress or a case reference: some indicate that the portal history is technically available but practically unhelpful.

## What evidence supports accepting the history design?

Keep the intended audience, representative journeys and observed results for the selected roles. Verify that each customer can understand the next action and that restricted internal information remains outside that journey.

Success is an accurate and usable account of the case. A larger activity log is not automatically a better customer experience.

*Odoo 20 Helpdesk guidance reviewed on 13 December 2026 using the saved official reference. Examples are illustrative; no live portal access was changed.*

For help reviewing support visibility and communication, see [Odoo consulting](/services/odoo-consulting/).
