---
layout: post
title: "CRM Discovery: Identify Decisions Hidden in Spreadsheets"
date: 2027-02-09 10:00:00 +0530
editorial_track: crm
tags: ["CRM", "Sales Management", "Implementation", "Customer Management", "Data Quality", "Team Communication", "Planning", "Best Practices"]
hub: sales
description: "Discover CRM decisions hidden in spreadsheets before designing fields. Trace formulas, overrides and lookup owners with a decision extraction worksheet."
faqs:
  - q: "Should a spreadsheet formula be copied directly into CRM?"
    a: "First establish the business decision and whether the formula still represents it. Historic workarounds, hidden exceptions and manual overrides may not belong in the new process."
  - q: "Does a coloured cell establish an approved rule?"
    a: "No. Determine what the colour means, who applies it and what action depends on it. An unexplained visual convention is an investigation lead."
  - q: "Should every spreadsheet column become a CRM field?"
    a: "No. Keep only information and logic needed for an understood decision, supported history or approved reporting purpose."
---

**Short answer:** Trace the decisions a spreadsheet supports before translating its columns and formulas into CRM. Identify the input source, calculation, manual override and action someone takes from the result. A cell can look like ordinary data while functioning as an undocumented approval or prioritisation rule.

## Which decision is hidden behind the workbook?

Ask the user to complete a real type of task using fictional data. Observe which sheets they open, which values they change and which apparent results they ignore.

A formula may calculate a suggested value while the final decision follows a phone conversation. A manually applied colour may carry more operational meaning than several numeric columns. Neither should be treated as an authoritative requirement without investigation.

The existing [discovery guide](/blog/2026/10/28/odoo-discovery-phase-deliverables/) describes the wider requirements exercise. This worksheet focuses on extracting a decision from an existing workbook.

## What does a field model establish?

Odoo's [Studio field guidance](https://www.odoo.com/documentation/20.0/applications/studio/fields.html) describes stored fields, field types and interface representation. Those mechanisms do not decide which spreadsheet logic is valid or whether an override should remain permitted.

No automatic spreadsheet-to-CRM rule conversion is assumed. The investigation should produce a business decision that can then be implemented and tested through a supported design.

## Fictional workbook example

A sales coordinator uses a workbook with a suggested proposal priority. The displayed label draws on several sources:

| Workbook element | What appears to happen | Question to investigate |
| --- | --- | --- |
| Project date | Entered from a customer email | Requested date or confirmed decision date? |
| Lookup table | Assigns a regional specialist | Who maintains it and when does it apply? |
| Formula | Marks near-term projects urgent | Which threshold and business reason? |
| Red cell | Overrides normal queue | Customer impact, management request or missing information? |
| Final export | Used in the morning review | Which decisions are actually taken from it? |

Copying the formula alone would miss the red-cell convention. Copying every red cell as an approved urgency would also be wrong when the colour sometimes means missing data.

## Copyable decision extraction worksheet

| Element/reference | Input and source | Meaning of output | Manual change | Consumer/action | Owner | Keep, change or retire? |
| --- | --- | --- | --- | --- | --- | --- |
| [Sheet/cell/range] | [Evidence and refresh] | [Business interpretation] | [Who/why] | [Decision made] | [Accountable role] | [Reviewed disposition] |

Use a separate row where the same column has different meanings. A single “priority” field may combine response urgency, commercial value and management attention, which can require separate decisions.

The worksheet should link to controlled evidence rather than publish private customer data or workbook exports.

## How are competing explanations resolved?

Compare a normal example, an override and a case where users disagree. Ask what outcome would be wrong and why. If two people interpret the same label differently, record the unresolved definition before choosing a CRM field type.

Inspect whether an external lookup is current. A technically correct formula can apply an obsolete mapping. Conversely, a manual correction may be a valid exception or a workaround for broken data.

Do not treat the longest-serving user as automatically the policy owner. Identify who can authorise the rule and its exceptions.

## What should happen to redundant logic?

Some workbook steps exist only because systems do not share data. Others preserve genuine business judgement. Decide which category each step belongs to before promising that CRM will remove it.

A duplicate calculation can sometimes be retired once the authoritative source is available. An approval decision cannot be removed merely because a formula can produce a number faster.

Record any current purpose the workbook will retain during transition. Otherwise staff may keep updating an unofficial copy because a necessary output was never included in the new process.

## How does the discovery result become testable?

Write a short rule in ordinary language and retain the examples that distinguish it. For instance, a requested project date should not create a delivery commitment without the required confirmation.

Specify the inputs and accountable decision, then ask the implementer to demonstrate the approved normal and exception cases. A matching screen layout is weaker evidence than a matching business result.

Where the rule remains unclear, make that uncertainty visible in the estimate and scope. Do not hide it in a generic configuration task.

## What evidence completes the investigation?

A reviewer should trace an output back to its source, explain permitted overrides and identify who acts on it. Test whether another authorised user reaches the same interpretation from the worksheet.

This establishes an understood requirement. It does not guarantee automated conversion, eliminate every spreadsheet or prove that existing formulas are correct.

*Primary source scope reviewed on 17 December 2026. Worksheets and cases are fictional; no live CRM test, customer result or search-performance improvement is claimed.*
