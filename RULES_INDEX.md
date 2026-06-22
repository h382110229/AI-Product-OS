# Rules Index

**Project**: AI-Product-OS  
**Version**: 2.0  
**Last Updated**: 2026-06-16

---

## Overview

This document provides an index of all rules governing the AI-Product-OS development process.

## Rule Categories

| Category | File | Purpose | Layer |
|----------|------|---------|-------|
| Context | [context.md](rules/context.md) | Requirement definition quality | 1 |
| Architecture | [architecture.md](rules/architecture.md) | Architecture decision quality | 2 |
| Development | [development.md](rules/development.md) | Code development standards | 3 |
| Verification | [verification.md](rules/verification.md) | Verification requirements | 4 |
| Deployment | [deployment.md](rules/deployment.md) | Deployment procedures | 5 |
| Acceptance | [acceptance.md](rules/acceptance.md) | Acceptance testing | 6 |
| Memory | [memory.md](rules/memory.md) | Experience accumulation | 7 |

---

## Layer Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Memory Layer (7)                         │
│    Patterns, Anti-patterns, Templates, Lessons Learned      │
└─────────────────────────────────────────────────────────────┘
                              ▲
                              │
┌─────────────────────────────────────────────────────────────┐
│                   Acceptance Layer (6)                       │
│          User Verification, Screenshot Evidence              │
└─────────────────────────────────────────────────────────────┘
                              ▲
                              │
┌─────────────────────────────────────────────────────────────┐
│                   Deployment Layer (5)                       │
│          Build, Deploy, Verify, Rollback                     │
└─────────────────────────────────────────────────────────────┘
                              ▲
                              │
┌─────────────────────────────────────────────────────────────┐
│                   Verification Layer (4)                     │
│          Three-Layer Verification, Evidence                  │
└─────────────────────────────────────────────────────────────┘
                              ▲
                              │
┌─────────────────────────────────────────────────────────────┐
│                   Development Layer (3)                      │
│          TDD, One Task at a Time, Minimal Code               │
└─────────────────────────────────────────────────────────────┘
                              ▲
                              │
┌─────────────────────────────────────────────────────────────┐
│                   Architecture Layer (2)                     │
│          Components, Interfaces, Data Flow                   │
└─────────────────────────────────────────────────────────────┘
                              ▲
                              │
┌─────────────────────────────────────────────────────────────┐
│                     Context Layer (1)                        │
│          Problem, Users, Goals, Constraints                  │
└─────────────────────────────────────────────────────────────┘
```

---

## Context Rules

| ID | Rule | Stop Condition |
|----|------|----------------|
| R-CTX-01 | Problem Definition First | No problem statement |
| R-CTX-02 | User Identification | No user definition |
| R-CTX-03 | Goal Specification | Vague goals |
| R-CTX-04 | Constraint Documentation | Missing constraints |
| R-CTX-05 | Assumption Listing | Hidden assumptions |
| R-CTX-06 | Scope Boundary | No scope definition |
| R-CTX-07 | Requirement Validation | No validation |
| R-CTX-08 | Context Completeness | Context.md missing |

---

## Architecture Rules

| ID | Rule | Stop Condition |
|----|------|----------------|
| R-ARCH-01 | Context Before Architecture | Context.md missing |
| R-ARCH-02 | Decision Documentation | Undocumented decision |
| R-ARCH-03 | Component Identification | Missing components |
| R-ARCH-04 | Interface Definition | No interfaces |
| R-ARCH-05 | Data Flow Documentation | No data flow |
| R-ARCH-06 | Technology Selection | Unjustified choices |
| R-ARCH-07 | Scalability Consideration | No scalability plan |
| R-ARCH-08 | Architecture Review | No review |

---

## Development Rules

| ID | Rule | Stop Condition |
|----|------|----------------|
| R-DEV-01 | Context Before Code | Context.md missing |
| R-DEV-02 | Plan Before Implementation | Plan.md missing |
| R-DEV-03 | Test-Driven Development | Code before test |
| R-DEV-04 | One Task at a Time | Multiple tasks in_progress |
| R-DEV-05 | Verify After Each Task | Tests failing |
| R-DEV-06 | No Unverified Claims | No evidence |
| R-DEV-07 | Minimal Implementation | Over-engineering |
| R-DEV-08 | Clean Code | Comments added |

---

## Verification Rules

| ID | Rule | Stop Condition |
|----|------|----------------|
| R-VER-01 | Never Claim Without Evidence | No evidence |
| R-VER-02 | Three-Layer Verification | Missing layer |
| R-VER-03 | Engineering Verification | Any failure |
| R-VER-04 | User Verification | Scenario fails |
| R-VER-05 | Deployment Verification | Build fails |
| R-VER-06 | Evidence Reproducibility | Cannot reproduce |
| R-VER-07 | Acceptance Criteria | Criteria not met |
| R-VER-08 | Risk Assessment | High risk unmitigated |

---

## Deployment Rules

| ID | Rule | Stop Condition |
|----|------|----------------|
| R-DEP-01 | Build Before Deploy | Build fails |
| R-DEP-02 | Test Before Deploy | Tests failing |
| R-DEP-03 | Environment Variables | Missing variables |
| R-DEP-04 | Incremental Deployment | Large changes |
| R-DEP-05 | Verify After Deploy | Not accessible |
| R-DEP-06 | Rollback Plan | No rollback |
| R-DEP-07 | Monitor After Deploy | Errors found |
| R-DEP-08 | Document Deployment | No documentation |

---

## Acceptance Rules

| ID | Rule | Stop Condition |
|----|------|----------------|
| R-ACC-01 | Define Acceptance Criteria | No criteria |
| R-ACC-02 | Test All Scenarios | Untested scenario |
| R-ACC-03 | Manual Verification | No manual test |
| R-ACC-04 | Screenshot Evidence | No screenshots |
| R-ACC-05 | Edge Case Testing | Edge cases untested |
| R-ACC-06 | Cross-Browser Testing | Browser issues |
| R-ACC-07 | Mobile Testing | Mobile issues |
| R-ACC-08 | Accessibility Testing | Accessibility issues |

---

## Memory Rules

| ID | Rule | Stop Condition |
|----|------|----------------|
| R-MEM-01 | Capture Lessons Learned | No lessons captured |
| R-MEM-02 | Pattern Recognition | No pattern documentation |
| R-MEM-03 | Anti-Pattern Cataloging | Repeated mistake |
| R-MEM-04 | Template Creation | Recurring task without template |
| R-MEM-05 | Knowledge Sharing | Knowledge siloed |
| R-MEM-06 | Regular Review | Stale knowledge |
| R-MEM-07 | Searchability | Knowledge buried |
| R-MEM-08 | Version Control | No version control |

---

## Rule Dependency Map

```
Context (1)
    │
    ▼
