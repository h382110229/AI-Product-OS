# Skill: Acceptance

## Purpose

Validate features meet user requirements through systematic acceptance testing.

## Inputs

- PRD.md
- Deployment URL
- Acceptance criteria

## Outputs

- ACCEPTANCE_REPORT.md
- Screenshots
- Test evidence

## Process

### Step 1: Define Scenarios
1. Review PRD requirements
2. Create acceptance scenarios
3. Define expected results

### Step 2: Test Scenarios
1. Execute each scenario
2. Collect evidence
3. Document results

### Step 3: Manual Verification
1. Test critical flows
2. Check edge cases
3. Verify responsive design

### Step 4: Generate Report
1. Use Acceptance template
2. Include all evidence
3. Document issues

## Checklist

- [ ] All scenarios defined
- [ ] All scenarios tested
- [ ] Evidence collected
- [ ] Screenshots taken
- [ ] Issues documented
- [ ] Report generated
- [ ] Sign-off obtained

## Stop Conditions

| Condition | Action |
|-----------|--------|
| No acceptance criteria | DEFINE before testing |
| Scenarios fail | FIX and re-test |
| No evidence | COLLECT evidence |
| Issues found | DOCUMENT and prioritize |

## Example

**Input**: Deployed Todo App

**Scenarios**:
1. AT-01: Add task → ✅
2. AT-02: Persistence → ✅
3. AT-03: Dark mode → ✅
4. AT-04: Export → ✅
5. AT-05: Import → ✅
6. AT-06: Filter → ✅
7. AT-07: Sort → ✅
8. AT-08: Delete → ✅
9. AT-09: Empty state → ✅
10. AT-10: Responsive → ✅

**Output**: ACCEPTANCE_REPORT.md with:
- 10/10 scenarios passed
- All features verified
- No issues found

## Associated Template

- [Acceptance.template.md](../templates/Acceptance.template.md)

## Associated Rules

- R-ACC-01: Define Acceptance Criteria
- R-ACC-02: Test All Scenarios
- R-ACC-03: Manual Verification
- R-ACC-04: Screenshot Evidence

---

*Skill Version: 1.0*
*Last Updated: 2026-06-16*