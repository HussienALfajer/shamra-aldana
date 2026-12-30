# Design system

**State:** look "ب", chosen by the owner on 2026-12-30 (D-35). Principles and the way a screen gets approved are in [../DESIGN.md](../DESIGN.md).

| File | Holds |
| :- | :- |
| [tokens.css](tokens.css) | Every colour, font, size, corner and duration. The only place with raw values |
| [components.css](components.css) | The components, built from the tokens only |
| [system.html](system.html) | Every component in every state, in Arabic, with a switch to another company's colours. Look here first |
| [looks/index.html](looks/index.html) | The three looks the owner chose from. Look "ب" there shows the cashier, the statement and the customer app in use. They are the direction for those screens, not approved screens |
| [logo/](logo/) | The logo and the symbol alone |

Where this file and `tokens.css` disagree on a value, `tokens.css` is right.

## Rules

1. **A screen holds no raw colour, font or duration.** It uses a token. Another company changes the first block of `tokens.css` only (SAA-01): brand, accent, the text on each, and the fonts.
2. **One main button on a screen**, in the brand colour. Everything else is outlined or plain.
3. **The brand colour means "act here" or "you are here".** The accent is only a background behind dark text. Neither is decoration.
4. **State colours are fixed; they are not the company's.** Green is done, yellow waits for something, violet is saved here but not sent yet, red is wrong or late. Each comes with a word and an icon, so nobody has to tell colours apart, and a company with a green brand does not see "not sent" in the colour of "done".
5. **White cards on the light ground.** A light message or chip sits on a card, not on the ground, where it would disappear.
6. **The larger the box, the rounder its corners**: chip 8, field and button 14, table row 16, card 22.
7. **No text below 12 px**, contrast of at least 4.5 to 1 for text and 3 to 1 for the edge of a field and the focus ring.

## Amounts and numbers

- Latin digits everywhere, as on barcodes, IMEIs and in Excel. Thousands are separated by a comma.
- The currency follows the number, smaller: `31,600 ل.س`, `620.00 $`. SYP has no decimals; USD always has two.
- A full number is always shown. It is never shortened to thousands or millions, in no currency.
- In a table that holds one currency, the currency is named once above or in the total's label, not in each cell.
- The two currencies stand side by side and are never added. An equivalent is written as a note with its rate: "يعادل 24,000 ل.س بسعر 120".
- "عليه" and "له" are two columns. A minus sign is not used for a debt.
- **Numbers in table columns use the font Figtree** (`--font-num`). Readex Pro has digits of different widths (measured: a 1 takes 140 where a 4 takes 174), so units would not stand under units. A new company font is checked for this.
- Every number, code and date inside Arabic text goes in a `<bdi>`, so it is not turned around.
- Cost and profit are left out for whoever may not see them. There is no empty column and no row of stars that shows something is hidden, and the server does not send them.

## Surfaces

The attribute `data-surface` changes sizes and motion; colours and components stay the same.

| Surface | Button and field | Table row | Motion |
| :- | -: | -: | :- |
| Office and accounting (default) | 40 | 30 | 100 ms, only as an answer to a press |
| Cashier (`till`) | 50 | 76 | 80 ms, nothing moves on its own |
| Manager on a phone (`manager`) | 48 | 48 | 150 to 250 ms, cards enter once |
| Customer app (`app`) | 48 | 56 | 200 to 420 ms: cards enter one after another, the product picture travels to its page, the product flies to the cart |

- Motion never delays the next action and stops when the device asks for less motion.
- On a phone nothing to press is smaller than 44 px.
- The van and driver apps are not covered yet: bright sunlight and one hand need their own sizes, decided with their first spec (phase 4 and phase 2).

## Components

| Component | States | Use |
| :- | :- | :- |
| Button | main, outlined, plain, cancel, busy, disabled; also on the brand colour | A disabled button has its reason beside it. While saving it says so, and the React component ignores a second press. The unique request number protects the record even if that fails |
| Cancel button | red outline | "إلغاء الفاتورة" (SD-06). A posted record has no delete button, because it is never deleted. "قيد عكسي" is the entry that the cancellation makes |
| Field | normal, focused, wrong, disabled, amount, search, list, tick | The name stays above the field. The error is under it and says what to do |
| Choice (`seg`) | chosen, not chosen | Two or three options, such as the SYP and the USD account |
| State of a record (`chip`) | مسودة، معلّقة، مرحّلة، تنتظر الإرسال، برسم التحصيل، متأخرة، ملغاة | The words come from [../GLOSSARY.md](../GLOSSARY.md) |
| Table | search under each column, chosen row, total, link to the source, empty result | A document number opens the document. A wide table scrolls inside its card and shows an arrow while columns are hidden, so that a cut number is not read as a whole one |
| List (`list`) | normal | Records on a phone: name, note, amount. The manager screens use it in place of a wide table |
| Quantity (`qty`), change (`change`), counter (`count`) | change: back to the customer, or still missing | Cashier. The accent colour belongs to these and to the main button on the brand colour |
| Long name (`clip`) | cut | Dots at a set width, the whole name in its tooltip and in the opened record. An amount, a code or a date is never cut |
| Message (`note`) | information, done, warning, error | What happened, then what to do |
| Empty area (`blank`) | nothing yet, loading, failed, no permission, offline, no result | A failed load is never shown as "no data" |
| Dialog | | Asks before what cannot be taken back. Its button names the action, never "نعم" or "موافق" |
| Side menu, open windows (`tabs`) | current | A module that is off has no entry. The close button of a window names what it closes |
| Product tile | normal, pressed | Customer app and store |

Words: "امسح" always means scan. Clearing a search is "أفرغ البحث".

## Decided here

The owner saw these in look "ب"; each can still be changed in one place.

- Latin digits, full amounts.
- Light only for now. Dark would be a second set of values in `tokens.css`; no component would change.
- **Behaviour comes from React Aria Components**, the look from our CSS. It ships without styles, and right-to-left and keyboard use are part of it. To prove in the first slice before anything depends on it: arrow keys in a right-to-left table, and a table of thousands of rows. If it fails, the CSS and this file stay. The customer app is React Native and shares the token values, not the CSS.
- The fonts are shipped inside each program. The cashier must not need the internet for its font; only these sample pages load them from Google. Both are under the open SIL licence, whose text is shipped with them.

Changed from the drawing of look "ب", after measuring: the focus ring is the brand colour instead of yellow (1.9 to 1 on white was too weak), and the edge of a field is darker (2.9 to 1 before).
