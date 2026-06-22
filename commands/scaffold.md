# Command: scaffold

## Purpose

Automated environment scaffolding to initialize a project with boilerplate code, templates, and dependencies.

## Trigger

- Start of a new project
- Need to set up standard project boilerplate

## Inputs

- Project Directory
- Tech Stack (e.g., Next.js, React, Node)

## Outputs

- Initialized project structure
- Applied custom templates (jest, tsconfig, eslint)
- Installed dependencies

## Invoked Skills

- [scaffolding.md](../skills/scaffolding.md)

## Related Templates

- [jest.config.template.ts](../templates/jest.config.template.ts)
- [tsconfig.template.json](../templates/tsconfig.template.json)
- [eslint.config.template.mjs](../templates/eslint.config.template.mjs)

## Related Rules

- R-ENV-01: Standardized Environments
- R-ENV-02: Consistent Tooling

## Execution Process

### Step 1: Initialize Project
1. Identify chosen Tech Stack
2. Run standard initialization command (e.g., `npx create-next-app@latest`) in Project Directory
3. Verify successful initialization

### Step 2: Apply Templates
1. Copy standard templates from `templates/` to project directory
2. Rename templates to their functional names (e.g., `jest.config.template.ts` -> `jest.config.ts`)
3. Adjust template contents if necessary based on project name or stack

### Step 3: Install Dependencies
1. Identify required dependencies for applied templates (e.g., jest, eslint)
2. Run package manager install command (e.g., `npm install`)
3. Verify successful installation

### Step 4: Verify Environment
1. Run initial lint or build commands to verify setup
2. Confirm the project structure is ready for development

## Stop Conditions

| Condition | Action |
|-----------|--------|
| Directory not empty | STOP, confirm overwrite or choose new directory |
| Init command fails | STOP, resolve errors before proceeding |
| Dependency conflict | FIX package.json and retry install |

## Success Criteria

- [ ] Project initialized with chosen stack
- [ ] Custom templates applied successfully
- [ ] Dependencies installed without errors
- [ ] Environment verified (lint/build passes)

---

*Command Version: 1.0*
*Last Updated: 2026-06-17*
