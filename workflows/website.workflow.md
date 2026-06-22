# Workflow: Website

## Purpose

End-to-end workflow for building static websites, landing pages, and content-driven web applications.

## Target Project Type

- Static websites
- Landing pages
- Blog sites
- Portfolio sites
- Corporate websites
- Documentation sites

## Entry Conditions

- [ ] User has a project idea
- [ ] Project scope is defined (even roughly)
- [ ] Target audience is identified

## Command Sequence

```
brainstorm → grill → plan → scaffold → build → verify → deploy → accept → postmortem
```

### Detailed Sequence

| Step | Command | Purpose | Duration |
|------|---------|---------|----------|
| 1 | `/brainstorm` | Explore requirements, define PRD | 15-30 min |
| 2 | `/grill` | Challenge requirements, find gaps | 10-20 min |
| 3 | `/plan` | Create Context, Architecture, Plan | 20-40 min |
| 4 | `/scaffold` | Setup standardized environment & testing | 5-10 min |
| 5 | `/build` | Implement features using TDD | 2-4 hours |
| 6 | `/verify` | Verify implementation | 15-30 min |
| 7 | `/deploy` | Deploy to production | 10-20 min |
| 8 | `/accept` | Acceptance testing | 15-30 min |
| 9 | `/postmortem` | Capture lessons learned | 15-30 min |

## Required Artifacts

### Context Phase
- [ ] PRD.md
- [ ] QuestionList.md
- [ ] Context.md

### Architecture Phase
- [ ] Architecture.md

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
- [ ] Build evidence

### Deployment Phase
- [ ] DEPLOYMENT_REPORT.md
- [ ] Deployment URL

### Acceptance Phase
- [ ] ACCEPTANCE_REPORT.md
- [ ] Screenshots

### Closure Phase
- [ ] POSTMORTEM.md

## Quality Gates

### Gate 1: Context Complete
- [ ] PRD.md exists and complete
- [ ] QuestionList.md exists (if gaps found)
- [ ] Context.md exists and complete
- **Stop if**: Context incomplete

### Gate 2: Architecture Complete
- [ ] Architecture.md exists
- [ ] Components identified
- [ ] Interfaces defined
- **Stop if**: Architecture incomplete

### Gate 3: Plan Complete
- [ ] Plan.md exists
- [ ] Tasks broken down
- [ ] Dependencies identified
- **Stop if**: Plan incomplete

### Gate 4: Implementation Complete
- [ ] All tests passing
- [ ] Build successful
- [ ] TypeScript clean
- **Stop if**: Tests failing or build fails

### Gate 5: Verification Complete
- [ ] Engineering verification passed
- [ ] User verification passed
- [ ] Deployment verification passed
- **Stop if**: Any verification fails

### Gate 6: Deployment Complete
- [ ] Deployment successful
- [ ] URL accessible
- [ ] Content verified
- **Stop if**: Deployment fails

### Gate 7: Acceptance Complete
- [ ] All scenarios tested
- [ ] Evidence collected
- [ ] Issues documented
- **Stop if**: Critical issues found

## Stop Conditions

| Condition | Action |
|-----------|--------|
| Context incomplete | STOP, complete context |
| Architecture incomplete | STOP, complete architecture |
| Plan incomplete | STOP, complete plan |
| Tests failing | STOP, fix tests |
| Build fails | STOP, fix build |
| Verification fails | STOP, fix issues |
| Deployment fails | STOP, fix deployment |
| Critical acceptance issues | STOP, fix issues |

## Exit Criteria

- [ ] All quality gates passed
- [ ] Site deployed and accessible
- [ ] All acceptance scenarios passed
- [ ] Postmortem completed
- [ ] Lessons documented

## Example Usage

```
User: "Build a portfolio website"

Workflow Execution:
1. /brainstorm → PRD.md (portfolio requirements)
2. /grill → QuestionList.md (missing requirements)
3. /plan → Context.md, Architecture.md, Plan.md
4. /scaffold → Initialized project, Templates applied
5. /build → Implement pages, components
6. /verify → Verification.md
7. /deploy → Deploy to Vercel
8. /accept → ACCEPTANCE_REPORT.md
9. /postmortem → POSTMORTEM.md
```

---

*Workflow Version: 1.0*
*Last Updated: 2026-06-17*