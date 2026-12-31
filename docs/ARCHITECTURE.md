# Architecture

**State: chosen. The owner approved it on 2026-12-30 (D-25).** Compared on six questions; the first was tried in a throwaway test outside this repository. Nothing is built yet: the first code is the first thin slice (preparation step 5).

## Phase 1 boundary

D-39 to D-42 change delivery order. The selected stack remains. No product implementation is authorized. The site, PWA, Play and direct Android distributions, iPhone, driver and administration clients share one company backend. Domain decisions about stock, dealer exposure, price, wallet and payment status belong there. Only transport, presentation, permitted payment routes and device capabilities vary.

| Boundary | Proposed responsibility and failure behavior |
| :- | :- |
| Catalogue and account | Shared product, variant and customer identifiers. Return only eligible prices and authorized fields. Revalidate the cart against current server state |
| Commerce ledger | Link order, reservation, IMEI, credit hold, payment, stock and entry by stable references. Commit related local effects together. Retry returns the recorded outcome |
| External settlement | Record intent before a provider call. Payment evidence, fulfilment and refund are distinct. Reconcile missing replies by reference. Never assume a network call and database change commit together |
| Delivery | Restrict driver data to assigned orders. Queue proof when offline, then verify once before final settlement. No offline wallet spending or new digital fulfilment |
| Legacy and future till | [Controlled allocations](domain/legacy-coexistence.md) first. Carry the original operation IDs into migration. Reuse these boundaries for phase 2 till sync |

A channel-specific payment path needs evidence in the [channel matrix](domain/channels-and-app-stores.md). No hidden services. Do not mix platform credits, provider funds and customer liabilities into one balance. The offline design below is preserved for phase 2 tills and phase 3 vans.

## The choice in short

- **Offline:** each till is an installed Windows program with its own local database. It saves the sale there first, then sends it to the server when it can. There is no server in the shop.
- **Technology:** TypeScript everywhere, so the sale, price and rounding rules are written once and run on the till, the phones and the server.
- **Hosting:** one copy per company on a rented server in Europe, with its own PostgreSQL database.

| Part | Choice |
| :- | :- |
| Server | Node.js and PostgreSQL, in containers |
| Till | Electron with SQLite, screens in React |
| Office, accountant and manager screens | The same React screens in the browser, online only |
| Online store (phase 1) | Next.js, which Google can read and a phone can install |
| Customer, driver and van apps (phases 1 and 3) | React Native with Expo, SQLite on the phone |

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
| 9 | Android is built twice: for Google Play, and direct distribution from the company's site, both targeting full parity | SHP-23 |
| 10 | The top-up provider sits behind its own unit, so another can be added | TOP-18, TOP-16 |
| 11 | Categories and brands nested without limit; several images and videos per product | CAT-01, CAT-02, CAT-04 |
| 12 | Barcode scanners, IMEI scanning, thermal and A4 printing, portable van printers | CAT-14, POS-07, VAN-04 |
| 13 | Room for another branch and for a tax link without a rebuild | OPS-03, OPS-04 |

## 1. How the shop works offline

| | A. A server in the shop | **B. A database in each till (chosen)** | C. B, plus a link between the tills |
| :- | :- | :- | :- |
| Internet cut | All devices see each other | Each till sells alone from its last copy | The tills see each other |
| One computer fails | The whole shop stops | One till stops | One till stops; if the link dies, the tills work as in B |
| Same IMEI or same credit used twice | Prevented | Possible, then shown to the manager (SC-04, SD-17) | Prevented while the link works |
| Vans (VAN-08) | Need B as well, so two mechanisms | The same mechanism | The same mechanism |
| Equipment and care | A server, backup power and updates in every shop | Nothing extra | Nothing extra |
| Sync with the online store | Still needed | Needed | Needed |

B fits the rules already approved: a number series per device (SD-01), the last balance on the device (SD-17), conflicts to the manager (SC-04). C is a small addition to B, not another design, so it can wait until the shop needs it.

