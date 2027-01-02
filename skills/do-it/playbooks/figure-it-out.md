# Figure it out

No narrower playbook fits (migration, multi-part change, long unattended run). Design an auditable plan first; then execute.

1. Frame: falsifiable done predicate, quantified scope, rigor level (bias high for one-way doors). Present framing before a multi-hour run.
2. Design phases: riskiest-unknown first; each phase ends in a check. Prefer Call the Skill tool with `"verify-work"`, *if installed*, at phase boundaries that touch runtime.
3. Record the phase list in the harness's task/step checklist (or in chat if none). That list is what the human audits.
4. Execute phase by phase. Bugs inside a phase → follow `playbooks/bug-fix.md` (reproduce, state before code, test the premise after two failed fixes). Repeating lessons → Call the Skill tool with `"living-docs"`, *if installed*.
5. End with overall proof against the done predicate; if files changed, run `do-it` → **Finish** before replying.

**Reply:** framing, phase outcomes, final proof, open risks.
