# 004 — Fix bouncy submit button hover

- **Status**: TODO
- **Commit**: 4cefcdb
- **Severity**: LOW
- **Category**: Origin, physicality & cohesion
- **Estimated scope**: 1 file (src/style.css)

## Problem

The submit button arrow uses a bouncy bezier curve (`1.275`) on hover. This breaks cohesion with the rest of the crisp, deliberate motion across the site (which strictly sticks to strong ease-outs). Bouncy easings feel out of place on standard UI form submissions.

```css
/* src/style.css:192 — current */
#submit-brief svg { transition: transform 200ms cubic-bezier(0.175, 0.885, 0.32, 1.275); }
```

## Target

```css
/* target src/style.css */
#submit-brief svg { transition: transform 200ms var(--ease-out); }
```

## Repo conventions to follow
- Use existing `--ease-out` token for entry/exit/transform.

## Steps
1. Edit line 192 in `src/style.css` to replace the cubic-bezier with `var(--ease-out)`.

## Boundaries
- Do NOT touch other SVG styling.

## Verification
- **Mechanical**: Validate CSS.
- **Feel check**: Hover over the submit button and ensure the arrow slides right crisply without springing back.
- **Done when**: The animation uses `--ease-out` and does not bounce.
