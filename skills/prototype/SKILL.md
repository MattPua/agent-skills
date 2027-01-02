---
name: prototype
description: "Build 2–5 genuinely different versions of a UI piece that can be flipped through live, then promote the one the user picks. Use to workshop or explore design ideas, show options or mockups, or when a design has more than one good answer."
metadata:
  author: mattpua
  version: "1.0.1"
---

# prototype

Adapted from [emilkowalski/skills](https://github.com/emilkowalski/skills) `prototype` (MIT, see [LICENSE.md](LICENSE.md)).

The value is **divergence**: three tints of one idea teach the user nothing.

## Steps

1. **Scope** one component or screen. State in one sentence what it is, where it lives and what it must do.
2. **Recon** the stack, tokens, existing components and what sits around it, so each variant could ship tomorrow.
3. **Name the directions** (default 3, max 5). Each differs on a named axis: layout, density, interaction model, visualization. Two that differ only in color or copy are one.
4. **Build** on an isolated surface that production code never imports. Follow the user's or project's scratch convention; otherwise a dev-only route, or one self-contained HTML file. Show one variant at a time, full size, in realistic surroundings, with a small picker that persists the choice in the URL. Every variant works: real interactions, realistic data.
5. **Check** each at phone and desktop width with no console errors, then Call the Skill tool with `"design-ui"`, *if installed*, for the bar each must meet.
6. **Hand off**: URL or path, then one line per variant with its axis and its cost. Stop; the choice is the user's.
7. **On a pick**, build it into the real screen with the project's components and remove the prototype route. Keep scratch files the user's convention keeps.

Another round adds new variants beside the old ones; earlier ones stay as they were.
