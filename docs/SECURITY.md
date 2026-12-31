# Security

**State:** the risks and controls below come from the approved plan. The "not defended" list is a proposal that the owner has not confirmed. Technical controls are chosen with the architecture.

## What must be protected

1. **Money records**: ledger, cash boxes, debts, wallets, partners' shares.
2. **Stock**, above all phones, which are small, expensive and tracked by IMEI.
3. **Top-up**: the balance with the provider, the Jineet key and the unsold code cards.
4. **Private figures**: cost, profit, partner statements, dealer prices and debts.
5. **Customers' data**: names, phone numbers, purchases, and the details of people who sell used phones.
6. **Other companies' data**, once copies are sold.

## Who we defend against

- **An employee** who discounts too much, hides a cash difference, swaps a device or looks at figures they should not see. This is the most likely case, so permissions, approvals, custody and the activity log are product features, not extras.
- **A customer or fraudster** who sends a fake receipt, orders and refuses, abuses new accounts, or guesses passwords.
- **Accidents**: a dropped connection, a double press, a lost phone, a dead disk, a wrong import. They cause the same damage as an attack.
- **A buyer company** trying to reach another company's data, or to run without a licence.

## Risks and what stops them

| Risk | How it happens | What prevents it | Features |
| :- | :- | :- | :- |
| Debts that never come back | Selling on to a dealer who is late | Limit and term; past either, only someone with the permission sells on credit, in their own name; debt ageing | DEB-01, DEB-03 |
| Missing goods or cash in a van | Nobody compares loaded with sold and remaining | Daily settlement before the next load | VAN-09, VAN-14 |
| Missing cash in a box | Several people on one box | A shift in one person's name, difference recorded | CSH-03 |
| False profit | Rate changed or freight forgotten | Full landed cost, rate stored in the operation | IMP-04, ACC-05, ACC-06 |
| Top-up paid twice | Connection drops and the request is repeated | Unique request number, query before repeating | TOP-09, TOP-11 |
| Device swapped on return | A different device is returned | IMEI match on return | POS-05 |
| Device that does not work on the network | Not declared under the rules in force | Registration status shown before the sale | INV-04 |
| Old and new lira mixed | Old amount moved without dropping two zeros | Currency stored with every amount, reconciliation | MIG-06, MIG-07 |
| Hidden loss in a shipment | Goods sold before all costs arrive | Estimated cost, then settlement | IMP-04, IMP-05 |
| Rules that restrict dealing to SYP | A price or domestic invoice in USD | Customer sees SYP, USD options can be turned off, lawyer's opinion first | DEB-10, TOP-05 |
| Loss on game top-up | Cost in one currency, wallet in SYP, rate moves | Price computed right before payment, no sale below cost | TOP-03, TOP-19 |
| WhatsApp messages stop | Number banned or library broken | Dedicated number, fallback in the app | CUS-07, CUS-08 |
| Partners disagree | Drawings mixed with expenses, or an undocumented share | Dated, approved shares and a statement per partner | ACC-10 to ACC-13 |
| Fake orders | Cash on delivery without confirmation | Phone confirmation, limit for those who refused before | ORD-02 |

## Rules for any code

- Permissions, cost and price limits are checked where the data is served, not only in the interface.
- Every approval and every change to money, prices, permissions or shares goes to the activity log with who and when. Nobody can delete it, the manager included.
- Secrets live in the environment of each deployment, never in the repository, a log, a chat or a prompt.
- The repository is public. CI gives no secret to a pull request from a fork, and an unfixed weakness is reported to the owner in the chat, not in an issue, a commit or these files.
- WhatsApp is never needed to sign in, because the number can be banned at any time.
- Test data is made up. Real backups of Al-Ameen and Al-Idari stay on the owner's computer.
- A file or receipt uploaded by a customer is treated as hostile.
- An offline device holds only what its user needs, and a lost one can be blocked (EMP-04).

## First-release checks for review

These are proposed acceptance checks for the [launch plan](launch-plan.md), not claims about running controls. Exercise them with synthetic data on the site, installed site, direct and store apps, and staff interfaces.

| Risk | Required demonstration | Responsible reviewer |
| :- | :- | :- |
| Cross-account access | Another customer, dealer or unassigned driver cannot obtain a statement, address, code or private quote through screens, exports, notifications or cached responses | Product and permissions reviewer |
| Account takeover or fake receipt | Recovery requires verified identity. Two submissions of a single incoming transfer cannot fund two wallets. Keep original proof private and record the approver | Operations and finance |
| Last device sold twice | Competing checkouts produce one reservation, including both IMEIs. The legacy counter cannot access the allocated device | Stock owner |
| Conflicting credit decisions | Parallel orders, a legacy sale and uncleared payment cannot consume the same credit headroom twice | Accountant |
| Replayed settlement or missing reply | Authenticate payment and provider evidence. Match amount, buyer, currency and original reference. Reject mismatches and separate external payment success from delivery | Payments reviewer |
| Duplicate refund or code disclosure | A platform refund cannot also fund the wallet. Only the entitled customer can retrieve the assigned code. Keep code inventory encrypted and out of logs | Top-up officer |
| Missing delivery cash | Link dispatch, proof, collected amount and actual cashier receipt. A recorded delivery alone cannot clear driver custody | Cashier |
| Platform rejection | Disclose all payment paths. Reject unsupported operations on the server. No concealed alternate checkout, remote activation after review or silent service loss | Publisher |
| Outage or restoration | Recover a backup, recheck external outcomes and resume pending work without duplicate charges or provider sends. Alert on unexplained differences | Operations |

Obtain a decision on hosting, access, retention, deletion requests and required accounting retention before collecting customer data. Minimize names, numbers, addresses, identity evidence and uploaded receipts on devices. Revoke lost sessions. Keep private evidence outside the public repository. Redact notifications and diagnostics. Limit provider access to operational roles and retain an attributable review history.

## Not defended (proposed)

Listed so that nobody adds complexity against them: a targeted attack by a state, someone with administrator access to the server, and staff who agree with the manager to falsify records. The answers to these are backups kept elsewhere, few administrators, and the accountant's and partners' own review.
