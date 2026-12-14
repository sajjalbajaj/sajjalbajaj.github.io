---
layout: post
title: "Handle a Shared Support Number as an Identity Exception"
date: 2027-01-22 09:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, WhatsApp, Privacy, Security, Customer Management, Customer Support, Data Quality, Best Practices]
hub: services
description: "Handle messages from shared phones without exposing another case. Separate contact number, current participant and authority before using past history."
faqs:
  - q: "Does a phone number identify one individual for every support interaction?"
    a: "No. A business or household number can be shared, and the current participant may differ from someone in earlier messages. Verify the context needed for the action."
  - q: "Does receiving a reply prove the sender may see every case linked to that number?"
    a: "No. Communication through the number does not establish authority over all related records. Review the intended case and audience."
  - q: "Should all messages from one number be merged into one ticket?"
    a: "Not automatically. One number can report independent issues with different outcomes or participants. Use a verified case association and an owned uncertainty route."
---

**Short answer:** Treat a shared phone number as a communication address, not a permanent identity for one person or one case. Establish the current request, participant and authority before using earlier history or sending restricted information. Preserve uncertainty when the match is unclear. A messaging channel should make support convenient without exposing a previous participant's case to whoever currently controls the phone.

## Where can useful conversation history become inappropriate?

A shop's staff use one phone to contact suppliers. An evening employee asks about an equipment issue, and the support agent refers to a prior conversation about a separate commercial dispute handled by the owner.

The number is familiar, but the person and purpose have changed. Automatically presenting all history as one continuous individual relationship can reveal information beyond the current task.

The business needs a supported way to recognise shared contact routes and decide which case context may be used.

## Which facts should the intake keep separate?

Distinguish the number, current participant, organisation, issue and requested action. A message signature can aid clarification without becoming a universal authority check.

A known device or channel account may help associate a conversation, but the support process still needs the relevant permission for a sensitive business action.

OWASP's [authorisation guidance](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) separates identity from permitted actions. The same principle prevents a working message route from being treated as authority over every customer record.

## What does the WhatsApp integration reference establish?

Odoo's [WhatsApp documentation](https://www.odoo.com/documentation/20.0/applications/productivity/whatsapp.html) describes its Business Platform integration and edition requirements. That is a channel capability, not a guarantee that a telephone number represents one verified human throughout every conversation.

Check how the installed application matches contacts and cases, and what agents see when a new message arrives. Do not infer a safe customer-history policy from automatic contact matching alone.

No universal account-recovery or identity-verification procedure is prescribed here. Use the organisation's approved process for the requested action.

## How should a shared-number record be understood?

| Context item | Question for the agent |
| --- | --- |
| Shared contact route | Is this known to be used by several people? |
| Current issue | Which request or transaction is being discussed now? |
| Participant | Is further clarification needed for this task? |
| Intended audience | What information may be sent through this number? |
| Authority | Which business action is actually permitted? |
| Uncertain association | Who owns clarification before sensitive work proceeds? |

Avoid unnecessary collection of personal details. The appropriate verification should be proportionate to the task and follow the business's maintained process.

## How does an illustrative store-phone case work?

Consider a fictional pet-supplies retailer whose branch staff use a shared phone. One employee reports a delivery shortage, while another later asks about a refund reference involving a different branch.

The support agent checks the intended transaction and approved audience before quoting historical financial details. The current message can still become owned work while that clarification is pending.

The contact model records the shared route and maintains the branch or transaction context needed for future association. It does not rely on the last sender's display name to govern every subsequent request.

These are illustrative cases. No participant, phone account or customer record was verified.

## When should the conversation move to another route?

Use an approved alternative where the requested information or action cannot be handled appropriately through the shared number. Explain what is needed without sending the restricted material first.

The alternative may involve a verified contact or a permitted account workflow. It should not require the customer to share passwords or forward another person's private credentials.

Keep the case reference and next owner clear. Changing channel should preserve continuity without widening access merely to make the transition easier.

## How should automatic consolidation be reviewed?

Inspect rules that join messages or present history based solely on number equality. Test independent issues, changed participants and a request referring to an older case.

A single thread may still be the right communication structure in some businesses. The support records must preserve distinct outcomes and audiences where required.

Do not treat uncertainty as a reason to lose the request. Use an owned clarification state and avoid irreversible merging or sensitive replies until the relevant association is supported.

## What about notifications and previews?

A message sent to a shared device can be visible beyond the person currently speaking. Review what sensitive information appears in the outgoing text, attachments and previews under the approved process.

Do not assume that a person saying they are the intended recipient establishes sole access to the device. The business should define which categories of information can use that route.

If inappropriate content has already been sent, use the responsible handling process. Moving the case or changing a contact record does not demonstrate recall from the device or channel.

## What evidence supports accepting the workflow?

Walk through a routine shared-number request, an independent second issue and a request for restricted historical information. Check the resulting case association, reply audience and clarification ownership.

Review wrong-context replies and repeated verification friction after launch. The goal is appropriate continuity, not automatic matching at any cost.

For the corresponding mailbox distinction, read [identity behind shared customer email](/blog/2027/01/17/helpdesk-verify-identity-across-shared-customer-addresses/).

*Official Odoo 20 and OWASP references reviewed on 13 December 2026. Scenarios are illustrative; no messages or verification requests were sent.*

For help defining safe support-channel boundaries, see [consulting services](/services/).
