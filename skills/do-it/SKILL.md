---
name: do-it
description: "Single entry for rigorous work: picks a playbook (bug fix, feature, investigation, pre-merge, docs lesson, verification harness) and runs the leaf skills. Use for any non-trivial bug fix, feature, investigation, or pre-merge review, even when the user just describes the task without naming a skill. Skip for one-line edits, config tweaks, and quick questions."
metadata:
  author: mattpua
  version: "1.5.0"
---

# do-it

One entry point. Match the task to a playbook, then follow it. Leaf skills fire from the steps — you do not need to invoke `verify-work`, `debug-root-cause`, etc. by hand.

## Start

1. Match a playbook (table below). Ambiguous → state the best-fit choice in one line and proceed; user can redirect.
2. Open the playbook file and follow the playbook; say which steps you skipped.
3. When a step names a skill, Call the Skill tool with that skill name (one skill per call). If a skill is not installed, do the step’s inline fallback and note the skip.
4. Large / cross-cutting / “trust it when I’m back” with no good fit → `playbooks/figure-it-out.md`.

## Playbooks

| Playbook | When | File |
| --- | --- | --- |
| Bug fix | Defect to reproduce, root-cause, fix, prove | `playbooks/bug-fix.md` |
| Feature | New or changed behavior | `playbooks/feature.md` |
| Investigation | Read-only: how/why/are we sure | `playbooks/investigation.md` |
| Pre-merge | Review (and fix) a diff or PR before merge | `playbooks/pre-merge.md` |
| Docs lesson | Capture a repeating lesson into agent docs | `playbooks/docs-lesson.md` |
| Verification harness | No project way to drive/prove the app | `playbooks/verification-harness.md` |
| Figure it out | No narrower playbook fits; design then run | `playbooks/figure-it-out.md` |

## Non-negotiables

- `verify-work` before claiming done; `debug-root-cause` on bugs; `living-docs` for lessons that will repeat.
- **Irreversible pause.** Force-push to shared branches, prod deploys, data deletion, customer messages — stop and confirm. Reversible work proceeds.

## Done

Playbook steps completed or explicitly skipped with reasons; any required leaf skills ran; reply names playbook + what was proved (or investigation answer with citations).
