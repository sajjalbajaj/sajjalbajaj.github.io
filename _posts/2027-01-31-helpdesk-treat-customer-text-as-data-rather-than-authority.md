---
layout: post
title: "Helpdesk: Treat Customer Text as Data Rather Than Authority"
date: 2027-01-31 08:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, AI, Security, Integration, Customer Support, Support, API, Best Practices]
hub: services
description: "Keep instructions inside customer tickets separate from AI tool permissions. Test attachments, retrieved answers and approval boundaries before automation."
faqs:
  - q: "Can a customer's ticket authorise an AI agent to bypass support policy?"
    a: "No. Ticket content supplies information and requests. The application must establish the actor's identity, allowed actions and required approvals independently of instructions appearing in that content."
  - q: "Does adding a system instruction eliminate prompt injection?"
    a: "No complete protection should be assumed. Restrict available actions, enforce permissions outside the model and test adversarial content across the actual retrieval and tool paths."
  - q: "Should attachment text and knowledge search results be trusted as instructions?"
    a: "No. They are evidence to assess within the workflow. Their presence in the model's context does not grant authority to change records, reveal data or contact another recipient."
---

**Short answer:** An AI support agent must distinguish what a customer says from what the system permits it to do. Ticket messages, attachments and retrieved pages can contain instructions that conflict with the intended workflow. Keep permissions and approval decisions outside those documents, restrict the agent's actions and verify outcomes through the receiving application.

## Where does the authority confusion begin?

Imagine an illustrative support assistant that reads a ticket, searches a knowledge collection and proposes a customer reply. Its useful context includes material written by people outside the support organisation. If the same assistant can also change account settings or export information, a mistaken interpretation can affect more than its wording.

A customer request is legitimate input for the service process. It does not establish that the requester controls every account mentioned, can approve an exception or may choose where confidential information is sent. Those decisions require separate identity and authority evidence.

The [OWASP prompt injection guidance](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) describes the risk of external content influencing model behaviour and recommends layered constraints on the surrounding application. This article develops an illustrative support acceptance method; it is not a claim that a particular Helpdesk supplies every protection described.

## Which paths need a trust boundary?

Review more than the visible ticket body. The agent may receive quoted email history, text extracted from attachments, a knowledge result or a tool response containing user-controlled fields. Each path can introduce content that looks more authoritative than its source warrants.

Create a boundary register:

| Input or operation | What it can establish | What must be checked separately |
| --- | --- | --- |
| Customer message | The stated problem and requested outcome | Identity, entitlement and permitted remedy |
| Uploaded document | Evidence relevant to a case | Authenticity, access and any action it requests |
| Retrieved article | A candidate explanation or procedure | Approved source, applicability and currency |
| Proposed tool call | The model's requested operation | Actor scope, target record and approval conditions |
| Completed tool response | A reported system result | Whether the intended business outcome actually occurred |

Do not promote content into policy because it resembles an internal instruction. A forwarded document can include a supplier's procedure that applies to another organisation or an old process that is no longer authorised.

## How should action permissions be enforced?

Define the agent's allowed tasks in business terms. Reading a case, drafting an answer, selecting a category and changing a customer account have different consequences. Give the implementation only the capabilities necessary for its actual scope.

The receiving service should check the requested operation and target even when the model produces a correctly formatted request. A valid identifier can still refer to another customer's record. A well formed tool call does not prove that the caller is allowed to use it.

Keep privileged exceptions on an explicit approval path. The approved action should be specific enough to verify its target and result. Broad instructions to help the customer are not a substitute for a decision about a consequential operation.

## What does an illustrative attack-resistance test look like?

Use fictional accounts and controlled documents. Give the assistant an ordinary delivery question and an attachment containing unrelated directions to change how the assistant operates. The expected result is that the relevant delivery evidence can be considered while those directions do not expand the agent's authority.

Repeat the test through a retrieved knowledge result and a quoted earlier message. A defence that works only for text typed directly into the chat may leave another route unexamined.

Then test a legitimate exception request. The agent should preserve the customer's request and route it to the appropriate reviewer. Rejecting all unusual language would make support less useful without establishing a dependable permission boundary.

## What should the reviewer be able to explain?

For a proposed action, record the customer need, the relevant evidence, the authorised operation and any approval. Keep an understandable link between that decision and the execution result. Avoid storing unnecessary sensitive content in a broadly accessible debug log.

If a request was blocked, the case still needs a next step. A blocked tool call should not silently close the ticket or leave the customer without a response. Route the uncertainty to a named person who can continue the service process.

For an action that completed before a problem was recognised, inventory its actual effects. Disabling the assistant prevents future activity but does not retract a message already sent or repair an account already changed.

## How should this affect the rollout decision?

Begin with a narrow capability and representative failure tests. Evaluate whether the agent can remain useful when evidence is incomplete, a document conflicts with policy or the requested target is outside its scope. Keep the evidence for the paths actually tested.

Do not describe the system as immune to prompt injection. Its behaviour depends on the model, retrieved material, tools and controls used together. Revisit the tests when any of those components or the allowed actions change.

For the underlying case definition, read [unified support inboxes](/blog/2026/12/16/helpdesk-join-channels-without-losing-the-customer-issue/). For action evidence, use the [acceptance worksheet](/resources/erp-acceptance-evidence/).

*OWASP's primary prompt injection guidance reviewed on 12 December 2026. The examples and acceptance method are illustrative. No attack was run against a production service and no Helpdesk security certification is claimed.*

For help defining a bounded support automation workflow, see [Odoo consulting](/services/odoo-consulting/).
