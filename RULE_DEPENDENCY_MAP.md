# Rule Dependency Map

**Project**: AI-Product-OS  
**Version**: 2.0  
**Last Updated**: 2026-06-16

---

## Visual Dependency Map

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              RULE DEPENDENCY MAP                            │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│                                                                             │
│    ┌─────────────┐                                                          │
│    │  CONTEXT    │ Layer 1                                                   │
│    │  (R-CTX-*)  │                                                          │
│    └──────┬──────┘                                                          │
│           │                                                                  │
│           │ requires                                                         │
│           ▼                                                                  │
│    ┌─────────────┐                                                          │
│    │ARCHITECTURE │ Layer 2                                                   │
│    │ (R-ARCH-*)  │                                                          │
│    └──────┬──────┘                                                          │
│           │                                                                  │
│           │ requires                                                         │
│           ▼                                                                  │
│    ┌─────────────┐                                                          │
│    │DEVELOPMENT  │ Layer 3                                                   │
│    │ (R-DEV-*)   │                                                          │
│    └──────┬──────┘                                                          │
│           │                                                                  │
│           │ validates                                                        │
│           ▼                                                                  │
│    ┌─────────────┐                                                          │
│    │VERIFICATION │ Layer 4                                                   │
│    │ (R-VER-*)   │                                                          │
│    └──────┬──────┘                                                          │
│           │                                                                  │
│           │ requires                                                         │
│           ▼                                                                  │
│    ┌─────────────┐                                                          │
│    │ DEPLOYMENT  │ Layer 5                                                   │
│    │ (R-DEP-*)   │                                                          │
│    └──────┬──────┘                                                          │
│           │                                                                  │
│           │ validates                                                        │
│           ▼                                                                  │
│    ┌─────────────┐                                                          │
│    │ ACCEPTANCE  │ Layer 6                                                   │
│    │ (R-ACC-*)   │                                                          │
│    └──────┬──────┘                                                          │
│           │                                                                  │
│           │ captures                                                         │
│           ▼                                                                  │
│    ┌─────────────┐      ┌─────────────────────────────────────────────────┐ │
│    │   MEMORY    │─────▶│ Informs future Context, Architecture, etc.      │ │
│    │  (R-MEM-*)  │      │                                                 │ │
│    └─────────────┘      └─────────────────────────────────────────────────┘ │
│           ▲                                                                  │
│           │                                                                  │
│           └──────────────────────────────────────────────────────────────────┘
│                              (Feedback Loop)                                 │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Linear Flow

```
Context ──▶ Architecture ──▶ Development ──▶ Verification ──▶ Deployment ──▶ Acceptance ──▶ Memory
   │              │               │               │               │              │            │
   │              │               │               │               │              │            │
   ▼              ▼               ▼               ▼               ▼              ▼            ▼
Problem      Components       TDD            Evidence        Build           Criteria     Lessons
Users        Interfaces       One Task       Three-Layer     Deploy          Scenarios    Patterns
Goals        Data Flow        Minimal Code   Engineering     Verify          Manual       Templates
Constraints  Tech Stack       Verify         User            Rollback        Screenshots  Anti-patterns
Assumptions  Decisions        Clean Code     Deployment      Monitor         Edge Cases   Knowledge
Scope        Scalability                                       Document      Accessibility
```

---

## Dependency Matrix

| From | To | Relationship | Description |
|------|-----|--------------|-------------|
| Context | Architecture | REQUIRES | Architecture needs Context to make decisions |
| Architecture | Development | REQUIRES | Development needs Architecture to implement |
| Development | Verification | VALIDATES | Verification validates Development quality |
| Verification | Deployment | REQUIRES | Deployment needs Verification to proceed |
| Deployment | Acceptance | VALIDATES | Acceptance validates Deployment success |
| Acceptance | Memory | CAPTURES | Memory captures Acceptance lessons |
| Memory | Context | INFORMS | Memory informs future Context |

---

## Detailed Dependencies

### Context Layer (1)
**Depends On**: None (Entry Point)  
**Depended By**: Architecture, Development

