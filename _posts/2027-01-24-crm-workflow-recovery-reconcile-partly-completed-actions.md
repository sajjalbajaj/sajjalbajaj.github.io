---
layout: post
title: "CRM Workflow Recovery: Reconcile Partly Completed Actions"
date: 2027-01-24 11:00:00 +0530
editorial_track: crm
tags: ["CRM", "API", "Integration", "Automation", "Data Quality", "Customer Management", "ERP Implementation", "Best Practices"]
hub: sales
description: "Recover partly completed CRM workflows by reconciling each outcome. Identify successful actions and unresolved steps before replaying the sequence."
faqs:
  - q: "Can a workflow spanning several systems be treated as one transaction?"
    a: "Not automatically. Identify the actual transaction boundaries and external side effects. A successful action in one system may remain even when a later step fails."
  - q: "Does Odoo JSON-2 combine several calls into one transaction?"
    a: "Its documentation states that each call runs in its own transaction and that separate calls cannot be chained into one transaction. Review the actual method and integration design."
  - q: "Should recovery rerun the whole workflow?"
    a: "Only where the reviewed design makes that appropriate. First establish which actions completed and how repeats are handled, especially messages or tasks that could affect customers twice."
---

**Short answer:** Recover a partly completed CRM workflow by checking the actual result of each required action before replaying it. Separate committed changes, external effects and unresolved steps. Restarting the whole sequence can duplicate work or messages even when the only failed step was a later acknowledgement or update.

## Where does the workflow cross a boundary?

A sale handover might update CRM, create work in a delivery system and send a customer message. It may look like one button to the user while involving several technical operations.

Map the actual transaction boundaries. Some operations can roll back together; others cannot. Do not assume standard Odoo automation always commits each action separately, or that a multi-system workflow is atomic merely because the user started it once.

The recovery design needs to match the deployed implementation rather than a generic diagram.

## What does the API documentation establish?

Odoo's [JSON-2 API documentation](https://www.odoo.com/documentation/20.0/developer/reference/external_api.html) states that each call runs in its own transaction and that multiple calls cannot be chained into one transaction. It discusses using one appropriate method for related operations requiring a shared transaction.

That is a specific boundary to review when an integration makes several calls. It does not establish that every external message, third-party operation or custom side effect will be undone if a later step fails.

The earlier [webhook processing guide](/blog/2027/01/08/crm-webhooks-separate-receipt-from-completed-processing/) concerns receipt and processing evidence. Here the focus is recovery across several distinct business actions.

## How does a partial result affect the customer?

In an illustrative multi-system workflow, an accepted order creates a delivery task, sends a welcome message and then updates a CRM handover marker. The first two operations complete, but the last update fails. A user sees an incomplete marker and starts the entire workflow again.

A second delivery task and welcome message can result if the implementation does not recognise the existing outcomes. The customer-facing duplication is a recovery failure, not another sale.

First reconcile the original event with the actual task and message results. Then decide whether to complete the missing marker, repair a failed step or escalate an inconsistency.

## What should the recovery record show?

Use an action ledger appropriate to the workflow:

| Item | Evidence to establish |
| --- | --- |
| Business event | Which accepted decision started the work? |
| Required action | What result must each step produce? |
| Target reference | Which record or recipient was affected? |
| Observed outcome | Completed, rejected, pending or uncertain |
| Repeat behaviour | How is an existing result recognised? |
| Recovery owner | Who can authorise and verify the next operation? |

These are proposed requirements, not a claim that every CRM supplies a native action ledger. Avoid storing secrets or unnecessary customer content in recovery diagnostics.

## What if a successful step was wrong?

Completion and correctness are separate questions. A task may exist for the wrong site, or a message may reference an outdated scope. Recovery then needs an authorised correction, not merely a missing-step replay.

Assess whether an operation can be reversed and what communication is required. Do not assume deleting a task undoes a message already delivered or a downstream action already started.

Keep the original and correction references linked so the result remains explainable. A green final marker should not conceal a material exception that still needs a business decision.

## How should replay be controlled?

Specify the scope: one failed action, a defined event or the whole workflow only when safe under the actual design. Use stable references and reviewed repeat handling rather than relying on staff to remember what ran.

A recovered step should not accidentally become a new triggering event for the same workflow. Check relevant automation and downstream behaviour in a controlled environment before a bulk repair.

Where the outcome is uncertain, resolve the evidence gap or use the approved exception process. Repeatedly clicking the button is not a reliable diagnostic method.

## What acceptance cases are necessary?

Test failure before any effect, after one committed action, after a customer message and during the final status update. Verify the business result after recovery, including duplicates and unresolved exceptions.

The result should support a precise statement of what completed and how the remainder was repaired. It does not guarantee universal rollback, native exactly-once execution or automatic reconciliation. It gives staff a controlled way to finish the work without repeating everything that already succeeded.

*Source review: 13 December 2026. Product references identify the documented building blocks; the scenarios and acceptance methods are illustrative recommendations, not client results or live tests.*

For help turning these decisions into a workable process, see [Odoo consulting](/services/odoo-consulting/).
