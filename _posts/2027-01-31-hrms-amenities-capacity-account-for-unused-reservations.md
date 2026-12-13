---
layout: post
title: "HRMS Amenities Capacity: Account for Unused Reservations"
date: 2027-01-31 12:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Employees, Reporting, ERP, Best Practices, Data Quality, Business Automation]
hub: hr
description: "Review employee amenity reservations, use and released capacity. Separate meal orders from shared-resource bookings before automating allocation rules."
faqs:
  - q: "Does a reservation establish that an employee used an amenity?"
    a: "No. Keep the reservation, any cancellation and the evidence of use distinct. Where use is not observed, report the uncertainty rather than labelling every unconfirmed booking a no show."
  - q: "Does Odoo Lunch manage every employee amenity?"
    a: "No such general capability is assumed here. Its documented meal-ordering workflow is different from reserving rooms, desks, transport or other shared resources. Verify the application needed for each use case."
  - q: "Can unused capacity always be offered to another employee?"
    a: "Not necessarily. Timing, supplier commitments, preparation requirements and access rules may limit reuse. Define when a reservation can be released and what the release actually changes."
---

**Short answer:** Manage employee amenities by distinguishing reserved capacity, confirmed use, cancellations and uncertain attendance. Decide when unused capacity can realistically be reassigned and whether an external commitment has already been made. A booking count alone cannot establish demand served, waste or a fair allocation outcome.

## Which resource is actually being allocated?

Meals, parking spaces, desks and shared facilities have different operating constraints. A released desk may become available immediately. A meal order may already have reached a supplier's preparation cutoff. Treating both as the same cancellation event can misstate what the organisation can recover.

This article concerns an HRMS operating requirement rather than a verified all-purpose amenities module. Odoo's [Lunch documentation](https://www.odoo.com/documentation/20.0/applications/hr/lunch.html) describes meal ordering and its configuration. It should not be used as evidence that every shared-resource reservation process is provided by that app.

Start with the resource, location, service period and commitment boundary. Identify who maintains the capacity and who resolves requests that cannot be met.

## What does the employee experience when the records are weak?

Consider an illustrative workplace with twenty reservable spaces for a particular service period. The system shows every space booked, but several reservations are no longer needed. Employees who could use the resource receive a rejection while the coordinator cannot determine which reservations can safely be released.

The problem may be an inconvenient cancellation route, an unclear cutoff or a missing confirmation process. It is not sufficient evidence that employees are deliberately misusing the resource.

Ask how a change in shift, work location or leave affects the reservation. Do not infer cancellation from another HR event without an agreed rule. An employee on partial leave or working at another site may still have a legitimate reason to use the amenity.

## Which states need to be recorded?

Define states according to the actual service:

| State | Meaning | Capacity consequence |
| --- | --- | --- |
| Requested | An employee asked for the resource | No commitment unless the policy says otherwise |
| Reserved | Capacity was allocated | Availability is reduced for that period |
| Cancelled before commitment | The request was withdrawn in time | Capacity may be offered again under the agreed rule |
| Cancelled after commitment | The request changed after preparation or purchase | Resource or cost recovery may be limited |
| Use confirmed | The agreed evidence of use exists | Record the supported outcome |
| Use unknown | Confirmation is absent or unreliable | Investigate without inventing attendance |

The labels do not need to match a product's default statuses. What matters is that the mapping and resulting decisions are explicit.

## What does an illustrative capacity review show?

Of twenty reserved spaces, four are cancelled while the resource can still be reassigned. Three are offered to waiting employees and accepted. One remains available but unused during the service period.

The business can explain four released reservations and three reallocated spaces. It should not report four recovered uses. Nor should it assume that every remaining original reservation was used if the process does not observe attendance.

Now apply a similar request pattern to prepared meals. If the four cancellations arrive after the supplier commitment, the administrative reservation may change without reducing the prepared quantity. The operating response needs to account for that distinction instead of copying the shared-space calculation.

## How should allocation rules be reviewed?

Define eligibility, available capacity, location constraints and the treatment of waiting requests. Explain the rules to employees and provide a route to question an apparent error.

Test a changed shift, a reservation crossing a date boundary and two requests arriving at nearly the same time. Verify that the actual system prevents allocations beyond the agreed capacity; a screen showing the correct total after the fact is not enough to demonstrate how competing requests are resolved.

Keep exception authority bounded. A coordinator may be allowed to correct a mistaken reservation without having unrestricted access to unrelated personnel information. Record the business reason for material allocation changes.

## What should notifications establish?

A confirmation should identify the resource, location, period and any relevant cancellation rule. A cancellation acknowledgement should state whether capacity was released, whether another obligation remains and where the employee can obtain help.

Do not interpret a sent notification as proof that the employee understood it. Monitor failed delivery through an owned process. If the system offers a released resource to a waiting employee, define how long that offer remains valid and what happens if no response arrives.

## Which reports are useful?

Report requested, allocated, released, reallocated and confirmed-used quantities with their definitions. Separate unsupported use assumptions from observed activity. Break down results only where the resource and review purpose justify it.

Keep the reporting proportionate. A capacity review does not automatically justify detailed employee movement tracking. Choose the minimum evidence needed and review access, retention and the intended use of personal information under the organisation's applicable requirements.

For underlying roster assumptions, see [shift and cover review](/blog/2026/12/21/hrms-rosters-validate-cover-before-publishing/), once that guide is available. For reservation outcomes in another context, read [appointments and cancellations](/blog/2026/12/08/odoo-appointments-cancellation-no-show/).

*Official Odoo 20 Lunch documentation reviewed on 12 December 2026. The capacity and meal scenarios are illustrative requirements. No reservation application, supplier order or employee-use measurement was tested.*

For help separating an amenity policy from the supporting workflow, see [Odoo consulting](/services/odoo-consulting/).
