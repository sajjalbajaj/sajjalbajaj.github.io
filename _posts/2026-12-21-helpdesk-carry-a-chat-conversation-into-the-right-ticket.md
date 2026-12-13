---
layout: post
title: "Helpdesk: Carry a Chat Conversation Into the Right Ticket"
date: 2026-12-21 09:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Odoo, Odoo 20, Live Chat, Customer Support, Support, Team Communication, Best Practices]
hub: services
description: "Move live chat into accountable support work with the issue, transcript and owner. Test existing cases and specialist handovers before closing the chat."
faqs:
  - q: "Should every chat conversation create a new ticket?"
    a: "No. Some conversations resolve immediately or continue an existing case. Establish the unresolved issue and choose the appropriate record rather than creating duplicates by habit."
  - q: "What does Odoo document for creating tickets from live chat?"
    a: "Odoo 20 describes the /ticket command with Helpdesk installed and Live Chat enabled for a team. Verify team selection and the retained transcript in the configured environment."
  - q: "Does a ticket link prove the receiving specialist accepted the work?"
    a: "No. Record creation and acceptance are separate events. The handover needs a responsible owner, an understandable question and a next action."
---

**Short answer:** Move a chat into a ticket when unresolved work needs to continue after the conversation. Retain the customer's issue, useful transcript and next commitment, and confirm which team will act. Creating a record is only part of the handover; the customer also needs an understandable continuation route and a responsible owner.

## What can be lost when chat ends?

Consider an illustrative account administrator asking about a failed data upload. The chat operator gathers useful details but needs a specialist to assess them. The operator creates a ticket, pastes a link and closes the conversation.

The specialist sees a vague title and no specific question. The requester sees a ticket reference but does not know when someone will respond. The technical record exists, while the practical handover remains incomplete.

The aim is to preserve the decision needed and the customer commitment, not merely archive a transcript. A long transcript can still leave the receiving agent unsure what to do.

## How should the operator decide whether to create a case?

Establish whether an unresolved issue remains, whether an existing ticket already represents it and whether the chat contains enough permitted context for the next team to act. A simple navigation question answered during chat may not require a new case under the business's process.

When the customer supplies an existing reference, check that it relates to this issue. A requester can reuse an old thread for a different problem. Matching the name alone is not a sufficient association rule.

If the identity or issue remains ambiguous, preserve a visible clarification task rather than attaching the transcript to the first plausible customer record.

## What does the product documentation establish?

Odoo's [live-chat commands guide](https://www.odoo.com/documentation/20.0/applications/websites/livechat/responses.html) describes creating tickets with `/ticket` and searching existing tickets with `/search_tickets`, subject to the documented application and team setup. It also describes retaining the conversation transcript on the created ticket.

Check the behaviour when more than one team is configured. Do not assume a chat operator's intended destination is the same as the system's receiving choice. Test the installed configuration with a harmless example and verify the resulting team and visibility.

## What should accompany the transcript?

Write a concise handover statement identifying the issue, what the operator established, the question requiring further work and the next customer update. Reference relevant evidence without copying unrelated account data.

| Handover element | Useful result |
| --- | --- |
| Issue statement | Specialist knows which outcome is unresolved |
| Context checked | Previously answered questions are not repeated unnecessarily |
| Evidence reference | Relevant permitted files or records can be retrieved |
| Specific request | Receiving team understands the decision required |
| Responsibility | Somebody accepts the next action |
| Customer commitment | Requester knows how the conversation continues |

The summary should remain faithful to the conversation. A suggestion by the operator should not become a confirmed technical finding simply because it appears in the ticket description.

## What does the upload example require?

The operator records the attempted task, the observed error and the relevant application context. They make clear which facts were reported by the requester and which checks were actually performed.

The specialist receives a specific request to assess the reported condition, with sufficient evidence to begin. The customer receives the correct reference and an honest explanation of the next response route. If further information is needed, the case owner knows who will ask for it.

A contrasting example uses the same customer but an unrelated billing question. That should not be appended to the upload case merely because both arrived during one session. Follow the agreed case boundary and explain the separate work if required.

## How should visibility be checked?

Chat can contain internal commentary, pasted identifiers or details that should not be distributed to every participant. Review the transcript's intended audience before moving it into another record or system.

Verify that the receiving team can open the relevant material through normal permissions. Also check what the requester can see. An operator-only search result or internal note should not be assumed customer-visible, and an internal-looking ticket view should not be assumed private without testing the actual configuration.

## What if the handover cannot be completed?

The operator needs a defined fallback when ticket creation fails, the destination is unavailable or identity cannot be confirmed. Keep the unresolved request owned and tell the customer what will happen next through an approved route.

Avoid giving a reference that has not been created successfully. If the customer's browser disconnects, determine how the business will continue the accepted commitment instead of assuming the end of the chat means the issue was withdrawn.

## Which acceptance scenarios should be rehearsed?

Test a new issue, an existing case, a chat containing two separate issues and a request needing a specialist who is absent. Include a creation failure and an attachment that the receiving agent cannot open.

Inspect the created case, transcript, team assignment, notification and customer-visible continuation independently. The result is useful when a cover agent can explain the next action without asking the requester to repeat the conversation.

For chats missed before an operator engages, use [missed-conversation routing](/blog/2026/11/30/odoo-live-chat-missed-conversation-routing/). For issue boundaries after a conversation, read [what one ticket represents](/blog/2026/12/16/helpdesk-define-what-one-ticket-should-represent/).

*Official Odoo 20 live-chat command documentation reviewed on 12 December 2026. The upload example and handover tests are illustrative, not an observed customer session or a verified production configuration.*

For help designing the continuation path behind a chat widget, see [Odoo consulting](/services/odoo-consulting/).
