# Skill: Systematic Debugging

## Purpose

Debug issues systematically using feedback loops to identify and fix root causes.

## Inputs

- Bug report
- Error messages
- Test failures
- Unexpected behavior

## Outputs

- Root cause identified
- Fix implemented
- Tests added
- Documentation updated

## Process

### Step 1: Observe
1. Reproduce the issue
2. Document symptoms
3. Note environment

### Step 2: Measure
1. Quantify impact
2. Identify scope
3. Gather data

### Step 3: Hypothesize
1. Form testable theory
2. Predict outcome
3. Design experiment

### Step 4: Fix
1. Apply minimal change
2. One variable at a time
3. Document change

### Step 5: Verify
1. Confirm fix works
2. Check no regressions
3. Update tests

## Checklist

- [ ] Issue reproduced
- [ ] Symptoms documented
- [ ] Hypothesis formed
- [ ] Fix applied
- [ ] Fix verified
- [ ] No regressions
- [ ] Tests updated

## Stop Conditions

| Condition | Action |
|-----------|--------|
| Can't reproduce | GATHER more information |
| No hypothesis | INVESTIGATE further |
| Fix causes regressions | REVERT and rethink |
| Can't verify fix | ADD more tests |

## Example

**Bug**: Task not saving to localStorage

**Observe**:
- Add task → appears in list
- Refresh page → task gone
- Console: no errors

**Measure**:
- localStorage.getItem returns null
- saveToLocalStorage not called

**Hypothesize**:
- Store subscription not working
- OR save function not implemented

**Fix**:
```typescript
// Add subscription
useTodoStore.subscribe((state) => {
  saveToLocalStorage(state.tasks);
});
```

**Verify**:
- Add task → appears in list
- Refresh page → task persists
- Test passes

## Associated Template

- [Verification.template.md](../templates/Verification.template.md)

## Associated Rules

- R-VER-01: Never Claim Without Evidence
- R-VER-06: Evidence Reproducibility
- R-DEV-05: Verify After Each Task

---

*Skill Version: 1.0*
*Last Updated: 2026-06-16*