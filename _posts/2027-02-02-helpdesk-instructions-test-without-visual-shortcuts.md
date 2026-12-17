---
layout: post
title: "Helpdesk Instructions: Test Without Visual Shortcuts"
date: 2027-02-02 09:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Knowledge, Website, Training, Quality, Customer Support, Documents, Best Practices]
hub: services
description: "Check support instructions without relying on colour, shape or screenshot position. Use named controls and clear outcomes to make tasks easier to follow."
faqs:
  - q: "Must a support article remove every screenshot?"
    a: "No. Images can help explain context. The essential instruction should not depend only on seeing colour, shape or a location in the image."
  - q: "Does rewriting visual instructions prove the whole site meets WCAG?"
    a: "No. This is a bounded content check. Complete accessibility evaluation includes other requirements and the actual application and assistive-technology experience."
  - q: "Can the article fix a control that has no usable name in the application?"
    a: "It can describe a limitation and an assistance route, but the application may need a separate correction. Better prose does not repair every interface barrier."
---

**Short answer:** Describe the action through a control's meaningful name and purpose rather than only its colour, shape or screen position. Keep screenshots as supporting context and verify that the written sequence still identifies the task and expected outcome without them. Record application barriers separately. This exercise improves a specific instruction path; it does not certify the accessibility of the whole website or product.

## Which apparently clear instructions fail this check?

A guide says, “Choose the green symbol on the right, then select the small circle below it.” The author knows the screen and recognises the controls immediately. Another reader cannot identify either action from the text alone.

The same wording can also fail after a layout change, on a smaller display or when an image does not load. Adding a larger screenshot may help some readers while leaving the essential identification problem untouched.

The review should establish which control and result the author means, then make that meaning available in the written instruction.

## What does the relevant W3C guidance say?

W3C's [explanation of WCAG 2.2 sensory characteristics](https://www.w3.org/WAI/WCAG22/Understanding/sensory-characteristics) describes instructions that do not rely solely on sensory attributes such as colour, shape or visual location. It also explains that visual cues can remain useful when another way of identifying the control is provided.

That is the narrow basis for this content review. It is not a claim that a text rewrite meets every accessibility requirement or that a particular business application is accessible.

Use the actual interface labels and appropriate evaluation expertise where the issue extends beyond the article's wording.

## Which rewrite pack can an editor use?

The controls and screens below are fictional. The revisions illustrate intent rather than real product instructions.

| Fragile instruction | What is missing? | Candidate revision to verify |
| --- | --- | --- |
| “Press the green button.” | A name and action | “Select Submit request to send the form.” |
| “Use the second box on the right.” | Field identity | “Enter the order reference in Order number.” |
| “Check the red rows.” | Meaning of the state | “Review rows labelled Action required.” |
| “Follow the arrows in the screenshot.” | Written sequence | Provide the named steps and outcome beside the image |
| Your instruction | Unavailable sensory cue | Named control, purpose and expected observation |

Do not publish a candidate label unless it matches the actual supported interface. Inventing a name can make the text sound accessible while directing readers towards a control that does not exist.

## How does a fictional return-form review work?

Consider a fictional supplier's article explaining how to request a return. Its screenshot highlights a coloured icon but the instructions never name the action.

The reviewer checks the relevant interface and finds that the visible action is labelled “Request review”. The old wording also incorrectly implies that selecting it authorises the return.

The proposed correction identifies the control and explains the resulting state: a review request is submitted, after which an authorised decision is communicated. The screenshot remains as supplementary orientation, with an appropriate text description.

This example is fictional. No interface, assistive technology or customer journey has been tested here.

## How should the review be run?

Give a reviewer the written instructions without relying on the screenshots or colour references. Ask them to identify the intended control, information required and expected result at each step.

Record where they need to guess. A guessed action that happens to work does not establish that the instruction is adequate.

Then inspect the real application through the organisation's approved evaluation process. An article can name a control correctly while the control itself remains difficult or impossible to reach for some users.

## Which observations belong in the result record?

Use a concise record for the article version, relevant product interface, tested task and identified gap. Distinguish content correction from application correction.

| Step reference | Named action identifiable from text? | Outcome explained? | Content or application gap | Next check |
| --- | --- | --- | --- | --- |
| Fictional step 2 | No, colour only | Yes | Content | Verify actual control label |
| Fictional step 4 | Yes | No | Content | State what submission means |
| Your step | Observed answer | Observed answer | Bounded finding | Specific follow-up |

This record is an inline worksheet. It is not a downloadable audit certificate or evidence that a test has already passed.

## What should happen when the interface lacks a usable name?

Report the application gap to its responsible owner and provide a truthful assistance route. Do not require the reader to infer a control solely from its visual position because the article author cannot change it.

Avoid renaming the control privately within one guide without explanation. That can create inconsistent terminology across support, training and the application.

Where a temporary description is appropriate, make its scope clear and keep the underlying issue owned. The article should not imply that an unsupported workaround is the normal accessible path.

## How should screenshots and references be maintained?

Keep the image tied to the supported interface and task. Review surrounding text when labels change, not only the screenshot file itself.

Check image descriptions and captions for useful meaning rather than repeating “screenshot”. Avoid putting essential instructions exclusively inside the image, where text presentation and search can differ.

The point is redundancy of useful meaning, not an image-free policy. Different readers can benefit from different representations of the same task.

For the separate internal procedure and exception review, see [keeping support procedures usable during real work](/blog/2026/12/29/helpdesk-keep-support-procedures-usable-during-real-work/).

*Primary W3C explanatory guidance reviewed on 15 December 2026. The examples are fictional; no accessibility conformance or executed evaluation is claimed.*

For help making support instructions practical and clear, see [consulting services](/services/).
