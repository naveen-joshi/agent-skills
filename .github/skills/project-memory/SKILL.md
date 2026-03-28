---
name: project-memory
description: >
  Read and update the project memory file that tracks tech stack, component inventory,
  design decisions, Figma references, review feedback, and user preferences.
  Use at session start and after significant decisions.
compatibility: Works with any project. No external dependencies required.
---

# Project Memory Skill

## Purpose

Manage the persistent project memory file at `.github/ui-wizard/memory.md`. This file is the single source of truth for project context that survives across sessions.

## When to Use

- **Session start**: Always read memory to understand project context
- **After tech stack decisions**: Update the Tech Stack section
- **After creating components**: Add to Component Inventory
- **After Figma mapping**: Update Figma References and Design Tokens
- **After code review**: Record patterns in Review Feedback
- **After discovering pitfalls**: Add to Gotchas section
- **When user expresses preferences**: Record in User Preferences

## Reading Memory

1. Check if `.github/ui-wizard/memory.md` exists
2. If it exists, read the file and parse the YAML frontmatter + Markdown sections
3. If it does NOT exist, this is a new project — trigger the initialization flow (see [memory-schema.md](references/memory-schema.md) for the template)

**Key context to extract on read:**

- `tech-stack` from frontmatter (framework, styling, state management)
- `## Component Inventory` — what already exists
- `## Architecture Decisions` — established patterns
- `## Gotchas` — pitfalls to avoid
- `## User Preferences` — coding style preferences

## Updating Memory

### Rules

1. **Never overwrite the entire file** — read first, then update specific sections
2. **Preserve existing content** — append or modify, don't delete unless explicitly asked
3. **Update the `last-updated` frontmatter field** with the current date
4. **Keep entries concise** — one line per item in lists, brief rationale for decisions
5. **Use consistent formatting** — follow the schema in `references/memory-schema.md`

### Update Patterns

**Adding a component:**

```markdown
## Component Inventory

| Component     | Status      | Location                     | Notes                              |
| ------------- | ----------- | ---------------------------- | ---------------------------------- |
| Button        | complete    | src/components/Button/       | Primary, secondary, ghost variants |
| NEW_COMPONENT | in-progress | src/components/NewComponent/ | Description                        |
```

**Recording a decision:**

```markdown
## Architecture Decisions

- **[DATE] Decision Title**: Chose X over Y because Z. Affects: [list of areas].
```

**Adding a gotcha:**

```markdown
## Gotchas

- **Area**: Description of the pitfall and how to avoid it.
```

## Gotchas

- Do NOT store sensitive data (API keys, tokens, passwords) in the memory file — it's version-controlled
- Keep the memory file under 500 lines — archive old decisions if it grows too large
- If frontmatter parsing fails, read the file as plain Markdown and reconstruct frontmatter
- Multiple agents may reference this file — always read the latest version before writing
