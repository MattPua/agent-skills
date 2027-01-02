---
name: do-it
description: "Single entry for rigorous work: picks a playbook (bug fix, feature, batch of tasks, investigation, pre-merge, docs lesson, verification harness), runs the leaf skills, then reviews, improves and commits. Use at the start of any change bigger than a small tweak, and for any investigation or pre-merge review, even when the user just describes the task without naming a skill. Skip for one-line edits, config tweaks, and quick questions."
metadata:
  author: mattpua
  version: "1.10.0"
---

# do-it

One entry point. Match the task to a playbook, then follow it. Leaf skills fire from the steps — you do not need to invoke `verify-work`, `debug-root-cause`, etc. by hand.

## Start

1. Match a playbook (table below). Ambiguous → state the best-fit choice in one line and proceed; user can redirect.
2. Open the playbook file and follow the playbook; say which steps you skipped.
3. When a step names a skill, Call the Skill tool with that skill name (one skill per call). Steps marked *if installed* apply only when the skill is in your available skills; otherwise move on without trying it.
4. Before launching subagents, read `references/swarm.md`: which role to use, what to brief, how to run several.
5. Large / cross-cutting / “trust it when I’m back” with no good fit → `playbooks/figure-it-out.md`.
6. Playbook changed files → run **Finish** before replying.

## Playbooks

| Playbook | When | File |
| --- | --- | --- |
| Bug fix | Defect to reproduce, root-cause, fix, prove | `playbooks/bug-fix.md` |
| Feature | New or changed behavior | `playbooks/feature.md` |
| Batch | Several separate tasks handed over at once | `playbooks/batch.md` |
| Investigation | Read-only: how/why/are we sure | `playbooks/investigation.md` |
| Pre-merge | Review (and fix) a diff or PR before merge | `playbooks/pre-merge.md` |
| Docs lesson | Capture a repeating lesson into agent docs | `playbooks/docs-lesson.md` |
| Verification harness | No project way to drive/prove the app | `playbooks/verification-harness.md` |
| Figure it out | No narrower playbook fits; design then run | `playbooks/figure-it-out.md` |

## Finish

Run this once the playbook's steps are done, without asking in between. The user should not have to type "review it", "can we do better" or "commit". Skip it for read-only work and when you are a subagent.

1. **Review.** Call the Skill tool with `"critique-me"` on this task's diff, unless the playbook already ran it on the final diff. Fix what it says to fix.
2. **Improve, once.** Reread the result against what the user asked for and ask what would make it better. Make the improvements that are small and inside the task. List anything bigger, or that changes what was asked for, in the reply. When the result is mainly something people look at or read (a screen, visual, name, copy), do this step by calling the Skill tool with `"do-better"` in Improve mode, *if installed*.
3. **Recheck.** Run the project's checks and tests again if steps 1 or 2 changed anything, and exercise the changed path again if its behavior changed.
4. **Commit.** Using this skill counts as the user asking for a commit, unless they or the project's instructions say otherwise. Commit only this task's changes, on the branch the project's rules call for. Leave work that isn't yours alone. Checks failing, or a **Decide before push** finding open → don't commit; say why.
5. **Ask once to push**, merge or deploy, together with any open decisions, and say what goes live. Skip the question if the user already asked for it.

## Non-negotiables

- **Prove it.** Run the changed path before claiming done; `verify-work` when the change is risky (data, auth, money, migrations, shared code) or visual.
- **Leave a test.** `write-tests` for every fix and new logic. No test setup → use the cheapest one that runs (in-memory database, plain unit test) before deciding it can't be tested.
- **Same bug elsewhere.** A fix in one place with the same bug next door is not done.
- `debug-root-cause` when a bug's cause is unclear; `living-docs` for lessons that will repeat.
- **Irreversible pause.** Force-push to shared branches, prod deploys, data deletion, customer messages — stop and confirm. Reversible work proceeds.

## Done

Playbook and Finish steps completed or explicitly skipped with reasons; any required leaf skills ran; changes committed, or the reason they aren't; reply names playbook + what was proved (or investigation answer with citations).
