---
layout: post
title: "HRMS Fleet UAT: Recheck Stale Availability"
date: 2027-02-26 13:00:00 +0530
editorial_track: hrms
tags: [HR, Fleet, Employees, ERP Implementation, Quality, Planning, Data Quality, Best Practices]
hub: hr
description: "Test fleet allocation when two users act on an old availability view. Use a sequenced UAT pack for competing requests, clear outcomes and final state."
faqs:
  - q: "Does seeing an available vehicle establish a reservation?"
    a: "No. Establish what the displayed state means and which action, if any, creates an accepted allocation. Another authorised action may change availability before submission."
  - q: "Does this article claim Odoo automatically blocks every competing vehicle request?"
    a: "No. The cited documentation describes vehicle and driver fields. Verify the installed workflow and any actual allocation or reservation controls through authorised testing."
  - q: "Should a second requester lose their original need when a vehicle is no longer available?"
    a: "The process should preserve a clear outcome for that request, such as a pending alternative or an owned review. Do not imply allocation where it was not confirmed."
---

**Short answer:** Include an interleaved fleet UAT scenario in which two ordinary users see the same availability before one acts. Establish which step commits an allocation, then check how the later action is handled and explained. The final records and employee messages must describe the same supported outcome without making incompatible promises about one vehicle.

## Why can a sequential demonstration miss the problem?

A fictional tester opens a vehicle view, submits a request and observes the expected outcome. A second tester repeats the exercise after resetting the fixture. Both individual runs look satisfactory.

In actual shared use, two people may inspect the vehicle before either action completes. A page that was correct when opened can become stale. Independent reset-based runs have not exercised that ordering.

This is a proposed functional acceptance scenario. It does not claim a known product defect, live incident or verified reservation mechanism.

## What must be agreed before the scenario runs?

Identify the business commitment point. A request record, a future-driver entry, an approval and a physical handover may have different meanings. The test cannot classify a competing action correctly until the intended outcome is clear.

| Question | Required agreement |
| --- | --- |
| What does available mean? | Suitable for consideration, or available for an immediate confirmed allocation? |
| What action commits the outcome? | Specific accepted workflow step |
| Who may perform it? | Intended ordinary authority |
| What should a later competing action do? | Reject, remain pending or obtain another agreed outcome |
| Which records and messages prove the result? | Final state and requester-visible meaning |

If the intended workflow allows several pending requests, that is not automatically a conflict. The issue is whether it makes incompatible confirmed commitments or loses an unresolved request.

## What does the source documentation say?

The [Odoo 20 Fleet vehicle reference](https://www.odoo.com/documentation/20.0/applications/hr/fleet/new_vehicle.html) distinguishes Driver and Future Driver. It describes Apply New Driver as changing the current assignment and recording driver history. Available From identifies when a vehicle becomes available, with a blank value described as immediate availability.

The reference does not establish every possible custom reservation or competing-submission control. Verify the installed workflow rather than assuming these fields provide an atomic booking service.

The [current/future-driver guide](/blog/2027/02/12/hrms-fleet-changes-reconcile-current-and-future-drivers/) covers relationship transitions. This UAT pack adds ordering: what happens when another action occurs after a user read the state.

## Which sequenced test pack can be used?

Prepare fictional actors A and B, a permitted vehicle fixture and an agreed starting state. Record the actual observation at each step:

| Step | Actor/action | Expected business meaning | Observed record/message | Evidence reference |
| --- | --- | --- | --- | --- |
| 1 | A opens availability | ______ | ______ | ______ |
| 2 | B opens the same starting view | ______ | ______ | ______ |
| 3 | A performs the commitment step | ______ | ______ | ______ |
| 4 | B acts from the earlier view | ______ | ______ | ______ |
| 5 | Both refresh and inspect status | ______ | ______ | ______ |
| 6 | Reviewer reconciles final state | ______ | ______ | ______ |

Keep the ordering explicit. Merely recording two submissions with similar timestamps may not show whether both users actually acted from the earlier state.

## How should the fictional result be interpreted?

Suppose A receives the accepted allocation and B remains a pending request. That may satisfy the intended rule if B is told clearly that no vehicle has been confirmed and the next review is owned.

Suppose both receive an unconditional confirmation for an exclusive period. The reviewer should investigate whether the observed result violates the agreed allocation requirement. Do not silently reinterpret confirmed as requested after seeing the evidence.

If neither action actually commits an allocation, the test has exercised intake rather than commitment. Adjust the scenario description and run the relevant authorised decision step separately.

## Which variations matter?

Reverse the acting order, change the requested periods and include an availability change made by a fleet operator between the employee's view and later action. Choose variations because they challenge a material rule, not to manufacture a large test count.

Rehearse refresh and retry behaviour without assuming that a repeated action is safe. The observed workflow should make it possible to distinguish an existing request from a new intention.

Use controlled test records. Do not change actual driver assignments or reserve live assets merely to demonstrate a hypothetical condition.

## What should acceptance evidence contain?

Retain the starting fixture, intended roles, action sequence and final state of both requests and the vehicle. Include the meaning communicated to each actor, since an internal pending state does not repair an employee-facing promise of confirmation.

Record blocked steps and scope limitations. A manual rehearsal can establish a selected ordering; it does not prove every possible timing or implementation property.

The test is useful when reviewers can explain which commitment occurred, what happened to the competing need and why the resulting records agree. Two individually successful demonstrations cannot establish that shared use behaves coherently.

*Fleet text re-read on 19 December 2026 from the retained 15 December cache. All actors and outcomes are fictional; no concurrent production test, native locking guarantee or vehicle allocation is asserted.*
