# Core rules

The owner approved eight rules that every module stands on. They matter more than any screen, because changing them after launch is expensive. The notes under each say what the approved plan adds.

1. **A van is a warehouse and a cash box together.** What is loaded moves from the warehouse to the van. What is collected is in the rep's custody until they hand it over.
2. **One stock for every way of selling.** A store order reserves the piece at once, so it is not sold twice. While the shop's internet is cut, a reserve share is kept for the store, and any conflict is shown to the manager.
3. **No balance is changed by hand.** Cash, customer and warehouse balances result from movements. A mistake is corrected by a reversing movement that stays visible.
4. **A phone is tracked piece by piece.** The IMEI tells which supplier it came from, at what cost and to whom it was sold. It is unique in the whole system, and a device may have two. Watches, tablets and repair equipment are tracked by serial number (INV-03). Accessories are tracked by quantity.
5. **A debt is tied to its invoices.** Each customer has a limit and a term, and every payment settles specific invoices, so the age of each debt is known.
6. **Each currency has its own balance.** USD is never mixed with SYP. The exchange rate is stored inside each operation and does not change afterwards.
7. **A top-up can stay pending.** The request is not sent again before its result is known, so the company does not pay twice.
8. **The van works without internet.** The rep sells, collects and prints within a debt limit set for offline time; operations are sent later without duplicates.

## Applying the rules during transition

Apply rule 2 through the [controlled allocation](legacy-coexistence.md) until the offline tills join in phase 2. The driver has delivery custody in phase 1. Vans remain under office control until phase 3. Reconcile reservations against [order rules](store-rules.md), credit against [wholesale exposure](wholesale-rules.md) and wallet holds against [posted liabilities](wallet-rules.md).

## Custody: who holds goods and money

| Holder | Holds | Released when |
| :- | :- | :- |
| Cashier | Cash of one shift | The shift is closed and counted (CSH-03) |
| Van rep | The van's goods and the cash collected | Daily settlement (VAN-09) |
| Driver | Cash of delivered orders | They hand it over (ORD-06) |
| Receiving cash box | A transfer between boxes | The receiver confirms (CSH-04) |
| Receiving warehouse | A transfer between warehouses | The receiver confirms; a difference shows at once (INV-05) |

## Van settlement

```text
remaining goods = loaded + returned by customers − sold     (good and damaged counted apart)
cash handed over = collected − approved expenses
```

It is done every day before the next load. Any difference is recorded against someone or explained; it is never absorbed silently.

## Debt limit

One limit per customer, in USD. The USD balance and the SYP balance are both measured against it at today's sell rate, only for the comparison; they are not merged. Cheques and transfers still waiting count too (SD-15). A late customer, or one over the limit, shows a warning, and only someone with the permission sells to them on credit (DEB-01, EMP-03, SD-16). While the shop is offline, the last balance and bulletin on the device are used, and the approval is given on that device (SD-17). The van uses a separate limit set for offline time (rule 8).

## Top-up states

`in progress` → `succeeded` | `failed` | `needs review`. A confirmed `failed` releases the hold or refunds the debit once according to the [settlement rules](top-up-rules.md). `needs review` goes to the top-up officer, who queries the provider. Selling stops when the balance with the provider runs out.

## Invariants to test

Good candidates for property tests, because they must hold after any sequence of operations, including retries and late syncs:

- For every entry, debits equal credits in each of the two equivalents, USD and SYP. The original amounts need not balance: an exchange of USD for SYP never does.
- The sum of movements equals the balance shown, for every cash box, customer, supplier, warehouse and wallet.
- An IMEI or serial number is in exactly one place at any time, and is never sold twice without a return or a purchase in between.
- Sending the same request twice changes nothing the second time.
- A posted record followed by its reversal leaves every balance where it was.
- A wallet never goes below zero, and its total equals the liability account.
- The operations of an offline day give the same balances in whatever order the devices sync.
