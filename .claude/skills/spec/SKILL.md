---
name: spec
description: Turn approved features or a new request into an agreed spec with worked examples and acceptance tests, by interviewing the owner in Arabic. Use before building anything, when the owner names feature IDs, asks for a feature or a change in behaviour, or asks to write business rules («اكتب مواصفات», «قواعد العمل», «أريد ميزة»).
argument-hint: "[feature IDs or a short description]"
---

Write a spec for: $ARGUMENTS

The spec is what a fresh session will build from without this conversation, so everything decided here must be in it.

## Before asking

Read the feature rows in `docs/features/`, the matching files in `docs/domain/`, the roles in `docs/PRODUCT.md`, the risks in `docs/SECURITY.md`, `docs/DECISIONS.md`, `docs/OPEN-QUESTIONS.md`, `docs/GLOSSARY.md`, and the specs of features it touches. Do not ask what they already answer.

If the feature belongs to a phase that has not started (`docs/ROADMAP.md`), say so and ask before going on.

If the request adds a feature that is not among the approved ones, say so and ask whether it is necessary; the owner adds features only when they are.

## Interview

In Arabic, one question at a time, each with your recommended answer first and the reason in one line. Ask about what would change the build, starting with whatever is most expensive to get wrong:

- the case that goes wrong: a return, a cancellation, a partial payment, another currency, a closed period, two people at once
- what happens with the internet cut
- who may do it, who approves, who must not see it
- what the owner's staff do today in Al-Ameen

Use real numbers: "sold 3 at 50 USD, rate 1 = ..., paid half in SYP: what should the balance show?" Stop when the remaining questions would not change the build. Usually 5 to 10 are enough. Questions for the accountant or the lawyer go to `docs/OPEN-QUESTIONS.md` with an assumption.

## Write `docs/specs/<first-id>-<short-name>.md`

- **Goal**: who does what, and why, in two or three sentences
- **Features**: the IDs covered
- **Out of scope**: what a builder might add by mistake
- **Rules**: numbered, each testable
- **Worked examples**: a table with numbers, including the entry (accounts, debit, credit, both equivalents) and the stock movement
- **Screens and states**, with a link to the approved design if there is one
- **Permissions and approvals**
- **Offline and retry behaviour**
- **Acceptance tests**: given, when, then, taken from the examples; about ten at most, otherwise split into several specs
- **Assumptions** still open, with their question numbers

For the business rules of a whole phase (preparation step 2 in `docs/ROADMAP.md`), write `docs/domain/phase-1-rules.md` instead, one part per session in this order: stock and cost, currencies and cash, sales and debts, closing and partners. Each rule has a number and a worked example. Screens and acceptance tests come later, in the spec of each slice.

## Draw the screens

When the owner agrees to the examples and the feature has a screen, draw it before the spec is approved, as `docs/DESIGN.md` says ("How a screen gets approved"). Correct the spec where the drawing shows that a rule, a state or a permission is missing, and tell the owner what changed.

## Finish

Open the pull request as a draft: a ready one that changes only documents merges by itself. Mark it ready after the owner's yes. A missing accountant signature does not hold it back, because its line stays empty and says so.

Show the owner the worked examples and the out-of-scope list in Arabic and ask for approval; they are the parts the owner can judge best. On approval:

- **A spec, with its drawings:** set `Status: approved <date>` at the top and commit. If `docs/ARCHITECTURE.md` names a chosen technology, give the message that starts the build in a new session: `/slice docs/specs/<file>`. Otherwise name the next step in `docs/ROADMAP.md`.
- **Phase rules:** each part has its own status line, `Owner agreed: <date>` and `Accountant signed: <date>`. The owner's yes fills only the first. Cost, exchange, closing and partner rules are not final until the second is filled. There is nothing to build yet, so give the message for the next part.

End with the next step in the five parts that `CLAUDE.md` lists, then the cleanup line.
