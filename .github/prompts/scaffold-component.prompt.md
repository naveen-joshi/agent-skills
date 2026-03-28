---
agent: UIBuilder
tools:
  - figma/*
  - vscode/askQuestions
  - edit/editFiles
  - search
  - read
  - execute
description: Scaffold a new Angular UI component with styles and risk-based test coverage
---

# Scaffold a New Angular Component

Create a new Angular component following project conventions.

## Step 1: Gather Requirements

1. Read `.github/ui-wizard/memory.md` — check existing component inventory
2. Ask the user:

- **Component name**: What should it be called?
- **Purpose**: What does it do?
- **Variants**: What visual variants does it need? (e.g., primary, secondary, sizes)
- **Risk level**: low / medium / high (drives test depth)
- **Figma design**: Is there a Figma link for this component?

## Step 2: Check for Duplicates

Search the component inventory in memory. If a similar component exists, ask whether to extend it or create a new one.

## Step 3: Generate Files

Create the component directory with colocated Angular files:

```
src/app/{feature}/{component-name}/
├── {component-name}.component.ts
├── {component-name}.component.html
├── {component-name}.component.css
└── {component-name}.component.spec.ts (optional by risk)
```

Use the project's tech stack from memory to determine:

- Styling approach (component CSS, SCSS, or Tailwind)
- Test runner (Jasmine/Karma or Jest)
- Angular patterns (`standalone`, `OnPush`, signals)

## Step 4: Implement

- Define typed component inputs/outputs
- Implement all requested variants
- Apply design tokens
- Add keyboard navigation and ARIA attributes

Apply **risk-based testing**:

- **Low risk** (presentational/layout only): create a smoke test or add a tracked `TODO(test)` note.
- **Medium risk** (new inputs/outputs or conditional UI): add core behavior tests.
- **High risk** (business logic, async behavior, forms, critical paths): add comprehensive tests.

## Step 5: Run Tests (When Tests Exist)

```bash
ng test --include=**/{component-name}.component.spec.ts --watch=false
```

Fix any failures.

## Step 6: Update Memory

Add the new component to `## Component Inventory` in `.github/ui-wizard/memory.md`.
