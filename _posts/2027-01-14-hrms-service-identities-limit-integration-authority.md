---
layout: post
title: "HRMS Service Identities: Limit Integration Authority"
date: 2027-01-14 13:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, API, Integration, Security, Employees, Privacy, Best Practices]
hub: hr
description: "Scope HRMS connector identities to operations and employee data they need. Assign credential ownership and verify denied actions and successful updates."
faqs:
  - q: "Does an API key automatically have narrower rights than its user?"
    a: "Do not assume that. Verify the actual interface and scope model, including the permissions of the identity behind the credential. A key label does not establish least privilege."
  - q: "Should an administrator account be used because the connector works with it?"
    a: "A successful demonstration does not justify broad authority. Define required operations and test a dedicated identity with the intended permissions and denied actions."
  - q: "Who should own an integration credential?"
    a: "Assign accountable operational and technical ownership for its purpose, storage, review, rotation and revocation. The arrangement should survive individual employee role changes or departure."
---

**Short answer:** Give an HR integration an identity with authority limited to its justified operations and data scope. Establish who owns the credential and how it is reviewed, replaced and revoked. Test actions that should be denied as well as the intended successful update; a connector working under administrator access does not demonstrate an appropriate security design.

## Why does a connector inherit too much authority?

In an illustrative implementation, a developer connects a directory synchronisation using an administrator's API key. The connector only needs work email, employee identity and department, but the account can also read salary and sensitive personnel records.

The demonstration succeeds because the identity can do almost anything. That proves connectivity, not proportional authority. The organisation has also tied a continuing business process to one person's credential lifecycle.

This article addresses service-identity design. It does not claim that a named Gateway is a standard Odoo HR module or provide instructions for accessing a live personnel database.

## What should the identity be permitted to do?

List the actual operations and their business purpose. Reading a work directory is different from updating payroll inputs or approving a personnel action. Separate them where the security design requires distinct authority or ownership.

| Scope dimension | Question for the design |
| --- | --- |
| Operation | Read, create, update or perform which specific action? |
| Record population | Which employees, companies and statuses are relevant? |
| Fields | What information is necessary for this purpose? |
| Time | Is access ongoing, scheduled or temporary? |
| Destination | Where may the data or action go next? |
| Administration | Who can create, replace or revoke the credential? |

Do not include sensitive fields merely because they are convenient to export with the whole employee record. The destination's legitimate purpose should guide what is transferred.

## What does the Odoo API documentation say?

The [Odoo 20 external JSON-2 API documentation](https://www.odoo.com/documentation/20.0/developer/reference/external_api.html) states that operations use the user's access rights, record rules and field access. For extended automated use, it recommends dedicated bot users with the minimum necessary permissions rather than impersonating an ordinary person.

That gives a concrete basis for reviewing the account behind a connector. It does not establish that an existing bot is correctly configured or that a custom method respects every intended business restriction. Review the actual database, methods and installed extensions.

The same documentation describes API-key management and expiry. Use the current documentation for the actual release rather than copying an old indefinite-key assumption into a new integration. This guide does not prescribe credential values or expose any real secret.

## How should ownership survive staff changes?

Assign the connector's business owner and technical operator. The business owner establishes the permitted purpose and scope; the technical process manages storage, replacement, monitoring and revocation under the organisation's security requirements.

Record where the credential is used without copying its value into the inventory. If an employee leaves, the organisation should know whether they owned a service credential and how the continuing workflow is handled. Blindly disabling a person's account can interrupt a connector; blindly retaining it can preserve excessive authority.

The [offboarding closure guide](/blog/2027/01/13/hrms-offboarding-close-access-beyond-the-hr-record/) explains why personnel status and external access need separate evidence.

## What should a permission test include?

Use a dedicated test identity and fictitious records. Demonstrate the intended operation for the relevant population. Then attempt representative actions outside that purpose through authorised testing: another company, an unnecessary sensitive field or a write when only read access is intended.

A hidden button on the web screen does not establish the API boundary. The test must use the interface that the connector will actually call and the identity it will actually use.

Inspect outputs and error handling as well. A denied request should not reveal sensitive values through a diagnostic response or a copied log. Permissions should remain understandable without turning troubleshooting material into another disclosure route.

## What changes in the directory-sync example?

The team defines the directory's required population and fields. They establish a dedicated identity and review the actual available restriction mechanisms. The acceptance exercise verifies the intended directory retrieval and representative denied access.

If the interface cannot enforce the desired scope, the design requires another controlled arrangement or a recorded limitation and appropriate decision. The team should not claim field-level restriction merely because the current connector happens not to request the extra fields.

The credential receives an accountable owner and replacement process. Its purpose remains separate from any individual developer's broader application role.

## How should scope be reviewed over time?

Revisit permissions when the connector adds operations, changes destinations or processes a new company. A one-time approval for directory sync should not silently authorise a later payroll export.

Review unused identities and credentials through the appropriate process. Absence of recent activity is a reason to investigate, not automatic proof that a key is safe to delete without checking dependencies.

A useful review can explain why each authority remains necessary and demonstrate that unrelated operations are unavailable. The goal is a connector whose success depends on the right permission, rather than on permissions so broad that almost any request would work.

*Official API guidance reviewed on 13 December 2026. Examples and test cases are illustrative; no production credentials or employee data were accessed.*
