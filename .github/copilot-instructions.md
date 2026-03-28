# Project-Wide Copilot Instructions

## Tech Stack

> **Note**: Tech stack details are maintained in `.github/ui-wizard/memory.md`.
> If the memory file doesn't exist yet, the UI Wizard agent will interview you and create it on first run.
>
> **Primary framework**: Angular (see `.github/instructions/angular-components.instructions.md` for Angular-specific rules).

## Project-Specific Instructions

> Any team member can add project-specific rules to `.github/instructions/project.instructions.md`.
> This file is the right place for custom naming conventions, module boundaries, private library docs,
> API contracts, and any gotchas unique to this project. Copilot will apply it automatically.

## Coding Standards

### General

- Use TypeScript strict mode for all `.ts` files
- Prefer named exports over default exports
- Use `const` by default; only use `let` when reassignment is required
- No `any` types — use `unknown` and narrow with type guards
- Maximum function length: 40 lines; extract helpers if longer

### Naming Conventions

- **Components / Classes**: PascalCase (`UserProfile`, `AuthService`)
- **Files**: kebab-case with type suffix (`user-profile.component.ts`, `auth.service.ts`)
- **Utilities/helpers**: camelCase (`formatDate`, `parseQuery`)
- **Constants**: UPPER_SNAKE_CASE (`MAX_RETRIES`, `API_BASE_URL`)
- **Types/Interfaces**: PascalCase with descriptive suffixes (`UserProfileInputs`, `ApiResponse`)

### Import Ordering

1. Framework / Angular core imports (`@angular/core`, `@angular/common`, etc.)
2. Third-party libraries
3. Internal absolute imports (path aliases like `@app/`, `@core/`)
4. Relative imports — parent directories first
5. Style imports
6. Type-only imports (using `import type`)

Separate each group with a blank line.

### Architecture Patterns

- Colocate components with their templates, styles, and tests (feature-area folders)
- Organize by **feature area**, not by type — avoid flat `components/`, `services/` top-level folders
- Keep business logic in services, not in component classes
- Use barrel `index.ts` files sparingly — only for public API surfaces of a library or module

### Error Handling

- Handle HTTP errors in Angular interceptors for cross-cutting concerns (auth, logging)
- Use RxJS `catchError` for domain-specific error handling in services
- Never swallow errors silently — always log or surface a user-friendly message
- Validate external data at system boundaries (API responses, user input)

### Accessibility

- All interactive elements must be keyboard-navigable
- Use semantic HTML elements (`<button>`, `<nav>`, `<main>`, `<article>`)
- Provide `aria-label` for icon-only buttons/links
- Ensure color contrast meets WCAG AA (4.5:1 for text, 3:1 for large text)
- Include `alt` text for all meaningful images; use `alt=""` for decorative ones
- Use Angular CDK's accessibility utilities where applicable

### Performance

- Default to `ChangeDetectionStrategy.OnPush` for all new components
- Use signals (`signal()`, `computed()`) for reactive state instead of mutable properties
- Lazy-load feature modules and heavy routes with Angular's `loadComponent` / `loadChildren`
- Use the `async` pipe in templates to avoid manual subscription management

## Project Memory

For project-specific decisions, component inventory, Figma references, design tokens, review feedback, and user preferences, see `.github/ui-wizard/memory.md`.
