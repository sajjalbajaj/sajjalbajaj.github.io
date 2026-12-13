---
layout: post
title: "HRMS Referrals: Review Rewards After a Hiring Correction"
date: 2027-01-08 12:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Referrals, Recruitment, Employees, Accounting, Data Quality, Best Practices]
hub: hr
description: "Review referral rewards after a qualifying hiring event is corrected. Preserve points, redemption and authorised adjustments without automatic recovery."
faqs:
  - q: "Should correcting a hiring stage automatically deduct a redeemed reward?"
    a: "No. First establish the applicable programme, what was already credited or fulfilled and what correction is authorised. A recruitment edit is not automatic authority to recover value."
  - q: "Why preserve the original points transaction if the hiring event was wrong?"
    a: "It explains what the system did at the time and what the employee may already have relied on. A linked authorised correction is more informative than silently rewriting history."
  - q: "Can a referral reward be recovered through payroll?"
    a: "This guide makes no such assumption. Any recovery or adjustment needs the appropriate policy, legal, payroll and employee-process review for the actual arrangement."
---

**Short answer:** When a qualifying hiring event is corrected, assess the reward consequence separately from the recruitment correction. Trace points credited, rewards selected and fulfilment already completed before deciding an authorised adjustment. Preserve the original transactions and explain the outcome; a stage edit should not silently create a deduction or erase value the employee already received.

## What problem arises after the reward has been used?

Consider an illustrative candidate mistakenly marked as hired. The event credits referral points, and the referring employee exchanges them for a reward. Recruitment later corrects the candidate's stage because the start was not confirmed.

The candidate record now reflects the correct position. The reward process still needs a decision. Deleting the original points would not explain the redemption, and automatically creating a negative balance would assume a recovery policy that may not exist.

This article concerns corrections after a reward event has already produced an effect. For the earlier eligibility and attribution decision, use the existing [referral reward eligibility guide](/blog/2026/11/27/odoo-referral-reward-eligibility/). The correction problem should not be solved by re-running the initial eligibility discussion as though no transaction occurred.

## Which events need to be reconstructed?

Establish the supported sequence without assuming every system updated simultaneously. Identify the qualifying event, the credit, the redemption request, fulfilment and the later correction.

| Event | What the reviewer needs to know |
| --- | --- |
| Hiring-stage event | Which event was originally treated as qualifying? |
| Points credit | What value was credited and under which reference? |
| Redemption | What reward did the employee select and when? |
| Fulfilment | Was it pending, issued or otherwise resolved? |
| Recruitment correction | What was corrected and why? |
| Reward decision | What adjustment, if any, is authorised? |

The employee may have acted on information legitimately visible at the time. A later correction should not automatically imply misuse or wrongdoing by the referrer.

## What does Odoo Referrals establish?

The [Odoo 20 Referrals documentation](https://www.odoo.com/documentation/20.0/applications/hr/referrals.html) describes points earned as referred applicants progress through recruitment and the exchange of points for rewards. That establishes the relationship relevant to this investigation.

It does not, by itself, determine how the employer should handle an erroneous qualifying event after a reward is redeemed. Verify the actual installed behaviour, programme terms and authorised correction process. Do not assume a stage reversal safely reverses every downstream transaction or establishes a legal right to recovery.

## How should the decision differ by reward state?

A credit that has not been used presents a different operational question from a fulfilled reward. Even for unused points, the applicable programme and correction authority need review. The system should not invent a negative adjustment simply because the arithmetic is convenient.

A redemption still awaiting fulfilment may allow an authorised pause while the issue is reviewed. That pause should be visible and owned, with appropriate communication. It should not become indefinite silence because the recruitment event changed.

Where fulfilment is complete, identify what the organisation is actually authorised to do. The answer could involve no recovery, a programme adjustment or another approved resolution. This guide does not prescribe the outcome, a repayment obligation or any payroll deduction.

## How should transaction history be preserved?

Keep the original credit and redemption identifiable, then relate any authorised correction to them. The history should explain the system's earlier action and the later decision without making the original event disappear.

A corrected hiring event can also arrive repeatedly through an integration. The same correction should not create several negative transactions or multiple cases for the same reward. Preserve a stable business reference and a destination-specific processing outcome.

The earlier [HRMS automation guide](/blog/2026/12/24/hrms-automation-stop-one-event-creating-two-actions/) addresses repeated events creating duplicate actions. Here the consequence is a repeated financial or reward adjustment rather than another routine task.

## What happens in the mistaken-hire example?

The reviewer establishes that the points were credited before the recruitment correction and that the reward was already fulfilled. They preserve those facts and route the reward consequence to the authorised programme owner.

The owner considers the applicable terms and obtains specialist review where the proposed response requires it. The resulting decision explains what happens to the employee's reward position. Recruitment can remain corrected without forcing an unsupported reward recovery.

The employee communication separates the administrative error from the decision about their reward. It should avoid disclosing unnecessary candidate information. A clear explanation might identify that a qualifying event was corrected and state the authorised programme outcome without sharing private recruitment details.

## What should reconciliation and testing demonstrate?

Reconcile the original credit, redemption, fulfilment and any adjustment as separate related events. A zero final points balance does not prove the history is correct; it may hide an unexplained deletion or repeated correction.

Use fictitious cases with unused points, pending redemption, completed fulfilment, a repeated correction event and a later reinstated hiring outcome. Define the expected decisions with the programme owner before testing. Confirm that no correction automatically triggers payroll recovery or an unrelated employee charge.

Also test who can view the reason. The referrer needs an understandable programme outcome, while detailed candidate records remain within the recruitment audience.

The process is ready when a later correction can be explained without rewriting the earlier transaction or inventing a recovery right. That makes the exception manageable even when the original qualifying event has already had consequences.

*Official application scope reviewed on 13 December 2026. All cases are illustrative. No entitlement, reward-recovery right, tax treatment or payroll deduction is asserted.*
