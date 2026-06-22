# Workflow Dependency Map

**Project**: AI-Product-OS  
**Version**: 1.0  
**Last Updated**: 2026-06-17

---

## Overview

This document shows the complete dependency relationships between Workflows, Commands, Skills, Templates, and Rules.

## Visual Dependency Map

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                          WORKFLOW DEPENDENCY MAP                            │
└─────────────────────────────────────────────────────────────────────────────┘

WORKFLOWS LAYER (Orchestration)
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

### Website Workflow

```
website.workflow.md
    │
    ├──▶ brainstorm (Command)
    │       └──▶ brainstorming (Skill)
    │               └──▶ PRD.template.md (Template)
    │                       └──▶ R-CTX-01, R-CTX-02, R-CTX-03, R-CTX-06 (Rules)
    │
    ├──▶ grill (Command)
    │       └──▶ grill-me (Skill)
    │               └──▶ PRD.template.md (Template)
    │                       └──▶ R-CTX-04, R-CTX-05, R-VER-08 (Rules)
    │
    ├──▶ plan (Command)
    │       └──▶ planning (Skill)
    │               └──▶ Context.template.md, Architecture.template.md, Plan.template.md (Templates)
    │                       └──▶ R-DEV-01, R-DEV-02, R-ARCH-01 (Rules)
    │
    ├──▶ build (Command)
    │       └──▶ tdd (Skill)
    │               └──▶ Plan.template.md (Template)
    │                       └──▶ R-DEV-03, R-DEV-05, R-DEV-07, R-DEV-08 (Rules)
    │
    ├──▶ verify (Command)
    │       └──▶ verification (Skill)
    │               └──▶ Verification.template.md (Template)
    │                       └──▶ R-VER-01, R-VER-02, R-VER-03, R-VER-04, R-VER-05 (Rules)
    │
    ├──▶ deploy (Command)
    │       └──▶ deployment (Skill)
    │               └──▶ Deployment.template.md (Template)
    │                       └──▶ R-DEP-01, R-DEP-02, R-DEP-03, R-DEP-05, R-DEP-06 (Rules)
    │
    ├──▶ accept (Command)
    │       └──▶ acceptance (Skill)
    │               └──▶ Acceptance.template.md (Template)
    │                       └──▶ R-ACC-01, R-ACC-02, R-ACC-03, R-ACC-04 (Rules)
    │
    └──▶ postmortem (Command)
            └──▶ postmortem (Skill)
                    └──▶ Postmortem.template.md (Template)
                            └──▶ R-MEM-01, R-MEM-02, R-MEM-03, R-MEM-04 (Rules)
```

### SaaS Workflow

```
saas.workflow.md
    │
    ├──▶ brainstorm (Command) → Skill → Template → Rule
    ├──▶ grill (Command) → Skill → Template → Rule
    ├──▶ plan (Command) → Skill → Template → Rule
    ├──▶ build (Command) → Skill → Template → Rule
    ├──▶ debug (Command) → Skill → Template → Rule
    ├──▶ verify (Command) → Skill → Template → Rule
    ├──▶ deploy (Command) → Skill → Template → Rule
    ├──▶ accept (Command) → Skill → Template → Rule
    └──▶ postmortem (Command) → Skill → Template → Rule
```

### Dashboard Workflow

```
dashboard.workflow.md
    │
    ├──▶ brainstorm (Command) → Skill → Template → Rule
    ├──▶ grill (Command) → Skill → Template → Rule
    ├──▶ plan (Command) → Skill → Template → Rule
    ├──▶ build (Command) → Skill → Template → Rule
    ├──▶ debug (Command) → Skill → Template → Rule
    ├──▶ verify (Command) → Skill → Template → Rule
    ├──▶ deploy (Command) → Skill → Template → Rule
    ├──▶ accept (Command) → Skill → Template → Rule
    └──▶ postmortem (Command) → Skill → Template → Rule
```

### Android Workflow

```
android.workflow.md
    │
    ├──▶ brainstorm (Command) → Skill → Template → Rule
    ├──▶ grill (Command) → Skill → Template → Rule
    ├──▶ plan (Command) → Skill → Template → Rule
    ├──▶ build (Command) → Skill → Template → Rule
    ├──▶ debug (Command) → Skill → Template → Rule
    ├──▶ verify (Command) → Skill → Template → Rule
    ├──▶ deploy (Command) → Skill → Template → Rule
    ├──▶ accept (Command) → Skill → Template → Rule
    └──▶ postmortem (Command) → Skill → Template → Rule
```

---

## Dependency Matrix

### Workflow → Command

