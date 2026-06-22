# Development Rules

## Purpose

Ensure consistent, high-quality code development following TDD methodology and CPEVO workflow.

## Rules

### R-DEV-01: Context Before Code
- **Rule**: Never write code before Context.md exists
- **Validation**: Check Context.md file exists
- **Stop Condition**: Context.md missing → STOP, request clarification

### R-DEV-02: Plan Before Implementation
- **Rule**: Never implement before Plan.md exists
- **Validation**: Check Plan.md file exists
- **Stop Condition**: Plan.md missing → STOP, request clarification

### R-DEV-03: Test-Driven Development
- **Rule**: Write failing test first, then minimal code to pass
- **Validation**: Test exists before production code
- **Stop Condition**: Code before test → DELETE code, start over

### R-DEV-04: One Task at a Time
- **Rule**: Complete one task before starting next
- **Validation**: Only one task in_progress
- **Stop Condition**: Multiple tasks in_progress → STOP, complete current first

### R-DEV-05: Verify After Each Task
- **Rule**: Run tests after each task completion
- **Validation**: Test output shows all passing
- **Stop Condition**: Tests failing → FIX before proceeding

### R-DEV-06: No Unverified Claims
- **Rule**: Never claim "it should work" without evidence
- **Validation**: Test output, screenshots, or logs provided
- **Stop Condition**: No evidence → RUN verification

### R-DEV-07: Minimal Implementation
- **Rule**: Write minimum code to solve the problem
- **Validation**: No unnecessary abstractions
- **Stop Condition**: Over-engineering detected → SIMPLIFY

### R-DEV-08: Clean Code
- **Rule**: No comments unless requested, consistent naming
- **Validation**: Code review passes
- **Stop Condition**: Comments added → REMOVE unless requested

## Required Outputs

1. **Context.md** - Project context and constraints
2. **Architecture.md** - System design and components
3. **Plan.md** - Implementation plan with milestones
4. **TaskTree.md** - Hierarchical task breakdown
5. **Test Results** - Passing test output for each task

## Stop Conditions

| Condition | Action |
|-----------|--------|
| Context.md missing | STOP, request clarification |
| Plan.md missing | STOP, request clarification |
| Code before test | DELETE code, start over |
| Tests failing | FIX before proceeding |
| No evidence | RUN verification |
| Over-engineering | SIMPLIFY |
| Multiple tasks in_progress | COMPLETE current first |

## Workflow

```
Context.md → Architecture.md → Plan.md → TaskTree.md
    ↓
For each task:
    Write test (RED)
    Verify test fails
    Write minimal code (GREEN)
    Verify test passes
    Refactor if needed
    ↓
Next task
```

## Evidence Requirements

| Claim | Evidence |
|-------|----------|
| "Code works" | Test output |
| "Feature complete" | Acceptance test |
| "No bugs" | All tests passing |
| "Performance OK" | Benchmark data |

---

*Last Updated: 2026-06-16*