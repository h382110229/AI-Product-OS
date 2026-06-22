# Context Rules

## Purpose

Ensure high-quality requirement definitions before any development begins.

## Rules

### R-CTX-01: Problem Definition First
- **Rule**: Define problem before solutions
- **Validation**: Problem statement exists in PRD
- **Stop Condition**: No problem statement → DEFINE before proceeding

### R-CTX-02: User Identification
- **Rule**: Identify target users explicitly
- **Validation**: User personas documented
- **Stop Condition**: No user definition → IDENTIFY users

### R-CTX-03: Goal Specification
- **Rule**: Define measurable success criteria
- **Validation**: Goals are SMART (Specific, Measurable, Achievable, Relevant, Time-bound)
- **Stop Condition**: Vague goals → CLARIFY goals

### R-CTX-04: Constraint Documentation
- **Rule**: Document all constraints (technical, business, time)
- **Validation**: Constraints list complete
- **Stop Condition**: Missing constraints → IDENTIFY constraints

### R-CTX-05: Assumption Listing
- **Rule**: List all assumptions explicitly
- **Validation**: Assumptions documented
- **Stop Condition**: Hidden assumptions → EXPOSE assumptions

### R-CTX-06: Scope Boundary
- **Rule**: Define what is in scope and out of scope
- **Validation**: Scope section exists
- **Stop Condition**: No scope definition → DEFINE scope

### R-CTX-07: Requirement Validation
- **Rule**: Validate requirements with stakeholders
- **Validation**: Sign-off recorded
- **Stop Condition**: No validation → VALIDATE with stakeholders

### R-CTX-08: Context Completeness
- **Rule**: Context.md must exist before planning
- **Validation**: Context.md file exists and complete
- **Stop Condition**: Context.md missing → STOP, create context

## Required Outputs

### Context.md Structure
```markdown
# Context: [Project Name]

## Problem Statement
[What problem are we solving?]

## Target Users
[Who will use this?]

## Goals
[What does success look like?]

## Constraints
- Technical: [List]
- Business: [List]
- Time: [List]

## Assumptions
[List all assumptions]

## Scope
### In Scope
[What we will build]

### Out of Scope
[What we will NOT build]

## Validation
[How will we verify success?]
```

### Quality Checklist
- [ ] Problem clearly stated
- [ ] Users identified
- [ ] Goals measurable
- [ ] Constraints documented
- [ ] Assumptions listed
- [ ] Scope defined
- [ ] Validation criteria exist

## Stop Conditions

| Condition | Action |
|-----------|--------|
| No problem statement | DEFINE before proceeding |
| No user definition | IDENTIFY users |
| Vague goals | CLARIFY goals |
| Missing constraints | IDENTIFY constraints |
| Hidden assumptions | EXPOSE assumptions |
| No scope definition | DEFINE scope |
| No validation | VALIDATE with stakeholders |
| Context.md missing | STOP, create context |

## Context Quality Matrix

| Quality | Indicator | Status |
|---------|-----------|--------|
| Clear | Problem is unambiguous | Required |
| Complete | All sections filled | Required |
| Consistent | No contradictions | Required |
| Validated | Stakeholder sign-off | Required |
| Achievable | Goals are realistic | Required |

## Integration Points

### Input
- User requirements
- Business objectives
- Technical constraints
- Timeline

### Output
- Context.md
- PRD.md (optional)
- QuestionList.md (if gaps found)

### Dependencies
- None (first layer)

### Dependents
- Architecture Layer
- Development Layer

---

*Last Updated: 2026-06-16*