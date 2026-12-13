---
layout: post
title: "HRMS Bank Sync: Match Payroll Events Carefully"
date: 2027-01-01 13:00:00 +0530
editorial_track: hrms
tags: [HR, Payroll, Banking, Bank Reconciliation, Accounting, Integration, Data Quality, Best Practices]
hub: hr
description: "Reconcile payroll instructions with imported bank events using references, scope and timing. Review missing, duplicate and grouped movements carefully."
faqs:
  - q: "Does a successful bank synchronisation mean payroll is reconciled?"
    a: "No. Synchronisation retrieves available bank transactions. Reconciliation establishes how those transactions relate to the payroll and accounting records under review."
  - q: "Should a missing imported transaction trigger another salary payment?"
    a: "No. First establish the instruction's outcome and the freshness and scope of the bank feed. A missing feed row is not proof that no payment occurred."
  - q: "Can the payroll total alone identify the correct bank movement?"
    a: "It is insufficient by itself. Check the company, account, currency, period, references and any grouped payments or fees before accepting a match."
---

**Short answer:** Reconcile payroll using the relationship between the approved obligation, payment instruction, external outcome and imported bank movement. Check feed freshness and transaction scope before investigating differences. Matching an amount is useful evidence, but it does not establish that every intended employee was paid or that an unmatched movement belongs to this payroll run.

## Why does a connected bank feed still leave uncertainty?

Imagine an illustrative payroll run containing twelve recipient instructions. The bank feed displays one debit for the combined amount and a separate service charge. Payroll expects twelve rows and reports eleven missing payments. An operator considers generating another file.

The problem may be the assumed matching shape rather than a failed payment. A single movement can represent a group, while recipient-level outcomes may exist in a different bank report. Conversely, one matching total can conceal a rejected recipient and an unrelated movement of the same value.

This article concerns reconciliation design and investigation. It does not instruct a reader to execute transfers or determine accounting treatment without the responsible finance reviewer.

## How do synchronisation and reconciliation differ?

Odoo's [bank synchronisation documentation](https://www.odoo.com/documentation/20.0/applications/finance/accounting/bank/bank_synchronization.html) describes importing transactions through supported bank connections and third-party providers. It also explains that synchronisation is not designed to be real time, and that pending transactions cannot be retrieved as posted movements.

Those boundaries matter when diagnosing an apparently missing payroll debit. Review connection health, the relevant account, the last successful retrieval and the external transaction state before declaring the payment absent.

Odoo's separate [bank reconciliation documentation](https://www.odoo.com/documentation/20.0/applications/finance/accounting/bank/reconciliation.html) describes matching bank transactions to counterpart items. A working connection does not establish that the selected counterpart is the right payroll obligation. Nor does this general accounting documentation establish a complete salary-disbursement integration for a particular country.

## Which records should be connected?

Prepare a reconciliation view with enough context to trace the relationship:

| Record | Question it helps answer |
| --- | --- |
| Approved payroll obligation | What amount and population were authorised? |
| Instruction version | What was actually sent, and by which route? |
| External acknowledgement | What did the bank or payment service accept? |
| Recipient outcome | Which individual instructions succeeded, failed or remain unknown? |
| Bank movement | What posted financial event was retrieved? |
| Accounting counterpart | Which authorised entry is being matched? |

These records may live in different systems. Identify stable references and the intended relationship rather than copying everything into a single free-text field. Restrict employee-level details to those who need them.

## How should a mismatch be investigated?

Start with scope. Confirm company, bank account, currency, run and period. Two subsidiaries may pay on the same date, and equal totals do not make their movements interchangeable.

Next inspect granularity. Does the bank report one batch debit, individual recipient debits or several settlement groups? Separate fees and reversals from the underlying payroll payment. A total that includes a charge will not equal the net recipient instruction total without a supported explanation.

Then compare the relevant dates. The payroll period, transmission date, bank processing date and statement date describe different events. They can differ without proving that the payment is wrong. State which date the report filters on.

Finally, investigate missing and duplicate records. A retried import may expose the same external event again. Review the external identifier and source evidence before deleting or reconciling anything. The objective is one supported representation of the actual event, not merely an empty exception list.

## What happens in the twelve-recipient example?

The finance reviewer identifies that the bank movement is a grouped debit and obtains the appropriate recipient outcome report through the approved route. They relate that report to the instruction version and compare its population to the authorised run.

If all twelve outcomes are supported, the grouped debit can be assessed against the corresponding accounting records. The separate fee remains a distinct finance decision. There is no basis for resending eleven payments solely because eleven statement lines were expected.

Suppose instead that one recipient remains unresolved. The batch amount alone is insufficient to close that person's outcome. The reviewer keeps the specific exception open and asks the payment owner to establish what occurred. A synchronised transaction should not erase an unanswered recipient-level question.

The [bank-detail change review](/blog/2027/01/01/hrms-bank-details-verify-changes-before-payment/) addresses a related but earlier problem: whether the destination used by the instruction was authorised.

## What should be measured and tested?

Measure unresolved value and unresolved recipients separately. A small number of exceptions can involve significant value, while a reconciled bank total can coexist with an incomplete recipient population. Age exceptions from the event relevant to the investigation rather than from the newest import.

For acceptance, use a controlled dataset with grouped settlement, an extra fee, a delayed feed, a repeated external identifier and an unmatched reversal. Have the responsible finance reviewer define the expected relationships and treatment. Do not perform real transfers just to demonstrate matching logic.

A useful outcome is an explanation of which records matched, why they matched and which questions remain open. The absence of unmatched bank lines is not sufficient if the process cannot trace the intended payroll obligations and recipient outcomes behind them.

*Official Odoo 20 documentation reviewed on 13 December 2026. The example and review process are illustrative; supported banks, providers and accounting configuration must be checked for the installed arrangement.*
