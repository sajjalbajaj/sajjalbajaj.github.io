---
layout: post
title: "HRMS UAT: Preserve the Result of a Failed Retest"
date: 2027-02-23 13:00:00 +0530
editorial_track: hrms
tags: [HR, ERP Implementation, Employees, Quality, Documents, Data Quality, Project Management, Best Practices]
hub: hr
description: "Keep HRMS UAT failures, corrections and retests distinct. Use an execution ledger for changed fixtures, observed results and the limits of acceptance."
faqs:
  - q: "Does a later pass erase the significance of an earlier failed test?"
    a: "No. Preserve the relationship between runs, the correction and the evidence. A later result has its own configuration, fixture and scope."
  - q: "Can a different fixture turn a failed retest into proof of repair?"
    a: "Only if the changed scenario still establishes the required outcome and the difference is explained. An easier case may leave the original failure untested."
  - q: "Does this ledger create formal acceptance authority?"
    a: "No. It organises evidence. The project's authorised owners must decide the acceptance outcome and any conditions."
---

**Short answer:** Give each UAT execution its own evidence record and preserve how a correction relates to the original failure. Record configuration, fixture and expected outcome changes before interpreting a retest. A later pass should identify what it establishes, rather than rewriting the earlier run or concealing an untested original condition.

## How does a failed retest disappear from the report?

A fictional employee-access case fails. A change is applied, but the first retest still fails for the original role. A facilitator then uses an administrator account and gets the desired screen. The shared spreadsheet replaces failed with passed without keeping the intervening evidence.

The final cell no longer explains whose route works or whether the original requirement was repaired. The problem is evidence handling as well as test scope.

This article focuses on execution history. The [ordinary-user starter pack](/blog/2027/02/02/hrms-uat-prove-starter-results-as-ordinary-users/) supplies one possible scenario to which the ledger can be applied.

## What should each execution identify?

Keep scenario definition separate from execution result. The same scenario can be run several times against different builds or fixture states.

| Evidence item | Review question |
| --- | --- |
| Scenario/version | What requirement and expected result apply? |
| Configuration/build | Which implementation was exercised? |
| Fixture and role | Which starting data and authority were used? |
| Observation | What actually happened? |
| Result classification | Pass, fail, blocked or another agreed state? |
| Related correction | What was changed and why? |
| Acceptance decision | Who accepted which evidence and conditions? |

Do not infer a pass from lack of a newly reported defect. A blocked run or missing observation is not equivalent to a demonstrated outcome.

## Which inline ledger can be used?

Use one row per execution, linking rather than overwriting earlier runs:

| Run | Scenario/fixture | Build or change | Actual role | Observation/result | Earlier run linked | Next owner |
| --- | --- | --- | --- | --- | --- | --- |
| Original execution | ______ | ______ | ______ | ______ | ______ | ______ |
| First retest | ______ | ______ | ______ | ______ | ______ | ______ |
| Revised retest | ______ | ______ | ______ | ______ | ______ | ______ |

Below the ledger, record the expected outcome and any approved scenario change. Keep evidence references appropriately restricted; the report need not copy a full personnel document to show a denied retrieval.

## What does application documentation contribute?

The [Odoo 20 access-rights documentation](https://www.odoo.com/documentation/20.0/applications/general/users/access_rights.html) provides the role and permission context for an access scenario. It does not establish that an administrator's result represents the employee's ordinary route.

The [Documents reference](https://www.odoo.com/documentation/20.0/applications/productivity/documents.html) describes file organisation and access concepts. Storing screenshots or reports there does not by itself establish a complete UAT audit trail or acceptance process.

Verify the actual test-evidence arrangement. This ledger is a proposed operational artifact, not a claimed native test-management feature.

## What happens in the administrator-retest example?

The reviewer records the employee-role failure and the administrator observation as different executions. The latter can help diagnosis, but it does not establish that the employee requirement passes.

The issue owner identifies which correction remains needed. The next retest uses the intended role and relevant starting state, or clearly records why that test is blocked.

If the requirement changes legitimately, preserve the authorised revision and its relationship to the earlier expectation. Do not change it silently to match whatever the current implementation can do.

## How should a changed fixture be evaluated?

A fixture can change because the earlier data was wrong or because the new setup removes the condition that exposed the failure. Those explanations have different implications.

Record what changed and ask whether the original requirement is still exercised. For example, replacing a manager who is also an employee with an ordinary employee could bypass the combined-role boundary.

The [combined-role UAT guide](/blog/2027/02/09/hrms-uat-test-a-manager-who-is-also-an-employee/) illustrates why actor and relationship details belong in the execution evidence.

## What should the summary report show?

Present the current supported result and the material history needed to interpret it. A concise report need not repeat every diagnostic detail, but should not hide unresolved failures or claim a broader pass than the selected evidence supports.

Separate a technical repair from an authorised acceptance decision. A developer reporting fixed is a useful input; the project still needs its agreed verification and decision route.

Where the test cannot be repeated because a dependency is unavailable, record the limitation and the responsible next step. A deadline does not turn missing evidence into a pass.

## What demonstrates that the ledger works?

Use fictional runs containing an original failure, failed retest, administrator-only success, changed fixture and eventual intended-role result. Ask another reviewer to identify what is currently supported and what remains unresolved.

The ledger is ready when that reviewer can follow the chain without private explanation from the original tester. A final green cell is insufficient if the evidence underneath concerns another user, another scenario or a different decision.

*Official access and document text re-read on 19 December 2026 from retained December sources. Runs and outcomes are fictional; no UAT execution, defect repair or project acceptance was performed.*
