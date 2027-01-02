# Review triage

Run before deep review. List applied skills (and skips) in the report.

## Skill triage

Read each matching **installed** skill (or cited standing rule). Apply checklists to **changed code only**. Always Call the Skill tool with `"living-docs"` when agent-config / docs triage matches (if living-docs is installed).

## Agent config / docs triage → living-docs

When the diff includes agent guide, standing rules, skills, anti-patterns, architecture map, or launcher config:

- Correct placement; no thin duplicates; prefer extend over new file.
- Flag mis-placement as Warnings.

## Doc drift → living-docs

Runs on every diff that changes behavior (skip docs-only, copy/style-only, tests-only). Find docs that describe the changed area: the binding's docs table, architecture maps, `docs/`, READMEs, and grep for the changed route/table/function/flag names across `*.md`.

- A doc whose statement is now false, or that describes this area and omits the new behavior (new status code, column, limit, flow step, client impact) → **Warning: Doc drift**, quoting the stale line and the fact that replaced it.
- Draft the update in **Agent config follow-up** (file + section + new text) for the invoking agent; don't edit agent docs yourself.
- Report which docs were checked even when none drifted.

## Agent config follow-up → living-docs

When the diff introduces a pattern that should be a standing rule but isn’t covered:

- Draft **Agent config follow-up** for the invoking agent (Gap + Call the Skill tool with `"living-docs"` + Action required).
- Do not edit agent guide / standing rules / anti-patterns yourself as the review specialist.

## Reuse

Deepen when the diff adds any helper, component, query, schema, constant, type, or parser — new or moved. Grep the whole repo and installed dependencies for equivalents (not just other files in the diff); apply when clear. Never describe new code as “removing a duplicate” without that search.

Name and behaviour searches miss shapes. Also search **by structure**:

- **Unnamed shapes count.** Inline object types (props, params, column/JSON types, type fields) are inventory, not just named symbols.
- **Same fields, new name.** Grep a new type's distinctive field combination across shared types, the schema, and every app. Equal → reuse; superset/subset → extend (`&`, `Pick`, `Omit`), don't redeclare.
- **Repeated inline shape** in two or more places → one named type in the shared types module.
- **Consumer-named shape.** A type named for one component whose fields describe a general entity (address, hours, contact) → name it for the entity; consumers derive from it.
- **Implementation-derived entity type** (`ReturnType<typeof fn>`, `typeof value`) standing in for a domain entity → give the entity its own type.
- **Hand-rolled utility types** → look for an exported equivalent first (e.g. a transaction type from the DB package).
- **Copy-only component.** Diff a new component against same-role siblings (same file-name pattern). Differs only in strings, ids, or row type → one parameterized component.

A reuse pass that reports no structural search is incomplete; list it under triage skips.

## Tests

For every test added or changed, and every changed branch without one:

- **Value gate.** Name the realistic regression the test catches and what a user or the business loses if it breaks. No answer → the test shouldn't exist.
- **Not worth a test:** the simplest/default case alone, cosmetic order or formatting, a branch another test already reaches, a mock-in/same-out pass-through, constants.
- **Missing:** changed branches, side effects, and failure paths with real consequences and no test → list them.

## Assumptions

List what the changed code silently assumes, then break each assumption with concrete inputs or an event order and the wrong result. Skip axes the diff doesn't touch.

