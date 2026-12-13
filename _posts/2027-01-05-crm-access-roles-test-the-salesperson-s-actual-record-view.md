---
layout: post
title: "CRM Access Roles: Test the Salesperson's Actual Record View"
date: 2027-01-05 11:00:00 +0530
editorial_track: crm
tags: ["CRM", "Odoo", "Odoo 20", "Security", "Sales Management", "Customer Management", "Implementation", "Best Practices"]
hub: sales
description: "Test CRM access as the salesperson who uses it. Check allowed and denied records, inherited permissions and reassignment before approving an access role."
faqs:
  - q: "Does a CRM role name prove what a salesperson can access?"
    a: "No. The result depends on the configured permissions and relevant record context. Verify representative allowed and denied actions using an ordinary account with that role."
  - q: "Should access testing use an administrator account?"
    a: "Administrative access is useful for configuration review, but it does not represent a normal salesperson. Validate the operational result as the affected role without granting extra rights for convenience."
  - q: "Does sharing a dashboard grant access to its underlying records?"
    a: "Do not assume so. Search sharing and record access are separate concerns. Confirm what each intended reader can actually retrieve and change."
---

**Short answer:** Accept a CRM access role by testing the records and operations that an ordinary salesperson should be allowed and prevented from using. Review inherited permissions and changes in ownership or company context. A role's name and a clean navigation menu are insufficient evidence of its effective access.

## What responsibility should the role support?

Begin with the work. A salesperson may need to maintain assigned opportunities, read shared account context and ask a manager to approve a discount. These are separate permissions. A reporting manager may need team visibility without unrestricted administration.

Write the intended boundaries before choosing product options. Identify the record population, operation and business reason. “Sales user” is too broad to explain whether the person may export all contacts, modify another team's opportunities or delete a record with quotation history.

Odoo's [access rights guidance](https://www.odoo.com/documentation/20.0/applications/general/users/access_rights.html) describes roles, groups and implied permissions. These mechanisms must be reviewed together in the actual configuration. The presence of an expected permission in one screen does not establish that another inherited permission has no effect.

## Which contrasting cases reveal the real boundary?

Use a small access matrix with fictional records:

| Case | Intended operational result to agree |
| --- | --- |
| Assigned active opportunity | Read and perform authorised updates |
| Other team's restricted opportunity | Denied or limited as policy specifies |
| Shared account with several opportunities | Necessary account context without unintended opportunity access |
| Reassigned opportunity | New and former owner behaviour follows the approved policy |
| Record in another company | Result matches the permitted company scope |
| Export or bulk action | Allowed only within the intended responsibility |

The exact results depend on the business policy and product setup. This is an acceptance design, not a ready-made permission configuration.

Test both reading and changing. A record can be visible for coordination while a particular action remains restricted. Conversely, a hidden menu does not necessarily establish that the underlying operation is forbidden.

## How can an apparently sensible role grant too much?

In an illustrative scenario, a sales coordinator receives a normal sales role plus an additional group to produce a weekly report. The report now works, but the additional permissions also expose opportunities from an unrelated team. The role summary still looks familiar to the manager approving access.

Review the complete effective membership and the specific reporting requirement. Decide whether the coordinator needs record-level detail, an appropriately limited report or a different approved role. Do not preserve broad permissions merely because removing them breaks a convenient screen.

Repeat the denied-case check after a change. A successful report proves that the task is possible; it does not prove that the permission boundary is correct.

## What changes when ownership changes?

A handover should move work without leaving unexplained access gaps or unnecessary continuing access. Check the opportunity, activities, related notes and documents through the intended roles. They may not all follow the same visibility rules.

Consider a temporary cover arrangement. Adding a substitute to a team can have broader effects than granting access to a single task. Define the start, review and end of the arrangement, then verify the result when cover ends.

Do not confuse loss of access with deletion. If the former owner no longer sees an opportunity, its history should still be available to authorised users. The record's identity and accountability should survive the handover.

## How should exceptions be handled?

Name the reason, owner and review point for elevated access. Avoid copying an administrator account's permissions to resolve a single blocked task. Use the product's supported configuration and an appropriately qualified administrator to investigate the missing permission.

Keep test evidence free of private customer information. Record fictional identifiers, expected outcomes and the configuration reviewed. This makes later regression checks repeatable without distributing screenshots of sensitive records.

## When is the role ready to approve?

A reviewer should see allowed tasks succeed, denied cases remain denied and temporary changes return to the intended state. Include direct record access, normal reports and the relevant bulk actions within the agreed scope.

This is a focused functional access review, not a penetration test or a guarantee that every custom integration enforces the same rules. External and privileged paths need separate assessment. The useful outcome is a role whose effective permissions match a documented responsibility.

*Source review: 13 December 2026. Product references identify the documented building blocks; the scenarios and acceptance methods are illustrative recommendations, not client results or live tests.*

For help turning these decisions into a workable process, see [Odoo consulting](/services/odoo-consulting/).
