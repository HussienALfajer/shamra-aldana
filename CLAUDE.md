# Shamra Aldana

ERP and online store for a Syrian mobile-phone company: stock, import, retail and wholesale, debts, cash boxes, double-entry accounting with partners, distribution vans, store with delivery, wallet and top-up. The same codebase will later be sold to other companies, one separate copy and database each.

**Commerce first (D-39 to D-42).** Phase 1 planning covers the site, PWA, both Android distributions, iPhone, driver app, wholesale, wallet, airtime and games together. The complete ERP follows in phase 2, vans in phase 3 and expansion in phase 4. All customer channels must support the same services. If a route cannot be approved, bring the gap to the owner.

**Documentation only (D-42, D-43).** Design, coding and publication each require separate explicit authorization. This takes precedence over any handoff below. Approval of a method, journey or specification does not grant those permissions.

**State: planning only.** The technology is chosen (D-25), but there is no code and no test command yet. Do not write as if they exist. The only check is `node scripts/check-docs.mjs` (links, IDs, features against the plan page, nothing private); GitHub runs it on every pull request. The next step is at the top of `docs/ROADMAP.md`.

## Language

- The owner speaks Arabic. Chat, questions, reports, plan steps, session titles and everything shown in the app are in Arabic. The owner's personal instructions do not load in cloud sessions, so this line is the only place that says it there.
- Everything stored in the repository is in English: docs, specs, code, commits, pull requests. Text the product shows to its users is Arabic, using the terms in `docs/GLOSSARY.md`.

**Current priority.** Wait for permission to begin an independent visual brief. Follow `docs/design-workflow.md`. Approve each complete clickable journey before finalizing the specification, then obtain separate specification approval. Preserve dated references, document shared changes and verify the implemented journey. Detailed store, inventory and wallet interviews are paused.

## Where to look

| File | Read it when |
| :- | :- |
| `docs/ROADMAP.md` | Starting anything: current step, phases, what each must prove, what can run in parallel |
| `docs/launch-plan.md` | First-release batches, dependencies, proof and sign-offs |
| `docs/domain/legacy-coexistence.md` | Opening stock, credit ownership, daily matching and cutover |
| `docs/domain/store-rules.md`, `wholesale-rules.md`, `delivery-rules.md` | Customer orders, dealer exposure and driver custody |
| `docs/domain/wallet-rules.md`, `top-up-rules.md`, `jineet-integration.md` | Funding, digital fulfilment and provider evidence |
| `docs/features/README.md` | You need a feature: 223 approved ones with permanent IDs, one file per module |
| `docs/DECISIONS.md` | Before proposing a change to scope, currency, phases, channels or how the system is sold |
| `docs/OPEN-QUESTIONS.md` | A rule is missing or a fact is unverified |
| `docs/domain/core-rules.md` | Anything that moves stock, money or debt |
| `docs/domain/phase-1-rules.md` | The preserved financial rules for both commerce and ERP with worked examples. Four parts: stock and cost, currencies and cash, sales and debts, closing and partners |
| `docs/domain/accounting.md` | Entries, currencies, cost, periods, partners |
| `docs/domain/migration.md` | Al-Ameen and Al-Idari data |
| `docs/domain/channels-and-app-stores.md` | Store apps, wallet, top-up, WhatsApp, payments |
| `docs/PRODUCT.md` | Who may do and see what (roles), and how to choose between two reasonable options |
| `docs/SECURITY.md` | Risks of losing money or data, and the control approved for each |
| `docs/ARCHITECTURE.md` | Technology: what was chosen and why, how the shop works offline, what the offline test adds to the design |
| `docs/WORKING-WITH-CLAUDE.md` | How a feature goes from idea to merged, model and effort, cloud and Projects |

`feature-map/index.html` is the Arabic plan page the owner approved. It outranks every file here: when they disagree, fix the file.

## Rules that are expensive to break

