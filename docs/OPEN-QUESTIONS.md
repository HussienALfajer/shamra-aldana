# Open questions

None of these stops design work. Each has an assumption to build on, unless it says to ask first, and code must make it easy to change. When one is answered, move the answer to [DECISIONS.md](DECISIONS.md) and delete the row here.

## For the owner, the accountant or the lawyer

| # | Question | Working assumption | Who | Needed before |
| :- | :- | :- | :- | :- |
| Q-1 | What are the partners' profit and loss shares? | One share for the whole company; loss by capital. The figures come from the partnership contract | Owner | First distribution |
| Q-2 | What is the book currency? | USD to measure profit, because imports are in USD. Every entry also stores its SYP equivalent | Accountant | First real record |
| Q-3 | May a debt in USD be recorded on a local customer? Which mandatory reserve applies to this type of company? | The option exists and stays off until the answer | Lawyer | Turning the setting on |
| Q-5 | When can the backups of Al-Ameen and Al-Idari be had, and how many years do they hold? | Not available yet. The database passwords are needed at migration, typed by the owner on their own computer | Owner | Switch-over; earlier is better |
| Q-6 | May a customer withdraw their wallet in cash? Does holding customers' money need a licence? | No, for purchases only | Lawyer | Phase 3 |
| Q-7 | Can the owner share Jineet's integration document and a test account? Does Jineet need a fixed server address? | Document only, never the secret key | Owner | Phase 3; useful earlier |
| Q-8 | What are the names of the system and the company, the logo and the domain? | A temporary name that is changed in settings | Owner | Phase 2 |

Found while writing these documents and the phase 1 rules on 2026-12-29. They are settled in the phase 1 rules (preparation step 2):

| # | Question | Working assumption | Who |
| :- | :- | :- | :- |
| Q-11 | How are payments to suppliers in CNY and AED converted to USD and SYP, and at which rate is a debt still open at month end valued? | The rate actually paid, entered with the payment (CC-06). At month end, a closing rate that the accountant enters (CC-25) | Accountant |
| Q-12 | Is the weighted average cost one per company or one per warehouse? | One per company | Accountant |
| Q-13 | When the market price of stock falls below its cost, is the loss recorded at period end or when it is sold? | When it is sold. IAS 2 asks for the lower value at period end | Accountant |
| Q-14 | A supplier gives a credit after the purchase, for example when a model's price drops. Does it lower the cost, or is it income? | It lowers the cost, shared between what is left and what was sold | Accountant |
| Q-15 | Which date does a cost correction carry inside an open month? | The date of the sale it corrects; the entry also shows when and by whom it was made | Accountant |
| Q-16 | Do missing or broken pieces of a shipment carry a part of the freight? | No. The claim is at the invoice price, and all the freight stays on the good pieces | Accountant |
| Q-17 | Which rate gives the USD and SYP equivalents of every entry: the sell rate of our bulletin, the middle rate, or the central bank's bulletin? | The sell rate of our bulletin, for everything (CC-03). The owner decided the rates used with customers | Accountant |
| Q-18 | May a month be closed while some items still wait for a cost, a decision or a supplier? | Yes, after the list is shown and the accountant confirms; later corrections go to the open month | Owner, accountant |
| Q-20 | Are the month-end differences on open debts reversed on the first day of the next month, or does the debt go on from its new value? | Reversed, so the realised difference is measured from the invoice (CC-25). The total is the same either way | Accountant |
| Q-21 | Month-end differences on cash boxes and banks are all recorded as unrealised, also the part on money already spent in the month (CC-26). Should that part count as realised, and what of it may be distributed? | It all stays unrealised. A loss lowers the distributable profit at once; a gain is not distributed. Settled in part 4 | Accountant |
| Q-22 | A customer does not come for a phone reserved with a deposit. May the company keep the deposit, all or part of it, and what must the receipt say? | The manager decides each case, and the condition is printed on the receipt (SD-13) | Lawyer |
| Q-23 | Is the loss on a doubtful debt recorded only when it is written off, or is an allowance made at year end? At which rate is a write-off booked? | Only when it is written off, at the rate of that day; the rest of its first value is a realised exchange difference (SD-22). IFRS 9 asks for an allowance | Accountant |
| Q-24 | A discount on the invoice lowers sales directly, and a settlement discount goes to its own expense account. Is that right for both? | Yes. The discount on invoices is shown per employee in a report (SD-01, SD-21). IFRS 15 also deducts the settlement discount from sales | Accountant |

## For the accountant to approve in the phase 1 rules

Costing corrections, realised and unrealised exchange differences, profit distribution, and the rule for sharing rent and salaries between departments. The rules are in [domain/accounting.md](domain/accounting.md); the worked examples are in [domain/phase-1-rules.md](domain/phase-1-rules.md), one part per session.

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
