# Wallet and settlement

**Phase 1 · TOP-05 to TOP-11, TOP-15, SHP-08, SHP-15, ACC-02.** The wallet is denominated in SYP. The existing conditional display equivalent remains subject to D-08. The controls below implement a proposed review model, not an approved legal or accounting treatment. Resolve Q-2, Q-6, Q-17, Q-36, Q-39 and Q-40 before dependent work.

## Boundaries

- Keep the customer's wallet liability, dealer credit, open invoices, provider balance and driver cash separate. No negative wallet. The sum of posted wallet balances must equal the corresponding liability. A hold affects spendable funds, not the posted balance.
- Assume purchases only pending legal review. Do not assume cash withdrawal, transfers between customers, exchange, lending or cash redemption. Confirm permitted funding, use, refunds, identity requirements, limits, disclosures and retention in each intended market.
- Record funding source and permitted uses. A common account does not authorize spending one payment system's credits on unrelated goods or another game's currency. Check [channel eligibility](channels-and-app-stores.md) before funding, spending or refunding.

## Proposed movement lifecycle

| Event | Evidence and result |
| :- | :- |
| Funding requested | Cashier record, transfer reference or supported gateway transaction. An uploaded receipt alone has no effect |
| Funding verified | Match actual arrival, customer, currency and unused reference. Apply one credit and corresponding liability with approver and timestamp |
| Spend authorized | Revalidate eligible source, amount, limits and risk. Reserve available funds once per purchase. Concurrent requests compete for the same available amount |
| Goods delivered or digital fulfilment confirmed | Consume the hold and reduce the liability once. Recognize the sale under the approved posting rules. Keep cost and fees traceable |
| Outcome unknown | Retain the hold and investigate the original reference. Never infer failure from elapsed time |
| Failure confirmed | Release the outstanding hold, or reverse a posted debit once if one exists. Never do both for the same amount |
| Approved return or provider reversal | Link to the original purchase and any prior refund. Reconcile platform refunds separately. An already consumed digital item requires a reviewed dispute decision |

## Worked control example

All figures are invented. A 10,000 SYP transfer receipt is submitted twice. Until bank confirmation the balance is zero. One matched arrival creates a 10,000 SYP liability. Holding 7,000 SYP leaves 3,000 SYP spendable. A second 4,000 SYP request fails. An ambiguous response leaves 7,000 SYP held. Success leaves 3,000 SYP posted and available. Confirmed failure instead leaves 10,000 SYP posted and available.

At closing compare funding records, posted customer balances, holds by age, refunds and the liability account per source. Investigate every unmatched movement. See [accounting](accounting.md) and [top-up results](top-up-rules.md).
