# Design system

**State:** look "ب", chosen by the owner on 2026-12-30 (D-35). Principles and the way a screen gets approved are in [../DESIGN.md](../DESIGN.md).

| File | Holds |
| :- | :- |
| [tokens.css](tokens.css) | Every colour, font, size, corner and duration. The only place with raw values |
| [components.css](components.css) | The components, built from the tokens only |
| [icons.build.mjs](icons.build.mjs) | The vocabulary: which Solar icon stands for which meaning. It writes `icons.js`, which nobody edits by hand |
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
6. **The larger the box, the rounder its corners**: chip 8, field and button 14, table row 16, card 22, product tile 24.
7. **No text below 12 px**, contrast of at least 4.5 to 1 for text and 3 to 1 for the edge of a field and the focus ring. A new company's brand colour must reach 4.5 to 1 on white, and the text on the brand and on the accent 4.5 to 1 on each. The settings screen refuses a colour that does not, and says why.

## Icons

The icons are **Solar**, by 480 Design (D-37). No other set and no icon drawn by hand is mixed in, except the company's logo.

**One meaning, one icon.** The vocabulary in `icons.build.mjs` holds 79 meanings: modules, actions, states, things and directions. A screen asks for a meaning (`print`), never for a Solar name. A new meaning is added there first, and it must not take an icon that already means something else, or one that looks like it at 20 px. Goods going out are a bag, goods coming in are a box with an arrow, cash is a banknote and a cheque is a signed paper, because a cheque is not cash yet.

**Each of the six styles has one job**, so the style itself says something:

| Style | Job |
| :- | :- |
| Linear | At rest: buttons, fields, menus |
| Bold Duotone | Under the pointer, for what leads somewhere or stands alone as an icon. Also the 40 px picture of an empty area |
| Bold | You are here, or it is on. Also in state chips and messages, where 16 px lines would be too thin |
| Line Duotone | Beside a card's title, where it is quiet and cannot be pressed |
| Broken | Something is cut off: no internet, or it did not load. Nowhere else |
| Outline | Printed paper and exported files. It is made of filled shapes, so its lines stay in proportion at any size |

- Linear, Bold Duotone and Bold are one path: at rest, under the pointer, where you are. It is used in the side menu, on icon buttons and on tiles that lead somewhere. A button with a word keeps its linear icon, because the layer under the pointer is enough.
- Icons made only of lines (add, minus, close, tick, more, arrows) stay linear in every state.
- **Sizes:** 16 in chips and table headers, 20 in the office, 24 on the cashier and phones and beside a card's title, 40 in an empty area. At 20 the line is 1.7 instead of 1.5, otherwise it looks thinner than the text beside it.
- **Colour:** always that of the text beside it. An icon alone is `--mute` at rest.
- **Direction:** icons of movement and of lines of text are mirrored for right to left (marked `*` in the vocabulary): undo, exit, share, vehicles, carts, documents with lines. "Next" points left. A clock, a tick, a magnifier and a phone are never mirrored.
- An icon without a word needs a tip and the same words for a screen reader. The cashier has no icon without a word except the plus and minus of a quantity and the cross that closes.
- **In code:** `@solar-icons/react` and `@solar-icons/react-native`, version 2.8.0 checked: all 79 are there in the six styles. They are imported one by one inside our own `Icon` component, so the program carries only what it uses, works offline, and the set can be replaced in one place.
- **Licence:** the icons are CC BY 4.0, which allows commercial use and asks for credit. Every program we ship names "Solar Icon Set, 480 Design, CC BY 4.0" with the link on its "حول البرنامج" page, and says that sizes were changed.

## Pointer, press and keyboard

One system for everything, so that nobody has to learn a screen twice.

1. **What changes under the pointer can be pressed; what cannot be pressed does not change.** A plain card, a total or a label never reacts.
2. **One layer, two strengths.** A transparent layer of the brand colour is laid over the element: 8% under the pointer, 16% while pressed. Over a filled colour it is black, 16% and 30%, so the text on it stays readable whatever the company's colour. For a cancelling action it is red. No component has a hover colour of its own.
3. **Each state looks different and they add up:**

| State | What shows it |
| :- | :- |
| Rest | Nothing |
| Under the pointer | The light layer. An outlined button and a field also take the brand colour on their edge; a link gets a thicker line; a wrong field keeps its red edge, thicker |
| Pressed | The stronger layer, and the button shrinks by 2% |
| Reached by keyboard | A 3 px ring in the brand colour, 2 px away. It is never the same as the pointer, and never removed |
| Chosen or current | Filled with the brand colour. In a table: a light fill and a bar at the start of the row; on the cashier a frame around the row, so that a row under the pointer is never taken for the chosen one. An icon button: a filled icon on a light fill |
| Chosen and under the pointer | Both together; the text stays readable |
| Busy, disabled | No answer to the pointer. The reason stands beside a disabled button, not in a tip |

