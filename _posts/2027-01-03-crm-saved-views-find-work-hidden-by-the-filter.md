---
layout: post
title: "CRM Saved Views: Find Work Hidden by the Filter"
date: 2027-01-03 10:00:00 +0530
editorial_track: crm
tags: ["CRM", "Odoo", "Odoo 20", "Reporting", "Sales Management", "Data Quality", "Productivity", "Best Practices"]
hub: sales
description: "Find CRM records hidden by saved filters before recreating work. Check search logic, dates, archives and access using a known opportunity reference."
faqs:
  - q: "Does a missing CRM record mean it was deleted?"
    a: "No. A saved filter, date range, archive state, selected company or access rule may prevent it appearing. Trace a known reference before creating another record."
  - q: "Will a shared CRM view show everyone identical results?"
    a: "Not necessarily. Odoo documents that shared searches can return different results where access rights differ. Sharing a search does not grant access to the underlying records."
  - q: "Should I remove all filters to fix a missing opportunity?"
    a: "Use a controlled diagnostic and preserve the original view first. Compare the intended conditions with a known record, changing one relevant condition at a time rather than replacing the team view without understanding the cause."
---

**Short answer:** When CRM work disappears from a saved view, test the selection before recreating the record. Preserve the original search, trace a known opportunity and check filter logic, dates, archive state and authorised visibility. A record absent from one view is not evidence that it has been deleted or that the team needs another opportunity.

## Which record is actually missing?

Ask for a stable opportunity reference, the expected owner and why the user believes it should appear. “Yesterday I had twelve cards” is useful context but does not identify the missing work. A reassignment, completed sale or archive action can legitimately change that number.

Keep the original view name and visible conditions. A screenshot helps describe the symptom, but the selected company, user's permissions and saved search definition can also matter. Diagnose using an ordinary user with the affected role; an administrator's unrestricted view may conceal the real issue.

## What does the saved search select?

Odoo's [search, filter and grouping guidance](https://www.odoo.com/documentation/20.0/applications/essentials/search.html) explains that default selections vary by view. It documents AND and OR matching, saved favourites and further filters applied while a favourite is in use. It also notes that shared searches can show different results because of access rights.

Read the actual rule rather than interpreting the favourite's name. “My follow ups” might select records assigned to the original author, or a fixed period that has now passed. A user can reasonably trust the label while the saved conditions no longer represent the intended queue.

Grouping changes how records are organised; filtering changes which records qualify. A collapsed group can hide a card from immediate view without excluding the underlying record. Establish which behaviour is present before editing the conditions.

## How can one wrong condition empty a useful queue?

Consider an illustrative queue intended to show opportunities owned by the current salesperson, still open, and either overdue for action or lacking a next activity. A mistaken rule requires a record to be both overdue and without an activity. Depending on the available fields and their meanings, this can exclude the very records the queue should expose.

Write the intended logic in words first. Then choose examples that distinguish it:

| Example record | Intended result |
| --- | --- |
| Open, assigned to user, overdue activity | Included |
| Open, assigned to user, no next activity | Included |
| Open, assigned to another user | Excluded from this personal queue |
| Won, with an old activity | Excluded if the queue concerns open work |

This is a requirements example, not a ready-made Odoo domain. The exact fields and empty-value behaviour need verification in the installed view.

## How should dates be checked?

Distinguish creation date, expected closing date and activity deadline. An opportunity created last year can still require action today. A view filtered to this year's creation date can therefore omit current work without any record error.

Check whether a date filter is relative or fixed. A historical monthly snapshot should remain fixed, while a current follow-up queue usually needs a deliberately moving window. If a timestamp is involved, inspect the relevant timezone and boundary cases rather than assuming a displayed day represents the same interval for every user.

Do not remove the date condition permanently merely because it reveals the missing record. Decide which date belongs to the business question and correct the view accordingly.

## When is the issue visibility rather than selection?

If authorised direct access finds the record for one user but not another, review assignment, company context and applicable access configuration. A shared favourite does not grant permission. Avoid broadening access merely to make two screenshots agree.

Archived records require a separate check. Archiving may be appropriate for an inactive requirement, but it is different from proving that the commercial work is complete. If an active opportunity was archived accidentally, restore it through the authorised process and retain the explanation.

Recreating the opportunity can make the original harder to find and inflate the pipeline. Resolve the selection or access problem before adding another representation of the same requirement.

## What evidence closes the diagnosis?

Record the original condition, the known example it excluded and the revised expected behaviour. Test included and excluded cases as the affected user, then confirm the correction does not reveal unrelated work or remove another important condition.

Give the favourite a name matching its actual purpose and identify an owner for future changes. A reliable saved view should let users explain why a specific record belongs there. This check establishes that operational visibility; it does not replace an access review or recover genuinely deleted data.

*Source review: 13 December 2026. Product references identify the documented building blocks; the scenarios and acceptance methods are illustrative recommendations, not client results or live tests.*

For help turning these decisions into a workable process, see [Odoo consulting](/services/odoo-consulting/).
