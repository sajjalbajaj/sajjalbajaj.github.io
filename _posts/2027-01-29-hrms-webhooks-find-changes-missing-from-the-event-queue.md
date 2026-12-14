---
layout: post
title: "HRMS Webhooks: Find Changes Missing From the Event Queue"
date: 2027-01-29 12:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, API, Integration, Automation, Data Quality, Security, Best Practices]
hub: hr
description: "Find HR changes that never reached the integration queue. Compare expected source changes with recorded events and investigate silent gaps before recovery."
faqs:
  - q: "Does an empty error queue establish that every HR change was delivered?"
    a: "No. A change that never produced or delivered an event may create no error in the destination queue. Compare the expected source changes with the integration's recorded coverage."
  - q: "Should every missing event be replayed immediately?"
    a: "First check whether another route already applied the change, whether a later authorised version supersedes it and whether the original trigger should have included it. Recovery should target the supported current outcome."
  - q: "Is this a claim that Odoo Studio provides a complete event ledger?"
    a: "No. The Studio documentation describes configurable webhook actions, not a universal record of every HR change that should reach every destination. Establish the actual trigger and reconciliation design."
---

**Short answer:** Check for missing HR events by comparing the changes that should have generated integration work with the events actually recorded. An empty failure queue cannot reveal an event that never arrived. Establish the trigger's scope and the source interval covered, then investigate gaps before authorising recovery.

## How can a healthy dashboard conceal an incomplete transfer?

In an illustrative organisation, a connector reports that all received employee updates have processed successfully. One manager change never appeared in the queue because a source-side rule did not cover the route used to make it. The destination still shows the previous manager.

There is no failed message to retry. Checking the error queue again produces the same reassuring result. The missing comparison is between expected source changes and received integration events.

This guide concerns detecting absent work. The earlier [partial employee update guide](/blog/2027/01/07/hrms-integrations-reconcile-partial-employee-updates/) covers a known event that reached some destinations but not others.

## What counts as a change that should have produced an event?

Define the source operation, relevant fields and conditions. Does the trigger cover manual changes, imports, effective-dated transitions and approved workflow actions? Does it fire when the change is recorded or when it becomes effective?

Do not assume that every edit should produce the same message. A corrected spelling might not belong in a payroll destination, while a changed employing entity might require a separate approved process. The expectation must come from the integration contract.

Odoo's [Studio webhook documentation](https://www.odoo.com/documentation/20.0/studio/automated_actions/webhooks.html) describes configurable incoming webhooks and links to outgoing automation. It does not establish that every personnel change is automatically captured or that each destination has received it.

## How should coverage be compared?

Use an authorised source of expected changes and a defined interval. Compare it with the integration's recorded event identities, allowing for documented processing timing.

| Comparison element | Question to resolve |
| --- | --- |
| Source scope | Which approved changes should be included? |
| Interval | What start, end and effective dates were reviewed? |
| Source identity | Which particular change or version is expected? |
| Event identity | Which recorded event represents it? |
| Exclusion | Why was an apparent gap deliberately omitted? |
| Unknown | What evidence is still needed? |

The underlying records may be a change history, approved workflow register or a purpose-built integration journal. Verify the available evidence in the actual system. A current employee snapshot alone may not reveal a change that occurred and was later reversed.

## What can cause an apparent gap besides delivery failure?

First check time boundaries. A change recorded before midnight but effective next week may sit outside one report's interval and inside another's. Compare the same event definition rather than merely matching dates displayed in different screens.

Then check filters and population. A source report may include contractors or another company that the connector deliberately excludes. An exclusion should be documented and consistent with the approved purpose, not invented after a discrepancy appears.

Finally, check alternative routes. A controlled manual correction or another connector may already have established the destination state. Absence of one expected event does not prove the destination is wrong, just as a matching current value does not prove the intended delivery path worked.

## What should happen in the manager-change example?

The integration owner confirms that the approved manager change fell within the connector's scope. They identify the missing event and inspect the destination's current supported state. If no later change supersedes it, they arrange the authorised recovery.

They also correct the trigger coverage through the normal change process and test the previously missed route. Repairing that employee alone would leave the source-side gap ready to affect the next change.

If the employee has since transferred again, the response should establish the current authorised manager. Replaying an older change simply to fill a historical ledger can make today's destination wrong.

## How often should this reconciliation run?

Choose a frequency based on the consequences and the event flow. Access changes, payroll inputs and directory presentation may have different timing needs. This article does not prescribe a universal interval or create a monitoring automation.

Report the coverage achieved and unresolved gaps, not only the percentage of received messages processed. Give the review an accountable owner and a route for handling changes whose source evidence is incomplete.

Keep the comparison proportionate to its purpose. A reconciliation journal needs identifiers and status evidence, not an unrestricted duplicate of every personnel field.

## What should the acceptance exercise prove?

Use fictional changes made through a normal form, approved workflow and import route. Deliberately omit one event in the test setup and establish that the reconciliation detects it even when the error queue is empty.

Include an intentional exclusion, a future-effective change and a superseded version. The expected result is an explainable coverage statement and a controlled response to a real gap. That provides evidence beyond the technical health of messages that happened to arrive.

*Official webhook scope reviewed on 13 December 2026. The missing-event case and comparison method are illustrative; no personnel records or live connector were changed.*