4. **Nothing moves or changes size under the pointer.** The one exception is the product tile in the customer app and the store, which rises 4 px.
5. **Nothing is found only by the pointer.** Actions that appear on a row are also behind its "more" button, which always shows, and they appear for the keyboard too. A tip only repeats or completes; it never holds the only copy of a rule or an amount.
6. **A finger has no hover.** Nothing stays lit after a touch. React Aria sets `data-hovered` for a mouse only, so the CSS uses that attribute and never `:hover`.
7. **Timing:** the change takes `--fast` of the surface: 80 ms on the cashier, 100 in the office, 150 for the manager, 200 in the customer app, 0 when the device asks for less motion. A tip waits 500 ms, moves to the next icon without waiting, comes at once for the keyboard, and `Esc` hides it.

`system.html` shows every element in every state side by side, under "المؤشر والضغط".

## Amounts and numbers

- Latin digits everywhere, as on barcodes, IMEIs and in Excel. Thousands are separated by a comma.
- The currency follows the number, smaller: `31,600 ل.س`, `620.00 $`. SYP has no decimals; USD always has two.
- A full number is always shown. It is never shortened to thousands or millions, in no currency.
- In a table that holds one currency, the currency is named once above or in the total's label, not in each cell.
- A statement starts with the balance brought forward and ends with the closing balance, so that its columns can be checked by hand.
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
- Under a finger nothing to press is smaller than 44 px, on any surface: `--touch` follows the device. The cashier and the dense tables are made for a computer (D-25); on a phone the same records are a list.
- The van and driver apps are not covered yet: bright sunlight and one hand need their own sizes, decided with their first spec (phase 4 and phase 2).

## Components

| Component | States | Use |
| :- | :- | :- |
| Icon button (`ibtn`) with its tip (`tip`) | rest, pointer, pressed, on, disabled | For frequent actions that everyone knows. The tip also shows the keyboard shortcut |
| Button | main, outlined, plain, cancel, busy, disabled; also on the brand colour | A disabled button has its reason beside it. While saving it says so, and the React component ignores a second press. The unique request number protects the record even if that fails |
| Cancel button | red outline | "إلغاء الفاتورة" (SD-06). A posted record has no delete button, because it is never deleted. "قيد عكسي" is the entry that the cancellation makes |
| Field | normal, focused, wrong, disabled, amount, search, list, tick, switch | The name stays above the field. The error is under it and says what to do. A tick is saved with the form; a switch takes effect at once |
| Menu (`menu`) | option, chosen, disabled, cancelling | Options of a field and the actions of a record. A cancelling action comes last, after a line |
| Choice (`seg`) | chosen, not chosen | A few options that all stay visible, such as the SYP and the USD account |
| State of a record (`chip`) | مسودة، معلّقة، مرحّلة، تنتظر الإرسال، برسم التحصيل، متأخرة، ملغاة | The words come from [../GLOSSARY.md](../GLOSSARY.md) |
| Table | sorted column, search under each column, actions on a row, chosen row, total, link to the source, empty result | A document number opens the document. A wide table scrolls inside its card and shows an arrow while columns are hidden, so that a cut number is not read as a whole one |
| List (`list`) | normal | Records on a phone: name, note, amount. The manager screens use it in place of a wide table |
| Quantity (`qty`), change (`change`), counter (`count`) | change: back to the customer, or still missing | Cashier. The accent colour belongs to these and to the main button on the brand colour |
| Long name (`clip`) | cut | Dots at a set width, the whole name in its tooltip and in the opened record. An amount, a code or a date is never cut |
| Message (`note`) | information, done, warning, error | What happened, then what to do |
| Empty area (`blank`) | nothing yet, loading, failed, no permission, offline, no result | A failed load is never shown as "no data" |
| Dialog, over a dimmed screen (`scrim`) | | Asks before what cannot be taken back. Its button names the action, never "نعم" or "موافق" |
| Side menu, open windows (`tabs`) | current | A module that is off has no entry. The close button of a window names what it closes |
| Product tile | rest, pointer, pressed | Customer app and store |

Words: "امسح" always means scan. Clearing a search is "أفرغ البحث".

## Decided here

The owner saw these in look "ب"; each can still be changed in one place.

- Latin digits, full amounts.
- Light only for now. Dark would be a second set of values in `tokens.css`; no component would change.
- **Behaviour comes from React Aria Components**, the look from our CSS. It ships without styles, and right-to-left and keyboard use are part of it. Checked in its source (1.23.0): buttons, table rows, menus, lists and switches all carry the state attributes our CSS uses, and hover ignores touch. To prove in the first slice before anything depends on it: arrow keys in a right-to-left table, and a table of thousands of rows. If it fails, the CSS and this file stay. The customer app is React Native and shares the token values, not the CSS.
- The fonts are shipped inside each program. The cashier must not need the internet for its font; only these sample pages load them from Google. Both are under the open SIL licence, whose text is shipped with them.

Changed from the drawing of look "ب", after measuring: the focus ring is the brand colour instead of yellow (1.9 to 1 on white was too weak), and the edge of a field is darker (2.9 to 1 before).
