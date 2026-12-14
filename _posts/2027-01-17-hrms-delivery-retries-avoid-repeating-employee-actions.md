---
layout: post
title: "HRMS Delivery Retries: Avoid Repeating Employee Actions"
date: 2027-01-17 13:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Email, Automation, Activities, Integration, Employees, Best Practices]
hub: hr
description: "Separate HRMS message retries from employee task creation. Preserve one action identity and check status before resending a reminder or reopening work."
faqs:
  - q: "Should retrying a failed reminder create another employee task?"
    a: "No, unless a separate business event genuinely requires a new action. A transport retry should remain connected to the original action and its current state."
  - q: "Can a queued reminder become stale before it is delivered?"
    a: "Yes. The employee may complete the task or the request may be withdrawn. Check the current authorised state before sending and when the recipient follows the link."
  - q: "Does successful delivery establish that the employee acted?"
    a: "No. Delivery evidence concerns communication. Completion must follow the action's defined evidence and authorised workflow."
---

**Short answer:** Keep the identity and lifecycle of an employee action separate from the messages used to notify people about it. Retrying delivery should not create another task, reopen completed work or restore a withdrawn request. Check the current action before resending and when a link is used, because queued messages can outlive the work they describe.

## How does a harmless retry create duplicate work?

Consider an illustrative onboarding task asking an employee to confirm emergency-contact details. The email service times out after accepting the reminder. The HRMS retries by running the entire workflow again, which creates a second task and a new link.

The employee completes the first task. The second reminder then arrives and says the action is overdue. Two messages now point to two records representing one intended obligation.

The transport failure exposed a boundary problem: task creation and message delivery were treated as one repeatable action.

## Which identities should be preserved?

Establish one stable reference for the business action and separate references for delivery attempts. A message can be sent through email and push, or retried several times, while still referring to one task.

| Record | What it represents |
| --- | --- |
| Business event | Why the employee action was required |
| Action record | What must be done and by whom |
| Message | The content prepared to communicate that action |
| Delivery attempt | A specific transport attempt and its evidence |
| Completion | The authorised outcome of the action itself |

A new delivery reference should not automatically mean a new business obligation. Conversely, a genuinely new requirement should not be hidden as a retry of an old action merely to avoid creating another record.

## How should uncertain delivery be handled?

A timeout may mean the service did not receive the request, or that it accepted the request but the response was lost. Record the uncertainty and use the provider's supported mechanisms and the integration design to decide what can be retried safely.

Amazon SES's [event-publishing documentation](https://docs.aws.amazon.com/ses/latest/dg/monitor-using-event-publishing.html) distinguishes sending-related events such as delivery, bounce and delay. These are useful transport signals, not evidence that the employee completed the HR action.

This article does not claim every provider supplies identical states or that a notification retry function is a named native Odoo HR feature. Verify the actual interface and configured event collection.

## What should happen before a queued reminder is sent?

Check whether the action still exists, remains applicable and is incomplete. Also check the intended recipient and scope. The employee may have transferred roles, the request may have been withdrawn or an authorised reviewer may have granted an exception.

Do not rely solely on the state captured when the message entered the queue. A long delay can make its wording or deadline misleading. The design should define whether to cancel, refresh or replace that communication through an authorised process.

The earlier [notification-centre guide](/blog/2026/12/24/hrms-notification-centres-make-pending-actions-clear/) addresses presenting pending work. A retry must not make that work appear newly pending after it was legitimately resolved.

## What happens in the onboarding example?

The team traces both reminders to the same original requirement. The authorised owner resolves the duplicated task representation without pretending the employee failed to complete their obligation.

The revised design retries the communication against the existing action. Before sending, it checks the action's current state. If the employee already completed it, the overdue reminder is not treated as a reason to reopen the work.

A repeated click also follows the action's current authorised state. The link should not create a new confirmation record or expose an obsolete editable form simply because it came from an earlier message.

## How should repeated messages differ from repeated actions?

Sometimes another reminder is justified even when the action identity stays the same. The message history should show its reason and timing without inflating the count of employee obligations.

A task report should count actions, while a delivery report can count attempts. Joining the two without that distinction can make one employee look repeatedly non-compliant because the service retried several emails.

For the broader event-to-action problem, see [preventing one HRMS event from creating duplicate actions](/blog/2026/12/24/hrms-automation-stop-one-event-creating-two-actions/). This follow-up focuses on transport recovery after the action already exists.

## What should acceptance testing demonstrate?

Use fictitious tasks and a controlled message service. Simulate a lost acknowledgement, delivery delay, repeated callback, task completion before retry and request withdrawal while a message is queued.

Inspect the action count, message-attempt history and recipient experience separately. One business requirement should remain one action unless an authorised new event changes it. A transport problem should not alter the employee's recorded completion.

Also test an old link after a role or access change. The application must apply current authorisation rather than treating possession of a notification as indefinite permission.

The process is ready when communication can recover without changing the underlying obligation accidentally. Reliable delivery matters, but it should serve the HR workflow rather than repeatedly recreate it.

*Official transport documentation reviewed on 13 December 2026. Scenarios are illustrative; no production message was sent or installed retry mechanism tested.*
