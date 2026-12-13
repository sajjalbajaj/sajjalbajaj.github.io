---
layout: post
title: "HRMS Clock Imports: Identify Repeated Device Events"
date: 2027-01-10 12:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Attendances, Integration, API, Data Quality, Employees, Best Practices]
hub: hr
description: "Diagnose repeated HRMS clock events through device identity, event references and import history. Protect attendance evidence when repairing duplicates."
faqs:
  - q: "Can two clock events with the same displayed time be deleted as duplicates?"
    a: "Not from that fact alone. Compare source identifiers, device behaviour, event type and timestamp precision. Distinct events can display the same rounded time."
  - q: "What should happen when a device retransmits an event after a timeout?"
    a: "The integration should recognise the original event where reliable source identity allows it. Repeated delivery should not create additional attendance evidence automatically."
  - q: "Does this guide establish a native Odoo biometric-device connector?"
    a: "No. It defines device-import requirements and diagnostic checks. Verify the actual hardware, interface and installed connector before relying on its behaviour."
---

**Short answer:** Diagnose repeated clock events from their source identity and import history before altering attendance records. Distinguish one event delivered several times from separate employee actions that happen close together. A repair should preserve valid evidence and address the retransmission mechanism, not simply delete rows until the daily total looks plausible.

## Why can an ordinary network interruption inflate records?

Consider an illustrative time clock that records a check-in while its network connection is unstable. The import service saves the event, but the acknowledgement does not reach the device. The device sends the same event again, and the connector creates another record because it assigns a new local ID to every request.

The employee performed one action. The system has received two deliveries. Treating delivery count as attendance-event count creates an avoidable data problem.

A different case involves an employee legitimately checking out and back in within a short period. Removing one event because the times are close can destroy the very evidence needed to explain their day.

## What identity does the source actually provide?

Inspect the hardware and interface contract. A useful source event may have a device identifier, device event reference, employee mapping, event type and original timestamp. Establish which combination is stable across retransmission and whether it remains unique after device reset or replacement.

Do not assume a row number is globally unique. Two devices may both generate event 100, or one device may restart its sequence after maintenance. Timestamp precision can also differ between source records and the HRMS display.

| Evidence | Diagnostic question |
| --- | --- |
| Original device event | What did the device record? |
| Delivery attempt | How many times was that event transmitted? |
| Import decision | Was it created, recognised, rejected or left unresolved? |
| Attendance relationship | Which employee and attendance record used the evidence? |
| Repair history | What changed and on whose authority? |

Preserve these distinctions even if ordinary users see only the resulting attendance interval.

## How should duplicates be identified safely?

Start with the strongest reliable source identity. If the same stable event reference arrives again from the same source, the importer can use the agreed duplicate-handling rule. That rule should be demonstrated rather than assumed.

If reliable identity is absent, close timestamps alone may be insufficient for automatic deletion. Use a review queue with the relevant source evidence and an authorised correction route. The uncertainty belongs in the process, not hidden inside an arbitrary time-window rule.

Also verify employee mapping. A reused device badge can connect an old event to a new employee if the import uses only today's badge assignment. Keep the relevant effective mapping where the interface and policy require it.

## What is the Odoo boundary?

The [Odoo 20 Attendances documentation](https://www.odoo.com/documentation/20.0/applications/hr/attendances.html) describes check-in, check-out, attendance permissions and validation contexts. It does not establish the retransmission or duplicate-handling behaviour of a third-party clock connector.

Verify the device interface, connector and destination logic independently. A valid attendance record in the application does not prove that its imported source events were unique or correctly mapped.

The earlier [attendance correction guide](/blog/2026/12/20/hrms-attendance-resolve-missing-events-fairly/) concerns resolving missing or disputed events. This article focuses on the narrower integration failure in which one source action is delivered repeatedly.

## How would the network-interruption case be repaired?

The integration owner relates the two deliveries to the same source event. The authorised attendance reviewer determines the correction to any resulting duplicate record. The source event and repair explanation remain available for review.

The connector is then assessed so that repeated delivery of the same event produces the intended existing result or an understood duplicate outcome. Fixing the historical attendance without correcting the import behaviour leaves the same mechanism ready to repeat.

For the legitimate close-together events, the reviewer keeps both source actions and establishes the correct interval through the normal attendance process. The aim is accurate evidence, not a universal rule that removes everything within a certain number of seconds.

## What downstream records need review?

Attendance may feed reports, payroll inputs or other processes. Identify whether the erroneous record was already consumed and follow the authorised correction route for each affected output. Deleting a source row does not necessarily reverse a published report or approved payroll result.

Do not interpret a duplicate as evidence of employee misconduct without the appropriate investigation. A transmission retry is a technical event, and the employee may have had no role in it.

Limit technical logs to the information required for diagnosis. Device credentials, authentication material and unnecessary personal details should not be copied into a general support ticket to make the example easier to reproduce.

## What should acceptance testing demonstrate?

Use fictitious employees and simulated device events. Replay one stable event, lose its acknowledgement, send events out of order, reset a device sequence and create two legitimate actions with the same displayed minute.

Inspect the import ledger and the resulting attendance evidence. The same event should not produce additional attendance merely because it was delivered again, while genuinely separate events should remain distinguishable.

A successful result explains both the business record and the import decision. A plausible total without that trace is too weak to establish that the duplicate problem has been resolved.

*Official application scope reviewed on 13 December 2026. Device examples and acceptance cases are illustrative; no biometric data or live connector test was used.*
