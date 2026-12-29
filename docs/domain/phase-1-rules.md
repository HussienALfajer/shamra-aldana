# Phase 1 business rules

The rules that money and stock follow in phase 1, each with a worked example. Four parts, one per session: stock and cost, currencies and cash, sales and debts, closing and partners. Rule numbers are permanent: use them in specs and tests. General principles are in [core-rules.md](core-rules.md) and [accounting.md](accounting.md).

| Part | Rules | Owner agreed | Accountant signed |
| :- | :- | :- | :- |
| 1. Stock and cost | SC-01 to SC-25 | 2026-12-29 | |
| 2. Currencies and cash | Not written | | |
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
