# Stock, money, sales and closing rules

The original filename is retained for existing links. D-39 and D-40 move the complete ERP to phase 2. Apply the relevant numbered rules to commerce in phase 1 and preserve the rest for the later workflows. The original owner agreement covers the examples below. New commerce proposals in the [launch plan](../launch-plan.md) have separate review status.

The financial rules each have a worked example. Four parts, one per session: stock and cost, currencies and cash, sales and debts, closing and partners. Rule numbers are permanent: use them in specs and tests. General principles are in [core-rules.md](core-rules.md) and [accounting.md](accounting.md).

| Part | Rules | Owner agreed | Accountant signed |
| :- | :- | :- | :- |
| 1. Stock and cost | SC-01 to SC-25 | 2026-12-29 | |
| 2. Currencies and cash | CC-01 to CC-27 | 2026-12-29 | |
| 3. Sales and debts | SD-01 to SD-25 | 2026-12-29 | |
| 4. Closing and partners | CP-01 to CP-22 | 2026-12-29 | |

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
- Reserving stock for store orders (INV-10, phase 1, see [store rules](store-rules.md)). The daily settlement of the vans (VAN-09, phase 3) is in [core-rules.md](core-rules.md).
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

- What the rep collects is in their custody. Until the rep's app works (phase 3), the office enters it when the van returns.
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

These are defaults; permissions are set per employee (EMP-01). While the shop is offline, an approval is given on the shop's device by someone who has the permission (SD-17).

## Not in part 2

- Which invoice a payment settles, debt limits and the rate they are measured at, whether a cheque still counts against the limit (SD-15), settlement discount and write-off, deposits, and refunds in another currency: part 3.
- What a partner puts in or takes out, closing a month, and which exchange differences may be distributed: part 4.
- Changing money for customers. It is not a service of this system.
- Automatic connection to a bank or to Sham Cash (D-21). Until then arrival is confirmed by a person.
- Salaries and advances to employees (EMP-05, phase 4). The rep's own app (phase 3), and the wallet of the customer (phase 1, see [wallet rules](wallet-rules.md)).
- Opening balances from the old programs: [migration.md](migration.md).
- Screens and acceptance tests: they come in the spec of each slice.

# Part 3: sales and debts

**How to read the examples.** As in parts 1 and 2, everything is invented, each entry shows both equivalents, and "the rate" is the sell rate of the bulletin in SYP for 1 USD. The cost of what is sold or returned is left out, because part 1 covers it. "At the end" shows the balance in its own currency, then its equivalent.

**Owner's answer** marks a rule the owner decided on 2026-12-29. In an entry, "Case" and "Decision" are alternatives: only one is posted.

| Account | Type |
| :- | :- |
| Sales returns | Deducted from sales |
| Return deduction income | Income |
| Customer deposits | Liability until delivery |
| Deposits kept | Income |
| Settlement discounts given | Expense |
| Bad debts | Expense |
| Bad debts recovered | Income |

Customers, suppliers, cash, stock and sales are the usual accounts. Transfers awaiting arrival and realised exchange differences are explained in part 2.

## Selling

### SD-01 What a sale invoice records

POS-01, POS-02, POS-11, CAT-09, CAT-10, ACC-02 · Open: Q-24

- The price comes from the customer's price list, or from the invoice pattern when the customer has none. The price by quantity is applied automatically. The list is in USD, and the invoice is in SYP at the sell rate (CC-03).
- When the invoice is saved, the goods leave the warehouse, and the sale, its cost, and the money or the debt are recorded. All of it is saved, or none.
- Sales are booked after the discount. The invoice also keeps the price before it, so what each employee gave away can be counted. A price by quantity is not a discount by the employee.
- An invoice number is never used again, even after a cancellation. Each device has its own series, so two devices never print the same number while offline.

**Example.** A dealer buys 2 phones and 50 cables on credit. Cables cost 2.00 USD, and 1.80 from 50 pieces. The rate is 122.

| Item | Quantity | List price USD | Price used USD | Total USD | Total SYP |
| :- | -: | -: | -: | -: | -: |
| Phone | 2 | 100.00 | 100.00 | 200.00 | 24,400 |
| Cable | 50 | 2.00 | 1.80 | 90.00 | 10,980 |

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The invoice* | | | | |
| Customers, SYP | 290.00 |  | 35,380 |  |
| Sales |  | 290.00 |  | 35,380 |

At the end: Customers, SYP: 35,380 SYP (equivalent 290.00 USD).

**Result.** The dealer owes 24,400 + 10,980 = 35,380 SYP. The cost of the goods has its own entry, as in part 1.

### SD-02 One invoice paid in several ways

POS-03, DEB-10, CUS-01

- Each part goes to its place: cash to the box of its currency, a transfer to "awaiting arrival" (CC-18), and the rest is a debt.
- A debt needs a customer with a name and a phone number, and passes the checks of SD-15 and SD-16. A part paid by cheque is checked with it. For a transfer that has not arrived, the permission of CC-18 is enough.
- The parts together equal the invoice, after the rounding of CC-21. Dollars are taken at the rate of the invoice (CC-20).

**Example.** An invoice of 36,600 SYP at 122. The dealer pays 12,200 SYP and 50 USD in cash, sends a transfer of 8,300 SYP, and leaves the rest as a debt.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *One entry for the invoice* | | | | |
| Cash box, SYP | 100.00 |  | 12,200 |  |
| Cash box, USD | 50.00 |  | 6,100 |  |
| Transfers awaiting arrival | 68.03 |  | 8,300 |  |
| Customers, SYP | 81.97 |  | 10,000 |  |
| Sales |  | 300.00 |  | 36,600 |

At the end: Cash box, SYP: 12,200 SYP (equivalent 100.00 USD) · Cash box, USD: 50.00 USD (equivalent 6,100 SYP) · Transfers awaiting arrival: 8,300 SYP (equivalent 68.03 USD) · Customers, SYP: 10,000 SYP (equivalent 81.97 USD).

**Result.** The debt is 36,600 − 12,200 − 6,100 − 8,300 = 10,000 SYP, and this is what is checked against the limit now. For later invoices the transfer counts too, until it arrives.

### SD-03 Two limits on a discount: the employee's percentage and the minimum price

POS-04, CAT-12, EMP-03, EMP-08 · **Owner's answer**

- The percentage of the employee covers every discount on the invoice together: on a line, on the total, and a better exchange rate. The rate must also stay within its own percentage (CC-04).
- The minimum price is checked for each item, after all of these discounts. A discount on the total is spread over the lines by value.
- Passing one limit does not excuse the other. Whoever has the permission "sell below the minimum" goes on, and their name is kept. Others need an approval.
- The warning names the item and its minimum price. It never shows the cost.
- A piece given free by hand is a discount of its full price. The minimum price is not checked for it. Offers and prices by quantity set in advance are neither a discount nor checked.

**Example.** 10 phones at 90 USD and 50 cables at 2 USD: 1,000 USD. The seller may discount 3%, and move the rate by 1%. The minimum price of the phone is 88. The rate is 122.

| Discount | Rate given | All discounts | Price of the phone | Answer |
| :- | -: | -: | -: | :- |
| 2% | 122 | 2.00% | 88.20 | Accepted |
| 3% | 122 | 3.00% | 87.30 | Within the percentage, but the phone is below its minimum: permission or approval |
| 2.5% | 121 | 3.30% | 87.03 | Past both limits: approval |

**Result.** In the last line the dealer really pays 975 × 121 ÷ 122 = 967.01 USD, so the discount is 3.30% and not 2.5%.

### SD-04 Free pieces: every piece carries a part of the price

CAT-11, POS-05

- The price of the line is spread over all its pieces, the free ones included. This is how SC-10 treats them when we buy.
- A piece that comes back is worth its part, not the price written for a paid piece. So nobody buys 10, takes 1 free, and returns 10 for the whole price.
- When a return leaves less than the quantity of a lower price, the invoice is not priced again. The employee may deduct something (SC-19).
- A gift added by hand (SD-03) has no part of the price. If it comes back, nothing is given for it. If the item it came with is returned without it, the employee may deduct its price.

**Example.** 10 headsets at 8.80 USD and 1 free, paid in cash. 2 come back. The rate is 122.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The sale of 11 headsets* | | | | |
| Cash box, SYP | 88.00 |  | 10,736 |  |
| Sales |  | 88.00 |  | 10,736 |
| *2 come back: 2 × 8.00* | | | | |
| Sales returns | 16.00 |  | 1,952 |  |
| Cash box, SYP |  | 16.00 |  | 1,952 |

At the end: Cash box, SYP: 8,784 SYP (equivalent 72.00 USD).

