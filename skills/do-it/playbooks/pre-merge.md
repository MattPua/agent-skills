# Pre-merge

Review the named diff or PR. Fix what is clear and local. Do not replace `verify-work` on the implementing turn.

1. Confirm scope (diff, PR, or files). Non-empty.
2. Call the Skill tool with `"critique-me"`. Follow its triage + auto-fix + report.
3. If `critique-me` hands off agent-config follow-up, Call the Skill tool with `"living-docs"`, *if installed*, on the invoking turn.
4. Skip `do-it` → **Finish** (`critique-me` already ran; do not auto-commit a review request unless asked).

**Reply:** `critique-me` report, plus what was fixed vs deferred.
