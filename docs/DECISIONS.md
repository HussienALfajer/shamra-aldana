# Decisions

What the owner decided and what it means for the system. **Approved** means the owner said yes; do not reopen it without a new reason. **Proposed** still needs their word. Add new decisions at the end with the next number; when one is replaced, keep it and mark it so.

**Current baseline: D-39 to D-42 (2026-12-31).** Earlier rows preserve their historical phase numbers. For the current sequence use the [four-phase roadmap](ROADMAP.md).

The plan and all its features were approved on 2026-12-28. The accounting changes (D-07 to D-09, D-20) were approved on 2026-12-29.

| # | Decision | What it means | State |
| :- | :- | :- | :- |
| D-01 | Syria: one branch, two warehouses, five cash boxes, two vans | The vans are added as moving warehouses. A second branch can be added later from settings | Approved |
| D-02 | The van rep sells and takes orders; delivery uses the company's own drivers | Rep and driver are different jobs. One employee may hold both, with separate custodies | Approved |
| D-03 | The shop's internet drops | The shop keeps a local copy and keeps selling. This shapes the foundation, so it starts in phase 1 | Approved originally. See D-40 |
| D-04 | Full accounting with partners from day one | Entries are created with every operation. Adding them later would mean recomputing the past | Approved originally. See D-40 |
| D-05 | Apps from the start, published through the owner's company abroad | One codebase. Android with the site in phase 2, then iPhone. Game top-up only on the site and in the Android build from the site | Approved originally. See D-41 |
| D-06 | The system will be sold to other companies | One codebase, a separate copy and database each, changed only by settings and templates. The code is never copied and edited for one customer | Approved |
| D-07 | USD and SYP both stay across the whole system | Cash boxes, debts, purchases and reports hold both; balances are never merged | Approved |
| D-08 | What the customer sees and domestic invoices are in SYP | USD is the internal reference for cost and price. New USD debt and showing the wallet in USD are settings, turned on after a lawyer confirms | Approved |
| D-09 | Every entry stores its USD and SYP equivalents from day one | Reports come out in either currency, and false profit from a moving rate can be seen | Approved |
| D-10 | No access to Al-Ameen and Al-Idari data yet | Build on how they are documented to work; migrate at the end of phase 1 | Approved originally. See D-40 |
| D-11 | Migrate everything from both programs without loss | See [domain/migration.md](domain/migration.md) | Approved |
| D-12 | Staff photograph the products; brands supply official media | A media library per brand, with each item labelled official or staff | Approved |
| D-13 | Invoices are not linked to the tax authority | No tax link now; its place is kept in the design | Approved |
| D-14 | The store comes before the vans | Store in phase 2, vans in phase 4; meanwhile the vans are run from the office | Approved originally. See D-39 |
| D-15 | Wallet and top-up with three prices, through Jineet (جنيت) | After the store, because the wallet is part of it. Retail, wholesale and super-wholesale (جملة الجملة) | Approved originally. See D-39 and D-41 |
| D-16 | The company buys used phones, takes trade-ins and repairs | Used phones and the basic repair card are in phase 1; otherwise the old program would still be needed. The full workshop is phase 5 | Approved originally. See D-39 |
| D-17 | Imports from China and Dubai, with exclusive agencies | A module of its own: shipments, landed cost, pages for exclusive brands | Approved |
| D-18 | Categories and brands nested without limit | No limit in the system. Advice: customers should not see more than 3 or 4 levels | Approved |
| D-19 | WhatsApp through an unofficial library | A number used only for notifications, never needed for sign-in, always with a fallback | Approved |
| D-20 | No feature is added unless it is necessary | Applies to every review and proposal | Approved |
| D-21 | The owner handles the Sham Cash connection | Until it is ready: transfer with a receipt and approval | Approved |
| D-22 | The plan page is the reference | Anything exported from it is not a source | Approved |
| D-23 | All work is done through Claude Code, mostly on Opus 5.6 | See [WORKING-WITH-CLAUDE.md](WORKING-WITH-CLAUDE.md) | Approved |
| D-24 | Build in cloud Projects after the safety net exists; prepare and design on the computer | Preparation steps 1 to 6 before step 7 in [ROADMAP.md](ROADMAP.md) | Proposed |
| D-25 | Technology | A local database in each till, sent to the server later; TypeScript everywhere; one rented server and PostgreSQL database per company. The comparison, the test and what would change it are in [ARCHITECTURE.md](ARCHITECTURE.md). Decided 2026-12-30. The customer app is in React Native; its animations are tried on a cheap Android phone before the store is built | Approved originally. See D-41 |
| D-26 | The GitHub repository is public | Decided 2026-12-29. Nothing confidential is committed; see the end of `CLAUDE.md`. Branch protection is available without a paid GitHub plan. No licence file is added, so others get no right to reuse the work | Approved |
| D-27 | A pull request merges by itself when the checks pass | Decided 2026-12-29. Documents now; code joins in preparation step 6, when there are tests to pass. Drafts and changes to the checks wait for the owner. See [Automatic merging](WORKING-WITH-CLAUDE.md#automatic-merging) | Approved |
| D-28 | Every report ends with the next step in five parts, then the cleanup line | What it will do, the first message, computer or cloud, the model, and the effort. Last comes one command that updates the local copy and deletes merged branches. The form is in `CLAUDE.md` | Approved |
| D-29 | Stock and cost rules for phase 1 | Decided 2026-12-29: rules SC-01 to SC-25 in [domain/phase-1-rules.md](domain/phase-1-rules.md). The cost rules are final only when the accountant signs | Approved |
| D-30 | Currency and cash rules for phase 1 | Decided 2026-12-29: rules CC-01 to CC-27 in [domain/phase-1-rules.md](domain/phase-1-rules.md). The manager or someone they delegate writes the rate bulletin (this answers the open question about who sets the daily rate). The exchange rules are final only when the accountant signs | Approved |
| D-31 | Sales and debt rules for phase 1 | Decided 2026-12-29: rules SD-01 to SD-25 in [domain/phase-1-rules.md](domain/phase-1-rules.md). They answer three open questions: debts are measured against the limit at the sell rate, or the last bulletin the device received while offline; a cheque not cashed and a transfer not arrived still count; offline, the last balance is used and the approval is given on the device. A late customer no longer stops the sale for everyone: whoever has the permission goes on | Approved |
| D-32 | A new feature: the offset voucher (DEB-12, phase 1) | Decided 2026-12-29. Some dealers both buy from the company and sell to it, and without the voucher staff would write a receipt and a payment that never happened. Features are now 223, of which 117 in phase 1 | Approved originally. See D-39 |
| D-33 | Closing and partner rules for phase 1 | Decided 2026-12-29: rules CP-01 to CP-22 in [domain/phase-1-rules.md](domain/phase-1-rules.md). Partners' accounts are kept in USD at the value of the day; profit is distributed once a year, and a loss or a kept profit stays in the name of each partner; the result of the whole year decides which shares are used. Each department is a cost centre, and what belongs to none goes to general administration. The rules are final only when the accountant signs | Approved |
| D-34 | The look takes a different source per surface | Decided 2026-12-30. Customer app: the way of the Design Sea studio, with full motion, in Shamra's own colours. Office and accounting: the way Wakeed organises work (data / operations / reports, tabs of open windows, dense tables with a search under each column, invoice patterns that explain themselves, readable permissions), with the clarity of the first. Manager's summary: large clear figures, light motion. Cashier: simple, large, almost no motion. Ideas only; no screen, drawing or brand of either is copied. Not taken from Wakeed: a missing exchange rate becoming 1, deleting posted records, "no data" when loading failed, a connection label that is not the real state, profit visible to the seller, modules that are off shown with a lock. Colours come from the logo: blue `#203AB0` for actions, yellow `#F2CE36` only behind dark text. Text contrast is at least 4.5 to 1 | Approved |
| D-35 | The look is "ب", the soft one | Decided 2026-12-30, out of three looks tried on the cashier, a customer statement and the customer app. Rounded cards on a light blue ground, the amount due in a blue card. It is written down in [design/system.md](design/system.md) | Approved |
| D-36 | A screen is drawn when its feature is specified, not in advance | Decided 2026-12-30 on the owner's proposal. Order for each feature: spec, drawing, correction of the spec where the drawing shows a gap, the owner's approval of both together, build. It replaces "approve six main screens before any coding". The design system still comes first, so screens drawn months apart look the same | Approved |
| D-37 | Icons are the Solar set, in all six styles | Decided 2026-12-30 by the owner. Each style has one job and each meaning one icon: [design/system.md](design/system.md#icons). Free for commercial use under CC BY 4.0, on condition that every program names the designer, 480 Design | Approved |
| D-38 | One system for pointer, press and keyboard | Asked for by the owner 2026-12-30. One layer in two strengths for every component, never on touch, and nothing that only the pointer can find: [design/system.md](design/system.md#pointer-press-and-keyboard) | Approved |
| D-39 | Commerce first | 2026-12-31. Four phases. One joint commerce launch in six internal batches, then complete ERP and migration, then distribution vans, then workshop and expansion. All 223 IDs survive. Supersedes prior sequencing, counts and late-provider exceptions, including scheduling in D-14 to D-16 and the historical totals in D-32. The detailed ID allocation is a working breakdown | Approved |
| D-40 | Accounting begins with commerce | 2026-12-31. The new system records its own stock, ledger, money, credit and wallet from the first operation. Al-Ameen and Al-Idari continue existing business through phase 2 migration and the matched parallel month. Full partner accounting and the offline till move to phase 2. Revises timing in D-03, D-04 and D-10. Preserve D-07 to D-09, D-11 and the numbered financial rules, including pending reviews | Approved |
| D-41 | All customer services on every customer channel | 2026-12-31. Site, PWA, direct Android, Google Play and iPhone launch together with retail, wholesale, delivery, wallet, airtime, game credit and cards. Driver workflows ship alongside them under their own permissions. Replaces staggered publication and channel exclusions in D-05 and D-15. Keep the technology and two Android distributions in D-25. Require a compliant path for each service. Any reduction goes back to the owner | Approved as a requirement. No platform approval implied |
| D-42 | Documentation only | 2026-12-31. Revise the plan now. Product implementation waits for a new explicit instruction from the owner. Specification sign-off, checks or an approved phase do not authorize coding or deployment | Approved |

## Reading the record after the change

Rows D-01 through D-38 retain the original rationale. D-39 through D-42 take precedence only on the points above. All unaffected decisions and their original status stand, including the conditions on external sales, the public repository, design and review workflow. A proposed control, provider capability or accounting treatment in a planning document is not a new approval. Use the [current schedule](ROADMAP.md) and [policy review](domain/channels-and-app-stores.md) for present scope.

## Why a separate copy per company

| | A copy per company (chosen) | One shared system |
| :- | :- | :- |
| Privacy | A separate database each | Competing companies' data in one place |
| Working offline | A simple local copy in each shop | Harder syncing |
| Changing the interface | Complete freedom | Limited to what suits everyone |
| A fault | Hits one company | May hit all |
| Updating | Each copy, by an automatic tool | Once |
| Hosting | Slightly higher per customer | Lower with many customers |
| Speed of starting | Faster; does not delay the company | More building and testing from day one |

The first copy is set up by hand. The tools for setting up and updating copies come in phase 4, or earlier if a buyer appears.
