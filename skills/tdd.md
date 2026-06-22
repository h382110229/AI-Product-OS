# Skill: TDD (Test-Driven Development)

## Purpose

Implement features using test-first methodology to ensure code quality and prevent regressions.

## Inputs

- Task requirements
- Acceptance criteria
- Architecture decisions

## Outputs

- Test files
- Production code
- Passing test suite

## Process

### Step 1: RED - Write Failing Test
1. Write minimal test for one behavior
2. Run test - verify it fails
3. Failure should be for expected reason

### Step 2: GREEN - Write Minimal Code
1. Write simplest code to pass test
2. Run test - verify it passes
3. No extra features

### Step 3: REFACTOR - Clean Up
1. Remove duplication
2. Improve names
3. Keep tests green

### Step 4: Repeat
1. Next failing test
2. Next minimal code
3. Next refactor

## Checklist

- [ ] Test written before code
- [ ] Test fails for expected reason
- [ ] Minimal code to pass
- [ ] All tests passing
- [ ] Code refactored
- [ ] No extra features added

## Stop Conditions

| Condition | Action |
|-----------|--------|
| Code before test | DELETE code, start over |
| Test passes immediately | FIX test to fail first |
| Can't explain failure | UNDERSTAND before coding |
| Tests failing | FIX before proceeding |
| Over-engineering | SIMPLIFY |

## Example

**Task**: Add task validation

**RED**:
```typescript
test('rejects empty title', () => {
  const result = validateTaskTitle('');
  expect(result.valid).toBe(false);
  expect(result.error).toBe('请输入任务标题');
});
```
Run: FAIL (function doesn't exist)

**GREEN**:
```typescript
function validateTaskTitle(title: string) {
  if (!title.trim()) {
    return { valid: false, error: '请输入任务标题' };
  }
  return { valid: true };
}
```
Run: PASS

**REFACTOR**: None needed

**Next Test**:
```typescript
test('rejects title over 1000 characters', () => {
  const longTitle = 'a'.repeat(1001);
  const result = validateTaskTitle(longTitle);
  expect(result.valid).toBe(false);
});
```
Run: FAIL

**GREEN**:
```typescript
function validateTaskTitle(title: string) {
  const trimmed = title.trim();
  if (!trimmed) {
    return { valid: false, error: '请输入任务标题' };
  }
  if (trimmed.length > 1000) {
    return { valid: false, error: '任务标题不能超过1000字符' };
  }
  return { valid: true };
}
```
Run: PASS

## Associated Template

- [Plan.template.md](../templates/Plan.template.md)

## Associated Rules

- R-DEV-03: Test-Driven Development
- R-DEV-05: Verify After Each Task
- R-DEV-07: Minimal Implementation

---

*Skill Version: 1.0*
*Last Updated: 2026-06-16*