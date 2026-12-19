---
layout: post
title: "HRMS Car Requests: Stop Asking for Internal Data"
date: 2027-02-19 12:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Fleet, Employees, Employee Experience, Data Quality, Planning, Best Practices]
hub: hr
description: "Review car-request forms for information employees cannot supply. Use a field-ownership worksheet to separate request details from allocation decisions."
faqs:
  - q: "Should a missing internal fleet reference block every employee request?"
    a: "Only if the approved process genuinely requires it from that person. Establish who owns the information and whether intake can proceed while it is obtained through another route."
  - q: "Does a complete request mean a vehicle is allocated?"
    a: "No. Intake completeness, eligibility review, priority and actual allocation are separate outcomes. Make that distinction clear to the employee."
  - q: "Are Odoo's salary-configurator car choices available universally?"
    a: "The cited Odoo 20 reference limits particular vehicle-choice settings to Belgian payroll localisation. Verify the actual implementation rather than assuming equivalent forms everywhere."
---

**Short answer:** Check whether every required item on a car-request form is something the employee can reasonably know and is authorised to provide. Assign internal references and allocation decisions to their proper owners. Missing internal data should produce an owned next step, not force an employee to invent a value just to submit a legitimate need.

## Why does the incomplete form persist despite repeated reminders?

A fictional employee requests a vehicle under an existing arrangement. The form requires a fleet category code and a proposed vehicle reference. The employee has no access to the fleet register and cannot know which suitable asset will become available.

Each reminder asks them to complete the same fields. The process appears to have an unresponsive requester, but the information dependency belongs to the organisation.

This article focuses on field ownership at intake. The [vehicle-queue guide](/blog/2027/02/05/hrms-vehicle-queues-explain-who-gets-the-next-car/) owns priority, while the [vehicle-request guide](/blog/2027/01/08/hrms-vehicle-requests-confirm-driver-and-availability/) owns allocation readiness.

## Which information belongs with the employee?

Establish what facts the employee can supply about the need and period. Separate them from policy interpretations, internal codes and decisions about suitable supply.

| Information category | Appropriate ownership question |
| --- | --- |
| Requested need and dates | What can the employee state directly? |
| Applicable arrangement | Which authorised owner establishes its basis? |
| Fleet reference | Who maintains the asset register? |
| Eligibility or exception | Who may decide it? |
| Suitable supply | Who assesses available resources? |
| Completion explanation | Who tells the employee what remains pending? |

Do not remove a necessary fact merely because it is inconvenient. Instead, establish a supported way to obtain it from the correct source.

## What source boundary should the design respect?

The [Odoo 20 vehicle documentation](https://www.odoo.com/documentation/20.0/applications/hr/fleet/new_vehicle.html) describes vehicle and driver records. It explicitly scopes certain salary-configurator choice settings to Belgian payroll localisation.

That does not establish that a particular generic HRMS car-request form is native, appropriate for another jurisdiction or capable of every intake route proposed here. Verify the actual product, localisation and installed workflow.

The field review is an operational design exercise. It does not prescribe employee eligibility, a vehicle benefit or an entitlement to a particular asset.

## Which field-ownership worksheet can be used?

Walk through the current form with a fictional employee task and complete one row per required item:

| Field | Employee can know? | Authoritative source/owner | Needed at intake or later? | Missing-data route |
| --- | --- | --- | --- | --- |
| Need/purpose | ______ | ______ | ______ | ______ |
| Requested period | ______ | ______ | ______ | ______ |
| Internal fleet category | ______ | ______ | ______ | ______ |
| Candidate asset reference | ______ | ______ | ______ | ______ |
| Exception decision | ______ | ______ | ______ | ______ |

Add any actual form fields to the worksheet. The examples deliberately include information that might belong to different participants; they are not a recommended mandatory field list.

## What happens in the unavailable-code example?

The process owner determines whether the internal category is necessary before intake or can be added by fleet during review. The data owner supplies an appropriate route rather than asking the employee to guess.

The employee-facing message identifies what they still need to provide, if anything, and which internal action is pending. A record can be received for review without implying eligibility or allocation is already accepted.

If the platform cannot support the required staged collection, record that limitation and assess supported alternatives. Do not describe an untested optional-field workaround as an accepted design.

## How should missing-information messages be written?

Name the actual unresolved fact and who should obtain it. A message saying “fleet will add the internal reference after reviewing your stated need” describes a different responsibility from “you must choose a vehicle now”.

Keep policy decisions separate from data completion. An employee should not be asked to select an approved exception value as though it were a personal fact.

Use the [request-menu intent guide](/blog/2027/02/17/hrms-request-menus-separate-advice-from-transactions/) when the employee may only be asking how the arrangement works. A general enquiry should not become an allocation transaction accidentally.

## Which cases should be rehearsed?

Use fictional requests with a known internal reference, an unknown reference, a changed requested period and a case requiring an authorised exception. Include an employee who cannot view the fleet system.

Observe whether the person can submit appropriate information and understand the next step without access to confidential records. Making the entire fleet register visible is not automatically a proportionate solution to one missing code.

Check that later internal completion preserves the original request and the decision history. Adding a reference should not silently convert requested dates into confirmed allocation dates.

## What establishes readiness?

Have the employee-service and fleet owners agree who supplies each fact and verify the intended route through ordinary test roles. Record what happens if the internal source is unavailable.

The form is useful when it collects a clear need and directs each dependency to the right owner. A technically complete submission is insufficient if the employee reached it by inventing internal data or misunderstanding what the organisation had decided.

*Exact Fleet text re-read on 19 December 2026 from the retained 15 December cache. Fields and requests are fictional; no form, allocation or employee-benefit decision was changed.*
