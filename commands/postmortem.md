# Command: postmortem

## Purpose

Capture lessons learned, identify improvements, and document experience for future reference.

## Trigger

- Project complete
- Acceptance testing done
- Ready to capture lessons

## Inputs

- Project completion
- Test results
- Deployment logs
- Team feedback

## Outputs

- POSTMORTEM.md
- Lessons learned
- Improvement recommendations

## Invoked Skills

- [postmortem.md](../skills/postmortem.md)

## Related Templates

- [Postmortem.template.md](../templates/Postmortem.template.md)

## Related Rules

- R-MEM-01: Capture Lessons Learned
- R-MEM-02: Pattern Recognition
- R-MEM-03: Anti-Pattern Cataloging
- R-MEM-04: Template Creation

## Execution Process

### Step 1: Load Skill
1. Load postmortem skill
2. Review process steps

### Step 2: Review Project
1. Review all documentation
2. Analyze test results
3. Check deployment logs

### Step 3: Execute Skill
1. Identify successes
2. Identify issues
3. Extract lessons
4. Generate recommendations

### Step 4: Document
1. Use Postmortem template
2. Include all sections
3. Provide actionable items

## Stop Conditions

| Condition | Action |
|-----------|--------|
| No project data | COLLECT data first |
| Incomplete analysis | FINISH analysis |
| No lessons learned | INVESTIGATE deeper |
| No recommendations | THINK about improvements |

## Success Criteria

- [ ] Project reviewed
- [ ] Successes identified
- [ ] Issues documented
- [ ] Lessons extracted
- [ ] Recommendations provided
- [ ] Report generated
- [ ] Next steps defined
- [ ] POSTMORTEM.md generated

---

*Command Version: 1.0*
*Last Updated: 2026-06-17*