---
layout: post
title: "CRM Webhooks: Separate Receipt from Completed Processing"
date: 2027-01-08 10:00:00 +0530
editorial_track: crm
tags: ["CRM", "Odoo", "Odoo 20", "API", "Integration", "Automation", "Data Quality", "Best Practices"]
hub: sales
description: "Separate webhook receipt from completed CRM processing. Trace event status, target records and downstream outcomes before retrying or closing an issue."
faqs:
  - q: "Does a successful webhook response prove the business workflow finished?"
    a: "Only to the extent documented by that endpoint. Distinguish receipt, validation, record processing and any later downstream steps; inspect the corresponding business result."
  - q: "Should a timed out CRM update always be resent?"
    a: "First establish whether the original event was processed. A timeout can leave the sender uncertain even when the receiving record changed. Use a stable event reference and a reviewed retry design."
  - q: "Does Odoo Studio provide webhook building blocks?"
    a: "Its documentation describes receiving external POST payloads and executing configured actions, with optional call logging. The business completion model, reconciliation and retry behaviour still require design and verification."
---

**Short answer:** Track a CRM webhook through the business result it is meant to produce, not only the sender's delivery status. Distinguish received, rejected, processed and unresolved outcomes using a stable event reference. Before retrying an uncertain event, inspect the target record so a missing acknowledgement does not become duplicate commercial work.

## What does the response actually acknowledge?

An external booking service sends a request to update a CRM opportunity. The sending dashboard says delivered, but the opportunity still lacks a required follow-up. Several different explanations are possible: the wrong target was selected, validation failed, an update completed without the later action, or the sender's delivery state describes only transport.

Read the endpoint's documented behaviour. Do not assume all webhook implementations acknowledge at the same point or process work asynchronously. Establish what success means for this particular receiver and which business result must be checked separately.

Odoo's [Studio webhook documentation](https://www.odoo.com/documentation/20.0/applications/studio/automated_actions/webhooks.html) describes external POST payloads, configured target records and actions, and optional call logging. These are implementation building blocks; they do not define the organisation's complete integration status model or guarantee duplicate prevention.

## Which states need to be distinguishable?

Use a reconciliation view appropriate to the integration:

| State | Meaning to establish |
| --- | --- |
| Submitted | The sender attempted a particular event |
| Received | The receiver has evidence of that event |
| Rejected | Processing cannot proceed, with a usable reason |
| Processed | The defined CRM change is confirmed |
| Downstream pending | A separate required step remains incomplete |
| Outcome uncertain | Evidence is insufficient to decide whether to retry |

These are proposed business states, not promised native Odoo labels. A simple integration may combine some of them, provided the result remains clear and recoverable.

Retain the event identifier, source record, intended target and relevant timestamps. Avoid storing secrets or unnecessary personal data in diagnostic payload logs. Call logging can help investigation while also creating another information store to manage.

## How can a retry create the wrong result?

In an illustrative case, a quotation acceptance event creates an onboarding task. The operation completes, but the sender loses the connection before receiving the acknowledgement. A user sees a timeout and manually resends the event. A second task appears, and two teams contact the customer.

The original uncertainty concerned the response, not necessarily the update. First reconcile the event reference with the target operation. A reviewed design can recognise the already processed event and return or record the existing outcome rather than creating another task.

This is a design requirement, not a claim that the default webhook automatically supplies exactly-once processing. Confirm what the chosen receiver and action actually implement, including concurrent repeats.

## What if the wrong record is updated?

A technically successful request can select an unintended opportunity if the target lookup is ambiguous. A customer email or display name alone may match several records. Prefer an agreed identity mapping appropriate to the source and target systems.

Log enough reference information to identify which record was changed without broadly exposing its content. The repair may require correcting the mapping and reviewing the affected event set, rather than simply re-running all failed-looking deliveries.

Separate validation errors from temporary failures. Retrying an unsupported field value without correction will not create a valid business result. Conversely, discarding an uncertain event can leave the customer action unprocessed.

## Who resolves the uncertain queue?

Assign technical and business responsibility. The integration owner can inspect execution evidence, while the CRM owner confirms whether the resulting commercial state is correct. A transport log cannot decide whether the customer accepted the right quotation revision.

Give unresolved events a next action and review point. An event should not remain indefinitely “in progress” because nobody is authorised to decide between reconciliation, correction and retry.

Use the earlier [CRM trigger investigation](/blog/2026/12/26/crm-workflow-triggers-prevent-repeated-customer-actions/) for repeat-action design. This article focuses on the boundary between delivery evidence and confirmed business processing.

## What evidence accepts the integration?

Test a normal event, invalid payload, wrong target reference, repeated event and uncertain response in a controlled environment. Verify the business record and any required downstream action, not just the status code.

The acceptance result should explain how staff identify the final outcome and recover safely within the tested design. It should not promise universal delivery, native deduplication or automatic reconciliation across every connector.

*Source review: 13 December 2026. Product references identify the documented building blocks; the scenarios and acceptance methods are illustrative recommendations, not client results or live tests.*

For help turning these decisions into a workable process, see [Odoo consulting](/services/odoo-consulting/).
