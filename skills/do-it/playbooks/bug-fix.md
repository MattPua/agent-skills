# Bug fix

Reproduce → root cause → fix → prove. No speculative “might help” patches.

1. Reproduce on the real surface yourself. Capture full error/output. If it will not fire, instrument or synthesize the trigger until it does. Ask the user only with a specific reason you cannot reach the surface.
2. Call the Skill tool with `"debug-root-cause"`. Follow it through isolate → why? → fix at the cause.
3. Call the Skill tool with `"verify-work"`. Original repro must pass on the same surface. Typecheck alone is not enough when a runtime path exists.
4. Sweep the bug class. Name it as a searchable pattern (the construct that caused it, e.g. `key in MAP`, `MAP[key]` on a plain object), grep the whole package for it, and fix every same-class copy or encode a guard. A fix in one place with the same bug next door is not done.
5. If the miss will probably repeat, Call the Skill tool with `"living-docs"`.

**Reply:** broken behavior, root cause, fix, every same-class site found (fixed or why not), proof (failing → passing evidence).
