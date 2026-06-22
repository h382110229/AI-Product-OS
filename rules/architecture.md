# Architecture Rules

## Purpose

Ensure high-quality architectural decisions that are documented, justified, and implementable.

## Rules

### R-ARCH-01: Context Before Architecture
- **Rule**: Never design architecture without Context.md
- **Validation**: Context.md exists and is complete
- **Stop Condition**: Context.md missing → STOP, complete context first

### R-ARCH-02: Decision Documentation
- **Rule**: Document all architectural decisions with rationale
- **Validation**: Decision log exists
- **Stop Condition**: Undocumented decision → DOCUMENT with rationale

### R-ARCH-03: Component Identification
- **Rule**: Identify all major components before implementation
- **Validation**: Component list exists
- **Stop Condition**: Missing components → IDENTIFY all components

### R-ARCH-04: Interface Definition
- **Rule**: Define interfaces between components
- **Validation**: Interface contracts documented
- **Stop Condition**: No interfaces → DEFINE interfaces

### R-ARCH-05: Data Flow Documentation
- **Rule**: Document data flow through the system
- **Validation**: Data flow diagram exists
- **Stop Condition**: No data flow → DOCUMENT data flow

### R-ARCH-06: Technology Selection
- **Rule**: Select and justify technology choices
- **Validation**: Tech stack documented with rationale
- **Stop Condition**: Unjustified choices → JUSTIFY selections

### R-ARCH-07: Scalability Consideration
- **Rule**: Consider scalability requirements
- **Validation**: Scalability section exists
- **Stop Condition**: No scalability plan → ADDRESS scalability

### R-ARCH-08: Architecture Review
- **Rule**: Review architecture before implementation
- **Validation**: Review completed
- **Stop Condition**: No review → REVIEW architecture

## Required Outputs

### Architecture.md Structure
```markdown
# Architecture: [Project Name]

## Overview
[High-level system description]

## Components
### [Component 1]
- Purpose: [What it does]
- Interfaces: [What it exposes]
- Dependencies: [What it needs]

### [Component 2]
...

## Data Flow
[How data moves through the system]

## Technology Stack
| Layer | Technology | Rationale |
|-------|------------|-----------|
| Frontend | [Tech] | [Why] |
| Backend | [Tech] | [Why] |
| Database | [Tech] | [Why] |

## Decision Log
| Decision | Rationale | Date |
|----------|-----------|------|
| [Decision] | [Why] | [When] |

## Scalability
[How the system scales]

## Security
[Security considerations]

## Performance
[Performance requirements and strategies]
```

### Component Diagram
```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  Frontend   │────▶│   Backend   │────▶│  Database   │
└─────────────┘     └─────────────┘     └─────────────┘
```

### Quality Checklist
- [ ] All components identified
- [ ] Interfaces defined
- [ ] Data flow documented
- [ ] Technology justified
- [ ] Decisions logged
- [ ] Scalability addressed
- [ ] Security considered
- [ ] Performance requirements defined

## Stop Conditions

| Condition | Action |
|-----------|--------|
| Context.md missing | STOP, complete context first |
| Undocumented decision | DOCUMENT with rationale |
| Missing components | IDENTIFY all components |
| No interfaces | DEFINE interfaces |
| No data flow | DOCUMENT data flow |
| Unjustified choices | JUSTIFY selections |
| No scalability plan | ADDRESS scalability |
| No review | REVIEW architecture |

## Architecture Quality Matrix

| Quality | Indicator | Status |
|---------|-----------|--------|
| Complete | All components identified | Required |
| Consistent | No contradictions | Required |
| Implementable | Can be built with available resources | Required |
| Scalable | Handles growth | Required |
| Secure | Addresses security concerns | Required |
| Documented | All decisions recorded | Required |

## Decision Framework

### Decision Template
```markdown
## Decision: [Title]

### Context
[What is the situation?]

### Options Considered
1. [Option 1] - [Pros/Cons]
2. [Option 2] - [Pros/Cons]
3. [Option 3] - [Pros/Cons]

### Decision
[What was decided?]

### Rationale
[Why was this chosen?]

### Consequences
[What are the implications?]

### Date
[When was this decided?]
```

## Integration Points

### Input
- Context.md
- Requirements
- Technical constraints
- Team capabilities

### Output
- Architecture.md
- Component diagrams
- Decision log
- Interface contracts

### Dependencies
- Context Layer

### Dependents
- Development Layer
- Verification Layer

---

*Last Updated: 2026-06-16*