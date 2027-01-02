# Working with subagents

Read this before launching a subagent for a playbook step.

## Whether to delegate

Delegate work that is independent and either large to read or able to run in parallel. Do it yourself when it takes a handful of tool calls, or when explaining it would take as long as doing it.

## Which role

Pick a role, not a model. The installed agent with that name sets the model; if there is none, use a generic subagent with the role's limits in the brief. Ready-made agents for Claude Code are in `templates/agents/`.

| Role | Give it | Limits |
| --- | --- | --- |
| `scout` | Finding code, listing callers, factual questions across files | Read-only; reports facts, not verdicts |
| `worker` | A change whose files, behavior and check are already known | Its diff is always reviewed |
| `builder` | An open design, shared code, data, auth, concurrency | Its diff is always reviewed |
| `reviewer` | Bugs in a diff | Read-only; for a pre-merge review, run two on different models |

- Unsure between `worker` and `builder`: if you can't write down the expected behavior and the check, it is `builder`.
- If a `worker` fails the same task twice, fix the brief or move it to `builder`. Don't run it a third time.
- Two reviewers on the same model mostly repeat each other. Change the model, not the count.

## The brief

A subagent knows only what the brief says. Include the goal, the files it may touch, what is already known or ruled out, the check that proves it done, and what to report back.

## Running several

- **One writer per file.** Split parallel writers by file. If they must overlap, give each its own git worktree or run them one after another. A worktree that also needs a running app can be heavy: pick a mode from `playbooks/batch.md` → Weigh the stack first.
- **Nobody edits code under review** until the reviewers report.
- **Only the main agent** commits, pushes, stashes or switches branches.

## When they report

- Check each finding against the code before fixing it, including whether something upstream already prevents it.
- Read the diff yourself. Passing tests don't show that a caller's behavior stayed the same.
- For repeated reviews, stop by `critique-me` → Repeat rounds. Don't loop on a score, unless the user set a target: then `do-better` → Stopping.
