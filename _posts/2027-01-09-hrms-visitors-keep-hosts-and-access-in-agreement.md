---
layout: post
title: "HRMS Visitors: Keep Hosts and Access in Agreement"
date: 2027-01-09 13:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Frontdesk, Visitor Management, Security, Privacy, Employees, Operations]
hub: hr
description: "Review HRMS visitor arrivals through the host, location and authorised access. Give reception an owned fallback when a notification misses the host."
faqs:
  - q: "Does a visitor checking in establish permission to enter the workplace?"
    a: "No. Check-in records arrival information. Access permission, identity checks and escort requirements follow the organisation's approved site process."
  - q: "Does a sent host notification prove the visitor has been received?"
    a: "No. It establishes a communication attempt, not host availability or acknowledgement. Define the reception fallback when the intended host does not respond."
  - q: "Should every visitor be able to browse all employee names?"
    a: "Review the intended host-selection audience and privacy implications. Configure the relevant list and assisted route according to the site's needs rather than exposing a broad directory by default."
---

**Short answer:** Connect visitor arrival to an available host, the correct location and an authorised access decision. Keep check-in, notification and admission distinct. Reception needs a clear fallback when the host cannot be reached, so a visitor is not left waiting or admitted solely because the kiosk accepted their details.

## What can go wrong at an otherwise working kiosk?

In an illustrative workplace, a consultant arrives for a meeting at the main office. The kiosk accepts their details and sends a message to the selected employee. That host is working at another site and has not seen the notification. Reception assumes the visitor has been collected because check-in succeeded.

The system has recorded the arrival accurately. The operational handover failed. A successful message job did not establish that an available host accepted responsibility.

Another visitor selects an employee with a similar name and reaches the wrong department. The process needs a way to resolve that mismatch without exposing unnecessary employee or visitor information.

## What does check-in actually establish?

Check-in records the information and event supported by the configured route. It may indicate that someone entered a name at a kiosk. It does not automatically verify identity, meeting purpose or access permission.

The site should define what reception or another authorised role must establish before admission. Requirements can differ by location and visitor purpose; they need the appropriate security and specialist review.

| Step | Operational distinction |
| --- | --- |
| Expected visit | A meeting or visit is anticipated |
| Arrival recorded | The check-in route captured an arrival |
| Host contacted | A notification or other contact attempt occurred |
| Responsibility accepted | The host or authorised substitute takes the next action |
| Admission authorised | The site's required access decision is supported |

Do not use a single “arrived” label as proof that all five happened.

## How does Odoo Frontdesk fit the process?

The [Odoo 20 Frontdesk documentation](https://www.odoo.com/documentation/20.0/applications/hr/frontdesk.html) describes stations, visitor check-in, host selection and notifications. It explains that host selection can be restricted to selected employees, and that station responsibles receive notifications when visitors check in.

This verifies relevant configuration points. It does not establish physical access enforcement, identity verification or guaranteed host response. A kiosk and a door-access system may be separate services with different responsibilities.

Review the actual station, company and host configuration rather than assuming the main-office setup fits every site. A visitor at the wrong location needs an appropriate assisted process, not a notification sent confidently to an unavailable person.

## What fallback should reception have?

Define who owns an unattended arrival and how they obtain a decision. The fallback might involve an authorised reception role, host substitute or site contact. It should not depend on guessing another employee from a public directory.

The response should reflect the purpose and site process. Some visitors can wait in a designated area; others may need a rescheduled meeting or another approved arrangement. This guide does not prescribe a universal waiting time or security protocol.

Record the handover sufficiently to explain the outcome. A host acknowledgement or reception decision should be distinguishable from the original notification. The organisation should know which arrivals still need attention.

For the communication evidence itself, see [proving more than a sent notification](/blog/2026/12/17/hrms-notifications-prove-more-than-a-sent-status/).

## What changes in the wrong-site example?

Reception sees that the arrival has no accepted host handover. The responsible site contact confirms the meeting location and contacts the host through the approved route. They agree the appropriate next step without treating the kiosk confirmation as permission to enter.

If another employee receives the visitor, the handover reflects that actual person. The original host field should not remain the only evidence of who took responsibility.

The similar-name case is handled through an assisted correction. The visitor should not need access to private employee details to establish the right host, and staff should avoid disclosing other visitors' meeting information while resolving it.

## What information is necessary at the kiosk?

Collect only information justified by the visit process and applicable requirements. An email address or telephone number may be useful for one arrangement but unnecessary for another. Do not collect additional details merely because a field is available.

The Frontdesk documentation describes privacy-notice fields. Writing a notice is one part of the process; the organisation must also verify that its actual storage, access and retention practices match the stated arrangement.

A shared kiosk needs review for what the next visitor can see. Check confirmation screens, browser navigation and any accessible lists. A well-designed form should not expose prior arrivals or internal database access.

## What should an arrival test demonstrate?

Use fictitious visitors at the intended stations. Include a reachable host, unavailable host, wrong location, similarly named host and a visitor needing assisted check-in. Check both the kiosk and the staff workflow.

Inspect the arrival record, contact attempt and accepted handover separately. Confirm that the responsible role can identify unresolved arrivals without giving ordinary visitors access to the list.

The practical outcome is a reception process that knows who needs attention and who has responsibility. A completed form is useful evidence of arrival, but the human handover and access decision still need to be supported.

*Official Frontdesk documentation reviewed on 13 December 2026. Scenarios are illustrative and do not establish a security certification, identity check or physical-access integration.*
