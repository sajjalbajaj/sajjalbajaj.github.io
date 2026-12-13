---
layout: post
title: "Helpdesk: Confirm the ERP Action Behind a Support Promise"
date: 2027-01-10 09:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, ERP, Integration, After Sales, Customer Support, Accounting, Odoo, Odoo 20]
hub: services
description: "Trace support promises to ERP outcomes for returns, repairs and refunds. Keep requested, approved and completed actions clear when closing customer cases."
faqs:
  - q: "Does creating a credit note mean the customer's money was returned?"
    a: "No. The note's status, allocation and any payment or settlement are separate evidence. Tell the customer which milestone has actually occurred and follow the applicable finance process."
  - q: "Can a ticket close before every operational action is complete?"
    a: "Only under an explicit closure policy that preserves ownership and customer visibility of outstanding work. A closed ticket must not make an unresolved return or payment disappear."
  - q: "Does Odoo connect after-sales work with Helpdesk tickets?"
    a: "The Odoo 20 after-sales documentation describes enabled services linking tickets to refunds, returns, repairs and interventions. Required applications, permissions and the state of each linked operation still need review."
---

**Short answer:** Connect each support promise to the specific ERP operation that fulfils it, then communicate the state actually supported by that operation. Requested, approved, created and completed are different milestones. A linked document or a closed ticket should not be treated as proof that goods moved, a repair finished or money reached the customer.

## Where does the customer promise become ambiguous?

An agent says, “Your refund is complete.” Finance has created a draft credit note, but has not posted it or initiated any payment. The agent meant that the support request had been processed. The customer reasonably understands that the financial outcome has happened.

In this illustrative case, a single word hides several operational states. The problem cannot be solved only by changing the ticket stage. The teams need an agreed meaning for the promise and evidence that supports it.

The same distinction applies to a replacement requested versus dispatched, or a repair order created versus equipment ready for return.

## What do the documented after-sales features establish?

Odoo's [Helpdesk after-sales guide](https://www.odoo.com/documentation/20.0/applications/services/helpdesk/advanced/after_sales.html) describes enabling services for individual teams and creating related refunds, returns, repairs and interventions. Its refund flow distinguishes a draft credit note from an automatically posted reversal option. Its return flow generates a warehouse operation.

Those links help trace the work. They do not prove every resulting operation has finished. Review the installed applications, authorised process and actual status before converting a document reference into a customer statement.

## Which milestones should support be able to distinguish?

Define the minimum useful states for each action rather than building one generic “ERP complete” checkbox.

| Promise | Intermediate evidence | Outcome that still needs confirmation |
| --- | --- | --- |
| Refund requested | Approved request or credit document | Relevant settlement and customer communication |
| Return arranged | Return operation and instructions | Receipt and any agreed inspection |
| Replacement arranged | Approved replacement order | Dispatch or delivery, according to the promise |
| Repair booked | Repair reference and scheduled work | Completed repair and return arrangements |

Choose the customer-facing wording from the supported milestone. “Your return has been authorised; collection is awaiting confirmation” is more precise than “resolved” when the physical work remains open.

## How do you connect one promise to the correct operation?

Preserve the customer, order, product, quantity and relevant operation reference. Where several tickets concern one order, establish which action each ticket requested. A full-order link alone may not distinguish two separate partial returns.

For a refund, check the correct invoice and adjustment amount. For a return, check the intended products, quantities and destination. For a repair, confirm that the record concerns the right item and, where applicable, its serial identity.

Keep later changes visible. If an authorised quantity changes from three items to two, support must not continue communicating the earlier quantity because it was copied into a static note.

## What happens when the operations disagree?

Suppose the ticket records an agreed return of three units, but the warehouse receives two. The next decision is whether the remaining unit is outstanding, the original request was wrong or the customer has changed its intention. Closing both records to make counts match would conceal the question.

Assign the discrepancy to the team able to establish the facts. Record the supported correction and update the customer promise. If a financial adjustment depends on receipt, finance needs the reconciled quantity rather than a generic ticket status.

For interrupted integrations, determine whether the ERP operation exists before replaying the request. Repeated attempts should not create another refund or replacement for the same approved intention.

## Who owns the case while another team is working?

Decide whether support remains the communication owner, whether an operations case takes over and how outstanding work remains visible. An internal handoff should not make the customer discover the next team independently.

Ticket closure can be appropriate after a clearly defined support milestone, but outstanding work needs an accountable record and a reliable review route. Check reports for cases marked complete while the associated operation has failed, been cancelled or remained unassigned.

Customer updates should distinguish current fact from expected timing. If dispatch is planned but unconfirmed, say that. Do not convert an internal target date into a guaranteed delivery promise without the authority and evidence to support it.

## What should acceptance demonstrate?

Use fictional orders to trace a normal action, a partial quantity, a cancelled operation, a failed payment step and an interrupted integration. Check the ticket, ERP record, exception list and message the customer would receive.

The reviewer should be able to answer exactly what was promised, what has happened and who owns the remainder. When those answers are consistent, support can communicate confidently without presenting administrative progress as a finished business outcome.

*Official after-sales documentation reviewed on 13 December 2026. Examples and acceptance cases are illustrative; no stock movement, repair, financial entry or payment was executed.*
