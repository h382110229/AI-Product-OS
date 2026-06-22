# Skill: Project Initialization

## Purpose

Automated steps to generate project boilerplate, apply standardized AI-Product-OS templates, and install required development dependencies. This combines standard CLI scaffolding with our automated `setup-project.js` script.

## Inputs

- Project Directory Name (e.g., `my-app`)
- Tech Stack (e.g., `Next.js`)
- Parent Directory (e.g., `projects/`)

## Outputs

- Boilerplate code generated
- Custom configuration files created (`jest.config.ts`, `tsconfig.json`, `eslint.config.mjs`)
- Dependencies configured and installed

## Process

### Step 1: Generate Boilerplate
1. Navigate to the target parent directory (e.g., `projects/`).
2. Execute the appropriate scaffolding command based on Tech Stack. 
   - *Example for Next.js*: `npx create-next-app@latest <Project_Directory> --ts --tailwind --eslint --app --src-dir --import-alias "@/*"`
3. Wait for completion and verify the directory structure was created.

### Step 2: Run OS Setup Script
1. Navigate to the newly created project directory, or reference it directly.
2. Run the OS-level helper script to inject templates and modify `package.json`:
   ```bash
   node ../../scripts/setup-project.js <Project_Directory>
   ```
   *(Adjust relative path to `scripts/setup-project.js` based on your current working directory)*
3. Verify the script outputs success messages.

### Step 3: Install Dependencies
1. Navigate into `<Project_Directory>`.
2. Run `npm install` to install the newly added dependencies (Jest, Testing Library, etc.).
3. Wait for completion.

### Step 4: Validate Setup
1. Run a build test (`npm run build`).
2. Run a lint test (`npm run lint`).
3. (Optional but recommended) Run `npm test` to ensure Jest is correctly configured.

## Checklist

- [ ] Boilerplate command executed successfully
- [ ] `setup-project.js` executed without errors
- [ ] `npm install` completed
- [ ] Build and lint commands pass

## Stop Conditions

| Condition | Action |
|-----------|--------|
| Unknown Tech Stack | STOP, request clarification on initialization command |
| Setup script fails | STOP, check if templates exist in AI-Product-OS |
| Network timeout | RETRY installation commands |

## Example

**Input**: Project Directory: `my-app`, Tech Stack: `Next.js`, Parent: `projects/`

**Process**:
```bash
cd projects/
npx create-next-app@latest my-app --ts --tailwind --eslint --app --src-dir --import-alias "@/*"
node ../scripts/setup-project.js my-app
cd my-app
npm install
npm run build
```

## Associated Templates

- [jest.config.template.ts](../templates/jest.config.template.ts)
- [tsconfig.template.json](../templates/tsconfig.template.json)
- [eslint.config.template.mjs](../templates/eslint.config.template.mjs)

## Associated Rules

- R-ENV-01: Standardized Environments
- R-ENV-02: Consistent Tooling

---

*Skill Version: 1.1*
*Last Updated: 2026-06-22*
