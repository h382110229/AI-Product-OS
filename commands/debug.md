# Command: debug

## Purpose

Debug issues systematically using feedback loops to identify and fix root causes.

## Trigger

- Bug reported
- Test failures
- Unexpected behavior
- Error messages

## Inputs

- Bug report
- Error messages
- Test failures
- Reproduction steps

## Outputs

- Root cause identified
- Fix implemented
- Tests added
- Documentation updated

## Invoked Skills

- [systematic-debugging.md](../skills/systematic-debugging.md)

## Related Templates

- [Verification.template.md](../templates/Verification.template.md)

## Related Rules

- R-VER-01: Never Claim Without Evidence
- R-VER-06: Evidence Reproducibility
- R-DEV-05: Verify After Each Task

## Execution Process

### Step 1: Load Skill
1. Load systematic-debugging skill
2. Review process steps

### Step 2: Gather Information
1. Read bug report
2. Understand symptoms
3. Note environment

### Step 3: Execute Skill
1. Observe the issue
2. Measure impact
3. Hypothesize root cause
4. Apply fix
5. Verify fix

### Step 4: Document
1. Record root cause
2. Document fix
3. Add regression tests

## Stop Conditions

| Condition | Action |
|-----------|--------|
| Can't reproduce | GATHER more information |
| No hypothesis | INVESTIGATE further |
| Fix causes regressions | REVERT and rethink |
| Can't verify fix | ADD more tests |

## Success Criteria

- [ ] Issue reproduced
- [ ] Symptoms documented
- [ ] Hypothesis formed
- [ ] Fix applied
- [ ] Fix verified
- [ ] No regressions
- [ ] Tests updated
- [ ] Root cause documented

---

*Command Version: 1.0*
*Last Updated: 2026-06-17*