---
layout: post
title: "Helpdesk: Reconcile Support Events After Retries and Delays"
date: 2027-01-09 09:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, API, Integration, Automation, Data Quality, Customer Support, Odoo, Odoo 20]
hub: services
description: "Trace helpdesk webhook events from receipt to action. Resolve duplicates, delayed updates and uncertain outcomes without repeating customer operations."
faqs:
  - q: "Does a successful webhook response establish that a refund was paid?"
    a: "No. Interpret the response according to the receiver's contract. Receiving an event, creating a work item, approving a refund and settling a payment can be separate milestones."
  - q: "Should a timed-out request always be sent again immediately?"
    a: "First establish whether the receiver already performed the action. Replaying an uncertain request without duplicate protection can repeat a customer message, credit or other business effect."
  - q: "Does the documented Odoo webhook automatically prevent duplicates?"
    a: "The Studio guide describes receiving a payload and executing configured actions. It does not establish a universal deduplication or ordering guarantee for a custom integration. Design and test the required behaviour."
---

**Short answer:** Track the event, its deliveries and the resulting business action separately. A webhook can arrive twice, arrive late or complete while its sender sees a timeout. Before retrying, reconcile the intended operation with receiver-side evidence. Duplicate protection and ordering need an explicit integration design rather than an assumption based on HTTP success.

## Why can one customer request create two actions?

Consider an illustrative return request sent from a customer portal to a support workflow. The receiving service creates the request, but its response does not reach the sender before the timeout. A retry then creates another request with a different local reference.

Both services may show successful processing. The business now has two work items for one intention. If later automation issues credits or messages from each item, a transport uncertainty has become a customer problem.

The first diagnostic question is therefore not how many requests were delivered. It is how many business operations were intended and how many effects were actually created.

## What does a documented webhook provide?

Odoo's [Studio webhook guide](https://www.odoo.com/documentation/20.0/studio/automated_actions/webhooks.html) describes incoming POST payloads triggering configured database actions. It recommends testing on a duplicate database before live use and warns that the generated webhook URL is confidential.

That provides an event-driven building block. It does not prove that a particular custom workflow recognises duplicate events, preserves their order or reconciles an external payment. Those requirements belong in the connector's design and acceptance evidence.

## What identities should the trace contain?

Use identifiers with clear purposes. The business operation reference identifies the customer's intended action. An event reference identifies a change being communicated. A delivery reference identifies a particular attempt to send it.

| Reference | Example purpose |
| --- | --- |
| Support request | Which customer case requires the action? |
| Business operation | Which specific return or adjustment was requested? |
| Source event | Which version of that request produced the message? |
| Delivery attempt | Was this the first send or a retry? |
| Destination result | Which actual work item or transaction was created? |

This is a proposed contract, not a claim that every product exposes these exact fields. Map the available platform identifiers and decide where additional integration records are needed. Do not use a customer's name alone as a deduplication key.

## How should a repeated event be handled?

Define the effect of receiving the same operation again. A safe design may return the recorded result rather than create another action. Its implementation must remain correct when two deliveries arrive close together, not merely when a person tests them slowly in sequence.

Also distinguish a genuine new request from a replay. A customer may legitimately request another return for a different quantity. If duplicate detection uses only the order number, it can suppress valid work. Identity should reflect the intended operation and its scope.

Agree how long relevant records remain available and who can investigate uncertain outcomes. That choice must fit the business and retention requirements; this guide does not prescribe a universal storage period.

## What if events arrive in the wrong order?

Suppose an address correction reaches the support platform before an earlier ticket-created event. If the older event overwrites the address unconditionally, the latest customer instruction disappears.

Use source versions or another agreed ordering rule where the systems support them. Where reliable ordering cannot be established, flag the conflict for reconciliation rather than deciding that arrival time always represents business truth.

Cancellation deserves separate treatment. An older creation event should not silently revive an action that was later cancelled. Preserve the cancellation's relationship to the original operation and establish whether any downstream work already occurred.

## How do you resolve an uncertain result?

Search by the operation reference in the receiving system. Check whether the business effect exists, whether it reached the required state and whether any customer communication was sent. A transport log alone may not answer those questions.

If no action occurred, an authorised replay can be appropriate. If it occurred partially, recover from that known state. If two effects exist, use the relevant correction procedure rather than deleting inconvenient evidence. Support should receive a clear outcome it can explain to the customer.

## What should the acceptance exercise demonstrate?

Use fictional cases to test duplicate delivery, delayed delivery, response loss, receiver interruption and a valid second operation. Include conflicting updates and a cancellation received before an older message.

Count the resulting business actions, not just successful requests. The evidence should show one intended effect for a repeated operation, preserved legitimate work and a visible review path for uncertain cases. For permission boundaries, use the earlier [support API access guide](/blog/2027/01/09/helpdesk-design-support-api-access-around-specific-work/).

*Webhook documentation reviewed on 13 December 2026. The event contract and scenarios are illustrative design guidance, not a claim of built-in delivery guarantees or tests on a live system.*
