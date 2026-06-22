# Skills Index

**Project**: AI-Product-OS  
**Version**: 1.0  
**Last Updated**: 2026-06-16

---

## Overview

This document provides an index of all skills for the AI-Product-OS development process.

## Skill List

| Skill | File | Purpose | Layer |
|-------|------|---------|-------|
| Brainstorming | [brainstorming.md](skills/brainstorming.md) | Explore requirements | Context |
| Grill Me | [grill-me.md](skills/grill-me.md) | Challenge requirements | Context |
| Planning | [planning.md](skills/planning.md) | Create implementation plan | Development |
| Project Init | [project-init.md](skills/project-init.md) | Automated project initialization and setup | Environment |
| TDD | [tdd.md](skills/tdd.md) | Test-driven development | Development |
| Systematic Debugging | [systematic-debugging.md](skills/systematic-debugging.md) | Debug issues | Development |
| Verification | [verification.md](skills/verification.md) | Verify implementation | Verification |
| Deployment | [deployment.md](skills/deployment.md) | Deploy to production | Deployment |
| Acceptance | [acceptance.md](skills/acceptance.md) | Validate features | Acceptance |
| Postmortem | [postmortem.md](skills/postmortem.md) | Capture lessons | Memory |

---

## Skill Details

### Brainstorming

**Purpose**: Explore requirements, define problem scope, and gather user needs.

**Inputs**:
- User request
- Business objectives
- Market context

**Outputs**:
- PRD.md
- QuestionList.md

**Process**:
1. Understand the request
2. Explore requirements
3. Structure output
4. Validate with user

**Associated Template**: PRD.template.md  
**Associated Rules**: R-CTX-01, R-CTX-02, R-CTX-03, R-CTX-06

---

### Grill Me

**Purpose**: Challenge requirements to find gaps, risks, and edge cases.

**Inputs**:
- PRD.md
- Context.md

**Outputs**:
- QuestionList.md
- Risk assessment

**Process**:
1. Read requirements
2. Challenge assumptions
3. Find gaps
4. Identify risks
5. Document edge cases
6. Generate questions

**Associated Template**: PRD.template.md  
**Associated Rules**: R-CTX-04, R-CTX-05, R-VER-08

---

### Planning

**Purpose**: Create structured implementation plan with milestones and tasks.

**Inputs**:
- PRD.md
- Context.md
- Architecture.md

**Outputs**:
- Plan.md
- TaskTree.md

**Process**:
1. Review context
2. Review architecture
3. Define milestones
4. Break down tasks
5. Document plan

**Associated Template**: Plan.template.md  
**Associated Rules**: R-DEV-01, R-DEV-02, R-ARCH-01

---

### Project Init

**Purpose**: Automated steps to generate project boilerplate, apply standardized templates via script, and install dependencies.

**Inputs**:
- Project Directory
- Tech Stack
- Parent Directory

**Outputs**:
- Boilerplate code generated
- Custom configuration files created (jest, tsconfig, eslint)
- Dependencies configured and installed

**Process**:
1. Generate boilerplate via CLI
2. Run OS Setup Script (`setup-project.js`)
3. Install dependencies (`npm install`)
4. Validate setup

**Associated Templates**: jest.config.template.ts, tsconfig.template.json, eslint.config.template.mjs  
**Associated Rules**: R-ENV-01, R-ENV-02

---

### TDD

**Purpose**: Implement features using test-first methodology.

**Inputs**:
- Task requirements
- Acceptance criteria

**Outputs**:
- Test files
- Production code
- Passing test suite

**Process**:
1. RED - Write failing test
2. GREEN - Write minimal code
3. REFACTOR - Clean up
4. Repeat

**Associated Template**: Plan.template.md  
**Associated Rules**: R-DEV-03, R-DEV-05, R-DEV-07

---

### Systematic Debugging

**Purpose**: Debug issues systematically using feedback loops.

**Inputs**:
- Bug report
- Error messages
- Test failures

**Outputs**:
- Root cause identified
- Fix implemented
- Tests added

**Process**:
1. Observe
2. Measure
3. Hypothesize
4. Fix
5. Verify

**Associated Template**: Verification.template.md  
**Associated Rules**: R-VER-01, R-VER-06, R-DEV-05

---

### Verification

**Purpose**: Verify implementation completeness with evidence.

**Inputs**:
- Implementation code
- Test results
- Build output

**Outputs**:
- Verification.md
- Test evidence
- Build evidence

