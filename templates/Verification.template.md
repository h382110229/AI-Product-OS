# Verification Template

## Purpose

Verify implementation completeness with evidence across Engineering, User, and Deployment layers.

## Required Inputs

- Implementation code
- Test results
- Build output
- Acceptance criteria

## Required Outputs

- Verification.md
- Test evidence
- Build evidence
- Acceptance evidence

## Sections

### 1. Executive Summary

```markdown
# Verification Report: [Project Name]

**Version**: [Version]
**Date**: [Date]
**Status**: [PASS/FAIL]

## Summary

| Layer | Status | Evidence |
|-------|--------|----------|
| Engineering | [PASS/FAIL] | [Link] |
| User | [PASS/FAIL] | [Link] |
| Deployment | [PASS/FAIL] | [Link] |
```

### 2. Engineering Verification

```markdown
## Engineering Verification

### Test Results
```
Test Suites: X passed, X total
Tests:       X passed, X total
Time:        Xs
```

### Build Status
```
✓ Compiled successfully
✓ TypeScript check passed
✓ Static pages generated
```

### Test Coverage
| Module | Tests | Status |
|--------|-------|--------|
| [Module 1] | [Count] | ✅ |
| [Module 2] | [Count] | ✅ |
```

### 3. User Verification

```markdown
## User Verification

### Acceptance Scenarios

| ID | Scenario | Status | Evidence |
|----|----------|--------|----------|
| AT-01 | [Scenario] | ✅/❌ | [Screenshot] |
| AT-02 | [Scenario] | ✅/❌ | [Screenshot] |

### Feature Verification
| Feature | Status | Notes |
|---------|--------|-------|
| [Feature 1] | ✅ | [Notes] |
| [Feature 2] | ✅ | [Notes] |
```

### 4. Deployment Verification

```markdown
## Deployment Verification

### Build Output
```
▲ Next.js X.X.X
✓ Compiled successfully
✓ Static pages generated
```

### URL Verification
| URL | Status | Response |
|-----|--------|----------|
| [Production URL] | ✅ | 200 OK |

### Environment Variables
| Variable | Status | Value |
|----------|--------|-------|
| [VAR 1] | ✅ | [Set] |
```

### 5. Risk Assessment

```markdown
## Risk Assessment

| Risk | Likelihood | Impact | Severity | Mitigation |
|------|------------|--------|----------|------------|
| [Risk 1] | [L/M/H] | [L/M/H] | [L/M/H] | [Strategy] |
| [Risk 2] | [L/M/H] | [L/M/H] | [L/M/H] | [Strategy] |

**Overall Risk Level**: [LOW/MEDIUM/HIGH]
```

### 6. Production Readiness

```markdown
## Production Readiness

### Checklist
| Category | Item | Status |
|----------|------|--------|
| Code | TypeScript | ✅ |
| Code | Error Handling | ✅ |
| Testing | Unit Tests | ✅ |
| Testing | Integration Tests | ✅ |
| Performance | Build Time | ✅ |
| Security | XSS Prevention | ✅ |

### Readiness Score
```
Total Items: X
Passed: X
Failed: X
Score: X%
```
```

### 7. Go / No-Go Decision

```markdown
## Go / No-Go Decision

### Decision Criteria
| Criteria | Weight | Score | Weighted |
|----------|--------|-------|----------|
| Engineering Quality | 25% | X% | X% |
| User Acceptance | 25% | X% | X% |
| Deployment Ready | 20% | X% | X% |
| Production Ready | 20% | X% | X% |
| Risk Level | 10% | X% | X% |

**Total Score**: X%

### Decision
✅ GO / ❌ NO-GO

### Conditions
1. [Condition 1]
2. [Condition 2]
```

### 8. Sign-off

```markdown
## Sign-off

| Role | Status | Notes |
|------|--------|-------|
| Developer | ✅ | [Notes] |
| QA | ✅ | [Notes] |
| Product | ⚠️ | [Notes] |
```

## Checklist

- [ ] Engineering verification complete
- [ ] User verification complete
- [ ] Deployment verification complete
- [ ] Risk assessment done
- [ ] Production readiness assessed
- [ ] Go/No-Go decision made
- [ ] Sign-off obtained

## Example

