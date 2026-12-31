---
name: spec
description: Turn approved features or a new request into an agreed spec with worked examples and acceptance tests, by interviewing the owner in Arabic. Use before building anything, when the owner names feature IDs, asks for a feature or a change in behaviour, or asks to write business rules («اكتب مواصفات», «قواعد العمل», «أريد ميزة»).
argument-hint: "[feature IDs or a short description]"
---

Write a spec for: $ARGUMENTS

The spec is what a fresh session will build from without this conversation, so everything decided here must be in it.

Read `docs/design-workflow.md` first. Observe D-42 and D-43. Do not start a deferred interview or design work without authorization.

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

## Review the journey before finalizing the specification

When design is authorized, use the approved direction to show the owner one connected, clickable journey per visible feature. Cover the relevant roles, devices, errors, empty states, retries and recovery with fictional Arabic data. Check it rendered. Review any needed shared additions in context. Record changes and repeat until the owner explicitly approves the whole journey.

Keep the dated reference, source revision, change history and approval record described in `docs/design-workflow.md`. A changed journey needs renewed approval. For work with no visible effect state the reason and skip the prototype. Finalize data, API contracts and acceptance tests only after this step.

## Write `docs/specs/<first-id>-<short-name>.md`

- **Goal**: who does what, and why, in two or three sentences
- **Features**: the IDs covered
- **Out of scope**: what a builder might add by mistake
- **Rules**: numbered, each testable
- **Worked examples**: a table with numbers, including the entry (accounts, debit, credit, both equivalents) and the stock movement
- **Screens and states**, with the approved reference, revision, review date and covered paths, or a no-visible-change explanation
- **Permissions and approvals**
- **Offline and retry behaviour**
- **Acceptance tests**: given, when, then, taken from the examples; about ten at most, otherwise split into several specs
- **Assumptions** still open, with their question numbers

For the business rules of a whole phase (preparation step 2 in `docs/ROADMAP.md`), write `docs/domain/phase-1-rules.md` instead, one part per session in this order: stock and cost, currencies and cash, sales and debts, closing and partners. Each rule has a number and a worked example. Screens and acceptance tests come later, in the spec of each slice.

## Finish

Open the pull request as a draft: a ready one that changes only documents merges by itself. Mark it ready after the owner's yes. A missing accountant signature does not hold it back, because its line stays empty and says so.

Show the owner the worked examples and the out-of-scope list in Arabic and ask for approval; they are the parts the owner can judge best. On approval:

- **A specification:** record separate owner approval of this written revision, linked to the journey revision. Summarize the tests, outstanding dependencies and implementation slices. Stop until the owner explicitly authorizes coding.
- **Phase rules:** each part has its own status line, `Owner agreed: <date>` and `Accountant signed: <date>`. The owner's yes fills only the first. Cost, exchange, closing and partner rules are not final until the second is filled. There is nothing to build yet, so give the message for the next part.

End with the next step in the five parts that `CLAUDE.md` lists, then the cleanup line.
