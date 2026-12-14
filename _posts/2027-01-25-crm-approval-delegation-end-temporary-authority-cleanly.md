---
layout: post
title: "CRM Approval Delegation: End Temporary Authority Cleanly"
date: 2027-01-25 10:00:00 +0530
editorial_track: crm
tags: ["CRM", "Odoo", "Odoo 20", "Security", "Sales Management", "Automation", "Team Communication", "Best Practices"]
hub: sales
description: "End temporary CRM approval delegation cleanly. Verify expiry, pending requests and other permissions so holiday cover does not become permanent authority."
faqs:
  - q: "Does Odoo Studio support approval delegation with an end time?"
    a: "Its approval rules documentation describes delegation and an Until field, with indefinite rights if the field is left empty. Confirm the actual scope and configuration before using it."
  - q: "Does ending a delegation erase decisions made during cover?"
    a: "Not automatically, and the historical decision is a separate question from current authority. Preserve who approved what and assess any unresolved or changed request through the applicable process."
  - q: "Can a person retain approval access after a delegation ends?"
    a: "They may have authority through another role or group. Test effective permissions rather than assuming one expired delegation removes every route to approve."
---

**Short answer:** Treat temporary CRM approval delegation as a scoped authority change with an explicit end and a return review. Check effective permissions after expiry and reconcile pending requests. Holiday cover should not become permanent approval authority because an end field was left blank or another access path remained unnoticed.

## Which decision is being delegated?

Approval cover can allow a substitute to review discount exceptions or another defined action. It should not be confused with transferring account ownership, covering a customer call or receiving a notification.

Identify the relevant approval process, approver and business reason. Check whether the proposed product operation delegates one request or a wider scope. A manager asking for help with one urgent opportunity may not intend to delegate every record they can approve.

Document the expected period and how responsibility returns. The scope should be understood before changing the setting.

## What does the documented feature do?

Odoo's [Studio approval rules documentation](https://www.odoo.com/documentation/20.0/applications/studio/approval_rules.html) describes delegation by specified approvers for all records and an Until field; leaving it empty grants indefinite approval rights under that delegation. It also describes approval entries and chatter tracking.

Those details matter operationally. Do not describe the setting as a single-record delegation when its documented scope is broader. Verify the actual deployment, approval steps and any additional authority the substitute already holds.

This article concerns managing temporary authority, not changing the commercial conditions reviewed by an approval, which need their own version and scope controls.

## How does temporary cover become permanent?

In an illustrative case, an approver delegates during a week's leave and leaves the end field blank. The substitute approves the urgent requests correctly. Months later, they still receive or can perform approvals outside the original cover intention.

A return-to-work conversation may have ended the informal arrangement without changing the effective configuration. The corrective review should identify the actual delegation, other access paths and pending work before removing or amending authority through the supported process.

Do not assume all historical approvals become invalid merely because the delegation was too broad. The relevant business reviewer should assess any affected decisions with their evidence and applicable policy.

## Which states need checking at the end?

Use a return checklist:

| Item | Question at the end of cover |
| --- | --- |
| Delegation setting | Did the intended expiry or revocation take effect? |
| Other roles or groups | Can the substitute still approve through another route? |
| Pending requests | Who is now responsible for the next decision? |
| Decisions already recorded | Is the acting approver and scope explainable? |
| Notifications and reminders | Do they reach the continuing responsible person? |
| Related execution | Has an approved action occurred or is it still waiting? |

Authority to approve and authority to execute can differ. A decision made during cover may legitimately wait for another authorised person to perform the action.

## How should pending requests be transferred?

Identify the current record and its relevant conditions before returning it. A request that changed during the cover period may need another review under the applicable process. Do not silently treat an old decision as approval of every later version.

Assign one owner for unresolved requests and tell the people who depend on the outcome. An expired delegate should not become the default escalation route simply because their name remains in a message thread.

Keep the historical actor visible without granting continuing authority solely to preserve their audit presence.

## What should expiry testing demonstrate?

Use a controlled test before and after the intended boundary. Confirm the substitute's permitted and denied actions through an ordinary account, including a relevant pending request.

Also test a substitute who already has another approval role. The expected result may be continuing authority under that other role; the important point is that the team can explain why it exists.

Avoid testing by attempting a material production approval without authorisation. Use fictional records and an approved environment for the functional review.

## When is the arrangement complete?

The reviewer should see the intended period, actual effective authority, historical decisions and current owner of pending work. Record any exception needing a separate assessment.

This establishes an explainable temporary delegation lifecycle. It does not certify segregation of duties, determine the validity of every prior decision or guarantee that one expiry setting removes permissions granted elsewhere.

*Source review: 13 December 2026. Product references identify the documented building blocks; the scenarios and acceptance methods are illustrative recommendations, not client results or live tests.*

For help turning these decisions into a workable process, see [Odoo consulting](/services/odoo-consulting/).
