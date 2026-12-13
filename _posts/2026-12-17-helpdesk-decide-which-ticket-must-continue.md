---
layout: post
title: "Helpdesk: Decide Which Ticket Must Continue"
date: 2026-12-17 09:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Odoo, Odoo 20, Customer Support, Support, Data Quality, Customer Management, Best Practices]
hub: services
description: "Review duplicate support cases before a merge. Choose the continuing record, preserve customer promises and verify that history and actions remain usable."
faqs:
  - q: "Should tickets with the same customer and subject be merged?"
    a: "Only after establishing that they represent the same issue and compatible obligations. A common customer or similar wording does not prove that one resolution can satisfy both requests."
  - q: "What is required for the documented Odoo 20 merge feature?"
    a: "The official Helpdesk documentation states that the Data Cleaning application must be installed. Check the actual installation and selected records before relying on the feature."
  - q: "Does merging duplicate tickets repair their intake route?"
    a: "No. A merge consolidates existing records. A separate investigation is needed if forwarding, email routing or another intake process continues creating duplicates."
---

**Short answer:** Before merging support tickets, establish that they represent the same unresolved issue, choose the record that should continue and account for every material promise and action. Verify the resulting history, access and ownership afterwards. A lower ticket count is not evidence that consolidation preserved the customer's position.

## What is the decision behind a merge?

Imagine an illustrative appliance supplier receiving a fault report by email and another through a website form. Two agents begin work before discovering the overlap. One has requested a photograph, while the other has asked a specialist to assess a proposed remedy.

The issue may be the same, but the work is no longer identical. The merge decision must preserve the photograph request, the specialist action and the current customer promise. Selecting the oldest or newest record mechanically can hide whichever obligations belong to the other case.

This guide focuses on consolidation decisions, rather than the cause of duplicate email delivery. The existing [email duplication investigation](/blog/2026/12/13/odoo-helpdesk-duplicate-email-tickets/) addresses that separate fault.

## How should candidates be compared?

Compare the verified requester, affected item or service, relevant operational reference and issue chronology. Ask whether both records would be resolved by the same outcome. If they concern different faults, keeping them separate with a relationship may be more appropriate.

Check whether the audience is compatible. A ticket containing internal employee details should not be merged into a customer-visible record merely because it mentions the same equipment. A technical similarity score cannot decide the permitted audience.

Also inspect outstanding work. A record can look like a duplicate while containing an approval, supplier request or scheduled action that exists nowhere else. Those items need an explicit continuation decision.

## What does the continuing-record decision contain?

| Decision | Evidence to inspect |
| --- | --- |
| Which issue is being consolidated? | Customer need and affected product or service |
| Which reference will the customer use? | Current communications and externally supplied reference |
| What work must continue? | Pending actions, approvals and specialist requests |
| Which documents are authoritative? | Relevant attachment versions and operational references |
| Who communicates next? | Accepted case owner and absence cover |
| What may users see? | Existing visibility and intended audience after consolidation |

Record any uncertainty before proceeding. If an agent cannot establish whether two records concern the same issue, obtaining clarification can be safer than combining them and trying to reconstruct the distinction later.

## What does Odoo document, and what still needs testing?

The [Odoo 20 Helpdesk guide](https://www.odoo.com/documentation/20.0/applications/services/helpdesk.html) describes selecting duplicate tickets and using a merge feature when Data Cleaning is installed. That establishes an available documented path under that prerequisite.

It does not prove that every custom relationship, integration or notification in a particular database behaves as the business requires. Review the installed implementation using representative records before performing a material production merge. Do not promise a simple reversal unless a supported recovery process has been established.

## What happens in the appliance example?

The coordinating agent verifies that both cases concern the same appliance and reported fault. The team selects the reference already used in the latest customer correspondence as the continuing case under its agreed process.

Before consolidation, the agent records the outstanding photograph and specialist assessment. Afterwards, they confirm that the responsible people can find those actions and the relevant evidence. The customer receives one understandable explanation of the reference and next step.

Now change the scenario: the website form concerns a second appliance at another site. The records remain separate. Combining them simply because the buyer's email matches would conceal two customer obligations.

## How should dates and reporting be interpreted?

A merge can change how records appear in queue and productivity reports. Reconcile the record movement separately from customer demand and completed service outcomes. Combining two records into one does not mean an agent resolved an additional issue.

Preserve the relevant original request context for service review. Verify which timestamps and historical fields the application retains or displays after the operation. Do not infer that a new visible date changes a commitment previously made to the requester.

If a report no longer shows a candidate record, confirm whether it was merged, archived or otherwise changed. A disappearance from a filtered queue is not sufficient evidence of correct consolidation.

## Which acceptance cases are important?

Use a rehearsal set with the same issue from two channels, two different issues from one customer, an attachment available only on one record and an action assigned to a different team. Include a restricted note whose visibility must remain appropriate.

After the proposed merge, ask an ordinary cover agent to explain the case and continue the next action. Ask a specialist to retrieve the evidence through their normal permissions. Inspect the customer-facing view separately.

If any action or material context disappears, resolve the design before scaling up. Manually searching old exports is not an adequate routine continuation process for live support.

## What should follow the merge?

Monitor whether the intake path continues generating duplicate cases. If so, fix the cause rather than making merging a permanent substitute for dependable routing. Keep a review of ambiguous candidates and incorrect consolidations so the matching rules can improve.

Use [case boundaries](/blog/2026/12/16/helpdesk-define-what-one-ticket-should-represent/) to decide when requests should remain separate, and [splitting support work](/blog/2026/12/17/helpdesk-split-work-without-losing-customer-context/) when one record contains several independent obligations.

*Official Odoo 20 merge documentation reviewed on 12 December 2026. The appliance example and acceptance cases are illustrative. No production merge, rollback or custom relationship behaviour was tested.*

For help reviewing the consequences of support consolidation, see [Odoo consulting](/services/odoo-consulting/).
