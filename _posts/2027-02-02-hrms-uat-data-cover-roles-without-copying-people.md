---
layout: post
title: "HRMS UAT Data: Cover Roles Without Copying People"
date: 2027-02-02 13:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, ERP Implementation, Data Quality, Privacy, Security, Employees, Best Practices]
hub: hr
description: "Build a fictional HRMS test population around role relationships and edge cases. Use a fixture ledger to preserve useful coverage without copying HR files."
faqs:
  - q: "Is changing employee names enough to make copied test data fictional?"
    a: "No. Other details, attachments and relationships can still reveal real people. Construct the required scenario deliberately and obtain the appropriate privacy review for any proposed use of real data."
  - q: "Should the fictional test population contain every possible employee arrangement?"
    a: "Define the coverage needed for the release and its risks. A small traceable set of representative relationships is more useful than many records whose purpose nobody can explain."
  - q: "Can a test fixture be reused after its employee or role data changes?"
    a: "Only with understood version and reset rules. Otherwise later tests may start from a different state while retaining the same specimen name, making results difficult to compare."
---

**Short answer:** Construct fictional HRMS test records from the relationships and exceptions the release must exercise, rather than copying personnel files and changing names. Give every specimen a purpose, expected access and versioned starting state. Maintain a fixture ledger so reviewers can see what the population covers and whether repeated tests used the same assumptions.

## Why do copied employee records make poor test fixtures?

A fictional implementation team wants realistic examples and proposes taking a small group of production employees into the test environment. Changing their display names would leave work histories, documents, contact routes and unusual circumstances intact.

Even apart from privacy concerns, those records may not cover the intended tests. Ten similar office employees can leave a manager-as-employee role, future starter or cross-company boundary untested.

This article describes constructing original fixtures. It does not certify anonymisation or determine whether an organisation may use real employee data under a particular legal arrangement.

## How should coverage be derived?

Start from release scenarios and role relationships. Ask which differences could change the expected outcome: employment timing, reporting relationship, company scope, working arrangement or permission combination.

Do not add sensitive characteristics merely to make a record look realistic. Include only details necessary to exercise an approved requirement. If a scenario needs specialist policy interpretation, establish that requirement before inventing an expected result.

The [Odoo 20 Employees documentation](https://www.odoo.com/documentation/20.0/applications/hr/employees.html) provides a context for employee and organisational records. It does not establish that a proposed fixture represents all valid employment models or that a copied database has become privacy-safe.

## What fictional population can be used as a starting point?

The following ledger is an original specimen design. References are fictional labels, not employee numbers from a real organisation.

| Specimen | Relationship or state | Coverage purpose |
| --- | --- | --- |
| F-A | Future starter in company A | No premature first-day assumption |
| F-B | Employee reporting to F-C | Ordinary employee and manager scope |
| F-C | Manager who is also an employee | Own request versus team approval boundary |
| F-D | Employee in company B | Cross-company denied and permitted paths |
| F-E | Internal mover with a dated role change | Before-and-after role expectation |
| F-F | Departure instruction not yet effective | Scheduled closure without early loss of access |
| F-G | Working arrangement requiring a reviewed exception | Explicit policy decision rather than a guessed default |

This is not a universal minimum dataset. Add or remove specimens according to the release's approved scenarios, recording the reason for each change.

## What should the fixture ledger contain?

Use one entry per specimen and keep its identity separate from the test account used to act. An HR person record and an application login do not necessarily have a one-to-one relationship in every design.

| Ledger field | Complete before use |
| --- | --- |
| Specimen and fixture version | ______ |
| Scenario IDs requiring it | ______ |
| Required relationships and dates | ______ |
| Ordinary account or actor role | ______ |
| Expected permitted and denied scope | ______ |
| Approved test communication destination | ______ |
| Reset state and responsible owner | ______ |
| Limitation or specialist decision pending | ______ |

Keep the ledger itself free of real credentials and unnecessary personal information. Its purpose is to explain coverage and reproducibility.

## How should external effects be contained?

Check the test environment's communication and integration routes before running scenarios. Fictional employee names do not prevent real email, payment or identity actions if production destinations remain configured.

Use the organisation's approved test sinks, disabled effects or sandbox interfaces as appropriate. Record which integrations are genuinely included and which are simulated. A simulation can support a scoped test but should not be reported as an observed external outcome.

Attachments need the same discipline. Create original harmless documents and metadata rather than retaining a real personnel file because its title was changed.

## How should fixture changes be controlled?

A test can legitimately change a specimen, such as moving F-E to a new role. Decide whether later cases consume that resulting state or begin from a reset version. Do not leave that choice implicit.

When a fixture changes, identify which test expectations need review. Reusing “F-E” after its company or manager changed can invalidate comparisons even if the test script text is unchanged.

Odoo's [import and export documentation](https://www.odoo.com/documentation/20.0/applications/essentials/export_import_data.html) describes data-transfer mechanisms. It does not supply a complete fixture-version or reset process. Verify the actual import behaviour and supported identifiers before designing repeatable setup steps.

## What would the manager-as-employee specimen reveal?

F-C should perform their own employee request through the ordinary route while also having the intended manager responsibilities for F-B. The expected result must specify whether self-approval is allowed under the approved design rather than assuming manager permission applies to every record.

This specimen can expose a role-combination problem that isolated employee and manager accounts would miss. It does not establish that an actual access defect exists until an authorised test observes it.

For the broader role review, see [testing what HRMS roles can do](/blog/2026/12/19/hrms-access-reviews-test-what-each-role-can-do/).

## What makes the population ready for testing?

Review coverage against the planned scenarios, inspect communication destinations and confirm expected outcomes with the relevant owners. Identify any requirement the fixtures cannot represent.

Then record which fixture version each acceptance run uses. A growing population without traceable purposes is harder to govern than a smaller set linked to explicit decisions.

The population is useful when reviewers can explain why each fictional person exists and reproduce the starting relationships without relying on real personnel history. Realism should come from the scenario structure, not from unnecessary copying of people's lives.

*Official source text reviewed on 15 December 2026 from the retained December cache. All fixture records are fictional; no real employee data was copied, anonymised or imported.*