Architecture (2)
    │
    ▼
Development (3)
    │
    ▼
Verification (4)
    │
    ▼
Deployment (5)
    │
    ▼
Acceptance (6)
    │
    ▼
Memory (7) ──────────────────────────────────────┐
    │                                              │
    └──────────────────────────────────────────────┘
                    (Feedback Loop)
```

### Dependency Details

| From | To | Relationship |
|------|-----|--------------|
| Context | Architecture | Architecture requires Context |
| Architecture | Development | Development requires Architecture |
| Development | Verification | Verification validates Development |
| Verification | Deployment | Deployment requires Verification |
| Deployment | Acceptance | Acceptance validates Deployment |
| Acceptance | Memory | Memory captures Acceptance lessons |
| Memory | Context | Memory informs future Context |

---

## Quick Reference

### Layer 1: Context
1. Define problem
2. Identify users
3. Set goals
4. Document constraints
5. List assumptions
6. Define scope

### Layer 2: Architecture
1. Review context
2. Identify components
3. Define interfaces
4. Document data flow
5. Select technology
6. Log decisions

### Layer 3: Development
1. Check context exists
2. Check plan exists
3. Write test first
4. Implement minimally
5. Verify after each task

### Layer 4: Verification
1. Engineering verification
2. User verification
3. Deployment verification
4. Collect evidence
5. Document results

### Layer 5: Deployment
1. Build successfully
2. Test all passing
3. Configure environment
4. Deploy incrementally
5. Verify deployment

### Layer 6: Acceptance
1. Define criteria
2. Test all scenarios
3. Manual verification
4. Screenshot evidence
5. Document results

### Layer 7: Memory
1. Capture lessons
2. Document patterns
3. Catalog anti-patterns
4. Create templates
5. Share knowledge

---

## Stop Conditions Summary

### Layer 1: Context
- No problem statement
- No user definition
- Vague goals
- Context.md missing

### Layer 2: Architecture
- Context.md missing
- Undocumented decisions
- Missing components
- No interfaces

### Layer 3: Development
- Context.md missing
- Plan.md missing
- Code before test
- Tests failing

### Layer 4: Verification
- No evidence
- Tests failing
- Build fails
- Missing layer

### Layer 5: Deployment
- Build fails
- Tests failing
- Missing environment variables
- Not accessible

### Layer 6: Acceptance
- No criteria
- Untested scenarios
- No manual test
- No screenshots

### Layer 7: Memory
- No lessons captured
- Repeated mistakes
- Knowledge siloed
- Stale knowledge

---

## Workflow Integration

```
Context → Architecture → Development → Verification → Deployment → Acceptance → Memory
   │           │              │              │              │            │          │
   ▼           ▼              ▼              ▼              ▼            ▼          ▼
R-CTX-*    R-ARCH-*       R-DEV-*        R-VER-*        R-DEP-*      R-ACC-*    R-MEM-*
   │           │              │              │              │            │          │
   ▼           ▼              ▼              ▼              ▼            ▼          ▼
Stop if:    Stop if:       Stop if:       Stop if:       Stop if:     Stop if:   Stop if:
- No        - No context   - No context   - No evidence  - Build      - No       - No
  problem   - No           - No plan      - Tests fail     fail       criteria   lessons
- No          components   - Code before  - Missing      - Tests      - Untested - Repeated
  users     - No             test           layer          fail         scenarios  mistakes
- Vague       interfaces                                       - No
  goals                                                        manual
```

---

## Updates

To update rules:
1. Edit specific rule file
2. Update this index
3. Update dependency map if needed
4. Notify team
5. Update automation if needed

---

*Generated: 2026-06-16*