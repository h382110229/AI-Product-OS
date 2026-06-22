# Acceptance Rules

## Purpose

Ensure all features meet user requirements through systematic acceptance testing.

## Rules

### R-ACC-01: Define Acceptance Criteria
- **Rule**: Every feature must have clear acceptance criteria
- **Validation**: Criteria documented in PRD/Plan
- **Stop Condition**: No criteria → DEFINE before testing

### R-ACC-02: Test All Scenarios
- **Rule**: All acceptance scenarios must be tested
- **Validation**: Scenario test results
- **Stop Condition**: Untested scenario → TEST before claiming done

### R-ACC-03: Manual Verification
- **Rule**: Manual testing for critical user flows
- **Validation**: Manual test report
- **Stop Condition**: No manual test → TEST manually

### R-ACC-04: Screenshot Evidence
- **Rule**: Screenshots for visual verification
- **Validation**: Screenshot files exist
- **Stop Condition**: No screenshots → CAPTURE evidence

### R-ACC-05: Edge Case Testing
- **Rule**: Test boundary conditions and edge cases
- **Validation**: Edge case test results
- **Stop Condition**: Edge cases untested → TEST edge cases

### R-ACC-06: Cross-Browser Testing
- **Rule**: Test in target browsers
- **Validation**: Browser compatibility report
- **Stop Condition**: Browser issues → FIX compatibility

### R-ACC-07: Mobile Testing
- **Rule**: Test responsive design on mobile
- **Validation**: Mobile test results
- **Stop Condition**: Mobile issues → FIX responsive design

### R-ACC-08: Accessibility Testing
- **Rule**: Verify accessibility compliance
- **Validation**: Accessibility audit results
- **Stop Condition**: Accessibility issues → FIX compliance

## Required Outputs

### Acceptance Criteria
```markdown
## Feature: [FEATURE_NAME]

### Scenario 1: [SCENARIO]
- **Given**: [PRECONDITION]
- **When**: [ACTION]
- **Then**: [EXPECTED_RESULT]
- **Status**: [PASS/FAIL]
```

### Acceptance Test Report
```markdown
# Acceptance Test Report

## Summary
- **Total Scenarios**: [COUNT]
- **Passed**: [COUNT]
- **Failed**: [COUNT]
- **Status**: [PASS/FAIL]

## Scenarios
| ID | Scenario | Status | Evidence |
|----|----------|--------|----------|
| AT-01 | [NAME] | ✅/❌ | [LINK] |
| AT-02 | [NAME] | ✅/❌ | [LINK] |
```

### Evidence
1. **ACCEPTANCE_REPORT.md** - Complete acceptance report
2. **Screenshots** - Visual evidence
3. **Test Output** - Automated test results
4. **Manual Test Log** - Manual testing notes

## Stop Conditions

| Condition | Action |
|-----------|--------|
| No acceptance criteria | DEFINE before testing |
| Untested scenario | TEST before claiming done |
| No manual test | TEST manually |
| No screenshots | CAPTURE evidence |
| Edge cases untested | TEST edge cases |
| Browser issues | FIX compatibility |
| Mobile issues | FIX responsive |
| Accessibility issues | FIX compliance |

## Acceptance Test Template

### Scenario Definition
```markdown
## AT-[ID]: [Scenario Name]

### Description
[What is being tested]

### Steps
1. [Step 1]
2. [Step 2]
3. [Step 3]

### Expected Result
[What should happen]

### Actual Result
[What actually happened]

### Status
[PASS/FAIL]

### Evidence
[Screenshot/Log/Output]
```

### Example
```markdown
## AT-01: Add Task

### Description
User can add a new task

### Steps
1. Enter task title in input field
2. Click "Add" button
3. Verify task appears in list

### Expected Result
Task appears in list with correct title

### Actual Result
Task appears in list with correct title

### Status
✅ PASS

### Evidence
[Screenshot of task in list]
```

## Acceptance Criteria Template

### Feature-Level Criteria
```markdown
## Feature: Task Management

### Criteria
- [ ] User can add task
- [ ] User can complete task
- [ ] User can delete task
- [ ] Tasks persist after refresh
- [ ] Empty state displays correctly
```

### Scenario-Level Criteria
```markdown
## Scenario: Add Task

### Given
- User is on homepage
- Input field is empty

### When
- User enters "Buy milk"
- User clicks "Add"

### Then
- Task "Buy milk" appears in list
- Input field is cleared
- Task count increases by 1
```

## Manual Testing Checklist

### Core Features
- [ ] Add task works
- [ ] Complete task works
- [ ] Delete task works
- [ ] Edit task works (if applicable)
- [ ] Filter tasks works
- [ ] Sort tasks works

### UI/UX
- [ ] Responsive design works
- [ ] Dark mode works
- [ ] Loading states display
- [ ] Error states display
- [ ] Empty states display

### Edge Cases
- [ ] Empty input handling
- [ ] Long text handling
- [ ] Special characters
- [ ] Rapid clicks
- [ ] Network errors

### Accessibility
- [ ] Keyboard navigation
- [ ] Screen reader support
- [ ] Color contrast
- [ ] Focus indicators

## Acceptance Report Template

```markdown
# Acceptance Test Report

**Project**: [NAME]
**Date**: [DATE]
**Tester**: [NAME]

## Summary
| Metric | Value |
|--------|-------|
| Total Scenarios | [COUNT] |
| Passed | [COUNT] |
| Failed | [COUNT] |
| Status | [PASS/FAIL] |

## Scenarios

### AT-01: [Scenario]
- **Status**: ✅ PASS
- **Evidence**: [Screenshot/Log]

### AT-02: [Scenario]
- **Status**: ❌ FAIL
- **Issue**: [Description]
- **Evidence**: [Screenshot/Log]

## Issues Found
| ID | Issue | Severity | Status |
|----|-------|----------|--------|
| 1 | [Description] | [HIGH/MED/LOW] | [OPEN/FIXED] |

## Recommendations
1. [Recommendation 1]
2. [Recommendation 2]

## Sign-off
- **Tester**: [NAME]
- **Date**: [DATE]
- **Status**: [APPROVED/REJECTED]
```

---

*Last Updated: 2026-06-16*