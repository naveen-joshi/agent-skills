# Component API Reference

> This file is updated as new components are created. It serves as the authoritative reference for the component library.

## How to Read This File

Each component entry includes:

- **Import**: How to import the component
- **Props**: TypeScript interface
- **Variants**: Available visual variants
- **Usage**: Code examples

---

## Components

> No components created yet. This file will be populated as the UI Wizard creates components.
>
> Example entry format:
>
> ### Button
>
> **Import**: `import { Button } from '@/components/Button'`
>
> **Props**:
> | Prop | Type | Default | Description |
> |------|------|---------|-------------|
> | variant | `'primary' \| 'secondary' \| 'ghost'` | `'primary'` | Visual style |
> | size | `'sm' \| 'md' \| 'lg'` | `'md'` | Size variant |
> | disabled | `boolean` | `false` | Disabled state |
> | loading | `boolean` | `false` | Shows spinner, disables interaction |
> | onClick | `() => void` | — | Click handler |
>
> **Usage**:
>
> ```tsx
> <Button variant="primary" size="lg" onClick={handleSubmit}>
>   Submit
> </Button>
> ```
