# Batch

Several separate tasks handed over at once. Finish them all, then come back once.

1. List the tasks, each with its done check and the files it will probably touch. Ask every question that would block a task now, in one go. Tasks that touch the same files or depend on each other become one lane, done in order.
2. Weigh the stack and pick a mode (below). Say which mode and why in one line, then start.
3. Do each task by its own playbook (bug fix, feature, ...). Brief subagents per `references/swarm.md`.
4. Run **Finish** steps 1–4 on each task as it lands, from the main agent. One task, one commit or branch, so any of them can be dropped alone.
5. A task that gets stuck: note the blocker, leave it uncommitted and out of the others' way, and go on to the next.
6. Merge lanes one at a time if the project's rules call for it, rerunning the checks after each. Remove the worktrees and stop the servers you started.

## Weigh the stack

Splitting the code is cheap; running the app several times often isn't. Decide from the project, not from habit:

- **The project says how** (agent docs, a workspace script, a stated limit) → follow it.
- **Otherwise look before starting anything:** what the dev setup runs (containers, databases, queues, workers), what an install and a first build cost in time and disk, whether ports and databases can be separate per copy, how much memory and disk is free, and what is already running.

| Mode | When | How |
| --- | --- | --- |
| **Separate** | One copy is light: a dev server and a local file database, quick install | A worktree and a running app per lane, 2–4 at once, fewer if memory is short |
| **Shared stack** | Running the app is heavy, but installing and checking code is cheap | A worktree per lane for editing, typecheck and unit tests. One running stack, used by one lane at a time for runtime proof |
| **One at a time** | Installs or builds are heavy too, or tasks change the schema or shared services | One checkout, one stack, tasks in order, each committed before the next. Run only reading, planning and review in parallel, as read-only subagents |

- Can't tell → **One at a time**. A slower batch beats a machine that grinds to a halt.
- In the two lighter modes, start one lane first. Check memory and disk once it runs, then add the rest or drop down a mode.
- On a shared stack, put tasks with migrations last, so the others don't run against a changed database.
- Reuse a stack that is already running. Never start a second heavy one, or stop one you didn't start, without asking.

**Reply:** one line per task (done and proved, or blocked and why), with a picture when there is something to see, the mode used, then one question covering every push and open decision.
