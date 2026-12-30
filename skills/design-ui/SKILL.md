---
name: design-ui
description: "Design, build or review a UI: layout, controls, wording, forms, phone and desktop, charts. Use when adding or changing a screen or component, when a UI looks off, cluttered or confusing, or for a redesign. For motion use animate; for worst-case data use break-ui; for keyboard and screen readers use a11y."
metadata:
  author: mattpua
  version: "1.3.1"
---

# design-ui

The person using this screen has never seen it and doesn't know how the product works. Build for them.

The project's design doc and UI rules come first; this skill fills what they don't cover.

## Before building

1. **Open the closest existing screen.** Match its header, controls, layout, empty state and icon states. A visible difference between siblings needs a reason you can name.
2. **State the screen's job** in one sentence: who is here and the one thing they came to do. That thing is on the first screen and is the loudest.
3. **A real design choice** (several layouts that would each work) → *if installed*, Call the Skill tool with `"prototype"`; otherwise build two or three to compare and let the user pick. A redesign changes structure and usefulness; bigger type and new colors are a restyle.

## Rules

### Words

- A label says what happens to the person, in their words. A toggle or setting says its consequence.
- Every word earns its place: no eyebrow labels, taglines, or descriptions that repeat the title or control.
- No initials, symbols or internal terms the reader has to decode.
- Claims about how the system behaves come from the code.
- An error says what happened and what to do next, in plain words: no raw codes or stack text. Longer copy goes through the `unslop` skill.
- Numbers, dates and plurals follow the locale: "1 member", "1,284 members".

### Placement

- Jakob's law: controls sit where other apps and the rest of the product put them.
- Gestalt proximity: a control sits next to what it changes; related things group, unrelated ones separate.
- Fitts's law: frequent and primary targets are big and close.
- Overlay ladder: tooltip → popover → toast → drawer → modal; pick the lightest that works. No toast for a minor confirmation.
- Every screen shows where you are and how to get out.

### Say it once

- An icon, badge or line that repeats the words beside it, or reads the same on every row, goes.
- Visual hierarchy: one thing is loudest; a badge marks only what must stand out.
- Progressive disclosure: show the common path, detail on demand.
- Hick's law: fewer choices; sensible defaults so most people change nothing, with an escape hatch for the rest.
- Tesler's law: complexity that can't go away is absorbed by the system, not the user.

### Controls

- Clickable things look clickable and have hover and pressed states; other things don't look clickable. A row with a hover is clickable as a whole.
- Icon-only controls have a tooltip and an accessible name. Icons go on all of a group or none.
- One primary action per view; destructive actions use the destructive style.
- Anything hover reveals also works on tap.
- Tap targets are at least 44px on phones.
- Esc closes dialogs and popovers; Enter submits a single-field form.
- Truncated text shows the full value on hover or tap.

### Feedback and forms

- Visibility of system status: every action shows progress, then success or an error.
- Doherty threshold: under ~400ms no spinner; longer shows progress with a steady layout (skeleton loader, reserved space).
- An optimistic update that fails rolls back visibly and says so.
- A disabled control says why.
- Save stays on screen in long forms.
- Confirm only what is destructive and hard to undo; otherwise act and offer undo.
- A step that needs a click the person can't guess (sending a code) happens automatically.

### Phone and desktop

- Design at phone width first: one column, full-width controls, no stacked indents or wasted gutters.
- Text inputs are at least 16px on phones, so iOS doesn't zoom.
- Desktop uses its width (list beside map or detail) instead of stretching the phone layout.

### Data and charts

- Pick the chart for the question the person is asking; series must be easy to tell apart. Use the `dataviz` skill when it is installed.
- A value the app already draws (icon, color, glyph) is drawn that way everywhere.
- An empty state shows what the page will look like or the next action.
- Check with sparse, realistic data, not only full demo data.

## Before showing it

Screenshot the real screen at phone and desktop width, plus hover, open, loading, empty and error states (signed out and dark mode where they exist). Fix, then look again:

1. Would a first-time user know what each control does?
2. Is anything clipped, overlapping, wrapping badly, crowded, or alone in a large empty space?
3. Does it match the same thing elsewhere in the app?
4. Can a line, icon or block be deleted?

Then, when they apply and the skill is installed: a screen that renders data → Call the Skill tool with `"break-ui"`. Content that loads async → Call the Skill tool with `"fix-layout-shift"`; without it, reserve the space so nothing moves when it arrives. New controls, dialogs or forms → Call the Skill tool with `"a11y"`. Motion → Call the Skill tool with `"review-animations"`.

**Done when:** every question passes on each screenshot, or you name the state you couldn't capture.

## Review mode

Asked to review, or run as a specialist: apply the rules and the four questions to the changed screens, plus hard-coded colors, spacing or font sizes off the design tokens / spacing scale, edit nothing, and report one row per problem: where, what the person experiences, fix.
