# Super Command: init-project

## Purpose

Automatically initialize a complete project from high-level requirements, selecting the appropriate Workflow and generating all planning artifacts.

## Trigger

- User wants to start a new project
- User provides project name, type, tech stack, and goals

## Inputs

| Input | Required | Description |
|-------|----------|-------------|
| Project Name | Yes | Name of the project |
| Project Type | Yes | website, saas, dashboard, android |
| Tech Stack | Yes | Technologies to use |
| Goals | Yes | Project goals and objectives |

## Outputs

| Output | Description |
|--------|-------------|
| PRD.md | Product Requirements Document |
| QuestionList.md | Questions and gaps |
| Context.md | Project context |
| Architecture.md | System architecture |
| Plan.md | Implementation plan |
| TaskTree.md | Task breakdown |

## Invoked Workflow

Based on Project Type:

| Project Type | Workflow |
|--------------|----------|
| website | website.workflow.md |
| saas | saas.workflow.md |
| dashboard | dashboard.workflow.md |
| android | android.workflow.md |

## Related Commands

| Command | Purpose |
|---------|---------|
| /brainstorm | Explore requirements |
| /grill | Challenge requirements |
| /plan | Create implementation plan |

## Related Skills

| Skill | Purpose |
|-------|---------|
| brainstorming | Explore requirements |
| grill-me | Challenge requirements |
| planning | Create plan |

## Related Templates

| Template | Purpose |
|----------|---------|
| PRD.template.md | Product requirements |
| Context.template.md | Project context |
| Architecture.template.md | System architecture |
| Plan.template.md | Implementation plan |

## Related Rules

| Rule | Layer |
|------|-------|
| R-CTX-01 to R-CTX-08 | Context |
| R-ARCH-01 to R-ARCH-08 | Architecture |
| R-DEV-01, R-DEV-02 | Development |

## Execution Process

### Step 1: Parse Inputs
```
Input: {
  project_name: "My App",
  project_type: "website",
  tech_stack: "Next.js, TypeScript, TailwindCSS",
  goals: "Build a portfolio website"
}
```

### Step 2: Select Workflow
```
IF project_type == "website" → website.workflow
IF project_type == "saas" → saas.workflow
IF project_type == "dashboard" → dashboard.workflow
IF project_type == "android" → android.workflow
```

### Step 3: Execute Workflow (Planning Phase)

```
[WORKFLOW] selected.workflow
    │
    ├──▶ /brainstorm
    │       └──▶ brainstorming skill
    │               └──▶ PRD.template.md
    │                       └──▶ Generate PRD.md
    │
    ├──▶ /grill
    │       └──▶ grill-me skill
    │               └──▶ PRD.template.md
    │                       └──▶ Generate QuestionList.md
    │
    └──▶ /plan
            └──▶ planning skill
                    ├──▶ Context.template.md → Context.md
                    ├──▶ Architecture.template.md → Architecture.md
                    └──▶ Plan.template.md → Plan.md
```

### Step 4: Generate Project Structure
```
projects/
└── {project_name}/
    ├── PRD.md
    ├── QuestionList.md
    ├── Context.md
    ├── Architecture.md
    ├── Plan.md
    └── TaskTree.md
```

### Step 5: Return Summary
```
Project initialized: {project_name}
Workflow: {workflow}
Artifacts: 6 files generated
Next: Execute /build to implement features
```

## Stop Conditions

| Condition | Action |
|-----------|--------|
| Missing project name | ASK for project name |
| Invalid project type | ASK for valid type |
| Missing tech stack | ASK for tech stack |
| Missing goals | ASK for goals |
| Workflow not found | ERROR - workflow not available |

## Success Criteria

- [ ] Project type mapped to workflow
- [ ] PRD.md generated
- [ ] QuestionList.md generated
- [ ] Context.md generated
- [ ] Architecture.md generated
- [ ] Plan.md generated
- [ ] TaskTree.md generated
- [ ] Project structure created

## Example

### Input
```
/init-project
  name: ai-landing-page
  type: website
  stack: Next.js, TypeScript, TailwindCSS
  goals: Showcase AI Native Development Workflow
```

### Execution
```
1. Parse inputs ✅
2. Select workflow: website.workflow ✅
3. Execute /brainstorm → PRD.md ✅
4. Execute /grill → QuestionList.md ✅
5. Execute /plan → Context.md, Architecture.md, Plan.md ✅
6. Generate project structure ✅
```

### Output
```
Project initialized: ai-landing-page
Workflow: website.workflow
Artifacts:
  - PRD.md
  - QuestionList.md
  - Context.md
  - Architecture.md
  - Plan.md
Next: Execute /build to implement features
```

---

*Super Command Version: 1.0*
*Last Updated: 2026-06-17*