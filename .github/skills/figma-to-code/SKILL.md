---
name: figma-to-code
description: >
  Translate Figma designs into production-ready Angular code with 1:1 visual
  fidelity. Use when the user provides a Figma URL/node ID, asks to implement
  a component/page from Figma, or needs Figma MCP design-context + screenshot
  driven UI implementation. For writing/editing Figma canvas nodes or variables
  via Plugin API scripts, use figma-use workflows.
---

# Figma-to-Code Skill

## Overview

Use this skill when the deliverable is code in the current repository and the source of truth is a Figma node/frame. The goal is design fidelity without violating project conventions.

## Skill Boundaries

- Use this skill for Figma-to-repo implementation tasks.
- If the user wants to create/edit/delete nodes inside Figma itself, switch to figma-use style workflows.
- If the user wants only Code Connect mappings, use the Code-Component Connect workflow in this file.
- If the user wants design-system rule authoring, use project rule files instead of direct component generation.

## Prerequisites

- Figma MCP server must be connected and accessible.
- Preferred input: a Figma URL with node-id in this format:
  `https://figma.com/design/:fileKey/:fileName?node-id=1-2`
- Alternate input: screenshot/image fallback if Figma MCP is unavailable.
- For restricted organizations, run in URL-first mode (no manual image upload required).
- Project context files must be read before implementation:
  - `.github/copilot-instructions.md`
  - `.github/instructions/angular-components.instructions.md`
  - `.github/instructions/project.instructions.md`
  - `.github/ui-wizard/memory.md`

## Restricted Environment Mode (Image Upload Blocked)

Some organizations block image upload into chat/tools. In that case, use this flow:

1. **URL-first (preferred)**

- Require a Figma URL with `node-id`.
- Fetch design via MCP tools (`get_design_context`, `get_metadata`, `get_screenshot`).
- Do not ask users to upload screenshots manually.

2. **No-screenshot transport fallback**

- If screenshot retrieval is blocked by policy/network, continue with structured context only.
- Build from `get_design_context` + `get_metadata` and produce a numeric parity checklist (spacing, sizing, typography, colors, states).
- Call out that visual parity is "best effort" until screenshot access is restored.

3. **Auth-gated environments**

- If Figma access is behind SSO/auth wall, open browser and ask user to login, then continue MCP calls.
- Prefer session-based login over asking users to paste private assets.

4. **Audit/compliance posture**

- Avoid storing exported design images in repo unless explicitly requested.
- Prefer ephemeral MCP asset URLs and local transient use during implementation.

## Code-Component Connect Workflow

Use this flow when linking Figma components to repository components.

### Step 1: Collect candidate components

1. From `get_design_context`, list all reusable components in scope (name, variant axes, states).
2. Search repository components and gather candidates by semantic name, purpose, and API shape.
3. Exclude one-off layout wrappers from mapping unless they are reused design-system building blocks.

### Step 2: Build mapping matrix

For each Figma component, prepare:

- Figma component name and node id
- Candidate code component path
- Variant/property mapping (for example size, tone, emphasis, state)
- Confidence (`high`, `medium`, `low`)
- Notes for mismatches

### Step 3: Resolve conflicts with user

Ask for explicit approval when:

- multiple code components plausibly match one Figma component
- a Figma variant has no equivalent code prop
- code behavior conflicts with Figma behavior

### Step 4: Apply mappings

- If Code Connect MCP tools are available, apply suggested mappings and verify them.
- If Code Connect MCP tools are not available, keep the approved mapping matrix in project memory and implement using the mapped components.

### Step 5: Verify mapping quality

Validate:

- every mapped Figma variant is represented in code (or intentionally unsupported)
- mapped component props produce the expected visual states
- no duplicate mappings exist for the same Figma component/state combination
- unresolved mappings are listed as follow-up items

## Code-Component Connect Rules

- Reuse existing components first; extend before creating new ones.
- Keep mapping at component API level, not DOM structure level.
- Map stateful behavior (hover/focus/disabled/loading) explicitly.
- Do not force 1:1 file structure parity with Figma layers.
- Prefer stable component contracts over one-off visual hacks.

## Required Workflow (Do Not Skip)

### Step 1: Resolve target node

1. Parse `fileKey` and `nodeId` from the Figma URL.
2. If no URL is provided, ask for one first; use screenshot fallback only when URL-based retrieval is impossible.

### Step 2: Fetch structured context first

