# Phase 1 business rules

The rules that money and stock follow in phase 1, each with a worked example. Four parts, one per session: stock and cost, currencies and cash, sales and debts, closing and partners. Rule numbers are permanent: use them in specs and tests. General principles are in [core-rules.md](core-rules.md) and [accounting.md](accounting.md).

| Part | Rules | Owner agreed | Accountant signed |
| :- | :- | :- | :- |
| 1. Stock and cost | SC-01 to SC-25 | 2026-12-29 | |
| 2. Currencies and cash | CC-01 to CC-27 | 2026-12-29 | |
| 3. Sales and debts | Not written | | |
| 4. Closing and partners | Not written | | |

An empty accountant cell means that cost, exchange, closing and partner rules are not final yet.

# Part 1: stock and cost

**How to read the examples.** All names, prices and rates are invented. The rate is 1 USD = 100 SYP unless an example gives another, chosen for easy arithmetic. Each line of an entry shows the same amount in both equivalents, and debit equals credit in both. "In stock at the end" is quantity, USD, SYP. "Stock" is one account here; the chart of accounts may split it by category.

**Owner's answer** marks a rule the owner decided on 2026-12-29. The others follow from approved features or from usual accounting practice, and the open ones name their question in [OPEN-QUESTIONS.md](../OPEN-QUESTIONS.md).

| Account | Type |
| :- | :- |
| Goods received, not invoiced | Liability |
| Estimated import costs payable | Liability |
| Advances to suppliers | Asset |
| Claims on suppliers | Asset |
| Stock differences awaiting a decision | Asset until the decision; a surplus shows as credit |
| Cost differences | Expense, or income when credit |
| Damage and loss | Expense |
| Return deduction income | Income |
| Count surplus income | Income |

Customers, cash, suppliers, stock, sales and cost of sales are the usual accounts.

## How stock moves

### SC-01 Stock is the sum of its movements

INV-01, ACC-02

- Nobody types a stock quantity. Every change is a movement with its item, quantity, warehouse, value, time and person.
- A movement that changes value is saved together with its accounting entry, or neither is. So the stock account always equals the value of the pieces, in every warehouse, the damaged one included.

**Example.** Charging cables bought at 2 USD each.

| Movement | Quantity | Value USD | Balance after |
| :- | -: | -: | -: |
| Purchase | +10 | +20.00 | 10 / 20.00 |
| Sale | −3 | −6.00 | 7 / 14.00 |
| Damaged | −1 | −2.00 | 6 / 12.00 |

**Result.** 6 cables remain, and the stock account shows 12.00 USD.

### SC-02 A posted movement is reversed, never edited

ACC-02, ACC-07

- A mistake is corrected by a reversal that stays visible, followed by the right record.
- The reversal uses the exact amounts and rate of the original, whatever today's cost or rate is. If pieces were sold in between, their cost is corrected as in SC-13.

**Example.** A purchase of 10 chargers at 4 USD was entered as 12.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The wrong invoice* | | | | |
| Stock | 48.00 |  | 4,800 |  |
| Suppliers |  | 48.00 |  | 4,800 |
| *Its reversal* | | | | |
| Suppliers | 48.00 |  | 4,800 |  |
| Stock |  | 48.00 |  | 4,800 |
| *The right invoice* | | | | |
| Stock | 40.00 |  | 4,000 |  |
| Suppliers |  | 40.00 |  | 4,000 |

In stock at the end: 10 · 40.00 USD · 4,000 SYP.

**Result.** 10 chargers, 40.00 USD in stock and 40.00 owed to the supplier. All three records stay visible.

### SC-03 Each phone is one piece with its own number

INV-02, INV-03, PUR-03

- An IMEI, or a serial number for items without one, is in one place only at any time. A phone with two IMEIs is one piece, found by either number.
- A number already in stock cannot enter again. One that was sold can come back by a return, or by buying it used.

**Example.** The phone whose IMEI ends in 0011.

| Attempt | Answer |
| :- | :- |
| Bought at 100 USD | Accepted: main warehouse |
| The same number on another purchase | Refused; the message names the first invoice |
| Sold at 120 | Accepted: with the customer |
| Sold again | Refused |
| Bought used from the customer at 80 | Accepted: back in stock at 80 |

**Result.** The number keeps its whole history, and its cost now is 80, not 100.

### SC-04 The same request counts once, and an offline conflict goes to the manager

OPS-05, INV-02

- Every operation carries its own request number. Sending it again changes nothing.
- If two devices sell the same IMEI while they cannot see each other, both invoices stay, because both customers have left with a phone. The earlier sale keeps the number. The later one goes to the manager and carries a provisional cost (SC-12) until its right number is entered.

**Example.** The internet is cut. There are 5 phones of one model, 100 USD each.

| What happens | Stock after |
| :- | -: |
| 10:00 device 1 sells number 0011 | 4 / 400.00 |
| The same sale is sent three times when the connection returns | 4 / 400.00 |
| 10:05 device 2 sold number 0011 as well | 3 / 300.00 |
| The manager finds that the second phone was 0012 | 3 / 300.00 |

**Result.** Two sales, two phones gone, and 0012 is no longer shown as available.

## How cost is computed

### SC-05 A phone costs what that very piece cost

ACC-07, INV-02

- Phones and items with a serial number carry the actual cost of the piece. No average is taken, even between identical phones.

**Example.** Two identical phones: 0021 bought at 100 USD and 0022 at 110. The second is sold at 130.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The sale* | | | | |
| Cash box | 130.00 |  | 13,000 |  |
| Sales |  | 130.00 |  | 13,000 |
| *Its cost* | | | | |
| Cost of sales | 110.00 |  | 11,000 |  |
| Stock |  | 110.00 |  | 11,000 |

In stock at the end: 1 · 100.00 USD · 10,000 SYP.

**Result.** Profit 20.00, not 25.00 as an average of 105 would show.

### SC-06 Everything else uses the weighted average

ACC-07, INV-05 · Open: Q-12

- The average is computed again after every receipt: total value ÷ total quantity. Selling and transferring do not change it.
- Costs follow the time an operation happened, not the time it reached the system. A sale sent late from an offline device takes the average of its own time, and later costs are corrected as in SC-13.
- One average for the whole company, not one per warehouse.

**Example.** 10 cases were bought at 2.00 USD (rate 100), then 30 at 2.40 (rate 110). 5 are sold at 3.00 (rate 110).

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *First purchase* | | | | |
| Stock | 20.00 |  | 2,000 |  |
| Suppliers |  | 20.00 |  | 2,000 |
| *Second purchase* | | | | |
| Stock | 72.00 |  | 7,920 |  |
| Suppliers |  | 72.00 |  | 7,920 |
| *The sale* | | | | |
| Cash box | 15.00 |  | 1,650 |  |
| Sales |  | 15.00 |  | 1,650 |
| *Its cost: 5 × 2.30* | | | | |
| Cost of sales | 11.50 |  | 1,240 |  |
| Stock |  | 11.50 |  | 1,240 |

In stock at the end: 35 · 80.50 USD · 8,680 SYP.

**Result.** Average after the second purchase: 92 ÷ 40 = 2.30 USD and 9,920 ÷ 40 = 248 SYP. Profit 3.50 USD.

### SC-07 Cost is kept in both currencies and does not move with the rate

ACC-05, ACC-06, ACC-07 · Open: Q-17

- Goods keep the USD and SYP value of the day they were bought. When they are sold, both leave together.
- The rate is that of the day the goods were received, or shipped for imports (SC-15). A later correction of their cost uses the same rate. Any SYP difference left on the debt is an exchange difference (part 2), not cost.
- Profit is judged in USD. The SYP profit also contains the change in the rate, and reports say so.

**Example.** A phone is bought at 100 USD when the rate is 100. The rate rises to 120, and it is sold for 12,000 SYP, which is 100 USD.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The sale* | | | | |
| Cash box | 100.00 |  | 12,000 |  |
| Sales |  | 100.00 |  | 12,000 |
| *Its cost, at the old rate* | | | | |
| Cost of sales | 100.00 |  | 10,000 |  |
| Stock |  | 100.00 |  | 10,000 |

In stock at the end: 0 · 0.00 USD · 0 SYP.

**Result.** Profit in USD: 0. Profit in SYP: 2,000, which is only the change in the rate.

### SC-08 Rounding never leaves a remainder

ACC-07

