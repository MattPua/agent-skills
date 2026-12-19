# Bug fix

Reproduce → root cause → fix → sweep → test. No speculative “might help” patches.

1. Reproduce on the real surface yourself and capture the output. Ask the user only with a specific reason you cannot reach the surface.
2. Fix at the cause, not the symptom. Cause unclear, flaky, or a first guess failed → Call the Skill tool with `"debug-root-cause"`.
3. Sweep the bug class. Name it as a searchable pattern (the construct that caused it, e.g. `key in MAP`, `MAP[key]` on a plain object), grep the whole package for it, and fix every same-class copy or encode a guard.
4. Call the Skill tool with `"write-tests"`. Add a regression test that fails on the old code, covering the swept copies too.
5. Rerun the original repro on the same surface. Risky or visual change → Call the Skill tool with `"verify-work"`.
6. If the miss will probably repeat, Call the Skill tool with `"living-docs"`.

**Reply:** broken behavior, root cause, fix, every same-class site found (fixed or why not), proof (failing → passing), test added.
