# Command: verify

## Purpose

Verify implementation completeness with evidence across Engineering, User, and Deployment layers.

## Trigger

- Implementation complete
- All tests passing
- Ready for verification

## Inputs

- Implementation code
- Test results
- Build output
- Acceptance criteria

## Outputs

- Verification.md
- Test evidence
- Build evidence
- Acceptance evidence

## Invoked Skills

- [verification.md](../skills/verification.md)

## Related Templates

- [Verification.template.md](../templates/Verification.template.md)

## Related Rules

- R-VER-01: Never Claim Without Evidence
- R-VER-02: Three-Layer Verification
- R-VER-03: Engineering Verification
- R-VER-04: User Verification
- R-VER-05: Deployment Verification

## Execution Process

### Step 1: Load Skill
1. Load verification skill
2. Review process steps

### Step 2: Engineering Verification
1. Run all tests
2. Check build status
3. Verify TypeScript
4. Document results

### Step 3: User Verification
1. Test acceptance scenarios
2. Verify features
3. Check edge cases
4. Collect evidence

### Step 4: Deployment Verification
1. Verify build successful
2. Check URL accessible
3. Confirm environment
4. Document status

### Step 5: Generate Report
1. Use Verification template
2. Include all evidence
3. Make Go/No-Go decision

## Stop Conditions

| Condition | Action |
|-----------|--------|
| Tests failing | FIX before proceeding |
| Build fails | FIX and rebuild |
| Scenarios fail | FIX and re-verify |
| No evidence | RUN verification |
| High risk unmitigated | ADDRESS risk |

## Success Criteria

- [ ] Engineering verification complete
- [ ] User verification complete
- [ ] Deployment verification complete
- [ ] Risk assessment done
- [ ] Evidence collected
- [ ] Report generated
- [ ] Go/No-Go decision made
- [ ] Verification.md generated

---

*Command Version: 1.0*
*Last Updated: 2026-06-17*