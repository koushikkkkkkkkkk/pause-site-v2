# 001 — Fix nav indicator width layout thrashing

- **Status**: TODO
- **Commit**: 4cefcdb
- **Severity**: HIGH
- **Category**: Performance
- **Estimated scope**: 2 files (src/style.css, src/main.js), small

## Problem

The navigation indicator animates `width` using a CSS transition. Animating layout properties runs on the CPU, triggering layout recalculation and paint on every frame, which can cause dropped frames under load.

```css
/* src/style.css:70 — current */
.nav-indicator { position: absolute; left: 0; top: 0; bottom: 0; background: rgb(255 255 255 / .15); border: 1px solid rgb(255 255 255 / .1); box-shadow: 0 4px 12px rgb(0 0 0 / .1); border-radius: 999px; z-index: -1; transition: transform 0.4s cubic-bezier(0.77, 0, 0.175, 1), width 0.4s cubic-bezier(0.77, 0, 0.175, 1), opacity 0.2s cubic-bezier(0.23, 1, 0.32, 1); opacity: 0; pointer-events: none; }
```

```javascript
/* src/main.js:37-38 — current */
  indicator.style.width = `${rect.width}px`;
  indicator.style.transform = `translate3d(${rect.left - parentRect.left}px, 0, 0)`;
```

## Target

The exact end state. We will animate `transform: scaleX()` and set `transform-origin: left center` so the width animates via GPU.

```css
/* target src/style.css */
.nav-indicator { position: absolute; left: 0; top: 0; bottom: 0; width: 1px; background: rgb(255 255 255 / .15); border: 1px solid rgb(255 255 255 / .1); box-shadow: 0 4px 12px rgb(0 0 0 / .1); border-radius: 999px; z-index: -1; transition: transform 0.4s cubic-bezier(0.77, 0, 0.175, 1), opacity 0.2s cubic-bezier(0.23, 1, 0.32, 1); opacity: 0; pointer-events: none; transform-origin: left center; }
```

```javascript
/* target src/main.js */
  indicator.style.transform = `translate3d(${rect.left - parentRect.left}px, 0, 0) scaleX(${rect.width})`;
```

## Repo conventions to follow

- Existing easing functions are maintained.
- Use explicit hardware-accelerated transforms like `translate3d`.

## Steps

1. Edit `src/style.css:70` to remove `width` from the `transition` list, add `transform-origin: left center;`, and set a base `width: 1px;`.
2. Edit `src/main.js:37-38` to remove the `indicator.style.width` assignment.
3. Edit `src/main.js` to update the `indicator.style.transform` assignment to include `scaleX(${rect.width})`.

## Boundaries

- Do NOT touch other components.
- Do NOT change markup/structure.
- Do NOT add new dependencies.

## Verification

- **Mechanical**: Ensure the site runs (`npm run dev`) and no JS errors are present.
- **Feel check**: Hover over nav items and ensure the indicator slides and resizes smoothly.
  - In DevTools, set playback to 10% (Animations panel) and confirm the highlight moves without visual tearing.
- **Done when**: The indicator accurately matches the width of active nav links while exclusively animating the `transform` property.
