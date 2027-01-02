# Worst-Case UI Data & Overflow Reference

Realistic values and CSS failure signatures that break UI components built against clean demo data. Every test value must be plausible or backed by the validation schema / DB column / API contract ("no limit found" on a user-written string is itself a finding).

Use `example.com`, `example.org`, or `.test` for emails and URLs.

## Failure signatures (what breaks and the exact fix)

| What you see | Cause | Fix |
| --- | --- | --- |
| Avatar or icon squished into an oval or pill | Flex child shrinking | `flex-shrink: 0` on avatars, icons, and fixed-size boxes |
| Text overflows its box instead of wrapping or truncating | Flex/grid child has `min-width: auto` | `min-width: 0` on the text column (`minmax(0, 1fr)` in grid) |
| Email or URL runs past the edge | No break opportunities in string | `overflow-wrap: anywhere` (not `word-break: break-all` on headings) |
| Trailing action (••• menu, button) pushed off-screen or clipped | Middle content took all space | `min-width: 0` on middle, `flex-shrink: 0` on trailing action |
| Badge wraps onto two lines | Badge allowed to shrink | `white-space: nowrap; flex-shrink: 0` on badge; let adjacent text yield |
| Avatar centered against a 3-line name looks adrift | `align-items: center` on variable-height rows | `align-items: flex-start` once text can wrap |
| Wrong initials (`"CI"` for "… Montgomery III", `""` for emoji-first) | `.split(' ')[0][0]` / `.charAt(0)` | Grapheme clusters (`Intl.Segmenter`), skip suffixes (Jr, Sr, II, III), fallback icon |
| Orphaned `—` or blank line for missing optional field | Placeholder rendered unconditionally | Omit the line, or reserve height deliberately |
| `"1 members"`, `"0 member"`, `"1284"`, `"0.30000000000000004"`, `"NaN"` | Hardcoded plural or raw number | `Intl.PluralRules` and `Intl.NumberFormat` with locale; guard `null`/`undefined` |
| Numbers jitter on update or misalign in columns | Proportional digits | `font-variant-numeric: tabular-nums` |
| Long translated button label overflows | Fixed `width` on button | Content width + `min-width`, never fixed `width` |
| Tall diacritics/scripts (Vietnamese, Thai) clipped top/bottom | Tight `line-height` + `overflow: hidden` | Looser `line-height` or avoid vertical clipping |
| Broken-image icon in avatar, or stretched aspect ratio | Missing `onError` fallback or `object-fit` | Fall back to initials in same-sized box; `object-fit: cover` |
| Truncated text with no way to read full value | `text-overflow: ellipsis` alone | Tooltip / `title` + full value in detail view; middle-truncate when items differ at the end (`Q3-report…v12.pdf`, shared email domains, UUIDs) |
| Scrolling 1,000+ rows stutters | Unvirtualized, unpaginated list | Paginate or virtualize |
| Raw `<b>`, `&amp;`, or `**text**` rendered | Wrong escaping layer | Escape once at render; never `dangerouslySetInnerHTML` user strings |

## Truncate, wrap, or clamp (choose per field)

- **Wrap**: primary identifiers (names, detail titles).
- **End-truncate**: secondary metadata where the prefix carries meaning (role, preview) — always with a way to read the rest.
- **Middle-truncate**: file names, hashes, paths, emails sharing a domain.
- **Clamp** (`line-clamp-2`): multi-line card previews so card heights stay predictable.
- **Never truncate**: numbers, amounts, dates, or values people compare.

## Worst-case values catalog

- **Names**: `Aleksandra Wiśniewska-Kowalczyk` (long hyphenated), `Christopher Alexander Montgomery III` (suffix), `J` (1 char), `Đặng Thị Ngọc Hân` (stacked diacritics), `王秀英` (CJK, no spaces), `نور الهدى عبد الرحمن` (RTL, needs `dir="auto"`), `👩🏽‍💻 Priya` (ZWJ emoji), missing name (email-only fallback).
- **Unbreakable strings**: `bartholomew.fitzgerald@northwind-industries-holdings.example.com`, `first.last+billing-notifications@example.com`, `https://example.com/workspaces/acme/projects/q3-launch/docs/9f8e7d6c5b4a?tab=comments&filter=unresolved`, `Q3 Board Deck — FINAL (revised) v12 [approved by legal].pdf`.
- **Labels & user text**: `Benachrichtigungseinstellungen` (30-char single word), 12+ tags on one item (needs `+N` overflow), newline pasted into single-line field, 2,000-char description, `<script>alert(1)</script>` / `&amp;`.
- **Numbers & counts**: `0`, `1`, `1284`, `1000000`, `-42.5`, `0.1 + 0.2`, `142%` / `-3%`, `null` / `undefined`, live `99` → `100`.
- **Collections & states**: `0` items (empty state), `1` item, `pageSize` and `pageSize + 1` (off-by-one pagination), `1,000+` items, loading skeleton, API error (no raw `TypeError`), partial optional fields across sibling rows, disabled/no-permission row, current user ("You") in list.
- **Environment**: real container width (e.g. 280px sidebar), `320px` phone, `2560px` ultrawide, `200%` browser zoom, dark mode, `dir="rtl"`, touch device (hover-only `•••` actions are unreachable).
