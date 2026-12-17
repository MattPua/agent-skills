---
name: name-it
description: "Suggest the precise term when the user describes something vaguely (\"it jumps\", \"feels slow\", \"too much whitespace\", \"nothing happens when I click\"), as a short \"did you mean X?\" line before doing the work. Use whenever a request describes a UI, UX, motion, layout, code-shape or reliability problem in plain words instead of naming it, or when they ask \"what's the word for…\"."
metadata:
  author: mattpua
  version: "1.0.0"
---

# name-it

People often know what they want but not its name. Give them the word, so they learn it and so you build the right thing.

## When a request is vague

1. Match their phrasing against `references/terms.md` (the "I might say" phrases first, then meanings). Use your own knowledge for anything not listed.
2. Open the reply with one line, before the work:
   `Did you mean **Layout shift** (content moving after it renders)?`
   Two close candidates → `**Layout shift** or **Jank**?` with a 5-word gloss each.
3. Confident (one clear match) → say the line and carry on with that reading. Unsure and the readings lead to different work → ask which one first.
4. Skip it when they already used the right term, or when the match would be obvious filler.

## When they ask "what's the word for…"

Give the best term, a one-line meaning, and up to two near misses with how they differ. When it is on the list, link its entry: `https://mattpua.com/docs/software/vocabulary#<id>`.

## Keep the list growing

A term you suggested that isn't in `references/terms.md` and they accepted → mention it could be added to the term list. Don't edit the page unless asked.
