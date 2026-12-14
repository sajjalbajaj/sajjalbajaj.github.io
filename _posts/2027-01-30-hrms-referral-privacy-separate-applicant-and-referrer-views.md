---
layout: post
title: "HRMS Referrals: Separate Applicant and Referrer Views"
date: 2027-01-30 12:00:00 +0530
editorial_track: hrms
tags: [HR, Referrals, Recruitment, Privacy, Security, Employees, Odoo, Odoo 20]
hub: hr
description: "Design referral updates that inform staff without exposing private applicant records. Check views, messages, attachments and recruiter access separately."
faqs:
  - q: "Does referring a candidate justify access to their full recruitment record?"
    a: "No. Define the information the referrer needs for programme participation separately from assessments, private correspondence and other candidate information used by recruiters."
  - q: "Can a harmless status message reveal sensitive information?"
    a: "Yes. A detailed rejection reason, interview note or copied attachment can expose information beyond the referrer's purpose. Review the wording and actual audience of every communication route."
  - q: "Does Odoo give every referral user recruitment administrator access?"
    a: "Its Referrals documentation distinguishes ordinary referral users from administrators and describes dependencies for recruitment management roles. Verify the effective roles in the installed database rather than assuming identical access."
---

**Short answer:** Give referring employees the programme information they need without exposing the candidate's wider recruitment record. Define separate views for the applicant, referrer and recruiter, then verify messages, attachments and exports as well as screens. Participation in a referral programme is not a reason to disclose interview assessments or private correspondence.

## Where does useful progress become unnecessary disclosure?

In an illustrative programme, an employee refers a former colleague. The employee wants to know whether the referral was received and whether the programme has recognised their contribution. A recruiter records a private interview assessment on the applicant record.

A notification template copies the latest recruitment note into a referral update. The referrer now receives information intended only for the hiring team. The recruitment screen itself can remain restricted while the message exposes its content.

This is an information-boundary problem. It is separate from deciding [initial reward eligibility](/blog/2026/11/27/odoo-referral-reward-eligibility/) or [correcting a reward after a hiring change](/blog/2027/01/08/hrms-referrals-review-rewards-after-a-hiring-correction/).

## What does each audience need?

Define the purpose before deciding which fields to display. The candidate needs appropriate communication about their own application. The referrer needs the programme's permitted progress and reward information. The recruiter needs the authorised evidence required for assessment and coordination.

| Audience | Possible useful information | Information requiring separate justification |
| --- | --- | --- |
| Applicant | Their application status and next communication | Other applicants' records or internal deliberations |
| Referrer | Referral received and relevant programme progress | Interview notes and private candidate correspondence |
| Recruiter | Authorised assessment and application evidence | Unnecessary disclosure outside the hiring team |
| Reward reviewer | Evidence needed for the reward decision | Full assessment history unrelated to that decision |

These examples are operational design guidance, not a universal legal disclosure schedule. Applicable requirements, candidate communications and organisational policy need their appropriate review.

## What do the documented roles establish?

The [Odoo 20 Referrals documentation](https://www.odoo.com/documentation/20.0/applications/hr/referrals.html) distinguishes ordinary referral users, who can use their dashboard and view their own points and links, from administrators. It also describes how certain Recruitment management roles confer Referrals administrator access.

That makes effective role combinations important. Verify the actual permissions of an employee who also holds a recruitment responsibility. The displayed label on one application does not replace a review of all assigned roles.

The documentation does not establish the audience of every custom template or external integration. Review those paths independently rather than assuming they inherit the intended screen restrictions.

## Which communication routes should be checked?

Inspect referral dashboards, automated emails, reminders, exports, shared links and attachments. Test the result received by the intended audience, not just the template as viewed by an administrator.

Avoid copying free-text assessment fields into broad programme updates. A dedicated, reviewed status message is easier to control than a rule that inserts whichever note was added most recently.

Check links as well. A message can contain appropriate wording but point to a record the recipient should not retrieve. Conversely, a correctly denied link can still leak an assessment through the email preview or attachment accompanying it.

## How should a recruiter answer a referrer's question?

Use the programme's agreed communication boundary. The recruiter can explain relevant progress or reward handling without disclosing assessment detail simply because the employee personally knows the applicant.

If the question requires a disclosure decision, route it appropriately. Do not ask the referrer to obtain confidential information from the candidate as a workaround for a restricted internal process.

Where applicant identity is uncertain, use the authorised recruitment review. Revealing two applicant records to the referring employee is not a suitable default method for resolving duplicate applications.

## What changes when staff move roles?

A former recruiter may remain an employee who participates in referrals. Review whether their wider recruitment access should end when their responsibility changes. The desired programme access should not depend on preserving a former management role.

Existing downloads and delivered messages need separate consideration. Removing a role changes future access through that route; it does not recall information already distributed. Follow the organisation's relevant information-handling process if an earlier disclosure needs attention.

Keep the access-review evidence proportionate. Use fictional applicants for demonstrations and record the permitted or denied result without creating another uncontrolled copy of private assessments.

## What should the acceptance exercise demonstrate?

Use separate test users for an applicant, ordinary referrer, reward reviewer and recruiter. Check a normal progress update, a rejection, a private note, a linked attachment and a recruiter who later changes roles.

The expected result is useful programme communication with deliberate information boundaries. The employee can understand the referral outcome while the candidate's recruitment evidence remains available only through the appropriate authorised routes.

*Official role scope reviewed on 13 December 2026. Cases are illustrative; no applicant records were accessed and no universal privacy-compliance claim is made.*
