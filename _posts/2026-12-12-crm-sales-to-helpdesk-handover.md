---
layout: post
title: "CRM to Helpdesk: Hand Over the Customer Promise"
date: 2026-12-12 09:00:00 +0530
tags: [CRM, Helpdesk, Odoo, Odoo 20, Customer Support, Sales, ERP Implementation, Customer Management]
hub: services
description: "Build a CRM to Helpdesk handover preserving scope, contacts and service promises. Give support the evidence needed to accept responsibility after a sale."
faqs:
  - q: "Should every won opportunity create a Helpdesk ticket?"
    a: "Not necessarily. Distinguish onboarding work, support entitlement and an actual service issue. Define the intended workflow before adding automation that generates unnecessary tickets."
  - q: "Does marking an opportunity won define the customer's support SLA?"
    a: "No. Agree the applicable service terms and configure the support workflow separately. A commercial outcome does not establish response or resolution obligations by itself."
  - q: "Can an Odoo Helpdesk ticket become a sales opportunity?"
    a: "Odoo 20 documents ticket conversion to an opportunity and archives the converted ticket. Review that consequence before using conversion where unresolved support work must remain active."
---

**Short answer:** A CRM to Helpdesk handover should transfer the customer's actual promise, not just their contact details. Support needs the agreed scope, relevant terms, authorised contacts, outstanding commitments and an owner for anything still unresolved. Decide which work is onboarding and which is a genuine support request before automatically creating tickets.

## What must survive the sales handover?

Customers experience one business even when sales and support use different queues. They should not have to explain an agreed requirement again because a deal card was marked won without transferring the context.

Build a small handover pack that answers what was sold, what was excluded, when responsibility starts and which communication remains outstanding. Link to the approved document version rather than copying a sales conversation into an unstructured note and expecting support to identify the latest promise.

The process applies to CRM and service platforms generally. The product references here are for Odoo 20 CRM and Helpdesk. A shared customer record helps with continuity, but it does not establish contractual entitlement or make every commercial note appropriate for every support user.

## Which work belongs in which queue?

Separate four situations:

| Customer need | Likely work owner | Handover question |
| --- | --- | --- |
| Deliver an implementation or onboarding task | Delivery or onboarding team | What deliverable and acceptance condition were agreed? |
| Resolve a problem after service begins | Support team | What happened, and which service arrangement applies? |
| Change the purchased scope | Commercial owner with delivery input | Who can approve the change and explain its impact? |
| Answer a new purchase enquiry | Sales team | Can this be handled without abandoning an open support issue? |

These are recommended routing decisions. A specific business may combine roles, but somebody still needs to own each decision.

## How should support accept the handover?

Ask the receiving person to confirm that they can open the customer, agreement and relevant delivery record through their normal account. Then ask them to identify the first service action and its date.

If the information is incomplete, return a specific question to the commercial owner while keeping the customer covered. “Support rejected the handover” is not a useful customer outcome. Record the temporary owner and the commitment made while the scope issue is resolved.

Odoo's [SLA policy documentation](https://www.odoo.com/documentation/20.0/applications/services/helpdesk/overview/sla.html) describes conditions and stage targets for tickets. Translate the actual agreed service arrangement into a verified configuration; do not assume a sales value or opportunity status defines it automatically.

## What does an illustrative customer example show?

A distributor buys a software implementation with a separate support package beginning after acceptance. Sales has also agreed to answer one integration question during onboarding. The opportunity is won, but the implementation has not yet been accepted.

Creating a support ticket for every onboarding task would blur the boundaries. Instead, delivery owns the implementation work, the named specialist owns the integration answer, and support receives the contract start condition and customer contacts in advance.

If the customer reports an urgent operational issue before acceptance, the team uses the agreed interim responsibility rather than arguing about which application's record should exist. The system records the action and the decision needed; it does not invent an entitlement policy.

## What happens when support identifies a sales opportunity?

A customer may request additional users, another location or a paid extension during a support conversation. Preserve the original problem and identify the new commercial request separately.

Odoo's [Helpdesk documentation](https://www.odoo.com/documentation/20.0/applications/services/helpdesk.html) describes converting a ticket into an opportunity, including archiving the ticket. That may suit a misrouted purchase enquiry. It needs careful review if the customer still has an unresolved service problem that should remain in the active support queue.

Do not claim that conversion in the opposite direction, from any won deal to a fully configured service case, is the same feature. Any required automation needs its own design and test.

## How do you know the process works?

Review the first few handovers from the receiving team's perspective. Can they state what the customer expects, identify the current agreement and continue the next communication without asking sales to reconstruct everything?

Track handovers returned for missing scope, unclear start conditions or inaccessible records. Those patterns reveal process gaps more usefully than counting how many tickets an integration created.

For support responsibilities, read [support contracts and ownership](/blog/2026/10/29/odoo-support-contract-sla/). For specialised product claims, see [Helpdesk warranty and repair workflows](/blog/2026/11/02/odoo-helpdesk-warranty-return-repair/).

*Odoo 20 Helpdesk and SLA sources checked on 10 December 2026. The handover design and distributor scenario are illustrative; no automatic sales-to-ticket integration is claimed.*

For help defining the handover before implementing automation, see [Odoo consulting services](/services/odoo-consulting/).
