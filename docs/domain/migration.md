# Migration from Al-Ameen and Al-Idari

Nothing has been read from the company's real data yet. Everything below comes from the vendors' manuals and sites, the files of the installed Al-Ameen 10.1.99 and one third-party project. Treat it as a map to check, not as fact.

**Never write to the two programs.** Work on copies, on the owner's computer, in a `private-data/` folder that the owner creates when the first backup arrives and that git ignores. Claude asks before reading it. Real data does not enter the repository or a cloud session.

## Transition after a live store

Phase 1 uses the [coexistence plan](legacy-coexistence.md). Full MIG-01 to MIG-10 delivery remains in phase 2. Start from a protected copy of the active commerce records. Match every legacy representation of a store operation before posting historical effects. Separate historical reporting from opening entries, retain original document numbers with source and year and reconcile every pending order, reservation, dealer debt, wallet balance, provider dispute and driver custody at cutoff. Rehearse a repeated import and restoration before switching.

## Steps

1. **Backup** of every year in each program, not only the current one.
2. **Inventory** of the content: items, customers, invoices, entries, serial numbers, warranties, repair orders, images.
3. **Decision on conflicts**: when a customer's balance differs between the programs, the owner or the accountant says which is right.
4. **Trial migration**, repeated until no unexplained difference is left (MIG-08).
5. **Signed reconciliation**: trial balance; the balance of every customer, supplier, cash box and partner; the quantity of every item in every warehouse (MIG-07).
6. **Real migration** after a physical stock count, outside working hours.
7. **One month in parallel**: staff compare each operation in both systems and reconcile balances weekly. Record comparison copies where necessary without issuing another shipment, charge, receipt or top-up. It doubles the work for a month, and it exposes any error.
8. **Closing**: last comparison, then the old programs become a read-only archive.

The old program is the answer key: for the same period, the new system must give the same balances, or a difference listed with its reason (MIG-07). Write that comparison as an automatic test from the first trial. Stock value and profit will differ where phones are costed by IMEI, because Al-Ameen uses one average per item.

## Al-Ameen

- SQL Server. Version 10 needs SQL Server 2019 or later. The `.dat` backup is a normal SQL Server backup and should restore with standard tools; this has not been tried.
- **Each year is a new database.** Rollover carries cards, opening balances, open cheques and unfinished orders, not the year's movements.
- One weighted-average cost per item. An invoice with an earlier date calls for recomputing profit.
- Serial numbers are a licensed feature, enabled per item. Warranty starts from the sales invoice.
- Deleting an invoice removes it from the database.
- Up to three units and seven prices per unit. Currency and rate are stored on every line.
- No partner shares were found, only a "partners' drawings" account.
- XML export covers invoices, vouchers, accounts and items but does not mention serial numbers. Use it only as a fallback.

| Table | Holds | Source |
| :- | :- | :- |
| `mt000`, `gr000` | Items, groups | Third party, version 9 |
| `bt000` | Invoice types | Third party, version 9; seen in version 10 files |
| `bu000`, `bi000` | Invoice headers and lines, `bi.ParentGUID = bu.GUID` | Third party, version 9 |
| `ac000`, `cu000` | Accounts, customers | Third party, version 9 |
| `ce000`, `en000` | Entry headers and lines | Third party, version 9 |
| `st000`, `ms000` | Warehouses, stored stock | Third party, version 9 |
| `my000`, `er000` | Currencies, links from entries to their source | Third party, version 9 |
| `us000`, `log000` | Users, activity | Third party, version 9 |
| `snc000`, `snt000` | Serial numbers | Version 10 files |
| `WS*` | Repair orders | Version 10 files |

Two traps:

- Compute quantities from the invoices, not from `ms000`, which was found doubled after rollover (MIG-10).
- `bi.Qty` is stored in the item's first unit.

## Al-Idari

- Delphi with a NexusDB database, and new files for each year. No table description was found.
- The sure route is exporting reports to Excel, with a date range. Reading a copy of the data folder over ODBC is possible in theory and untested.
- Its `.ZIP` backup and `.EDR` invoice files are readable only by Al-Idari, as far as is known.
- **Whether serial numbers come out in Excel is unconfirmed (F-3).** Check this first.

## Old lira

Every 100 old = 1 new. Convert once, keep the original amount beside the result, and record which currency each source year used. A mixed year is a conflict for the owner, not a guess.
