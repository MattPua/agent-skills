---
name: debug-root-cause
description: >-
  Trace failures to root cause and fix there — not symptom patches. Use when
  debugging errors, unexpected behavior, flaky tests, restart-only bugs, or when
  stuck after a first guess. Triggers: debug, fix this, what's wrong, investigate,
  still failing, flaky, can't reproduce.
metadata:
  author: mattpua
  version: "1.3.0"
  credit: Inspired by poteto/noodle debugging (https://www.skills.sh/poteto/noodle/debugging)
---

# debug-root-cause

Trace every problem to its root cause. Symptom patches (extra guards, retries, bypass flags) leave the bug alive and make the next debug harder.

## Process

1. **Reproduce, read the full evidence, and isolate** to the smallest failing unit before hypothesizing. Intermittent → suspect a race condition; a regression → bisect against the last good commit.
2. **Suspect state before code.** Especially for restart-only, env, cache, or “worked yesterday” bugs. Code did not change between runs; state often did. Check lock files, caches, generated artifacts, local DB/seed data, env files, process leftovers, and config validity before rewriting logic. See `references/state-before-code.md`.
3. **Find root cause.** Ask “why?” until a fix at that layer removes the class of failure — not just the symptom.
4. **Fix the cause.** Prefer making the bad state unrepresentable over silencing it.
5. **Verify.** Call the Skill tool with `"verify-work"`. Compiling or “looks right” is not enough when a runtime path exists.
6. **Sweep the pattern.** Name the bug class as a searchable construct, grep the whole package, and fix every same-class copy or encode a structural guard (lint, type, test). List each site in the reply.
7. **Capture if it will repeat.** Call the Skill tool with `"living-docs"` when the miss is class-level and likely to recur.

**Done when:** root cause is named, fix addresses that layer, verify-work evidence is fresh (or gaps named), and same-pattern sites are checked.

## Two fixes failed? Attack the premise

When two or more fixes that rest on the same assumption have failed the same check, suspect the assumption, not the fixes.

1. **Write the premise down** — the one sentence every failed fix assumed ("the click isn't registering", "the backfill key matches").
2. **Test it before the next fix.** Make an observation that would come out differently if the premise were false (log the real value, reset state and retry from clean, run the step in isolation).
3. **Follow the evidence.** If it contradicts the premise, the cause is elsewhere: look for what the failures share that the premise didn't predict. If it confirms it, ask the next "why".
4. **Remove the condition** instead of compensating for it.

Don't start a third fix until the premise is written down and tested.

## When stuck

See `references/when-stuck.md`. Default move: instrument real values; do not stack speculative edits.

## Anti-patterns

See `references/anti-patterns.md`.

## Scope

- In scope: technical failures in code, tools, env, data, or tests.
- Out of scope: product taste debates, rewriting unrelated modules “while here,” or claiming done without reproduction or proof.