- The system keeps the total value, not a rounded unit cost. What leaves = total value × quantity leaving ÷ quantity in stock, rounded to two decimals.
- The last piece takes whatever is left, so zero pieces always means a value of zero.

**Example.** 3 adapters were bought for 10.00 USD together, at a rate of 100, then sold one by one.

| Piece | Cost USD | Cost SYP | Left in stock USD |
| :- | -: | -: | -: |
| First | 3.33 | 333.33 | 6.67 |
| Second | 3.34 | 333.34 | 3.33 |
| Third | 3.33 | 333.33 | 0.00 |

**Result.** 3.33 + 3.34 + 3.33 = 10.00 exactly.

### SC-09 Stock is not revalued when the rate, the market or the condition changes

INV-09, ACC-06, CAT-12 · Open: Q-13

- Changing a phone from new to used, refurbished or display changes its selling price, not its cost.
- When the market price falls below cost, the loss appears when the piece is sold. Selling below the minimum price still needs its approval.

**Example.** 5 phones cost 100 USD each. The model now sells at 90, and one is sold.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The sale* | | | | |
| Cash box | 90.00 |  | 9,000 |  |
| Sales |  | 90.00 |  | 9,000 |
| *Its cost* | | | | |
| Cost of sales | 100.00 |  | 10,000 |  |
| Stock |  | 100.00 |  | 10,000 |

In stock at the end: 4 · 400.00 USD · 40,000 SYP.

**Result.** A loss of 10.00 now. The other 4 stay at 400.00, although they would sell for 360.

## Buying

### SC-10 Free pieces lower the cost of all pieces

PUR-01, CAT-11

- The value of an invoice line, after its discount, is spread over every piece received, the free ones included.
- A piece we give away leaves at its cost, inside the cost of that sale.
- For phones, each piece on the line gets an equal part: 10 at 100 USD and 1 free gives 90.91 each, and the last 90.90.

**Example.** The supplier sells 10 headsets at 5.50 USD and gives 1 free. We sell the same offer: 10 at 8.00 and 1 free.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The purchase: 55 ÷ 11 = 5.00 each* | | | | |
| Stock | 55.00 |  | 5,500 |  |
| Suppliers |  | 55.00 |  | 5,500 |
| *The sale* | | | | |
| Cash box | 80.00 |  | 8,000 |  |
| Sales |  | 80.00 |  | 8,000 |
| *Cost of 11 headsets* | | | | |
| Cost of sales | 55.00 |  | 5,500 |  |
| Stock |  | 55.00 |  | 5,500 |

In stock at the end: 0 · 0.00 USD · 0 SYP.

**Result.** Profit 25.00.

### SC-11 Goods can be received before their price is known

PUR-02, EMP-01

- The storekeeper records quantities and numbers, and never sees a price. The goods can be sold at once, at the last purchase cost as an estimate. A new item with no last cost enters at zero value, marked "cost missing" as in SC-12.
- When the accountant enters the invoice, costs are computed again as if the right price had been known on the day of receipt. What is left corrects the stock, what was sold corrects the profit. A phone follows its own number.

**Example.** 50 chargers at 4.00 USD are in stock. 50 more are received without a price and 60 are sold. Then the invoice arrives at 4.20.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The receipt, at the last cost* | | | | |
| Stock | 200.00 |  | 20,000 |  |
| Goods received, not invoiced |  | 200.00 |  | 20,000 |
| *Cost of 60 sold: 60 × 4.00* | | | | |
| Cost of sales | 240.00 |  | 24,000 |  |
| Stock |  | 240.00 |  | 24,000 |
| *The invoice: 50 × 4.20* | | | | |
| Goods received, not invoiced | 200.00 |  | 20,000 |  |
| Stock | 4.00 |  | 400 |  |
| Cost of sales | 6.00 |  | 600 |  |
| Suppliers |  | 210.00 |  | 21,000 |

In stock at the end: 40 · 164.00 USD · 16,400 SYP.

**Result.** The right average was 410 ÷ 100 = 4.10. The 60 sold cost 246.00, and the 40 left are worth 164.00.

### SC-12 Selling before the purchase is entered: a provisional cost

ACC-07, POS-01 · **Owner's answer**

- The cashier sells without waiting. The pieces the system does not have take the last purchase cost of the item, and the sale appears to the manager under "waiting for its purchase".
- The purchase replaces the provisional cost with the real one, through a visible correction. For a phone, the sold IMEI must be among the numbers of that purchase.
- If the invoice carries a date after the sale, it settles only the missing pieces. If its date is before the sale, SC-13 applies to all of them. The correction takes its date as in SC-13.
- An item never bought before has no last cost. It leaves at zero value and is marked "cost missing", and no profit is shown for it until a purchase or an estimate corrects it.

**Example.** 10 phones arrived and were not entered. One is sold at 120 USD; the last cost of the model was 100. The invoice, entered later, says 103.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The sale* | | | | |
| Cash box | 120.00 |  | 12,000 |  |
| Sales |  | 120.00 |  | 12,000 |
| *Provisional cost* | | | | |
| Cost of sales | 100.00 |  | 10,000 |  |
| Stock |  | 100.00 |  | 10,000 |
| *The purchase: 10 × 103* | | | | |
| Stock | 1,030.00 |  | 103,000 |  |
| Suppliers |  | 1,030.00 |  | 103,000 |
| *The correction* | | | | |
| Cost of sales | 3.00 |  | 300 |  |
| Stock |  | 3.00 |  | 300 |

In stock at the end: 9 · 927.00 USD · 92,700 SYP.

**Result.** Between the sale and the invoice, stock shows −1. In the end 9 phones at 103, and the profit moves from 20.00 to 17.00.

### SC-13 An invoice entered with an earlier date

ACC-07, ACC-08 · **Owner's answer** · Open: Q-15

- The accountant may do it inside an open month. Before saving, the screen shows how much profit will change.
- Costs are computed again from that date. Entries already posted stay as they are, and the difference is a correction entry that carries the date of the sale it corrects.
- If that month is closed, the invoice and the correction go to the open month, and the invoice keeps its real date as information.

**Example.** Day 1: 10 cables at 2.00 USD. Day 10: 8 sold. On day 20 the accountant enters an invoice of day 5: 10 cables at 3.00.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *Day 10, cost as it was then: 8 × 2.00* | | | | |
| Cost of sales | 16.00 |  | 1,600 |  |
| Stock |  | 16.00 |  | 1,600 |
| *The invoice, dated day 5* | | | | |
| Stock | 30.00 |  | 3,000 |  |
| Suppliers |  | 30.00 |  | 3,000 |
| *The correction, dated day 10: 8 × 0.50* | | | | |
| Cost of sales | 4.00 |  | 400 |  |
| Stock |  | 4.00 |  | 400 |

In stock at the end: 12 · 30.00 USD · 3,000 SYP.

**Result.** The average on day 10 should have been 50 ÷ 20 = 2.50. 12 cables remain at 2.50.

### SC-14 Returning goods to the supplier

PUR-05

- The supplier is charged the price on their invoice. The goods leave at their cost in our books: the full cost of that phone, or today's average.
- The difference goes to "cost differences" and is not hidden in the stock.

**Example 1.** A phone invoiced at 100 USD, with 3 of freight in its cost, goes back.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The return* | | | | |
| Suppliers | 100.00 |  | 10,000 |  |
| Cost differences | 3.00 |  | 300 |  |
| Stock |  | 103.00 |  | 10,300 |

In stock at the end: 0 · 0.00 USD · 0 SYP.

**Result.** The freight of 3.00 is lost, and it shows.

**Example 2.** 10 cases invoiced at 2.40 go back when the average is 2.30 and 40 are in stock.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The return* | | | | |
| Suppliers | 24.00 |  | 2,400 |  |
| Stock |  | 23.00 |  | 2,300 |
| Cost differences |  | 1.00 |  | 100 |

In stock at the end: 30 · 69.00 USD · 6,900 SYP.

**Result.** The average stays 2.30.

## Importing

### SC-15 Goods in transit have a value and cannot be sold

IMP-02, IMP-03, PUR-07 · Open: Q-11

- What we pay before shipping is an advance to the supplier, not goods. When the supplier ships and the invoice is entered, the goods become "in transit". On receipt they become stock.
- The part paid in advance keeps the rate of the day it was paid. The rest takes the rate of the shipping day. Later changes in the rate do not touch the cost of the goods.
- A payment in CNY or AED is converted at the rate actually paid.

