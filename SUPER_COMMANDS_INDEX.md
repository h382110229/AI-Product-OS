# Super Commands Index

**Project**: AI-Product-OS  
**Version**: 1.0  
**Last Updated**: 2026-06-17

---

## Overview

Super Commands are high-level orchestration commands that automate complex multi-step workflows. They invoke regular Commands, which in turn invoke Skills, Templates, and Rules.

## Super Commands List

| Super Command | File | Purpose |
|---------------|------|---------|
| /init-project | [init-project.md](commands/init-project.md) | Initialize complete project from requirements |
| /ship | [ship.md](commands/ship.md) | Execute complete shipping pipeline |

---

## Super Command Details

### /init-project

**Purpose**: Automatically initialize a complete project from high-level requirements.

**Inputs**:
- Project Name
- Project Type (website, saas, dashboard, android)
- Tech Stack
- Goals

**Outputs**:
- PRD.md
- QuestionList.md
- Context.md
- Architecture.md
- Plan.md
- TaskTree.md

**Workflow Selection**:
| Project Type | Workflow |
|--------------|----------|
| website | website.workflow |
| saas | saas.workflow |
| dashboard | dashboard.workflow |
| android | android.workflow |

**Execution Flow**:
```
/init-project
    │
    ├──▶ Select Workflow
    │
    ├──▶ /brainstorm → PRD.md
    │
    ├──▶ /grill → QuestionList.md
    │
    └──▶ /plan → Context.md, Architecture.md, Plan.md
```

---

### /ship

**Purpose**: Execute complete shipping pipeline and output GO/NO-GO decision.

**Inputs**:
- Project Directory

**Outputs**:
- GO / NO-GO decision
- Verification.md
- Build Output
- Deployment URL
- Acceptance Report

**Execution Flow**:
```
/ship
    │
    ├──▶ /verify → Verification.md
    │
    ├──▶ /build → Build Output
    │
    ├──▶ /deploy → Deployment URL
    │
    ├──▶ /accept → Acceptance Report
    │
    └──▶ GO / NO-GO
```

**Decision Matrix**:
| Check | Weight | Status |
|-------|--------|--------|
| Verification | 25% | PASS/FAIL |
| Build | 25% | SUCCESS/FAILED |
| Deployment | 25% | SUCCESS/FAILED |
| Acceptance | 25% | PASS/FAIL |

**Decision**:
- Score >= 80% → GO
- Score < 80% → NO-GO

---

## Comparison: Super Commands vs Commands

| Aspect | Super Commands | Commands |
|--------|----------------|----------|
| Purpose | Orchestrate multiple commands | Execute single operation |
| Scope | End-to-end workflow | Single step |
| Output | Multiple artifacts | Single artifact |
| Automation | High | Medium |

---

## Usage Guide

### Starting a New Project

```bash
/init-project
  name: my-website
  type: website
  stack: Next.js, TypeScript, TailwindCSS
  goals: Build a portfolio website
```

**Result**: All planning artifacts generated automatically.

### Shipping a Project

```bash
/ship
  project_dir: projects/my-website
```

**Result**: GO/NO-GO decision with full verification.

---

## Updates

To update super commands:
1. Edit specific super command file
2. Update this index
3. Notify team

---

*Generated: 2026-06-17*