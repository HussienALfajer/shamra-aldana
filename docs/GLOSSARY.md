# Glossary

One term per concept. Use the Arabic in everything users see and the code name in code. Code names are a proposal until the first schema is written.

| Arabic | English | Code name | Meaning here |
| :- | :- | :- | :- |
| الأمين | Al-Ameen | | The old accounting program, on SQL Server |
| الإداري | Al-Idari | | The other old program, on NexusDB |
| جنيت | Jineet | | Top-up provider, connected by API. The English spelling is ours |
| شام كاش | Sham Cash | | Syrian e-wallet; the owner handles the connection |
| فيدفي | Vidvie | | A brand with an exclusive agency |
| مفرق / جملة / جملة الجملة | retail / wholesale / super-wholesale | `retail`, `wholesale`, `super_wholesale` | The three top-up price tiers; products can have any number of lists |
| قائمة أسعار | price list | `price_list` | Named by the company |
| نمط فاتورة | invoice pattern | `invoice_pattern` | Sets accounts, warehouse and default price |
| قيد | journal entry | `journal_entry` | Always double |
| قيد عكسي / حركة عكسية | reversal | `reversal` | The only way to correct a posted record |
| ترحيل | posting | `post` | After it, nothing is edited or deleted |
| ميزان المراجعة | trial balance | `trial_balance` | |
| إقفال الفترة | period close | `period_close` | |
| سند قبض | receipt voucher | `receipt_voucher` | Money in |
| سند دفع | payment voucher | `payment_voucher` | Money out |
| حسم | settlement discount | `settlement_discount` | Given when a debt is paid. Not the invoice discount, خصم |
| شطب | write-off | `write_off` | Bad debt, with approval |
| خصم | invoice discount | `invoice_discount` | Lowers the price on the invoice, before the sale is booked |
| مقاصة | offset | `offset` | What a dealer owes us against what we owe them; no cash moves |
| دفعة على الحساب | payment on account | `payment_on_account` | Paid beyond the debts; waits for the next invoice. Not a deposit |
| فاتورة معلّقة | held invoice | `held_invoice` | Not a sale yet; moves nothing |
| مسودة / مرحّلة / ملغاة | draft / posted / cancelled | `draft`, `posted`, `cancelled` | States of a record. A cancelled one stays visible |
| تنتظر الإرسال | waiting to sync | `pending_sync` | Saved in the shop, not on the server yet |
| متأخر | overdue | `overdue` | Past the customer's term (SD-16) |
| إلغاء فاتورة | invoice cancellation | `invoice_cancellation` | A reversal for an entry mistake only. Goods that come back are a return |
| إيراد عربون محتفظ به | deposits kept | `deposit_kept` | A deposit the manager decides to keep |
| إيراد ديون مشطوبة حُصِّلت | bad debts recovered | `bad_debt_recovered` | Paid after the write-off |
| سقف الدين / مهلة | debt limit / term | `debt_limit`, `term_days` | One limit, in USD |
| أعمار الديون | debt ageing | `debt_ageing` | |
| نشرة سعر الصرف | exchange-rate bulletin | `rate_bulletin` | Buy and sell, time, who |
| سعر الشراء / سعر المبيع | buy rate / sell rate | `buy_rate`, `sell_rate` | SYP we pay for a dollar we take / charge for a dollar we give |
| معادل | equivalent | `usd_equivalent`, `syp_equivalent` | The value of an amount in the other currency, stored with the operation |
| صرف عملة | currency exchange | `currency_exchange` | The company's own SYP into USD or back |
| فرق محقق / غير محقق | realised / unrealised exchange difference | `realised_fx`, `unrealised_fx` | |
| الليرة القديمة / الجديدة | old / new lira | `SYP_OLD`, `SYP` | 100 old = 1 new |
| صندوق | cash box | `cash_box` | A shop, the safe, a bank, a van |
| وردية | shift | `shift` | One person, one cash box |
| فروقات صندوق بانتظار القرار | cash differences awaiting a decision | `pending_cash_difference` | From a count or a transfer, until the manager decides |
| عجز الصندوق وزيادته | cash shortage and surplus | `cash_shortage_surplus` | The part the company takes on itself |
| أموال في الطريق بين الصناديق | cash in transit between boxes | `cash_in_transit` | Sent, not yet confirmed by the receiver |
| خصم تقريب / إضافة تقريب | rounding discount / addition | `rounding_difference` | A small difference when the money is taken, below a set limit |
| عهدة | custody | `custody` | Goods or cash someone answers for |
| عربون | deposit | `deposit` | A liability until delivery |
| برسم التحصيل | under collection | `under_collection` | A cheque not cashed yet |
| حوالات بانتظار الوصول | transfers awaiting arrival | `pending_transfer` | Not yet seen in our account |
| شيكات أصدرناها ولم تُصرف | cheques issued, not cashed | `issued_cheque` | Written by us, not paid by the bank yet |
| مستودع | warehouse | `warehouse` | A van is one too |
| جرد | stock count | `stock_count` | |
| تكلفة مؤقتة | provisional cost | `provisional_cost` | Used when something is sold before its purchase is entered |
| بضاعة مستلمة بلا فاتورة | goods received, not invoiced | `received_not_invoiced` | Received by the storekeeper; the accountant has not entered the price |
| مطالبات الموردين | claims on suppliers | `supplier_claim` | Missing, broken or faulty goods the supplier has not answered for |
| فروقات مخزون بانتظار القرار | stock differences awaiting a decision | `pending_stock_difference` | From a transfer or a count, until the manager decides |
| إيراد خصم المرتجع | return deduction income | `return_deduction` | Kept from the customer when an opened item comes back |
| إيراد زيادة الجرد | count surplus income | `count_surplus` | An extra piece the manager accepts after a count |
| تكلفة الوصول | landed cost | `landed_cost` | Purchase plus freight, insurance, customs, clearance |
| بضاعة في الطريق | goods in transit | `in_transit` | Has a value, cannot be sold |
| مستعمل / مجدد / معروض | used / refurbished / display unit | `used`, `refurbished`, `display` | Device condition |
| شراء المستعمل والاستبدال | trade-in | `trade_in` | An old device deducted from a new one (POS-10) |
| مرتجع واستبدال | exchange | `exchange` | A sold item swapped from its original invoice (POS-05) |
| استبدال ضمان | warranty replacement | `warranty_replacement` | A faulty item replaced under warranty (SVC-02) |
| بطاقة صيانة | repair card | `repair_card` | |
| مندوب | van rep | `van_rep` | Sells from the van |
| سائق | driver | `driver` | Delivers ready orders |
| محصّل | collector | `collector` | Collects debts |
| تصفية السيارة | van settlement | `van_settlement` | Daily |
| حصة المتجر | store allocation | | Stock reserved for the online channel during coexistence |
| حجز الكمية | stock reservation | | Units committed to a specific order until release or fulfilment |
| عهدة السائق | driver custody | | Goods or money held for an assigned delivery until verified handover |
| تاجر جملة | wholesale dealer | | Approved buyer with a price list and separately controlled credit |
| موزّع شحن | top-up reseller | | Approved reseller using a funded balance |
| الرصيد المتاح | available balance | | Spendable amount after holds and funding restrictions |
| مبلغ محجوز | funds on hold | | Reserved pending fulfilment, failure or review |
| يحتاج مراجعة | needs review | | Outcome unknown, query the original request |
| شحن مباشر | direct game top-up | | Credit delivered to a specified player account |
| بطاقة برمز | code card | | Redeemable code assigned to its buyer |
| مطابقة يومية | daily reconciliation | | Comparison against provider activity, custody and accounting records |
| محفظة | wallet | `wallet` | The customer's balance with the company; a liability |
| شحن | top-up | `top_up` | Never use it for freight, which is أجور الشحن |
| حصة الشريك | partner share | `partner_share` | With a start date |
| رأس مال الشريك | partner capital | `partner_capital` | In USD, at the value of the day it was put in |
| جاري الشريك | partner current account | `partner_current` | What they take, and what is due to them |
| سلفة على الشريك | partner advance | `partner_advance` | A debit on the current account, before the distribution |
| أرباح محتجزة | retained profit | `retained_profit` | Kept in the company, in the name of each partner; a debit is a loss not covered yet |
| ربح الصرف المؤجَّل | postponed exchange gain | `postponed_fx_gain` | The net unrealised gain of the year end, not distributed yet |
| قرض من الشريك | partner loan | `partner_loan` | A debt on the company, not capital |
| توزيع الأرباح | profit distribution | `profit_distribution` | Once a year, after closing |
| نتيجة السنة | result of the year | `year_result` | Income less expenses, until it is allotted |
| مركز كلفة | cost centre | `cost_centre` | A department, a van or a shipment |
| الإدارة العامة | general administration | `general_administration` | The cost centre of what belongs to no department |
| استهلاك | depreciation | `depreciation` | Of vans and equipment |
| مصاريف مدفوعة مقدمًا | prepaid expenses | `prepaid_expense` | Paid once, used over several months |
| تدوير | year rollover | | In the old programs only; this system does not have it |