**Example.** 10 phones at 100 USD. An advance of 300 is paid at a rate of 100, and the goods ship when it is 110.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The advance* | | | | |
| Advances to suppliers | 300.00 |  | 30,000 |  |
| Cash box |  | 300.00 |  | 30,000 |
| *Shipping* | | | | |
| Goods in transit | 1,000.00 |  | 107,000 |  |
| Advances to suppliers |  | 300.00 |  | 30,000 |
| Suppliers |  | 700.00 |  | 77,000 |
| *The receipt* | | | | |
| Stock | 1,000.00 |  | 107,000 |  |
| Goods in transit |  | 1,000.00 |  | 107,000 |

In stock at the end: 10 · 1,000.00 USD · 107,000 SYP.

**Result.** Each phone costs 100 USD and 10,700 SYP. 700 USD is still owed to the supplier.

### SC-16 Spreading shipping and customs over the pieces

IMP-04, PUR-04 · **Owner's answer**

- Each kind of cost has its own default method in the settings: freight by weight; insurance, customs and clearance by value.
- The method can be changed for any cost in any shipment, to value, weight or volume. If a weight is missing, the screen asks for it or for another method.

**Example.** 10 phones at 100 USD (5 kg) and 200 cases at 1 USD (15 kg). Freight 60, customs 120.

| Item | Price | Freight by weight | Customs by value | Total | Cost of one |
| :- | -: | -: | -: | -: | -: |
| Phones | 1,000 | 15 | 100 | 1,115 | 111.50 |
| Cases | 200 | 45 | 20 | 265 | 1.325 |
| Total | 1,200 | 60 | 120 | 1,380 |  |

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The costs* | | | | |
| Stock | 180.00 |  | 18,000 |  |
| Freight company |  | 60.00 |  | 6,000 |
| Customs agent |  | 120.00 |  | 12,000 |

In stock at the end: 210 · 1,380.00 USD · 138,000 SYP.

**Result.** 1,115 + 265 = 1,380, the whole amount paid.

### SC-17 Selling before all the import costs arrive

IMP-04, IMP-05

- An estimate of the missing costs is entered and becomes part of the cost, so profit is not shown too high.
- When the real bill arrives, costs are computed again as in SC-11, and the difference is shared between what is left and what was sold. If the sales are in a closed month, their part goes to the open month.

**Example.** 100 power banks at 10 USD, with freight estimated at 100. 60 are sold, then the freight bill says 150.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The receipt with the estimate* | | | | |
| Stock | 1,100.00 |  | 110,000 |  |
| Goods in transit |  | 1,000.00 |  | 100,000 |
| Estimated import costs payable |  | 100.00 |  | 10,000 |
| *Cost of 60 sold: 60 × 11* | | | | |
| Cost of sales | 660.00 |  | 66,000 |  |
| Stock |  | 660.00 |  | 66,000 |
| *The real bill* | | | | |
| Estimated import costs payable | 100.00 |  | 10,000 |  |
| Stock | 20.00 |  | 2,000 |  |
| Cost of sales | 30.00 |  | 3,000 |  |
| Freight company |  | 150.00 |  | 15,000 |

In stock at the end: 40 · 460.00 USD · 46,000 SYP.

**Result.** 40 left at 11.50 each, and the cost of the 60 sold is 690.00.

### SC-18 Short or broken goods are a claim on the supplier

IMP-06, PUR-02 · **Owner's answer** · Open: Q-16

- What is missing or broken goes to "claims on suppliers" at its invoice price until the supplier answers. The price of the good pieces does not change.
- What the supplier accepts is deducted from their account. What they refuse becomes a loss, with the manager's approval.
- A broken piece waits in the damaged warehouse at zero value, because its value is in the claim. If the supplier refuses it, it stays there at zero until it is sold or scrapped.

**Example.** 100 phones at 100 USD: 2 are missing and 1 is broken. The supplier accepts the 2 and refuses the broken one.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The receipt* | | | | |
| Stock | 9,700.00 |  | 970,000 |  |
| Claims on suppliers | 300.00 |  | 30,000 |  |
| Goods in transit |  | 10,000.00 |  | 1,000,000 |
| *The supplier's answer* | | | | |
| Suppliers | 200.00 |  | 20,000 |  |
| Damage and loss | 100.00 |  | 10,000 |  |
| Claims on suppliers |  | 300.00 |  | 30,000 |

In stock at the end: 97 · 9,700.00 USD · 970,000 SYP.

**Result.** 97 phones for sale, and the broken one recorded at zero. The claim is closed: 200 recovered and a loss of 100.

## Returns, used phones and repair

### SC-19 A customer returns something

POS-05, INV-09 · **Owner's answer**

- The return starts from the original invoice, and the IMEI must match. The screen shows what the customer paid and has a field for the amount given back.
- The piece comes back at the cost it left with. The amount given back never becomes its cost. What was kept is "return deduction income".
- An opened phone changes its condition to used or display.

**Example 1.** A phone that cost 100 USD was sold at 120. It comes back opened and 110 is given back.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *Money* | | | | |
| Sales returns | 120.00 |  | 12,000 |  |
| Cash box |  | 110.00 |  | 11,000 |
| Return deduction income |  | 10.00 |  | 1,000 |
| *The phone* | | | | |
| Stock | 100.00 |  | 10,000 |  |
| Cost of sales |  | 100.00 |  | 10,000 |

In stock at the end: 1 · 100.00 USD · 10,000 SYP.

**Result.** 10.00 of profit remains from the cancelled sale. If the phone is then sold at 90, the total is zero.

**Example 2.** 2 cases were sold when the average was 2.30 USD, for 3.00 each. They come back when 20 are in stock at 2.50.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *Money* | | | | |
| Sales returns | 6.00 |  | 600 |  |
| Cash box |  | 6.00 |  | 600 |
| *The cases: 2 × 2.30* | | | | |
| Stock | 4.60 |  | 460 |  |
| Cost of sales |  | 4.60 |  | 460 |

In stock at the end: 22 · 54.60 USD · 5,460 SYP.

**Result.** New average: 54.60 ÷ 22 = 2.4818.

### SC-20 Warranty replacement

SVC-02

- The sale stays as it is. The new phone leaves at its cost, and the faulty one comes back at its own cost and is not for sale.
- When it is sent to the supplier it becomes a claim at its invoice price, and the freight in its cost goes to cost differences, as in SC-14. A replacement phone from the supplier enters at the amount of the claim; a refusal is a loss, approved by the manager.

**Example.** A phone that cost 103 USD (invoice 100, freight 3) is replaced with one that cost 105. The supplier later sends a new phone.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The new phone leaves* | | | | |
| Cost of sales | 105.00 |  | 10,500 |  |
| Stock |  | 105.00 |  | 10,500 |
| *The faulty one comes back* | | | | |
| Stock | 103.00 |  | 10,300 |  |
| Cost of sales |  | 103.00 |  | 10,300 |
| *Sent to the supplier* | | | | |
| Claims on suppliers | 100.00 |  | 10,000 |  |
| Cost differences | 3.00 |  | 300 |  |
| Stock |  | 103.00 |  | 10,300 |
| *The supplier's phone arrives* | | | | |
| Stock | 100.00 |  | 10,000 |  |
| Claims on suppliers |  | 100.00 |  | 10,000 |

In stock at the end: 1 · 100.00 USD · 10,000 SYP.

**Result.** The replacement cost the company 5.00: 2 between the two phones, and 3 of lost freight.

### SC-21 Used phones: what was paid, plus parts and outside work

POS-10, INV-09, SVC-07 · **Owner's answer**

- The cost starts at what we paid the seller, or at the value deducted in a trade-in.
- Parts from our stock, at their cost, and outside workshops are added until the phone is sold. Our own technician's time is not added; the salary stays a monthly expense.

**Example 1.** A used phone is bought at 60 USD. It gets a screen that cost 15, and 5 is paid to a workshop. It is sold at 110.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *Buying the phone* | | | | |
| Stock | 60.00 |  | 6,000 |  |
| Cash box |  | 60.00 |  | 6,000 |
| *The screen moves into the phone* | | | | |
| Stock | 15.00 |  | 1,500 |  |
| Stock |  | 15.00 |  | 1,500 |
| *The workshop* | | | | |
| Stock | 5.00 |  | 500 |  |
| Cash box |  | 5.00 |  | 500 |
| *The sale* | | | | |
| Cash box | 110.00 |  | 11,000 |  |
| Sales |  | 110.00 |  | 11,000 |
| *Its cost* | | | | |
| Cost of sales | 80.00 |  | 8,000 |  |
| Stock |  | 80.00 |  | 8,000 |

