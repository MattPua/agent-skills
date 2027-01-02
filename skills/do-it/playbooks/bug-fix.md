# Bug fix

Reproduce → root cause → fix → sweep → test. No speculative “might help” patches, retries, or bypass flags.

1. **Reproduce** on the real surface yourself and capture the output. Ask the user only with a specific reason you cannot reach the surface.
2. **Suspect state before code** when intermittent, restart-only, env-specific, or “worked yesterday”: check leftover processes/locks, `.turbo`/bundler caches, `.env*`/config, local DB/seed residue, and stale generated code before rewriting logic. If resetting state restores behavior, fix state validation, migration, or ownership — never add a silent retry.
3. **Trace to root cause and fix there**, making the bad state unrepresentable where possible. **Two fixes failed the same check? Attack the premise:** write down the one sentence both failed fixes assumed, and run an observation (log the real boundary value, run in isolation, diff against last good commit) that could falsify that premise before writing a third fix.
4. **Sweep the bug class.** Name it as a searchable pattern (the construct that caused it, e.g. `key in MAP`, `MAP[key]` on a plain object), grep the whole package for it, and fix every same-class copy or encode a guard.
5. Call the Skill tool with `"write-tests"`. Add a regression test that fails on the old code, covering the swept copies too.
6. Rerun the original repro on the same surface. Risky or visual change → Call the Skill tool with `"verify-work"`.
7. If the miss repeats an earlier class, Call the Skill tool with `"living-docs"`, *if installed*.
8. Run `do-it` → **Finish** before replying.

**Reply:** broken behavior, root cause, fix, every same-class site found (fixed or why not), proof (failing → passing), test added.
