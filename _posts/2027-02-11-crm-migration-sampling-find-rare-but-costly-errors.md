---
layout: post
title: "CRM Migration Sampling: Find Rare but Costly Errors"
date: 2027-02-11 11:00:00 +0530
editorial_track: crm
tags: ["CRM", "Migration", "Data Import", "Data Quality", "Reporting", "Sales Management", "Implementation", "Best Practices"]
hub: sales
description: "Choose CRM migration checks that cover rare but costly errors. Combine population reconciliation with targeted cases instead of trusting a small sample."
faqs:
  - q: "Does a passing sample prove the whole CRM migration is correct?"
    a: "No. State which populations and failure modes were checked and which remain untested. A small sample can miss a rare relationship or high-impact exception."
  - q: "Should sampling replace full count reconciliation?"
    a: "No. Counts, identity reconciliation and task-level checks address different questions. Use appropriate checks together rather than treating one as a universal substitute."
  - q: "Does this guide prescribe a statistical sample size?"
    a: "No. It provides a risk-based selection worksheet. Formal statistical conclusions require an appropriate sampling design and expertise."
---

**Short answer:** Choose migration checks from the relationships and failure consequences that matter, while retaining appropriate population reconciliation. Add deliberate cases for rare structures rather than relying only on convenient ordinary records. A passing sample should support a bounded statement about what was checked, not a claim that every migrated relationship is correct.

## Which rare case could change the release decision?

A migration can handle thousands of straightforward contacts while failing the one account with several legal buyers, restricted attachments or a shared mailbox. A random-looking selection of familiar customers may never exercise that structure.

Identify the failure modes before selecting records. High value is one possible consideration, but not the only one. An incorrect notification audience or lost active commitment can matter even on a modest opportunity.

The [account and contact validation guide](/blog/2026/12/13/crm-migration-account-contact-validation/) addresses relationship checks. This worksheet decides which cases those checks must cover.

## What does the product documentation support?

Odoo's [import guidance](https://www.odoo.com/documentation/20.0/applications/essentials/export_import_data.html) describes external identifiers and relationship mapping. Correct configuration still needs verification against the actual source identities and intended destination model.

No native risk-based sampling tool or statistical assurance is assumed. The proposed selection method is an additional acceptance discipline for a cross-system migration.

Use approved test or review access; selecting a sensitive case does not justify broadening its audience unnecessarily.

## Fictional selection problem

A dataset contains many simple single-company contacts and a small number of complex cases. The first rehearsal checks ten easy records because the sales team recognises their names.

| Structure | Risk not tested by the easy sample | Targeted evidence |
| --- | --- | --- |
| Shared mailbox, several people | Incorrect identity merge | Distinct roles and histories remain explainable |
| Several purchasing entities | Wrong legal customer mapping | Source IDs and destination references reconcile |
| Restricted attachment | Wider destination disclosure | Normal permitted and denied roles checked |
| Recent owner change | Lost next action | Current accountable owner can act |
| Repeated import | Duplicate business work | Stable identity and reviewed repeat behaviour |

The table is fictional. It does not establish a frequency or error rate in an actual migration.

## Copyable coverage worksheet

| Failure mode | Affected population | Selection rationale | Case references | Expected evidence | Observed result | Residual gap |
| --- | --- | --- | --- | --- | --- | --- |
| [Specific consequence] | [Known subset or unknown coverage] | [Ordinary/boundary/rare structure] | [Controlled IDs] | [Independent expectation] | [Pass/fail/unresolved] | [Owner and decision] |

Keep a separate population bridge for included, migrated, excluded and unresolved records. Equal totals do not establish correct identities, while a good case walkthrough does not establish complete population coverage.

Record why a selected case represents the intended structure. Do not claim representativeness merely because a reviewer recognises the customer name.

## Which selection approaches can coexist?

Use broad reconciliation where it is reliable, targeted checks for known risky structures and an appropriately designed wider sample where useful. Their results should remain distinguishable.

A targeted rare case is valuable for finding a failure but does not estimate its prevalence. A representative statistical sample answers another question and needs its own design, frame and treatment of missing evidence.

Avoid reporting an error percentage from a deliberately risk-heavy case set as though it described the whole migration population.

## What happens when a targeted case fails?

Investigate the affected transformation and population, not only the one displayed record. A relationship mapping defect can require identifying every record using the same rule.

After correction, repeat the failed case and relevant contrasting cases. Preserve the failure and repair references so the evidence does not become a collection of final success screenshots.

Do not keep expanding testing indefinitely without a decision framework. The responsible owner needs the affected scope, remaining uncertainty and business consequence to decide the next step.

## How should unavailable cases be treated?

Record why the evidence or access is unavailable and the resulting limitation. An untested restricted relationship should not be marked passed because the migration completed without an error message.

Where a safer fictional structure can verify the technical path, distinguish that result from validation of actual migrated content. Both can contribute evidence without being interchangeable.

## What makes the coverage review complete?

A reviewer should trace each material failure mode to an appropriate test or a visible unresolved gap. The final statement should identify the checked scope and release decision, rather than promise perfection.

This method supports deliberate acceptance planning. It does not prescribe a universal sample size, certify statistical confidence or guarantee discovery of every rare error.

*Primary source scope reviewed on 17 December 2026. Worksheets and cases are fictional; no live CRM test, customer result or search-performance improvement is claimed.*
