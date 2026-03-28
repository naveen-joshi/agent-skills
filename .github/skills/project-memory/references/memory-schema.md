# Memory File Schema

The project memory file lives at `.github/ui-wizard/memory.md` and follows this structure:

## YAML Frontmatter

```yaml
---
last-updated: "YYYY-MM-DD"
project-name: "Project Name"
status: new | active | mature
tech-stack:
  framework: angular | vue | svelte | solid | astro | lit
  language: typescript | javascript
  styling: scss | css | tailwind | css-modules | styled-components
  state: signals | ngrx | rxjs-services | redux | context
  bundler: angular-cli | vite | webpack | esbuild | turbopack
  testing: jasmine-karma | jest | playwright | cypress
  package-manager: npm | pnpm | yarn | bun
---
```

## Markdown Sections

### `## Tech Stack`

Human-readable description of the tech stack with versions and rationale.

```markdown
## Tech Stack

- **Framework**: Angular 20 with standalone components and signals
- **Styling**: SCSS with CSS custom properties for design tokens
- **State**: Signals for local state, RxJS services for async shared state
- **Testing**: Angular TestBed + Jasmine (unit), Playwright (e2e/visual)
- **Bundler**: Angular CLI
```

### `## Component Inventory`

Table of all UI components with their status and location.

```markdown
## Component Inventory

| Component | Status      | Location               | Notes                                    |
| --------- | ----------- | ---------------------- | ---------------------------------------- |
| Button    | complete    | src/components/Button/ | Primary, secondary, ghost, icon variants |
| Modal     | in-progress | src/components/Modal/  | Needs animation work                     |
```

Status values: `complete`, `in-progress`, `planned`, `deprecated`

### `## Design Tokens`

Mapping from Figma design tokens to CSS custom properties.

```markdown
## Design Tokens

| Token (Figma) | CSS Variable    | Value   |
| ------------- | --------------- | ------- |
| Primary/500   | --color-primary | #3B82F6 |
| Spacing/md    | --spacing-md    | 16px    |
```

### `## Figma References`

Links to Figma files and frames used in the project.

```markdown
## Figma References

| Screen/Component | Figma Link                 | Last Synced | Notes            |
| ---------------- | -------------------------- | ----------- | ---------------- |
| Homepage         | https://figma.com/file/xxx | 2025-01-15  | Desktop + mobile |
```

### `## Architecture Decisions`

Chronological log of key decisions.

```markdown
## Architecture Decisions

- **2025-01-10 SCSS + CSS variables over utility-first defaults**: Chose SCSS for expressive component styles while keeping tokens in CSS variables shared with design.
- **2025-01-12 Signals + RxJS services for state**: Chose Angular signals for local UI reactivity and service-based RxJS streams for cross-feature async data.
```

### `## Review Feedback`

Recurring feedback patterns to remember and avoid.

```markdown
## Review Feedback

- **Accessibility**: Always add aria-label to icon buttons — caught 3 times
- **Naming**: Use domain terms, not generic names (e.g., `ProductCard` not `Card`)
```

### `## User Preferences`

Coding style preferences learned over time.

```markdown
## User Preferences

- Prefers explicit return types on exported functions
- Likes descriptive variable names over short abbreviations
- Prefers `interface` over `type` for object shapes
```

### `## Gotchas`

Project-specific pitfalls discovered during development.

```markdown
## Gotchas

- **Standalone components**: Every dependency used in templates must be present in the component `imports` array.
- **OnPush + mutable updates**: Mutating nested objects in place may not trigger expected UI updates; prefer immutable updates.
```