A page in the browser instead of an installed program was ruled out for the till: since version 121, Chrome reports data as saved while it is still being written, the user can clear it, and printing shows a dialog.

### What the test showed

Two to three simulated tills, a real PostgreSQL 17 server, and a connection that was cut, slowed or lost its replies. All data was made up.

| Tried | Result |
| :- | :- |
| The till program killed 60 times while saving | 841 confirmed sales, none lost, none half-saved. The same test without a transaction left 38 half-saved |
| 900 offline sales on three tills, then a connection that lost half the replies, each till sending twice at once | 900 sales and 900 entries on the server, none twice; balanced in USD and SYP |
| 12 random days, each arriving in 8 different orders, run twice with different data | The same balances, costs and warnings every time |
| The approved examples SC-04, SD-17 and CC-05 | The same numbers |
| Two tills with the link (C), then the link stopped | The second till refused the sold IMEI and the used credit; without the link both went on selling |
| A real Electron window with no internet: scan, sell, Arabic receipt to PDF, kill, reopen | Saved in about 3 ms; both sales still there |

**Not tested:** cutting the electricity (only the program was killed), a real thermal printer or scanner, a phone, and a server reached from Syria.

### What the test adds to the design

Found or confirmed by the test:

1. A sale, its stock movement, its entry and its place in the sending queue are saved in one transaction, flushed to disk before the cashier sees "saved".
2. The server applies operations one at a time. With an ordinary running number, 234 of 800 records written at the same time never reached a till.
3. Every operation has a request number and a fingerprint of its content. The same number with other content is refused and shown, not ignored.
4. A till that is reinstalled or restored from a copy gets a new number series. Otherwise it repeats invoice numbers.
5. The device clock decides the order of sales, the cost and the month, so it is checked against that device's own last operation and the server's time. It is never checked against other devices: in the first version, one fast clock stopped every till.
6. Cost is computed on the server only and never sent to a till. The till gets the minimum price.
7. The server accepts operations in older formats, because a till can miss an update while offline.
8. The database itself refuses an unbalanced entry and any change to a posted record.
9. Costs need a saved starting point per item. The test replayed the whole history for each sale, which is right but gets slower as the history grows.

## 2. Who numbers invoices

The device. When it is registered, online, the server gives it a short series, and it counts alone from there (SD-01). The internal request number is separate and random. The alternatives were blocks of numbers handed out by the server, which run out during a long cut, and numbering at sync, which leaves the customer with a receipt without its final number.

## 3. Conflicts

The server finds them when operations arrive, and the manager resolves them. No sale is ever rejected for a conflict, because the goods have left.

| Conflict | On the till | On the server |
| :- | :- | :- |
| Stock sold twice | Refused if the till knows | Both invoices stay; the later sale goes to the manager (SC-04) |
| Debt limit passed | Stops until someone with the permission approves | Both invoices stay; the manager sees the amount over (SD-17) |
| Rate changed meanwhile | Uses the last bulletin | The sale keeps its rate and is marked (CC-05) |
| An online order for a piece sold offline | The reserve share is not sold | The order goes to the manager (core rule 2). Phase 1 allocation, phase 2 till integration |

## 4. Technology

| | **1. TypeScript everywhere (chosen)** | 2. Flutter for till and phones, another language for server and store | 3. .NET |
| :- | :- | :- | :- |
| The rules are written | Once | Twice, and must agree to the last digit | Once |
| Till on Windows | Electron: heavier, about 450 MB of memory in the test, Windows 10 or later | Light | Light, also suits older computers |
| Android and iPhone | React Native with Expo | The strongest point of Flutter | MAUI, a smaller ecosystem |
| Store found by Google | Next.js | A separate site | Good, with a separate phone app |
| Checks in a cloud session | Everything needed for server and store is there | Flutter must be installed | .NET must be installed |

