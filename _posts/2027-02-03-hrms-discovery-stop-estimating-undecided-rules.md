---
layout: post
title: "HRMS Discovery: Stop Estimating Undecided Rules"
date: 2027-02-03 13:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, ERP Implementation, Planning, Studio, Employees, Quality, Best Practices]
hub: hr
description: "Separate HRMS policy decisions from software gaps during discovery. Use a decision log to expose estimate assumptions and the owner needed to resolve each."
faqs:
  - q: "Is every disputed workflow behaviour a software defect?"
    a: "No. First establish the intended rule and authority. An undefined policy, missing evidence and a proven implementation gap require different actions."
  - q: "Can a supplier estimate work while policy questions remain open?"
    a: "It can provide a clearly bounded estimate with explicit assumptions or alternatives. It should not present unresolved business decisions as settled implementation scope."
  - q: "Does configurable automation decide the correct HR policy?"
    a: "No. Configuration can implement an authorised rule, but the responsible organisation and specialists must establish what should apply."
---

**Short answer:** Classify discovery questions before treating them as software work. Separate undefined policy, disputed source evidence, missing capability and an implementation that fails an agreed rule. Give unresolved decisions an owner and show their effect on estimates. A configuration option cannot settle a policy the organisation has not authorised.

## Why does a simple request produce an unreliable estimate?

In a fictional workshop, one manager says a particular absence request should go directly to HR. Another says the line manager must decide first. The supplier is asked to estimate “fix the approval workflow” before anyone confirms which statement represents the approved process.

The supplier can price one sequence, but that estimate may become irrelevant when the policy owner chooses another. Adding a generic contingency does not make the underlying scope understood.

This article concerns discovery classification and estimate readiness. It does not interpret absence entitlements or prescribe an approval policy.

## What categories should the decision log distinguish?

Use categories that point to different next owners. They need not be product statuses; they are a workshop discipline.

| Category | Evidence needed before implementation |
| --- | --- |
| Policy undecided | Authorised interpretation or new policy decision |
| Source unclear | Verified facts or authoritative record |
| Capability unverified | Exact product or implementation demonstration |
| Agreed rule not met | Reproducible difference between expected and actual behaviour |
| Scope change proposed | Decision about adding or changing an accepted requirement |

Do not categorise a gap merely from the person reporting it. A technical team can uncover a policy ambiguity, and an HR team can identify a reproducible software failure.

## How should the fictional approval question be classified?

The workshop first asks for the applicable approved process and its period. If no authoritative interpretation is available, the item remains a policy decision rather than a confirmed defect.

If the policy clearly establishes the sequence, the next question is whether the proposed tool can support it. That requires a capability review. Only an observed mismatch against the agreed expectation supports calling the implementation wrong.

The sequence prevents the team from repeatedly rebuilding a workflow in response to whichever participant most recently described it.

## What can product documentation establish?

The [Odoo 20 Studio approval-rule documentation](https://www.odoo.com/documentation/20.0/applications/studio/approval_rules.html) describes configurable approval steps, responsible approvers and conditions. It establishes mechanisms to examine, not the organisation's correct approval authority.

The [automated-action documentation](https://www.odoo.com/documentation/20.0/applications/studio/automated_actions.html) provides a separate context for triggers and actions. A feature appearing in the documentation does not prove that a particular installed workflow meets the exact requirement.

Use documentation to narrow the capability question, then verify the applicable edition, release and configuration. Do not turn a generic feature label into a promise that every undecided process is already supported.

## Which worksheet can the discovery team reuse?

Record one item per unresolved decision rather than combining several questions under “HR workflow”.

| Field | Entry |
| --- | --- |
| Decision or reported gap | ______ |
| Category and reason | ______ |
| Applicable process and period | ______ |
| Evidence already available | ______ |
| Decision owner or capability reviewer | ______ |
| Alternatives requiring comparison | ______ |
| Estimate assumption if unresolved | ______ |
| Work blocked or safely independent | ______ |
| Required decision date and next review | ______ |

The estimate-assumption field should be specific. “Subject to requirements” says little; “estimate assumes one manager decision and no external approval” identifies a meaningful dependency.

## How should delivery estimates reflect uncertainty?

Separate work whose basis is agreed from work that depends on a pending decision. Where useful, estimate alternatives on a comparable basis rather than selecting an unapproved rule silently.

Identify consequences such as another role, integration, document or acceptance scenario. The concern is not only development effort. Policy clarification can affect data preparation, training and specialist review.

Do not invent a percentage allowance for every unresolved item. The appropriate estimate method depends on the work and available evidence. The article offers a decision log, not a pricing formula.

## Which work can continue while a policy question is open?

The team may still prepare fictional fixtures, document existing source records or test an independent standard capability. State which work does not rely on the unresolved assumption.

Avoid encoding a provisional default into production-like configuration without marking it as provisional. A temporary demonstration can become an apparent policy if later reviewers do not know why it was chosen.

The earlier [HRMS rule-conflict guide](/blog/2027/01/16/hrms-rule-conflicts-explain-which-policy-won/) addresses competing applicable rules during operation. Discovery should resolve or explicitly carry those questions before treating them as settled implementation behaviour.

## How should a resolved item be closed?

Link the authorised decision or verified capability evidence, state its scope and update the affected requirements and estimate assumptions. A meeting note saying “discussed” is not necessarily the decision needed.

If the decision changes an earlier agreed scope, preserve that relationship rather than rewriting the estimate history to imply it was always included. The delivery team and reviewers need to understand which baseline changed.

## What makes the log ready for project review?

Ask the process owner and delivery owner to classify the same representative items independently, then resolve material differences. Use the fictional approval dispute, a missing source date and a reproducible permission failure as distinct examples.

The log is useful when each open item has a clear next decision and its effect on delivery is visible. It should reduce guesswork about scope, while leaving policy authority with the people responsible for it.

*Official Studio text reviewed on 15 December 2026 from the retained December cache. Workshop cases and estimate entries are fictional; no policy interpretation, software defect or project price is asserted.*
