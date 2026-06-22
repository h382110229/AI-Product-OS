# Workflow: Dashboard

## Purpose

End-to-end workflow for building admin dashboards, analytics platforms, and data visualization applications.

## Target Project Type

- Admin dashboards
- Analytics platforms
- Data visualization tools
- Business intelligence apps
- Monitoring dashboards

## Entry Conditions

- [ ] User has a dashboard requirement
- [ ] Data sources identified
- [ ] Key metrics defined
- [ ] User roles identified

## Command Sequence

```
brainstorm → grill → plan → scaffold → build → debug → verify → deploy → accept → postmortem
```

### Detailed Sequence

| Step | Command | Purpose | Duration |
|------|---------|---------|----------|
| 1 | `/brainstorm` | Explore dashboard requirements | 30-60 min |
| 2 | `/grill` | Challenge data requirements, find gaps | 20-40 min |
| 3 | `/plan` | Create Context, Architecture, Plan | 30-60 min |
| 4 | `/scaffold` | Setup project infrastructure | 15-30 min |
| 5 | `/build` | Implement dashboard components | 4-8 hours |
| 6 | `/debug` | Debug data/display issues | As needed |
| 7 | `/verify` | Verify implementation | 30-60 min |
| 8 | `/deploy` | Deploy to production | 20-40 min |
| 9 | `/accept` | Acceptance testing | 30-60 min |
| 10 | `/postmortem` | Capture lessons learned | 30-60 min |

## Required Artifacts

### Context Phase
- [ ] PRD.md (with metrics, data sources)
- [ ] QuestionList.md
- [ ] Context.md

### Architecture Phase
- [ ] Architecture.md (with data flow, charts)

### Planning Phase
- [ ] Plan.md
- [ ] TaskTree.md

### Implementation Phase
- [ ] Test files
- [ ] Production code
- [ ] Build output

### Verification Phase
- [ ] Verification.md
- [ ] Test evidence
- [ ] Performance benchmarks

### Deployment Phase
- [ ] DEPLOYMENT_REPORT.md
- [ ] Deployment URL

### Acceptance Phase
- [ ] ACCEPTANCE_REPORT.md
- [ ] Screenshots
- [ ] Data accuracy report

### Closure Phase
- [ ] POSTMORTEM.md

## Quality Gates

### Gate 1: Data Requirements Complete
- [ ] Data sources identified
- [ ] Key metrics defined
- [ ] Data flow documented
- **Stop if**: Data requirements unclear

### Gate 2: Architecture Complete
- [ ] Dashboard layout designed
- [ ] Chart types selected
- [ ] Data integration planned
- **Stop if**: Architecture incomplete

### Gate 3: Implementation Complete
- [ ] All tests passing
- [ ] Build successful
- [ ] Data accuracy verified
- **Stop if**: Tests failing or data issues

### Gate 4: Performance Verified
- [ ] Page load < 3 seconds
- [ ] Charts render quickly
- [ ] Large datasets handled
- **Stop if**: Performance issues

### Gate 5: Verification Complete
- [ ] Engineering verification passed
- [ ] User verification passed
- [ ] Data verification passed
- **Stop if**: Any verification fails

### Gate 6: Deployment Complete
- [ ] Deployment successful
- [ ] URL accessible
- [ ] Data connections working
- **Stop if**: Deployment fails

### Gate 7: Acceptance Complete
- [ ] All scenarios tested
- [ ] Data accuracy confirmed
- [ ] User feedback collected
- **Stop if**: Critical issues found

## Stop Conditions

| Condition | Action |
|-----------|--------|
| Data requirements unclear | STOP, clarify data requirements |
| Architecture incomplete | STOP, complete architecture |
| Data accuracy issues | STOP, fix data issues |
| Performance issues | STOP, optimize performance |
| Tests failing | STOP, fix tests |
| Build fails | STOP, fix build |
| Verification fails | STOP, fix issues |
| Deployment fails | STOP, fix deployment |

## Exit Criteria

- [ ] All quality gates passed
- [ ] Dashboard deployed and accessible
- [ ] All metrics displaying correctly
- [ ] Performance acceptable
- [ ] All acceptance scenarios passed
- [ ] Postmortem completed

## Example Usage

```
User: "Build a sales analytics dashboard"

Workflow Execution:
1. /brainstorm → PRD.md (dashboard requirements, metrics)
2. /grill → QuestionList.md (data sources, calculations)
3. /plan → Context.md, Architecture.md, Plan.md
4. /scaffold → Project scaffolding, setup infra
5. /build → Implement charts, tables, filters
6. /debug → Fix data/display issues
7. /verify → Verification.md
8. /deploy → Deploy to Vercel
9. /accept → ACCEPTANCE_REPORT.md
10. /postmortem → POSTMORTEM.md
```

---

*Workflow Version: 1.0*
*Last Updated: 2026-06-17*