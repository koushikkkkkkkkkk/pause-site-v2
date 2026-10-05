# 003 — Fix form field color transition

- **Status**: TODO
- **Commit**: 4cefcdb
- **Severity**: LOW
- **Category**: Easing & duration
- **Estimated scope**: 1 file (src/style.css)

## Problem

Form fields transition the `background` shorthand using `var(--ease-out)`. Hover/color changes should name exact properties (`background-color`) and use `ease`.

```css
/* src/style.css:183 — current */
.form-field input, .form-field textarea, .brief-fallback { width: 100%; min-height: 48px; border: 1px solid rgba(255, 255, 255, 0.15); border-radius: 8px; background: rgba(255, 255, 255, 0.02); color: var(--text); padding: 14px 16px; transition: border-color 200ms var(--ease-out), background 200ms var(--ease-out); outline: none; }
```

## Target

```css
/* target src/style.css */
.form-field input, .form-field textarea, .brief-fallback { width: 100%; min-height: 48px; border: 1px solid rgba(255, 255, 255, 0.15); border-radius: 8px; background: rgba(255, 255, 255, 0.02); color: var(--text); padding: 14px 16px; transition: border-color 200ms ease, background-color 200ms ease; outline: none; }
```

## Repo conventions to follow
- Explicit property names and `ease` for colors.

## Steps
1. Edit line 183 in `src/style.css` to replace `background 200ms var(--ease-out)` and `border-color 200ms var(--ease-out)` with `border-color 200ms ease, background-color 200ms ease`.

## Boundaries
- Do NOT touch layout properties.

## Verification
- **Mechanical**: Visual check of css.
- **Feel check**: Focus a form field and verify color transition feels natural.
- **Done when**: `background` shorthand is removed from transitions.
