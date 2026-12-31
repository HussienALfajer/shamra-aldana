# Store orders and reservations

**Scope agreed, workflow proposed for review.** SHP-01 to SHP-04, SHP-08 to SHP-15, SHP-18 to SHP-23, CAT-01 to CAT-16, INV-10, CUS-01 to CUS-04, CUS-07 and CUS-08. See Q-34 to Q-37. Examples use invented figures.

## Customer journey

1. Publish only approved variants with a valid price, warranty, sale eligibility and current availability. Match each barcode to a variant. Provide category navigation, typo-tolerant search, compatibility, media, alternative items and indexable public descriptions. Keep dealer-only information out of public content and caches.
2. Allow guest physical checkout. A signed-in customer resumes one cart on the site or app. Verify identity before exposing orders, statements, wallet or dealer prices. Associate a guest order only after proof of ownership. Password recovery requires staff verification. WhatsApp is optional.
3. Before order submission, recheck quantity, eligible price list, promotion validity, address or pickup, shipping fee and final SYP total. Show any change and obtain renewed consent. Preserve the accepted quote, currency, rate, discount, tax treatment and authorized actor. Q-35 determines how long it remains binding.
4. Record one order and immediate reservation under the same request reference. A cart alone promises no stock. Prevent competing orders from claiming the last piece. A retry must return the original order even after a lost response. Reject reuse with different contents.
5. Link payment evidence and confirmation to this order. A transfer image starts a review. Only verified arrival may settle funds. Cash on delivery remains due until collection. With a wallet, follow the [funds flow](wallet-rules.md). Keep physical and digital settlement separate even when items share a cart.
6. Notify on state change. Offer private tracking and staff contact if notifications fail. Use [delivery rules](delivery-rules.md) for dispatch and return, [wholesale rules](wholesale-rules.md) for credit and [channel rules](channels-and-app-stores.md) for payment eligibility.

## Reservation boundaries

Available stock is eligible allocated stock less outstanding reservations. Never subtract a dispatched item twice. Devices are reserved once per physical device, even when two IMEIs identify it. Serial-numbered equipment is distinct from quantity-only accessories. A staff scan must match the order, allocation and device status.

Proposed states are new, confirmed, preparing, with driver, delivered and returned. Record cancellation, expiry, refusal and failed payment explicitly. Release unused holds once on an approved cancellation or expiry. Do not release dispatched goods until inspection. A late payment after expiry enters review before any allocation or refund. A customer support message cannot change a posted order.

## Acceptance examples

| Event | Expected observation |
| :- | :- |
| Five cases allocated, two reserved, two customers each request three | One order gets three, zero remain available. Cancelling it twice restores exactly three |
| One dual-IMEI phone is ordered from a browser and an app | One device is held. Neither identifier can be claimed by the other order |
| Cart shows 1,000 SYP and checkout recalculates 1,100 SYP before acceptance | Show the difference and await consent. No silent charge |
| Two sessions redeem the last coupon use | Only one consumes it. Replaying the winning submission does not consume another use |

Before build, settle hold duration, quote expiry, late transfers, allowed payment combinations, cancellation rights and return windows. Record each approved example in its feature specification.
