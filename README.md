# Agent Skills

Small, composable skills for real engineering with coding agents — not vibe-coding process packs.

Works with any agent that reads [Agent Skills](https://agentskills.io/) / [skills.sh](https://www.skills.sh/docs) `SKILL.md` files.

[![skills.sh](https://skills.sh/b/MattPua/agent-skills)](https://skills.sh/MattPua/agent-skills)

Craft bar: [`docs/crafting-skills.md`](docs/crafting-skills.md) (inspired by [mattpocock/skills](https://github.com/mattpocock/skills)).

## Install

```bash
npx skills add MattPua/agent-skills
```

Single skill:

```bash
npx skills add MattPua/agent-skills -s verify-work
```

```bash
npx skills update
```

## Model-invoked

The model may reach for these on its own, and you can also call them by name.

| Skill | What it does |
| --- | --- |
| [`do-it`](skills/do-it/SKILL.md) | Single entry: pick a playbook, run the leaf skills, then review, improve and commit |
| [`verify-work`](skills/verify-work/SKILL.md) | Prove changes with concrete runtime evidence before claiming done |
| [`living-docs`](skills/living-docs/SKILL.md) | Capture repeating lessons as anti-patterns the same turn as the fix |
| [`write-tests`](skills/write-tests/SKILL.md) | Write or prune tests so each one names the regression it catches |
| [`debug-root-cause`](skills/debug-root-cause/SKILL.md) | Trace failures to root cause; fix there, not symptoms |
| [`critique-me`](skills/critique-me/SKILL.md) | Pre-merge review and fixer for a diff or PR |
| [`do-better`](skills/do-better/SKILL.md) | Score work with unbiased judges, improve it, score it again |
| [`code-smells`](skills/code-smells/SKILL.md) | Find code that passes piece-by-piece review but is wrong as a whole |
| [`blast-radius`](skills/blast-radius/SKILL.md) | Find what a change breaks outside its diff; prove the one safety fact by running code |
| [`create-verification-skill`](skills/create-verification-skill/SKILL.md) | Generate project-local `verify-<app>` harness + feature map |
| [`maintain-verification-skill`](skills/maintain-verification-skill/SKILL.md) | Keep that harness/map honest (source + live pass) |
| [`unslop`](skills/unslop/SKILL.md) | Remove AI writing patterns and restore human voice in prose |
| [`name-it`](skills/name-it/SKILL.md) | Turn a vague description into the precise term: "did you mean X?" |
| [`teach-me`](skills/teach-me/SKILL.md) | Socratic tutoring to mastery, starting from unread material: show, predict, reveal, skill map, spaced review |
| [`design-ui`](skills/design-ui/SKILL.md) | Design, build and review screens: layout, controls, wording, forms, charts |
| [`a11y`](skills/a11y/SKILL.md) | Keyboard, focus, screen-reader, contrast and zoom checks for a UI |
| [`prototype`](skills/prototype/SKILL.md) | Flip through different versions of a UI, then keep the one you pick |
| [`animate`](skills/animate/SKILL.md) | Build an animation, deciding whether, how and how long it should move |
| [`review-animations`](skills/review-animations/SKILL.md) | Review motion code against a high craft bar |
| [`break-ui`](skills/break-ui/SKILL.md) | Stress UI with worst-case data and report what broke |
| [`fix-layout-shift`](skills/fix-layout-shift/SKILL.md) | Find and fix layout shift on load and after interaction |
| [`how`](skills/how/SKILL.md) | Explain how a subsystem works and where code should live |
| [`typescript-best-practices`](skills/typescript-best-practices/SKILL.md) | TypeScript conventions, loaded for .ts/.tsx files |

Default for nontrivial work: **`/do-it`**. The agent also picks it on its own for non-trivial tasks. It routes bug-fix / feature / batch / investigation / pre-merge / docs / verification-harness / figure-it-out and calls leaf skills for you, then finishes the job: review, one improvement pass, recheck and commit. It asks before pushing.

## Subagent roles (Claude Code)

`do-it` and `critique-me` delegate to four roles: `scout`, `worker`, `builder` and `reviewer`. To install them, copy [`skills/do-it/templates/agents/`](skills/do-it/templates/agents/) into `~/.claude/agents/`. Each file sets its model; change it there. Other harnesses can skip this: the skills fall back to generic subagents.

## Project adoption

1. Install the skills.
2. Copy each skill’s `templates/` into your standing agent docs; fill `{{…}}` placeholders.
3. Product detail stays in the project. Skill bodies stay generic.
