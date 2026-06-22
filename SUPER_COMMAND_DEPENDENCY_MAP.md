# Super Command Dependency Map

**Project**: AI-Product-OS  
**Version**: 1.0  
**Last Updated**: 2026-06-17

---

## Overview

This document shows the complete dependency relationships between Super Commands, Workflows, Commands, Skills, Templates, and Rules.

## Visual Dependency Map

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                       SUPER COMMAND DEPENDENCY MAP                          │
└─────────────────────────────────────────────────────────────────────────────┘

SUPER COMMANDS LAYER (Orchestration)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

┌──────────────┐          ┌──────────────┐
│ /init-project│          │    /ship     │
└──────┬───────┘          └──────┬───────┘
       │                         │
       ▼                         ▼

WORKFLOWS LAYER (Project Type)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

┌─────────┐  ┌─────────┐  ┌───────────┐  ┌──────────┐
│ Website │  │  SaaS   │  │ Dashboard │  │ Android  │
└────┬────┘  └────┬────┘  └─────┬─────┘  └────┬─────┘
     │            │             │              │
     └────────────┴─────────────┴──────────────┘
                         │
                         ▼

COMMANDS LAYER (Interface)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

brainstorm → grill → plan → build → debug → verify → deploy → accept → postmortem
    │          │       │       │        │        │        │         │          │
    │          │       │       │        │        │        │         │          │
    ▼          ▼       ▼       ▼        ▼        ▼        ▼         ▼          ▼

SKILLS LAYER (Capability)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

brainstorming grill-me planning   tdd  systematic verification deployment acceptance postmortem
    │          │       │       │        │        │        │         │          │
    │          │       │       │        │        │        │         │          │
    ▼          ▼       ▼       ▼        ▼        ▼        ▼         ▼          ▼

TEMPLATES LAYER (Structure)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PRD.template   Plan.template   Verification.template   Deployment.template
Context.template               Acceptance.template     Postmortem.template
Architecture.template
    │              │                    │                    │
    │              │                    │                    │
    ▼              ▼                    ▼                    ▼

RULES LAYER (Governance)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

R-CTX-*    R-ARCH-*    R-DEV-*    R-VER-*    R-DEP-*    R-ACC-*    R-MEM-*
```

---

## Detailed Dependencies

### /init-project

```
/init-project (Super Command)
    │
    ├──▶ [WORKFLOW SELECTION]
    │       │
    │       ├── website.workflow.md
    │       ├── saas.workflow.md
    │       ├── dashboard.workflow.md
    │       └── android.workflow.md
    │
    ├──▶ /brainstorm (Command)
    │       └──▶ brainstorming (Skill)
    │               └──▶ PRD.template.md (Template)
    │                       └──▶ R-CTX-01, R-CTX-02, R-CTX-03, R-CTX-06 (Rules)
    │
    ├──▶ /grill (Command)
    │       └──▶ grill-me (Skill)
    │               └──▶ PRD.template.md (Template)
    │                       └──▶ R-CTX-04, R-CTX-05, R-VER-08 (Rules)
    │
    └──▶ /plan (Command)
            └──▶ planning (Skill)
                    ├──▶ Context.template.md (Template)
                    │       └──▶ R-CTX-01 to R-CTX-08 (Rules)
                    ├──▶ Architecture.template.md (Template)
                    │       └──▶ R-ARCH-01 to R-ARCH-08 (Rules)
                    └──▶ Plan.template.md (Template)
                            └──▶ R-DEV-01, R-DEV-02 (Rules)
```

### /ship

```
/ship (Super Command)
    │
    ├──▶ /verify (Command)
    │       └──▶ verification (Skill)
    │               └──▶ Verification.template.md (Template)
    │                       └──▶ R-VER-01 to R-VER-08 (Rules)
    │
    ├──▶ /build (Command)
    │       └──▶ tdd (Skill)
    │               └──▶ Plan.template.md (Template)
    │                       └──▶ R-DEV-03, R-DEV-05, R-DEV-07, R-DEV-08 (Rules)
    │
    ├──▶ /deploy (Command)
    │       └──▶ deployment (Skill)
    │               └──▶ Deployment.template.md (Template)
    │                       └──▶ R-DEP-01 to R-DEP-08 (Rules)
    │
    └──▶ /accept (Command)
            └──▶ acceptance (Skill)
                    └──▶ Acceptance.template.md (Template)
                            └──▶ R-ACC-01 to R-ACC-08 (Rules)
