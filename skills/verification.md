# Skill: Verification

## Purpose

Verify implementation completeness with evidence across Engineering, User, and Deployment layers.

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

## Process

### Step 1: Engineering Verification
1. Run all tests
2. Check build status
3. Verify TypeScript
4. Document results

### Step 2: User Verification
1. Test acceptance scenarios
2. Verify features
3. Check edge cases
4. Collect evidence

### Step 3: Deployment Verification
1. Verify build successful
2. Check URL accessible
3. Confirm environment
4. Document status

### Step 4: Risk Assessment
1. Identify risks
2. Assess likelihood/impact
3. Document mitigations

### Step 5: Generate Report
1. Use Verification template
2. Include all evidence
3. Make Go/No-Go decision

## Checklist

- [ ] Engineering verification complete
- [ ] User verification complete
- [ ] Deployment verification complete
- [ ] Risk assessment done
- [ ] Evidence collected
- [ ] Report generated
- [ ] Go/No-Go decision made

## Stop Conditions

| Condition | Action |
|-----------|--------|
| Tests failing | FIX before proceeding |
| Build fails | FIX and rebuild |
| Scenarios fail | FIX and re-verify |
| No evidence | RUN verification |
| High risk unmitigated | ADDRESS risk |

## Example

**Input**: Todo App implementation

**Engineering Verification**:
```
Test Suites: 14 passed, 14 total
Tests:       86 passed, 86 total
Build:       SUCCESS
TypeScript:  CLEAN
```

**User Verification**:
```
AT-01: Add task ✅
AT-02: Persistence ✅
AT-03: Dark mode ✅
AT-04: Export ✅
AT-05: Import ✅
AT-06: Filter ✅
AT-07: Sort ✅
AT-08: Delete ✅
AT-09: Empty state ✅
AT-10: Responsive ✅
```

**Deployment Verification**:
```
Build:       SUCCESS (29s)
URL:         ACCESSIBLE
Environment: CONFIGURED
```

**Output**: Verification.md with:
- All layers passing
- Risk level: LOW
- Decision: GO

## Associated Template

- [Verification.template.md](../templates/Verification.template.md)

## Associated Rules

- R-VER-01: Never Claim Without Evidence
- R-VER-02: Three-Layer Verification
- R-VER-03: Engineering Verification
- R-VER-04: User Verification
- R-VER-05: Deployment Verification

---

*Skill Version: 1.0*
*Last Updated: 2026-06-16*