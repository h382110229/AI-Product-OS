# Acceptance Template

## Purpose

Define acceptance criteria, test scenarios, and verification evidence for feature validation.

## Required Inputs

- PRD.md
- Verification.md
- Deployment URL

## Required Outputs

- ACCEPTANCE_REPORT.md
- Screenshots
- Test evidence

## Sections

### 1. Executive Summary

```markdown
# Acceptance Test Report: [Project Name]

**Version**: [Version]
**Date**: [Date]
**Status**: [PASS/FAIL]

## Summary

| Test ID | Scenario | Status | Evidence |
|---------|----------|--------|----------|
| AT-01 | [Scenario] | ✅/❌ | [Evidence] |
| AT-02 | [Scenario] | ✅/❌ | [Evidence] |

**Overall**: X/X PASSED
```

### 2. Test Environment

```markdown
## Test Environment

| Item | Value |
|------|-------|
| URL | [Production URL] |
| Browser | [Browser] |
| Date | [Date] |
| Tester | [Name] |
```

### 3. Acceptance Scenarios

```markdown
## Acceptance Scenarios

### AT-01: [Scenario Name]

**Description**: [What is being tested]

**Steps**:
1. [Step 1]
2. [Step 2]
3. [Step 3]

**Expected Result**: [What should happen]

**Evidence**:
```
[HTML content / Screenshot / Log]
```

**Status**: ✅ PASS / ❌ FAIL
```

### 4. Feature Verification

```markdown
## Feature Verification

### Core Features
| Feature | Status | Notes |
|---------|--------|-------|
| [Feature 1] | ✅ | [Notes] |
| [Feature 2] | ✅ | [Notes] |

### UI Features
| Feature | Status | Notes |
|---------|--------|-------|
| [Feature 1] | ✅ | [Notes] |
| [Feature 2] | ✅ | [Notes] |
```

### 5. Evidence Summary

```markdown
## Evidence Summary

### HTML Evidence
| Element | Selector | Content | Status |
|---------|----------|---------|--------|
| [Element] | [Selector] | [Content] | ✅ |

### Code Evidence
| Feature | File | Implementation | Status |
|---------|------|----------------|--------|
| [Feature] | [File] | [Code] | ✅ |
```

### 6. Screenshots

```markdown
## Screenshots

**Note**: Screenshots should be taken manually from the production URL.

### Required Screenshots
1. **Homepage**: Initial state
2. **Add Task**: After adding a task
3. **Dark Mode**: Theme toggled
4. **Filter**: Tasks filtered
5. **Sort**: Tasks sorted
6. **Mobile**: Responsive layout
```

### 7. Issues Found

```markdown
## Issues Found

| ID | Issue | Severity | Status |
|----|-------|----------|--------|
| 1 | [Description] | [HIGH/MED/LOW] | [OPEN/FIXED] |
| 2 | [Description] | [HIGH/MED/LOW] | [OPEN/FIXED] |
```

### 8. Recommendations

```markdown
## Recommendations

### Immediate
1. [Recommendation 1]
2. [Recommendation 2]

### Optional
1. [Recommendation 1]
2. [Recommendation 2]
```

### 9. Sign-off

```markdown
## Sign-off

| Role | Status | Notes |
|------|--------|-------|
| Automated Testing | ✅ | X/X passed |
| HTML Verification | ✅ | All elements verified |
| Code Verification | ✅ | All features implemented |
| Manual Testing | ⚠️ | Screenshots needed |
```

## Checklist

- [ ] All acceptance scenarios defined
- [ ] All scenarios tested
- [ ] Evidence collected
- [ ] Screenshots taken
- [ ] Issues documented
- [ ] Recommendations provided
- [ ] Sign-off obtained

## Example

