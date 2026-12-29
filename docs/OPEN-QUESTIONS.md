# Open questions

None of these stops design work. Each has an assumption to build on, unless it says to ask first, and code must make it easy to change. When one is answered, move the answer to [DECISIONS.md](DECISIONS.md) and delete the row here.

## For the owner, the accountant or the lawyer

| # | Question | Working assumption | Who | Needed before |
| :- | :- | :- | :- | :- |
| Q-1 | What are the partners' profit and loss shares? | One share for the whole company; loss by capital. The figures come from the partnership contract | Owner | First distribution |
| Q-2 | What is the book currency? | USD to measure profit, because imports are in USD. Every entry also stores its SYP equivalent | Accountant | First real record |
| Q-3 | May a debt in USD be recorded on a local customer? Which mandatory reserve applies to this type of company? | The option exists and stays off until the answer | Lawyer | Turning the setting on |
| Q-4 | Who sets the daily exchange rate? | The manager or someone they delegate; every change is logged by name | Owner | Delivery A of phase 1 |
| Q-5 | When can the backups of Al-Ameen and Al-Idari be had, and how many years do they hold? | Not available yet. The database passwords are needed at migration, typed by the owner on their own computer | Owner | Switch-over; earlier is better |
| Q-6 | May a customer withdraw their wallet in cash? Does holding customers' money need a licence? | No, for purchases only | Lawyer | Phase 3 |
| Q-7 | Can the owner share Jineet's integration document and a test account? Does Jineet need a fixed server address? | Document only, never the secret key | Owner | Phase 3; useful earlier |
| Q-8 | What are the names of the system and the company, the logo and the domain? | A temporary name that is changed in settings | Owner | Phase 2 |

Found while writing these documents on 2026-12-29. They are settled in the phase 1 rules (preparation step 2):

| # | Question | Working assumption | Who |
| :- | :- | :- | :- |
| Q-9 | While the shop is offline, how are debt limits checked, and who approves going over? | The last synced balance is used; the approval is given on the shop's device by someone who has the permission | Owner |
| Q-10 | Is a debt measured against the limit at the buy rate or the sell rate? Which rate counts as today's while the device is offline? | None. Ask first | Accountant |
| Q-11 | How are payments to suppliers in CNY and AED converted to USD and SYP? | The rate actually paid, entered with the payment | Accountant |
| Q-12 | Is the weighted average cost one per company or one per warehouse? | One per company | Accountant |

## For the accountant to approve in the phase 1 rules

Costing corrections, realised and unrealised exchange differences, profit distribution, and the rule for sharing rent and salaries between departments. The rules are in [domain/accounting.md](domain/accounting.md); the worked examples are written in preparation step 2.

## Facts nobody has verified

| # | Fact | What is known | Matters for |
| :- | :- | :- | :- |
| F-1 | Official text of the December 2026 circulars restricting domestic pricing and payment to SYP | Press and SANA only. Import and export are reported as exempt | D-08 |
| F-2 | Rules and fees for importing and declaring phones in Syria | No confirmed source found | INV-04, IMP-04 |
| F-3 | Whether Al-Idari exports serial numbers to Excel | Unconfirmed, and the biggest migration risk for a phone company | MIG-04 |
| F-4 | Which Al-Ameen features the company really uses, and whether IMEIs were recorded | The data has not been seen | MIG-01, MIG-02 |
| F-5 | How Jineet's API behaves: name check, status query, daily log | Nothing published. The owner has the API and has tried it | TOP-02, TOP-09, TOP-14 |
| F-6 | Whether Apple and Google accept the wallet and airtime | Likely, no explicit text; the reviewer decides | SHP-22 |
| F-7 | Whether sales tax applies | Nothing confirms it has started | OPS-04 |
