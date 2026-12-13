---
layout: post
title: "HRMS Delegation: End Temporary Authority on Time"
date: 2027-01-11 13:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Studio, Security, Employees, Activities, Automation, Best Practices]
hub: hr
description: "Review HRMS approval delegation through scope, dates and outstanding actions. Verify that temporary cover ends without leaving hidden approval authority."
faqs:
  - q: "Is assigning an activity the same as delegating approval authority?"
    a: "No. An activity can ask someone to act without granting the permissions needed to approve. Authority and task ownership need separate evidence."
  - q: "Should a delegate retain access until every old task is finished?"
    a: "Not automatically. Define how outstanding work is reassigned when the authorised delegation ends. An unfinished activity should not silently extend temporary authority."
  - q: "Does removing a delegated approval undo decisions already made?"
    a: "Do not assume that. Preserve the decisions taken during the valid period and review any required revocation or correction through its own authorised process."
---

**Short answer:** Define approval delegation by its authorised scope, start, end and permitted actions, then verify that the temporary authority actually ends. Review outstanding work separately from permissions. A substitute's unfinished activity should not extend their authority, and ending cover should not erase the decisions they legitimately made while it was active.

## Why does temporary cover become permanent access?

In an illustrative leave period, a manager delegates expense approvals to a colleague. The colleague handles the queue successfully. After the manager returns, a few old activities remain assigned to the substitute, and their delegated authority is never removed.

Weeks later, the substitute can still approve new requests. The team believed cover had ended because the leave calendar showed the manager back at work. The permission configuration had a different lifecycle.

This is a scope-and-expiry problem rather than a question of whether the substitute acted responsibly. The process needs an explicit relationship between the cover arrangement and the authority it grants.

## What should the delegation decision contain?

Identify who may delegate, who may receive authority and which actions are included. Distinguish the covered business process from broad application access.

| Delegation element | Required clarification |
| --- | --- |
| Principal and delegate | Whose authority is being used, and by whom? |
| Scope | Which actions, records or organisational context are covered? |
| Effective period | When does authority begin and end? |
| Limits | Which conditions or separate approvals still apply? |
| Outstanding work | Who owns unresolved items at the end? |
| Evidence | How are delegated decisions identified afterwards? |

A delegation should not accidentally bypass separation-of-duties requirements. If the substitute also raised a request, the organisation needs to review the resulting conflict under its approved process.

## What does Odoo Studio explicitly document?

The [Odoo 20 Studio approval-rule documentation](https://www.odoo.com/documentation/20.0/applications/studio/approval_rules.html) describes delegated approval rights for users specified as approvers. Its described delegation applies to all records and includes an “Until” value; leaving that value empty means the delegation is indefinite.

Those details matter. A user intending to cover only a small queue should not assume the documented delegation is limited to those visible records. Likewise, a blank end value is not equivalent to “until the manager returns”.

Verify the installed rule and any custom changes before relying on these behaviours. This article does not claim that every HR approval uses Studio or that delegation automatically grants all underlying access required to perform an action.

## How should authority and activities be reconciled?

List the permissions or delegation settings that make approval possible, separately from the activities that direct work. Assigning a task can leave someone unable to approve; granting authority can leave them able to approve records that were never assigned.

At the start of cover, verify both the intended queue and the permitted actions through an ordinary delegate account. Check representative records outside the intended scope as well. A successful approval is only half the test; inappropriate approval should also remain unavailable.

The earlier [changed-request approval guide](/blog/2026/12/21/hrms-approvals-recheck-a-changed-request/) addresses another authority boundary: an approval for an earlier version should not silently govern a materially changed request.

## What should happen when cover ends?

The authorised owner confirms the end condition and removes or expires the relevant authority through the approved route. They then review outstanding activities and reassign work to the appropriate owner. These are related tasks, not one action assumed to accomplish both.

Preserve the history of decisions made during valid cover. An approval should remain attributable to the actual decision-maker and relevant authority, rather than being rewritten under the returning manager's name.

If cover is extended, record the authorised extension explicitly. Do not make a delegation indefinite merely to avoid updating a date. If the arrangement is cancelled early, verify the earlier end in the actual application rather than relying on a calendar edit.

## What changes in the expense-approval example?

The team identifies the active delegation and the activities still assigned to the substitute. The approval owner ends the authority and transfers unresolved requests through the agreed process.

A normal-user check confirms that the substitute can no longer approve new covered requests unless they hold a separate legitimate role. Existing decisions remain visible as decisions made during valid cover. Any overlapping standing role is reviewed separately so that the expiry test does not produce a false conclusion.

An unresolved request does not disappear. It has a new owner and retains its history, allowing the returning manager to understand what has and has not been decided.

## What should acceptance testing cover?

Use fictional requests before, during and after the cover period. Include an empty end date, early cancellation, authorised extension, an out-of-scope record and an outstanding activity after expiry.

Inspect both authority and task ownership. Where the application cannot enforce the desired record-level scope, document the limitation and obtain an appropriate design decision rather than claiming a narrower permission than the implementation provides.

The process is ready when temporary cover can start and end predictably, while every decision remains attributable and unresolved work remains owned. A manager's return date alone cannot establish that outcome.

*Official approval documentation reviewed on 13 December 2026. Examples are illustrative workflow requirements, not a completed access test or a legal delegation opinion.*