| Workflow | brainstorm | grill | plan | build | debug | verify | deploy | accept | postmortem |
|----------|------------|-------|------|-------|-------|--------|--------|--------|------------|
| Website | ✅ | ✅ | ✅ | ✅ | Optional | ✅ | ✅ | ✅ | ✅ |
| SaaS | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Dashboard | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Android | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |

### Command → Skill

| Command | Skill |
|---------|-------|
| brainstorm | brainstorming |
| grill | grill-me |
| plan | planning |
| build | tdd |
| debug | systematic-debugging |
| verify | verification |
| deploy | deployment |
| accept | acceptance |
| postmortem | postmortem |

### Skill → Template

| Skill | Template(s) |
|-------|-------------|
| brainstorming | PRD.template.md |
| grill-me | PRD.template.md |
| planning | Context.template.md, Architecture.template.md, Plan.template.md |
| tdd | Plan.template.md |
| systematic-debugging | Verification.template.md |
| verification | Verification.template.md |
| deployment | Deployment.template.md |
| acceptance | Acceptance.template.md |
| postmortem | Postmortem.template.md |

### Template → Rule

| Template | Rules |
|----------|-------|
| PRD.template.md | R-CTX-01, R-CTX-02, R-CTX-03, R-CTX-04, R-CTX-05, R-CTX-06, R-CTX-07 |
| Context.template.md | R-CTX-01, R-CTX-02, R-CTX-03, R-CTX-04, R-CTX-05, R-CTX-06, R-CTX-07, R-CTX-08 |
| Architecture.template.md | R-ARCH-01, R-ARCH-02, R-ARCH-03, R-ARCH-04, R-ARCH-05, R-ARCH-06, R-ARCH-07, R-ARCH-08 |
| Plan.template.md | R-DEV-01, R-DEV-02, R-ARCH-01 |
| Verification.template.md | R-VER-01, R-VER-02, R-VER-03, R-VER-04, R-VER-05, R-VER-06, R-VER-07, R-VER-08 |
| Deployment.template.md | R-DEP-01, R-DEP-02, R-DEP-03, R-DEP-04, R-DEP-05, R-DEP-06, R-DEP-07, R-DEP-08 |
| Acceptance.template.md | R-ACC-01, R-ACC-02, R-ACC-03, R-ACC-04, R-ACC-05, R-ACC-06, R-ACC-07, R-ACC-08 |
| Postmortem.template.md | R-MEM-01, R-MEM-02, R-MEM-03, R-MEM-04, R-MEM-05, R-MEM-06, R-MEM-07, R-MEM-08 |

---

## Layer Architecture

```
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

## Execution Flow Example

### Website Project

```
User: "Build a portfolio website"
    │
    ▼
┌─────────────────────────────────────────────────────────────┐
│ website.workflow.md                                          │
│    │                                                         │
│    ├── Step 1: /brainstorm                                  │
│    │       └── brainstorming skill                          │
│    │               └── PRD.template.md                      │
│    │                       └── R-CTX-01, R-CTX-02, ...      │
│    │                                                         │
│    ├── Step 2: /grill                                       │
│    │       └── grill-me skill                               │
│    │               └── PRD.template.md                      │
│    │                       └── R-CTX-04, R-CTX-05, ...      │
│    │                                                         │
│    ├── Step 3: /plan                                        │
│    │       └── planning skill                               │
│    │               └── Context, Architecture, Plan templates│
│    │                       └── R-DEV-01, R-DEV-02, ...      │
│    │                                                         │
│    ├── Step 4: /build                                       │
│    │       └── tdd skill                                    │
│    │               └── Plan.template.md                     │
│    │                       └── R-DEV-03, R-DEV-05, ...      │
│    │                                                         │
│    ├── Step 5: /verify                                      │
│    │       └── verification skill                           │
│    │               └── Verification.template.md             │
│    │                       └── R-VER-01, R-VER-02, ...      │
│    │                                                         │
│    ├── Step 6: /deploy                                      │
│    │       └── deployment skill                             │
│    │               └── Deployment.template.md               │
│    │                       └── R-DEP-01, R-DEP-02, ...      │
│    │                                                         │
│    ├── Step 7: /accept                                      │
│    │       └── acceptance skill                             │
│    │               └── Acceptance.template.md               │
│    │                       └── R-ACC-01, R-ACC-02, ...      │
│    │                                                         │
│    └── Step 8: /postmortem                                  │
│            └── postmortem skill                             │
│                    └── Postmortem.template.md               │
│                            └── R-MEM-01, R-MEM-02, ...      │
└─────────────────────────────────────────────────────────────┘
```

---

## Updates

To update dependency map:
1. Update workflow file
2. Update command file
3. Update this document

---

*Generated: 2026-06-17*