**Result.** Each headset is worth 88 ÷ 11 = 8.00 USD. The customer keeps 9 and has paid 72.00.

### SD-05 A held invoice moves nothing

POS-06

- An invoice on hold takes no stock, makes no debt and has no entry. Its phones can still be sold by another till. To keep a phone for a customer, a reservation is made (SD-12).
- When it is opened again, stock, the exchange rate and the debt limit are checked as they are at that moment. The cashier sees what changed.

**Example.** A phone at 100 USD on a held invoice.

| Time | What happens | Sell rate | The invoice in SYP |
| :- | :- | -: | -: |
| 10:00 | The cashier puts the invoice on hold | 122 | 12,200 |
| 10:20 | The manager writes a new bulletin | 124 | 12,200 |
| 10:30 | The cashier opens it: "the rate changed" | 124 | 12,400 |

**Result.** The customer pays 12,400. The old rate of 122 is a change of 1.61%, and the cashier has no percentage for the rate, so the manager approves it (CC-04).

### SD-06 Cancelling an invoice is for an entry mistake only

EMP-03, ACC-02, ACC-08

- It corrects a wrong customer, item or price. Goods that come back are a return (SD-07).
- The manager approves, or someone they gave the permission to. The invoice stays visible, marked as cancelled.
- The reversal and the right invoice keep the first rate and the first date of the debt. Money already taken is corrected as in CC-13. If the month is closed, both go to the open month.

**Example.** 24,400 SYP were written on dealer A instead of dealer B, at 122. It is found two days later, when the rate is 125.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The wrong invoice* | | | | |
| Dealer A, SYP | 200.00 |  | 24,400 |  |
| Sales |  | 200.00 |  | 24,400 |
| *Its reversal, still at 122* | | | | |
| Sales | 200.00 |  | 24,400 |  |
| Dealer A, SYP |  | 200.00 |  | 24,400 |
| *The right invoice, still at 122* | | | | |
| Dealer B, SYP | 200.00 |  | 24,400 |  |
| Sales |  | 200.00 |  | 24,400 |

At the end: Dealer A, SYP: 0 · Dealer B, SYP: 24,400 SYP (equivalent 200.00 USD).

**Result.** Dealer A owes nothing, and dealer B owes 24,400 from the first day. All three records stay visible.

## Returns, exchange and trade-in

### SD-07 How much is given back when the rate has moved

POS-05, EMP-03 · **Owner's answer**

- The return screen shows two amounts: what the customer paid, and what the item's USD price is worth in SYP today. The first is proposed, in the currency it was paid in. The agreed amount is then written.
- The employee may give back up to what was paid. More than that needs the manager, or an employee to whom the manager gave this permission. More than the larger of the two amounts is never accepted.
- Between the two amounts, the difference comes from the exchange rate and is a realised exchange difference. Only what is given below the smaller of the two is "return deduction income" (SC-19).
- Whoever paid in dollars gets the same dollars. If they take SYP instead, we are buying those dollars, so today's buy rate is used, as for change (CC-20). No permission is needed for that.

**Example 1.** A phone at 100 USD was paid with 12,200 SYP at 122. It comes back when the rate is 130, so today it is worth 13,000. Three possible agreements.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *Case A: 12,200 given back, as paid* | | | | |
| Sales returns | 100.00 |  | 12,200 |  |
| Cash box, SYP |  | 93.85 |  | 12,200 |
| Realised exchange differences |  | 6.15 |  |  |
| *Case B: 13,000 given back, with the permission* | | | | |
| Sales returns | 100.00 |  | 12,200 |  |
| Realised exchange differences |  |  | 800 |  |
| Cash box, SYP |  | 100.00 |  | 13,000 |
| *Case C: the box was opened, 12,000 given back* | | | | |
| Sales returns | 100.00 |  | 12,200 |  |
| Cash box, SYP |  | 92.31 |  | 12,000 |
| Return deduction income |  | 1.54 |  | 200 |
| Realised exchange differences |  | 6.15 |  |  |

**Result.** The sale is cancelled at its own value in all three cases. In case B the 800 SYP is only the change in the rate: 13,000 − 12,200 = 800. The phone returns to stock at its cost (SC-19).

**Example 2.** The same phone comes back when the rate has fallen to 118, so today it is worth 11,800. Two possible agreements.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *Case A: 12,200 given back, as paid* | | | | |
| Sales returns | 100.00 |  | 12,200 |  |
| Realised exchange differences | 3.39 |  |  |  |
| Cash box, SYP |  | 103.39 |  | 12,200 |
| *Case B: 11,800 agreed* | | | | |
| Sales returns | 100.00 |  | 12,200 |  |
| Cash box, SYP |  | 100.00 |  | 11,800 |
| Realised exchange differences |  |  |  | 400 |

**Result.** No permission is needed in either case, because nobody gives back more than was paid. The 400 SYP is an exchange difference, not a deduction: 12,200 − 11,800 = 400.

### SD-08 How long something can be returned

POS-05, CUS-02, EMP-03 · **Owner's answer**

- Each customer type has a period, counted from the day of the sale: 3 days for retail and 30 for dealers to begin with. Both are settings. An exchange follows the same period.
- After the period, the manager approves, or someone they gave the permission to. The screen shows how many days have passed.
- A return always starts from its invoice, found by its number, by the customer or by the IMEI. The IMEI of the phone must match.
- A faulty item follows its warranty, not this period (SC-20).

**Example.** The periods are 3 and 30 days.

| Who and what | Days since the sale | Answer |
| :- | -: | :- |
| Retail, a phone | 2 | The employee accepts it |
| Retail, a phone | 10 | Needs the permission or an approval |
| Dealer, 20 cases | 28 | The employee accepts them |
| Dealer, 20 cases | 31 | Needs the permission or an approval |
| Retail, a faulty phone under warranty | 40 | Warranty replacement |

**Result.** The period decides who may accept the return. How much is given back is decided by SD-07.

### SD-09 A return by a customer who owes us

POS-05, DEB-04 · **Owner's answer**

- What is still unpaid on the same invoice is cleared first.
- A cheque not cashed and a transfer not arrived are not money paid, so nothing is given back for them in cash. We hand the cheque back if we still hold it. Otherwise the amount waits on the customer's account until the money comes.
- The rest is proposed as a payment of the customer's oldest other debts (SD-19).
- It can be given in cash instead. The employee first sees a warning that this customer owes money, with the amount. The manager sees a list of these cases.

**Example 1.** A dealer returns goods of 12,200 SYP that were fully paid, and owes 30,000 from other invoices. The rate is 122 throughout.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The return, taken off the debt* | | | | |
| Sales returns | 100.00 |  | 12,200 |  |
| Customers, SYP |  | 100.00 |  | 12,200 |

At the end: Customers, SYP: 17,800 SYP (equivalent 145.90 USD).

**Result.** 30,000 − 12,200 = 17,800 are still owed, and no money leaves the box. In cash, the box would lose 12,200 and the debt would stay at 30,000.

**Example 2.** An invoice of 12,200 SYP at 122, of which 5,000 were paid at once. Everything comes back when the rate is 125.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The debt is cleared, then 5,000 are given back* | | | | |
| Sales returns | 100.00 |  | 12,200 |  |
| Customers, SYP |  | 59.02 |  | 7,200 |
| Cash box, SYP |  | 40.00 |  | 5,000 |
| Realised exchange differences |  | 0.98 |  |  |

At the end: Customers, SYP: 0.

**Result.** 12,200 − 7,200 = 5,000 are given back, not 12,200.

### SD-10 Exchanging an item for another

POS-05

- An exchange is a return and a new sale in one document. The old item comes back by SD-07, and the new one is sold at today's price and rate.
- The customer pays the difference, or takes it back. If they owe money, SD-09 applies to what they take back.

**Example.** A phone bought for 12,200 SYP (100 USD at 122) is exchanged for one at 150 USD. The rate is 130, so the new one is 19,500 SYP.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *One entry for the exchange* | | | | |
| Sales returns | 100.00 |  | 12,200 |  |
| Cash box, SYP | 56.15 |  | 7,300 |  |
| Sales |  | 150.00 |  | 19,500 |
| Realised exchange differences |  | 6.15 |  |  |

At the end: Cash box, SYP: 7,300 SYP (equivalent 56.15 USD).

**Result.** The customer pays 19,500 − 12,200 = 7,300. If an employee with the permission of SD-07 values the old phone at 13,000, they pay 6,500, which is exactly 50 USD.

### SD-11 A used phone given in part payment

POS-10, INV-09

