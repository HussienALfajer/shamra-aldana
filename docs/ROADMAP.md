# Roadmap

**31 December 2026 · Planning only.** The owner approved commerce first, four phases and a joint launch across customer channels (D-39 to D-42). No product code, deployment or platform approval exists. Implementation awaits a separate instruction from the owner, even after a specification is accepted.

**Next, only when authorized:** start the independent brief under the [approved workflow](design-workflow.md) (D-43). No design or coding has started. The detailed interviews for store, inventory and wallet rules remain deferred. Keep [open decisions](OPEN-QUESTIONS.md) pending.

## Deliveries and evidence

The [Arabic plan](../feature-map/index.html) is authoritative. The [index](features/README.md) assigns each of 223 permanent IDs in 19 modules once. Counts describe scope, not progress or time estimates. The allocation by ID is the working interpretation of the agreed scope.

| Phase | Features | Outcome | Evidence required to finish |
| :- | -: | :- | :- |
| 1 · Commerce and digital services | 128 | Site and installable site, Android direct and Play, iPhone, driver app, operations console, retail and wholesale, wallet, airtime and games | [Six internal batches and joint launch](launch-plan.md). Verify channel parity and acceptance, a real order through cash handover and a full day reconciled with Jineet |
| 2 · Complete ERP | 52 | Remaining purchasing, imports, offline tills, company cash, closing, partners, used devices, basic repair and historical migration | Offline sale and recovery proven. Signed migration, then a month in parallel with weekly comparisons and no unexplained differences |
| 3 · Distribution vans | 14 | Rep order, sale, return and collection offline, settlement and reports | Both vans settled daily for a week without unexplained differences |
| 4 · Workshop and expansion | 29 | Workshop, agency tools, loyalty, payroll, advanced features and commercial rollout tools | Select and verify each addition with the owner. Demonstrate company isolation, backup, update and rollback before scaling copies |

The next operational phase follows the previous acceptance gate. Late legacy backups do not block design with invented data. Real inventory and credit require verified opening evidence. Late Jineet access blocks joint release, not independent documentation or internal trials. No automatic substitution of another phase. Only the owner can amend a gate.

## Preparation and current status

| Step | Evidence | Status |
| :- | :- | :- |
| 1 · Repository | Public repository, document checks and review process (D-26, D-27) | Established 29 December 2026 |
| 2 · Rules | [99 numbered examples and rules](domain/phase-1-rules.md) in four groups, SC-01–25, CC-01–27, SD-01–25, CP-01–22 | Owner agreed on 29 December. Accountant signatures outstanding. [Commerce documents](launch-plan.md) identify new proposals to review |
| 3 · Technology | [Architecture](ARCHITECTURE.md), including the external throwaway offline trial (D-25) | Chosen 30 December. Phone performance, hosting and provider evidence remain open |
| 4 · Design | Independent brief, limited interactive comparisons, owner selection and minimum shared foundations. Final screens belong to their feature journeys | Method approved. Awaiting permission to start design |
| 5 · First end-to-end operation | Interview, clickable journey if visible, owner approval, final specification and separate owner approval | Deferred. Coding requires its own permission |
| 6 · Automated checks | Real tests in CI, verification using the application, deliberate faults caught on a clean machine | Future. Only the document check exists. Code merge policy follows D-27 |
| 7 · Cloud Project | [Project instructions](cloud/project-instructions.md) and one reviewed slice through CI | Future, after step 6 |

Steps 1–6 stay local. For the existing Claude workflow use the [effort table](WORKING-WITH-CLAUDE.md), high effort for financial or offline work, medium for cloud setup. The first six steps precede cloud construction.

### Proposed first specification when operational interviews resume

Use an invented item and a synthetic allocation reference (INV-01, INV-02, ACC-02, ACC-04, EMP-02). Agree who authorizes it, how the legacy system excludes it and what entry the accountant expects. Show one accepted IMEI, the same request received again, a conflicting number and a failure before posting. Expect one traceable movement and balanced entry or neither. No sale, wallet funding or live data in this exercise. This is a narrow test across 1A and 1B, not approval of opening entries.

### Preserved ERP work

Phase 2 reuses the commerce records. Complete supply and import first, then till, cash and remaining debt workflows, then partners, financial statements, service and cutover. Retain the original offline test: buy a phone by IMEI, disconnect, sell for cash, print, reconnect twice and inspect one balanced entry. Verify both disk failure recovery and real equipment. Use the [migration procedure](domain/migration.md) before retiring either old system. The office runs the vans until phase 3 (VAN-14). The first external copy still waits for the full matched month under the complete ERP.

### Work that can overlap

Review policy, hosting, Jineet documentation and anonymized examples independently. Decide ledger, stock ownership, costing, permissions and synchronization in dependency order. Once the common contracts and verification exist, separate threads may cover media, product pages, reports and printed output where files and unresolved decisions do not overlap. The original programs stay in operation through the signed comparison.
