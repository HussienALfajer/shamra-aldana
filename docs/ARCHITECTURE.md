# Architecture

**State: not chosen.** This file lists what any choice must satisfy. The choice is made in its own session, compared on the points below, approved by the owner and recorded in [DECISIONS.md](DECISIONS.md). Until then, do not add a framework, a schema or a folder structure.

## Constraints from approved decisions

| # | Constraint | Comes from |
| :- | :- | :- |
| 1 | The shop sells, receives money and prints with no internet, then syncs without duplicates | OPS-05, core rule 2 |
| 2 | Vans do the same for a whole day, within a separate offline debt limit | VAN-08, core rule 8 |
| 3 | An online order reserves stock at once. While the shop is offline a reserve share is kept for the store, and conflicts go to the manager | INV-10, core rule 2 |
| 4 | One ledger from day one. Every operation posts its entry together with its stock movement, or neither happens | ACC-02 |
| 5 | Money is exact: decimal amounts, stored rate, both equivalents on every entry | ACC-05, DEB-11 |
| 6 | One codebase; per company a separate deployment and database, all updated from one place with backup and rollback | SAA-01 to SAA-07 |
| 7 | The interface can be replaced without touching the logic | SAA-04 |
| 8 | Android and iPhone apps from one codebase, plus a site that installs on the phone and is found by Google | SHP-13, SHP-18, SHP-20, SHP-22 |
| 9 | Android is built twice: for Google Play, and a full build with game top-up from the company's site | SHP-23 |
| 10 | The top-up provider sits behind its own unit, so another can be added | TOP-18, TOP-16 |
| 11 | Categories and brands nested without limit; several images and videos per product | CAT-01, CAT-02, CAT-04 |
| 12 | Barcode scanners, IMEI scanning, thermal and A4 printing, portable van printers | CAT-14, POS-07, VAN-04 |
| 13 | Room for another branch and for a tax link without a rebuild | OPS-03, OPS-04 |

## Questions the decision must answer

1. How does the shop work offline: a local server in the shop, or a local database in the cashier program? This shapes everything else, so it comes first.
2. Who numbers invoices when two devices are offline?
3. Where is a conflict detected and who resolves it: stock sold twice, a debt limit passed, a price changed meanwhile?
4. Which app technology serves Android, iPhone, the van app and the driver app?
5. Where is it hosted, given access from Syria, and what does one copy cost per month?
6. How is one update rolled out to every company's copy?

## Facts that help the choice

- An Anthropic cloud session already has Node.js 22 and 24, pnpm, PostgreSQL 16, Redis, Docker, Java 21, Python and Chrome, with about 4 CPUs, 16 GB of memory and 30 GB of disk. Flutter, the Android SDK and .NET are not there and must be installed by a setup script that should finish in about five minutes. A stack whose checks run in the cloud without extra setup is faster to build with.
- iPhone builds need a Mac or a build service whatever the technology.
- Offline sync, stock reservation and the ledger carry the most risk. The first slice should cross all three, thinly, before anything is built wide.
