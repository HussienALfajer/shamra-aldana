# Accounting rules

Reviewed and approved on 2026-12-29. The accountant has not yet confirmed them; the detailed rules with worked examples are in [phase-1-rules.md](phase-1-rules.md), in four parts: stock and cost, currencies and cash, sales and debts, closing and partners.

## Scope after D-40

Phase 1 uses the same ledger and currency rules for commerce, including verified opening movements, immediate stock reservations, sales, refunds, customer debt, driver funds, wallet liability, provider costs and exchange differences. Tag movements by department from the start. Full company statements, closing, partners, asset schedules and import corrections follow in phase 2. The accountant must approve interim period controls before real posting (Q-42). Existing rules about closed periods remain binding.

| Event | Proposed reconciliation boundary | Evidence for accountant review |
| :- | :- | :- |
| Opening allocation | Record the source, movement and value once | Count, origin, item cost, account mapping and company-book treatment |
| Order submitted | Distinguish reservations from shipment, payment and earned revenue | Holds for stock, dealer exposure and wallet funds |
| Wallet funded | Recognize a customer liability only on verified arrival | Cash or verified transfer reconciled to one wallet movement |
| Delivery | Recognize the sale and cost under approved delivery terms. Distinguish driver custody from cash in a box | Invoice, device, proof, amount due, fee and prepaid share |
| Driver hands over cash | Clear only the confirmed amount from custody | Handover reference and cashier acknowledgement |
| Digital fulfilment | Match successful service to payment, sale, provider cost and applicable fees | Provider reference, final status, statement and exchange rate |
| Failed, reversed or disputed transaction | Distinguish a hold release from a refund or compensating entry | Original event, external outcome and cumulative refund total |

Account selection and examples for these events await Q-34, Q-36 and Q-40 to Q-42. The [coexistence agreement](legacy-coexistence.md) prevents counting a store event twice in company reporting.

## Entries

- Every sale, purchase, receipt, payment and expense creates its double entry automatically (ACC-02). Al-Ameen's idea of invoice patterns is kept: a pattern sets the accounts, warehouse and default price (POS-11).
- After posting, nothing is deleted or edited. Cancelling creates a reversing entry. Al-Ameen physically deletes invoices; this system does not.
- Manual entries are for the accountant, with attachments, and cannot touch customer, stock or cash accounts directly (ACC-03). Those accounts change only through their own operations, so their totals always match the details.
- Every figure in a report opens the invoice behind it (ACC-04).

## Two currencies

- Each entry stores the original amount and currency, the rate used, and its equivalents in USD and SYP (ACC-05).
- USD is the working assumption for measuring profit (Q-2). Why it matters: a phone cost 100 USD and is sold for the SYP equal of 100 USD after the rate has risen. In SYP it looks like a profit; the real profit is zero.
- The rate comes from the bulletin: buy and sell, date, time and who entered it, with a warning when it is old or odd (CSH-07).
- **Realised** exchange difference: when a debt is settled at another rate. **Unrealised**: when debts and cash boxes are revalued at period end. Each has its own account (ACC-06).
- One rate gives both equivalents: the sell rate of the bulletin at the time of the operation (CC-03, Q-17). If money changed hands at another rate, that rate is stored too, and the difference is a realised exchange difference.
- Goods are never revalued when the rate changes. This agrees with IAS 21.
- Old lira: 100 old = 1 new. The original amount is kept beside the converted one.

## Cost

- A phone's cost is the actual cost of that piece, by IMEI. Everything else uses the weighted average (ACC-07).
- Landed cost is part of the cost: freight, insurance, customs and clearance, spread by value, weight or volume (IMP-04). When goods are sold before all these costs have arrived, an estimated cost is used, then settled when the invoice arrives.
- Costs are corrected when an invoice is entered with an earlier date, or when something is sold before its purchase is entered.
- A shipment cost that arrives late corrects the cost of what is left and the profit of what was sold. If the period is closed, the effect goes to the open period (IMP-05).

## Money that is not yet ours

- A deposit is a liability until the goods are delivered (POS-09, IMP-07). It fixes its own part of the price at the rate of its day (SD-12).
- A wallet balance is a liability until the top-up succeeds or the product is delivered (TOP-08).
- A cheque stays "under collection" until it is cashed (CSH-08).

## Debts and vouchers

- A receipt goes to the oldest invoices first, or to those the user picks, or stays on account (DEB-04).
- A payment voucher pays a supplier, employee or partner. A settlement discount and a bad-debt write-off are separate, visible steps, and the write-off always needs the manager (DEB-05, SD-21, SD-22).
- Settling in another currency uses the rate at that moment, stored with the voucher (DEB-11).
- For someone who is both a customer and a supplier, an offset voucher closes the same amount on both accounts without a cash box (DEB-12, SD-23).
- Sales are booked after the discount on the invoice; a settlement discount has its own expense account (SD-01, SD-21, Q-24).

## Cash shifts

At closing, the cashier counts before seeing the expected amount, and the two are compared per currency (CC-12). The difference waits for the manager's decision. It then goes to the employee's account, or to an expense with approval (CSH-03).

## Closing

A month or a year is closed; after that, a change is a new entry in the open period (ACC-08). There is one database for all years. No new file is opened each year as the old programs do.

- Before closing, the accountant confirms a list of what is not finished. A device that has not synced, an open shift or a missing closing rate stops it; an estimate or a waiting decision does not (CP-02, Q-18).
- A closed month is never opened again, by anyone (CP-04).
- At the end of the year, income and expenses are set to zero and the result is allotted to the partners (CP-10, CP-19).

## Partners

- Each partner has three accounts in USD: capital, retained profit and a current account, kept apart from company expenses (ACC-10, CP-11). A movement in SYP is fixed at the USD value of its day (CP-12).
- Goods a partner takes are an invoice on their current account (CP-13). An agreed salary for a partner's work is an expense before profit (CP-14).
- Shares have a start date. If a share changes during the year, each period's profit is computed with its own shares (ACC-11).
- The loss share can differ from the profit share (ACC-15). A share can apply to one department only (ACC-16).
- Profit is distributed only after the period is closed and earlier losses are covered, from **realised** profit, with a part retained. What a partner draws before that is an advance they owe (ACC-12). It happens once a year (CP-19). A loss, and a profit that is kept, stay in the name of each partner by the shares of that year (CP-16, CP-21).
- The result of the whole year decides whether the profit shares or the loss shares are used, and a correction is divided by the shares of the month it belongs to (CP-15).
- Profit per department has a published rule (ACC-14, CP-08, CP-09): each department is a cost centre, rent is split by fixed percentages, and what belongs to no department goes to "general administration", which is deducted once from the profit of the company.

## Left out on purpose

Budgets, consolidation of several companies, letters of credit, zakat calculation, and a live tax link. The tax rate is a dated setting only.
