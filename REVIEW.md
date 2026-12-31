# Review instructions

The product keeps a company's money, stock and debts. A wrong number is worse than a crash, because nobody notices it.

## Important

- A posted record can be edited or deleted, or a balance can be written directly
- An operation that saves its stock movement, entry or debt without the others when it fails halfway
- An amount without its currency, USD and SYP added together, floating-point money, or a stored rate that changes later
- A request that can be retried but has no unique number, or a top-up sent again while its result is unknown
- An IMEI that can be in two places or sold twice
- A phase 2 till sale, receipt or print that fails without internet
- A commerce event counted again during coexistence or migration, or a dealer ceiling spent by two channels at once
- A payment notification mistaken for fulfilment, a hold refunded twice or driver custody cleared before handover
- Missing customer functionality on a target channel, unapproved payment routes or undisclosed review-only differences
- Cost, profit, another customer's data or a permission check missing where the data is served
- A company name, colour, currency list or module assumed in code instead of read from settings
- A secret, or real customer data
- A test, `scripts/check.sh` or CI made weaker in the same pull request as the code it checks
- Behaviour that differs from the spec's worked examples

## At most five nits

Everything else is a nit. Leave out style, naming and anything CI already checks.

## Visible changes

Follow [D-43](docs/design-workflow.md). Check for a dated journey approval before final specification approval, the correct reference revision, explicit coding permission and evidence from supported devices. Flag unapproved changes to an earlier journey, gaps in error or recovery behavior and shared changes without regression evidence. A direction study is never evidence of screen approval.

## Evidence

Each finding gives the file and line, and an example with numbers or steps that shows the wrong result. If you cannot build one, do not report it.

## Documents

In `docs/`, report only contradictions with `feature-map/index.html` or between files, wrong feature IDs, contradictory phase or batch assignments, missing launch dependencies, and rules stated as approved that are neither on the plan page nor in `docs/DECISIONS.md`.
