# Command: accept

## Purpose

Validate features meet user requirements through systematic acceptance testing.

## Trigger

- Deployment complete
- Site accessible
- Ready for acceptance testing

## Inputs

- PRD.md
- Deployment URL
- Acceptance criteria

## Outputs

- ACCEPTANCE_REPORT.md
- Screenshots
- Test evidence

## Invoked Skills

- [acceptance.md](../skills/acceptance.md)

## Related Templates

- [Acceptance.template.md](../templates/Acceptance.template.md)

## Related Rules

- R-ACC-01: Define Acceptance Criteria
- R-ACC-02: Test All Scenarios
- R-ACC-03: Manual Verification
- R-ACC-04: Screenshot Evidence

## Execution Process

### Step 1: Load Skill
1. Load acceptance skill
2. Review process steps

### Step 2: Define Scenarios
1. Review PRD requirements
2. Create acceptance scenarios
3. Define expected results

### Step 3: Test Scenarios
1. Execute each scenario
2. Collect evidence
3. Document results

### Step 4: Manual Verification
1. Test critical flows
2. Check edge cases
3. Verify responsive design

### Step 5: Generate Report
1. Use Acceptance template
2. Include all evidence
3. Document issues

## Stop Conditions

| Condition | Action |
|-----------|--------|
| No acceptance criteria | DEFINE before testing |
| Scenarios fail | FIX and re-test |
| No evidence | COLLECT evidence |
| Issues found | DOCUMENT and prioritize |

## Success Criteria

- [ ] All scenarios defined
- [ ] All scenarios tested
- [ ] Evidence collected
- [ ] Screenshots taken
- [ ] Issues documented
- [ ] Report generated
- [ ] Sign-off obtained
- [ ] ACCEPTANCE_REPORT.md generated

---

*Command Version: 1.0*
*Last Updated: 2026-06-17*