# Layout Pattern Reference

## Figma Auto-Layout → CSS Mapping

Use this reference during Step 5/6 of figma-to-code workflow.
Always map layout to semantic, maintainable HTML/CSS first, then tune for parity.

### Horizontal Auto-Layout → Flexbox Row

```
Figma: direction=horizontal, gap=16, padding=24
CSS:   display: flex; gap: 16px; padding: 24px;
```

### Vertical Auto-Layout → Flexbox Column

```
Figma: direction=vertical, gap=12, padding=16
CSS:   display: flex; flex-direction: column; gap: 12px; padding: 16px;
```

### Nested Auto-Layout → Consider Grid

When you see multiple nested auto-layouts forming a 2D grid pattern:

```
Figma: vertical > [horizontal, horizontal, horizontal] (repeating same structure)
CSS:   display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px;
```

### Fill Container → flex: 1

```
Figma: child has "Fill container" width
CSS:   flex: 1; (or flex-grow: 1)
```

### Fixed Width → explicit width

```
Figma: child has fixed width 200px
CSS:   width: 200px; flex-shrink: 0;
```

### Hug Contents → auto

```
Figma: child has "Hug contents"
CSS:   width: auto; (default, no explicit width needed)
```

## Common Page Layouts

### Sidebar + Content

```css
.layout {
  display: grid;
  grid-template-columns: 260px 1fr;
  min-height: 100vh;
}

@media (max-width: 768px) {
  .layout {
    grid-template-columns: 1fr;
  }
}
```

### Header + Content + Footer

```css
.layout {
  display: grid;
  grid-template-rows: auto 1fr auto;
  min-height: 100vh;
}
```

### Card Grid (Responsive)

```css
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: var(--spacing-lg);
}
```

### Centered Content (Max Width)

```css
.container {
  width: 100%;
  max-width: 1200px;
  margin-inline: auto;
  padding-inline: var(--spacing-lg);
}
```

## Figma Constraints → CSS Positioning

| Figma Constraint | CSS Equivalent                         |
| ---------------- | -------------------------------------- |
| Left & Right     | `width: 100%` or `left: 0; right: 0;`  |
| Top & Bottom     | `height: 100%` or `top: 0; bottom: 0;` |
| Center           | `margin: auto` or `place-self: center` |
| Scale            | Use `%` units or `fr` in grid          |
| Fixed (top-left) | Default flow position, no special CSS  |

## Angular Template Mapping

### Repeating items

Use Angular control flow with explicit tracking:

```html
@for (card of cards(); track card.id) {
<app-stat-card [card]="card" />
} @empty {
<p>No data available.</p>
}
```

### Conditional sections

Use `@if` / `@else` instead of deeply nested ternaries:

```html
@if (isLoading()) {
<app-skeleton-grid />
} @else {
<section class="grid">...</section>
}
```

### State variants

Map Figma variants to class bindings:

```html
<button
  class="btn"
  [class.btn--primary]="variant() === 'primary'"
  [class.btn--danger]="variant() === 'danger'"
  [disabled]="disabled()"
>
  {{ label() }}
</button>
```

## Decision Rules

1. **Use Flexbox** for single-direction layouts (navbar, button group, form row)
2. **Use Grid** for 2D layouts (page grid, card grid, dashboard)
3. **Avoid `position: absolute`** unless it's a tooltip, dropdown, or modal overlay
4. **Use `gap`** instead of margins between siblings
5. **Use `min-width: 0`** on flex children that contain text (prevents overflow)
6. **Prefer document flow over pixel offsets** — absolute values are last resort
7. **Implement in small sections** and visually compare each section before moving on
