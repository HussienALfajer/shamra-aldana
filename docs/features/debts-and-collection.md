# DEB: Debts and collection (الديون والتحصيل)

The part of wholesale that needs the most discipline.

## Phase 1

| ID | Feature | Rule or detail | Arabic name |
| :- | :- | :- | :- |
| DEB-01 | Debt limit and term | One limit in USD, checked against both currency balances at today's rate without merging them. A late customer, or one over the limit, shows a warning, and only someone with the permission goes on | سقف دين ومهلة |
| DEB-02 | Account statement | Detailed by invoice and payment, and can be sent to the customer | كشف حساب |
| DEB-03 | Debt ageing | Up to 30 days, 60, 90 and more | أعمار الديون |
| DEB-04 | Receipt voucher | Applied to the oldest invoices first or as chosen; accepts a payment on account | سند قبض |
| DEB-10 | Currency per debt | Chosen when the debt is recorded; each customer has a USD balance and a SYP balance. Opening new USD debt is a setting that can be on or off | عملة لكل دين |
| DEB-11 | Settling in another currency | At the rate at the moment of payment, stored with the voucher | تسديد بعملة أخرى |
| DEB-06 | Payment reminder | A message before and after the due date | تذكير بالدفع |

## Phase 2

| ID | Feature | Rule or detail | Arabic name |
| :- | :- | :- | :- |
| DEB-05 | Payment voucher, settlement discount and write-off | Pays a supplier, employee or partner; discount on settlement; bad debt written off with approval | سند دفع وحسم وشطب |
| DEB-12 | Offset voucher | For someone who is both a customer and a supplier: closes the same amount on both accounts without touching a cash box | سند مقاصة |
| DEB-08 | Retail instalments | Payment schedule, guarantor and a warning when late | أقساط للمفرق |

## Phase 3

| ID | Feature | Rule or detail | Arabic name |
| :- | :- | :- | :- |
| DEB-07 | Collection rounds | A daily list for each collector | جولات تحصيل |

## Phase 4

| ID | Feature | Rule or detail | Arabic name |
| :- | :- | :- | :- |
| DEB-09 | Customer rating | By how well they pay, with a suggestion to raise or lower the limit | تصنيف الزبائن |