- **Tauri instead of Electron** is lighter, but its database plugin documents no transaction of several statements from TypeScript, and that is the heart of the till. It would mean writing the saving in Rust.
- **PowerSync instead of our own sync** is good, but the server code that receives writes stays ours in any case, and each company's copy would need one more service with its own storage. Look at it again before the vans.
- **Two Android builds (SHP-23)** are two build variants of one app. Both target full customer functionality. Document platform-specific payment routes for reviewers. An unresolved route blocks parity sign-off.
- **iPhone builds** come from Expo's build service, so no Mac is needed. The free plan lists 15 iPhone and 15 Android builds a month; the first paid plan is 19 USD a month.

## 5. Hosting

Rented servers cost far less than the large clouds and are not tied to one provider. Access from Syria is the open point, because it depends on each provider and not on the law:

| Provider | Access from Syria, by the Unblock Syria tracker | Price per month (before tax unless said) |
| :- | :- | :- |
| Hetzner | A user reported opening and verifying an account in September 2026; not independently tested | About 8.50 EUR for 4 processors, 8 GB and 80 GB (CX33); some sites report it sold out |
| Contabo | Listed as blocked; the company declined to change its policy in April 2026 | 5.76 EUR with tax, on a 24-month term |
| Cloudflare in front of the site | Partly working | Not needed at the start |

Estimate for one copy: **10 to 15 EUR a month**, with the address and a daily backup kept at another provider. Not included: the domain, the app stores' yearly fees, and storage for many product videos. Opening a test page from the shop's own connection comes before paying for anything (F-8).

## 6. One update for every copy

1. A release is one numbered image, the same for all companies. Settings and templates live in each company's database.
2. For each copy: back up, update the database, start, check that it answers, and go back to the previous image if it does not.
3. Database changes only add in one release and remove in a later one, so going back is always possible.
4. The demo copy is first, then the company's own, then the others.
5. A till downloads its new version in the background and installs it when no shift is open. The server accepts the previous formats.

The first copies are planned to use one update script. The tool with a screen is SAA-07 in phase 4. Only the older format was tried.

## What would change this choice

| If | Then |
| :- | :- |
| Several people sell at once during long cuts, and conflicts become frequent | Add the link between the tills (C) |
| The shop's computers are older than Windows 10, or have less than 4 GB of memory | Replace the computers, or choose .NET for the till |
| Cutting the electricity on the shop's own computer loses a confirmed sale | Another disk or a small battery backup before going live |
| The shop's thermal or van printers do not print well from it | A small native printing part; the rest stays |
| The customer app is not smooth enough on a cheap Android phone. To be tested during phase 1 preparation after implementation authorization with two screens, the product list and the product page, with their full animations; the owner judges by hand | Flutter for the customer app only. It gets its prices from the server, so the till and the server stay as they are |
| The server cannot be reached reliably from Syria | Another provider; nothing in the design depends on one |

Known weakness of B: until a till has sent its sales, they exist on one disk only. A long cut followed by a dead disk loses them. The link (C) or a copy to a USB stick removes this; decide it in the first offline till spec in phase 2.

## Sources

Read on 2026-12-29 and 2026-12-30.

- [Chrome: IndexedDB durability is now relaxed](https://developer.chrome.com/blog/indexeddb-durability-mode-now-defaults-to-relaxed)
- [SQLite: synchronous](https://www.sqlite.org/pragma.html#pragma_synchronous)
- [Electron: supported Windows versions](https://github.com/electron/electron#readme) and [silent printing](https://www.electronjs.org/docs/latest/api/web-contents)
- [Tauri: SQL plugin](https://v2.tauri.app/plugin/sql/)
- [PowerSync: documentation](https://docs.powersync.com/)
- [Expo: prices](https://expo.dev/pricing)
- Hosting: [Hetzner prices](https://www.eucloudcost.com/providers/hetzner/), [Contabo prices](https://contabo.com/en/pricing/); access from Syria: [Hetzner](https://unblocksyria.com/en/services/hetzner), [Contabo](https://unblocksyria.com/en/services/contabo), [Cloudflare](https://unblocksyria.com/en/services/cloudflare)