In stock at the end: 0 · 0.00 USD · 0 SYP.

**Result.** Cost 80.00 and profit 30.00.

**Example 2.** Trade-in: a new phone at 200 USD, the old one accepted at 60, and the customer pays 140.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The trade-in* | | | | |
| Cash box | 140.00 |  | 14,000 |  |
| Stock | 60.00 |  | 6,000 |  |
| Sales |  | 200.00 |  | 20,000 |

In stock at the end: 1 · 60.00 USD · 6,000 SYP.

**Result.** The old phone enters at 60.00. The cost of the new one leaves as in SC-05.

### SC-22 Parts used in a customer's repair

SVC-03, SVC-07

- The part is issued from stock to the repair card at its cost, and the card shows its own profit.
- The technician sees the part, not its cost or the profit.

**Example.** A battery that cost 15 USD is fitted, and the customer pays 25. There were 4 in stock.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The part* | | | | |
| Repair cost | 15.00 |  | 1,500 |  |
| Stock |  | 15.00 |  | 1,500 |
| *Payment* | | | | |
| Cash box | 25.00 |  | 2,500 |  |
| Repair income |  | 25.00 |  | 2,500 |

In stock at the end: 3 · 45.00 USD · 4,500 SYP.

**Result.** Profit of the card: 10.00.

## Inside the warehouses

### SC-23 Transfers, and pieces that do not arrive

INV-05, VAN-14 · **Owner's answer**

- Goods are sent, then confirmed by the receiver. On the way they cannot be sold from either side. A transfer does not change the cost and has no accounting entry. Loading a van is a transfer.
- A missing piece leaves the stock for sale and waits for the manager, who chooses: a loss on the company, on an employee at cost, or found and returned to stock.

**Example.** 10 cases that cost 2.00 USD each are sent to the shop, which confirms 9.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The missing case* | | | | |
| Stock differences awaiting a decision | 2.00 |  | 200 |  |
| Stock |  | 2.00 |  | 200 |
| *Decision A: the company* | | | | |
| Damage and loss | 2.00 |  | 200 |  |
| Stock differences awaiting a decision |  | 2.00 |  | 200 |
| *Decision B: an employee* | | | | |
| Employee account | 2.00 |  | 200 |  |
| Stock differences awaiting a decision |  | 2.00 |  | 200 |
| *Decision C: it was found* | | | | |
| Stock | 2.00 |  | 200 |  |
| Stock differences awaiting a decision |  | 2.00 |  | 200 |

In stock at the end: 9 · 18.00 USD · 1,800 SYP.

**Result.** 9 in the shop, worth 18.00. Only one of the three decisions is posted; after C there are 10 worth 20.00.

### SC-24 Stock count while selling goes on

INV-06 · **Owner's answer**

- The counted quantity is compared with the balance at the minute of counting, not of approval. Selling does not stop.
- The manager approves the differences only after every shop device has sent its operations. A shortage then waits for a decision as in SC-23.
- An extra piece enters at the current average, against the same waiting account. The manager then matches it with an earlier shortage, or accepts it as "count surplus income".
- Phones are compared number by number. An extra phone known to the system enters at its last recorded cost; an unknown one enters at zero, marked "cost missing" as in SC-12.

**Example.** 10:00: the system says 20 cables at 2.00 USD, and 18 are counted. 3 are sold before the manager approves at 17:00.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *Cost of 3 sold* | | | | |
| Cost of sales | 6.00 |  | 600 |  |
| Stock |  | 6.00 |  | 600 |
| *The difference: 18 − 20 = −2* | | | | |
| Stock differences awaiting a decision | 4.00 |  | 400 |  |
| Stock |  | 4.00 |  | 400 |

In stock at the end: 15 · 30.00 USD · 3,000 SYP.

**Result.** 15 in the system, and 18 − 3 = 15 on the shelf.

### SC-25 Damaged and lost goods

INV-08, EMP-03 · **Owner's answer**

- The piece leaves the stock for sale at once, with a reason and a photo.
- Up to a limit set by the company, for the whole record, the storekeeper records the loss. Above it, and for every phone, the manager approves first.
- After the loss is recorded, the piece stays in the damaged warehouse at zero value until it is sold or scrapped.
- The storekeeper is told only that approval is needed, not the cost.

**Example.** The limit is 10 USD. A charger that cost 4 breaks, and on another day a phone that cost 100.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The charger, recorded by the storekeeper* | | | | |
| Damage and loss | 4.00 |  | 400 |  |
| Stock |  | 4.00 |  | 400 |
| *The phone, after the manager's approval* | | | | |
| Damage and loss | 100.00 |  | 10,000 |  |
| Stock |  | 100.00 |  | 10,000 |

In stock at the end: 0 · 0.00 USD · 0 SYP.

**Result.** Two damaged pieces are left, worth zero. Until the manager approved, the phone was in the damaged warehouse at 100 and could not be sold.

## Who may do what

| Action | Who | Approval |
| :- | :- | :- |
| Sell something whose purchase is not entered (SC-12) | Cashier, wholesale seller | None; it appears to the manager |
| Receive, send and confirm transfers, count (SC-11, SC-23, SC-24) | Storekeeper, without seeing cost | None |
| Record damaged or lost goods (SC-25) | Storekeeper | Manager above the limit, and for every phone |
| Enter prices, invoices and import costs (SC-11, SC-13, SC-16, SC-17) | Accountant | None inside an open month |
| Decide on a stock difference, or on a claim the supplier refused (SC-18, SC-20, SC-23, SC-24) | Manager | |

These are defaults; permissions are set per employee (EMP-01). Every approval is logged with who and when (EMP-02).

## Not in this part

- Rates, buying and selling currency, and exchange differences on debts and cash boxes: part 2.
- The return period, the sale invoice, discounts, minimum price approval, and refunds in another currency or against a debt: part 3.
- Goods a partner takes, period closing and profit per department: part 4.
- Opening quantities and costs from the old programs: [migration.md](migration.md).
- Reserving stock for store orders (INV-10, phase 2). The daily settlement of the vans (VAN-09, phase 4) is in [core-rules.md](core-rules.md).
- Screens and acceptance tests: they come in the spec of each slice.

# Part 2: currencies and cash

**How to read the examples.** As in part 1, everything is invented and each entry shows both equivalents. "The rate" is the sell rate of the bulletin, in SYP for 1 USD, and each example gives its own. Accounts are split by currency: "Cash box, SYP" and "Cash box, USD" are two balances of one box. The cost of what is sold is left out, because part 1 covers it. "At the end" shows the balance in its own currency, then its equivalent.

**Owner's answer** marks a rule the owner decided on 2026-12-29. In an entry, "Outcome", "Case" and "Decision" are alternatives: only one is posted.

| Account | Type |
| :- | :- |
| Cash in transit between boxes | Asset |
| Cash differences awaiting a decision | Asset until the decision; a surplus shows as credit |
| Cash shortage and surplus | Expense, or income when credit |
| Transfers awaiting arrival | Asset |
| Cheques under collection | Asset |
| Cheques issued, not cashed | Liability |
| Bank and transfer fees | Expense |
| Rounding differences | Expense, or income when credit |
| Realised exchange differences | Expense, or income when credit |
| Unrealised exchange differences | Expense, or income when credit |

Customers, suppliers, cash, bank, sales and expenses are the usual accounts.

## Currencies and rates

### CC-01 Each currency has its own balance, and every amount keeps its rate

CSH-06, ACC-02, ACC-05

- A cash box, a customer or a supplier has one balance per currency. They are never added together. A total across currencies is shown only as an equivalent, and is labelled so.
- Every operation stores its original amount and currency, the rate, and its equivalents in USD and SYP. None of them changes later.
- Debit equals credit in each of the two equivalents. The original amounts need not balance.

**Example.** An empty box takes 100 USD when the rate is 122, then 1,250 SYP on a day when it is 125.

| Movement | USD balance | SYP balance | Movement's USD equivalent | Movement's SYP equivalent |
| :- | -: | -: | -: | -: |
| 100 USD received | 100.00 | 0 | 100.00 | 12,200 |
| 1,250 SYP received | 100.00 | 1,250 | 10.00 | 1,250 |