```markdown
# Acceptance Test Report: AI Native Todo App

**Version**: 1.0
**Date**: 2026-06-16
**Status**: ✅ PASS

## Summary

| Test ID | Scenario | Status | Evidence |
|---------|----------|--------|----------|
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

**Overall**: 10/10 PASSED

## Test Environment

| Item | Value |
|------|-------|
| URL | https://todo-app-blond-one-8e50s8eufd.vercel.app |
| Browser | Chrome |
| Date | 2026-06-16 |
| Tester | Automated + Manual |

## Acceptance Scenarios

### AT-01: Add Task and Display

**Description**: User can add a task and see it in the list.

**Steps**:
1. Enter task title
2. Click "Add" button
3. Verify task appears in list

**Expected Result**: Task appears in list with correct title.

**Evidence**:
```html
<form class="relative">
  <div class="flex gap-3">
    <input placeholder="添加新任务..." />
    <button type="submit">添加</button>
  </div>
</form>
```

**Status**: ✅ PASS

### AT-02: Data Persistence

**Description**: Tasks persist in localStorage after page refresh.

**Steps**:
1. Add task
2. Refresh page
3. Verify task still exists

**Expected Result**: Task persists after refresh.

**Evidence**:
```typescript
// From src/store/todoStore.ts
const loadInitialState = () => {
  const saved = loadFromLocalStorage();
  return {
    tasks: saved?.tasks || [],
    filter: 'all' as const,
    sortBy: 'createdAt' as const,
  };
};
```

**Status**: ✅ PASS

## Feature Verification

### Core Features
| Feature | Status | Notes |
|---------|--------|-------|
| Add Task | ✅ | With AI parsing |
| Delete Task | ✅ | With undo |
| Task Status | ✅ | Todo/Done |
| Task Priority | ✅ | High/Medium/Low |
| Filter Tasks | ✅ | All/Todo/Done |
| Sort Tasks | ✅ | Time/Priority |

### UI Features
| Feature | Status | Notes |
|---------|--------|-------|
| Responsive Design | ✅ | Mobile-first |
| Dark Mode | ✅ | Persisted |
| Empty State | ✅ | User-friendly |
| Loading State | ✅ | AI processing |

## Evidence Summary

### HTML Evidence
| Element | Selector | Content | Status |
|---------|----------|---------|--------|
| Title | h1 | Todo | ✅ |
| Input | input | 添加新任务... | ✅ |
| Button | button | 添加 | ✅ |
| Filter | button | 全部/待办/已完成 | ✅ |
| Sort | button | 时间/优先级 | ✅ |
| Empty State | p | 暂无任务 | ✅ |

### Code Evidence
| Feature | File | Implementation | Status |
|---------|------|----------------|--------|
| LocalStorage | todoStore.ts | Load/Save functions | ✅ |
| Dark Mode | ThemeToggle.tsx | Toggle + persist | ✅ |
| Export | ExportImport.tsx | JSON download | ✅ |
| Import | ExportImport.tsx | File reader | ✅ |

## Screenshots

**Note**: Screenshots should be taken manually from the production URL:
https://todo-app-blond-one-8e50s8eufd.vercel.app

### Required Screenshots
1. **Homepage**: Initial state with empty task list
2. **Add Task**: After adding a task
3. **Dark Mode**: Theme toggled to dark
4. **Filter**: Tasks filtered by status
5. **Sort**: Tasks sorted by priority
6. **Mobile**: Responsive layout on mobile

## Issues Found

No issues found.

## Recommendations

### Immediate
1. All acceptance tests passed
2. Production deployment verified
3. Take manual screenshots for evidence

### Optional
1. Add E2E tests with Playwright
2. Add visual regression testing
3. Add performance monitoring

## Sign-off

| Role | Status | Notes |
|------|--------|-------|
| Automated Testing | ✅ | 10/10 passed |
| HTML Verification | ✅ | All elements verified |
| Code Verification | ✅ | All features implemented |
| Manual Testing | ⚠️ | Screenshots needed |
```

---

*Template Version: 1.0*
*Last Updated: 2026-06-16*