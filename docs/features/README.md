# Feature list

223 approved features in 19 modules and four phases. The detailed allocation is a working breakdown of D-39. See the [phase 1 delivery list](../launch-plan.md) for the batch of each ID. Each has a permanent ID: use it in specs, tests, commit messages and pull requests. Never renumber; a new feature takes the next free number in its module, and a dropped one keeps its row, marked dropped.

The owner approved the Arabic wording on the plan page, [feature-map/index.html](../../feature-map/index.html). These files are its English translation. If the two disagree, the plan page wins: fix the file here.

A row says **what** was approved, not how it behaves in detail. For visible features the owner approves a [clickable journey](../design-workflow.md) first. The behaviour is then finalized in a spec and approved separately before the feature is built (see [WORKING-WITH-CLAUDE.md](../WORKING-WITH-CLAUDE.md)). What each phase must prove is in [ROADMAP.md](../ROADMAP.md).

| Code | Module | Arabic name | P1 | P2 | P3 | P4 | Retired slot | All |
| :- | :- | :- | -: | -: | -: | -: | -: | -: |
| CAT | [Products and prices](products-and-prices.md) | المنتجات والأسعار | 16 | – | – | 1 | – | 17 |
| INV | [Stock and warehouses](stock-and-warehouses.md) | المخزون والمستودعات | 10 | – | – | 2 | – | 12 |
| PUR | [Purchasing and suppliers](purchasing-and-suppliers.md) | المشتريات والموردون | 1 | 6 | – | 1 | – | 8 |
| IMP | [Import and exclusive agencies](import-and-agencies.md) | الاستيراد والوكالات الحصرية | 2 | 7 | – | 4 | – | 13 |
| POS | [Shop and wholesale sales](shop-and-wholesale-sales.md) | البيع في المحل والجملة | 4 | 7 | – | – | – | 11 |
| DEB | [Debts and collection](debts-and-collection.md) | الديون والتحصيل | 7 | 3 | 1 | 1 | – | 12 |
| CSH | [Cash boxes and money](cash-boxes-and-money.md) | الصناديق والمال | 6 | 3 | – | – | – | 9 |
| ACC | [Accounting and partners](accounting-and-partners.md) | المحاسبة والشركاء | 6 | 11 | – | – | – | 17 |
| VAN | [Distribution vans](distribution-vans.md) | سيارات التوزيع | – | 1 | 12 | 2 | – | 15 |
| SHP | [Online store](online-store.md) | المتجر الإلكتروني | 21 | – | – | 2 | – | 23 |
| ORD | [Orders and delivery](orders-and-delivery.md) | الطلبات والتوصيل | 8 | – | – | 1 | – | 9 |
| TOP | [Airtime balance and game top-up](balance-and-game-top-up.md) | الرصيد وشحن الألعاب | 18 | – | – | 1 | – | 19 |
| SVC | [Warranty and repair](warranty-and-repair.md) | الضمان والصيانة | 1 | 3 | – | 5 | – | 9 |
| CUS | [Customers and messaging](customers-and-messaging.md) | الزبائن والتواصل | 6 | – | – | 2 | – | 8 |
| EMP | [Staff and control](staff-and-control.md) | الموظفون والرقابة | 6 | – | – | 2 | – | 8 |
| SAA | [Selling the system to other companies](selling-to-other-companies.md) | بيع النظام لشركات أخرى | 5 | – | – | 4 | – | 9 |
| MIG | [Data migration from Al-Ameen and Al-Idari](migration.md) | نقل البيانات من الأمين والإداري | – | 10 | – | – | – | 10 |
| REP | [Reports and manager dashboard](reports-and-dashboard.md) | التقارير ولوحة المدير | 6 | – | 1 | 1 | – | 8 |
| OPS | [Operations and safety](operations-and-safety.md) | التشغيل والأمان | 5 | 1 | – | – | – | 6 |
| | **Total** | | **128** | **52** | **14** | **29** | **0** | **223** |

The repository checker reads five numeric slots. The last is permanently empty in this four-phase plan. No feature or delivery is assigned there.
