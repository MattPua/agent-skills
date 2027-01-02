---
name: write-tests
description: "Write or review tests that catch real regressions, at the cheapest layer that proves the behavior. Use when adding, changing, or deleting tests, doing TDD, reviewing test coverage for a change, or when asked to test something; also when a suite feels padded or slow."
metadata:
  author: mattpua
  version: "1.3.0"
---

# write-tests

Every test earns its place by naming the breakage it catches. Count of tests, coverage %, and "a test per function" are not goals.

## Steps

1. **Load the project binding** (search standing docs for a `write-tests` binding). It names the test runners, layers, mocking helpers, and budgets. No binding → use the repo's existing tests as the pattern and say so.
2. **Value gate — per behavior.** Write the realistic regression it would catch and what a user or the business loses if it breaks (wrong data shown, broken link, leaked record, bad write, lost money). No answer → drop it. Drop it too if another test already runs the same code path.
3. **Pick the cheapest layer that proves it** — unit for logic and mapping, component for UI states and form validation, integration for real persistence/transactions, end-to-end only for a critical path no lower layer can prove. Name the layer per behavior.
4. **Write the tests.** Name each "scenario → outcome" in business terms. Assert outcomes and side effects (called with the right args, or not called), not internals.
5. **Whole-file pass.** Re-read every test file you touched, in full — not just your additions. Tests written one session at a time each pass the gate alone and still pile up. Apply the rules under **Overlap**, then delete or merge.
6. **Run them** — the new tests alone, then the suite they belong to. 100% pass, run twice for anything timing- or state-sensitive.
7. **Report** each test with the regression it guards, each behavior you dropped with the reason, the file's before/after test count from step 5, and every test that existed before this change and was removed or merged, with what covers it now.

**Done when:** every remaining test has a named regression, the touched files have had a whole-file pass, the suite passes, and dropped behaviors are listed.

## Overlap

- **Same setup, different outputs → one test.** An action that sends an email, a notification and an audit row is one test with three asserts, not three tests (or three describe blocks, one per output) that each rebuild the scenario.
- **Same assertion, different inputs → one table** (`each` / parametrized), not copy-pasted tests.
- **Shared guard → test it once.** When several entry points run the same guard (middleware, decorator, policy check), test the guard's branches once, plus one "is it wired" check per entry point. Not every refusal × every route.
- **Equivalent inputs → one case.** Several labels that hit the same branch ("expired 1s ago", "expired a day ago") are one case; keep the boundary one.
- **One place per side-effect kind.** Don't assert the same audit/email/event row both in a dedicated block and inline in other tests.
- **Size signal.** A test file past ~1,000 lines, or a session adding 20+ tests to one file, is a smell: run the whole-file pass before adding more.

## Worth a test

branches, side effects, edges, already-done states, the bug just fixed.

## Not worth a test

- One dependency call returned as-is (mock returns X, assert X).
- Constants or config in isolation — test the code that uses them.
- The simplest/default case alone when branch tests already pass through it.
- Cosmetic order or formatting nobody depends on.
- A branch another test already reaches through different input.

## Deleting tests

Deleting is part of the job. Apply the value gate and **Overlap** to existing tests in every file you touch (step 5), not only when asked to review a suite. Nothing else covers it, or you can't tell why it exists → keep it and mention it.

## Review mode

Asked to review, or run as a `critique-me` specialist: read every touched test file in full, apply the value gate and **Overlap**, edit nothing, and report one row per missing, padded or overlapping test: `file:line`, the regression it does or should catch, and the proposed change.

## Setup

Copy `templates/project-binding.md` into standing project docs and fill it in.
