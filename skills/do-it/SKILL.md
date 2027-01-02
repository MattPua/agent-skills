---
name: do-it
description: "Single entry for rigorous engineering work: picks a playbook (bug fix, feature, batch of tasks, codebase investigation, docs lesson, verification harness), runs leaf skills, then reviews, improves and commits. Use at the start of any multi-step bug fix, feature, batch, or architecture/ownership investigation. Skip for one-line edits, config tweaks, quick questions, and standalone diff reviews (use critique-me)."
metadata:
  author: mattpua
  version: "1.11.0"
---

# do-it

One entry point. Match the task to a playbook, then follow it. Leaf skills fire from the steps — you do not need to invoke `verify-work`, `write-tests`, etc. by hand.

## Start

1. Match a playbook (table below). Ambiguous → state the best-fit choice in one line and proceed; user can redirect.
2. Open the playbook file and follow it; say which steps you skipped.
3. When a step says `Call the Skill tool with "<name>"`, invoke that skill (one per call). In harnesses without a `Skill` tool, read that skill's `SKILL.md` from your available skills list instead. Steps marked *if installed* apply only when the skill is available; otherwise move on. Track which leaf skills ran on the current diff so **Finish** doesn't re-run them.
4. Before launching subagents, read `references/swarm.md` (and pass resolved file paths for any skill or `references/` doc a subagent needs).
5. Large / cross-cutting / “trust it when I’m back” with no narrower fit → `playbooks/figure-it-out.md`.
6. When a build playbook changes files (`Bug fix`, `Feature`, `Batch`, `Docs lesson`, `Verification harness`, `Figure it out`), run **Finish** before replying. Skip **Finish** for `Investigation` (read-only) and `Pre-merge` (`critique-me` already ran; don't auto-commit a review request).

## Playbooks

| Playbook | When | File |
| --- | --- | --- |
| Bug fix | Defect to reproduce, root-cause, fix, prove | `playbooks/bug-fix.md` |
| Feature | New or changed behavior | `playbooks/feature.md` |
| Batch | Several separate tasks handed over at once | `playbooks/batch.md` |
| Investigation | Read-only: how / why / where should code live / are we sure | `playbooks/investigation.md` |
| Pre-merge | Explicit `/do-it` review of a diff or PR before merge | `playbooks/pre-merge.md` |
| Docs lesson | Capture a repeating lesson into agent docs | `playbooks/docs-lesson.md` |
| Verification harness | No project way to drive/prove the app | `playbooks/verification-harness.md` |
| Figure it out | No narrower playbook fits; design then run | `playbooks/figure-it-out.md` |

## Finish

Run once the build playbook's steps are done, without stopping for mid-flow prompts in between (defer non-blocking confirmations and missing-harness suggestions to step 5). Skip for read-only work, `Pre-merge`, and when you are a subagent.

1. **Review.** Call the Skill tool with `"critique-me"` on this task's diff, passing which leaf skills (`write-tests`, `design-ui`, `a11y`, `animate`) passed their review or done-check after the last edit, with the evidence, so `critique-me` doesn't repeat them. Auto-fix clear issues; hold **Needs confirmation** smells for step 5.
2. **Improve, once.** Reread the result against what the user asked for and ask what would make it better. When the result is mainly something people look at or read (a screen, visual, name, copy), get that answer from one fresh read-only judge, briefed per `do-better` → Judges if installed. Full scored rounds run only when the user asks for them. Apply improvements that are small and inside the ask; list bigger ideas in the reply.
3. **Recheck.** Run the project's checks and tests again if steps 1 or 2 changed anything, and re-exercise the changed path if behavior changed.
4. **Commit.** Using `do-it` on a build playbook counts as asking for a commit unless the user or project instructions say otherwise. Commit only this task's changes on the branch project rules call for; leave unrelated work alone. Checks failing or a **Decide before push** finding open → don't commit; say why.
5. **Ask once** to push/merge/deploy, bundled with any open decisions (`Needs confirmation` smells, missing `verify-<app>` harness offer), and state what goes live. Skip if the user already answered it.

## Non-negotiables

- **Prove it.** Run the changed path before claiming done; `verify-work` when the change is risky (data, auth, money, migrations, shared code) or visual.
- **Leave a test.** `write-tests` for every fix and new logic (subject to project testing rules). No test setup → cheapest runnable unit/in-memory test before deciding it can't be tested.
- **Same bug elsewhere.** A fix in one place with the same bug next door is not done.
- **State before code, premise after two misses.** On flakes, restarts, or "nothing changed" failures, check state/env/caches before rewriting code; if two fixes fail the same check, test their shared premise before trying a third. `living-docs` for lessons that repeat.
- **Irreversible pause.** Force-push to shared branches, prod deploys, data deletion, customer messages — stop and confirm. Reversible work proceeds.

## Done

Playbook and Finish steps completed or explicitly skipped with reasons; required leaf skills ran; changes committed (or reason stated); reply names playbook + what was proved (or investigation answer with citations).
