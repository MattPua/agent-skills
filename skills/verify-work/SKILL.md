---
name: verify-work
description: "Prove changes with concrete runtime evidence before claiming done. Use when finishing a task, claiming a fix, shipping UI/API/DB/email/CI work, or when \"verified\" / \"done\" / \"works\" is about to be said without fresh proof."
metadata:
  author: mattpua
  version: "1.13.0"
---

# verify-work

Concrete evidence that the change works — not a description of how it should work. Static checks (typecheck / lint / unit tests) are prerequisites, not proof, when a runtime path exists.

## Process

1. Ship the ask (behavior works).
2. Read the base contract, `references/evidence-classes.md`, then the project's **addons** file if it has one (its standing verify rule names the path). Apply every matching base row plus every matching addon row; an addon adds to or tightens a base row, never loosens it.
3. For every applicable row, run the evidence. UI needs live UI plus visual proof in the reply. When a project-local `verify-<app>` skill exists, Call the Skill tool with that skill for app/UI drives (feature map recipes beat ad-hoc clicks).
4. **Harness check before replying.** If this turn you wrote setup or drive steps outside the project's `verify-<app>` skill (a shell/seed script, a user or role, a flag flip, a selector or route its feature map doesn't name), call the Skill tool with `"maintain-verification-skill"`, *if installed*, in **quick mode**, passing what you built, before replying.
5. Name what you proved in the reply. Do not imply unverified layers are done. In any saved results.md, list each applicable row as **proven** (with its evidence) or **gap** (with its blocker). When proof relies on overlaid code from another PR, label which part is this change and which is borrowed; borrowed behavior proves nothing about this change.
6. If you cannot get proof: ask the user for input before replying done (see Gaps). Then tighten or add a project addon row the same turn; if the gap would hit any project, propose a base-table row for this skill instead of keeping it local. Call the Skill tool with `"living-docs"`, *if installed*, when the miss will repeat.

**Done when:** every applicable base and addon row has fresh evidence named in the reply, or the user has answered your question about each gap.

## Gaps

**Inside `do-it` or as a subagent, don't stop to ask.** Finish the other rows and return each unproven row, its blocker and the input it needs; the caller asks once at the end. An unproven auth, data, money or migration row blocks the commit.

Do not write gaps off. A gap is acceptable only with a named blocker you can't clear this turn (stack down, missing account or data, a change only a person can make). "The first click didn't take" is not a blocker: when the stack is up and a UI path exists, make at least two real attempts (a different selector, a real click by snapshot uid instead of a scripted one) before falling back. API or test proof of a UI behavior is then a gap to name, not evidence. Accounts, roles, seed data and code from a dependent PR that you can create or overlay locally are setup, not blockers: create them, then clean up.

**Can't verify → ask, don't report.** When a row is still unproven, don't end with "not verified" or a list of gaps. Ask the user with the question tool (or end the reply with one question): name the unproven row, the blocker, and the input that would clear it (an account, data, a running service, approval to overlay files, or "accept as unverified"). Then continue with their answer.

### Missing harness → prompt the user

Before driving anything, check what covers the surface you're asked to verify (an app, a kind of flow such as forms or checkout, a CLI): a project-local `verify-<app>` / `verify-<surface>` skill, or a feature-map entry inside one.

- **Nothing covers it** → still get the best ad-hoc proof you can this turn, then **ask the user** whether to build a harness for that surface. Name the surface and what was ad-hoc about this proof. Use the harness's question tool if it has one (one question, "create a verify-<surface> skill" as the suggested answer); otherwise end your reply with the question. On yes, call the Skill tool with `"create-verification-skill"`, *if installed*. Don't build one unasked (it's a multi-step task), and never stay silent about the gap.
- **A skill exists but its map lacks this feature, a mapped recipe no longer matches the app, or the proof needs setup the skill doesn't provide (another user or role, a flag, seed data, a dependent-PR overlay) and you're about to write it ad hoc** → call the Skill tool with `"maintain-verification-skill"` for that feature, then drive it.
- Ask once per surface per session. If the user declines, don't ask again for that surface.

## Setup

Don't copy the base table into the project. Copy `templates/project-addons.md` into standing project docs and fill in only what's specific to the project (tools, accounts, verify skills, project-only rows). Add `templates/standing-rule.md.example` as an always-loaded pointer to it. For a full launch/drive/feature-map harness, use **create-verification-skill**.
