# Command Dependency Map

**Project**: AI-Product-OS  
**Version**: 1.0  
**Last Updated**: 2026-06-17

---

## Overview

This document shows the complete dependency relationships between Commands, Skills, Templates, and Rules.

## Visual Dependency Map

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           COMMAND DEPENDENCY MAP                            │
└─────────────────────────────────────────────────────────────────────────────┘

COMMANDS LAYER (Interface)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

brainstorm ──▶ grill ──▶ plan ──▶ build ──▶ verify ──▶ deploy ──▶ accept ──▶ postmortem
    │            │         │        │          │         │          │           │
    │            │         │        │          │         │          │           │
    ▼            ▼         ▼        ▼          ▼         ▼          ▼           ▼

SKILLS LAYER (Capability)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

brainstorming  grill-me  planning    tdd    verification deployment acceptance postmortem
    │            │         │        │          │         │          │           │
    │            │         │        │          │         │          │           │
    ▼            ▼         ▼        ▼          ▼         ▼          ▼           ▼

TEMPLATES LAYER (Structure)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PRD.template   PRD.template  Plan.template  Plan.template  Verification.template
    │            │              │              │                    │
    │            │              │              │                    │
    ▼            ▼              ▼              ▼                    ▼

Deployment.template    Acceptance.template    Postmortem.template
    │                        │                        │
    │                        │                        │
    ▼                        ▼                        ▼

RULES LAYER (Governance)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

R-CTX-*        R-CTX-*       R-DEV-*       R-DEV-*       R-VER-*
R-ARCH-*       R-VER-*       R-ARCH-*      R-VER-*       R-DEP-*
                                              R-ACC-*      R-MEM-*
```

---

## Detailed Dependencies

### Command: brainstorm

```
brainstorm (Command)
    │
    ├──▶ brainstorming (Skill)
    │       │
    │       └──▶ PRD.template.md (Template)
    │
    └──▶ Rules:
            ├── R-CTX-01: Problem Definition First
            ├── R-CTX-02: User Identification
            ├── R-CTX-03: Goal Specification
            └── R-CTX-06: Scope Boundary
```

### Command: grill

```
grill (Command)
    │
    ├──▶ grill-me (Skill)
    │       │
    │       └──▶ PRD.template.md (Template)
    │
    └──▶ Rules:
            ├── R-CTX-04: Constraint Documentation
            ├── R-CTX-05: Assumption Listing
            └── R-VER-08: Risk Assessment
```

### Command: plan

```
plan (Command)
    │
    ├──▶ planning (Skill)
    │       │
    │       └──▶ Plan.template.md (Template)
    │
    └──▶ Rules:
            ├── R-DEV-01: Context Before Code
            ├── R-DEV-02: Plan Before Implementation
            └── R-ARCH-01: Context Before Architecture
```

### Command: build

```
build (Command)
    │
    ├──▶ tdd (Skill)
    │       │
    │       └──▶ Plan.template.md (Template)
    │
    └──▶ Rules:
            ├── R-DEV-03: Test-Driven Development
            ├── R-DEV-05: Verify After Each Task
            ├── R-DEV-07: Minimal Implementation
            └── R-DEV-08: Clean Code
```

### Command: debug

```
debug (Command)
    │
    ├──▶ systematic-debugging (Skill)
    │       │
    │       └──▶ Verification.template.md (Template)
    │
    └──▶ Rules:
            ├── R-VER-01: Never Claim Without Evidence
            ├── R-VER-06: Evidence Reproducibility
            └── R-DEV-05: Verify After Each Task
```

### Command: verify

```
verify (Command)
    │
    ├──▶ verification (Skill)
    │       │
    │       └──▶ Verification.template.md (Template)
    │
    └──▶ Rules:
            ├── R-VER-01: Never Claim Without Evidence
            ├── R-VER-02: Three-Layer Verification
            ├── R-VER-03: Engineering Verification
            ├── R-VER-04: User Verification
            └── R-VER-05: Deployment Verification
```

### Command: deploy

```
deploy (Command)
    │
    ├──▶ deployment (Skill)
    │       │
    │       └──▶ Deployment.template.md (Template)
    │
    └──▶ Rules:
            ├── R-DEP-01: Build Before Deploy
            ├── R-DEP-02: Test Before Deploy
            ├── R-DEP-03: Environment Variables
            ├── R-DEP-05: Verify After Deploy
            └── R-DEP-06: Rollback Plan
```

### Command: accept

```
accept (Command)
    │
    ├──▶ acceptance (Skill)
    │       │
    │       └──▶ Acceptance.template.md (Template)
    │
    └──▶ Rules:
            ├── R-ACC-01: Define Acceptance Criteria
            ├── R-ACC-02: Test All Scenarios
            ├── R-ACC-03: Manual Verification
            └── R-ACC-04: Screenshot Evidence