- **Posted records are never edited or deleted.** A mistake is corrected by a reversing record that stays visible. Partners and the accountant must be able to trust history.
- **Balances are computed from movements, never typed in.** This covers cash, customers, suppliers, stock and wallets. Al-Ameen's stored balances went wrong after year rollover, and that must not happen here.
- **An amount always travels with its currency.** USD and SYP are never added together. Each operation stores its own rate and both equivalents, and they do not change later.
- **Anything that can be retried carries a unique request number**, so a double press, a sync or a dropped connection cannot sell, collect or top up twice. A top-up with an unknown result is queried, never resent.
- **Phones are tracked one by one by IMEI,** and watches, tablets and repair equipment by serial number. Accessories are tracked by quantity.
- **The shop keeps selling when the internet is cut.** The legacy shop continues in phase 1. Phase 2 till sales, receipts and printing must work offline. Top-up always needs a connection.
- **Cost and profit are hidden** unless the person has the permission. Hiding them only on the screen is not enough.
- **No company-specific code.** A difference between companies is a setting or a template, never a fork or an `if` on a company name.

## How to work here

- After explicit implementation authorization, work in thin slices that go end to end. `/spec` turns features into an agreed spec; `/slice` builds one spec in a fresh session.
- Never invent a business rule. If one is missing, look in `docs/OPEN-QUESTIONS.md`; if it is not there, add it with a working assumption and say so in the report. Rules about money, debt, tax or partners need the owner's or the accountant's answer before code depends on them.
- Do not reopen approved decisions. If one looks wrong, say why and let the owner decide.
- Use feature IDs (`DEB-04`) in specs, tests, commits and pull requests.
- When a decision, rule or phase changes, update the plan page and the matching file in the same commit.
- Run the tests for what you changed, once, and the full check once at the end. Check as much as needed for money, stock, permissions or migration.
- Do what was asked. List other problems at the end of the report and leave them alone.
- Work on a branch and open a pull request. **A ready pull request that changes only documents merges by itself when the checks pass** (D-27), so open it as a draft while it waits for an answer from the owner, and mark it ready after the answer. Anything else waits for the owner's yes. Never push to `main`, and never weaken a check to get a merge. Deploy only when the owner says so.
- Before the report, see that the pull request really merged. If it did not, say why.

## The final report

In Arabic, in plain words, the shortest form that is still useful. In this order, leaving out a part that has nothing to say:

1. **The result**, first line: what now works or is decided, and whether the pull request has merged, is waiting or has failed.
2. **ما أُثبت**: how it was proved.
3. **ما بقي ضعيفًا**: what is weak, unchecked or was noticed on the way.
4. **المطلوب منك**: what the owner has to do or decide, or «لا شيء الآن».
5. **الخطوة التالية: <its name>**, taken from `docs/ROADMAP.md`, which the same pull request brings up to date. Always these five, numbered:
   1. **ماذا ستفعل**: what the step does, why it comes now, what the owner will have afterwards, what they will be asked (the main questions, each with the suggested answer), and what can run beside it, or that nothing can.
   2. **الرسالة**: the exact first message, in its own `text` block.
   3. **أين**: «على جهازك» or «في السحابة», in a new session or this one, with the reason in a few words. A cloud session has only what is pushed, so its message names nothing that exists on the computer alone.
   4. **النموذج**, from the table in `docs/WORKING-WITH-CLAUDE.md`.
   5. **الجهد**, with half a sentence on why this step needs it.
6. **التنظيف**, always the very last thing: one PowerShell line, in its own `powershell` block, that updates the local copy and deletes the merged branches. Write in the real names of every merged branch still on the computer, always `-d` and never `-D`, and leave running it to the owner. If a pull request is still open, say above the line that it is for after the merge. If no branch is left, give the line without the delete part. A cloud session leaves no local branch, so there it only updates.

```powershell
git switch main; if ($?) { git pull --ff-only --prune; if ($?) { git branch -d <branch> } }
```

## Never in this repository

Passwords, keys, tokens, the Jineet (جنيت) secret, real customer or partner data, and any backup or export from Al-Ameen or Al-Idari.

**The repository is public** (the owner's decision, D-26): anyone can read every commit, branch and pull request, and a deleted line stays in the history. So also leave out the company's real figures, prices, contract terms and partners' names, the owner's e-mail and computer settings, and any security hole that is not fixed yet. Tell the owner about those in the chat.
