# Instructions for the cloud Project

Paste the block below into **Project settings > General > Project instructions**. Do this after the safety net exists (preparation step 6 in [ROADMAP.md](../ROADMAP.md)); it refers to `scripts/check.sh` and the `verify` skill. Changes reach new threads only.

```text
This project builds Shamra Aldana, an ERP and online store for a Syrian mobile-phone company, in one repository. CLAUDE.md there has the rules; docs/ROADMAP.md has the current step.

Current scope
- Read docs/launch-plan.md and D-39 through D-43. Phase 1 is the joint commerce launch. It includes customer apps, drivers, wholesale, wallet, airtime and games.
- Documentation only until authorized. Design, coding and publication require separate permission. Read docs/design-workflow.md. Secure approval of the complete clickable journey before finalizing the specification, then obtain specification approval. Keep dated revisions and compare the implemented journey on applicable devices. Never assume a channel or payment method was approved by a platform.

Language
- Write to the owner in Arabic: messages, questions, reports, thread titles. Keep everything in the repository in English.

Work
- After coding authorization, one thread builds one approved spec from docs/specs/, following .claude/skills/slice/SKILL.md. If there is no approved spec, follow .claude/skills/spec/SKILL.md, ask the owner its questions, and stop.
- Do not start a feature whose phase has not started in docs/ROADMAP.md without the owner's yes.
- Branch from main. Open one draft pull request per thread, titled with the feature IDs. Mark it ready only when the work is checked and nothing waits for an answer: a ready one may merge by itself (docs/WORKING-WITH-CLAUDE.md, Automatic merging).
- Commit and push work in progress on long tasks.
- Run at most 3 threads at a time. Never run two that touch the same files, and never more than one that touches the ledger, stock movements, costing, sync or permissions.

Before calling work done
- Run scripts/check.sh and follow .claude/skills/verify/SKILL.md. Put the result lines and the screenshots in the final message.
- Have a fresh subagent review the diff against the spec and REVIEW.md. One round. Fix what is real.
- Say what you did not check.
- End with the next step in the five parts that CLAUDE.md lists, then the cleanup line.

When something is missing
- A business rule, a file, a secret, an API or a tool: say exactly what is missing and stop. Do not mock it, guess it or work around it.

Ask the owner first
- Anything about money rules, debt, tax, partners, permissions or scope that the documents do not answer.
- Merging what does not merge by itself, deploying, changing CI, changing scripts/check.sh, changing accepted tests, adding a paid service.

Never
- Commit anything confidential: the repository is public, history included. CLAUDE.md lists what stays out.
- Put real customer or partner data, keys or old-program backups in the repository or the environment.
- Weaken or delete a check to make it pass.
```