```

### Command: postmortem

```
postmortem (Command)
    │
    ├──▶ postmortem (Skill)
    │       │
    │       └──▶ Postmortem.template.md (Template)
    │
    └──▶ Rules:
            ├── R-MEM-01: Capture Lessons Learned
            ├── R-MEM-02: Pattern Recognition
            ├── R-MEM-03: Anti-Pattern Cataloging
            └── R-MEM-04: Template Creation
```

---

## Dependency Matrix

| Command | Skill | Template | Rules |
|---------|-------|----------|-------|
| brainstorm | brainstorming | PRD.template.md | R-CTX-01, R-CTX-02, R-CTX-03, R-CTX-06 |
| grill | grill-me | PRD.template.md | R-CTX-04, R-CTX-05, R-VER-08 |
| plan | planning | Plan.template.md | R-DEV-01, R-DEV-02, R-ARCH-01 |
| build | tdd | Plan.template.md | R-DEV-03, R-DEV-05, R-DEV-07, R-DEV-08 |
| debug | systematic-debugging | Verification.template.md | R-VER-01, R-VER-06, R-DEV-05 |
| verify | verification | Verification.template.md | R-VER-01, R-VER-02, R-VER-03, R-VER-04, R-VER-05 |
| deploy | deployment | Deployment.template.md | R-DEP-01, R-DEP-02, R-DEP-03, R-DEP-05, R-DEP-06 |
| accept | acceptance | Acceptance.template.md | R-ACC-01, R-ACC-02, R-ACC-03, R-ACC-04 |
| postmortem | postmortem | Postmortem.template.md | R-MEM-01, R-MEM-02, R-MEM-03, R-MEM-04 |

---

## Command Execution Flow

### Linear Flow

```
brainstorm ──▶ grill ──▶ plan ──▶ build ──▶ verify ──▶ deploy ──▶ accept ──▶ postmortem
```

### Parallel Possibilities

```
brainstorm ──▶ grill ──┐
                       ├──▶ plan ──▶ build ──▶ verify ──▶ deploy ──▶ accept ──▶ postmortem
                       │
context ───────────────┘
```

### Feedback Loops

```
postmortem ──▶ brainstorm (lessons inform new projects)
accept ──▶ build (issues found)
verify ──▶ build (verification failures)
debug ──▶ build (bug fixes)
```

---

## Layer Responsibilities

### Commands Layer (Interface)
- **Role**: Orchestrate skill invocation
- **Responsibility**: Call skills, pass inputs, collect outputs
- **Constraint**: Do NOT implement skill logic

### Skills Layer (Capability)
- **Role**: Implement specific capabilities
- **Responsibility**: Execute processes, generate outputs
- **Constraint**: Follow rules, use templates

### Templates Layer (Structure)
- **Role**: Define output structure
- **Responsibility**: Provide consistent format
- **Constraint**: Must be followed exactly

### Rules Layer (Governance)
- **Role**: Define quality standards
- **Responsibility**: Ensure compliance
- **Constraint**: Must be enforced

---

## Usage Example

### Starting a New Project

```bash
# 1. Explore requirements
> brainstorm
  → Loads brainstorming skill
  → Uses PRD template
  → Follows R-CTX-01, R-CTX-02, R-CTX-03, R-CTX-06
  → Outputs: PRD.md

# 2. Challenge requirements
> grill
  → Loads grill-me skill
  → Uses PRD template
  → Follows R-CTX-04, R-CTX-05, R-VER-08
  → Outputs: QuestionList.md

# 3. Create plan
> plan
  → Loads planning skill
  → Uses Plan template
  → Follows R-DEV-01, R-DEV-02, R-ARCH-01
  → Outputs: Plan.md, TaskTree.md

# 4. Implement features
> build
  → Loads tdd skill
  → Uses Plan template
  → Follows R-DEV-03, R-DEV-05, R-DEV-07, R-DEV-08
  → Outputs: Test files, Production code

# 5. Verify implementation
> verify
  → Loads verification skill
  → Uses Verification template
  → Follows R-VER-01, R-VER-02, R-VER-03, R-VER-04, R-VER-05
  → Outputs: Verification.md

# 6. Deploy to production
> deploy
  → Loads deployment skill
  → Uses Deployment template
  → Follows R-DEP-01, R-DEP-02, R-DEP-03, R-DEP-05, R-DEP-06
  → Outputs: DEPLOYMENT_REPORT.md

# 7. Acceptance testing
> accept
  → Loads acceptance skill
  → Uses Acceptance template
  → Follows R-ACC-01, R-ACC-02, R-ACC-03, R-ACC-04
  → Outputs: ACCEPTANCE_REPORT.md

# 8. Capture lessons
> postmortem
  → Loads postmortem skill
  → Uses Postmortem template
  → Follows R-MEM-01, R-MEM-02, R-MEM-03, R-MEM-04
  → Outputs: POSTMORTEM.md
```

---

## Updates

To update dependency map:
1. Update command file
2. Update skill file
3. Update this document

---

*Generated: 2026-06-17*