- The new phone is sold at its full price, and the used one is bought at the agreed value. That value is a payment, not a discount, so it does not touch the percentage of the seller.
- The used phone needs its IMEI, its condition, and the name and identity of the seller. Its cost starts at the agreed value (SC-21).
- If the used phone is worth more, we pay the difference from the box.
- If the new phone is returned later, the customer takes the old one back when we still have it as it was. Otherwise its value counts as money they paid, in SYP as written on the invoice, and SD-07 applies to the whole.

**Example.** A new phone at 300 USD, and a used one accepted at 80 USD. The rate is 122.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *One entry for both* | | | | |
| Cash box, SYP | 220.00 |  | 26,840 |  |
| Stock | 80.00 |  | 9,760 |  |
| Sales |  | 300.00 |  | 36,600 |

At the end: Cash box, SYP: 26,840 SYP (equivalent 220.00 USD) · Stock: 80.00 USD (equivalent 9,760 SYP).

**Result.** The customer pays 36,600 − 9,760 = 26,840 SYP. Sales are 300 USD, not 220. If the new phone comes back after the old one was sold, what the customer paid is 36,600.

## Reservation with a deposit

### SD-12 A deposit fixes its own part of the price

POS-09 · **Owner's answer**

- A deposit is money we owe until delivery, not a sale. It needs the customer's name. The phone is reserved by its number, and other goods by quantity, so they are not sold to anyone else.
- The price in USD stays the same for the whole period. The deposit pays its part at the rate of its day. The rest is paid at the rate of the delivery day.
- The period is 7 days unless another is written on the receipt.

**Example.** A phone at 100 USD is reserved with 2,440 SYP at 122, which is 20 USD. It is delivered a week later, when the rate is 130.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The deposit* | | | | |
| Cash box, SYP | 20.00 |  | 2,440 |  |
| Customer deposits |  | 20.00 |  | 2,440 |
| *The delivery: 80 × 130 = 10,400* | | | | |
| Customer deposits | 20.00 |  | 2,440 |  |
| Cash box, SYP | 80.00 |  | 10,400 |  |
| Sales |  | 100.00 |  | 12,840 |

At the end: Customer deposits: 0 · Cash box, SYP: 12,840 SYP (equivalent 100.00 USD).

**Result.** The customer pays 10,400 at delivery, and 2,440 + 10,400 = 12,840 SYP in all. Sales are exactly 100 USD.

### SD-13 The customer does not come for a reserved phone

POS-09, EMP-03 · **Owner's answer** · Open: Q-22

- When the period ends, or the customer cancels, the phone can be sold again at once. The period can be extended before it ends.
- The deposit stays a debt on us until the manager decides: give it back, leave it on the customer's account for another purchase, or keep all or part of it. It never becomes income on its own.
- It is given back as the same amount in the same currency. The condition for keeping it is printed on the receipt.

**Example.** The deposit of 2,440 SYP was taken at 122. The customer does not come, and the rate is now 130.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *Decision A: given back* | | | | |
| Customer deposits | 20.00 |  | 2,440 |  |
| Cash box, SYP |  | 18.77 |  | 2,440 |
| Realised exchange differences |  | 1.23 |  |  |
| *Decision B: left on their account* | | | | |
| Customer deposits | 20.00 |  | 2,440 |  |
| Customers, SYP |  | 20.00 |  | 2,440 |
| *Decision C: kept by the company* | | | | |
| Customer deposits | 20.00 |  | 2,440 |  |
| Deposits kept |  | 20.00 |  | 2,440 |

Before the outcome is known: Customer deposits: 2,440 SYP (equivalent 20.00 USD), owed by us.

**Result.** The phone is back on sale before the decision. Only one decision is posted, and the deposit account returns to zero.

## Selling on credit

### SD-14 The currency of a debt

DEB-10 · Open: Q-3

- A debt is recorded in SYP. The customer owes that amount in SYP, whatever the rate does later (CC-22).
- A new debt in USD needs a setting that stays off until the lawyer answers. When it is on, the currency is chosen on each invoice, and one invoice makes a debt in one currency only.
- USD debts that come from the old programs stay in USD. They can be collected while the setting is off, but no new one is added.

**Example.** Goods at 1,000 USD are sold on credit at 122. The rate then rises to 130.

| The debt is in | What the dealer owes | Its value at 122 | Its value at 130 |
| :- | :- | :- | :- |
| SYP | 122,000 SYP | 1,000.00 USD | 938.46 USD |
| USD | 1,000 USD | 122,000 SYP | 130,000 SYP |

**Result.** With a debt in SYP the company loses 1,000 − 938.46 = 61.54 USD when the rate rises. This is why the term and the limit matter.

### SD-15 What is counted against the debt limit

DEB-01, CSH-08 · **Owner's answer**

- Each customer has one limit in USD, set by the manager. It starts at zero, so a new customer buys on credit only after the manager sets it.
- The SYP and USD debts are compared with it at today's sell rate. This is only a comparison: the debts themselves are neither changed nor added together.
- A cheque that is not cashed and a transfer that has not arrived are still counted, although the statement no longer shows them as debt.
- A payment on account makes room. A deposit does not, and neither does what we owe the same person as a supplier, until it is offset (SD-23).

**Example.** A limit of 1,000 USD. The sell rate is 122.

| What is counted | Amount | USD at the sell rate |
| :- | :- | -: |
| Debt in SYP | 48,800 SYP | 400.00 |
| Debt in USD | 100 USD | 100.00 |
| A cheque not cashed yet | 36,600 SYP | 300.00 |
| A payment on account | 6,100 SYP | −50.00 |
| A deposit of 2,440 SYP | Not counted | 0.00 |
| Used |  | 750.00 |

**Result.** 1,000 − 750 = 250 USD are left. An invoice of 30,500 SYP (250 USD) passes, and one of 36,600 (300 USD) goes over.

### SD-16 A customer who is late, or over the limit

DEB-01, EMP-03, EMP-08 · **Owner's answer**

- An invoice is late when anything is left of it after the customer's term, counted from its date. The seller sees a warning with the amount and the days.
- Selling on credit to a late customer needs the permission "sell to a late customer". Whoever has it goes on, and their name is kept. Others ask someone who has it.
- Going over the limit is a separate permission: a percentage for each employee, zero to begin with. Above it, the manager approves.
- Both are checked. An approval covers one invoice only. A sale paid in full in cash is always allowed.

**Example.** A limit of 1,000 USD and a term of 30 days. The seller may go 10% over, and has the permission for late customers.

| The dealer | Debt after the invoice, USD | Answer |
| :- | -: | :- |
| Not late | 900 | Accepted |
| Not late, 8% over | 1,080 | Accepted in the name of the seller |
| Not late, 15% over | 1,150 | Needs the manager |
| 500 SYP left of an invoice 45 days old | 900 | Warning: 15 days late. Accepted in the name of the seller |
| The same, and the seller has no permission | 900 | Needs someone who has it |

**Result.** Nobody sells to a late dealer without knowing it, and the manager can see who chose to go on.

### SD-17 Credit while the internet is cut, and two sellers at once

DEB-01, OPS-05, EMP-03 · **Owner's answer**

- Online, the limit is checked at the moment of saving. So two sellers cannot both use the same room.
- Offline, the device uses the last balance and the last bulletin it received, adds what it sold itself, and tells the seller how old they are. Selling goes on within the limit.
- Above the limit, someone with the permission approves with their own code on the same device.
- When the connection returns, all invoices stay, because the goods have left. The manager sees every customer who went over.

**Example.** A limit of 1,000 USD. The dealer buys from two devices that cannot see each other.

| Time | What happens | On that device, USD | In reality, USD |
| :- | :- | -: | -: |
| 10:00 | The internet is cut | 700 | 700 |
| 10:40 | Device 1 sells for 200: below the limit | 900 | 900 |
| 11:15 | Device 2 sells for 250: below the limit | 950 | 1,150 |
| 13:00 | The connection returns; the manager is told | 1,150 | 1,150 |

**Result.** Both invoices stay. The manager sees 1,150 − 1,000 = 150 USD over the limit, and who sold.

### SD-18 What the van sold on paper

VAN-14, DEB-01, DEB-04

- Until the rep has an app (phase 3), the rep writes on numbered paper, and the office enters it when the van returns.
- It is entered with the date, price and rate written on the paper. The same paper number is not accepted twice.
- A debt that goes over the limit or belongs to a late customer is recorded all the same, because the goods were delivered. It goes to the manager as in SD-17.

**Example.** A shop owes 12,200 SYP, recorded at 122. It buys goods for 24,400 on credit and pays 6,100 of its old debt. The paper says 122. The office enters it in the evening, when the rate is 125.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The sale, at the rate on the paper* | | | | |
| Customers, SYP | 200.00 |  | 24,400 |  |
| Sales |  | 200.00 |  | 24,400 |
| *The receipt* | | | | |
| Van cash box, SYP | 50.00 |  | 6,100 |  |
| Customers, SYP |  | 50.00 |  | 6,100 |

