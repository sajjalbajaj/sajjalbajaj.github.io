---
layout: post
title: "HRMS Bank Details: Verify Changes Before Payment"
date: 2027-01-01 12:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Banking, Payroll, Security, Privacy, Employees, Best Practices]
hub: hr
description: "Review HRMS bank-detail changes through identity, authority and payment timing. Keep a verified destination separate from an editable employee record."
faqs:
  - q: "Does an authenticated employee session prove a bank change is genuine?"
    a: "It is one piece of evidence, not a complete conclusion. Review the change through the agreed verification process, including an independent channel where required, because accounts can be compromised."
  - q: "Should a late bank change silently update an existing payment file?"
    a: "No. Identify which destination version the approved payment instruction uses. An authorised reviewer must decide whether that instruction remains valid or requires controlled replacement."
  - q: "Does this guide establish that an account belongs to the employee?"
    a: "No. It describes operational review requirements. Available account-verification services, bank rules and required identity checks must be assessed for the actual jurisdiction and payment arrangement."
---

**Short answer:** Treat an employee bank-detail change as a controlled change to a payment destination. Establish who requested it, who verified it, when it becomes effective and which payment instructions already use the previous version. A saved account number or an approved personnel form does not, by itself, prove that the next salary payment will reach the intended recipient.

## Why can a valid-looking update create a payroll problem?

Consider an illustrative employee who requests a destination change shortly before payroll. An administrator copies the details from an email into the HRMS. Payroll has already generated its payment file using the previous account. The employee profile now shows one destination while the approved instruction contains another.

There may be no fraud at all: the request could be genuine but late. Alternatively, the email or employee account could have been compromised. These possibilities need different decisions. Merely checking that the account-number field is populated resolves neither identity nor timing.

This guide addresses the review process. It does not prescribe payment execution, establish legal ownership of an account or promise that a particular HRMS performs account validation.

## What exactly needs verification?

Separate the questions that a single green status often conceals:

| Question | Evidence to consider |
| --- | --- |
| Who requested the change? | Request identity and the route used |
| Is the request genuine? | Verification through the approved independent process |
| Is the destination acceptable? | Required bank and employer checks for this arrangement |
| Who may approve it? | Authorised reviewer and any required separation of duties |
| When does it apply? | Effective date and payroll cut-off decision |
| What has already been instructed? | Payment version, destination reference and transmission state |

A format check can identify an incomplete value without demonstrating ownership. An employee confirmation can establish their intention without proving that an external bank will accept the destination. Record what each check supports rather than labelling every check “validated”.

## How should a suspicious request be approached?

The FBI's Internet Crime Complaint Center recommends [using a secondary channel or two-factor authentication to verify account-information changes](https://www.ic3.gov/CrimeInfo/BEC) with the intended recipient. This supports the principle of checking a change beyond the incoming message itself.

Design the independent route before an urgent request arrives. If the requester provides both new bank details and a new contact number in the same message, that new number is not independent evidence. Use the organisation's established verification procedure and appropriately trusted contact records.

Do not ask employees to share passwords or authentication codes with payroll staff. Where authenticity remains unresolved, route the issue to the authorised security and payroll owners. A looming pay date should not turn uncertainty into a claim that verification has passed.

## How do effective dates interact with payroll cut-off?

The HRMS profile, payroll calculation and payment instruction can have separate lifecycles. Identify the version each process actually consumed. A current profile is not a retrospective description of an earlier approved file.

In the example, the reviewer finds that the file was generated before the change. They establish whether it has been transmitted and obtain the appropriate decision about the existing instruction. They do not assume that updating the employee record edits a file already created elsewhere.

If a replacement instruction is authorised, preserve its relationship to the previous one and the evidence of what happened to that earlier instruction. A newly generated file should not create an unnoticed second payment. The implementation must make this distinction visible to the payment owner.

A second case concerns a future-dated change submitted well before cut-off. The request can be verified now while remaining inactive for the current period. The acceptance test is whether the intended run selects the intended destination, not whether the newest value wins everywhere.

## What information should reviewers be able to see?

The reviewer needs enough information to distinguish destination versions and understand the decision. That does not mean exposing complete bank details to every manager or placing them in unrestricted notifications.

Define access separately for requesters, HR administrators, payroll reviewers, payment operators and auditors. Masked references can help identify a version in ordinary work; authorised staff may need controlled access to the full instruction for their task. Verify actual application behaviour rather than assuming a field label provides protection.

Where Odoo forms part of the solution, its [access-rights documentation](https://www.odoo.com/documentation/20.0/applications/general/users/access_rights.html) is a starting point for reviewing permissions. It does not prove that a custom bank-change approval or every downstream export enforces the intended boundary. See the earlier [HRMS access review guide](/blog/2026/12/19/hrms-access-reviews-test-what-each-role-can-do/) for testing practical role outcomes.

## What should acceptance testing demonstrate?

Use fictitious destinations and a non-production environment. Include a normal verified change, an unverified request, a future effective date, a change after file generation and a user without approval authority.

For each, inspect the request decision, the active destination and the generated instruction reference. Confirm that denied users cannot obtain sensitive values through exports, attachments or notifications. No real employee funds need to move to establish these workflow requirements.

The review is complete when the organisation can explain which destination will be used, why that version is authorised and what remains unresolved. It should also be possible to identify payment instructions that predate the change. That evidence is more useful than an employee record that simply says “bank details updated”.

*Source scope checked on 13 December 2026. Examples are illustrative process scenarios, not actual employee incidents or a completed bank-verification test. Local payroll, privacy and banking requirements need review for the intended arrangement.*
