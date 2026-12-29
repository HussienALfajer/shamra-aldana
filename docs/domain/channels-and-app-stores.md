# Channels and app stores

Apple's and Google's rules were read in December 2026 from their official text. The decision always belongs to their reviewers, and the rules change: read them again before each submission.

## What each build may contain

| Sold | Apple App Store | Google Play | Site and Android build from the site |
| :- | :- | :- | :- |
| Phones, tools, accessories | Allowed; payment must be outside Apple's system | Allowed; payment must be outside Google's system | Allowed |
| Wallet for buying products | No explicit ban; the reviewer decides | No explicit ban; the reviewer decides | Allowed |
| Airtime transfer | Probably allowed as a service used outside the app; no explicit text | Probably allowed; telecom bills are exempt by the text | Allowed |
| Game top-up and cards | Forbidden with our own wallet; Apple's payment system is required (3.1.1) | High risk of refusal; virtual currency needs Google's billing | Fully available |
| A button to the site to buy games | Forbidden outside the US store | Forbidden except in programmes for certain countries | Not relevant |

So:

- **Phase 2:** store and delivery in both app stores.
- **Phase 3:** wallet and airtime added there, if accepted. Game top-up only on the site and in the full Android build (SHP-23).
- The store builds must not contain game top-up at all, not even switched off by a setting: Apple forbids hidden features (2.3.1).

## iPhone in Syria

Syria is not in the App Store's list of countries, so a customer needs an Apple account from another country. The site installed on the home screen is the main path for iPhone users, and the app is an addition (SHP-20).

## Apps for companies that buy the system

Apple's rule 4.2.6 requires the owner of the content to publish an app built from a template. Each company publishes from its own account.

## WhatsApp

An unofficial library, whose authors say they cannot guarantee against a ban. Few messages lower the risk but do not remove it. Therefore: a number used only for notifications and never the company's main number, a slow pace, the customer's consent, and never required for sign-in. When it stops: app notification, tracking link, or a call from an employee for new orders (CUS-07, CUS-08).

## Payments

- Now: on delivery, transfer with a receipt and approval, external e-wallets.
- Sham Cash: the owner is handling the connection. It is added later without changing the store.
- A receipt photo never creates a balance by itself; the money's arrival is matched first (TOP-07).
