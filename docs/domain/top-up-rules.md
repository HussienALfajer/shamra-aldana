# Airtime, game credit and digital codes

**Phase 1.** TOP-01 to TOP-15 and TOP-17 to TOP-19, REP-07. The [Jineet checklist](jineet-integration.md) identifies unverified provider behavior. TOP-16 remains in phase 4. Demonstrations use invented data. Review Q-7, Q-39 to Q-41 and F-5 before relying on any provider capability.

## One order, one outcome

1. Select the service, denomination, market and target. Use the correct fields for mobile number, player identifier, region and server. Show a returned name only if supported and permitted. Ask the buyer to verify the target before committing.
2. Check distribution rights and the [payment route](channels-and-app-stores.md). Recompute price from current cost, approved margin or percentage, eligible retail, wholesale or super-wholesale tier and the stored rate immediately before payment. Refuse below-cost sales. Reconfirm a changed quote. Fees, rounding and validity require approval.
3. Check provider capacity, customer limits and suspicious activity. Warn on low provider funds and stop when insufficient. The counter also requires connectivity. Apply the same rules to resellers.
4. Save the internal reference, authorized funding and original request details before sending. Use a provider reference only as documented. A duplicate press returns the existing status. A changed target with the same reference is a conflict.
5. Associate settlement with confirmed fulfilment. Separate payment success from delivery of the product. A platform receipt alone never proves that the game received credit.

| Status | Evidence | Next permitted action |
| :- | :- | :- |
| In progress | Authorized and awaiting result | Show progress and preserve the original request |
| Needs review | Lost reply, inconsistent evidence or unrecognized status | Query or trace the same operation. Retain the hold. Escalate to the top-up officer |
| Succeeded | Verified final fulfilment | Settle once and retain the result. Repeated evidence adds no second sale |
| Failed | Verified final failure | Release or refund once under [wallet rules](wallet-rules.md). A fresh purchase needs a new customer action |

Do not resubmit a purchase merely because its result is unknown. A contradictory final status opens a dispute. Never overwrite the earlier evidence. For codes, secure the inventory, assign each code once to one buyer and show it only to that buyer. A retry retrieves the same entitlement. Keep codes out of logs, reports and notifications.

**Example.** A payment succeeds, the supplier times out, and the customer refreshes three times. One order remains under review. A verified late success closes it once. Two identical success messages result in one supplier debit and one sale. If the supplier cannot identify the original order, suspend the affected service until the case is settled.

**Daily control.** Compare count, references, face value, currency, provider cost, fees, success, failures, open items and supplier balance. Reconcile customer funding, refunds and ledger amounts independently. REP-07 reports profit and failures by service. A day with unexplained differences cannot pass release review.
