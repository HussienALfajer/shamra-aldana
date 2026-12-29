# Design

**State:** the direction and the brand colours are approved (D-34). Three looks are drawn in [design/looks/index.html](design/looks/index.html) and wait for the owner's choice. The fonts, the component library and the main screens come after it. The main screens are designed on sample data and approved by the owner before they are coded.

## Fixed by the owner's decisions

- Arabic, right to left, everywhere. Product codes, IMEIs, phone numbers and amounts stay readable inside Arabic text.
- Identity comes from settings (SAA-01): name, logo, colours, fonts and invoice layout. No colour, font or company name is written into a screen.
- The interface is separate from the logic (SAA-04), so another company can have a completely different one.
- Modules that are off (SAA-02) leave no trace: no menu item, no empty tab.
- Prices and domestic invoices shown to customers are in SYP. USD is an internal reference, shown only to those allowed to see it. Two exceptions, each when its setting is on: a customer's own USD debt (DEB-10) and the wallet's value in USD (TOP-05).
- An amount is never shown without its currency, and the two currencies are never shown as one total.
- iPhone users depend mostly on the site installed on the home screen, because Syria is not in the App Store's list of countries. That site is a main product, not a fallback.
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

## Decided with the design system (preparation step 4)

- Look and feel, colours, fonts and the component library
- Latin or Arabic-Indic digits, and how large SYP amounts are shortened, if at all
- Light only, or light and dark

## How the design system gets decided

1. The owner gives what exists: a logo or colours, and two or three apps they like or dislike, with the reason. A temporary identity is fine (Q-8).
2. Two or three clearly different looks are drawn on one real screen, the cashier, with the same Arabic sample data. Not on a page of buttons: a look is judged in use.
3. The owner picks one. It is written in `docs/design/system.md`: colours, type, spacing, sizes, the states of every component, and how amounts and currencies are shown. Every value is a named token, because identity comes from settings (SAA-01) and another company replaces only the tokens.
4. The components are built once in the chosen technology during the first slice. After that a screen uses them, and a new component needs a reason.

## How a screen gets approved

1. Draw it as an HTML page with realistic Arabic sample data: long names, two currencies, a customer over the limit. Save it in `docs/design/screens/`.
2. Look at it rendered on the device it is meant for, then have the `critic` agent review it. Two rounds at most.
3. The owner approves it. From then on that file is the reference for the build, and any difference is a finding.