**Result.** The box holds 100 USD and 1,250 SYP. It does not hold "1,350". The first receipt stays at 122 although the rate has moved.

### CC-02 The rate bulletin: who writes it, and what happens when it is old

CSH-07, EMP-02 · **Owner's answer**

- "Buy" is what we pay in SYP for a dollar we take. "Sell" is what we charge for a dollar we give. Sell is never lower than buy.
- The manager, or someone they delegate, writes it. Each bulletin has its date, time and author. A new one applies to what comes after it.
- Each morning the rate is confirmed or changed. Until then selling goes on at the last rate, and the cashier and the manager see a warning.
- A change larger than a set percentage, 5% to begin with, asks for a second confirmation.
- A wrong bulletin is not edited. A new one replaces it, and the manager gets the list of operations made at the wrong rate.

**Example.** A phone is priced at 100 USD and paid in SYP.

| Time | What happens | Buy | Sell | The phone in SYP |
| :- | :- | -: | -: | -: |
| Day 1, 09:00 | The manager writes the bulletin | 118 | 122 | 12,200 |
| Day 2, 09:10 | Not confirmed yet: a warning, and selling goes on | 118 | 122 | 12,200 |
| Day 2, 10:00 | The manager types 1,240 by mistake: the system asks again, and it is not saved | 118 | 122 | 12,200 |
| Day 2, 10:01 | The manager writes the right bulletin | 120 | 124 | 12,400 |

**Result.** The invoices before 10:01 stay at 12,200.

### CC-03 Which rate is used when

CSH-07, ACC-05, DEB-11 · **Owner's answer** · Open: Q-17

- A price in USD becomes SYP at the sell rate, because that is what the company pays to buy the dollar back.
- Dollars given at the moment of sale for a SYP invoice are taken at the rate of that invoice. Dollars taken later, for an old SYP debt, are taken at the buy rate.
- When we give dollars, or take SYP for a debt in USD, the sell rate is used.
- The books use one rate for both equivalents: the sell rate at the time of the operation. If the money changed hands at another rate, that rate is stored too, and the difference shows as a realised exchange difference. This point is the open one; the three above are the owner's.

**Example.** The bulletin says buy 118, sell 122.

| Case | Rate | Calculation | Result |
| :- | :- | -: | -: |
| A phone at 100 USD, paid in SYP | Sell | 100 × 122 | 12,200 SYP |
| The same invoice, paid in USD at once | Of the invoice | 12,200 ÷ 122 | 100 USD |
| An old debt of 11,800 SYP, paid in USD | Buy | 11,800 ÷ 118 | 100 USD |
| A debt of 100 USD, paid in SYP | Sell | 100 × 122 | 12,200 SYP |
| We pay a debt of 12,200 SYP with dollars | Sell | 12,200 ÷ 122 | 100 USD |
| A customer pays too much in USD and takes 50 USD of change in SYP | Buy | 50 × 118 | 5,900 SYP |
| An expense of 610 SYP: its USD equivalent | Sell | 610 ÷ 122 | 5 USD |

**Result.** The buy rate appears in two cases, and in both we are buying dollars from the customer: for an old SYP debt, and for change given in SYP (CC-20).

### CC-04 Changing the rate for one operation

CSH-07, EMP-03, EMP-08 · **Owner's answer**

- Each employee has a percentage by which they may move away from the bulletin. It is zero for the cashier. Above it, the manager approves.
- The operation keeps three things: the rate of the bulletin, the rate used, and who agreed to it.
- On an invoice, a better rate is a discount. The SYP amount is booked at the bulletin rate, so sales in USD show what was given away. The agreed rate is for paying in SYP: an invoice paid in dollars at once is written at the bulletin rate.

**Example.** Goods priced at 1,000 USD, on credit. The sell rate is 122. The wholesale seller may move by 1%, and gives the dealer 121, which is 0.82% less.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The invoice: 1,000 × 121* | | | | |
| Customers, SYP | 991.80 |  | 121,000 |  |
| Sales |  | 991.80 |  | 121,000 |

At the end: Customers, SYP: 121,000 SYP (equivalent 991.80 USD).

**Result.** The dealer owes 121,000 SYP. Sales are 991.80 USD, so 8.20 was given away. At 120 the change would be 1.64%, and the manager would have to approve.

### CC-05 The rate while the internet is cut

OPS-05, CSH-07

- The device uses the last bulletin that reached it. When it syncs, the operation keeps that rate and is not computed again.
- If a newer bulletin existed at the time, the operation is marked and the manager sees it. The manager can also write a bulletin on the shop's device while it is offline.

**Example.** A phone at 100 USD is sold for SYP while the shop is offline.

| Time | What happens | Sell rate on the device | Sell rate at the office |
| :- | :- | -: | -: |
| 10:00 | The internet is cut | 122 | 122 |
| 11:00 | The manager writes a new bulletin from home | 122 | 125 |
| 11:30 | The device sells the phone for 12,200 SYP | 122 | 125 |
| 14:00 | The connection returns; the sale arrives and is marked | 125 | 125 |

**Result.** The invoice stays at 12,200, because the customer paid and left. The manager sees that it is 300 SYP below today's price.

### CC-06 Suppliers in CNY or AED

CSH-06, DEB-05, ACC-05 · Open: Q-11

- A debt in CNY has its own balance in CNY. When the invoice is entered, the accountant enters its rate against the dollar.
- When it is paid, its value is what we really paid in USD. The difference from the invoice is a realised exchange difference; it does not change the cost of the goods.
- If the money office shows its commission separately, it is an expense on its own line.

**Example.** An invoice of 7,200 CNY at 7.20 for a dollar, on a day when the sell rate is 120. A month later the money office takes 1,020 USD to pay it, and the rate is 125.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The invoice: 7,200 ÷ 7.20* | | | | |
| Goods in transit | 1,000.00 |  | 120,000 |  |
| Suppliers, CNY |  | 1,000.00 |  | 120,000 |
| *The payment of 7,200 CNY* | | | | |
| Suppliers, CNY | 1,000.00 |  | 120,000 |  |
| Realised exchange differences | 20.00 |  | 7,500 |  |
| Cash box, USD |  | 1,020.00 |  | 127,500 |

At the end: Suppliers, CNY: 0 · Goods in transit: 1,000.00 USD (equivalent 120,000 SYP).

**Result.** The goods still cost 1,000 USD. The dearer CNY cost 20.00 USD, and it shows on its own.

### CC-07 The old lira exists only in migrated records

MIG-06, OPS-04

- 100 old lira = 1 new. The original amount is kept beside the converted one, with its currency.
- No cash box accepts the old lira. Its notes stopped being legal tender on 31 July 2026.

**Example.** A customer's debt in the old program.

| Record | Old lira | New lira |
| :- | -: | -: |
| The debt as it was | 2,500,000 | 25,000 |
| A payment before the change | 1,000,000 | 10,000 |
| What remains | 1,500,000 | 15,000 |

**Result.** The customer owes 15,000 new lira. Forgetting the two zeros would show 1,500,000.

### CC-08 The last cent does not get lost

ACC-05

- Equivalents are rounded to two decimals. A debt paid in parts gives up its equivalent in proportion, and the last payment takes what is left.
- So a debt of zero always has equivalents of zero. A cash box is put right at the end of the month (CC-26). A cent left inside an entry goes to realised exchange differences.

**Example.** A debt of 1,000 SYP is paid in two halves. The rate is 120 all the time.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The invoice* | | | | |
| Customers, SYP | 8.33 |  | 1,000 |  |
| Sales |  | 8.33 |  | 1,000 |
| *The first half* | | | | |
| Cash box, SYP | 4.17 |  | 500 |  |
| Customers, SYP |  | 4.17 |  | 500 |
| *The second half* | | | | |
| Cash box, SYP | 4.17 |  | 500 |  |
| Customers, SYP |  | 4.16 |  | 500 |
| Realised exchange differences |  | 0.01 |  |  |

At the end: Customers, SYP: 0 · Cash box, SYP: 1,000 SYP (equivalent 8.34 USD).

**Result.** 8.33 = 4.17 + 4.16, so the debt closes exactly.

## Cash boxes and shifts

### CC-09 The balance of a box is the sum of its movements

CSH-01, CSH-06, EMP-03 · **Owner's answer**

- Nobody types a balance. Every change is a movement with its box, currency, amount, reason, time and person.
- Paying out more than the balance of that currency needs the manager's approval. The box may then go below zero, and it stays on a warning list until it is put right. Dollars do not cover a shortage in SYP.

