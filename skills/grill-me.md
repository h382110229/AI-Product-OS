# Skill: Grill Me

## Purpose

Challenge requirements to find gaps, risks, and edge cases before implementation begins.

## Inputs

- PRD.md
- Context.md
- User requirements

## Outputs

- QuestionList.md
- Risk assessment
- Edge case documentation

## Process

### Step 1: Read Requirements
1. Load PRD.md
2. Load Context.md
3. Understand scope

### Step 2: Challenge Assumptions
1. Question every requirement
2. Identify hidden assumptions
3. Find ambiguities

### Step 3: Find Gaps
1. What's missing?
2. What's unclear?
3. What's contradictory?

### Step 4: Identify Risks
1. Technical risks
2. Business risks
3. User experience risks

### Step 5: Document Edge Cases
1. Boundary conditions
2. Error scenarios
3. Performance edge cases

### Step 6: Generate Questions
1. Prioritize by impact
2. Create question list
3. Suggest solutions

## Checklist

- [ ] All requirements challenged
- [ ] Assumptions identified
- [ ] Gaps documented
- [ ] Risks assessed
- [ ] Edge cases listed
- [ ] Questions prioritized
- [ ] Solutions suggested

## Stop Conditions

| Condition | Action |
|-----------|--------|
| No PRD.md | STOP, complete brainstorming first |
| Ambiguous requirements | ASK for clarification |
| High risk unmitigated | IDENTIFY mitigation strategies |
| Missing edge cases | INVESTIGATE boundary conditions |

## Example

**Input**: PRD.md with "Users can add tasks"

**Process**:
1. What if task title is empty?
2. What if task title is too long?
3. What if special characters are used?
4. What if localStorage is full?
5. What if network is offline?

**Output**: QuestionList.md with:
- Q1: Max task title length? → Suggest 1000 chars
- Q2: Handle empty input? → Show error message
- Q3: Special characters? → Allow emoji, escape HTML
- Q4: Storage full? → Show warning at 900 tasks
- Q5: Offline mode? → Show service unavailable

## Associated Template

- [PRD.template.md](../templates/PRD.template.md)

## Associated Rules

- R-CTX-04: Constraint Documentation
- R-CTX-05: Assumption Listing
- R-VER-08: Risk Assessment

---

*Skill Version: 1.0*
*Last Updated: 2026-06-16*