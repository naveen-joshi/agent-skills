---
agent: UITester
tools:
  - playwright/*
  - execute
  - read
  - search
description: Run visual regression tests — screenshot components and compare with baselines
---

# Visual Regression Test

Take screenshots of UI components and compare with baselines or Figma designs.

## Step 1: Identify Targets

Read `.github/ui-wizard/memory.md` to find:

- Components to test (from `## Component Inventory`)
- Figma references for expected appearance

Ask the user which components to visually test, or test all `complete` components.

## Step 2: Prepare Environment

1. Ensure the dev server or Storybook is running
2. If not running, start it:
   ```bash
   npm run dev        # or npm run storybook
   ```

## Step 3: Capture Screenshots

Use Playwright MCP to:

1. Navigate to each component page
2. Disable animations (inject CSS to set `animation-duration: 0s`)
3. Take screenshots at:
   - **Desktop**: 1440×900
   - **Tablet**: 768×1024
   - **Mobile**: 375×812
4. Capture each variant/state if applicable

**Fallback (no Playwright MCP)**: Generate Playwright test files that the user can run manually.

## Step 4: Compare

- If baselines exist → compare screenshots, report pixel differences
- If no baselines → save as new baselines, ask user to verify they look correct
- If Figma reference exists → compare with Figma design for fidelity

## Step 5: Report

```markdown
## Visual Test Results

| Component | Viewport | Status  | Diff | Notes                      |
| --------- | -------- | ------- | ---- | -------------------------- |
| Button    | Desktop  | ✅ Pass | 0%   |                            |
| Button    | Mobile   | ✅ Pass | 0%   |                            |
| Card      | Desktop  | ⚠️ Diff | 3.2% | Spacing mismatch in header |
```

## Step 6: Update

- Update baselines if differences are intentional
- Add gotchas to memory if visual issues reveal patterns
- Hand off to UIBuilder if fixes are needed
