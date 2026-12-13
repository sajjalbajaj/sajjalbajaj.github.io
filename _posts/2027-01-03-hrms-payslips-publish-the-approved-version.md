---
layout: post
title: "HRMS Payslips: Publish the Approved Version"
date: 2027-01-03 12:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Payroll, Documents, Document Management, Privacy, Employees, Best Practices]
hub: hr
description: "Control HRMS payslip publication by employee, period and approved version. Explain corrected statements and check portal access before releasing documents."
faqs:
  - q: "Does generating a payslip PDF mean it is ready to publish?"
    a: "No. Confirm that the document represents the approved payroll result for the intended employee and period, and that its release is authorised through the applicable process."
  - q: "Should a corrected statement silently replace the earlier download?"
    a: "Use the approved correction process and make the current authoritative version clear. Preserve the required history and explain the correction without exposing unrelated personnel information."
  - q: "Does a payslip establish that salary reached the bank account?"
    a: "No. A statement describes payroll information; external payment outcomes need separate evidence. Do not present document publication as confirmation that funds were received."
---

**Short answer:** Publish a payslip only when its employee, period, calculation version and release decision are clear. Make the authoritative statement distinguishable from drafts and superseded documents. Verify employee access and the correction process, because generating the right PDF does not establish that the right person can retrieve the right version.

## How does an accurate payroll produce a misleading statement?

Consider an illustrative run that is recalculated before approval because an authorised input arrived late. The portal retains a PDF generated from the earlier calculation. Payroll approves the revised result, but the employee downloads the stale statement and asks why it differs from the amount communicated.

The calculation may be correct. The document service may also work exactly as designed. The failure is the relationship between calculation version, generated document and published version.

A second case concerns audience: two employees with similar names receive each other's statements after a manual upload. A correct amount on the wrong person's document is a serious publication failure, not a cosmetic naming issue.

## Which version should an employee see?

Define a release lifecycle before discussing colours or portal layout. The organisation should distinguish a draft calculation, approved result, generated statement, published statement and later correction.

A generated file needs a reference to the result it represents. If the result changes, establish whether the file is now stale and how it is removed from the release queue. Do not assume that recalculation regenerates every attachment, cached download or outgoing email.

Record who authorised release and when. Approval to calculate payroll, approval to make a payment and approval to publish a statement can involve different responsibilities. Make the chosen process explicit rather than treating a single generic “done” status as all three decisions.

Odoo's [payroll developer reference](https://www.odoo.com/documentation/20.0/developer/reference/standard_modules/payroll.html) describes payslips, their periods, inputs and computed lines. This provides context for the underlying payroll result; it does not establish the release, versioning or employee-access behaviour of a custom statement centre.

## What checks catch the wrong document before release?

Use a publication review that connects the document to its intended source:

| Check | Failure it can identify |
| --- | --- |
| Stable employee reference | Similar names mapped to the wrong person |
| Payroll period and type | A supplementary run mistaken for the regular statement |
| Approved result version | A stale file generated before recalculation |
| Company and currency | A statement from the wrong employing entity |
| Intended audience | A manager, shared folder or external address receiving unnecessary detail |
| Release decision | Draft material becoming employee-facing too early |

A filename is useful for retrieval but should not be the only identity check. Employees can change names, and exported files can be renamed. The publication route needs a reliable relationship to the intended employee record.

## How should corrections be handled?

In the stale-document example, the reviewer establishes which approved result the employee should receive. They follow the authorised correction procedure and identify the current statement clearly. The earlier file is handled according to the organisation's retention and local requirements, rather than being silently rewritten to hide the discrepancy.

The employee communication should say which period is affected, what document is now authoritative and where questions should go. It should distinguish a statement correction from a changed payment outcome. If the calculation is unchanged and only a label is corrected, say so accurately; if amounts changed, the relevant payroll review must explain that change.

A reissued statement should not automatically trigger another payment. Document publication and disbursement need distinct controls, as discussed in [tracking every payroll payment outcome](/blog/2027/01/02/hrms-payroll-payments-track-every-employee-outcome/).

## What does secure retrieval require?

Check access with ordinary employee accounts in a controlled environment. The employee should see the intended statements and should not retrieve another person's files through a copied URL, search, attachment listing or export.

Review notifications as part of the same design. A portal can enforce access while an email attachment exposes the document to a stale or incorrect address. Shared devices, former employee access and company transfers need explicit arrangements appropriate to the organisation's obligations.

Odoo's [Documents documentation](https://www.odoo.com/documentation/20.0/applications/productivity/documents.html) provides a related document-management context. It does not prove that a payslip portal or an external storage integration inherits every required restriction. Verify the actual retrieval route and its permissions.

Avoid adding unnecessary personal details to publication logs. The evidence should identify the release and responsible action without turning a general technical log into a second unrestricted salary repository.

## How should the release process be accepted?

Use fictitious employees and figures. Demonstrate a first publication, recalculation before release, correction after release, similarly named employees, a supplementary statement and a user without access. Check both the screen and the actual downloaded file.

Include an interrupted generation or delivery job. The organisation should know which employees have an authorised document available and which remain unresolved. A job that completed technically may still leave a partial population unpublished.

The process is ready when an authorised reviewer can identify the current statement, reproduce its relationship to the approved result and explain its release history. That evidence makes employee questions answerable without relying on whichever PDF happens to be easiest to find.

*Odoo source scope reviewed on 13 December 2026. Scenarios are illustrative. Required statement content, retention and correction obligations depend on the applicable payroll jurisdiction and arrangement.*