```

---

## Dependency Matrix

### Super Command → Workflow

| Super Command | Workflow |
|---------------|----------|
| /init-project | website, saas, dashboard, android |
| /ship | (uses project's existing workflow) |

### Super Command → Command

| Super Command | Commands |
|---------------|----------|
| /init-project | brainstorm, grill, plan |
| /ship | verify, build, deploy, accept |

### Command → Skill

| Command | Skill |
|---------|-------|
| brainstorm | brainstorming |
| grill | grill-me |
| plan | planning |
| build | tdd |
| verify | verification |
| deploy | deployment |
| accept | acceptance |

### Skill → Template

| Skill | Template(s) |
|-------|-------------|
| brainstorming | PRD.template.md |
| grill-me | PRD.template.md |
| planning | Context.template.md, Architecture.template.md, Plan.template.md |
| tdd | Plan.template.md |
| verification | Verification.template.md |
| deployment | Deployment.template.md |
| acceptance | Acceptance.template.md |

### Template → Rule

| Template | Rules |
|----------|-------|
| PRD.template.md | R-CTX-01 to R-CTX-07 |
| Context.template.md | R-CTX-01 to R-CTX-08 |
| Architecture.template.md | R-ARCH-01 to R-ARCH-08 |
| Plan.template.md | R-DEV-01, R-DEV-02 |
| Verification.template.md | R-VER-01 to R-VER-08 |
| Deployment.template.md | R-DEP-01 to R-DEP-08 |
| Acceptance.template.md | R-ACC-01 to R-ACC-08 |

---

## Execution Flow Examples

### /init-project Flow

```
User: "/init-project name:my-site type:website stack:Next.js"
    │
    ▼
┌─────────────────────────────────────────────────────────────┐
│ /init-project                                                │
│    │                                                         │
│    ├── Step 1: Select Workflow                               │
│    │       └── website.workflow.md                           │
│    │                                                         │
│    ├── Step 2: /brainstorm                                  │
│    │       └── brainstorming skill                          │
│    │               └── PRD.template.md                      │
│    │                       └── Generate PRD.md              │
│    │                                                         │
│    ├── Step 3: /grill                                       │
│    │       └── grill-me skill                               │
│    │               └── PRD.template.md                      │
│    │                       └── Generate QuestionList.md     │
│    │                                                         │
│    └── Step 4: /plan                                        │
│            └── planning skill                               │
│                    ├── Context.template.md → Context.md     │
│                    ├── Architecture.template.md → Arch.md   │
│                    └── Plan.template.md → Plan.md           │
└─────────────────────────────────────────────────────────────┘
```

### /ship Flow

```
User: "/ship project_dir:projects/my-site"
    │
    ▼
┌─────────────────────────────────────────────────────────────┐
│ /ship                                                        │
│    │                                                         │
│    ├── Step 1: /verify                                      │
│    │       └── verification skill                           │
│    │               └── Verification.template.md             │
│    │                       └── Generate Verification.md     │
│    │                                                         │
│    ├── Step 2: /build                                       │
│    │       └── tdd skill                                    │
│    │               └── Run npm run build                    │
│    │                                                         │
│    ├── Step 3: /deploy                                      │
│    │       └── deployment skill                             │
│    │               └── Deployment.template.md               │
│    │                       └── Deploy to production         │
│    │                                                         │
│    ├── Step 4: /accept                                      │
│    │       └── acceptance skill                             │
│    │               └── Acceptance.template.md               │
│    │                       └── Run acceptance tests         │
│    │                                                         │
│    └── Step 5: Decision                                     │
│            ├── Score >= 80% → GO                            │
│            └── Score < 80% → NO-GO                          │
└─────────────────────────────────────────────────────────────┘
```

---

## Layer Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    SUPER COMMANDS LAYER (Automation)                        │
│    /init-project, /ship                                                    │
│    Responsibility: Automate complex multi-step workflows                   │
└─────────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                        WORKFLOWS LAYER (Orchestration)                      │
│    website, saas, dashboard, android                                        │
│    Responsibility: Sequence commands for specific project types             │
└─────────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                        COMMANDS LAYER (Interface)                           │
│    brainstorm, grill, plan, build, debug, verify, deploy, accept, postmortem│
│    Responsibility: Invoke skills with proper inputs                         │
└─────────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                         SKILLS LAYER (Capability)                           │
│    brainstorming, grill-me, planning, tdd, systematic-debugging,           │
│    verification, deployment, acceptance, postmortem                         │
│    Responsibility: Execute processes using templates                        │
└─────────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                        TEMPLATES LAYER (Structure)                          │
│    PRD, Context, Architecture, Plan, Verification,                         │
│    Deployment, Acceptance, Postmortem                                       │
│    Responsibility: Define output structure                                  │
└─────────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                         RULES LAYER (Governance)                            │
│    Context, Architecture, Development, Verification,                       │
│    Deployment, Acceptance, Memory                                           │
│    Responsibility: Define quality standards                                 │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Updates

To update dependency map:
1. Update super command file
2. Update this document

---

*Generated: 2026-06-17*