# Command: grill

## Purpose

Challenge requirements to find gaps, risks, and edge cases before implementation begins.

## Trigger

- PRD.md exists
- Requirements need validation
- Before architecture design

## Inputs

- PRD.md
- Context.md (if exists)

## Outputs

- QuestionList.md
- Risk assessment
- Edge case documentation

## Invoked Skills

- [grill-me.md](../skills/grill-me.md)

## Related Templates

- [PRD.template.md](../templates/PRD.template.md)

## Related Rules

- R-CTX-04: Constraint Documentation
- R-CTX-05: Assumption Listing
- R-VER-08: Risk Assessment

## Execution Process

### Step 1: Load Skill
1. Load grill-me skill
2. Review process steps

### Step 2: Gather Inputs
1. Read PRD.md
2. Read Context.md (if exists)
3. Understand requirements

### Step 3: Execute Skill
1. Follow grill-me process
2. Challenge assumptions
3. Find gaps and risks

### Step 4: Generate Outputs
1. Create QuestionList.md
2. Document risks
3. List edge cases

## Stop Conditions

| Condition | Action |
|-----------|--------|
| No PRD.md | STOP, complete brainstorm first |
| Ambiguous requirements | ASK for clarification |
| High risk unmitigated | IDENTIFY mitigation strategies |
| Missing edge cases | INVESTIGATE boundary conditions |

## Success Criteria

- [ ] All requirements challenged
- [ ] Assumptions identified
- [ ] Gaps documented
- [ ] Risks assessed
- [ ] Edge cases listed
- [ ] Questions prioritized
- [ ] Solutions suggested
- [ ] QuestionList.md generated

---

*Command Version: 1.0*
*Last Updated: 2026-06-17*