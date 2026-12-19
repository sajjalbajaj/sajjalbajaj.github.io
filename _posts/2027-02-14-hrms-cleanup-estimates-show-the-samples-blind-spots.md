---
layout: post
title: "HRMS Cleanup Estimates: Show the Sample's Blind Spots"
date: 2027-02-14 13:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Migration, Data Cleaning, Data Quality, ERP Cost, ERP Implementation, Best Practices]
hub: hr
description: "Scope HRMS data cleanup from a documented sample and its limits. Use an estimate worksheet that exposes unreviewed groups, decision effort and assumptions."
faqs:
  - q: "Can a clean sample prove that the complete personnel dataset needs little cleanup?"
    a: "No. Establish how the sample was chosen and which source groups or failure types it does not cover before using it to support an estimate."
  - q: "Should every rejected source row be priced as the same repair task?"
    a: "No. Format repair, identity investigation and policy interpretation can require different owners and effort. Classify the underlying work rather than counting errors alone."
  - q: "Does this article provide a guaranteed cleanup cost or sampling rule?"
    a: "No. It provides an assumption worksheet. Sample selection, estimate method and commercial terms need a justified basis for the actual project."
---

**Short answer:** Base a cleanup estimate on a documented sample, classified repair work and explicit unreviewed areas. Record how source groups were represented and which issues need business or specialist decisions rather than mechanical edits. A tidy demonstration file should not become an unsupported claim about the whole personnel dataset.

## How does a reassuring sample produce a weak estimate?

A fictional project supplies current office-employee rows for a migration trial. The sample imports with few issues. The estimate assumes similar work across the complete dataset, which also contains several historical sources and relationship types absent from the sample.

Later failures need identity investigation and authorised interpretation, not just date-format correction. The initial result was valid for the supplied file; the extrapolation exceeded its evidence.

This article focuses on the basis for estimating cleanup. The broader [payroll implementation work-package guide](/blog/2027/02/07/hrms-payroll-estimates-price-the-work-around-the-engine/) owns the overall delivery scope and should be used for costs beyond this data task.

## What should be known about the sample?

Describe the source population, extraction basis and selection method. Record who selected the rows and whether convenient or already repaired records were overrepresented.

A small sample can still expose valuable failure mechanisms. Its limits should be stated rather than concealed behind a precise error percentage.

| Sample characteristic | Estimation question |
| --- | --- |
| Source systems | Which sources are represented or absent? |
| Record history | Current-only or relevant historical relationships? |
| Organisational scope | Which entities and arrangements are included? |
| Prior preparation | Were records repaired before the trial? |
| Exceptions | Which known unusual cases were deliberately examined? |
| Unknown coverage | What cannot yet be inferred about the full dataset? |

This is an evidence checklist, not a universal statistical sampling method or sample-size prescription.

## Which failure classes should be separated?

A formatting issue may have a repeatable rule. An ambiguous person identity needs evidence and an authorised decision. An unclear employment relationship can require specialist review before the target mapping is known.

Do not assign the same effort assumption to each rejected row solely because the importer returns one error per row. A repeated technical symptom can conceal different causes, while one source defect can affect many related records.

The [Odoo 20 import documentation](https://www.odoo.com/documentation/20.0/applications/essentials/export_import_data.html) provides the technical transfer context and discusses practical import considerations. It does not estimate the organisation's source quality or supply authority to reinterpret its personnel history.

## Which estimate worksheet can be used?

Create one row per meaningful cleanup class and identify the basis of any quantity or effort estimate:

| Field | Estimate assumption |
| --- | --- |
| Source group and sample reference | ______ |
| Observed failure mechanism | ______ |
| Required repair or decision | ______ |
| Mechanical versus case-specific work | ______ |
| Evidence and responsible owner | ______ |
| Quantity basis and unreviewed population | ______ |
| Effort basis and stated uncertainty | ______ |
| Revalidation and repeat-import work | ______ |
| Trigger for revising the estimate | ______ |

Keep unresolved business decisions out of an apparently automatic repair allowance. The estimate should show that the owner must first establish what the correct data means.

## What happens in the current-office sample example?

The delivery owner records that the trial does not cover historical relationships and the additional sources. They classify the observed formatting work separately from unreviewed identity and mapping questions.

The project can inspect further representative cases through the appropriate restricted process and revise the basis. It should not invent a whole-population error rate from the original convenience sample.

If work must be estimated before that review, the commercial and delivery assumptions should explicitly identify the excluded or uncertain groups. A broad sentence saying “data supplied clean” is less useful than a defined acceptance condition and owner.

## How should repair effort include verification?

A source correction needs a check that it produces the intended target result. Include the controlled rerun, relationship verification and relevant exception reconciliation, not only time to edit the file.

A repair can also affect records that appeared valid before the change. For example, correcting a shared reference may change several mappings. The estimate needs a supported way to assess that consequence rather than assuming every edit is isolated.

The [attachment-identity test guide](/blog/2027/02/13/hrms-migration-check-attachments-against-person-identity/) provides one specific example of validation beyond file counts.

## What should cause the estimate to change?

Define triggers such as another source system, a materially different arrangement, a new target mapping or evidence that an assumed repeatable repair needs case-by-case decisions.

Preserve the earlier basis and the reason for revision. A changed estimate can be appropriate when new evidence changes scope; it should not be presented as though the original sample always established that scope.

Do not use uncertainty to avoid any useful estimate. The objective is a bounded, explainable commitment that distinguishes supported work from questions still awaiting evidence.

## What establishes estimate readiness?

Ask data, delivery and business owners to trace a representative failure from source observation to repair, verification and ownership. Check which populations remain unreviewed and whether their effect is visible in the estimate.

Use fictional rows for demonstration where possible, with restricted review of actual data only through authorised arrangements. No public estimate pack needs a copy of private personnel history.

The estimate is ready when another reviewer can understand why its assumptions are reasonable and what evidence could change them. An importer accepting a neat sample is useful technical evidence, but insufficient as a promise about the cost of cleaning everything else.

*Official import text re-read on 17 December 2026 from the retained December cache. Samples and costs are hypothetical; no source-quality survey, statistical estimate or project price was produced.*
