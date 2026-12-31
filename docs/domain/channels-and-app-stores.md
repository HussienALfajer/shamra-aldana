# Customer channels and publication review

**D-41 · reviewed 31 December 2026.** The product requirement is full customer functionality in the same first release on the website, installed PWA, direct Android package, Google Play and iPhone. A dealer or reseller uses the same approved role everywhere. Drivers use a separate delivery app with only assigned work. A distribution channel can require a different payment mechanism. No store has accepted an app or approved a payment flow for this project.

## What counts as parity

Test discovery, eligibility, price, purchase, fulfilment, history, support and refunds for each service. Record funding and spending separately. The owner wants wallet spending on games as well as availability of the game service itself. A platform purchase alone does not demonstrate wallet parity. A browser link, hidden feature or empty screen cannot pass. If a requested path is unavailable, hold the joint release and bring the precise difference to the owner. Never quietly remove a service, disguise a product or enable unreviewed features after approval.

## Official rules and unresolved classifications

| Customer flow | Apple App Store | Google Play | Evidence needed |
| :- | :- | :- | :- |
| Retail, wholesale physical goods and delivery | Use payment outside Apple in-app purchase under 3.1.3(e) | Play billing must not be used for physical goods and services under section 3 | Verify accepted payment and authorized dealer credit terms |
| Merchant wallet | Evaluate funding and each redemption. The physical-goods rule alone does not authorize digital spending | Declare applicable financial features. Selling virtual currency in-app has separate billing rules | Obtain classification of cash and transfer funding, permitted destinations, local authorization and refund treatment |
| Mobile airtime | Document where service is consumed. No blanket reseller approval inferred | Telecom bill payments fall under section 3. A prepaid recharge sold by a reseller needs separate assessment | Distinguish bills, airtime and any bundled digital benefits |
| Genuine gift cards redeemable for digital goods or services | Apple requires in-app purchase under 3.1.1 | Google's FAQ exempts gift cards, including electronic cards, from mandatory Play billing | Establish what the issuer actually sells. Do not equate every code or direct top-up with a gift card |
| Direct credit to a third-party player ID | 3.1.1 covers in-app digital unlocks and game currency. No general authorization established for this reseller model | Sections 2 and 5 address digital purchases and title-specific currency. The outside-use exception does not automatically cover a game accessible in a Play app | Establish the exact game, publisher rights, country, payment source, fulfilment and refund flow. Seek classification before committing |
| External links and alternate checkout | 3.1.1(a) and 3.1.3 depend on storefront and applicable entitlements, including US-specific treatment | Sections 3, 8 and 9 describe exceptions and eligible programs | Verify eligibility, enrollment, disclosures and permitted links by market. No general external checkout assumption |

Sources for the matrix: [Apple App Review Guidelines, 2.5.19, 3.1.1, 3.1.3 and 4.2.6](https://developer.apple.com/app-store/review/guidelines/), [Google Play Payments](https://support.google.com/googleplay/android-developer/answer/9858738?hl=en), [Google Play payments FAQ](https://support.google.com/googleplay/android-developer/answer/10281818?hl=en), [financial features declaration](https://support.google.com/googleplay/android-developer/answer/13849271?hl=en) and [financial services policy](https://support.google.com/googleplay/android-developer/answer/9876821?hl=en). Re-read before each submission. Product classifications and launch controls here are planning judgments.

## Channel sign-off record

All rows are **pending**. For every service and market record publisher, distribution track, build, checkout source, currency, fees, product rights, refund owner, policy basis and date, review result and test evidence. Keep confidential correspondence and commercial details private.

| Channel | Required checks |
| :- | :- |
| Web and installed PWA | Account and cart continuity, payment provider support, digital resale permissions, mobile performance and wallet eligibility. Verify the installed experience separately |
| Direct Android (SHP-23) | Same service list as Play. Verify publisher, signing, installation and update path, [developer verification](https://developer.android.com/developer-verification) and market requirements |
| Play (SHP-18) | Classify every product, declare wallet and applicable credit features, document market eligibility, complete review and test purchase and refund paths |
| iPhone (SHP-22) | Confirm storefront and payments, supply reviewer access and explain every service including the wallet. Syria was not listed on the [Apple availability page](https://support.apple.com/en-us/118205) at review. A foreign publisher does not establish access for customers |
| Driver (ORD-05) | Confirm distribution method, device access, proof collection and permissions. Never grant customer balances or dealer functions through the driver role |

For other companies, keep the separate publishing account of the provider of the content under the chosen template model (Apple 4.2.6). Maintain D-06 isolation. The site and direct Android package still need rights, applicable approvals and payment support. Availability there does not determine native-app acceptance.

## Existing operational decisions

- **WhatsApp (CUS-07, CUS-08).** An unofficial library can stop working. Use a separate notification number, a slow pace and customer consent. Never require WhatsApp for sign-in. Offer app notification, a private tracking link or an employee call.
- **Payments (D-21).** Retain cash on delivery, verified transfers and supported external wallets where permitted. The owner leads Sham Cash integration. Match actual arrival before any credit. See [wallet controls](wallet-rules.md) and [release evidence](../launch-plan.md).