| Rule | Depends On | Depended By |
|------|------------|-------------|
| R-CTX-01 | None | R-ARCH-01, R-DEV-01 |
| R-CTX-02 | None | R-ARCH-01 |
| R-CTX-03 | None | R-ARCH-01 |
| R-CTX-04 | None | R-ARCH-06 |
| R-CTX-05 | None | R-ARCH-01 |
| R-CTX-06 | None | R-ARCH-01 |
| R-CTX-07 | None | R-ARCH-08 |
| R-CTX-08 | None | R-ARCH-01, R-DEV-01 |

### Architecture Layer (2)
**Depends On**: Context  
**Depended By**: Development

| Rule | Depends On | Depended By |
|------|------------|-------------|
| R-ARCH-01 | R-CTX-08 | R-DEV-01 |
| R-ARCH-02 | R-CTX-01 | R-DEV-02 |
| R-ARCH-03 | R-CTX-01 | R-DEV-02 |
| R-ARCH-04 | R-ARCH-03 | R-DEV-02 |
| R-ARCH-05 | R-ARCH-03 | R-DEV-02 |
| R-ARCH-06 | R-CTX-04 | R-DEV-02 |
| R-ARCH-07 | R-CTX-03 | R-DEV-02 |
| R-ARCH-08 | R-CTX-07 | R-DEV-02 |

### Development Layer (3)
**Depends On**: Context, Architecture  
**Depended By**: Verification

| Rule | Depends On | Depended By |
|------|------------|-------------|
| R-DEV-01 | R-CTX-08, R-ARCH-01 | R-VER-03 |
| R-DEV-02 | R-ARCH-02 | R-VER-03 |
| R-DEV-03 | None | R-VER-03 |
| R-DEV-04 | None | R-VER-03 |
| R-DEV-05 | None | R-VER-03 |
| R-DEV-06 | None | R-VER-01 |
| R-DEV-07 | None | R-VER-03 |
| R-DEV-08 | None | R-VER-03 |

### Verification Layer (4)
**Depends On**: Development  
**Depended By**: Deployment

| Rule | Depends On | Depended By |
|------|------------|-------------|
| R-VER-01 | R-DEV-06 | R-DEP-05 |
| R-VER-02 | R-DEV-05 | R-DEP-05 |
| R-VER-03 | R-DEV-05 | R-DEP-01 |
| R-VER-04 | R-DEV-05 | R-DEP-05 |
| R-VER-05 | R-DEP-01 | R-DEP-05 |
| R-VER-06 | R-VER-01 | R-DEP-05 |
| R-VER-07 | R-ACC-01 | R-ACC-02 |
| R-VER-08 | None | R-DEP-05 |

### Deployment Layer (5)
**Depends On**: Verification  
**Depended By**: Acceptance

| Rule | Depends On | Depended By |
|------|------------|-------------|
| R-DEP-01 | R-VER-03 | R-ACC-02 |
| R-DEP-02 | R-VER-03 | R-ACC-02 |
| R-DEP-03 | None | R-ACC-02 |
| R-DEP-04 | None | R-ACC-02 |
| R-DEP-05 | R-VER-01, R-VER-02 | R-ACC-02 |
| R-DEP-06 | None | R-ACC-02 |
| R-DEP-07 | None | R-ACC-02 |
| R-DEP-08 | None | R-ACC-02 |

### Acceptance Layer (6)
**Depends On**: Deployment  
**Depended By**: Memory

| Rule | Depends On | Depended By |
|------|------------|-------------|
| R-ACC-01 | R-VER-07 | R-MEM-01 |
| R-ACC-02 | R-DEP-05 | R-MEM-01 |
| R-ACC-03 | R-ACC-02 | R-MEM-01 |
| R-ACC-04 | R-ACC-02 | R-MEM-01 |
| R-ACC-05 | R-ACC-02 | R-MEM-01 |
| R-ACC-06 | R-ACC-02 | R-MEM-01 |
| R-ACC-07 | R-ACC-02 | R-MEM-01 |
| R-ACC-08 | R-ACC-02 | R-MEM-01 |

