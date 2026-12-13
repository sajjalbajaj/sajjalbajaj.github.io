---
layout: post
title: "Review AI Drafts Before They Become Customer Promises"
date: 2027-01-12 09:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, AI, Artificial Intelligence, Customer Support, Email, Quality, Odoo, Odoo 20]
hub: services
description: "Review AI support replies for invented actions, dates and entitlements. Check each customer promise against evidence and agent authority before sending."
faqs:
  - q: "Is an AI reply ready once its tone and grammar are correct?"
    a: "No. Check its claims, dates, amounts, completed actions and promises. A polished sentence can still describe work that has not happened or an entitlement that has not been established."
  - q: "Should a draft say a refund has been issued when approval is pending?"
    a: "No. Describe the supported state and explain the next decision accurately. The wording should not transform an internal proposal into a completed financial action."
  - q: "Does Odoo's AI text generation send the final message automatically?"
    a: "The chatter documentation describes generating text and inserting it into the composer. Verify the selected workflow; generation and insertion do not by themselves establish that the message has been reviewed or sent."
---

**Short answer:** Review an AI support draft at the level of each claim and commitment before sending it. Confirm what happened, what is authorised and what remains uncertain. Editing tone is useful, but it cannot make an invented refund, unsupported delivery date or unverified warranty promise accurate.

## Why can the nicest reply be the wrong one?

In an illustrative case, a customer reports a damaged product and asks for help. The assistant drafts: “We have approved your replacement, and it will arrive tomorrow.” The ticket contains a photograph and an initial agent note, but no approved replacement or dispatch confirmation.

The reply sounds reassuring. It also invents two operational outcomes. If sent, it creates expectations that support and fulfilment may be unable to meet.

The useful review is not whether the sentence feels empathetic. It is whether each statement has evidence and whether the agent has authority to make the commitment.

## What does the drafting feature establish?

Odoo's [chatter documentation](https://www.odoo.com/documentation/20.0/applications/productivity/discuss/chatter.html) describes generating AI text and inserting it into the composer, with an editing reminder before sending. That establishes a drafting facility, not the truth of the resulting claims.

OWASP's [Misinformation guidance](https://genai.owasp.org/llmrisk/llm092025-misinformation/) also recommends independent checking of model output. Treat those checks as part of the support decision rather than an optional final proofread.

This guide concerns reviewed drafting. Autonomous message sending and action execution require their own authority and acceptance design.

## How do you inspect a draft without checking every word equally?

Identify claims that could change the customer's decision or expectations. These deserve explicit evidence checks even when the remaining phrasing is routine.

| Draft statement | Evidence or authority to inspect |
| --- | --- |
| “We have issued your refund” | Actual financial milestone and applicable settlement process |
| “Your replacement arrives tomorrow” | Supported fulfilment commitment |
| “This is covered by warranty” | Correct product, period and applicable terms |
| “No further action is required” | Outstanding customer and internal tasks |
| “Your information has been deleted” | Completed authorised process across the relevant scope |

Do not use these as canned substitutes for judgement. The relevant claims depend on the case. A changed address or an attachment recipient can matter as much as an amount or date.

## What should the reply say when the action is pending?

Describe the current supported state and the next step. In the damaged-product example, the agent can acknowledge receipt of the evidence and explain that replacement eligibility is under review. If a next update time is authorised and realistic, it can be included without inventing an arrival date.

Avoid wording that hides uncertainty behind vague reassurance. “Everything is sorted” can be as misleading as a specific false promise. The customer needs to understand whether anything is required from them and what remains for the organisation to decide.

Where a policy exception is requested, route it to the appropriate authority. The draft should not grant the exception simply because a sympathetic tone makes that response feel natural.

## How do source selection and personalisation go wrong?

An assistant may use a general policy that does not apply to the customer's product or service arrangement. It may also combine information from an old message with a later correction incorrectly.

Check the relevant record and source version. A genuine policy link is insufficient if its scope is wrong. If the customer changed the requested collection date, the draft needs the current instruction rather than the date mentioned most often in the thread.

Personalisation should use only appropriate, supported information. Do not add an unverified reason for the customer's frustration or reproduce unnecessary personal details to make the message seem attentive.

## What should happen after an inaccurate reply was sent?

Follow the organisation's correction process. Establish what was actually promised and what the business can now support. Send an explicit correction where appropriate rather than assuming that editing the internal record changes the customer's copy.

Odoo's chatter guide notes that editing a sent message does not send an updated message to the recipient. The operational lesson is to verify the communication outcome, not just the latest text visible to staff.

Preserve the cause of the error for review: unsuitable source, stale case context, invented action or inadequate approval. That gives the knowledge and workflow owners something specific to improve.

## What should the acceptance exercise include?

Use fictional requests involving a pending refund, conditional warranty, unconfirmed delivery date, changed customer instruction and a request the agent cannot authorise. Compare draft claims with the evidence available at that point in the case.

Check the final recipient list and attachments as well as the body. The draft is ready when the reviewer can support its important claims and commitments, and the message accurately tells the customer what happens next.

*Official sources reviewed on 13 December 2026. Drafts and test cases are illustrative; no customer message was sent and no financial or fulfilment action was performed.*