**Example.** The box shows 7,000 SYP, because a receipt of 5,000 was not entered. The manager approves paying 10,000 for transport. The rate is 125.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The expense, after approval: the balance becomes −3,000* | | | | |
| Expenses | 80.00 |  | 10,000 |  |
| Cash box, SYP |  | 80.00 |  | 10,000 |
| *The forgotten receipt* | | | | |
| Cash box, SYP | 40.00 |  | 5,000 |  |
| Customers, SYP |  | 40.00 |  | 5,000 |

At the end: Cash box, SYP: 2,000 SYP (equivalent 16.00 USD).

**Result.** 7,000 − 10,000 + 5,000 = 2,000, and the box leaves the warning list.

### CC-10 Each box has a responsible person, its currencies and a maximum

CSH-01, CSH-09, EMP-01

- Only the people named for a box can move its money. The maximum is set for each currency.
- Going over the maximum does not stop a sale. The box shows a warning, to its holder and to the manager, until the extra is moved to the safe.

**Example.** The five boxes, with invented limits. The shop box then holds 96,000 SYP and takes 12,200.

| Box | Responsible | Maximum SYP | Maximum USD |
| :- | :- | -: | -: |
| Shop | The cashier on shift | 100,000 | 1,000 |
| Wholesale | The wholesale seller | 300,000 | 5,000 |
| Main safe | The manager | none | none |
| Bank | The accountant | none | none |
| E-wallet | The accountant | 200,000 | — |

**Result.** The sale is accepted. The balance is 108,200, which is 8,200 over the maximum, and the warning stays until the extra is moved.

### CC-11 A shift has one name, and the money stays in the drawer

CSH-03, OPS-05 · **Owner's answer**

- A box has one open shift at a time, in one person's name. Offline too, a shift is opened and closed on the same device.
- The money stays in the drawer. The next cashier counts it and enters the count before seeing what the last one left. If the two differ, the difference waits for the manager (CC-12), and is put on neither of them before the decision.
- Money goes to the safe when the manager asks, or when the box passes its maximum (CC-10), by a transfer (CC-14).

**Example.** The evening shift: what the system expects at closing.

| Movement | SYP | USD |
| :- | -: | -: |
| Counted at opening | 49,700 | 200 |
| Cash sales | +36,600 | +100 |
| Receipts from debts | +10,000 | 0 |
| Expenses | −1,500 | 0 |
| Moved to the safe | −40,000 | −200 |
| Expected at closing | 54,800 | 100 |

**Result.** 49,700 + 36,600 + 10,000 − 1,500 − 40,000 = 54,800. SYP and USD are counted and compared separately.

### CC-12 Closing a shift, and a cash difference

CSH-03, EMP-03 · **Owner's answer**

- The cashier counts each currency and enters it before seeing what was expected. What they entered cannot be changed; a second count is recorded beside it.
- The difference is recorded at once, so the box always equals the count. It then waits for the manager, who chooses: on the employee, on the company, or its cause was found.
- A surplus waits in the same way. The manager returns it to its owner, matches it with an earlier shortage, or accepts it as income.

**Example.** 50,000 SYP were expected and 49,700 counted. The rate is 120.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The difference: 49,700 − 50,000 = −300* | | | | |
| Cash differences awaiting a decision | 2.50 |  | 300 |  |
| Cash box, SYP |  | 2.50 |  | 300 |
| *Decision A: on the employee* | | | | |
| Employee account | 2.50 |  | 300 |  |
| Cash differences awaiting a decision |  | 2.50 |  | 300 |
| *Decision B: on the company* | | | | |
| Cash shortage and surplus | 2.50 |  | 300 |  |
| Cash differences awaiting a decision |  | 2.50 |  | 300 |
| *Decision C: an expense nobody had entered* | | | | |
| Expenses | 2.50 |  | 300 |  |
| Cash differences awaiting a decision |  | 2.50 |  | 300 |

At the end: Cash box, SYP: 49,700 SYP (equivalent 414.17 USD).

**Result.** The box shows 49,700, as counted. Only one of the three decisions is posted.

### CC-13 A mistake found after the count

ACC-02, CSH-03

- A wrong movement is reversed with its own amounts and rate, then recorded correctly at that same rate, in the shift that is open now.
- If its shift was already counted, the count has put the box right. So the correction closes the waiting difference, and today's balance does not move. If the manager has already decided on the difference, that decision is reversed first.

**Example.** A dealer who owes 5,000 SYP pays it all, but the cashier enters 500. The box had 20,000 before, and 25,000 are counted at closing. The rate is 125 throughout.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The wrong receipt* | | | | |
| Cash box, SYP | 4.00 |  | 500 |  |
| Customers, SYP |  | 4.00 |  | 500 |
| *The count: a surplus of 4,500* | | | | |
| Cash box, SYP | 36.00 |  | 4,500 |  |
| Cash differences awaiting a decision |  | 36.00 |  | 4,500 |
| *Next day: the reversal* | | | | |
| Customers, SYP | 4.00 |  | 500 |  |
| Cash box, SYP |  | 4.00 |  | 500 |
| *The right receipt* | | | | |
| Cash box, SYP | 40.00 |  | 5,000 |  |
| Customers, SYP |  | 40.00 |  | 5,000 |
| *The waiting difference is closed* | | | | |
| Cash differences awaiting a decision | 36.00 |  | 4,500 |  |
| Cash box, SYP |  | 36.00 |  | 4,500 |

At the end: Cash box, SYP: 25,000 SYP (equivalent 200.00 USD) · Customers, SYP: 0 · Cash differences awaiting a decision: 0.

**Result.** The box stays at 25,000, the dealer owes nothing, and no difference is waiting.

### CC-14 Moving money between two boxes

CSH-04

- The money leaves the first box when it is sent, and enters the second when its holder counts it and confirms. In between it is "in transit" and belongs to neither.
- What is confirmed enters with the equivalents it left with, so a transfer makes no exchange difference. What is missing waits for the manager as in CC-12.

**Example.** 20,000 SYP are sent from the shop to the safe. 19,900 are counted there. The rate is 125.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *Sent* | | | | |
| Cash in transit between boxes | 160.00 |  | 20,000 |  |
| Cash box, SYP |  | 160.00 |  | 20,000 |
| *Confirmed* | | | | |
| Main safe, SYP | 159.20 |  | 19,900 |  |
| Cash differences awaiting a decision | 0.80 |  | 100 |  |
| Cash in transit between boxes |  | 160.00 |  | 20,000 |

At the end: Cash box, SYP: 30,000 SYP (equivalent 240.00 USD) · Main safe, SYP: 19,900 SYP (equivalent 159.20 USD) · Cash in transit between boxes: 0.

**Result.** 100 SYP wait for the manager. Nothing is left in transit.

### CC-15 Changing SYP into USD

CSH-06, EMP-03

- One operation takes from one currency and adds to the other, at the rate really paid. The difference from the bulletin shows as a realised exchange difference.
- The manager or the accountant does it. If the rate is further from the bulletin than the employee's percentage (CC-04), the manager approves.
- It is for the company's own money. Changing money for customers is not a service of this system.

**Example.** The money office sells us 500 USD at 121.50. The bulletin says 122.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The exchange: 500 × 121.50* | | | | |
| Cash box, USD | 500.00 |  | 61,000 |  |
| Cash box, SYP |  | 497.95 |  | 60,750 |
| Realised exchange differences |  | 2.05 |  | 250 |

At the end: Cash box, USD: 500.00 USD (equivalent 61,000 SYP) · Cash box, SYP: 12,450 SYP (equivalent 102.05 USD).

**Result.** The SYP balance falls by 60,750 and the USD balance rises by 500. We gained 250 SYP against the bulletin.

### CC-16 Expenses

CSH-05, EMP-03, ACC-17

- Each expense has a type, a box, a photo of the receipt and, when there is one, a cost centre.
- Above a limit set by the company the manager approves before the money is paid. The limit is one amount in USD, and SYP is compared with it at the sell rate.
- What a partner takes for themselves is not an expense (part 4).

**Example.** The limit is 20 USD and the rate is 120. An internet bill of 1,800 SYP, then a repair of the air conditioner for 6,000.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *Internet: 15 USD, no approval* | | | | |
| Expenses | 15.00 |  | 1,800 |  |
| Cash box, SYP |  | 15.00 |  | 1,800 |
| *The repair: 50 USD, after the manager's approval* | | | | |
| Expenses | 50.00 |  | 6,000 |  |
| Cash box, SYP |  | 50.00 |  | 6,000 |