### Memory Layer (7)
**Depends On**: Acceptance  
**Depended By**: Context (Feedback Loop)

| Rule | Depends On | Depended By |
|------|------------|-------------|
| R-MEM-01 | R-ACC-02 | R-CTX-01 |
| R-MEM-02 | R-MEM-01 | R-ARCH-02 |
| R-MEM-03 | R-MEM-01 | R-DEV-03 |
| R-MEM-04 | R-MEM-02 | R-DEV-01 |
| R-MEM-05 | R-MEM-01 | R-CTX-01 |
| R-MEM-06 | None | R-CTX-01 |
| R-MEM-07 | R-MEM-01 | R-CTX-01 |
| R-MEM-08 | None | R-CTX-01 |

---

## Feedback Loops

### Primary Feedback Loop
```
Memory ──▶ Context ──▶ Architecture ──▶ Development ──▶ Verification ──▶ Deployment ──▶ Acceptance ──▶ Memory
   │                                                                                              │
   └──────────────────────────────────────────────────────────────────────────────────────────────┘
```

### Secondary Feedback Loops

#### Loop 1: Verification → Development
```
Verification ──▶ Development (fix issues)
     │                │
     └────────────────┘
```

#### Loop 2: Acceptance → Deployment
```
Acceptance ──▶ Deployment (fix issues)
     │              │
     └──────────────┘
```

#### Loop 3: Memory → All Layers
```
Memory ──▶ Context (lessons learned)
Memory ──▶ Architecture (patterns)
Memory ──▶ Development (anti-patterns)
Memory ──▶ Verification (best practices)
Memory ──▶ Deployment (templates)
Memory ──▶ Acceptance (criteria)
```

---

## Critical Path

```
Context ──▶ Architecture ──▶ Development ──▶ Verification ──▶ Deployment ──▶ Acceptance
   │              │               │               │               │              │
   │              │               │               │               │              │
   ▼              ▼               ▼               ▼               ▼              ▼
R-CTX-08      R-ARCH-01       R-DEV-01        R-VER-03        R-DEP-01       R-ACC-02
   │              │               │               │               │              │
   └──────────────┴───────────────┴───────────────┴───────────────┴──────────────┘
                                    (Blocking Chain)
```

**Critical Rules**:
- R-CTX-08: Context Completeness
- R-ARCH-01: Context Before Architecture
- R-DEV-01: Context Before Code
- R-VER-03: Engineering Verification
- R-DEP-01: Build Before Deploy
- R-ACC-02: Test All Scenarios

---

## Parallel Paths

### Path A: Documentation
```
Context ──▶ Architecture ──▶ Plan ──▶ TaskTree
```

### Path B: Implementation
```
Development ──▶ Tests ──▶ Code ──▶ Refactor
```

### Path C: Validation
```
Verification ──▶ Acceptance ──▶ Memory
```

---

## Integration Points

### External Integrations
| Integration | Layer | Direction |
|-------------|-------|-----------|
| User Requirements | Context | Input |
| Technical Constraints | Context | Input |
| Team Capabilities | Architecture | Input |
| CI/CD Pipeline | Deployment | Output |
| Monitoring | Deployment | Output |
| Knowledge Base | Memory | Output |

### Internal Integrations
| From | To | Data |
|------|-----|------|
| Context | Architecture | Requirements |
| Architecture | Development | Design |
| Development | Verification | Code |
| Verification | Deployment | Approval |
| Deployment | Acceptance | URL |
| Acceptance | Memory | Lessons |

---

## Usage Guide

### For New Projects
1. Start with Context Layer
2. Complete all Context rules
3. Move to Architecture Layer
4. Continue through all layers
5. Capture lessons in Memory

### For Ongoing Projects
1. Check current layer
2. Verify dependencies met
3. Complete current layer rules
4. Move to next layer
5. Update Memory

### For Issue Resolution
1. Identify affected layer
2. Check dependencies
3. Fix issues in current layer
4. Re-verify dependencies
5. Continue workflow

---

*Generated: 2026-06-16*