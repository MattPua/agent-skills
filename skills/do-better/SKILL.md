---
name: do-better
description: "Score work out of 10 with unbiased judges who haven't seen the chat, then improve it and score it again. Use when the user asks to judge, rate or rank a design, concept, name, copy or finished change, wants unbiased or blind judges, or asks 'can we do better', 'anything we can do better', 'make it better'. For bugs in a diff before merging use critique-me."
metadata:
  author: mattpua
  version: "1.0.0"
---

# do-better

The agent that made the work is a poor judge of it. Fresh judges find what it stopped seeing; the agent then checks what they say and fixes what holds up.

## Pick the mode

| The user says | Mode | Edits |
| --- | --- | --- |
| "judge this", "rate it out of 10", "unbiased judges" | **Judge**: step 1, 2, then report | None |
| "anything we can do better?", "what can we do better?" | **Ideas**: step 1, your own reread plus one judge, then up to 5 improvements, best first | None |
| "can we do better", "do better", "make it better" | **Improve**: every step | Yes |

- Asked for both ("judge it, and can we do better") → Improve.
- The user named what's wrong ("the cards are hard to read, can we do better") → Improve, aimed at that. Their complaint is the finding; skip the first judging.
- "Yes" or "do it" after Judge or Ideas → continue at step 3 with those findings.

## Steps

1. **Scope.** The thing the user named, otherwise the last thing finished in this conversation. Write down what was asked for in the user's words, and who it is for.
2. **Judge.** Launch the judges in parallel (see Judges). Wait for all of them.
3. **Check the findings.** Look at each one in the real work. Drop the ones that are wrong, already handled, or against something the user decided. A problem two judges raise separately goes first.
4. **Improve.** Fix what holds up, is inside the original ask and is small. Aim at the biggest complaint, not the easiest. If the judges say the idea itself is weak, polish won't help: propose a different direction and let the user choose. List anything bigger, or that changes what was asked for, instead of doing it.
5. **Prove it still works.** Run the project's checks on what changed and look at the result.
6. **Judge again, once.** New judges, same angles and brief, with no mention of the first round. If a new complaint comes from your fix, correct it. Then stop.

Keep earlier versions when the user's or project's scratch convention says to: add the improved one beside them.

## Judges

**How many:** 2 for something small, 3 for a screen, a concept or a finished feature. One if the user asks for "a judge". No subagents available → score it yourself, and say the score isn't independent.

**Angles:** give each judge a different one that fits the work.

| Work | Angles to choose from |
| --- | --- |
| Screen or visual | First-time user trying to do the main task; visual designer; someone on a phone |
| Concept or plan | The person it's for; a skeptic looking for why it fails; someone who has to build or run it |
| Name or copy | The target reader; a brand or copy editor |
| Code or architecture | The next maintainer; someone running it in production |

An angle the user names ("a brand designer") always gets a seat.

**The brief holds only:**

- what was asked for, who it's for, and hard limits the user set
- the work itself: file paths, a URL, or screenshots. For UI, take the screenshots once yourself (phone and desktop) and hand all judges the same files, so they don't each start a server or browser
- the judge's angle, and the scale below
- that it is read-only, and what to return: a score, the one thing that works best, and up to 3 problems, each with where it is, who it hurts and a concrete fix

**Leave out** who made it, how it was made, earlier scores, other judges' views, what changed since last time, and which parts you are unsure of. Each of these pulls the score.

**Scale:** 5 works but is forgettable, 7 good enough to ship, 9 as good as the best examples of its kind, 10 nothing to fix. Ask for the honest number, including a low one.

## Stopping

One improve round by default. Judges always find something, and a one-point move between rounds can be noise.

If the user sets a target ("until it's a 9"), repeat steps 3–6 with new judges each round. Stop at the target, after 3 rounds, or when a round doesn't raise the score, and say which it was. Never brief judges on the target.

## Report

Keep it short:

- **Score:** each judge's angle and number, before → after. Show the spread; don't hide a low score in an average.
- **Changed:** what is different now.
- **Left:** bigger ideas for the user to decide, and any judge complaint you rejected, with the reason.

Report the after score even when it dropped.
