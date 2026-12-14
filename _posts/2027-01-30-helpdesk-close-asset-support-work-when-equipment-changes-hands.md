---
layout: post
title: "Close Asset Support Work When Equipment Changes Hands"
date: 2027-01-30 08:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Asset Management, Customer Support, Employees, Privacy, Security, Operations, Data Quality]
hub: services
description: "Review support work when equipment changes hands. Preserve custody history, verify repairs and prevent old access or notifications following the asset."
faqs:
  - q: "Should changing an asset owner rewrite old ticket ownership?"
    a: "Not automatically. Old tickets may concern a previous custodian and period. Preserve that history while giving current work the appropriate owner and audience."
  - q: "Does closing the device's repair ticket prove it is ready for reassignment?"
    a: "No. Confirm the repair outcome, handover requirements, applicable access and information-handling checks. Administrative closure should not replace the required readiness evidence."
  - q: "Does this describe native Odoo IT asset management?"
    a: "No. It is a vendor-independent custody-transition checklist. Verify the asset, ticket, identity and device-management capabilities of the actual systems involved."
---

**Short answer:** Review open support cases, device readiness, custody history and access when equipment changes hands. Do not rewrite historical tickets to the new custodian or carry the previous user's notifications and permissions forward. Close or transfer each outstanding responsibility with evidence appropriate to the handover.

## Why is an owner field insufficient for a handover?

In an illustrative organisation, a repaired laptop moves from one employee to another. The asset register shows the new custodian. A repair ticket still sends updates to the previous employee, while a separate access request remains linked to their identity.

The equipment moved physically, but the supporting records describe several different states. A future agent could contact the wrong person or assume that an old request authorises access for the new user.

This article concerns reassignment, not initial asset identification. Use the earlier [asset-linked support guide](/blog/2027/01/02/helpdesk-connect-support-work-to-the-correct-asset/) to establish which item a case concerns.

## What does an asset lifecycle include?

Atlassian's [IT asset management overview](https://www.atlassian.com/itsm/it-asset-management) describes tracking assets through deployment, maintenance and retirement, including who uses them. A custody transition is a useful point to reconcile that lifecycle with outstanding service work.

This does not mean every helpdesk includes a complete asset, identity or device-management service. Identify which system owns each part of the handover and how the relevant evidence is connected.

## Which records need a transition decision?

Use the stable equipment identity and the relevant custody period to find current work. Avoid treating a shared hostname or employee name as the only device reference.

| Area | Handover question |
| --- | --- |
| Physical custody | Who has the item now, and when did the transfer occur? |
| Repair work | Is the reported fault resolved and the outcome verified? |
| Open tickets | Which work remains relevant to the item or previous user? |
| Access requests | Which requests concern a person rather than the equipment? |
| Notifications | Who should receive future updates? |
| Readiness | Which approved checks are required before release? |

The checklist should reflect the actual equipment and use. A shared kiosk, employee laptop and customer loan unit can require different handover controls.

## What should happen to historical tickets?

Preserve the custodian and context relevant to the original case. A ticket raised last month by the previous user should not suddenly appear to have been raised by the new user because the asset's current owner changed.

For an unresolved fault that follows the equipment, create an explicit transition of responsibility or an appropriately linked case. Keep the earlier account available to authorised support staff without exposing unnecessary previous-user information.

If a case concerns the departing user's software access rather than a device defect, handle it through the relevant identity process. Transferring the asset is not evidence that the new custodian should inherit the same access.

## What evidence establishes equipment readiness?

Confirm the reported fault and relevant verification result. “Repair vendor returned item” is not necessarily the same milestone as “reported fault verified resolved”. Where another team owns readiness, support should retain the appropriate acknowledgement rather than inventing a technical result.

Follow the organisation's approved data-handling and device preparation process. This article does not provide secure-erasure instructions or claim that deleting a profile guarantees removal of previous information.

Record the readiness decision and any limitations the receiving user needs to know. A known unresolved issue should not disappear because a new custody record is easier to close than an old repair case.

## How should notifications and access be reconciled?

Review followers, distribution lists, remote-support permissions and integration relationships appropriate to the systems involved. A correct asset owner field may not update any of those routes automatically.

Check the actual resulting audience using fictional data. A notification test should demonstrate who receives the new case update and which information is included, rather than only showing the intended recipient list in an administrator's screen.

Do not remove historical references indiscriminately to stop notifications. Use the supported subscription or audience controls and preserve the record needed to explain earlier work.

## What happens if custody cannot be established?

A courier record may show dispatch while the receiving employee has not acknowledged delivery. Keep the transfer status accurate and assign the next check. Do not treat an asset register edit as proof of physical receipt.

Where several people share an item, record the appropriate shared-custody arrangement rather than choosing an arbitrary employee to satisfy a mandatory field. The service team needs an accountable route for the equipment, not a misleadingly precise name.

## What should acceptance demonstrate?

Use fictional equipment with an open repair, a personal access request, a previous follower and an unconfirmed delivery. Show the supported outcome for each during reassignment.

The handover is complete when current work has the right responsibility and audience, the required readiness evidence exists and the historical record still explains earlier custody. Changing a single field is only one step in that process.

*Official ITAM guidance reviewed on 13 December 2026. Cases are illustrative; no device, account, repair record or personal information was changed.*