**Process**:
1. Engineering verification
2. User verification
3. Deployment verification
4. Risk assessment
5. Generate report

**Associated Template**: Verification.template.md  
**Associated Rules**: R-VER-01, R-VER-02, R-VER-03, R-VER-04, R-VER-05

---

### Deployment

**Purpose**: Deploy application to production with proper verification.

**Inputs**:
- Build output
- Environment variables

**Outputs**:
- DEPLOYMENT_REPORT.md
- Deployment URL

**Process**:
1. Pre-deployment checks
2. Deploy
3. Post-deployment verification
4. Document

**Associated Template**: Deployment.template.md  
**Associated Rules**: R-DEP-01, R-DEP-02, R-DEP-03, R-DEP-05, R-DEP-06

---

### Acceptance

**Purpose**: Validate features meet user requirements.

**Inputs**:
- PRD.md
- Deployment URL

**Outputs**:
- ACCEPTANCE_REPORT.md
- Screenshots
- Test evidence

**Process**:
1. Define scenarios
2. Test scenarios
3. Manual verification
4. Generate report

**Associated Template**: Acceptance.template.md  
**Associated Rules**: R-ACC-01, R-ACC-02, R-ACC-03, R-ACC-04

---

### Postmortem

**Purpose**: Capture lessons learned and document experience.

**Inputs**:
- Project completion
- Test results
- Deployment logs

**Outputs**:
- POSTMORTEM.md
- Lessons learned
- Recommendations

**Process**:
1. Review project
2. Identify successes
3. Identify issues
4. Extract lessons
5. Generate recommendations
6. Document

**Associated Template**: Postmortem.template.md  
**Associated Rules**: R-MEM-01, R-MEM-02, R-MEM-03, R-MEM-04

---

## Workflow Integration

### Layer 1: Context
- **Skills**: Brainstorming, Grill Me
- **Purpose**: Define and challenge requirements
- **Output**: PRD.md, QuestionList.md

### Layer 2: Architecture
- **Skills**: None (uses templates directly)
- **Purpose**: Define system design
- **Output**: Architecture.md

### Layer 3: Environment & Development
- **Skills**: Project Init, Planning, TDD, Systematic Debugging
- **Purpose**: Initialize environment, plan and implement features
- **Output**: Boilerplate, Plan.md, TaskTree.md, Code

### Layer 4: Verification
- **Skills**: Verification
- **Purpose**: Verify implementation
- **Output**: Verification.md

### Layer 5: Deployment
- **Skills**: Deployment
- **Purpose**: Deploy to production
- **Output**: DEPLOYMENT_REPORT.md

### Layer 6: Acceptance
- **Skills**: Acceptance
- **Purpose**: Validate features
- **Output**: ACCEPTANCE_REPORT.md

### Layer 7: Memory
- **Skills**: Postmortem
- **Purpose**: Capture lessons
- **Output**: POSTMORTEM.md

---

## Skill Dependencies

```
Brainstorming ──▶ Grill Me ──▶ Planning ──▶ Project Init ──▶ TDD ──▶ Verification ──▶ Deployment ──▶ Acceptance ──▶ Postmortem
     │                │            │             │           │          │            │              │              │
     ▼                ▼            ▼             ▼           ▼          ▼            ▼              ▼              ▼
   PRD.md        QuestionList   Plan.md       Project      Code      Verification   Deployment    Acceptance      POSTMORTEM
                  .md           TaskTree      Setup        Tests        .md          Report.md     Report.md          .md
                               .md                                                Evidence
```

---

## Usage Guide

### For New Features
1. Use **Brainstorming** to explore requirements
2. Use **Grill Me** to challenge requirements
3. Use **Planning** to create implementation plan
4. Use **Project Init** to generate project boilerplate and setup environments
5. Use **TDD** to implement features
6. Use **Verification** to verify implementation
7. Use **Deployment** to deploy to production
8. Use **Acceptance** to validate features
9. Use **Postmortem** to capture lessons

### For Bug Fixes
1. Use **Systematic Debugging** to identify root cause
2. Use **TDD** to implement fix
3. Use **Verification** to verify fix
4. Use **Deployment** to deploy fix

### For Project Reviews
1. Use **Postmortem** to capture lessons
2. Update templates based on learnings
3. Share knowledge with team

---

## Updates

To update skills:
1. Edit specific skill file
2. Update this index
3. Notify team
4. Update automation if needed

---

*Generated: 2026-06-16*