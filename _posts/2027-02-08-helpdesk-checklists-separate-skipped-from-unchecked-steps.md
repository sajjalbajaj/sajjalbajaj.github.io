---
layout: post
title: "Helpdesk Checklists: Separate Skipped From Unchecked Steps"
date: 2027-02-08 08:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Knowledge, Quality, Data Quality, Studio, Operations, Support, Best Practices]
hub: services
description: "Design support checklists that separate completed, failed, inapplicable and untested steps. Preserve uncertainty rather than reading every blank as a pass."
faqs:
  - q: "Should every support checklist become a long form?"
    a: "No. Use explicit outcomes at decisions where an empty box could change the next action. Simple acknowledgements may still suit a checkbox if its meaning is clear."
  - q: "Can an agent mark a step not applicable without explanation?"
    a: "Only where its applicability rule makes that conclusion clear. A reason or supporting reference is needed when excluding the step would affect the supported outcome."
  - q: "Does a required selection prove the check was performed?"
    a: "No. It can require an entered value, but evidence and review must establish what was checked. A compulsory field can still contain an unsupported assertion."
---

**Short answer:** Give consequential checklist steps explicit outcomes: completed with the expected result, performed with a different result, not applicable under a stated rule, or not yet tested. Keep the reason for a skipped or blocked step. A blank checkbox cannot reliably distinguish these situations, and a fully populated form does not prove that the investigation supports closure.

## Why does a completed checklist leave the next agent guessing?

A support worksheet has five boxes. Three are ticked and two are empty. The receiving specialist cannot tell whether the last checks failed, were impossible with the available access, or simply did not apply to this request.

The first agent believes the handover is complete because every relevant step was considered. The specialist sees unfinished work. Both interpretations fit the form, so the customer is asked to repeat checks while the case waits.

This is a recording problem at an individual step. The wider design of branches and stopping conditions belongs in [usable internal support procedures](/blog/2026/12/29/helpdesk-keep-support-procedures-usable-during-real-work/). Here the task is to make the meaning of a recorded check recoverable.

## Which states actually change the decision?

Start with the question the next reader needs answered. Avoid introducing extra statuses just because the form designer can add them.

| Recorded outcome | Meaning the process should establish | Suitable continuation |
| --- | --- | --- |
| Expected observation confirmed | The named check was performed and produced its defined result | Continue through the relevant branch |
| Different observation | The check ran but did not support the expected conclusion | Preserve the observation and investigate |
| Not applicable | An explicit condition excludes this check | Record the applicable rule or reason |
| Blocked | The check cannot currently be performed | Identify the blocker and next owner |
| Not assessed | No supported conclusion has been entered | Leave the work visibly outstanding |

A blocked check and an inapplicable check are particularly easy to confuse. Missing permission does not make a required test irrelevant. It makes the test unavailable to the current actor.

## What does the product example establish?

Odoo 20 Studio's [field-type reference](https://www.odoo.com/documentation/20.0/applications/studio/fields.html) describes a checkbox as a true-or-false value and a selection as one value from a predefined set. Those are different recording structures.

The reference does not prescribe this checklist model, certify entered results or provide an automatic exception policy. An implementation must decide where the fields belong, who may update them and what validation is justified. A generic worksheet can be reviewed before any platform changes are considered.

Do not migrate historic empty boxes into “not applicable” simply to tidy the data. Unless another record explains the original meaning, that would convert missing information into an invented conclusion.

## Which inline worksheet exposes the ambiguity?

Consider a fictional support team investigating a missing export. Its procedure contains three checks. The following rows illustrate possible records, not observed customer results.

| Check and expected observation | Outcome | Supporting observation | Implication |
| --- | --- | --- | --- |
| Confirm the report includes the intended period | Expected observation confirmed | The selected range includes the stated day | Continue to output selection |
| Compare the authorised export history | Blocked | Current role cannot open that history | Specialist must inspect it; no duplicate export requested |
| Check the optional archive destination | Not applicable | This account has no approved archive destination configured | Skip only this branch |
| Your required check | Not assessed | No observation recorded | Keep outstanding |

The second row must not be made green because the agent finished their own available work. The team can accept a handover while still recognising that the customer outcome remains unproven.

Keep references safe and proportionate. A worksheet needs the report and permitted evidence reference, not passwords, full private exports or unnecessary customer identifiers.

## How should the fictional case continue?

The specialist accepts the history check and discovers an earlier export still processing. That proposed observation would change the next decision: generating another export may be unnecessary. The original agent's blocked state preserved the reason they stopped without claiming that no previous job existed.

If the specialist instead finds no relevant history, they record that limited observation and its search scope. Neither conclusion should be entered retrospectively as if the first agent had performed the check.

A shared case can hold successive observations with their actors and timing. The accepted record should distinguish correcting a mistaken entry from adding evidence that became available later.

## What happens when a step was performed only partly?

State what part was completed. “Checked permissions” might mean opening the menu, comparing one role or attempting the actual export. These activities do not establish the same result.

Where partial completion matters, use a concise observation rather than forcing it into a misleading binary outcome. If the form supports only a fixed state, the supporting note must explain the remaining scope and the next action.

Do not add “passed with exception” as a universal escape route. Name the exception and who can accept its consequence. Otherwise a qualified result becomes indistinguishable from a normal pass in reporting.

## How can the recording design be accepted?

Ask two reviewers to interpret an expected result, a failed observation, an unavailable permission and a genuinely irrelevant step. They should reach the same conclusion about what remains to be done without questioning the original author.

Check exports and dashboards too. If several states are collapsed into a single completed flag, the summary must not imply that every underlying test passed. Preserve the distinction that the operational decision needs.

Retain the sample records, applicability rules and unresolved ambiguities. The useful outcome is an understandable record of the work, including uncertainty, rather than a cosmetically complete checklist.

*The official Odoo 20 field reference was reviewed on 19 December 2026 using its earlier retrieved cache. The export case and worksheet are fictional; no configuration or live test was performed.*

For help improving support evidence and handovers, see [consulting services](/services/).
