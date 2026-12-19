---
layout: post
title: "HRMS UAT: Rehearse a Starter Who Does Not Join"
date: 2027-02-09 12:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, ERP Implementation, Employees, Activities, Security, Asset Management, Best Practices]
hub: hr
description: "Rehearse HRMS onboarding withdrawal after preparation has started. Use a cancellation test pack to reconcile tasks, issued resources and notifications."
faqs:
  - q: "Does cancelling a starter record cancel every prepared action?"
    a: "Do not assume that. Review each task, resource, notification and connected service against its actual state and authorised cancellation route."
  - q: "Are postponement and withdrawal the same test case?"
    a: "No. A postponement changes timing while some approved preparation may remain relevant. Withdrawal requires an explicit decision about what stops, remains or needs another resolution."
  - q: "Should test cancellation deactivate a real person's account?"
    a: "Use fictional identities and authorised non-production arrangements. The exercise should demonstrate requirements without performing real personnel or access changes."
---

**Short answer:** Rehearse withdrawal after onboarding preparation has begun, not only before any work exists. Inventory each pending or completed effect and define its authorised resolution. The test should show what stops automatically, what requires an owner and what cannot simply be recalled, while keeping withdrawal distinct from a deferred start.

## Why does an apparently cancelled starter still generate work?

A fictional starter's record is withdrawn two days before the planned start. HR stops the visible checklist, but an external access task remains scheduled, equipment is reserved and a welcome message is already queued.

The record can truthfully show cancelled while the surrounding process continues acting on an older instruction. A happy-path onboarding demonstration would not expose this state.

This article supplies a reversal-focused acceptance pack. The earlier [ordinary-user first-day UAT guide](/blog/2027/02/02/hrms-uat-prove-starter-results-as-ordinary-users/) establishes the normal journey; cancellation needs its own expected outcomes.

## What preconditions should the test establish?

Use a fictional person and confirm the authorised withdrawal instruction. State whether preparation is pending, executed or unknown at each destination. Do not let the facilitator quietly reset everything before the test, because that removes the condition being examined.

Keep real communications, payroll and identity services outside the exercise unless an explicitly authorised test interface is available. Record simulated destinations as simulations.

The [Odoo 20 Employees documentation](https://www.odoo.com/documentation/20.0/applications/hr/employees.html) provides an onboarding context. It does not establish a universal rollback across external services. The test must verify the actual implementation and dependencies.

## Which effects need separate resolution?

A task can be stopped before execution, while an issued resource or sent message may need a different response. Preserve that distinction in the setup.

| Prepared effect | Fictional starting state | Resolution to define |
| --- | --- | --- |
| HR follow-up | Planned | Cancel or replace with an owned closure action |
| Access work | Accepted by another team | Obtain supported destination outcome |
| Equipment | Reserved but not handed over | Release through the appropriate owner |
| Equipment variation | Already dispatched | Separate return or recovery arrangement |
| Welcome communication | Queued | Verify whether dispatch can be prevented |
| Communication variation | Already sent | Assess appropriate follow-up; no recall assumed |

The required outcome depends on the actual process and specialist requirements. These are specimen states rather than instructions to apply a particular legal or financial treatment.

## What is the inline test pack?

Complete expected results before running the exercise, then record observations without rewriting them to match the desired outcome.

| Step | Expected evidence | Actual result and reference |
| --- | --- | --- |
| W1: Authorise withdrawal | Identity, version and effective instruction clear | ______ |
| W2: Stop pending internal work | Each task has a supported final or follow-up state | ______ |
| W3: Reconcile external access | Destination-specific outcome or owned uncertainty | ______ |
| W4: Reconcile equipment | Reservation, handover and return meanings distinguished | ______ |
| W5: Inspect communication | Queued versus delivered effects identified | ______ |
| W6: Review future schedule | No obsolete instruction remains ready to act unnoticed | ______ |
| W7: Accept closure scope | Open exceptions and owners remain visible | ______ |

Odoo's [Activities documentation](https://www.odoo.com/documentation/20.0/applications/essentials/activities.html) describes record-linked follow-up tasks. It does not prove that marking one activity complete reverses related work elsewhere.

## What happens in the fictional queued-access case?

The test operator submits the authorised withdrawal through the proposed route. The observer follows the access task and establishes whether the receiving team recognises the changed instruction.

If the task remains active, record a failed or unresolved outcome at W3 and W6 as appropriate. Do not close the report with “HR record cancelled” as if that answered the destination question.

The issue owner determines the appropriate repair or process change. The [partial-update guide](/blog/2027/01/07/hrms-integrations-reconcile-partial-employee-updates/) can support that diagnosis, but the UAT report should preserve the original observed failure and the later retest separately.

## How should a deferred start differ?

Run a variation where the start is postponed rather than withdrawn. Identify which preparation remains authorised and which timing must change. A reserved resource might remain appropriate while a scheduled communication needs review.

Do not create a second independent onboarding obligation merely to record the new date without examining the old one. The history should establish which instruction is current and what happened to its predecessor.

The test must also cover withdrawal of the deferral itself if that matters to the release. Avoid treating every future date edit as a new starter while old scheduled effects remain unowned.

## What should remain in the record?

Preserve the required decision and execution history under the approved retention and privacy arrangement. Withdrawal does not automatically establish that all source records may be deleted.

Distinguish administrative closure from employee liability or asset recovery. A dispatched item can create a question needing review; this article provides no deduction or recovery authority.

A summary should state what was cancelled, what was already completed and which exceptions remain. It should not imply that an already delivered message was recalled because later dispatch has stopped.

## What establishes acceptance?

Repeat the scenario with pending and completed effects, a delayed destination response and a start-date deferral. Verify the result through ordinary roles and the actual test interfaces.

The pack is useful when every prepared effect has an explainable outcome or an owned exception. An inactive personnel record alone is insufficient evidence that the withdrawn start can no longer trigger obsolete work.

*Official Employees and Activities text reviewed on 17 December 2026 from retained December sources. Starter identities and effects are fictional; no account, message, equipment or employment record was cancelled in production.*
