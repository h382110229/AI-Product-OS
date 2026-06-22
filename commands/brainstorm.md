# Command: brainstorm

## Purpose

Explore requirements, define problem scope, and gather user needs before any development begins.

## Trigger

- User wants to start a new project
- User has a new feature idea
- Requirements are unclear or incomplete

## Inputs

- User request or idea
- Business objectives
- Market context
- Existing documentation (if any)

## Outputs

- PRD.md
- QuestionList.md (if gaps found)

## Invoked Skills

- [brainstorming.md](../skills/brainstorming.md)

## Related Templates

- [PRD.template.md](../templates/PRD.template.md)

## Related Rules

- R-CTX-01: Problem Definition First
- R-CTX-02: User Identification
- R-CTX-03: Goal Specification
- R-CTX-06: Scope Boundary

## Execution Process

### Step 1: Load Skill
1. Load brainstorming skill
2. Review process steps

### Step 2: Gather Inputs
1. Read user request
2. Identify key requirements
3. Note any ambiguities

### Step 3: Execute Skill
1. Follow brainstorming process
2. Use PRD template
3. Generate outputs

### Step 4: Validate Outputs
1. Review PRD.md
2. Check completeness
3. Confirm with user

## Stop Conditions

| Condition | Action |
|-----------|--------|
| Ambiguous requirements | ASK clarifying questions |
| No clear problem | DEFINE problem first |
| Missing users | IDENTIFY target users |
| No success criteria | SET measurable goals |
| User not available | PROCEED with assumptions, document |

## Success Criteria

- [ ] Problem clearly stated
- [ ] Users identified
- [ ] Goals measurable
- [ ] Requirements specific
- [ ] Scope defined
- [ ] Success criteria quantifiable
- [ ] Risks identified
- [ ] PRD.md generated
- [ ] QuestionList.md generated (if needed)

---

*Command Version: 1.0*
*Last Updated: 2026-06-17*