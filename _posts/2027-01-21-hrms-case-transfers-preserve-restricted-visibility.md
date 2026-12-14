---
layout: post
title: "HRMS Case Transfers: Preserve Restricted Visibility"
date: 2027-01-21 12:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Helpdesk, Privacy, Security, Employees, Customer Support, Best Practices]
hub: hr
description: "Transfer sensitive HRMS cases with an explicit recipient and visibility review. Check attachments, followers and notifications before broadening access."
faqs:
  - q: "Does assigning a sensitive case to another team preserve its restrictions?"
    a: "Do not assume that. Verify how team access, record ownership, followers, attachments and notifications behave through the actual handover route."
  - q: "Should a receiving team get the full case history automatically?"
    a: "Only where the authorised purpose and access requirements support it. Establish what the recipient needs and how restricted material should be handled."
  - q: "Does removing someone from the case erase information already sent to them?"
    a: "No universal recall is assumed. Review earlier notifications, attachments and distributed copies separately under the appropriate process."
---

**Short answer:** Transfer a sensitive HR case against an explicit decision about the receiving role, necessary context and visibility after handover. Check the record, attachments, followers and notifications separately. Changing the assigned team can alter access without making that change obvious to the case owner or the employee concerned.

## How does a routine transfer broaden a grievance audience?

Consider an illustrative employee-relations case requiring advice from a specialist. The original owner changes the ticket's team to a general HR operations queue. The specialist is in that queue, but so are several colleagues who do not need the grievance details.

The receiving specialist can now work on the case. That successful access masks the unintended wider audience. An automatic handover message also includes a sensitive attachment in the shared mailbox.

This guide concerns restricted-case handover. It does not prescribe grievance investigation procedures, establish confidentiality guarantees or claim that a general support tool is suitable for every employee-relations process.

## What should the transfer decision establish?

Name the responsibility being transferred and the authorised recipient or role. A queue name is not a complete explanation of who can access its records.

Establish whether ownership, consultation or a specific task is moving. Asking a specialist for limited advice may not require transferring the entire case. The organisation should choose the appropriate workflow based on its actual requirements.

| Handover question | Evidence to establish |
| --- | --- |
| Purpose | What work does the recipient need to perform? |
| Recipient | Which role or person is authorised for that work? |
| Context | Which history and documents are necessary? |
| Continuing access | Who should retain access after the transfer? |
| Communication | What information will notifications reveal? |
| Acceptance | Who confirms the case is now owned? |

Avoid broadening the audience merely because that is the quickest way to make an assignment button work.

## What is the application boundary?

The [Odoo 20 Helpdesk documentation](https://www.odoo.com/documentation/20.0/applications/services/helpdesk.html) provides a ticket-management context. Its existence does not establish the complete confidentiality design required for a sensitive HR case.

Review the actual deployment, team configuration and any custom restrictions. A field labelled private, a selected team or a hidden menu should not be treated as proof that every attachment and output route follows the same boundary.

The [HRMS grievance-intake guide](/blog/2026/12/28/hrms-grievances-route-sensitive-cases-carefully/) addresses initial routing. This follow-up concerns a later transfer that can change the audience after sensitive information is already present.

## Which information paths need inspection?

Check the record's ordinary-user visibility and the accessible history. Then review attachments, followers or subscribers, email recipients, linked documents and reports used by the case team.

A receiving team may see a record through its team permissions while an earlier owner remains a follower. A linked document may use separate sharing rules. A notification may expose its body or attachment outside the case's controlled screen.

Do not assume changing the team removes all previous access or retracts prior messages. The intended continuing audience needs a specific decision and verification through the relevant channels.

## What happens in the specialist-advice example?

The case owner pauses the broad transfer and establishes what the specialist actually needs. The authorised design might provide restricted case ownership or a limited consultation record, depending on the organisation's approved process and available controls.

The receiving role accepts the work, and the original owner knows whether responsibility has moved or only advice has been requested. The case should not become unowned while two teams assume the other is handling it.

The visibility review includes a representative user from the wider queue who should not see the sensitive material. Demonstrating specialist access alone would miss the original failure.

## How should handover communications be written?

Include the action and necessary context for the intended recipient, without copying the entire sensitive history into an unrestricted message. A link is useful only if the destination also enforces the appropriate access.

Record the handover decision where authorised case reviewers can find it. The employee-facing update should accurately identify the next responsible function where appropriate, without exposing internal notes or third-party personal information.

If inappropriate information was already distributed, follow the organisation's incident and data-handling process. Correcting future visibility does not establish that earlier copies disappeared.

## What should acceptance testing cover?

Use fictitious cases with a restricted note, attachment and linked document. Include a specialist transfer, consultation-only request, earlier follower, shared mailbox and user outside the intended audience.

Inspect successful and denied retrieval using ordinary test accounts. Check the actual message content and attachment access rather than only the case screen. The [export-permission guide](/blog/2027/01/16/hrms-export-permissions-test-beyond-the-screen/) addresses a related channel-specific boundary.

Finally, confirm handover acceptance and unresolved-task ownership. A secure record that nobody is responsible for progressing is also an incomplete outcome.

The transfer is ready when the organisation can explain who owns the work, who may see the context and what each communication reveals. A new assigned-team value cannot establish those outcomes by itself.

*Official ticketing scope reviewed on 13 December 2026. Cases are illustrative; no real grievance, production access test or confidentiality assurance is involved.*
