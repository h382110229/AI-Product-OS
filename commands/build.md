# Command: build

## Purpose

Implement features using test-driven development methodology.

## Trigger

- Plan.md exists
- Tasks defined in TaskTree.md
- Ready to implement features

## Inputs

- Plan.md
- TaskTree.md
- Architecture.md

## Outputs

- Test files
- Production code
- Passing test suite

## Invoked Skills

- [tdd.md](../skills/tdd.md)

## Related Templates

- [Plan.template.md](../templates/Plan.template.md)

## Related Rules

- R-DEV-03: Test-Driven Development
- R-DEV-05: Verify After Each Task
- R-DEV-07: Minimal Implementation
- R-DEV-08: Clean Code

## Execution Process

### Step 1: Load Skill
1. Load TDD skill
2. Review process steps

### Step 2: Select Task
1. Read TaskTree.md
2. Select next task
3. Understand requirements

### Step 3: Execute Skill
1. Write failing test (RED)
2. Write minimal code (GREEN)
3. Refactor if needed (REFACTOR)

### Step 4: Verify
1. Run tests
2. Check all passing
3. Move to next task

## Stop Conditions

| Condition | Action |
|-----------|--------|
| No Plan.md | STOP, complete planning first |
| Code before test | DELETE code, start over |
| Test passes immediately | FIX test to fail first |
| Can't explain failure | UNDERSTAND before coding |
| Tests failing | FIX before proceeding |
| Over-engineering | SIMPLIFY |

## Success Criteria

- [ ] Test written before code
- [ ] Test fails for expected reason
- [ ] Minimal code to pass
- [ ] All tests passing
- [ ] Code refactored
- [ ] No extra features added
- [ ] Task marked complete

---

*Command Version: 1.0*
*Last Updated: 2026-06-17*