```markdown
# Verification Report: AI Native Todo App

**Version**: 1.0
**Date**: 2026-06-16
**Status**: ✅ PASS

## Summary

| Layer | Status | Evidence |
|-------|--------|----------|
| Engineering | ✅ PASS | 86/86 tests |
| User | ✅ PASS | 8/8 scenarios |
| Deployment | ✅ PASS | Build successful |

## Engineering Verification

### Test Results
```
Test Suites: 14 passed, 14 total
Tests:       86 passed, 86 total
Time:        23.505 s
```

### Build Status
```
✓ Compiled successfully in 5.5s
✓ TypeScript check passed
✓ Static pages generated
```

### Test Coverage
| Module | Tests | Status |
|--------|-------|--------|
| task.test.ts | 11 | ✅ |
| todoStore.test.ts | 10 | ✅ |
| storage.test.ts | 7 | ✅ |
| validation.test.ts | 8 | ✅ |
| ai.test.ts | 8 | ✅ |
| acceptance.test.tsx | 8 | ✅ |
| TaskInput.test.tsx | 6 | ✅ |
| TaskList.test.tsx | 5 | ✅ |
| TaskFilter.test.tsx | 5 | ✅ |
| ThemeToggle.test.tsx | 5 | ✅ |
| AISuggestion.test.tsx | 4 | ✅ |
| UndoToast.test.tsx | 5 | ✅ |
| ExportImport.test.tsx | 3 | ✅ |
| layout.test.tsx | 1 | ✅ |

## User Verification

### Acceptance Scenarios

| ID | Scenario | Status | Evidence |
|----|----------|--------|----------|
| AT-01 | Add task and display | ✅ | HTML verification |
| AT-02 | Data persistence | ✅ | Code verification |
| AT-03 | Dark mode persistence | ✅ | HTML verification |
| AT-04 | Export data | ✅ | HTML verification |
| AT-05 | Import data | ✅ | HTML verification |
| AT-06 | Filter tasks | ✅ | HTML verification |
| AT-07 | Sort tasks | ✅ | HTML verification |
| AT-08 | Delete task | ✅ | Code verification |
| AT-09 | Empty state | ✅ | HTML verification |
| AT-10 | Responsive design | ✅ | CSS verification |

## Deployment Verification

### Build Output
```
▲ Next.js 16.2.9 (Turbopack)
✓ Compiled successfully in 5.5s
✓ TypeScript check passed
✓ Static pages generated (5/5)
```

### URL Verification
| URL | Status | Response |
|-----|--------|----------|
| https://todo-app-blond-one-8e50s8eufd.vercel.app | ✅ | 200 OK |

### Environment Variables
| Variable | Status | Value |
|----------|--------|-------|
| MIMO_API_KEY | ✅ | Set |
| NEXT_PUBLIC_MIMO_BASE_URL | ✅ | Set |

## Risk Assessment

| Risk | Likelihood | Impact | Severity | Mitigation |
|------|------------|--------|----------|------------|
| AI API unavailable | Medium | High | Medium | Fallback to manual |
| LocalStorage limits | Low | Medium | Low | 1000 task limit |
| Browser compatibility | Low | Low | Low | Chrome-first |

**Overall Risk Level**: LOW

## Production Readiness

### Checklist
| Category | Item | Status |
|----------|------|--------|
| Code | TypeScript | ✅ |
| Code | Error Handling | ✅ |
| Testing | Unit Tests | ✅ |
| Testing | Integration Tests | ✅ |
| Performance | Build Time | ✅ |
| Security | XSS Prevention | ✅ |

### Readiness Score
```
Total Items: 15
Passed: 14
Failed: 1
Score: 93%
```

## Go / No-Go Decision

### Decision Criteria
| Criteria | Weight | Score | Weighted |
|----------|--------|-------|----------|
| Engineering Quality | 25% | 100% | 25% |
| User Acceptance | 25% | 100% | 25% |
| Deployment Ready | 20% | 100% | 20% |
| Production Ready | 20% | 93% | 19% |
| Risk Level | 10% | 80% | 8% |

**Total Score**: 97%

### Decision
✅ GO

### Conditions
1. Set MiMo API key in environment
2. Monitor for errors post-launch

## Sign-off

| Role | Status | Notes |
|------|--------|-------|
| Developer | ✅ | All tests passing |
| QA | ✅ | All scenarios verified |
| Product | ✅ | Ready for production |
```

---

*Template Version: 1.0*
*Last Updated: 2026-06-16*