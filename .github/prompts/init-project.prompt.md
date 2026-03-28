---
agent: UIWizard
tools:
  - vscode/askQuestions
  - execute
  - edit/editFiles
description: Initialize a new UI project — setup wizard for tech stack, scaffold structure, populate memory
---

# Initialize New UI Project

You are starting a brand new UI project. Follow this sequence:

## Step 1: Setup Wizard

Use `vscode/askQuestions` to gather the user's choices:

1. **Project name**: What should this project be called?
2. **Framework**: Angular (default), Vue, Svelte, or other?
3. **Styling approach**: component-scoped CSS, SCSS, Tailwind CSS, Angular Material?
4. **State management**: Signals, NgRx, Akita, RxJS services?
5. **Testing**: Jasmine + Karma, Jest, Playwright (optional visual/E2E)?
6. **Testing depth default**: lean (risk-based) or comprehensive by default?
7. **Package manager**: npm, pnpm, yarn?
8. **Any additional libraries** you want to include? (UI library, form handling, animation, etc.)

## Step 2: Create Project Memory

Create `.github/ui-wizard/memory.md` with the chosen tech stack populated in the YAML frontmatter and `## Tech Stack` section. Use the schema from the project-memory skill.

## Step 3: Update Instructions

Update the Tech Stack section in `.github/copilot-instructions.md` to reflect the chosen stack.

## Step 4: Scaffold (Optional)

Ask the user if they want you to:

- Initialize the project with the chosen package manager (`npm init`, `pnpm create`, etc.)
- Set up the project structure (src/, app/, feature folders)
- Configure TypeScript (`tsconfig.json`)
- Set up linting and formatting (ESLint, Prettier)
- Create the design token file

## Step 5: Confirm

Present a summary of everything created and ask if the user wants to start building their first component.