At the end: Customers, SYP: 30,500 SYP (equivalent 250.00 USD) · Van cash box, SYP: 6,100 SYP (equivalent 50.00 USD).

**Result.** The shop owes 12,200 + 24,400 − 6,100 = 30,500 SYP. The rep must hand over 6,100 (CC-17).

## Collecting and closing a debt

### SD-19 A payment settles the oldest invoices first

DEB-04, DEB-05, ACC-06

- It starts from the invoice with the oldest date, unless other invoices are chosen. An invoice can be paid in part.
- SYP settles debts in SYP, and USD debts in USD. A payment in the other currency follows CC-23.
- The voucher lists the invoices it settled and what is left of the debt.
- What we pay a supplier follows the same order.

**Example.** Two unpaid invoices: 6,100 SYP at 122 and 12,500 SYP at 125. The dealer pays 10,000 when the rate is 128.

| Invoice | Owed SYP | Settled now | Left SYP | Settled, at its first value USD |
| :- | -: | -: | -: | -: |
| The older one | 6,100 | 6,100 | 0 | 50.00 |
| The newer one | 12,500 | 3,900 | 8,600 | 31.20 |

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The receipt* | | | | |
| Cash box, SYP | 78.13 |  | 10,000 |  |
| Realised exchange differences | 3.07 |  |  |  |
| Customers, SYP |  | 81.20 |  | 10,000 |

At the end: Customers, SYP: 8,600 SYP (equivalent 68.80 USD).

**Result.** The older invoice is closed, and 8,600 are left of the newer one. The 3.07 USD is what the change in the rate cost us: 81.20 − 78.13 = 3.07.

### SD-20 A payment on account

DEB-04, ACC-06

- What is paid beyond the debts stays on the customer's account and shows as money we owe them.
- It keeps the rate of its day. The next credit invoice in the same currency uses it on its own, unless the customer asks otherwise. The difference between the two rates is realised when it is used.
- It is not a deposit: it reserves nothing and fixes no price (SD-12).

**Example.** A dealer with no debt pays 5,000 SYP at 125. Later they buy for 13,000 on credit at 130.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The payment on account* | | | | |
| Cash box, SYP | 40.00 |  | 5,000 |  |
| Customers, SYP |  | 40.00 |  | 5,000 |
| *The invoice* | | | | |
| Customers, SYP | 100.00 |  | 13,000 |  |
| Sales |  | 100.00 |  | 13,000 |
| *The payment is applied: 5,000 ÷ 130 = 38.46* | | | | |
| Customers, SYP | 1.54 |  |  |  |
| Realised exchange differences |  | 1.54 |  |  |

At the end: Customers, SYP: 8,000 SYP (equivalent 61.54 USD).

**Result.** The dealer owes 13,000 − 5,000 = 8,000 SYP. The difference in USD is 40 − 38.46 = 1.54.

### SD-21 A discount when a debt is settled

DEB-05, EMP-03 · **Owner's answer** · Open: Q-24

- Each employee has a percentage of the debt being closed. Above it, the manager approves.
- It is a separate line on the voucher and has its own account. It is mixed neither with the discount on the invoice (SD-03) nor with rounding (CC-21).
- If the payment was a cheque and it is returned, the discount is reversed with it.

**Example.** A debt of 50,000 SYP recorded at 125, and the rate is still 125. The dealer pays 49,000 and asks to close it. The accountant may give 2%.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The receipt with its discount* | | | | |
| Cash box, SYP | 392.00 |  | 49,000 |  |
| Settlement discounts given | 8.00 |  | 1,000 |  |
| Customers, SYP |  | 400.00 |  | 50,000 |

At the end: Customers, SYP: 0.

**Result.** 1,000 out of 50,000 is 2%, so no approval is needed. At 48,500 it would be 3%, and the manager would have to approve.

### SD-22 Writing off a debt that will not be paid

DEB-05, EMP-03 · **Owner's answer** · Open: Q-23

- The accountant asks for it with a reason, and the manager always approves, whatever the amount.
- The loss is booked at the rate of that day. The rest of the first value is a realised exchange difference.
- The customer stays on the list of written-off debts, and their limit becomes zero.
- If they pay later, the money is income. The debt does not open again.

**Example.** A debt of 50,000 SYP recorded at 125 is written off at 130. Months later the customer pays 13,000, and the rate is 130.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The write-off: 50,000 ÷ 130 = 384.62* | | | | |
| Bad debts | 384.62 |  | 50,000 |  |
| Realised exchange differences | 15.38 |  |  |  |
| Customers, SYP |  | 400.00 |  | 50,000 |
| *The money that came later* | | | | |
| Cash box, SYP | 100.00 |  | 13,000 |  |
| Bad debts recovered |  | 100.00 |  | 13,000 |

At the end: Customers, SYP: 0 · Cash box, SYP: 13,000 SYP (equivalent 100.00 USD).

**Result.** The loss was 384.62 + 15.38 = 400.00 USD, and 100.00 came back.

### SD-23 Offsetting what a dealer owes us against what we owe them

DEB-12 · **Owner's answer**

- One person can be a customer and a supplier. The two accounts stay apart, and the system links them.
- An offset voucher closes the same amount on both sides, oldest invoices first. No cash box is touched. The accountant writes it, and it shows on both statements.
- Between two currencies, the rate of CC-23 is proposed: buy when the dealer owes SYP and we owe USD, sell when the dealer owes USD and we owe SYP. Another agreed rate follows CC-04.

**Example 1.** A dealer owes us 30,000 SYP, and we owe them 20,000 SYP for goods. The rate is 125 throughout.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The offset* | | | | |
| Suppliers, SYP | 160.00 |  | 20,000 |  |
| Customers, SYP |  | 160.00 |  | 20,000 |

At the end: Customers, SYP: 10,000 SYP (equivalent 80.00 USD) · Suppliers, SYP: 0.

**Result.** 30,000 − 20,000 = 10,000 SYP are left on the dealer, and no money moved.

**Example 2.** The dealer owes 30,000 SYP and we owe them 100 USD, both recorded at 125. Today buy is 128 and sell 130.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The offset: 100 × 128 = 12,800* | | | | |
| Suppliers, USD | 100.00 |  | 12,500 |  |
| Realised exchange differences | 2.40 |  | 300 |  |
| Customers, SYP |  | 102.40 |  | 12,800 |

At the end: Customers, SYP: 17,200 SYP (equivalent 137.60 USD) · Suppliers, USD: 0.

**Result.** 30,000 − 12,800 = 17,200 SYP are left on the dealer, and we owe nothing.

## Statements

### SD-24 The customer's statement

DEB-02, CUS-01

- There is one statement for each currency, line by line, with the balance after each line. The two balances are never added into one number.
- Cheques and transfers still waiting are listed below the balance, with their dates.
- The copy sent to the customer never shows cost, profit or our notes.

**Example.** The SYP statement of a dealer.

| Date | Movement | On them | For them | Balance |
| :- | :- | -: | -: | -: |
| 01/05 | Balance before |  |  | 20,000 |
| 03/05 | Invoice | 24,400 |  | 44,400 |
| 10/05 | Cash receipt |  | 15,000 | 29,400 |
| 12/05 | Return |  | 2,440 | 26,960 |
| 20/05 | Cheque, due 20/06 |  | 10,000 | 16,960 |

**Result.** The dealer owes 16,960 SYP. Below it: "a cheque of 10,000 under collection". So 26,960 are still counted against the limit (SD-15).

### SD-25 The age of debts

DEB-03

- What is left of each invoice is counted from the date of the invoice, in four groups: up to 30 days, 31 to 60, 61 to 90, and more.
- A partial payment does not make the rest younger. SYP and USD are shown apart.
- The report also shows what is late, which depends on the term of each customer (SD-16).

**Example.** A dealer with a term of 30 days. Amounts left, in SYP.

| Age of the invoice | Up to 30 | 31 to 60 | 61 to 90 | Over 90 |
| :- | -: | -: | -: | -: |
| 12 days | 8,000 |  |  |  |
| 45 days |  | 4,500 |  |  |
| 70 days |  |  | 3,000 |  |
| 120 days |  |  |  | 1,000 |
| Total | 8,000 | 4,500 | 3,000 | 1,000 |

**Result.** The debt is 8,000 + 4,500 + 3,000 + 1,000 = 16,500 SYP. Of it, 4,500 + 3,000 + 1,000 = 8,500 are late.

## Who may do what in part 3

