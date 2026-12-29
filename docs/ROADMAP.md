# Roadmap

## Where we are

Updated 2026-12-30.

| Step | State |
| :- | :- |
| Feature plan, 223 features in 5 phases | Approved by the owner 2026-12-28, accounting changes and the offset voucher (DEB-12) approved 2026-12-29 |
| Documentation for Claude Code | Written 2026-12-29 |
| Preparation step 1, GitHub repository | Done 2026-12-29, public. Document check, protected `main` and automatic merging of documents added the same day |
| Preparation step 2, phase 1 business rules, part 1: stock and cost | [phase-1-rules.md](domain/phase-1-rules.md), SC-01 to SC-25. The owner agreed 2026-12-29. Waiting for the accountant's signature |
| Preparation step 2, part 2: currencies and cash | [phase-1-rules.md](domain/phase-1-rules.md), CC-01 to CC-27. The owner agreed 2026-12-29. Waiting for the accountant's signature |
| Preparation step 2, part 3: sales and debts | [phase-1-rules.md](domain/phase-1-rules.md), SD-01 to SD-25. The owner agreed 2026-12-29. Waiting for the accountant's signature |
| Preparation step 2, part 4: closing and partners | [phase-1-rules.md](domain/phase-1-rules.md), CP-01 to CP-22. The owner agreed 2026-12-29. Waiting for the accountant's signature |
| Preparation step 3, the architecture decision | Done 2026-12-30: [ARCHITECTURE.md](ARCHITECTURE.md), D-25 |
| **Now: preparation step 4, the design system and the main screens** | Direction approved (D-34). Three looks drawn in [design/looks/index.html](design/looks/index.html), waiting for the owner to choose one |

## Preparation

The plan requires written business rules and approved main screens before coding. Steps 1, 3, 5 and 6 were added on 2026-12-29 because nothing can be built or checked without them.

| # | Step | Result | Done when | Where | Model, effort |
| :- | :- | :- | :- | :- | :- |
| 1 | GitHub repository | These documents on `main` | A cloud session can read `CLAUDE.md` | Computer | Done |
| 2 | Phase 1 business rules | `docs/domain/phase-1-rules.md`: each rule with a worked example in numbers | The owner agrees, and the accountant has signed the cost, exchange, closing and partner examples | Computer, conversation with the owner | Opus 5.6, high |
| 3 | Architecture decision | `docs/ARCHITECTURE.md` rewritten, decision recorded | The offline question is answered and tried in a throwaway test | Computer | Done |
| 4 | Design system, then the main screens on sample data | `docs/design/system.md`, then `docs/design/screens/` | The owner has chosen one look out of two or three tried on the cashier screen, and it is written down as the design system. Then the owner approves cashier, wholesale invoice, stock receipt, cash shift, customer statement and manager summary, all built from it | Computer | Opus 5.6, medium |
| 5 | First thin slice | Buy one phone by IMEI, sell it for cash with the internet cut, sync, and see the entry in the trial balance | The owner has tried it, and it passes on a clean machine | Computer | Opus 5.6, high |
| 6 | Safety net | `scripts/check.sh` with the real tests in the existing CI job, a `verify` skill that uses the real app, automatic merging of code | A deliberately broken entry is caught without a person looking | Computer | Opus 5.6, high |
| 7 | Cloud Project | Instructions from `docs/cloud/project-instructions.md` | One real slice arrives as a green pull request | Cloud | Opus 5.6, medium |

Step 2 has four parts: stock and cost, currencies and cash, sales and debts, closing and partners. Step 3 can start once the first two are agreed, while the accountant reviews. Step 4 comes after 3, because the component library depends on the technology. Step 7 waits for 6: without automatic checks, parallel work only produces mistakes faster.

## Phases

| Phase | Delivers | Features | Gate to the next phase |
| :- | :- | -: | :- |
| 1 Foundation and accounting | Stock, import, retail and wholesale, debts, cash boxes, accounting and partners, used phones, repair card; identity and modules from settings | 117 | Data migrated, then one month in parallel with matching balances |
| 2 Online store and delivery | Site, Android app then iPhone, retail and wholesale, orders and driver | 43 | One real order from the app until its money is in the cash box |
| 3 Wallet and top-up | Customer wallet, airtime and games at three prices | 20 | One full day in which our log matches the provider's |
| 4 Distribution vans | Rep app: sales, orders and collection without internet | 14 | Both vans settled for a week with no unexplained difference |
| 5 Workshop and expansion | Full workshop, agency tools, salaries, loyalty, tools to set up copies for other companies | 29 | Chosen feature by feature |

A phase does not start before the previous gate is met, with two exceptions:

- If the Al-Ameen and Al-Idari backups are late, the store is built on sample data.
- If the top-up connection is late, the vans start first.

The old programs never stop before migration and matching. Until phase 4, the two vans are run from the office (VAN-14).

## Phase 1 in three deliveries

The owner approved the three deliveries and that accounting entries are created automatically from the first one. The split by module below is a working proposal; it covers all 117 features.

| Delivery | Modules (phase 1 features) | Count |
| :- | :- | -: |
| A. Stock and import | CAT 14, INV 9, PUR 7, IMP 6, SAA 4, EMP 6, OPS-01, OPS-03, OPS-04, and from accounting ACC-01, ACC-02, ACC-03, ACC-07 and CSH-01, CSH-06, CSH-07 | 56 |
| B. Sales, debts and cash boxes | POS 10, DEB 8, the other 6 of CSH, CUS 2, VAN-14, OPS-05, and ACC-06, because settling in another currency cannot balance without it | 29 |
| C. Partners, reports, repair and switch-over | The other 12 of ACC, SVC 4, REP 4, OPS-02, OPS-06, MIG 10 | 32 |

Backups (OPS-02) are listed in C as a finished feature, but a daily backup must exist before the first real record is entered.

## What can run in parallel

Parallel work is safe only between parts that share no files and no undecided rule.

- **One at a time, in order:** ledger, stock movements, costing, offline sync, permissions. Everything else stands on them.
- **In parallel after those are merged:** product media and barcode labels, import files, printing, reports, repair card, Excel import, each on its own branch.
- **At any time:** migration study on a copy of the old data, store page designs, checking the open facts in [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md).
