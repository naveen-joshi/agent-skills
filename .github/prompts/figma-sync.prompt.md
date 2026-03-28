---
agent: UIDesigner
tools:
  - figma/*
  - vscode/askQuestions
  - read
  - search
description: Fetch the latest Figma design and compare with current implementation
---

# Figma Design Sync

Compare the current implementation with the latest Figma design to find differences.

## Step 1: Identify What to Sync

Ask the user:

- Which Figma file/frame should be synced?
- Which component or page in the codebase corresponds to it?

Or: Check `.github/ui-wizard/memory.md` → `## Figma References` for existing mappings.

## Step 2: Fetch Current Design

Use the Figma MCP to:

1. Fetch the frame/component from Figma
2. Extract current design tokens (colors, spacing, typography)
3. Identify the component structure

**Fallback**: If Figma MCP is unavailable, ask the user for a screenshot.

## Step 3: Compare

Read the current implementation and compare:

| Aspect     | Figma       | Code           | Match? |
| ---------- | ----------- | -------------- | ------ |
| Colors     | List values | List variables | ✅/❌  |
| Spacing    | List values | List variables | ✅/❌  |
| Typography | List values | List variables | ✅/❌  |
| Layout     | Describe    | Describe       | ✅/❌  |
| Components | List        | List           | ✅/❌  |

## Step 4: Report

Present a sync report listing:

- **In sync** ✅ — elements that match
- **Drift detected** ❌ — elements that have diverged, with specific values
- **New in Figma** 🆕 — elements in Figma not yet implemented
- **Removed from Figma** 🗑️ — elements in code no longer in Figma

## Step 5: Update Memory

Update `## Figma References` with the sync date and any notes.
Update `## Design Tokens` if new tokens were discovered.

Ask the user if they want to hand off to UIBuilder to fix the differences.
