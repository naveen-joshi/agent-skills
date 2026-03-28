---
applyTo: "**/*.css,**/*.scss"
---

# CSS & Styling Instructions

## Design Tokens

- Use CSS custom properties (`var(--color-primary)`) for all themeable values
- Token categories: `--color-*`, `--spacing-*`, `--font-*`, `--radius-*`, `--shadow-*`, `--z-*`
- Never hardcode colors, font sizes, or spacing values — always reference tokens
- Define tokens in a single source-of-truth file (e.g., `tokens.css` or `:root` block)

## Architecture

- Use component-scoped styles: colocate the stylesheet with its component (e.g., `user-profile.component.css`)
- Use Angular's `ViewEncapsulation.Emulated` (default) to scope styles to the component
- Use a global stylesheet only for resets, token definitions, and base typography
- Follow BEM-like naming within component stylesheets: `.card`, `.card__header`, `.card--highlighted`
- One stylesheet per component — avoid shared style files except for tokens and resets

## Layout

- Use CSS Grid for 2D layouts (page grids, dashboards, card grids)
- Use Flexbox for 1D layouts (navbars, button groups, form rows)
- Avoid fixed widths — prefer `min-width`, `max-width`, and `fr` units
- Use `gap` instead of margins between flex/grid children
- Use `clamp()` for fluid typography and spacing

## Responsive Design

- Mobile-first: write base styles for mobile, add `@media (min-width: ...)` for larger screens
- Breakpoints: `--bp-sm: 640px`, `--bp-md: 768px`, `--bp-lg: 1024px`, `--bp-xl: 1280px`
- Use relative units (`rem`, `em`, `%`, `vw`) over absolute (`px`) where appropriate
- Test at standard breakpoints and between them

## Naming Conventions

- Class names: camelCase in CSS Modules (`styles.cardHeader`)
- Keyframe animations: descriptive names (`fadeIn`, `slideUp`, `pulseGlow`)
- Custom properties: lowercase kebab-case with category prefix (`--color-surface-elevated`)

## Performance

- Avoid `@import` in CSS — use bundler imports instead
- Minimize use of `!important` — restructure specificity instead
- Use `will-change` sparingly and only on elements that actually animate
- Prefer `transform` and `opacity` for animations (GPU-composited)

## Accessibility

- Never use `display: none` to hide content meant for screen readers — use `.sr-only` utility
- Ensure focus indicators are visible and use `outline` (not just color change)
- Respect `prefers-reduced-motion` — wrap animations in `@media (prefers-reduced-motion: no-preference)`
- Maintain sufficient contrast ratios for all text and interactive elements