At the end: Cash box, SYP: 4,200 SYP (equivalent 35.00 USD).

**Result.** Expenses 65.00 USD, and 4,200 SYP remain in the box.

### CC-17 The cash box of a van

CSH-02, VAN-14

- What the rep collects is in their custody. Until the rep's app works (phase 4), the office enters it when the van returns.
- The van box goes back to zero every day: what was handed over, the approved expenses, and a difference that waits for the manager.

**Example.** The rep collected 30,000 SYP from debts, paid 1,250 for fuel and hands over 28,700. The rate is 125, and it was 125 when the debts were recorded.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *Collected* | | | | |
| Van cash box, SYP | 240.00 |  | 30,000 |  |
| Customers, SYP |  | 240.00 |  | 30,000 |
| *Fuel, approved* | | | | |
| Expenses | 10.00 |  | 1,250 |  |
| Van cash box, SYP |  | 10.00 |  | 1,250 |
| *Handed over and counted* | | | | |
| Main safe, SYP | 229.60 |  | 28,700 |  |
| Cash differences awaiting a decision | 0.40 |  | 50 |  |
| Van cash box, SYP |  | 230.00 |  | 28,750 |

At the end: Van cash box, SYP: 0 · Main safe, SYP: 28,700 SYP (equivalent 229.60 USD).

**Result.** 30,000 − 1,250 = 28,750 were expected, so 50 SYP wait for the manager.

## Transfers and cheques

### CC-18 A transfer is not money until it arrives

CSH-08, POS-03 · **Owner's answer**

- A bank or e-wallet transfer stays under "transfers awaiting arrival". It enters the balance of the bank only when the accountant sees it in the account.
- Handing over goods before that is a decision of someone with the permission, and the invoice must carry the customer's name.
- If it arrives at another rate, the difference is a realised exchange difference, as in CC-19. If it does not arrive, it becomes a debt on the customer, at the first rate.
- The same transfer number is not accepted twice.

**Example.** An invoice of 12,200 SYP paid by transfer. The rate is 122, and the bank takes 100 SYP.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The sale* | | | | |
| Transfers awaiting arrival | 100.00 |  | 12,200 |  |
| Sales |  | 100.00 |  | 12,200 |
| *Outcome A: it arrives* | | | | |
| Bank, SYP | 99.18 |  | 12,100 |  |
| Bank and transfer fees | 0.82 |  | 100 |  |
| Transfers awaiting arrival |  | 100.00 |  | 12,200 |
| *Outcome B: it does not arrive* | | | | |
| Customers, SYP | 100.00 |  | 12,200 |  |
| Transfers awaiting arrival |  | 100.00 |  | 12,200 |

Before the outcome is known: Transfers awaiting arrival: 12,200 SYP (equivalent 100.00 USD).

**Result.** Before the confirmation the bank shows nothing of it. After that, only one of the two outcomes is posted, and the waiting account returns to zero.

### CC-19 Cheques

CSH-08

- A cheque we receive has a due date and one of three states: under collection, cashed or returned. It is not part of any box until it is cashed.
- When it is cashed at another rate, the difference is a realised exchange difference.
- A returned cheque reverses its receipt, so the debt comes back to its invoices with their first dates and rate.
- A cheque we write stays under "cheques issued, not cashed" until the bank pays it.

**Example.** A dealer owes 12,000 SYP from a day when the rate was 120, and gives a cheque the same day. It falls due when the rate is 125.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The cheque is received* | | | | |
| Cheques under collection | 100.00 |  | 12,000 |  |
| Customers, SYP |  | 100.00 |  | 12,000 |
| *Outcome A: it is cashed* | | | | |
| Bank, SYP | 96.00 |  | 12,000 |  |
| Realised exchange differences | 4.00 |  |  |  |
| Cheques under collection |  | 100.00 |  | 12,000 |
| *Outcome B: it is returned* | | | | |
| Customers, SYP | 100.00 |  | 12,000 |  |
| Cheques under collection |  | 100.00 |  | 12,000 |

Before the outcome is known: Cheques under collection: 12,000 SYP (equivalent 100.00 USD) · Customers, SYP: 0.

**Result.** If it is cashed, waiting cost 4.00 USD. If it is returned, the dealer owes 12,000 again, at the first rate and with the age of the first invoice.

## Paying at the counter

### CC-20 A customer pays a SYP invoice with dollars

POS-03, CSH-06 · **Owner's answer**

- The part that covers the invoice is taken at the rate of the invoice. So a phone priced at 100 USD is fully paid with 100 USD.
- What is above the invoice can be given back in dollars. If the change is given in SYP, those dollars are being bought from the customer, so the buy rate is used.
- Taking dollars from customers is a setting the company can switch off.

**Example.** An invoice of 6,100 SYP, which is 50 USD at 122. The customer gives 100 USD and wants the change in SYP. The buy rate is 118.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *One entry for the sale; the change is 50 × 118 = 5,900* | | | | |
| Cash box, USD | 100.00 |  | 12,200 |  |
| Sales |  | 50.00 |  | 6,100 |
| Cash box, SYP |  | 48.36 |  | 5,900 |
| Realised exchange differences |  | 1.64 |  | 200 |

At the end: Cash box, USD: 100.00 USD (equivalent 12,200 SYP) · Cash box, SYP: 6,300 SYP (equivalent 51.64 USD).

**Result.** The box gains 100 USD and loses 5,900 SYP. The 200 SYP between the two rates shows as an exchange gain, not as sales.

### CC-21 Rounding happens when the money is taken, not in the price

POS-03, POS-04, EMP-02 · **Owner's answer**

- The invoice keeps its exact total. The cashier enters what was really received, and the system suggests what to do with a small difference: a rounding discount, or a rounding addition. The cashier confirms, and it is printed on the invoice.
- Small means less than 50 SYP for the whole invoice. The limit is a setting.
- From 50 SYP up, what is missing stays a debt on a named customer, or is a normal discount with its permission. What is extra is given back, or stays on the customer's account.
- The manager sees the total of rounding for each employee, so that nobody takes 12,240 and enters 12,200.

**Example.** An invoice of 12,237 SYP at 122. Three possible amounts received.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *Case A: 12,200 received, a discount of 37* | | | | |
| Cash box, SYP | 100.00 |  | 12,200 |  |
| Rounding differences | 0.30 |  | 37 |  |
| Sales |  | 100.30 |  | 12,237 |
| *Case B: 12,240 received, an addition of 3* | | | | |
| Cash box, SYP | 100.33 |  | 12,240 |  |
| Sales |  | 100.30 |  | 12,237 |
| Rounding differences |  | 0.02 |  | 3 |
| Realised exchange differences |  | 0.01 |  |  |
| *Case C: 12,000 received, 237 stay as a debt* | | | | |
| Cash box, SYP | 98.36 |  | 12,000 |  |
| Customers, SYP | 1.94 |  | 237 |  |
| Sales |  | 100.30 |  | 12,237 |

**Result.** Sales are 12,237 in all three cases, and the box shows what was really taken.

## Exchange differences

### CC-22 A SYP debt paid when the rate has moved

ACC-06, DEB-04

- The customer owes the same SYP amount, whatever the rate does. What changes is its value in USD, and that difference is realised at each payment.
- It is measured from the rate stored in the invoice that is being paid. A payment on account keeps its own rate until it is applied to an invoice.

**Example.** An invoice of 12,200 SYP at 122, which is 100 USD. Half is paid at 125, and the other half at 128.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The invoice* | | | | |
| Customers, SYP | 100.00 |  | 12,200 |  |
| Sales |  | 100.00 |  | 12,200 |
| *The first payment* | | | | |
| Cash box, SYP | 48.80 |  | 6,100 |  |
| Realised exchange differences | 1.20 |  |  |  |
| Customers, SYP |  | 50.00 |  | 6,100 |
| *The second payment* | | | | |
| Cash box, SYP | 47.66 |  | 6,100 |  |
| Realised exchange differences | 2.34 |  |  |  |
| Customers, SYP |  | 50.00 |  | 6,100 |

At the end: Customers, SYP: 0 · Cash box, SYP: 12,200 SYP (equivalent 96.46 USD).

