---
layout: post
title: "HRMS UAT: Prove Starter Results as Ordinary Users"
date: 2027-02-02 12:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, ERP Implementation, Employees, Security, Asset Management, Quality, Best Practices]
hub: hr
description: "Rehearse a starter's first day through ordinary HRMS roles and outcomes. Use an inline acceptance pack for readiness, blocked steps and restricted access."
faqs:
  - q: "Does an administrator completing onboarding prove the employee can start work?"
    a: "No. Verify the relevant ordinary roles and the employee's intended outcome. Administrator access can conceal missing permissions, ownership and handover steps."
  - q: "Should a failed first-day step be marked passed after a manual workaround?"
    a: "Record the original failure and the authorised workaround separately. Decide whether the intended process needs correction and a new test rather than rewriting the earlier result."
  - q: "Does this pack test every payroll or legal starter requirement?"
    a: "No. It is a scoped operational readiness scenario. Local requirements, payroll, identity and other specialist acceptance need their own approved cases and owners."
---

**Short answer:** Rehearse a new starter's first-day outcome using separate ordinary HR, employee and fulfilment roles. Define observable results and deliberate failures before running the scenario. The evidence should show whether the starter can perform the agreed initial work and whether blocked steps remain owned, rather than merely proving an administrator can complete every checklist item.

## What is this acceptance scenario intended to establish?

A fictional starter is expected to access the employee portal and a permitted work application on their first day. HR has created the personnel record, IT has a provisioning task and an equipment owner has a handover task.

An administrator can see all three marked complete. That view does not establish that the employee can log in, that the application role is correct or that the equipment is actually available.

The scenario below tests that joined outcome. It does not replace [onboarding responsibility design](/blog/2026/12/22/hrms-onboarding-make-readiness-visible-by-role/), which should establish the intended owners and readiness conditions before testing begins.

## Which preconditions should be agreed?

Use fictional identities and authorised test accounts in an appropriate environment. Confirm the intended start time, organisational context, initial work and permitted access. Route any notifications to an approved test destination.

State what is outside this scenario, such as payroll calculation or an external identity provider not available in the test environment. An unavailable dependency is a limitation to record, not a reason to claim end-to-end success.

The [Odoo 20 Employees documentation](https://www.odoo.com/documentation/20.0/applications/hr/employees.html) describes personnel, onboarding and equipment contexts. It does not prove that a particular organisation's first-day journey is joined across every application or external provider. Verify the actual components included in the test.

## How should roles remain separate during the run?

Prepare at least the roles necessary to observe the intended handovers. Do not let the facilitator silently perform every action with administrator rights.

| Test role | Intended action | Evidence boundary |
| --- | --- | --- |
| HR operator | Create the authorised starter instruction | Does not prove external access exists |
| Provisioning owner | Apply the approved test access | Must establish the actual role outcome |
| Equipment owner | Record the agreed handover result | Approval alone is insufficient |
| Starter | Attempt the defined first-day tasks | Uses only ordinary employee permissions |
| Readiness reviewer | Assess results and open exceptions | Does not rewrite failed evidence as passed |

One person may operate several test accounts if the approved exercise allows it, but the evidence must identify which role performed each step.

## What is the reusable acceptance pack?

Complete expected values before execution and actual results afterwards. The example values are fictional.

| Step | Action and expected result | Evidence to record |
| --- | --- | --- |
| S1 | HR instruction identifies the starter, company and start context | Instruction/version reference: ______ |
| S2 | Provisioning owner receives and accepts the relevant task | Acceptance and intended role: ______ |
| S3 | Starter opens the portal through the ordinary route | Actual account result: ______ |
| S4 | Starter performs the agreed harmless work action | Action/result reference: ______ |
| S5 | Starter cannot retrieve an unrelated employee's restricted record | Denied test outcome: ______ |
| S6 | Equipment outcome is confirmed through the agreed handover route | Actual handover/exception: ______ |
| S7 | Reviewer identifies every unresolved blocker and owner | Decision and next action: ______ |

Do not insert real personal information into this pack to make it realistic. A fictitious record can still exercise the permissions and workflow relationships that matter.

## Which deliberate failures make the scenario useful?

Run a variation where the provisioning task says complete but the employee role is missing. The expected result is a visible failed work attempt and an owned exception, not another green checklist status.

Run another where equipment is approved but has not been handed over. The readiness reviewer should distinguish that from a usable first-day resource. Whether the starter may proceed under a temporary arrangement requires the organisation's authorised decision.

Also change the start instruction before the planned date. Verify whether the downstream work follows the current authorised version or an obsolete instruction. Do not assume an HR edit automatically repairs every external task.

## How should the fictional blocked-login result be written?

A useful result would identify the step, role, observed failure, relevant evidence and next owner. For example: “S3 failed for the starter account; provisioning task accepted but expected role absent; access owner to investigate.”

That wording describes a hypothetical result format, not a test performed on this website or a client system. The final report must contain actual observed evidence when a real authorised test is conducted.

If a temporary workaround is used, record it and the resulting scope. Success through another person's account is not the same as success for the starter and should not be accepted as equivalent evidence.

## What decision follows the walkthrough?

Review the agreed initial work against supported results, unresolved blockers and authorised exceptions. Distinguish a tested defect, missing precondition and unavailable external dependency so the next team receives an actionable issue.

The [partial-update guide](/blog/2027/01/07/hrms-integrations-reconcile-partial-employee-updates/) can help diagnose destination-specific gaps after the scenario reveals one. Testing should expose the gap without pretending to resolve every integration problem inside the acceptance report.

The scenario is ready for use when expected outcomes, roles, evidence and stop conditions are clear. A completed administrator demonstration is useful preparation, but ordinary-user results are the evidence needed for the starter's promised first-day experience.

*Official application text reviewed on 15 December 2026 from the retained December cache. The acceptance pack is original and fictional; no employee account, equipment handover or live UAT run was performed.*
