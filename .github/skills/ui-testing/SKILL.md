---
name: ui-testing
description: >
  Write and run UI tests — Angular unit tests with TestBed, visual regression
  tests with Playwright, and accessibility audits. Follows a validation loop
  pattern: write → run → fix → re-run until passing.
compatibility: Playwright MCP server recommended for visual/e2e tests. Falls back to test file generation only.
allowed-tools:
  - playwright/*
---

# UI Testing Skill

## Purpose

Ensure UI components are correct, accessible, and visually match the design through automated testing. Covers unit tests, integration tests, visual regression, and accessibility audits.

## Test Categories

### 1. Unit Tests (Angular TestBed)

Fast, isolated tests for individual component behavior.

**When**: Based on change risk.

- **Low risk**: smoke tests
- **Medium risk**: key interaction/state tests
- **High risk**: comprehensive behavior + edge cases

**Workflow**:

1. Read the component to understand its props, states, and interactions
2. Generate a `.component.spec.ts` file colocated with the component
3. Cover: default render, all variants, user interactions, error/loading states, edge cases
4. Run tests → fix failures → re-run (validation loop)

**Running tests**:

```bash
ng test --include=**/component-name.component.spec.ts --watch=false
```

### 2. Visual Regression Tests (Playwright)

Screenshot-based comparison to catch unintended visual changes.

**When**: Only for design-critical components, major style/layout updates, or explicit user request.

**Prerequisites**: Playwright MCP server must be running.

**Workflow**:

1. Read the Figma reference from project memory to know the expected appearance
2. Generate a visual test file (see [assets/visual-test.template.ts](assets/visual-test.template.ts))
3. Use Playwright MCP to:
   - Navigate to the component page/storybook
   - Take a screenshot
   - Compare with baseline (or create baseline on first run)
4. If differences found → report to user with before/after comparison
5. If acceptable → update baseline

**Fallback (no Playwright MCP)**: Generate the test file without running it. User can run manually.

### 3. Accessibility Audit

Automated checks for WCAG AA compliance.

**When**: For interactive components, user-facing flows, and accessibility-sensitive updates.

**Checks**:

- Keyboard navigation (Tab, Enter, Escape, Arrow keys)
- ARIA attributes (roles, labels, descriptions)
- Color contrast (4.5:1 for text, 3:1 for large text)
- Focus indicators visible
- Screen reader announcements (`aria-live` for dynamic content)

**Tools**: `@testing-library/jest-dom` matchers + `axe-core` integration

## Validation Loop

Every test run follows this cycle:

```
Write Test → Run → Analyze Failures → Fix (test or code) → Re-run → Pass ✓
                       ↑                                          |
                       └──────────────────────────────────────────┘
```

- Maximum 3 fix iterations before asking the user for guidance
- Distinguish between test bugs and code bugs — fix the right one
- Log each iteration's errors to help diagnose patterns

## Gotchas

- **Flaky visual tests**: Use `waitUntil: 'networkidle'` and deterministic mock data
- **CSS animation timing**: Disable animations in test mode (`prefers-reduced-motion` or CSS override)
- **Font rendering**: Visual tests may differ between OS — use consistent CI environment or tolerance threshold
- **Async state**: Always use `findBy*` or `waitFor` for elements that appear after async operations
- **Portal components**: Modals/tooltips render outside the component tree — query from `document.body`
- **Test isolation**: Each test should set up its own state — never depend on previous test's side effects

## Reference

See [references/test-patterns.md](references/test-patterns.md) for advanced testing patterns and edge cases.