**Result.** The debt is closed in full. Selling on credit cost 1.20 + 2.34 = 3.54 USD, and it shows apart from sales.

### CC-23 A debt paid in the other currency

DEB-10, DEB-11, ACC-06 · **Owner's answer**

- Dollars for a SYP debt are taken at today's buy rate. SYP for a USD debt is taken at today's sell rate. The rate is stored with the voucher.
- The voucher shows both amounts: what was received, and what was taken off the debt.

**Example 1.** A debt of 12,800 SYP recorded at 125. Today buy is 128 and sell 132, and the dealer pays in USD: 12,800 ÷ 128 = 100.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The receipt* | | | | |
| Cash box, USD | 100.00 |  | 13,200 |  |
| Customers, SYP |  | 102.40 |  | 12,800 |
| Realised exchange differences | 2.40 |  |  | 400 |

At the end: Customers, SYP: 0 · Cash box, USD: 100.00 USD (equivalent 13,200 SYP).

**Result.** 100 USD close the debt. In USD we lost 2.40 since the invoice. In SYP we gained 400, the difference between 128 and 132.

**Example 2.** A debt of 100 USD recorded at 122. The dealer pays in SYP when the sell rate is 132: 100 × 132 = 13,200.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The receipt* | | | | |
| Cash box, SYP | 100.00 |  | 13,200 |  |
| Customers, USD |  | 100.00 |  | 12,200 |
| Realised exchange differences |  |  |  | 1,000 |

At the end: Customers, USD: 0 · Cash box, SYP: 13,200 SYP (equivalent 100.00 USD).

**Result.** Nothing was gained or lost in USD. The 1,000 SYP is only the change in the rate.

### CC-24 What we owe a supplier in USD

ACC-06, DEB-05

- Paying in USD at a new rate makes no difference in USD, so profit in USD does not move. The difference is in the SYP equivalent only.
- It never goes back into the cost of the goods (SC-07).

**Example.** We owe 1,000 USD, recorded at 120, and pay 400 when the rate is 125.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The payment* | | | | |
| Suppliers, USD | 400.00 |  | 48,000 |  |
| Realised exchange differences |  |  | 2,000 |  |
| Cash box, USD |  | 400.00 |  | 50,000 |

At the end: Suppliers, USD: 600.00 USD (equivalent 72,000 SYP), owed by us.

**Result.** 600 USD are still owed. The report in USD shows no loss; the one in SYP shows 2,000.

### CC-25 The end of the month: open debts and what is still waiting

ACC-06, ACC-08 · Open: Q-20

- Each open debt, ours and theirs, is valued at the last sell rate of the month. So is everything that waits: cheques, transfers awaiting arrival, cash in transit and cash differences. The difference is unrealised, in its own account.
- A debt in CNY or AED needs a closing rate against the dollar, which the accountant enters at the end of the month.
- It is reversed on the first day of the next month. So each item goes back to its first value, and the real difference is measured from there when it is paid.
- The amount the customer owes, and their statement, do not change.

**Example.** A debt of 12,000 SYP recorded at 120. The month ends at 125, and the debt is paid the next month at 128.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *End of the month: 12,000 ÷ 125 = 96* | | | | |
| Unrealised exchange differences | 4.00 |  |  |  |
| Customers, SYP |  | 4.00 |  |  |
| *First day of the next month: reversed* | | | | |
| Customers, SYP | 4.00 |  |  |  |
| Unrealised exchange differences |  | 4.00 |  |  |
| *The payment* | | | | |
| Cash box, SYP | 93.75 |  | 12,000 |  |
| Realised exchange differences | 6.25 |  |  |  |
| Customers, SYP |  | 100.00 |  | 12,000 |

At the end: Customers, SYP: 0 · Cash box, SYP: 12,000 SYP (equivalent 93.75 USD) · Unrealised exchange differences: 0.

**Result.** The first month carries a loss of 4.00 and the second 2.25: together 6.25, all of it realised.

### CC-26 The end of the month: boxes and banks

ACC-06, CSH-01 · Open: Q-21

- The balance of each currency in each box, bank and e-wallet is valued at the last sell rate of the month.
- The difference goes to unrealised exchange differences. It is not reversed, because cash has no invoice to be measured from; the next month starts from the new value.
- The amount in the box does not change. A box whose balance is zero ends with a value of zero.

**Example 1.** A box takes 12,000 SYP at 120 and pays 2,500 at 125. The month ends at 125.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The sale* | | | | |
| Cash box, SYP | 100.00 |  | 12,000 |  |
| Sales |  | 100.00 |  | 12,000 |
| *The expense* | | | | |
| Expenses | 20.00 |  | 2,500 |  |
| Cash box, SYP |  | 20.00 |  | 2,500 |
| *End of the month: 9,500 ÷ 125 = 76* | | | | |
| Unrealised exchange differences | 4.00 |  |  |  |
| Cash box, SYP |  | 4.00 |  |  |

At the end: Cash box, SYP: 9,500 SYP (equivalent 76.00 USD).

**Result.** 9,500 SYP are in the box before and after. Holding SYP cost 4.00 USD.

**Example 2.** A box holds 200 USD taken at 120. The month ends at 125.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *End of the month: 200 × 125 = 25,000* | | | | |
| Cash box, USD |  |  | 1,000 |  |
| Unrealised exchange differences |  |  |  | 1,000 |

At the end: Cash box, USD: 200.00 USD (equivalent 25,000 SYP).

**Result.** No profit in USD. The 1,000 SYP shows only in the SYP report.

### CC-27 What is never valued again

ACC-06, ACC-09, IMP-07, POS-09

- Money, and what will be received or paid as money, is valued at the end of the month. Goods, and what will be received or delivered as goods, keep the rate of their day.
- So stock, goods in transit, advances to suppliers, customers' deposits, fixed assets and partners' capital are not touched.

**Example.** Everything was recorded at 120. The month ends at 125.

| Item | USD | SYP before | SYP after | Difference SYP |
| :- | -: | -: | -: | -: |
| Cash in USD | 200 | 24,000 | 25,000 | +1,000 |
| A supplier's debt in USD | 600 | 72,000 | 75,000 | −3,000 |
| Stock | 1,000 | 120,000 | 120,000 | 0 |
| An advance to a supplier | 300 | 36,000 | 36,000 | 0 |
| A customer's deposit | 20 | 2,400 | 2,400 | 0 |

**Result.** Only the first two lines move: 1,000 − 3,000 = −2,000 SYP. Nothing changes in USD.

## Who may do what in part 2

| Action | Who | Approval |
| :- | :- | :- |
| Write or confirm the bulletin (CC-02) | Manager, or someone they delegate | A second confirmation above the set percentage |
| Change the rate of one operation (CC-04) | Each employee within their percentage; the cashier has none | Manager above it |
| Open, count and close a shift (CC-11, CC-12) | The person named for the box, without seeing the expected amount first | None |
| Decide on a cash difference (CC-12 to CC-14, CC-17) | Manager | |
| Pay out more than the balance (CC-09) | The person named for the box | Manager |
| Record an expense (CC-16) | The person named for the box | Manager above the limit |
| Send and confirm a transfer between boxes (CC-14) | Each side confirms its own | None |
| Change SYP into USD (CC-15) | Manager, accountant | Manager when the rate is far from the bulletin |
| Confirm that a transfer arrived, or a cheque was cashed (CC-18, CC-19) | Accountant, never the person who recorded it | None |
| Hand over goods before the transfer arrives (CC-18) | Someone with that permission | Manager for everyone else |
| Rounding when the money is taken (CC-21) | Cashier, wholesale seller, accountant | None below the limit; the total per employee is reported |

These are defaults; permissions are set per employee (EMP-01). While the shop is offline, an approval is given on the shop's device by someone who has the permission (Q-9).

## Not in part 2

- Which invoice a payment settles, debt limits and the rate they are measured at (Q-10), whether a cheque still counts against the limit (Q-19), settlement discount and write-off, deposits, and refunds in another currency: part 3.
- What a partner puts in or takes out, closing a month, and which exchange differences may be distributed: part 4.
- Changing money for customers. It is not a service of this system.
- Automatic connection to a bank or to Sham Cash (D-21). Until then arrival is confirmed by a person.
- Salaries and advances to employees (EMP-05, phase 5). The rep's own app (phase 4), and the wallet of the customer (phase 3).
- Opening balances from the old programs: [migration.md](migration.md).
- Screens and acceptance tests: they come in the spec of each slice.
