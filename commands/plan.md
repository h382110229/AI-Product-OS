# Command: plan

## Purpose

Create structured implementation plan with milestones, tasks, and dependencies.

## Trigger

- Context.md exists
- Architecture.md exists
- Ready to plan implementation

## Inputs

- PRD.md
- Context.md
- Architecture.md

## Outputs

- Plan.md
- TaskTree.md

## Invoked Skills

- [planning.md](../skills/planning.md)

## Related Templates

- [Plan.template.md](../templates/Plan.template.md)

## Related Rules

- R-DEV-01: Context Before Code
- R-DEV-02: Plan Before Implementation
- R-ARCH-01: Context Before Architecture

## Execution Process

### Step 1: Load Skill
1. Load planning skill
2. Review process steps

### Step 2: Gather Inputs
1. Read Context.md
2. Read Architecture.md
3. Understand constraints

### Step 3: Execute Skill
1. Follow planning process
2. Define milestones
3. Break down tasks

### Step 4: Generate Outputs
1. Create Plan.md
2. Create TaskTree.md
3. Document dependencies

## Stop Conditions

| Condition | Action |
|-----------|--------|
| No Context.md | STOP, complete context first |
| No Architecture.md | STOP, complete architecture first |
| Unclear milestones | CLARIFY milestone goals |
| Missing dependencies | IDENTIFY all dependencies |
| Unrealistic estimates | REVISE time estimates |

## Success Criteria

- [ ] Context reviewed
- [ ] Architecture reviewed
- [ ] Milestones defined
- [ ] Tasks broken down
- [ ] Dependencies identified
- [ ] Time estimated
- [ ] Acceptance criteria set
- [ ] Plan.md generated
- [ ] TaskTree.md generated

---

*Command Version: 1.0*
*Last Updated: 2026-06-17*