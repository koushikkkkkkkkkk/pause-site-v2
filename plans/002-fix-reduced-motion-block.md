# 002 — Fix scorched-earth reduced motion block

- **Status**: TODO
- **Commit**: 4cefcdb
- **Severity**: MEDIUM
- **Category**: Accessibility
- **Estimated scope**: 1 file (src/style.css), small

## Problem

The global `prefers-reduced-motion` media query uses a heavy-handed `transition: none !important`. This kills all transitions, including colour fades and opacity transitions which users who require reduced motion still rely on for legibility and feedback.

```css
/* src/style.css:276-279 — current */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
  html { scroll-behavior: auto; }
  .button:hover, .button:active, .service-select:active, .download-brief:active { transform: none; }
}
```

## Target

Disable movement (transform-based transitions) globally but allow other transitions like colour and opacity to persist. Reduced motion means gentler, not zero.

```css
/* target src/style.css */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; }
  html { scroll-behavior: auto; }
  .button:hover, .button:active, .service-select:active, .download-brief:active { transform: none !important; }
  .js .nav-links { transition-property: opacity, visibility !important; transform: none !important; }
  .nav-indicator { display: none !important; }
  .button, .service-select, .download-brief, .nav-links a, .nav-stroke, .service-select::before, .service-select::after { transition-property: opacity, background-color, border-color, color !important; transform: none !important; }
}
```

## Repo conventions to follow

- Append the rules directly inside the existing `@media (prefers-reduced-motion: reduce)` block.

## Steps

1. Edit `src/style.css:276` to replace the `transition: none !important` wildcard with the targeted transition overrides above.
2. Remove the old `transition: none !important` from `*, *::before, *::after`.

## Boundaries

- Do NOT touch other components.

## Verification

- **Mechanical**: Ensure CSS parses correctly.
- **Feel check**: Enable "Reduced Motion" in your OS or DevTools. Hover over the "Add to brief" buttons and form fields.
  - Confirm that elements no longer move (e.g. arrows don't slide, dropdowns don't translate).
  - Confirm that background colors and border colors *do* still fade smoothly over 160ms.
- **Done when**: Movement is killed, but opacity and color fades remain intact.
