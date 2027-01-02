# Feature

New or changed behavior.

1. State acceptance criteria and non-goals; name the data shape; extend before inventing. Unknown feasibility → spike first, throw it away.
2. UI change, *if installed*: Call the Skill tool with `"design-ui"` before building.
3. Build a vertical slice (thin, end to end) that meets the ask. Extend shared modules when they fit; name extended vs invented in the reply.
4. Call the Skill tool with `"write-tests"`, *if installed*. Cover the new logic, especially paths that can lose or overwrite data, not just its helpers.
5. Exercise the user-visible path (or API/DB path). Risky or visual change → Call the Skill tool with `"verify-work"`, *if installed*.
6. If a repeating lesson or verify gap appeared, Call the Skill tool with `"living-docs"`, *if installed*.
7. Run `do-it` → **Finish** before replying.

**Reply:** what shipped, data shape / key choices, what you proved, tests added.