| Action | Who | Approval |
| :- | :- | :- |
| Discount on an invoice (SD-03) | Each employee within their percentage | Manager above it |
| Sell below the minimum price (SD-03) | Someone with that permission | Manager for everyone else |
| Cancel an invoice (SD-06) | The person who wrote it asks | Manager, or someone they delegate |
| Take a return inside the period, and give back up to what was paid (SD-07, SD-08) | Cashier, wholesale seller | None |
| Give back more than was paid, or accept a return after the period (SD-07, SD-08) | Someone with that permission | Manager for everyone else |
| Give cash for a return to a customer who owes us (SD-09) | Cashier, wholesale seller, after a warning | None; it appears to the manager |
| Decide what happens to a deposit (SD-13) | Manager | |
| Set a customer's limit and term (SD-15, SD-16) | Manager | |
| Sell on credit to a late customer (SD-16) | Someone with that permission | From someone who has it |
| Sell on credit above the limit (SD-16) | Each employee within their percentage, zero to begin with | Manager above it |
| Write a receipt (SD-19, SD-20) | Cashier, wholesale seller, collector, accountant | None |
| Settlement discount (SD-21) | Each employee within their percentage | Manager above it |
| Write off a debt (SD-22) | Accountant asks | Manager, always |
| Offset voucher (SD-23) | Accountant | None at the proposed rate; CC-04 for another |

These are defaults; permissions are set per employee (EMP-01, EMP-08), and every approval is logged with who and when (EMP-02). While the shop is offline, an approval is given on the shop's device by someone who has the permission, with their own code (SD-17).

## Not in part 3

- Payment reminders (DEB-06) and store orders belong to phase 1. Instalments (DEB-08) and quotations (POS-08) belong to phase 2. Collection rounds (DEB-07) and the rep's own app: phase 3. Customer rating (DEB-09): phase 4.
- Interest or a penalty on a late debt. The system does not add any.
- Moving a debt from one customer to another.
- Tax on the invoice. The rate stays a setting (OPS-04, F-7).
- A discount that a supplier gives us: Q-14.
- Closing a month, department profit, and what a partner takes: part 4.
- Customers' balances from the old programs: [migration.md](migration.md).
- Screens, printed forms and acceptance tests: they come in the spec of each slice.

# Part 4: closing and partners

**How to read the examples.** As in the other parts, everything is invented, each entry shows both equivalents, and "the rate" is the sell rate of the bulletin in SYP for 1 USD. The partners are A, B and C. "At the end" shows the balance in its own currency, then its equivalent.

**Owner's answer** marks a rule the owner decided on 2026-12-29.

| Account | Type |
| :- | :- |
| Capital of the partner | Equity: what the partner put in |
| Retained profit of the partner | Equity: their part of past results; a debit is a loss not covered yet |
| Current account of the partner | Equity: what they may take; a debit is an advance on them |
| Legal reserve, if required | Equity: not distributed |
| Loans from partners | Liability |
| Result of the year | Temporary: from closing the year until it is allotted to the partners |
| Prepaid expenses | Asset |
| Accrued expenses, income tax payable | Liability |
| Accumulated depreciation | Deducted from fixed assets |
| Depreciation | Expense |
| Gain or loss on selling assets | Income, or expense when debit |

Cash, customers, suppliers, stock, sales and expenses are the usual accounts. Exchange differences are explained in part 2.

## Closing a month

### CP-01 A month stays open until the accountant closes it

ACC-08

- When a month ends, work goes on in the new one at once. The old month stays open beside it while the accountant finishes it.
- Sales, receipts and shifts always carry the time they happened. Only the accountant may enter something with an earlier date, and only in a month that is still open (SC-13).
- Months are closed in order. The reports of a month that is not closed say "not final".

**Example.** May ends, and the accountant closes it on 5 June.

| Date | What happens | Counted in |
| :- | :- | :- |
| 01/06 | The shop sells as usual | June |
| 03/06 | The accountant enters a transport invoice of 28 May | May |
| 05/06 | The accountant closes May | — |
| 06/06 | Another invoice of 30 May arrives | June, and its real date is kept (CP-04) |

**Result.** The shop did not wait for the accountant, and May did not change after 5 June.

### CP-02 The list before closing: what stops it and what does not

ACC-08, OPS-05, EMP-04 · **Owner's answer** · Open: Q-18

- Before closing, the system shows everything of that month that is not finished. The accountant confirms the list, then closes. The list is kept with the closing.
- Three things stop it, because the month would be wrong without them: a device that has not sent its operations, a shift of that month not closed, and a missing closing rate (CC-25).
- The rest does not stop it: an estimated cost, a purchase not entered, a difference waiting for the manager, a claim on a supplier. What changes later goes to the open month.
- If a device is lost, the manager blocks it and closing goes on. If its operations arrive later, they are recorded in the open month.

**Example.** The list of May on 2 June.

| What is not finished | Does it stop the closing? |
| :- | :- |
| The device of the wholesale desk last sent on 30 May | Yes |
| The evening shift of 31 May was not counted | Yes |
| The closing rate of the CNY is missing | Yes |
| A freight bill has not arrived: 100 USD was estimated | No, after confirming |
| A cash difference of 300 SYP waits for the manager | No, after confirming |

**Result.** The accountant finishes the first three, confirms the last two and closes. If the freight bill then says 150, the difference of 150 − 100 = 50 USD goes to June.

### CP-03 What closing a month does

ACC-06, ACC-08, ACC-09

- In this order: the month's depreciation (CP-06), the valuation of open debts and of what is waiting (CC-25), the valuation of boxes and banks (CC-26), then the lock.
- The accountant sees the profit before and after these entries, and then agrees. All of them are saved with the lock, or none is.
- Income and expenses are not set to zero at the end of a month, only at the end of the year (CP-10).

**Example.** Profit before closing is 2,000 USD. The box holds 60,000 SYP and customers owe 30,000 SYP, both recorded at 120. The month ends at 125.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *Depreciation of the van* | | | | |
| Depreciation | 100.00 |  | 12,000 |  |
| Accumulated depreciation |  | 100.00 |  | 12,000 |
| *Debts: 30,000 ÷ 125 = 240* | | | | |
| Unrealised exchange differences | 10.00 |  |  |  |
| Customers, SYP |  | 10.00 |  |  |
| *The box: 60,000 ÷ 125 = 480* | | | | |
| Unrealised exchange differences | 20.00 |  |  |  |
| Cash box, SYP |  | 20.00 |  |  |
| *First day of the next month: only the debts are reversed* | | | | |
| Customers, SYP | 10.00 |  |  |  |
| Unrealised exchange differences |  | 10.00 |  |  |

At the end: Cash box, SYP: 60,000 SYP (equivalent 480.00 USD) · Customers, SYP: 30,000 SYP (equivalent 250.00 USD).

**Result.** The profit of the month is 2,000 − 100 − 10 − 20 = 1,870 USD.

### CP-04 A closed month does not change

ACC-02, ACC-08

- Nobody can open it again, the manager included. Its reports give the same numbers for ever.
- A mistake found later is corrected in the open month: a reversal with the amounts and rate of the original, then the right record at that same rate (SC-02, CC-13). Both name the month they correct.
- The same holds for a closed year. The correction goes to the open year, and what was already distributed is not computed again. Between the partners it is divided by the shares of the month it belongs to (CP-15).
- Reports show corrections of earlier months on a line of their own, so that June is not blamed for May.

**Example.** An advertising invoice of 12,000 SYP was entered in May as 1,200, at a rate of 120. May is closed. The mistake is found in June.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *In June: the reversal, at 120* | | | | |
| Suppliers, SYP | 10.00 |  | 1,200 |  |
| Expenses |  | 10.00 |  | 1,200 |
| *In June: the right invoice, at 120* | | | | |
| Expenses | 100.00 |  | 12,000 |  |
| Suppliers, SYP |  | 100.00 |  | 12,000 |

At the end: Suppliers, SYP: 12,000 SYP (equivalent 100.00 USD), owed by us.

**Result.** May stays as it was. June carries 100 − 10 = 90 USD, on the line "corrections of earlier months".

### CP-05 An expense belongs to the month it serves

ACC-03, ACC-08, CSH-05

- An expense paid for several months is spread over them. One that was used but not billed yet is estimated before closing, and settled when the bill arrives.
- The accountant decides which ones deserve this. Paying is an ordinary payment from the box. The monthly part and the estimate are manual entries with their document. A small monthly bill is recorded when it is paid.
- What was paid in advance keeps the rate of the day it was paid.

**Example 1.** The rent of three months, 216,000 SYP, is paid at the start of April. The rate is 120.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The payment* | | | | |
| Prepaid expenses | 1,800.00 |  | 216,000 |  |
| Cash box, SYP |  | 1,800.00 |  | 216,000 |
| *April: 1,800 ÷ 3 = 600* | | | | |
| Expenses | 600.00 |  | 72,000 |  |
| Prepaid expenses |  | 600.00 |  | 72,000 |

