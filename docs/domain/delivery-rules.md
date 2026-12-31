# Delivery, pickup and custody

**Phase 1.** ORD-01 to ORD-08, INV-02, INV-10, EMP-07, SHP-09, SHP-14 and SHP-15. External shipping company reconciliation (ORD-09) remains in phase 4. Fee, refusal, proof, settlement and refund details are proposals pending Q-35 to Q-37.

| Transition | Responsible party and evidence | Control |
| :- | :- | :- |
| New to confirmed | Order clerk, phone call or approved code | Check refusal history and address. Record city, weight, fee, free threshold and expected collection |
| Confirmed to preparing | Storekeeper, scan variant and IMEI or serial | Block wrong, duplicate or unallocated devices. Record quantities for accessories |
| Preparing to dispatched | Clerk and assigned driver, handover reference | Move custody once. Preserve quoted total and prepaid share. Driver cannot change price or access other routes |
| Dispatched to delivered | Driver, approved proof and amount actually collected | Record delivery and collection separately. Preserve discrepancies. Unsent evidence remains pending |
| Delivered to settled | Cashier acknowledges driver handover | Clear custody only for the amount actually received. Record difference and escalate |
| Preparing to picked up | Clerk verifies customer code and collection | Consume pickup proof once. No driver receivable |
| Refused or returned | Driver records reason, storekeeper inspects device and condition | No release into saleable stock until inspection. Route damage separately. Match IMEI and original invoice before refund |

**Example.** A synthetic order totals 12,000 SYP including fees. Verified prepayment is 2,000 SYP. The driver collects 10,000 SYP and hands in 9,500 SYP. The remaining 500 SYP stays in custody pending resolution. Replaying delivery or handover changes neither balance. This illustrates custody and does not determine the accounting split of the fee.

**Connectivity.** Proposed offline scope covers the assigned list and proof collection only. Protect local addresses, restrict access to the assigned driver and reject duplicate proof on sync. Resolve a cancellation or reassignment conflict through a named reviewer. Confirm retention and location permissions before collecting proof.

**Refunds.** A refusal before sale and a return after sale have distinct effects. Preserve the original invoice, any reversal, refund approval, destination, status and payment reference. Follow the payment channel's refund rules. Do not issue both a wallet credit and an external refund. A driver and a distribution rep have separate custodies even if one person holds both roles.
