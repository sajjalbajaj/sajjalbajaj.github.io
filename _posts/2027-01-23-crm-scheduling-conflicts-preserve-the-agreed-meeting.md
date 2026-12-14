---
layout: post
title: "CRM Scheduling Conflicts: Preserve the Agreed Meeting"
date: 2027-01-23 11:00:00 +0530
editorial_track: crm
tags: ["CRM", "Odoo", "Odoo 20", "Calendar", "Scheduling", "Integration", "Customer Management", "Best Practices"]
hub: sales
description: "Resolve CRM scheduling conflicts without losing the agreed meeting. Reconcile event identity, notifications and calendar state before recreating work."
faqs:
  - q: "Should a duplicated CRM meeting simply be deleted and recreated?"
    a: "First establish which event represents the agreement and what notifications the operation will send. Deletion and recreation can affect attendees and create further confusion."
  - q: "Can an Odoo Google Calendar change send customer notifications?"
    a: "Yes. Its documentation describes invitation and cancellation effects for specific event operations. Test with designated accounts before changing production synchronisation or resetting events."
  - q: "Does an event on two calendars necessarily mean two meetings?"
    a: "No. They may be linked representations of one event or independent duplicates. Compare supported event references, organiser, attendees and agreed timing."
---

**Short answer:** Resolve scheduling conflicts by identifying the event representing the agreed meeting and checking the effect of any correction on attendees. Preserve the meeting's purpose and authoritative time before deleting, recreating or resetting calendar data. Two screens showing similar events do not necessarily represent two independent customer appointments.

## What exactly is inconsistent?

A meeting can have a different displayed time, organiser, attendee list or status across calendars. A duplicated event can be one synchronised meeting shown in several views or two separately created invitations.

Start with the customer agreement and supported event references. Compare the organiser, start and end time, timezone, attendees and latest accepted change. A matching title is useful context but not a reliable identity rule.

The earlier [timezone scheduling guide](/blog/2026/12/25/crm-scheduling-test-time-zones-and-calendar-changes/) addresses local time interpretation. Here the focus is event identity and correction side effects when the calendars disagree.

## What notifications can the integration send?

Odoo's [Google Calendar synchronisation guidance](https://www.odoo.com/documentation/20.0/applications/productivity/calendar/google.html) describes invitations and cancellations associated with creating, deleting or changing attendees, and recommends testing with a separate database and test email. It also documents reset options that can affect existing events.

These effects make a casual reset or delete-and-recreate approach risky for the customer conversation. Review the actual operation and use a controlled test before applying a repair in production. This article does not instruct the reader to run a reset.

## How can a well-intended repair make the conflict worse?

In an illustrative case, a customer agrees to move a demonstration from Tuesday to Wednesday. The salesperson updates one calendar, while a colleague creates another Wednesday event because the first change has not appeared in CRM. The customer now has an old Tuesday invitation and two Wednesday invitations.

Deleting the wrong event can send a cancellation for the meeting the customer intended to attend. Recreating it again can add another invitation without resolving which organiser controls the appointment.

The repair should identify the valid event, reconcile the current agreement and retire any unintended duplicates through the supported process. The customer may need a clear explanation of the final applicable invitation.

## Which evidence should guide the correction?

Use a concise comparison:

| Item | Review question |
| --- | --- |
| Event identity | Linked representation or independently created duplicate? |
| Organiser | Which account can legitimately update the event? |
| Customer agreement | Which time and participants were accepted? |
| Latest change | Was it sent, received and reflected where expected? |
| Notification effect | What will the proposed repair tell attendees? |
| CRM activity | Does the associated task describe the same meeting? |

Do not use calendar presence as proof of attendance or successful completion. The scheduling state and later meeting outcome remain separate facts.

## What happens while the state is uncertain?

Assign one person to coordinate the correction. Pause additional manual recreations through the agreed operating process while the responsible technical owner inspects the synchronisation.

If a meeting is imminent, communicate the agreed practical details through an appropriate route rather than letting competing invitations decide the outcome. Record the clarification so another colleague does not attempt a conflicting repair.

Avoid changing credentials or clearing broad sets of events simply because a single meeting looks wrong. Diagnose the scope first.

## How should the corrected event be checked?

Inspect the event as the organiser and an appropriate designated attendee in the test environment, then follow the supported production process. Confirm the current time, participant list and resulting notifications.

Reconcile the linked CRM activity and any preparation tasks. A corrected calendar invitation can still leave an obsolete reminder or a salesperson preparing for the wrong scope.

Keep the reason for the correction and relevant references. Do not preserve unnecessary private attendee data in a broad incident report.

## What evidence accepts the design?

Test a normal reschedule, a separately created duplicate, an attendee change and a temporarily disconnected calendar. Verify both the visible event state and the messages sent to participants.

The result should establish one understandable meeting agreement and a controlled correction route. It does not guarantee universal calendar consistency, automatic duplicate merging or that every reset option is appropriate for the deployment.

*Source review: 13 December 2026. Product references identify the documented building blocks; the scenarios and acceptance methods are illustrative recommendations, not client results or live tests.*

For help turning these decisions into a workable process, see [Odoo consulting](/services/odoo-consulting/).
