# Working with Claude Code on this project

How work goes from an idea to merged code. Checked against Anthropic's guidance of July to December 2026 (sources at the end). It is written for Opus 5.6 as the main model.

No process guarantees zero errors. This one makes an error in money or stock hard to write, likely to be caught by a machine, and cheap to undo.

## Current boundary

D-42 pauses product implementation until the owner expressly starts it. Treat build instructions here and in the project skills as future steps. Visual direction is the next discussion. The proposed store allocation specification waits until the owner resumes the operating rules review. Keep the 99 existing rules in their original file. Extend commerce planning in the [domain documents linked from the launch plan](launch-plan.md) and track unapproved decisions explicitly. Do not treat phase planning or a screen approval as a build request.

## The loop

| Step | What happens | Who decides |
| :- | :- | :- |
| 1. Spec | `/spec DEB-04 DEB-11`: Claude interviews the owner in Arabic, then writes `docs/specs/<id>-<name>.md` with rules, worked examples in numbers and acceptance tests | Owner approves the examples |
| 2. Screen, if there is one | Review the proposed screen with realistic Arabic sample data. Record any missing states, permissions or business rules in the spec | Owner approves spec and drawing together |
| 3. Build | A **fresh session**: `/slice docs/specs/<file>`. Acceptance tests are written and committed first, then the code | Claude |
| 4. Check | `scripts/check.sh`, then the `verify` skill uses the real app like a person | Machine |
| 5. Review | `/code-review medium` by an agent that did not write the code. One round | Claude fixes what is real |
| 6. Pull request | CI repeats the checks on a clean machine | Machine |
| 7. Merge | Documents merge by themselves when the checks pass. Code waits for the owner until preparation step 6; see [Automatic merging](#automatic-merging) | Machine, or the owner |

For code, steps 4 and 6 do not work until preparation step 6 in [ROADMAP.md](ROADMAP.md) is done; for documents, `scripts/check-docs.mjs` already runs. Until then the only code is the first thin slice (step 5); everything else is specs, documents and designs.

**Size of a slice.** One thing a person can do from start to finish, with its entry, stock movement and screen. If the spec needs more than about ten acceptance tests, split it.

## What makes it fast

1. **A complete first message.** Most lost time is a wrong guess that is noticed late. Say the goal, the reason, the limits and how you will judge it, in one message.
2. **A check Claude can run itself.** Without one the owner is the check, and work waits for the owner.
3. **A fresh session per slice.** The spec carries the context. After two failed corrections, start again with a better message instead of a third correction.
4. **Parallel work after the core is merged**, never before: two or three threads that share no files.
5. **Effort that fits the risk** (below). Low effort with a good check beats high effort without one.
6. **One review round.** Later rounds find mostly style.

## Writing a request

Say what you want and why, not how. Opus 5.6 follows instructions literally and checks its own work, so old habits such as "think hard", capital letters, "do not stop" and long step lists add nothing or make it worse.

| Instead of | Write |
| :- | :- |
| Make the sales screen | `/spec POS-01`. The cashier serves a queue at rush hour with a scanner, and half the shop's day has no internet. A sale of three pieces should need no mouse |
| Fix the balance bug | Customer balance is wrong after a return in another currency. Example: sold 100 USD, returned at a rate of ..., expected ..., got .... Find the root cause, add a test for it, and check whether other operations share it |
| Make it better and professional | Judge it on: a new cashier completes a sale without help, nothing is cut off with long names, and it matches the approved screen |
| Build the accounting module | Split accounting into slices in the order they depend on each other, show me the list, then stop |

Useful lines:

- "Aim for about 60 minutes" on long work. Expect a follow-up message; some runs end early.
- "Tell me what does not match" when giving several sources.
- "Be exhaustive" or "be ambitious" when the scope should be wide; otherwise it does what was asked and no more.
- A sketch, a screenshot or a sample file says more than a description.

## Model and effort

Start from this table and change it when results say so.

| Work | Model | Effort |
| :- | :- | :- |
| Ordinary features with their specs, most bugs | Opus 5.6 | medium |
| Business rules about money, ledger, costing, offline sync, permissions, migration, a bug that is hard to reproduce | Opus 5.6 | high |
| Review of the above | Opus 5.6, fresh session | high |
| Small edits, texts, a screen from an approved design, quick back-and-forth | Sonnet 5.6, or Opus 5.6 at low | low or medium |
| Searching files and reading logs in subagents | Haiku 5.5 | default |
| The architecture decision, or a migration that is stuck at `high` | Fable 5.2 | default |

When quality is short, in this order: give it a check it can run, raise effort one level, then try the larger model. Opus 5.6 needs Claude Code 2.1.354 or later.

## Checks

Put each rule in the strongest place that can hold it.

| Kind of rule | Place |
| :- | :- |
| Must never happen, and cannot be undone | Deny rule in `.claude/settings.json`, protected branch, no access at all |
| Can be checked by a machine | Test, type, database constraint, `scripts/check.sh`, CI |
| Needs judgement in every task | `CLAUDE.md` |
| Needs judgement in review only | `REVIEW.md` |
| A procedure used now and then | A skill |

The tests that pay off most here:

- **Property tests** on the invariants in [domain/core-rules.md](domain/core-rules.md): random operations, retries and sync orders; books always balance.
- **Comparison tests** in migration: the old program is the answer key.
- **End-to-end tests** of the main paths, one of them with the network cut.
- **Worked examples** approved by the accountant, copied into tests as they are.

A change may not edit the checks that judge it. Acceptance tests, `scripts/check.sh`, CI and `.claude/` are changed in their own pull request. If three rounds of fixing fail, stop and ask the owner.

### Automatic merging

The owner's rule (D-27): a pull request merges by itself once the checks pass. `.github/workflows/checks.yml` does it, and `main` accepts nothing that skipped the `check` job.

| Pull request | What happens when the checks pass |
| :- | :- |
| Ready, and changes only `docs/`, `feature-map/`, `.claude/skills/`, `.claude/agents/` or a Markdown file at the top | Merged, and its branch deleted on GitHub |
| Draft | Nothing. It is waiting for an answer from the owner; marking it ready runs the checks again and merges it |
| Changes anything else: code, `scripts/`, `.github/`, settings | The owner merges. A passing check says nothing about code while there are no tests, and a change to the checks cannot be judged by the checks |
| From a fork | Never merges by itself |
| Checks failed | Nothing merges. Fix the cause, never the check |

Tried on 2026-12-29 with one real pull request: it was stopped while it had a broken link, waited while it was a draft, and merged by itself once it was marked ready.

A green check means that the links, IDs and feature list are right. It does not mean that a business rule is right, so rules stay in a draft until the owner agrees.

### Contract for the safety net (preparation step 6)

- `scripts/check.sh` runs on Ubuntu from a fresh clone, starts its own services, exits non-zero on failure, and takes a few minutes at most.
- `.claude/skills/verify/SKILL.md` says how to start the app with sample data, what to click, and which screenshots prove it. Start with a repeated allocation and a conflicting IMEI. Add checkout, custody, credit and wallet replay as those slices arrive. Include one sale with the network off when the phase 2 till is built.
- A Stop hook runs the check in cloud sessions and gives up after three failures. The script is at the end of the "Rethinking" article below.
- CI runs `check.sh`, which includes `check-docs.mjs`, on every pull request with no deploy secrets, in the existing `check` job that `main` already requires.
- Code then joins the automatic merging. Ask the owner first whether the ledger, costing, permissions and migration should still wait for a yes. Also require branches to be up to date with `main`, because two changes that pass alone can break together.
- Last of all, add deny rules for `Edit(/.claude/hooks/**)`, `Edit(/.claude/settings*.json)`, `Edit(/scripts/check.sh)` and the acceptance tests. They block Claude at once, so add them when the files are final.

## Where to work

| Work | Place | Why |
| :- | :- | :- |
| Interviews, business rules, design rounds | Computer, one session | Back-and-forth with the owner |
| Anything with a phone, printer, scanner or emulator | Computer | The cloud has no devices |
| Al-Ameen, Al-Idari, any real data | Computer only | Real data does not go to the cloud |
| One long, well-specified task | Cloud session | Runs with the computer off, on a machine that can be thrown away |
| Several independent slices | Cloud Project, 2 or 3 threads | One conversation starts and follows them |

What each one loads:

| | Computer | Cloud session, one repository | Project thread |
| :- | :- | :- | :- |
| `CLAUDE.md` | Yes | Yes | Yes |
| `.claude/skills`, `.claude/agents` | Yes | Yes | Usually |
| Deny rules and hooks in `.claude/settings.json` | Yes | Yes | **No** |
| `.mcp.json` | Yes | Yes | **No** |
| The owner's personal `~/.claude` | Yes | No | No |
| CI and branch protection | Yes | Yes | Yes |

So in a Project, only CI and the protected branch really stop a mistake. That is why they come first. The `critic` agent and the `polish` skill are copied from the owner's personal setup into `.claude/` for the same reason.

## Setting up the cloud Project

After preparation steps 1 to 6:

1. Install the Claude GitHub App on this repository only.
2. Create an environment: **Limited** network access with package managers allowed, no secrets, and a setup script only if the chosen stack needs one.
3. Open `claude.ai/code/projects/browse`, choose **New project**, add this repository, and paste [cloud/project-instructions.md](cloud/project-instructions.md) into **Project settings > General > Project instructions**.
4. Send one small real slice. Fix whatever it was missing in the instructions, the environment or `CLAUDE.md`.
5. Then ask it to propose the next threads, and run two or three that share no files.

A Project uses the plan's limits faster than one session, because each thread is a full session and the conversation itself also uses some. If the limits are reached early in the week, run fewer threads before lowering the model.

## Regular upkeep (after phase 1 code exists)

Weekly scheduled tasks, each opening at most one pull request: random-operation tests on the ledger and stock, flaky tests, dead code, speed of the checks, and documents that no longer match the code.

When Claude gets the same thing wrong twice, fix the cause once: a test if a machine can catch it, otherwise one line here or in `CLAUDE.md` with the reason. Keep `CLAUDE.md` under 100 lines, and delete a line when the code or a test already says it. After a new model, reread these files and remove what it no longer needs.

## Sources

- [Boris Cherny on how he uses Claude Code](https://x.com/bcherny/status/2135821781680509089), 23 December 2026
- [Getting the most out of Opus 5.6](https://claude.dev/blog/getting-the-most-out-of-opus-5-6/), 21 December 2026
- [Rethinking Claude Code best practices](https://claude.dev/blog/rethinking-claude-code-best-practices/), 16 December 2026
- [How the Claude Code team thinks about verification](https://claude.dev/blog/how-the-claude-code-team-thinks-about-verification/), 16 November 2026
- [Which Claude model should you build with](https://claude.dev/blog/which-claude-model-should-you-build-with/), 9 November 2026
- [Claude Code in the cloud](https://claude.dev/blog/claude-code-in-the-cloud/), 6 October 2026
- [Spending your effort](https://claude.dev/blog/spending-your-effort/), 25 September 2026
- [The new rules of context engineering](https://claude.dev/blog/the-new-rules-of-context-engineering-for-claude-5-generation-models/), 24 July 2026
- Documentation: [best practices](https://code.claude.com/docs/en/best-practices), [Projects](https://code.claude.com/docs/en/claude-projects), [cloud environments](https://code.claude.com/docs/en/cloud-environments), [permission modes](https://code.claude.com/docs/en/permission-modes), [prompting Opus 5.6](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6)