1. Call `get_design_context(fileKey, nodeId)` first.
2. If response is truncated:
   - call `get_metadata(fileKey, nodeId)`
   - identify child nodes
   - call `get_design_context` for only the required child nodes.

### Step 3: Capture visual source of truth

1. Call `get_screenshot(fileKey, nodeId)`.
2. Keep screenshot visible for all implementation and validation decisions.
3. If screenshots are blocked, explicitly switch to "no-screenshot transport fallback" and continue with structured metadata validation.

### Step 4: Download and lock assets

1. Download assets returned by the MCP payload.
2. If asset URL is localhost, use it directly.
3. Do not add icon/image packages if assets are already provided by MCP.
4. Do not use placeholders when MCP provides real assets.

### Step 5: Plan against existing code (reuse first)

1. Inspect existing components and tokens before creating anything new.
2. Map Figma structure to existing feature folders.
3. Decide reuse vs extension vs new creation for each component.
4. Present plan and get user approval before major code generation.

### Step 6: Implement incrementally

1. Implement one component/section at a time.
2. Validate each part before moving forward.
3. Fix discrepancies immediately; do not build on broken output.

### Step 7: Validate final parity

1. Compare implemented UI with Figma screenshot.
2. Run relevant tests for changed components.
3. Update project memory with new components/tokens/references.

## Angular Translation Rules (Project-Specific)

Use these rules when converting Figma output into code:

- Treat MCP output (often utility-class-oriented) as design intent only, not final implementation style.
- Build Angular standalone components with `ChangeDetectionStrategy.OnPush`.
- Use signals API (`input`, `output`, `model`, `signal`, `computed`) for new component state and APIs.
- Keep files feature-organized and colocated:
  `*.component.ts`, `*.component.html`, `*.component.css`, `*.component.spec.ts`.
- Prefer `[class.x]` and `[style.x]` bindings over `ngClass`/`ngStyle`.
- Map Figma variants to typed Angular inputs/outputs, not separate duplicated components.
- Reuse existing services and tokens; avoid hardcoded color, spacing, typography values.

## Private/Internal UI Library Rules

- Check `.github/instructions/project.instructions.md` first for private package registry details.
- If design calls for components from a private UI library:
  - reuse installed library components first
  - if auth is needed, run browser/Playwright-assisted login workflow
  - configure `.npmrc` with environment variable token references (no hardcoded secrets).
- Never introduce new third-party UI libraries unless user explicitly approves.

## Validation Checklist

Before completion, verify all items:

- [ ] Layout parity: spacing, alignment, sizing
- [ ] Typography parity: family, size, weight, line-height, letter-spacing
- [ ] Color and token parity: no hardcoded visual values
- [ ] Interaction parity: hover, focus, active, disabled states
- [ ] Responsive behavior matches Figma constraints and breakpoints
- [ ] Assets render correctly (no placeholder substitution when MCP assets exist)
- [ ] Accessibility baseline met (semantic HTML, keyboard flow, labels, contrast)
- [ ] Angular conventions met (`OnPush`, signals, feature folder structure)

## Validation Checklist (No-Upload / No-Screenshot Mode)

Use this when screenshot transport is blocked:

- [ ] Node hierarchy and section structure match `get_metadata`
- [ ] Spacing/padding/gap values match `get_design_context` numerically
- [ ] Typography values match numerically (size, weight, line-height, letter-spacing)
- [ ] Color values are mapped to project tokens (no hardcoded colors)
- [ ] States and variants are implemented and testable in code
- [ ] Responsive rules align with Figma constraints and inferred breakpoints
- [ ] Any visual unknowns are explicitly listed for later screenshot-based verification

## Common Recovery Patterns

- Truncated context: use `get_metadata` then targeted `get_design_context` calls.
- Visual mismatch: compare screenshot side-by-side and patch only the mismatched parts.
- Token mismatch: prefer project tokens; apply minimal size/spacing adjustments for visual parity.
- Asset issues: verify MCP localhost asset endpoint usage before introducing alternatives.

## Anti-Patterns (Do Not Do)

- One-shot implementation of an entire large page without checkpoints.
- Creating new components before checking for reusable existing ones.
- Copy-pasting MCP output directly without adapting to Angular/project conventions.
- Adding random icon/image dependencies when MCP already provides assets.
- Creating unnecessary new files when existing feature structure supports extension.

## Reference Docs (Load On Demand)

- `references/layout-patterns.md` for Figma auto-layout to CSS/layout mapping.
- `references/design-tokens.md` for token naming and conversion.
- `scripts/extract-tokens.js` for token extraction/transformation helpers.
