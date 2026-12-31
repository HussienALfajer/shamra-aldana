# Operating alongside Al-Ameen and Al-Idari

**D-40 · proposed operating agreement.** The legacy programs continue existing work. The commerce ledger starts with the first new movement. The owner and accountant must settle Q-34, Q-38 and Q-42 before live operations. No automated connection to either legacy database is assumed. The project never writes to the original programs.

## Establish ownership before taking orders

| Record | Phase 1 authority | Handover and comparison |
| :- | :- | :- |
| Existing shop, purchasing, suppliers and partners | Existing programs under their current operators | Confirm which program controls each balance. Resolve differences with the accountant |
| Online allocation | Named storekeeper and the new stock movements | Count allocated goods, certify cost, verify identifiers and exclude them from physical sale before publishing |
| Store orders, delivery, wallet and provider transactions | New system, immutable references | Accountant maps each event to the agreed company-book treatment. A comparison record cannot trigger another sale or collection |
| Dealer exposure | One designated credit authority per dealer across channels | Reconcile opening invoices, pending instruments, credit holds and receipts. Prevent concurrent allocation of the same limit |
| Cash and transfers | Named cashier or driver for each custody | Match the external payment once to an order or funding record. Verify handover in each currency |

For each handoff record original program, source year, document type, original identifier and line, new reference, time, quantity or amount and currency, operator and approver. Match individual devices by physical identity including both IMEIs where present. Resolve duplicate customer or product identities before combining them.

## Daily procedure for review

1. Agree the cutoff and opening allocation. Reserve it operationally in the old workflow and physically separate it where needed. If the old workflow cannot protect an item from concurrent sale, withhold that item online. Record replenishment or return as a referenced movement, never by editing a balance.
2. Reconcile opening allocation plus receipts and inspected returns less outgoing units to closing physical stock. Show holds, dispatched goods and damaged items separately. Do not count a reservation as a second removal.
3. Compare invoices, reversals, receipts, outstanding dealer debt, wallet liability, driver custody and provider activity by reference and currency. Separate late, missing, repeated and disputed items. Assign each discrepancy to a named reviewer.
4. The accountant approves how commerce effects reach the company books and how duplicate recognition is excluded. No automatic postings into legacy systems. Preserve evidence of any manual comparison in private records.
5. Suspend the affected stock, credit or settlement path if evidence is stale or inconsistent. Correct via traceable movements. Obtain signed reconciliation before reopening.

**Example.** Of ten phones in a legacy warehouse, three identified devices move to the online allocation. Seven remain available to the shop. Reserving one online leaves two online choices, one held and seven in the shop. A delivery leaves nine devices in company stock. Re-importing the original allocation must add zero devices.

## Phase 2 migration

Apply [migration controls](migration.md). Match legacy mirrors of commerce movements to the existing records. Preserve both source histories without posting the same economic event twice. Test an overlapping invoice, a return across the cutoff, a partly paid debt and a wallet hold still open at cutover. A second trial import must change no balance. Keep a recoverable snapshot and rehearse rollback without replaying external effects. Switch only after signed comparisons and the parallel month.
