---
layout: post
title: "Helpdesk Migration: Preserve Open Tickets and Context"
date: 2026-12-12 10:00:00 +0530
tags: [Helpdesk, Odoo, Odoo 20, Migration, Customer Support, Data Quality, Support, ERP Implementation]
hub: integrations
description: "Migrate open Helpdesk tickets with context, ownership and agreed deadline treatment. Reconcile the queue and keep replies flowing during the system switch."
faqs:
  - q: "What should be migrated with an open support ticket?"
    a: "Include the customer issue, source reference, responsible team, current state, next action and relevant history. Prove the treatment of attachments, deadlines and ongoing email replies separately."
  - q: "Will importing a ticket preserve its old SLA clock?"
    a: "Do not assume that it will. Odoo calculates SLA deadlines from its ticket and policy data. Agree how legacy elapsed time and commitments are represented and verify representative cases."
  - q: "Should closed tickets and open tickets use the same migration strategy?"
    a: "Not always. Open work needs operational continuity immediately. Historical cases may be migrated, summarised or retained in an approved archive according to retrieval and retention requirements."
---

**Short answer:** Migrate the work behind each open ticket, including the unresolved issue, customer promise and next responsible person. Verify how the new system handles dates, SLA calculations and replies to existing conversations. Matching the old ticket count is insufficient when migrated cases lose their deadlines or their customer responses go elsewhere.

## What should the destination queue represent?

The new queue should show the work the service team must continue after the switch. A ticket called “printer issue” may be technically importable, but the agent also needs to know which printer, what the customer tried, what the previous agent promised and whether a supplier is already involved.

This guide concerns a cross-system Helpdesk migration, using Odoo 20 as the receiving application. It does not establish a standard connector from every source Helpdesk, or promise that a spreadsheet import preserves message threading and audit history.

## Which tickets require individual attention?

Start with open tickets, then identify urgent cases, disputed outcomes, cases waiting on an external party and tickets with contractual deadlines. These groups carry different transition risks. A bulk status translation from “Pending” to “Open” may conceal whether the team is waiting for a customer, a supplier or its own engineer.

Retain a source ticket reference and a source-to-destination register. Odoo's [import documentation](https://www.odoo.com/documentation/20.0/applications/essentials/export_import_data.html) provides facilities for loading data, but the migration team must validate the destination fields and relationships required by the service workflow.

Use a scope decision for historical cases. An approved searchable archive can be appropriate for closed work, provided the required people can retrieve it and its limitations are clear. Do not let that decision obscure unresolved tickets labelled closed by an old housekeeping process.

## How do you preserve customer deadlines?

Document the customer's existing commitment before interpreting the new application's clock. Separate the original request time, any elapsed working time, the next promised update and the formal SLA deadline where one applies.

Odoo's [SLA documentation](https://www.odoo.com/documentation/20.0/applications/services/helpdesk/overview/sla.html) describes deadline calculations based on ticket creation and working hours, with exclusions for selected stages. A new import date or different stage mapping can therefore change what the destination calculates. Do not imply that importing a legacy reference automatically reconstructs the old clock.

Agree the treatment with the service owner. It may require validated historical data loading, an explicit legacy commitment field, a temporary review list or another approved design. Show the agent which deadline governs the customer response during the transition.

## What does a queue reconciliation look like?

Consider an illustrative source queue of 80 open cases. Seventy-two are mapped successfully. Five lack a confirmed customer relationship and three require a decision about their waiting status.

The handover accounts for 80 cases as 72 accepted plus eight explicitly owned exceptions. It does not describe the migration as complete because only 72 tickets appeared without import errors. If the business releases the new queue, those eight cases still need a working route for customer contact and action.

Sample beyond the totals. Open a case with an attachment, a late reply, an inactive former agent and a pending supplier answer. Ask the receiving agent to identify the next action. A case with the right title but the wrong waiting party has not met the same acceptance standard.

## How do you keep replies from disappearing?

Review the old reply addresses and conversation identifiers before disabling legacy access. A reply to an old message may follow its original route even after new enquiries have been switched successfully.

Odoo's [ticket receiving guide](https://www.odoo.com/documentation/20.0/applications/services/helpdesk/overview/receiving_tickets.html) describes the supported entry channels. Design and test the legacy reply path separately. Assign someone to monitor any temporary inbox or exception queue so a failed thread match becomes visible work rather than a silent loss.

## What must be checked after the first service shift?

Reconcile newly arrived tickets, agent assignments, overdue promises and replies landing in the legacy system. Keep customer communication consistent about the reference to use. Avoid having two agents respond from different systems because each sees only part of the conversation.

Report migrated tickets separately where necessary in historical service analysis. If old elapsed time cannot be reproduced faithfully, explain the limitation instead of claiming an improvement caused by resetting the clock.

For the receiving configuration, use [Helpdesk setup](/blog/2026/09/28/how-to-set-up-helpdesk-odoo/). For clock interpretation, read [waiting time and calendars](/blog/2026/11/18/odoo-helpdesk-sla-waiting-time/). The [acceptance evidence worksheet](/resources/erp-acceptance-evidence/) can record the agreed release decision.

*Import, ticket receiving and SLA references checked against Odoo 20 documentation on 10 December 2026. The 80-case queue is illustrative; deadline preservation must be demonstrated in the actual migration environment.*

For a service migration scope and cutover review, see [Odoo implementation support](/services/odoo-implementation/).
