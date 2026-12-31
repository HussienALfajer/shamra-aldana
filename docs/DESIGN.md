# Design

**State:** the design system is written: [design/system.md](design/system.md), look "ب" (D-35). Icons are Solar (D-37), and the pointer has one system for every component (D-38). Its values are in `design/tokens.css`, its components in `design/components.css`, and [design/system.html](design/system.html) shows every component in every state. No screen is approved yet: each one is drawn with the spec of its feature (D-36). [design/looks/index.html](design/looks/index.html) keeps the three looks the owner chose from.

## Fixed by the owner's decisions

- Arabic, right to left, everywhere. Product codes, IMEIs, phone numbers and amounts stay readable inside Arabic text.
- Identity comes from settings (SAA-01): name, logo, colours, fonts and invoice layout. No colour, font or company name is written into a screen.
- The interface is separate from the logic (SAA-04), so another company can have a completely different one.
- Modules that are off (SAA-02) leave no trace: no menu item, no empty tab.
- Prices and domestic invoices shown to customers are in SYP. USD is an internal reference, shown only to those allowed to see it. Two exceptions, each when its setting is on: a customer's own USD debt (DEB-10) and the wallet's value in USD (TOP-05).
- An amount is never shown without its currency, and the two currencies are never shown as one total.
- The installable site and native iPhone app are both first-release products. Verify storefront availability and each purchase route in the [channel review](domain/channels-and-app-stores.md).
- The cashier screen is an installed Windows program; the office, accountant and manager screens open in the browser (D-25). All are built in React.
- Each surface takes its look from a different source, and the colours come from the logo (D-34). [design/logo/logo.svg](design/logo/logo.svg) is redrawn from the owner's 500×500 picture; [mark.svg](design/logo/mark.svg) is the symbol alone. The owner has no original vector file.
- Every report can be exported to Excel and PDF, and invoices print on thermal paper and A4.

## Principles

| Surface | What good looks like |
| :- | :- |
| Cashier | A sale finishes with the scanner and keyboard alone. The next action is always in focus |
| Wholesale | The dealer's price list, balance and remaining limit are visible while the invoice is written, not after |
| Store | Fast on a cheap phone and a weak connection. A customer reaches a product through 3 or 4 levels at most, even though the tree has no limit |
| Van rep and driver | One hand, bright sunlight, no internet. The day's list is the home screen |
| Manager | Answers on a phone: today's sales, profit, cash and new debts, each opening the records behind it |
| Accountant | Dense tables; every figure opens the invoice or entry it came from |

Every screen covers these states before it counts as done: empty, loading, error, no permission, offline, waiting to sync, and very long names or amounts. An error says what to do next. Anything offline or pending says so in words, not only with a colour.

## Phase 1 review order

Keep look ب, the logo, Solar credit and interaction tokens. Follow D-36 one specification at a time. Review allocation and account permissions, then product list and details on a low-cost Android phone before committing to the customer stack. Compare site, installed web app, Android and iPhone at narrow widths with long Arabic names and mixed-direction identifiers.

Review the same cart under retail and verified dealer roles, reservation expiry, price change, delivery proof, rejected order, wallet funding, pending debit, unknown provider result and refund. Show the payment method and amount before confirmation. Never offer a second charge when the original status is unknown. A driver needs outdoor legibility and one-handed actions. The [release review](launch-plan.md) checks parity, accessibility and reduced motion on devices.

## Changing the design system

A screen uses the tokens and components as they are. A new component, or a new state of one, needs a reason; it is added to `design/components.css`, `design/system.html` and `design/system.md` in the same pull request as the screen that needs it. The components are built once in React during the first slice.

## How a screen gets approved

1. Draw it once the rules and examples of its spec are agreed, from `design/tokens.css` and `design/components.css`, as an HTML page with realistic Arabic sample data: long names, two currencies, a customer over the limit. Save it in `docs/design/screens/`.
2. Look at it rendered on the device it is meant for, then have the `critic` agent review it. Two rounds at most.
3. Where the drawing shows that a rule is missing or wrong, correct the spec. The owner approves the spec and the drawing together. From then on that file is the reference for the build, and any difference is a finding.
