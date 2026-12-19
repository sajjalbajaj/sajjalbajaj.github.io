---
layout: post
title: "CRM UAT: Reproduce a Sales Failure From Its Evidence"
date: 2027-02-22 10:00:00 +0530
editorial_track: crm
tags: ["CRM", "Implementation", "Planning", "Data Quality", "Customer Management", "Team Communication", "Quality", "Best Practices"]
hub: sales
description: "Turn a CRM sales failure into a reproducible test. Capture roles, starting records and expected outcomes so a screenshot does not become the defect report."
faqs:
  - q: "Does a screenshot prove the cause of a CRM defect?"
    a: "No. It can show one observation but usually does not establish the starting state, user role, configuration or sequence that produced it."
  - q: "Should an observed business failure always be labelled a software bug?"
    a: "No. Investigate configuration, permissions, data, requirement interpretation and product behaviour. The business failure can be real even when the software follows its configuration."
  - q: "Can a corrected record prove the defect is fixed?"
    a: "Not by itself. Recreate the original conditions in a controlled test and verify that the intended role obtains the expected result without an unexplained manual correction."
---

**Short answer:** Convert a CRM failure into a reproducible test by preserving the starting conditions, user roles, business expectation and observed result. Keep the failed evidence separate from any correction. A screenshot of the wrong assignment can establish a symptom, but the team needs a controlled reconstruction to distinguish configuration, data and product behaviour.

## What is the observed business failure?

Write one sentence describing the operational result. For example, a required follow-up is assigned to the coordinator who launched the plan instead of the salesperson expected to perform the work. That is more useful than “activity plans do not work”.

Identify the rule supporting the expectation. If nobody agreed who should receive the task, the issue may include an unresolved requirement. Do not retrofit the expected result after seeing the actual behaviour and call the difference a confirmed defect.

Use the [general acceptance guidance](/blog/2026/10/30/odoo-user-acceptance-scenarios/) for the wider testing approach. This pack focuses on making one reported failure reproducible for investigation and retest.

## What does the documented behaviour say?

Odoo's [CRM activity-plan documentation](https://www.odoo.com/documentation/20.0/applications/sales/crm/optimize/utilize_activities.html) distinguishes default-user assignment from assignment chosen when a plan launches. Its instructions also note that launch-time assignment does not automatically mean the opportunity's responsible salesperson.

That is relevant evidence when a business expectation assumes those people are always the same. It does not prove a defect in a particular database. Inspect the actual plan, responsible-user selection and installed customisations before deciding the cause.

## Fictional reconstruction: the coordinator launches the plan

A fictional services team expects account follow-ups to go to the opportunity salesperson. A coordinator launches the plan while covering intake. The report contains only a screenshot of a task in the coordinator's name.

The reviewer creates harmless test records and writes a fixture:

| Fixture item | Controlled value | Why it matters |
| --- | --- | --- |
| Opportunity | TEST-ASSIGN-01 | Stable identity for the test |
| Opportunity salesperson | Test Sales User | Business expectation concerns this role |
| Launching user | Test Coordinator | Must differ to expose the assumption |
| Plan activity | Follow-up using launch-time assignment | Relevant configuration |
| Responsible selection | Record actual launch choice | Could explain observed assignment |
| Expected business result | Follow-up assigned under the approved operating rule | Separate from assumed product default |

The test is not executed in this article. The fixture shows what another reviewer needs to reproduce and understand the reported result.

## Copyable defect and retest record

| Test reference | Preconditions and role | Action sequence | Expected result and rule | Observed result | Evidence/configuration | Cause status | Retest reference |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Case ID] | [Records/access/settings] | [Minimal steps] | [Business criterion] | [Actual outcome] | [Controlled references] | [Unknown/configuration/data/product] | [Later run] |

Keep the expected and observed columns separate. Do not replace the failed screenshot with the corrected one. A reviewer should see why the original evidence supported a failure and what later evidence supports closing it.

## How small should the reproduction be?

Remove unrelated complexity only while preserving the failure. A simpler plan with one activity can be useful, but not if the issue appears only when another activity changes the responsible user. Record which simplifications were made.

Use at least two roles when assignment is the question. Running the test as a salesperson who also launches the plan can conceal the problem because the expected and actual user happen to coincide.

If the failure cannot be repeated, retain the original evidence and list missing conditions. “Not reproduced” is not the same as “never happened”. It may mean the original configuration or sequence is unknown.

## What makes a retest convincing?

Restore the relevant starting state through the approved test method, apply the proposed correction and repeat the same distinguishing case. Also test the ordinary salesperson-launched plan so a fix for coordinator intake does not break the simpler flow.

The result may be a configuration correction, clearer launch instructions or a revised requirement. Record that outcome accurately instead of labelling every resolution a code fix.

A useful defect pack lets the business and implementer discuss the same observable result. It does not certify every activity plan, establish a universal assignment rule or substitute for observing the actual deployment.

*Primary source scope reviewed on 19 December 2026. Worksheets and cases are fictional; no live CRM test, customer result or search-performance improvement is claimed.*
