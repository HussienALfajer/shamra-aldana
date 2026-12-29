---
name: polish
description: A second review round on something already built that people will see (a screen, a page, a design, a document): a fresh-eyes critique, the worst problems fixed, and an honest list of what is still weak. Use when the owner asks to improve what was just made without saying what to change («حسّنه», «اجعله أفضل», «لم يعجبني», «راجع ما بنيته»), or asks for a second look before showing work to a client. Not during a round of small changes the owner is sending one after another (there the request is one more small change, with no critic and no tests until the round ends) and not for work nobody looks at (an API, a script, a refactor).
argument-hint: "[what to polish, default: the last thing built in this session]"
---

Polish: $ARGUMENTS

The first version exists and works. This round is spent looking at it, not rebuilding it. Whatever nobody criticises stays as it was: facts, data, wording the owner approved and working behaviour do not change.

1. **Render it.** Open the real thing and take screenshots: every size it is used at, light and dark where it has both, right-to-left for Arabic, and the states that matter (empty, error, long content). For a document, the rendered document. Judge from these, not from the code.
2. **Say what it is judged on**, five lines at most: the owner's words in this conversation first, then the project's design system and the spec or drawing it was built from, then who uses it and on what device.
3. **Fresh eyes.** Start the `critic` agent with the screenshot paths, what the work is for, and the list from step 2. Do not give it your own opinion of the work or what you plan to change.
4. **Fix what is real.** Check each finding yourself before acting on it. Fix the real ones, worst first; say in the report why you dropped the others.
5. **Look again.** Render again and compare with step 1. A second critic round only if the first found something serious; two rounds at most.
6. **Check once.** Run the tests for what you changed, once.
7. **Report** in Arabic: before and after screenshots side by side, what changed and why, what is still weak, and what you could not check.

If the owner wants only a quick pass, skip steps 3 and 5 and say so in the report.
