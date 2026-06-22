# Verification Rules

## Purpose

Ensure all implementations are thoroughly verified with evidence before claiming completion.

## Rules

### R-VER-01: Never Claim Without Evidence
- **Rule**: Never say "it should work" without proof
- **Validation**: Evidence provided for all claims
- **Stop Condition**: No evidence → RUN verification

### R-VER-02: Three-Layer Verification
- **Rule**: Verify at Engineering, User, and Deployment layers
- **Validation**: All three layers documented
- **Stop Condition**: Missing layer → COMPLETE verification

### R-VER-03: Engineering Verification
- **Rule**: All tests passing, build successful, types clean
- **Validation**: Test output, build output, tsc output
- **Stop Condition**: Any failure → FIX before proceeding

### R-VER-04: User Verification
- **Rule**: All acceptance scenarios pass
- **Validation**: Acceptance test results
- **Stop Condition**: Scenario fails → FIX and re-verify

### R-VER-05: Deployment Verification
- **Rule**: Production build successful, URL accessible
- **Validation**: Build logs, HTTP response
- **Stop Condition**: Build fails → FIX and redeploy

### R-VER-06: Evidence Reproducibility
- **Rule**: All evidence must be reproducible
- **Validation**: Steps documented, commands recorded
- **Stop Condition**: Cannot reproduce → INVESTIGATE

### R-VER-07: Acceptance Criteria
- **Rule**: All acceptance criteria checked
- **Validation**: Checklist complete
- **Stop Condition**: Criteria not met → IMPLEMENT missing

### R-VER-08: Risk Assessment
- **Rule**: All risks identified and mitigated
- **Validation**: Risk matrix complete
- **Stop Condition**: High risk unmitigated → ADDRESS risk

## Required Outputs

### Engineering Verification
```
Test Suites: X passed, X total
Tests:       X passed, X total
Build:       SUCCESS
TypeScript:  CLEAN
```

### User Verification
```
Scenarios:   X/X passed
Features:    X/X complete
Coverage:    100% critical paths
```

### Deployment Verification
```
Build:       SUCCESS
URL:         ACCESSIBLE
Environment: CONFIGURED
```

### Verification Report
1. **Verification.md** - Complete verification report
2. **Test Evidence** - Test output screenshots
3. **Build Evidence** - Build output logs
4. **Acceptance Evidence** - Acceptance test results

## Stop Conditions

| Condition | Action |
|-----------|--------|
| Tests failing | FIX before proceeding |
| Build fails | FIX and rebuild |
| Acceptance scenario fails | FIX and re-verify |
| No evidence | RUN verification |
| Cannot reproduce | INVESTIGATE |
| High risk unmitigated | ADDRESS risk |
| Criteria not met | IMPLEMENT missing |

## Verification Checklist

### Engineering
- [ ] All unit tests passing
- [ ] All integration tests passing
- [ ] TypeScript clean (no errors)
- [ ] Build successful
- [ ] No console errors

### User
- [ ] All acceptance scenarios pass
- [ ] All features working
- [ ] Edge cases handled
- [ ] Error states implemented
- [ ] Loading states implemented

### Deployment
- [ ] Production build successful
- [ ] URL accessible
- [ ] Environment variables set
- [ ] SSL configured
- [ ] Domain connected

## Evidence Format

### Test Evidence
```bash
$ npm test
Test Suites: 14 passed, 14 total
Tests:       86 passed, 86 total
```

### Build Evidence
```bash
$ npm run build
✓ Compiled successfully
✓ TypeScript check passed
✓ Static pages generated
```

### Acceptance Evidence
```
AT-01: Add task ✅
AT-02: Persistence ✅
AT-03: Dark mode ✅
...
```

---

*Last Updated: 2026-06-16*