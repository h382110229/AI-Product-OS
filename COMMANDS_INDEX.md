# Commands Index

**Project**: AI-Product-OS  
**Version**: 1.0  
**Last Updated**: 2026-06-17

---

## Overview

This document provides an index of all commands for the AI-Product-OS development process.

Commands are the **interface layer** that invokes Skills (capability layer) and uses Templates (structure layer) while following Rules (governance layer).

## Command List

| Command | File | Purpose | Layer |
|---------|------|---------|-------|
| brainstorm | [brainstorm.md](commands/brainstorm.md) | Explore requirements | Context |
| grill | [grill.md](commands/grill.md) | Challenge requirements | Context |
| plan | [plan.md](commands/plan.md) | Create implementation plan | Development |
| scaffold | [scaffold.md](commands/scaffold.md) | Automated environment scaffolding | Environment |
| build | [build.md](commands/build.md) | Implement features (TDD) | Development |
| debug | [debug.md](commands/debug.md) | Debug issues | Development |
| verify | [verify.md](commands/verify.md) | Verify implementation | Verification |
| deploy | [deploy.md](commands/deploy.md) | Deploy to production | Deployment |
| accept | [accept.md](commands/accept.md) | Acceptance testing | Acceptance |
| postmortem | [postmortem.md](commands/postmortem.md) | Capture lessons | Memory |

---

## Command Details

### brainstorm

**Purpose**: Explore requirements, define problem scope, and gather user needs.

**Trigger**: User wants to start a new project or has a new feature idea.

**Inputs**: User request, business objectives, market context.

**Outputs**: PRD.md, QuestionList.md.

**Invoked Skills**: brainstorming.md  
**Related Templates**: PRD.template.md  
**Related Rules**: R-CTX-01, R-CTX-02, R-CTX-03, R-CTX-06

---

### grill

**Purpose**: Challenge requirements to find gaps, risks, and edge cases.

**Trigger**: PRD.md exists and needs validation.

**Inputs**: PRD.md, Context.md.

**Outputs**: QuestionList.md, risk assessment.

**Invoked Skills**: grill-me.md  
**Related Templates**: PRD.template.md  
**Related Rules**: R-CTX-04, R-CTX-05, R-VER-08

---

### plan

**Purpose**: Create structured implementation plan with milestones and tasks.

**Trigger**: Context.md and Architecture.md exist.

**Inputs**: PRD.md, Context.md, Architecture.md.

**Outputs**: Plan.md, TaskTree.md.

**Invoked Skills**: planning.md  
**Related Templates**: Plan.template.md  
**Related Rules**: R-DEV-01, R-DEV-02, R-ARCH-01

---

### scaffold

**Purpose**: Automated environment scaffolding to initialize a project with boilerplate code, templates, and dependencies.

**Trigger**: Start of a new project, need to set up standard project boilerplate.

**Inputs**: Project Directory, Tech Stack.

**Outputs**: Initialized project structure, applied templates, installed dependencies.

**Invoked Skills**: scaffolding.md  
**Related Templates**: jest.config.template.ts, tsconfig.template.json, eslint.config.template.mjs  
**Related Rules**: R-ENV-01, R-ENV-02

---

### build

**Purpose**: Implement features using test-driven development.

**Trigger**: Plan.md exists with tasks defined.

**Inputs**: Plan.md, TaskTree.md, Architecture.md.

**Outputs**: Test files, production code, passing test suite.

**Invoked Skills**: tdd.md  
**Related Templates**: Plan.template.md  
**Related Rules**: R-DEV-03, R-DEV-05, R-DEV-07, R-DEV-08

---

### debug

**Purpose**: Debug issues systematically using feedback loops.

**Trigger**: Bug reported, test failures, unexpected behavior.

**Inputs**: Bug report, error messages, test failures.

**Outputs**: Root cause identified, fix implemented, tests added.

**Invoked Skills**: systematic-debugging.md  
**Related Templates**: Verification.template.md  
**Related Rules**: R-VER-01, R-VER-06, R-DEV-05

---

### verify

**Purpose**: Verify implementation completeness with evidence.

**Trigger**: Implementation complete, all tests passing.

**Inputs**: Implementation code, test results, build output.

**Outputs**: Verification.md, test evidence, build evidence.

**Invoked Skills**: verification.md  
**Related Templates**: Verification.template.md  
**Related Rules**: R-VER-01, R-VER-02, R-VER-03, R-VER-04, R-VER-05

---

### deploy

**Purpose**: Deploy application to production.

**Trigger**: Verification complete, ready for deployment.

**Inputs**: Build output, environment variables.

**Outputs**: DEPLOYMENT_REPORT.md, deployment URL.

**Invoked Skills**: deployment.md  
**Related Templates**: Deployment.template.md  
**Related Rules**: R-DEP-01, R-DEP-02, R-DEP-03, R-DEP-05, R-DEP-06

---

### accept

**Purpose**: Validate features meet user requirements.

**Trigger**: Deployment complete, site accessible.

**Inputs**: PRD.md, deployment URL.

**Outputs**: ACCEPTANCE_REPORT.md, screenshots, test evidence.

**Invoked Skills**: acceptance.md  
**Related Templates**: Acceptance.template.md  
**Related Rules**: R-ACC-01, R-ACC-02, R-ACC-03, R-ACC-04

---

### postmortem

**Purpose**: Capture lessons learned and document experience.

**Trigger**: Project complete, acceptance testing done.

**Inputs**: Project completion, test results, deployment logs.

**Outputs**: POSTMORTEM.md, lessons learned, recommendations.

**Invoked Skills**: postmortem.md  
**Related Templates**: Postmortem.template.md  
**Related Rules**: R-MEM-01, R-MEM-02, R-MEM-03, R-MEM-04

---

## Command Workflow

```
brainstorm → grill → plan → scaffold → build → verify → deploy → accept → postmortem
    │          │       │        │        │        │        │         │          │
    ▼          ▼       ▼        ▼        ▼        ▼        ▼         ▼          ▼
  PRD.md   Questions  Plan   Project   Code    Verify   Deploy    Accept    Postmortem
           .md        .md    Setup     Tests    .md      .md       .md        .md
```

---

## Layer Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    COMMANDS LAYER (Interface)                │
│    brainstorm, grill, plan, scaffold, build, debug, verify, │
│    deploy, accept, postmortem                               │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                     SKILLS LAYER (Capability)                │
│    brainstorming, grill-me, planning, tdd,                  │
│    systematic-debugging, verification, deployment,          │
│    acceptance, postmortem                                   │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                   TEMPLATES LAYER (Structure)                │
│    PRD, Context, Architecture, Plan, Verification,          │
│    Deployment, Acceptance, Postmortem                       │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                     RULES LAYER (Governance)                 │
│    Context, Architecture, Development, Verification,        │
│    Deployment, Acceptance, Memory                           │
└─────────────────────────────────────────────────────────────┘
```

---

## Usage Guide

### For New Projects
1. Execute `brainstorm` to explore requirements
2. Execute `grill` to challenge requirements
3. Execute `plan` to create implementation plan
4. Execute `scaffold` to initialize project environment
5. Execute `build` to implement features
6. Execute `verify` to verify implementation
7. Execute `deploy` to deploy to production
8. Execute `accept` to validate features
9. Execute `postmortem` to capture lessons

### For Bug Fixes
1. Execute `debug` to identify root cause
2. Execute `build` to implement fix
3. Execute `verify` to verify fix
4. Execute `deploy` to deploy fix

---

## Updates

To update commands:
1. Edit specific command file
2. Update this index
3. Notify team

---

*Generated: 2026-06-17*