At the end: Prepaid expenses: 144,000 SYP (equivalent 1,200.00 USD).

**Result.** April carries 600.00 USD, not 1,800. The other 1,200 go to May and June.

**Example 2.** The electricity of June is estimated at 6,000 SYP before closing. The bill comes in July and says 6,600. The rate is 120 throughout.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *June: the estimate* | | | | |
| Expenses | 50.00 |  | 6,000 |  |
| Accrued expenses |  | 50.00 |  | 6,000 |
| *July: the bill is paid* | | | | |
| Accrued expenses | 50.00 |  | 6,000 |  |
| Expenses | 5.00 |  | 600 |  |
| Cash box, SYP |  | 55.00 |  | 6,600 |

At the end: Accrued expenses: 0.

**Result.** June carries 50.00 USD, and July only the difference: 55 − 50 = 5.

### CP-06 Vans and equipment lose a part of their value every month

ACC-09 · Open: Q-25

- What is used for years is an asset, not an expense. Its cost is divided by the months of its life, and one part becomes an expense at each closing.
- It starts in the month after the asset is first used, and stops when the cost is finished. Its value in USD and SYP keeps the rate of the day it was bought (CC-27).
- When it is sold, the difference between the price and what was left of its value is a gain or a loss of its own, not a sale of goods.

**Example.** A van is bought for 6,000 USD at a rate of 120, for 60 months. After 24 months it is sold for 4,000 USD, and the rate is 130.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The purchase* | | | | |
| Fixed assets | 6,000.00 |  | 720,000 |  |
| Cash box, USD |  | 6,000.00 |  | 720,000 |
| *24 months together: 6,000 ÷ 60 × 24 = 2,400* | | | | |
| Depreciation | 2,400.00 |  | 288,000 |  |
| Accumulated depreciation |  | 2,400.00 |  | 288,000 |
| *The sale* | | | | |
| Cash box, USD | 4,000.00 |  | 520,000 |  |
| Accumulated depreciation | 2,400.00 |  | 288,000 |  |
| Fixed assets |  | 6,000.00 |  | 720,000 |
| Gain or loss on selling assets |  | 400.00 |  | 88,000 |

At the end: Fixed assets: 0 · Accumulated depreciation: 0.

**Result.** Each month carried 100.00 USD. What was left was 6,000 − 2,400 = 3,600, so the sale made 4,000 − 3,600 = 400.

## Reports and departments

### CP-07 Two reports, and one profit to divide

ACC-04, ACC-05, ACC-06

- The income statement and the balance sheet are shown in USD or in SYP, for any period. Both come from the equivalents stored in each entry; nothing is converted at today's rate.
- The profit in USD is the one that is judged and divided between the partners. The profit in SYP also contains the change in the rate, and the report says so.
- Every figure opens the entries behind it, down to the original invoice.

**Example.** Goods bought at a rate of 120 are sold when it is 125.

| Line | USD | SYP |
| :- | -: | -: |
| Sales | 10,000 | 1,250,000 |
| Cost of sales | −8,000 | −960,000 |
| Expenses | −1,000 | −125,000 |
| Profit | 1,000 | 165,000 |

**Result.** The profit is 1,000 USD, which is 125,000 SYP. The other 165,000 − 125,000 = 40,000 SYP are only the change in the rate on the goods.

### CP-08 Every expense has a cost centre

ACC-14, ACC-17, CSH-05 · **Owner's answer**

- Each department is a cost centre: phones, tools, repair, and later top-up and distribution. One more, "general administration", takes what belongs to no department. A van or a shipment can have its own.
- Each type of expense proposes its centre, so the employee does not choose each time. An expense without a centre cannot be saved.
- A shared expense with a clear measure, such as rent by area, is written once and split by fixed percentages. They have a start date, everyone can see them, and they change only from the first day of an open month.
- The split changes the department report only. The account of the expense and its entry stay as they are.

**Example.** Three expenses of one month, in USD. The rent is split by area: 50%, 30% and 20%.

| Expense | Phones | Tools | Repair | General | Total |
| :- | -: | -: | -: | -: | -: |
| Salary of the technician |  |  | 300 |  | 300 |
| Rent | 300 | 180 | 120 |  | 600 |
| Accountant and internet |  |  |  | 400 | 400 |
| Total | 300 | 180 | 420 | 400 | 1,300 |

**Result.** 300 + 180 + 420 + 400 = 1,300 USD. Every expense has a place, and nothing was split by guessing.

### CP-09 The profit of a department

ACC-14 · **Owner's answer**

- It is the department's sales, less the cost of what it sold, less its own expenses, less its part of the split expenses.
- General administration, exchange differences and income tax are not put on any department. They are deducted once from the profit of the company, under the departments.
- The department of a sale comes from the category of the item, not from the employee who sold it.

**Example.** One month in USD. "Before rent" is after the cost and the department's own expenses.

| Line | Phones | Tools | Repair | Company |
| :- | -: | -: | -: | -: |
| Profit before rent | 8,000 | 3,000 | 1,000 | 12,000 |
| Rent | −300 | −180 | −120 | −600 |
| Profit of the department | 7,700 | 2,820 | 880 | 11,400 |
| General administration |  |  |  | −400 |
| Profit of the company |  |  |  | 11,000 |

**Result.** The departments made 7,700 + 2,820 + 880 = 11,400 USD, and the company 11,400 − 400 = 11,000.

## Closing the year

### CP-10 Closing the year

ACC-08 · Open: Q-28

- The year is closed after its twelve months. The last month is closed first, with the same list (CP-02), and before that the accountant enters in it the estimated income tax, if there is any.
- Income and expenses are set to zero, and their difference becomes "result of the year". Boxes, debts, stock and partners go on with their balances.
- No new file is opened. Every year stays in the same system, so a statement or the history of a phone can cover several years.
- The year begins on 1 January. This is a setting.

**Example.** The totals of the year. The unrealised exchange differences ended as a gain.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *December: the estimated tax* | | | | |
| Income tax | 1,000.00 |  | 125,000 |  |
| Income tax payable |  | 1,000.00 |  | 125,000 |
| *Closing the year* | | | | |
| Sales | 100,000.00 |  | 12,500,000 |  |
| Unrealised exchange differences | 200.00 |  | 25,000 |  |
| Cost of sales |  | 82,000.00 |  | 10,000,000 |
| Expenses |  | 7,200.00 |  | 900,000 |
| Income tax |  | 1,000.00 |  | 125,000 |
| Result of the year |  | 10,000.00 |  | 1,500,000 |

**Result.** The result is 100,000 + 200 − 82,000 − 7,200 − 1,000 = 10,000 USD. It is allotted to the partners in CP-19.

## What a partner puts in and takes out

### CP-11 Capital, and money a partner lends

ACC-10

- Each partner has three accounts: capital, retained profit, and a current account for what they take and what is due to them. All three are kept in USD, at the value of the day of each movement.
- What a partner puts in is recorded as capital or as a loan, and whoever records it must choose. Capital keeps its value and is not valued again (CC-27).
- A loan is a debt on the company: it goes back in its own currency, takes no profit, and changes no share.
- Putting in more capital does not change the shares on its own. That needs a new record of shares (CP-15).

**Example.** Partner A puts in 1,200,000 SYP as capital. Another partner lends the company 1,000 USD for two months. The rate is 120.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The capital: 1,200,000 ÷ 120 = 10,000* | | | | |
| Cash box, SYP | 10,000.00 |  | 1,200,000 |  |
| Capital, partner A |  | 10,000.00 |  | 1,200,000 |
| *The loan* | | | | |
| Cash box, USD | 1,000.00 |  | 120,000 |  |
| Loans from partners, USD |  | 1,000.00 |  | 120,000 |

At the end: Capital, partner A: 10,000.00 USD (equivalent 1,200,000 SYP), for the partner · Loans from partners, USD: 1,000.00 USD (equivalent 120,000 SYP), owed by us.

**Result.** The capital of A is 10,000 USD, whatever the rate does later. The 1,000 are paid back as 1,000 USD.

### CP-12 What a partner takes during the year is an advance

ACC-10, ACC-12 · **Owner's answer** · Open: Q-26

- It is written with a payment voucher on the partner's current account, never as an expense. Its value in USD is fixed at the sell rate of that day, and later changes in the rate do not touch it.
- There is no limit. When the debit balance of the current account passes the partner's expected share, a warning shows to the manager and to the partners, and the payment goes on.
- The expected share is what CP-18 would give the partner if the closed months not distributed yet were distributed today, with the percentage kept last time.
- The rules of the cash box still hold: a payment above its balance needs the manager (CC-09).

