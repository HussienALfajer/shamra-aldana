# Joint commerce launch

**Phase 1 · 128 features · no implementation or release authorization.** D-39 to D-42 establish the scope. Assignment to batches, example controls and tests are a proposed delivery plan. Every release check below is pending. See the [roadmap](ROADMAP.md), [feature definitions](features/README.md) and [open decisions](OPEN-QUESTIONS.md).

## Design evidence for each visible delivery

Follow [D-43](design-workflow.md) across the batches. Track the approved journey and specification revisions, shared changes and verification results by device. Revisit affected journeys when later batches change them. Include exceptions and recovery in 1F. Approval of the rollout does not authorize design, coding or publication.

## Six internal milestones, one commercial release

| Batch | Demonstration | Readiness evidence |
| :- | :- | :- |
| 1A · Foundation | A named operator records a controlled movement and its two currency equivalents | Replaying the same request has one effect. A failed operation leaves neither an entry nor a partial movement. Unauthorized cost is absent from responses |
| 1B · Catalogue and stock | Publish a product with variants, warranty, media and quantities allocated to online sales | Two buyers request the last device. One reservation wins. Release it once and reconcile stock against the [allocation record](domain/legacy-coexistence.md) |
| 1C · Customer experience | Build the site, PWA, both Android distributions and iPhone together. Browse as guest. Resume a signed-in cart on another device | [Store rules](domain/store-rules.md). Compare Arabic layout, price, search, login recovery, notification fallback and cart on real devices, including a low-cost Android phone |
| 1D · Wholesale and fulfilment | [Dealer](domain/wholesale-rules.md) orders at an approved price. [Driver](domain/delivery-rules.md) delivers or brings back the scanned device | Check simultaneous credit requests, driver custody, handover, refusals, pickup, refunds and daily reporting |
| 1E · Wallet and digital services | [Fund](domain/wallet-rules.md) once, buy a service, [settle](domain/top-up-rules.md) against [Jineet](domain/jineet-integration.md) | Exercise duplicate payment events, delayed results, reversals, reseller pricing, code delivery and a complete day of matching provider activity |
| 1F · Release rehearsal | Run all journeys on every eligible channel and reconcile end to end | Restore a backup, simulate outage and rollback, verify monitoring, obtain approvals and owner release decision |

Milestones identify who finishes a feature. They do not postpone its prerequisites. Start channel and provider validation during preparation. Establish backup and access controls before real data. Customer checkout in 1C uses fixtures until delivery and wallet workflows pass. The driver application is part of 1D. A new customer service in 1D or 1E must be demonstrated again on every 1C channel.

| Batch | Count | Permanent feature IDs |
| :- | -: | :- |
| 1A | 24 | ACC-01, ACC-02, ACC-04, ACC-06, ACC-07, ACC-17, CSH-01, CSH-03, CSH-04, CSH-06, CSH-07, CSH-08, EMP-01, EMP-02, EMP-03, EMP-04, EMP-07, EMP-08, SAA-01, SAA-02, SAA-03, SAA-04, OPS-03, OPS-04 |
| 1B | 32 | CAT-01, CAT-02, CAT-03, CAT-04, CAT-05, CAT-06, CAT-07, CAT-08, CAT-09, CAT-10, CAT-11, CAT-12, CAT-13, CAT-14, CAT-15, CAT-16, INV-01, INV-02, INV-03, INV-04, INV-05, INV-06, INV-07, INV-08, INV-09, INV-10, PUR-03, IMP-08, IMP-09, OPS-01, REP-03, SVC-01 |
| 1C | 22 | SHP-01, SHP-02, SHP-03, SHP-04, SHP-08, SHP-09, SHP-11, SHP-12, SHP-13, SHP-18, SHP-19, SHP-20, SHP-21, SHP-22, SHP-23, CUS-01, CUS-02, CUS-03, CUS-04, CUS-07, CUS-08, SAA-05 |
| 1D | 29 | SHP-05, SHP-06, SHP-07, SHP-10, SHP-14, SHP-15, ORD-01, ORD-02, ORD-03, ORD-04, ORD-05, ORD-06, ORD-07, ORD-08, POS-02, POS-03, POS-04, POS-05, DEB-01, DEB-02, DEB-03, DEB-04, DEB-06, DEB-10, DEB-11, REP-01, REP-02, REP-04, REP-06 |
| 1E | 19 | TOP-01, TOP-02, TOP-03, TOP-04, TOP-05, TOP-06, TOP-07, TOP-08, TOP-09, TOP-10, TOP-11, TOP-12, TOP-13, TOP-14, TOP-15, TOP-17, TOP-18, TOP-19, REP-07 |
| 1F | 2 | OPS-02, OPS-06 |

## Acceptance record

Keep evidence with the release candidate, using synthetic references in public records. Record build, configuration, target market, operator, observed result, discrepancies, reviewer and date. A missing result remains pending.

| Sign-off | Evidence required before release |
| :- | :- |
| Owner and accountant | Scope of opening allocation, costs, rates, debt, sales recognition, driver settlement, refunds, wallet liability and daily bridge approved. Review the [original examples](domain/phase-1-rules.md) where applicable |
| Legal and publisher | Wallet and dealer terms, personal data and hosting, permitted products, game rights and markets confirmed. [Channel matrix](domain/channels-and-app-stores.md) resolved per product and payment route |
| Operations | Domain and branding confirmed, server reached from Syria, permissions and privacy checked, lost device revoked, restore tested and customer support assigned |
| Product | One signed-in journey spanning web and apps, guest checkout, dealer order, pickup, refusal and return, one wallet purchase of goods, one airtime order, a game credit and a code purchase per target channel |
| Finance and provider | Successful, failed and unknown outcomes reconciled. One trace from order to cash box and one full provider day. Authorize any real pilot separately and retain private evidence |
| Publisher and owner | Required listings accepted and ready for controlled release, direct Android package verified, service parity evidenced, owner explicitly authorizes publication |

**Hold release** for a missing service, unavailable market, unresolved debit, double reservation, exposed confidential data, missing approval or unexplained variance. A review rejection goes to the owner with the affected product, channel and available compliant choices. A partial rollout requires a new decision.

**Recovery rehearsal.** Stop new affected operations, retain read access to existing orders and support, preserve pending references and reconcile actual external outcomes before resuming. Rollback must not reissue codes, repeat provider requests or erase newly posted entries. Verify the restored balance and custody reports before reopening.
