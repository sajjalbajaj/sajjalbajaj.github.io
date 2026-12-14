---
layout: post
title: "CRM Campaign Suppression: Propagate a Customer Preference"
date: 2027-01-26 11:00:00 +0530
editorial_track: crm
tags: ["CRM", "Odoo", "Odoo 20", "Email Marketing", "Privacy", "Integration", "Data Quality", "Best Practices"]
hub: sales
description: "Propagate CRM marketing preferences across lists and other tools. Verify scope and suppression so an import or duplicate record does not restart messages."
faqs:
  - q: "Does unsubscribing from one list always suppress every message?"
    a: "No. Establish the requested scope and product behaviour. Odoo distinguishes list unsubscription from blacklisting marketing emails, and transactional messages are a separate category."
  - q: "Can a fresh import override a customer marketing preference?"
    a: "It should not do so merely because the imported record appears new. Reconcile the applicable identity and preference through the approved process before sending."
  - q: "Is this a universal legal rule for marketing consent?"
    a: "No. It describes operational propagation and verification. Applicable law, permitted communication and the interpretation of a request require the responsible privacy or legal process."
---

**Short answer:** Treat a customer marketing preference as a scoped instruction that must reach the systems sending the relevant messages. Distinguish a list-specific unsubscribe from a broader marketing exclusion, and verify that imports or duplicate records do not bypass it. Keep necessary transactional communication separate under the applicable approved policy.

## What did the customer ask to stop?

A person may unsubscribe from a newsletter, ask to stop all marketing or request a different channel. The organisation needs an appropriate process to interpret the request and apply the relevant scope.

Preserve the instruction and its source without collecting unnecessary detail. Avoid a generic “inactive contact” label that users interpret as either no relationship or no communication of any kind.

This article does not decide the applicable legal basis or jurisdictional requirements. It concerns accurate execution of the decision made through the responsible privacy and communication process.

## What does the documented product distinguish?

Odoo's [unsubscription guidance](https://www.odoo.com/documentation/20.0/applications/marketing/email_marketing/unsubscriptions.html) distinguishes unsubscribing from a list and blacklisting marketing emails. It states that blacklisted addresses can still receive transactional emails such as order confirmations.

These product categories help define the review. They do not establish that every external marketing tool, custom sequence or manually sent message automatically receives the same preference. Verify the actual send paths and configuration.

Do not describe a transactional classification as permission to place promotional content into a message merely to bypass a marketing exclusion.

## How can a preference be lost during an import?

In an illustrative scenario, a customer excludes their address from marketing. Months later, a trade-event file creates another contact with the same address and a slightly different name. A campaign built from the imported list attempts to contact them again.

The new source record does not by itself establish a changed preference. Reconcile the identity and applicable exclusion before release. The original request should remain effective within its approved scope until a valid reviewed change occurs.

This is a design scenario, not a claim that a specific native Odoo import bypasses its blacklist. The acceptance case should verify the actual product and connected tools.

## Which systems need the instruction?

Map the relevant communication routes:

| Route | Question to verify |
| --- | --- |
| Native mailing list | Does the list-specific or broader exclusion apply? |
| Sales sequence | Does it use the appropriate current preference? |
| External marketing platform | How is the instruction propagated and acknowledged? |
| Exported audience | Is a final current suppression check required? |
| Manual contact task | Can the user see the relevant approved restriction? |
| Transactional notification | Is its purpose and handling correctly distinguished? |

A CRM flag can be useful without being sufficient evidence of downstream enforcement. Confirm what the sending system actually checks.

## What happens when propagation fails?

Keep an owned exception. If a connected tool has not acknowledged the update, the organisation should not assume its next campaign will exclude the person. Use the approved pause or release-control process for the affected route.

Record the relevant identifiers and last confirmed state. Avoid exposing private preference details across broad team channels merely to request a technical correction.

Where a message was already delivered contrary to the intended handling, route the issue through the responsible process. Deleting an internal contact does not undo delivery or explain how recurrence will be prevented.

## How should preferences be changed later?

Require an appropriate source and authorised process for reversing an exclusion. A salesperson's desire to restart a conversation is not evidence that the customer changed their instruction.

Keep the distinction between a new commercial enquiry and an unrelated marketing subscription. A customer can ask a specific product question without necessarily subscribing to every future campaign.

If several people share an address, assess the identity and communication context carefully. Do not invent individual preferences that the evidence does not establish.

## What evidence accepts the propagation design?

Test a list-only unsubscribe, a broader marketing exclusion, a duplicate imported contact and an unavailable connected tool. Verify the send eligibility at the actual release boundary rather than only the CRM display.

The result should show which routes apply the instruction and which exceptions remain. It does not certify marketing-law compliance or guarantee that every uncontrolled export can be recalled. It prevents a familiar preference from disappearing simply because data moved or a record was recreated.

*Source review: 13 December 2026. Product references identify the documented building blocks; the scenarios and acceptance methods are illustrative recommendations, not client results or live tests.*

For help turning these decisions into a workable process, see [Odoo consulting](/services/odoo-consulting/).
