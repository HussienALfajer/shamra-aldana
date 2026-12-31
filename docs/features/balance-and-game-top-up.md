# TOP: Airtime balance and game top-up (الرصيد وشحن الألعاب)

A digital section connected to Jineet (جنيت) through the API the owner already has.

## Phase 1

| ID | Feature | Rule or detail | Arabic name |
| :- | :- | :- | :- |
| TOP-01 | Digital catalogue | Games, denominations and airtime transfer, updated from the provider | كتالوج رقمي |
| TOP-02 | A form per service | Phone number, or player ID and server, checking the name if the provider supports it | نموذج لكل خدمة |
| TOP-03 | Pricing | Three prices: retail, wholesale and super-wholesale (جملة الجملة), with a fixed margin or a percentage; selling below cost is refused | تسعير |
| TOP-04 | Code cards | Codes stored encrypted, each shown only to its buyer and sold once | بطاقات برمز |
| TOP-05 | Customer wallet in the store | In SYP; showing its value in USD is a setting. Buys airtime, games and products | محفظة الزبون في المتجر |
| TOP-06 | Ways to fund the wallet | Cash in the shop, transfer with a receipt, or Sham Cash when the integration the owner is following is ready | طرق شحن المحفظة |
| TOP-07 | Funding with approval | No balance from a receipt before the money's arrival is matched | تعبئة بموافقة |
| TOP-08 | The wallet in accounting | Customer balances are a liability; they become a sale when the top-up succeeds or the product is delivered | المحفظة في المحاسبة |
| TOP-09 | Clear states | In progress, succeeded, failed, needs review | حالات واضحة |
| TOP-10 | Automatic refund | Only when the failure is confirmed | إرجاع تلقائي |
| TOP-11 | No duplicates | A unique number per request however many times the customer presses | منع التكرار |
| TOP-12 | Balance with the provider | A warning before it runs out, and sales stop when it does | رصيدك لدى المزوّد |
| TOP-13 | Selling at the cashier | Online counter service in phase 1, integrated with the complete till in phase 2 | بيع من الكاشير |
| TOP-14 | Daily reconciliation | Our log compared with the provider's log | مطابقة يومية |
| TOP-15 | Anti-fraud limits | A daily cap and a delay for new accounts | حدود ضد الاحتيال |
| TOP-17 | Reseller accounts | Dealers who sell top-ups from their balance with the company | حسابات موزعين |
| TOP-18 | Jineet integration | In a separate unit, so another provider can be added without changing the store | ربط جنيت |
| TOP-19 | Price follows the exchange rate | The top-up price is computed from its cost and the rate right before payment | سعر يتبع الصرف |

## Phase 4

| ID | Feature | Rule or detail | Arabic name |
| :- | :- | :- | :- |
| TOP-16 | More than one provider | Automatic switch to the cheapest or the available one | أكثر من مزوّد |
