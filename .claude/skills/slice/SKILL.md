---
name: slice
description: Build one approved spec end to end in this session - acceptance tests first, then the code, checks, a fresh review and a pull request. Use when the owner points at a file in docs/specs/ and asks to build it («ابنِ», «نفّذ المواصفات»), or when a Project thread is given a spec.
argument-hint: "[path to the approved spec]"
---

Build: $ARGUMENTS

Read `docs/design-workflow.md`. Require explicit implementation permission and a separately approved specification. For visible changes verify the dated, approved journey revision before work. Return changed journeys for renewed approval.

Stop and say what is missing if the spec is not marked approved, if its phase has not started (`docs/ROADMAP.md`), if `docs/ARCHITECTURE.md` still says nothing is chosen, or if `scripts/check.sh` does not exist. Only the first thin slice (preparation step 5) may run without `scripts/check.sh`; it runs the tests directly.

1. **Read** the spec, `docs/domain/core-rules.md`, `docs/domain/accounting.md` and `docs/domain/phase-1-rules.md` when money or cost is involved, and the code it touches. If the spec contradicts a core rule or leaves out something that changes the result, ask before building.
2. **Tests first.** Turn the acceptance tests into automated ones with the spec's own numbers. See them fail for the right reason, then commit them alone. Later commits do not change them; if one turns out to be wrong, tell the owner.
3. **Build** the thinnest version that goes all the way through: data, rule, entry, screen. Reuse what exists.
4. **Check.** Run the tests for what changed, then `scripts/check.sh` once, then the `verify` skill in the real app, including the offline path if the spec has one. For visible changes compare the running journey with the approved reference on applicable phones and desktops, including failure states and earlier journeys affected by shared changes. Record evidence and untested cases. After three failed attempts at the same problem, stop and explain it.
5. **Review.** Run `/code-review medium` (`high` for the ledger, stock, cost, sync, permissions or migration). For a new screen, also run the `critic` agent on screenshots. Fix what is real, once, and say why the rest was dropped.
6. **Pull request** titled with the feature IDs, saying what changed, how it was checked and what was not. Update the documents that the change made wrong. Keep it a draft while anything waits for the owner.
7. **Report** in Arabic: what a user can do now, the result of the checks, screenshots, what is weak or unchecked, what the owner has to decide, and the next step in the five parts that `CLAUDE.md` lists, then the cleanup line.