- **Data age.** Unknown fields survive load→save; a removed or renamed variant with saved instances gets a migration or alias; exports re-import.
- **Trust.** Anything another user, an import or a URL can write is validated before use. Lookups keyed by user strings use own-property checks or `Map` (`__proto__`, `constructor`). Nulls and empties where the schema is loose.
- **Timing.** Race conditions: navigate, unmount, reload, tab switch or a second click while work is pending; pending writes lost on leave; background-tab timers paused; state read before it loads; check-then-act on the server; outer `db` pool called inside a transaction (takes a second connection, can deadlock without a pool connect timeout, and skips rollback).
- **Idempotency.** Retries and double submit don't double-apply.
- **Eventual consistency.** A read right after a write (replica, cache, queue, search index) may be stale.
- **Breaking change.** Old clients, saved data and callers keep working (backwards compatible) or are migrated. Locks: taken in the same order as every other path that takes them, no slow work (compiles, queries, network) while a row lock is held, and the instance re-read under the lock before it is checked or saved (a stale in-memory copy writes old fields back). The object you authorized must be the object you act on: a second lookup after the permission check (by a non-unique key, a request ID, a re-query by name or slug) reuses the authorized object or checks again.
- **Defaults and inheritance.** Empty arrays/objects falling back to defaults by accident; inherited settings (global ranges, filters, locks, permissions) honored by every new path; read-only or locked modes disable every control that changes the value.
- **Cardinality.** Code meant to handle many sources, series or targets uses all of them, not `items[0]`.
- **Size.** State the realistic maximum of every user- or query-controlled size (rows, items, string length, nesting, table growth). Unbounded → cap, limit or index.
- **Domain.** Timezones and DST, inclusive vs exclusive bounds, calendar intervals, bucketed or ranged values, single vs multi values keeping their type.

## Performance

For each loop, render, query or export over a collection, at realistic sizes: nested scans where a map would do, the same work repeated per render or per item, full materialization when a summary is needed, DB lookups without a matching index. Where the cost is unclear, benchmark with a synthetic input and report the number.

## Sibling parity

When the diff adds a page, flow, or component that has a same-role sibling elsewhere in the app:

- Open the sibling and the new one side by side (code, and the running UI when available). List every difference: sections, controls, copy patterns, formatters, empty states, child components (filters, maps, popups, items).
- Each difference is either forced by the data or a finding. Shared pieces should be shared modules, not copies.
- Behaviour that varies by role, mode, or lifecycle state: list each variant and whether the diff handles it.

## Threat model

When auth surfaces, public APIs, tokens/keys, uploads, SSRF-ish fetches, exports/imports, share links, agent tool calls, or expanded authorization change:

1. In-process authz from the project binding always.
2. Delegate to a security agent/skill only if installed; give it `references/security.md` as the bar for what counts as a finding.
3. Otherwise run `references/security.md` in-process: candidate gate, method, and the "Where bugs hide" sections that match the diff.
4. **Every reader.** Grep for every place the new data is copied to or read from (search index, audit or activity log, cache, export, notification, analytics event, captured error message). For each, show where it enforces the source's per-object access; "uses the same resource" is not evidence. No user content or PII in telemetry.
5. **Every representation.** For a new gate, list each form the gated thing can take and show the gate sees it: a reference or alias to it, the same query under another type or nested inside another, raw SQL/HogQL reaching the same tables, a malformed value in the field the gate reads (list, dict, null where a string is expected must not 500).
6. Report each finding with its status (confirmed / needs validation) and severity per that file; put ship posture in the report.

## Optional steps and paid calls

When the diff adds a cache, LLM or network call:

- A failure in an optional step (cache read/write, enrichment, background notes) must not fail the parent; check every call sits inside the fallback.
- Billable calls are bounded (output cap, input cap) and not repeated for the same input under concurrent fan-out.
- Nothing user-written goes into logs, exception payloads, prompts shared across users, or a cache that outlives the source's deletion.
- A model asked to select or copy is checked to have done so; its output is untrusted input.

## Product / performance / build simplicity

Add sections when the project binding’s signals match. Skip docs-only, copy/style-only, tests-only, or isolated one-line fixes.

## Auto-fix vs hand off

**Apply:** clear bugs, one-obvious-fix rule violations, named reuse targets, obvious trims, local perf/authz fixes.

**Hand off:** product decisions, agent-config docs, ambiguous refactors, threat posture without a mechanical fix, uncertain findings.