**Example.** Partner A has 50%, and 550 USD are on them. The closed months made 1,500, and 20% was kept last year. They now take 12,000 SYP, and the rate is 120.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The payment: 12,000 ÷ 120 = 100* | | | | |
| Current account, partner A | 100.00 |  | 12,000 |  |
| Cash box, SYP |  | 100.00 |  | 12,000 |

At the end: Current account, partner A: 650.00 USD (equivalent 78,000 SYP), on the partner.

**Result.** The expected share is 1,500 × 50% × 80% = 600 USD. 650 are now on A, which is 50 more, so the warning shows. The 12,000 SYP stay 100 USD, even if the rate becomes 150.

### CP-13 Goods a partner takes: an invoice on their account

ACC-10, ACC-12, POS-01 · **Owner's answer** · Open: Q-27

- It is a normal sale invoice, with the IMEI, on the partner's current account. No debt limit is checked, because it is an advance (CP-12).
- The invoice proposes the selling price. The manager may lower it, down to the cost and not below it.
- The price used, and who lowered it, show on the partner's statement.

**Example.** Partner A takes a phone priced at 120 USD. It was bought at 100 when the rate was 120, and the rate is now 125.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The invoice: 120 × 125 = 15,000* | | | | |
| Current account, partner A | 120.00 |  | 15,000 |  |
| Sales |  | 120.00 |  | 15,000 |
| *Its cost* | | | | |
| Cost of sales | 100.00 |  | 12,000 |  |
| Stock |  | 100.00 |  | 12,000 |

At the end: Current account, partner A: 120.00 USD (equivalent 15,000 SYP), on the partner.

**Result.** 120 USD are on the partner, and the profit of 20 belongs to all the partners. If the manager lowers the price to 100, there is no profit and nobody loses.

### CP-14 The salary of a partner who works in the company

ACC-10, ACC-12, DEB-05 · **Owner's answer**

- An agreed salary with a start date is a monthly expense, before profit. It is credited to the partner's current account, and what they take is debited there.
- So whatever is above the salary becomes an advance on its own. Without an agreed salary, everything taken is an advance.

**Example.** Partner A works in the shop for 200 USD a month, and takes 31,250 SYP this month. The rate is 125.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The salary* | | | | |
| Salaries | 200.00 |  | 25,000 |  |
| Current account, partner A |  | 200.00 |  | 25,000 |
| *What was taken: 31,250 ÷ 125 = 250* | | | | |
| Current account, partner A | 250.00 |  | 31,250 |  |
| Cash box, SYP |  | 250.00 |  | 31,250 |

At the end: Current account, partner A: 50.00 USD (equivalent 6,250 SYP), on the partner.

**Result.** The expense is 200 and the advance 50. If the year made 12,400 before this salary, the profit to divide is 12,400 − 200 × 12 = 10,000 USD.

## Shares in profit and loss

### CP-15 Shares have a start date

ACC-11, ACC-15, EMP-02 · **Owner's answer** · Open: Q-1

- A record of shares says when it starts, the profit share of each partner and the loss share of each. Each of the two adds up to 100%. The loss share follows the capital unless the contract says otherwise.
- A record is not edited. A new one replaces it from the first day of a month that is still open.
- The result of the whole year decides which kind is used. A year that ends with a profit is divided by the profit shares, also its losing months. The loss shares are for a year that ends with a loss.
- If the shares change during the year, each period is divided by its own record, and the results are added.
- A correction of a closed month is divided by the shares that divided that month, also when it is found in a later year. Corrections of earlier years do not count when deciding whether this year ended with a profit or a loss.
- The income tax of the year is divided between the partners who have a profit before it, in proportion to that profit; a partner of one department is not included (CP-17). If the year ends with a loss, it follows the loss shares. The difference found later is divided like the estimate.

**Example 1.** The shares were 50% and 50%, and became 60% and 40% on 1 July. In August a forgotten expense of May, 1,000 USD, is entered. Amounts in USD.

| Period | Result | Share of A | Share of B | Partner A | Partner B |
| :- | -: | -: | -: | -: | -: |
| January to June | 6,000 | 50% | 50% | 3,000 | 3,000 |
| July to December, without the correction | 4,000 | 60% | 40% | 2,400 | 1,600 |
| The correction of May | −1,000 | 50% | 50% | −500 | −500 |
| The year | 9,000 |  |  | 4,900 | 4,100 |

**Result.** Partner A gets 4,900 USD. With the new shares on the whole year it would have been 5,400, and 500 of partner B's money would have moved to A.

**Example 2.** The profit is divided 50% and 50%, and a loss 60% and 40% by capital. The first half of the year makes 6,000 and the second loses 4,000.

| Period | Result | Partner A | Partner B |
| :- | -: | -: | -: |
| First half | 6,000 | 3,000 | 3,000 |
| Second half | −4,000 | −2,000 | −2,000 |
| The year | 2,000 | 1,000 | 1,000 |

**Result.** The year ends with a profit of 6,000 − 4,000 = 2,000 USD, so the loss shares are not used, and each partner gets 1,000.

### CP-16 A loss stays in each partner's name until it is covered

ACC-12, ACC-15 · **Owner's answer**

- A year that ends with a loss is divided by the loss shares, and stays on the "retained profit" of each partner as a debit. The capital does not change.
- Each partner covers their own part from their later profit. Until then nothing is distributed to them, even if another partner has already covered theirs.

**Example.** The first year loses 3,000 USD, divided 60% and 40% by capital. The second makes 5,000, divided equally.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The loss of the first year* | | | | |
| Retained profit, partner A | 1,800.00 |  | 216,000 |  |
| Retained profit, partner B | 1,200.00 |  | 144,000 |  |
| Result of the year |  | 3,000.00 |  | 360,000 |
| *The profit of the second year* | | | | |
| Result of the year | 5,000.00 |  | 625,000 |  |
| Retained profit, partner A |  | 2,500.00 |  | 312,500 |
| Retained profit, partner B |  | 2,500.00 |  | 312,500 |

At the end: Retained profit, partner A: 700.00 USD (equivalent 96,500 SYP), for the partner · Retained profit, partner B: 1,300.00 USD (equivalent 168,500 SYP), for the partner.

**Result.** 2,500 − 1,800 = 700 USD are left for A, and 2,500 − 1,200 = 1,300 for B. CP-18 says how much of it may be distributed.

### CP-17 A partner with a share in one department

ACC-14, ACC-16 · **Owner's answer** · Open: Q-1

- The option is off until a contract needs it.
- Their share is taken from the profit of the department as in CP-09: after its own expenses and its part of every split expense, and before general administration, exchange differences and income tax. It is taken first, and the other partners divide the rest.
- The contract must say the same words, and settle three more points: whether they carry a part of the department's loss, whether they are paid when the department makes a profit and the company a loss, and whether a part of their share is kept like the others'.

**Example.** Partner C has 10% of phones only. A and B have half each of the rest. The figures are those of CP-09, as if they were a whole year, in USD.

| Step | Calculation | Amount |
| :- | :- | -: |
| Partner C | 7,700 × 10% | 770 |
| What is left for A and B | 11,000 − 770 | 10,230 |
| Each of A and B | 10,230 ÷ 2 | 5,115 |

**Result.** 770 + 5,115 + 5,115 = 11,000 USD, the whole profit of the company.

## Distributing the profit

### CP-18 How much may be distributed

ACC-06, ACC-12 · Open: Q-21

- Start from the balance of each partner's retained profit after the result of the year is allotted. An earlier loss is already inside it (CP-16). A debit balance means nothing may be distributed.
- Take off the partner's part of the postponed exchange gain, by the shares with which it entered the result. This gain is the net of the last valuation of open debts and of what is waiting (CC-25) and of that year's differences on boxes and banks (CC-26). It is measured again at the end of each year, so what was postponed last year is released on its own.
- Only a net gain is postponed, because a change in the rate can still wipe it out. A net loss has already lowered the result, so it is not taken off again.
- Of what is left, the partners keep a percentage that is entered at each distribution. What was kept in earlier years stays kept until they decide to distribute it. A loss uses it up first, so what is kept is never more than the partner's balance.
- If the law requires a reserve, it is taken from each partner's part after the result is allotted and before this calculation. It has an account of its own and is not distributed.

**Example 1.** The year of CP-10: a result of 10,000 USD, of which 200 are a net unrealised gain. A and B have 50% each, start with no balance, and keep 20%.

