---
layout: post
title: "HRMS Export Permissions: Test Beyond the Screen"
date: 2027-01-16 13:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Security, Privacy, Reporting, API, Employees, Data Quality]
hub: hr
description: "Verify HRMS export access across records, fields and delivery routes. A restricted HR screen does not establish what a file or API response can reveal."
faqs:
  - q: "Does hiding salary on the employee screen prevent salary export?"
    a: "Not by itself. Establish the actual server-side permissions and verify the relevant export and API routes using the intended ordinary role."
  - q: "Can an export with fewer rows still contain inappropriate information?"
    a: "Yes. Record scope and field scope are separate. A manager may see the right employees but receive unnecessary sensitive fields in the file."
  - q: "Should permission tests use real employee salary data?"
    a: "Use fictitious records and authorised test accounts where possible. The purpose is to verify access decisions without unnecessarily exposing live personnel information."
---

**Short answer:** Verify personnel-data access through each relevant output route, including exports, reports, attachments and APIs. Check the intended employee population and permitted fields separately. A screen that hides sensitive information does not establish that the same role cannot retrieve it through a file, saved report or direct interface.

## Why does a restricted screen still leave a disclosure route?

Consider an illustrative manager whose employee list correctly shows only their team and hides salary fields. A saved export, however, runs through a service identity with broader access and includes compensation columns for a wider population.

The screen demonstration passes. The file violates the intended boundary. The issue is not whether the manager can find the hidden field in the interface; it is which identity and authorisation rules govern the output.

This guide describes defensive access verification in an authorised environment. It does not provide instructions for retrieving another person's live records or claim that any particular installation has the illustrated defect.

## What should the export permission model define?

Separate the dimensions of access rather than using a single “can export” label:

| Dimension | Question to establish |
| --- | --- |
| Function | May this role generate this kind of output? |
| Records | Which employees, companies or cases are included? |
| Fields | Which information is necessary and permitted? |
| Timing | Is the result current, scheduled or an older stored file? |
| Identity | Whose authority runs the query and delivers the output? |
| Audience | Who may retrieve or receive the completed artifact? |

A user can be authorised to export a work directory without being authorised to export the complete employee model. A scheduled report can also outlive the permission arrangement under which it was first created.

## What does primary security guidance support?

OWASP's [Broken Object Level Authorization guidance](https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/) explains why access checks must apply to the requested object and action, rather than relying on the fact that a user may call an endpoint. This is relevant when an export or API accepts record identifiers.

The [Odoo 20 JSON-2 API documentation](https://www.odoo.com/documentation/20.0/developer/reference/external_api.html) states that operations are evaluated against the user's access rights, record rules and field access. That provides an expected security context for the documented interface, not proof that a custom export service uses the correct identity or implementation.

Verify the actual route. A browser screen, standard export and custom background job may use different code and authority.

## How should a test population be constructed?

Use fictitious employees representing the intended team, another manager's team, another company and a restricted case where relevant. Populate harmless distinctive values so reviewers can identify which rows and columns appear without using real salary or personal data.

Define the expected result before running the test. A file that looks plausible is not enough; the reviewer should know which sample records and fields must be included and excluded.

Test the ordinary role and its actual combination of permissions. An administrator's successful export does not establish the manager's experience. Likewise, removing a menu item from the role does not prove a direct request is denied.

## What happens in the saved-export example?

The team identifies the identity and query used by the saved export. They compare its actual population and fields with the manager's authorised purpose. The issue is assessed at the enforcement point rather than solved only by hiding the export button.

The corrected design is verified through the ordinary manager route and representative denied cases. The existing stored file is reviewed separately under the organisation's incident and data-handling process if it contained inappropriate information. Changing the generator does not automatically resolve copies already distributed.

The earlier [service-identity guide](/blog/2027/01/14/hrms-service-identities-limit-integration-authority/) explains why broad connector authority should not become every requesting user's effective permission.

## Which outputs are easy to overlook?

Review print views, generated PDFs, spreadsheet exports, attachments, scheduled emails and report download links that the workflow actually uses. A restricted source record can still be exposed through a separately stored artifact if its retrieval controls are inappropriate.

Consider permission changes after generation. A manager may move teams while an older file remains available. The design should establish how stored outputs are governed rather than assuming the original query's permissions remain sufficient indefinitely.

Also inspect error and diagnostic output. A denied export should not reveal sensitive values in an exception message or general log. The test evidence itself should record the decision without becoming an unrestricted copy of the data.

## How should acceptance be recorded?

Keep a concise matrix of role, route, requested scope and observed permitted or denied result. Link it to the relevant configuration or implementation version and record unresolved limitations.

The earlier [HRMS access-review guide](/blog/2026/12/19/hrms-access-reviews-test-what-each-role-can-do/) gives the broader role-review context. This article focuses specifically on output channels that can differ from the visible personnel screen.

Acceptance requires both useful access and appropriate denial. A system that blocks every export may prevent legitimate work; a system that returns every field may exceed its purpose. The intended boundary should be explicit enough for another reviewer to understand why each sample output is or is not available.

*Official Odoo and OWASP evidence reviewed on 13 December 2026. Examples are fictitious; no production employee export or vulnerability test was performed.*
