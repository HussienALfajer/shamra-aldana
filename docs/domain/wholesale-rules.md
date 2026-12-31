# Wholesale, reseller pricing and credit

**Phase 1.** Existing rules cover dual-currency limits, invoice allocation and staff overrides. Proposed cross-system controls below require approval under Q-34, Q-35 and Q-38. See SHP-05 to SHP-07, SHP-10, POS-02 to POS-05, DEB-01 to DEB-04, DEB-06, DEB-10, DEB-11, IMP-09 and TOP-17.

## Eligibility

An application remains retail until approved. Record who approved each dealer, assigned lists, brand eligibility, term, credit ceiling and later changes. A wholesale account does not automatically grant reseller or credit privileges. A reseller spends its funded balance under TOP-17. Any different funding model requires a decision.

Show the approved list across search, cart, quick quantity table, repeat order and invoice. Rebuild a repeated order from current variants, availability and eligible prices. Review conflicts between customer list, brand price, quantity discount, free goods, coupon and minimum price before implementing precedence. Reject price overrides from the client. Log authorized exceptions. Never expose another list, supplier terms, cost or profit through export, search or notifications.

## Credit authorization

Use one ceiling per customer across all channels. Follow [debt rules](core-rules.md) and SD-15 to SD-17. Retain currency balances separately. Include uncleared instruments, unposted orders consuming credit and verified legacy exposure once. Check late status and capacity at authorization. Reserve approved exposure until converted to an invoice or released. Prevent a simultaneous legacy credit sale from spending the same capacity through the [coexistence agreement](legacy-coexistence.md).

Proposed safeguard during coexistence: assign one authority for new credit per dealer. If current exposure cannot be established, offer prepaid purchase only until reconciled. A credit override needs an authorized employee and reason. A stale snapshot cannot justify a higher ceiling.

## Examples for review

- Ceiling 100 USD. Open debt 40 USD and 2,000 SYP at a sell rate of 100 SYP per USD. A separate 10 USD order hold leaves 30 USD available. Two simultaneous 20 USD orders cannot both be automatically authorized. A receipt screenshot does not free capacity.
- A dealer who loses access between opening the quantity table and ordering must see a revised quote before committing. Old prices cannot be retrieved by repeating a previous order.
- A 30 USD hold converted to an invoice increases posted exposure by 30 USD and releases the same hold once. The combined exposure is unchanged. Show payments and returns against original invoices in the statement.

Confirm opening debts by invoice, authority over new credit, price priority and the treatment of late or disputed orders with the owner and accountant.