| Step | Company | Partner A | Partner B |
| :- | -: | -: | -: |
| Balance before | 0 | 0 | 0 |
| Result of the year | 10,000 | 5,000 | 5,000 |
| Postponed exchange gain | −200 | −100 | −100 |
| May be distributed | 9,800 | 4,900 | 4,900 |
| Kept, 20% | −1,960 | −980 | −980 |
| Distributed | 7,840 | 3,920 | 3,920 |

**Result.** 7,840 USD are distributed. 10,000 − 7,840 = 2,160 stay in the company: 1,080 in the name of each partner, of which 980 are kept and 100 postponed.

**Example 2.** The next year makes 6,000 USD, and its net unrealised gain is 300. The partners keep 20% again.

| Step | Company | Partner A | Partner B |
| :- | -: | -: | -: |
| Balance before | 2,160 | 1,080 | 1,080 |
| Result of the year | 6,000 | 3,000 | 3,000 |
| Postponed exchange gain | −300 | −150 | −150 |
| May be distributed | 7,860 | 3,930 | 3,930 |
| Kept last year | −1,960 | −980 | −980 |
| Kept, 20% of the rest | −1,180 | −590 | −590 |
| Distributed | 4,720 | 2,360 | 2,360 |

**Result.** The 200 postponed last year are now part of what is distributed, and only the 300 of this year wait.

### CP-19 Profit is distributed once a year

ACC-11, ACC-12, EMP-03 · **Owner's answer** · Open: Q-30

- After the year is closed, its result is first allotted to the partners by their shares. Then the part to distribute moves to their current accounts, where it meets the advances they took.
- The distribution moves no money. Each partner is paid later with a payment voucher (CP-20).
- The accountant prepares it and the manager approves it. It happens once for each year; a mistake is reversed and done again.
- A partner who took more than their part keeps the difference as an advance into the next year.
- It is decided in USD. The SYP of each period and of each correction is divided by the percentages of its USD. What leaves an account takes its SYP equivalent in proportion. If the two balances have opposite signs, the sell rate of that day is used, and the last movement clears the rest.

**Example.** The first example of CP-18. Partner A has taken 1,000 USD during the year, at a rate of 120.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The result is allotted* | | | | |
| Result of the year | 10,000.00 |  | 1,500,000 |  |
| Retained profit, partner A |  | 5,000.00 |  | 750,000 |
| Retained profit, partner B |  | 5,000.00 |  | 750,000 |
| *The distribution* | | | | |
| Retained profit, partner A | 3,920.00 |  | 588,000 |  |
| Retained profit, partner B | 3,920.00 |  | 588,000 |  |
| Current account, partner A |  | 3,920.00 |  | 588,000 |
| Current account, partner B |  | 3,920.00 |  | 588,000 |

At the end: Retained profit, partner A: 1,080.00 USD (equivalent 162,000 SYP), for the partner · Retained profit, partner B: 1,080.00 USD (equivalent 162,000 SYP), for the partner · Current account, partner A: 2,920.00 USD (equivalent 468,000 SYP), for the partner · Current account, partner B: 3,920.00 USD (equivalent 588,000 SYP), for the partner.

**Result.** A still has 3,920 − 1,000 = 2,920 USD to take, and B 3,920. No cash box has moved.

### CP-20 Paying a partner what is left

ACC-06, ACC-12, DEB-05 · **Owner's answer**

- What is due to a partner is an amount in USD. If they take it in SYP, it is paid at the sell rate of that day.
- It makes no gain or loss in USD. The difference shows in the SYP equivalent only, as with a supplier (CC-24).

**Example.** Partner A took 12,000 SYP at 120. Their distribution is 1,000 USD, with an equivalent of 130,000 SYP. They take the rest in SYP when the rate is 150.

| Account | Debit USD | Credit USD | Debit SYP | Credit SYP |
| :- | -: | -: | -: | -: |
| *The advance* | | | | |
| Current account, partner A | 100.00 |  | 12,000 |  |
| Cash box, SYP |  | 100.00 |  | 12,000 |
| *The distribution* | | | | |
| Retained profit, partner A | 1,000.00 |  | 130,000 |  |
| Current account, partner A |  | 1,000.00 |  | 130,000 |
| *The payment: 900 × 150 = 135,000* | | | | |
| Current account, partner A | 900.00 |  | 118,000 |  |
| Realised exchange differences |  |  | 17,000 |  |
| Cash box, SYP |  | 900.00 |  | 135,000 |

At the end: Current account, partner A: 0.

**Result.** 1,000 − 100 = 900 USD were left, and they were paid in full. Valued at 150, the advance would have counted as 12,000 ÷ 150 = 80, and the company, which means all the partners, would have carried the 20.

### CP-21 Profit that was kept stays in the name of its owner

ACC-11, ACC-12 · **Owner's answer**

- What is kept from each partner's part is recorded in their own name. A later change of shares does not touch it, and a new partner takes nothing from it.
- It can be distributed in a later year, together with that year's profit. Moving it to capital needs a decision of the partners.
- At what value goods and debts are counted when a partner joins or leaves is not decided yet. It depends on the contract.

**Example.** 2,000 USD are kept in each of two years. The shares change between them.

| Year | Kept | Shares | Partner A | Partner B |
| :- | -: | :- | -: | -: |
| First | 2,000 | 50% and 50% | 1,000 | 1,000 |
| Second | 2,000 | 60% and 40% | 1,200 | 800 |
| Together | 4,000 |  | 2,200 | 1,800 |

**Result.** Partner A has 2,200 USD. With the new shares on all of it A would have 2,400, and 200 of partner B's money would have moved to A.

### CP-22 The partner's statement

ACC-13

- Line by line in USD, with the original amount and the rate, and the balance after each line. Below it are the capital and the retained profit.
- A partner sees the reports of the company and their own statement. The statements of the others are for the manager and the accountant; only the warning of CP-12 shows to all.
- In the balance sheet of the end of the year, after its result is allotted, the accounts of all the partners together, with any legal reserve, equal the equity. Their loans are not part of it.

**Example.** The current account of partner A, in USD. The salary of 200 a month began in May. A minus means an advance on the partner.

| Date | Movement | Taken | For them | Balance |
| :- | :- | -: | -: | -: |
| 10/03/2027 | Cash, 12,000 SYP at 120 | 100 |  | −100 |
| 05/05/2027 | A phone, invoice | 120 |  | −220 |
| 31/05/2027 | Salary of May |  | 200 | −20 |
| 01/06/2027 | Cash, 31,250 SYP at 125 | 250 |  | −270 |
| 31/12/2027 | Salaries of June to December, 7 × 200 |  | 1,400 | 1,130 |
| 20/01/2028 | Distribution of the year 2027 |  | 3,920 | 5,050 |

**Result.** 5,050 USD are due to partner A now. With a capital of 10,000 and a retained profit of 1,080, A has 5,050 + 10,000 + 1,080 = 16,130 USD in the company.

## Who may do what in part 4

| Action | Who | Approval |
| :- | :- | :- |
| Enter something in an earlier month that is still open (CP-01) | Accountant | None |
| Confirm the list and close a month (CP-02, CP-03) | Accountant | None; the manager is told |
| Go on without a lost device (CP-02) | Manager | |
| Correct a closed month in the open one (CP-04) | Accountant | None |
| Manual entries: spread and estimated expenses (CP-05) | Accountant, with a document | None |
| Set the life of an asset, and sell it (CP-06) | Accountant | Manager for the sale |
| Set the percentages that split a shared expense (CP-08) | Manager | |
| Close a year (CP-10) | Accountant | Manager |
| Record capital or a loan from a partner (CP-11) | Accountant | Manager |
| Pay a partner an advance, or what is left (CP-12, CP-20) | The person named for the box | None; a warning above the expected share |
| Lower the price of goods a partner takes (CP-13) | Manager, not below the cost | |
| Set a partner's salary, and a record of shares (CP-14, CP-15) | Manager, from the contract | |
| Distribute the profit (CP-19) | Accountant prepares | Manager |
| See all the partners' statements (CP-22) | Manager, accountant | |

These are defaults; permissions are set per employee (EMP-01), and every one of these actions is logged with who and when (EMP-02). Closing and distribution are done on the server, never offline.

## Not in part 4

- A partner who joins or leaves: at what value the goods and debts are counted for them. It needs the contract and a lawyer (Q-29).
- The real shares, salaries and percentages. They come from the partnership contract (Q-1), and the reserve required by law from the lawyer (Q-3).
- Computing taxes. The accountant enters the amount (CP-10, Q-28).
- Salaries of the employees (EMP-05, phase 4). Until then a salary is an expense that the accountant enters.
- Budgets, consolidation of several companies and zakat: left out on purpose, see [accounting.md](accounting.md).
- Opening balances of the partners from the old programs: [migration.md](migration.md).
- Screens and acceptance tests: they come in the spec of each slice.
