---
layout: post
title: "Helpdesk: Link Tickets Without Closing Them Together"
date: 2026-12-18 08:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Customer Support, Support, Customer Management, Integration, Operations, Best Practices, Security]
hub: services
description: "Design parent and child support links around shared causes and separate obligations. Preserve customer visibility, owners and meaningful closure."
faqs:
  - q: "Should closing a parent incident close every customer ticket?"
    a: "Only if the agreed workflow and evidence establish that every child obligation is complete. Restoring a shared service can leave individual checks, communication or follow up unresolved."
  - q: "Does a parent-child link imply that both tickets have the same audience?"
    a: "No. Related records can require different visibility. Test who can open each record and what information appears through links, notifications and copied comments."
  - q: "Is parent-child ticketing assumed to be native Odoo here?"
    a: "No. The article defines a general design requirement and uses an explicitly named provider example. Verify support in the chosen product or custom implementation."
---

**Short answer:** Link tickets when they share a dependency or coordinating issue, while preserving each record's owner, audience and completion condition. A parent record can describe the shared work without proving that every customer's obligation is complete. Decide how status changes should propagate and test exceptions before enabling automatic closure.

## What kind of relationship is being represented?

Consider an illustrative software service disruption affecting three customer accounts. Engineers investigate a shared fault. One customer needs a connection check after restoration, another needs an explanation for its internal incident review, and the third requires confirmation that a delayed process completed.

A coordinating incident can hold the shared investigation. Individual cases can hold those different customer obligations. Calling one record the parent does not remove the need to understand what each child represents.

Distinguish a shared incident relationship from delegated specialist work. A side task for finance and a customer case linked to an outage may both be called child tickets in different products, but their ownership and visibility requirements differ.

## What should be defined before configuration?

Write the purpose of the relationship in one sentence. Identify which record coordinates shared work, which records represent separate obligations and who maintains the link when the scope changes.

Then define propagation deliberately. Should a parent update notify child owners, copy a customer-safe message, change a field or perform no automatic action? Should a child reopening affect the parent? A default inherited from the application may not fit the service process.

Keep a distinction between linking information and granting access. The customer following one case should not gain access to another customer's details through a shared parent link.

## What does a responsibility map show?

| Record | Responsible role | Completion evidence |
| --- | --- | --- |
| Coordinating disruption | Incident owner | Shared service restoration established |
| Account A case | Customer support owner | Customer-specific connection check completed |
| Account B case | Account contact owner | Agreed explanation supplied through the proper route |
| Account C case | Process specialist with support coordination | Delayed process status verified and communicated |

The example is illustrative. It shows why closing the shared investigation may be necessary without being sufficient for closing every individual case.

## What do provider examples establish?

[Zendesk's child-ticket settings documentation](https://support.zendesk.com/hc/en-us/articles/8364222553498-Configuring-side-conversation-child-ticket-settings) describes side-conversation child tickets and configurable options. It illustrates one specific relationship model, not a universal specification that every Helpdesk follows.

For Odoo, check the actual installed feature or extension rather than inferring native parent-child behaviour from its general ticket pipeline. If the implementation uses a custom relationship, the team must separately prove the required permissions, notifications, status handling and reporting.

## How should shared updates be communicated?

Keep an authoritative description of the common finding, then let case owners adapt it to the customer context. A technical incident note may contain internal details that should not be copied into every customer conversation.

If the system automatically distributes updates, test the recipient and content rules. Sending a parent note to a child owner is different from publishing that note to the requester. An apparently convenient propagation rule can cross an audience boundary.

Record what each customer was told and what remains uncertain. If restoration is being assessed, avoid changing every linked case to resolved merely because a likely cause has been found.

## What happens after the shared fault is repaired?

In the illustrative disruption, the incident owner records evidence that the common service has recovered. The three case owners receive a clear update. They then complete their individual checks or communication before closing their cases under the agreed process.

Suppose Account A's connection still fails. The owner records that result and determines whether it reflects the same unresolved incident or a separate local condition. The relationship can remain useful without forcing the entire situation into either “all fixed” or “nothing fixed”.

That distinction supports more honest customer updates and prevents one exceptional case from erasing the shared restoration evidence.

## Which tests expose weak relationship handling?

Create representative linked records with different requesters and permissions. Verify that a customer can see their case without seeing another account's content. Check notifications for an internal parent note and a customer-approved service update separately.

Close the parent while one child remains open. Reopen a child after the parent is closed. Remove an incorrect link and verify that the case still has an owner. Inspect the resulting reports rather than assuming the graphical hierarchy represents the same counting rule.

Include a failure where the link is created but the parent is inaccessible to the assigned agent. The agent needs enough permitted context to act; a broken link is not a useful substitute for a handover.

## How should linked work be reported?

Count shared incidents, individual customer cases and specialist tasks separately where the management question requires it. Three linked cases can represent three customer obligations arising from one disruption. Combining those counts without explanation makes demand and productivity comparisons unreliable.

Use [the definition of a support ticket](/blog/2026/12/16/helpdesk-define-what-one-ticket-should-represent/) for the record boundary and [service escalation ownership](/blog/2026/12/15/service-escalations-without-helpdesk/) for accepted specialist handovers.

*Official provider child-ticket documentation reviewed on 12 December 2026. The relationship map and disruption scenario are proposed acceptance requirements, not tested status propagation or a claim of standard Odoo functionality.*

For help specifying linked work before selecting or extending the platform, see [Odoo consulting services](/services/odoo-consulting/).
