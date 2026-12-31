# Shamra Aldana

A commerce platform and ERP for a Syrian mobile-phone business. The first release brings the store, customer and driver apps, wholesale, wallet, mobile airtime and game services together.

**Documentation stage.** The owner approved the four-phase plan and [design and specification workflow](docs/design-workflow.md). No visual direction has been selected. Design, implementation and publication each await separate permission. Detailed store, inventory and wallet interviews remain deferred. No application, production database or provider integration is present.

## Where to start

| Audience | Read |
| :- | :- |
| Owner | [Arabic plan and searchable feature map](feature-map/index.html) · [Roadmap](docs/ROADMAP.md) · [Decisions](docs/DECISIONS.md) |
| Project planning | [Product and roles](docs/PRODUCT.md) · [223 features](docs/features/README.md) · [Six launch batches](docs/launch-plan.md) · [Open decisions](docs/OPEN-QUESTIONS.md) |
| Operations | [Store](docs/domain/store-rules.md) · [Wholesale](docs/domain/wholesale-rules.md) · [Delivery](docs/domain/delivery-rules.md) · [Legacy coexistence](docs/domain/legacy-coexistence.md) |
| Finance | [Core rules](docs/domain/core-rules.md) · [Accounting](docs/domain/accounting.md) · [99 worked rules](docs/domain/phase-1-rules.md) · [Migration](docs/domain/migration.md) |
| Payments and distribution | [Wallet](docs/domain/wallet-rules.md) · [Top-up](docs/domain/top-up-rules.md) · [Jineet evidence](docs/domain/jineet-integration.md) · [App store policies](docs/domain/channels-and-app-stores.md) |
| Engineering | [Architecture](docs/ARCHITECTURE.md) · [Glossary](docs/GLOSSARY.md) · [Security](docs/SECURITY.md) |
| Contributors | [Workflow](docs/WORKING-WITH-CLAUDE.md) · [Project instructions](CLAUDE.md) · [Review criteria](REVIEW.md) |

Open the Arabic HTML plan locally for search and filtering. It is the authoritative feature reference. D-39 through D-42 record the change in delivery order. Earlier phase numbers in historical decisions refer to the former plan. The first-release documents distinguish proposed operating controls from approved scope.

## Documentation checks

From the repository root, run `node scripts/check-docs.mjs` with Node.js and Git available. It compares feature names and phases with the Arabic map, checks IDs and local Markdown links, and flags selected private material. The fifth numeric slot in its output is unused. It does not test software, approve transactions or establish platform eligibility.

This repository is public. Use invented examples only. Keep real business records, customer data, provider secrets, private agreements, credentials and database backups out of version control.
