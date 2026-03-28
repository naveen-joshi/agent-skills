# Design Token Mapping Reference

Use this reference when translating Figma values into project tokens.
Prefer semantic tokens and existing project conventions over literal one-off values.

## Token Categories

Map Figma design tokens to CSS custom properties following this structure:

### Colors

| Figma Path        | CSS Variable Pattern      | Example                             |
| ----------------- | ------------------------- | ----------------------------------- |
| `Primary/{shade}` | `--color-primary-{shade}` | `--color-primary-500: #3B82F6`      |
| `Neutral/{shade}` | `--color-neutral-{shade}` | `--color-neutral-100: #F3F4F6`      |
| `Success/{shade}` | `--color-success-{shade}` | `--color-success-500: #22C55E`      |
| `Warning/{shade}` | `--color-warning-{shade}` | `--color-warning-500: #F59E0B`      |
| `Error/{shade}`   | `--color-error-{shade}`   | `--color-error-500: #EF4444`        |
| `Surface/*`       | `--color-surface-{name}`  | `--color-surface-elevated: #FFFFFF` |

### Typography

| Figma Style     | CSS Variable Pattern | Properties                                        |
| --------------- | -------------------- | ------------------------------------------------- |
| `Heading/H1`    | `--font-heading-1-*` | `size`, `weight`, `line-height`, `letter-spacing` |
| `Body/Regular`  | `--font-body-*`      | `size: 16px`, `weight: 400`, `line-height: 1.5`   |
| `Caption/Small` | `--font-caption-*`   | `size: 12px`, `weight: 400`, `line-height: 1.4`   |

### Spacing

| Figma Token   | CSS Variable    | Value  |
| ------------- | --------------- | ------ |
| `Spacing/xs`  | `--spacing-xs`  | `4px`  |
| `Spacing/sm`  | `--spacing-sm`  | `8px`  |
| `Spacing/md`  | `--spacing-md`  | `16px` |
| `Spacing/lg`  | `--spacing-lg`  | `24px` |
| `Spacing/xl`  | `--spacing-xl`  | `32px` |
| `Spacing/2xl` | `--spacing-2xl` | `48px` |

### Border Radius

| Figma Token   | CSS Variable    | Value    |
| ------------- | --------------- | -------- |
| `Radius/sm`   | `--radius-sm`   | `4px`    |
| `Radius/md`   | `--radius-md`   | `8px`    |
| `Radius/lg`   | `--radius-lg`   | `12px`   |
| `Radius/full` | `--radius-full` | `9999px` |

### Shadows

| Figma Effect | CSS Variable  | Value                         |
| ------------ | ------------- | ----------------------------- |
| `Shadow/sm`  | `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)`  |
| `Shadow/md`  | `--shadow-md` | `0 4px 6px rgba(0,0,0,0.1)`   |
| `Shadow/lg`  | `--shadow-lg` | `0 10px 15px rgba(0,0,0,0.1)` |

## Conversion Rules

1. **Always use CSS custom properties** — never hardcode values
2. **Prefer semantic names** over literal values: `--color-primary` not `--color-blue-500`
3. **Group tokens in a single file**: `tokens.css` or `:root` block in global styles
4. **Include dark mode variants**: use `[data-theme="dark"]` or `@media (prefers-color-scheme: dark)`
5. **Round fractional values**: Figma often produces `14.5px` — round to nearest whole number

## Angular Token Integration

- Define base tokens in global styles (for example `src/styles.css` or imported `tokens.css`).
- Consume tokens in component stylesheets (`*.component.css`) instead of hardcoded values.
- Keep token names stable; do not rename tokens in component-level overrides.
- Prefer semantic component tokens when available:
  - `--color-bg-surface`
  - `--color-text-primary`
  - `--spacing-content-md`

## Mapping Priority (Highest to Lowest)

1. Existing project semantic token already available
2. Existing primitive token available
3. New semantic token derived from existing primitive
4. New primitive token (only when truly missing)

## Private UI Library Compatibility

- If the project uses an internal UI kit, map Figma tokens to that library's token contract first.
- Do not duplicate library tokens under new names unless there is a documented migration reason.
- Record every newly introduced token in project memory and project instructions.
