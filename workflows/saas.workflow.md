# Workflow: SaaS

## Purpose

End-to-end workflow for building SaaS applications with authentication, billing, and multi-tenancy.

## Target Project Type

- SaaS applications
- Subscription-based services
- B2B platforms
- Cloud services
- API platforms

## Entry Conditions

- [ ] User has a SaaS idea
- [ ] Business model defined (subscription, usage, etc.)
- [ ] Target users identified
- [ ] Core features identified

## Command Sequence

```
brainstorm → grill → plan → scaffold → build → debug → verify → deploy → accept → postmortem
```

### Detailed Sequence

| Step | Command | Purpose | Duration |
|------|---------|---------|----------|
| 1 | `/brainstorm` | Explore SaaS requirements | 30-60 min |
| 2 | `/grill` | Challenge business model, find gaps | 20-40 min |
| 3 | `/plan` | Create Context, Architecture, Plan | 30-60 min |
| 4 | `/scaffold` | Setup project infrastructure | 15-30 min |
| 5 | `/build` | Implement core features | 4-8 hours |
| 6 | `/debug` | Debug issues during development | As needed |
| 7 | `/verify` | Verify implementation | 30-60 min |
| 8 | `/deploy` | Deploy to production | 20-40 min |
| 9 | `/accept` | Acceptance testing | 30-60 min |
| 10 | `/postmortem` | Capture lessons learned | 30-60 min |

## Required Artifacts

### Context Phase
- [ ] PRD.md (with business model)
- [ ] QuestionList.md
- [ ] Context.md (with tech stack)

### Architecture Phase
- [ ] Architecture.md (with auth, billing, multi-tenancy)

### Planning Phase
- [ ] Plan.md (with milestones for SaaS features)
- [ ] TaskTree.md

### Implementation Phase
- [ ] Test files
- [ ] Production code
- [ ] Build output

### Verification Phase
- [ ] Verification.md
- [ ] Test evidence
- [ ] Build evidence
- [ ] Security audit

### Deployment Phase
- [ ] DEPLOYMENT_REPORT.md
- [ ] Deployment URL
- [ ] Environment configuration

### Acceptance Phase
- [ ] ACCEPTANCE_REPORT.md
- [ ] Screenshots
- [ ] User feedback

### Closure Phase
- [ ] POSTMORTEM.md
- [ ] Business metrics

## Quality Gates

### Gate 1: Business Model Complete
- [ ] Revenue model defined
- [ ] Pricing strategy clear
- [ ] Target market identified
- **Stop if**: Business model unclear

### Gate 2: Technical Architecture Complete
- [ ] Auth system designed
- [ ] Billing integration planned
- [ ] Multi-tenancy strategy defined
- **Stop if**: Architecture incomplete

### Gate 3: Security Review
- [ ] Authentication secure
- [ ] Authorization proper
- [ ] Data protection compliant
- **Stop if**: Security issues found

### Gate 4: Implementation Complete
- [ ] All tests passing
- [ ] Build successful
- [ ] Security tests passed
- **Stop if**: Tests failing or security issues

### Gate 5: Verification Complete
- [ ] Engineering verification passed
- [ ] User verification passed
- [ ] Security verification passed
- **Stop if**: Any verification fails

### Gate 6: Deployment Complete
- [ ] Deployment successful
- [ ] SSL configured
- [ ] Environment secure
- **Stop if**: Deployment fails

### Gate 7: Acceptance Complete
- [ ] All scenarios tested
- [ ] Business metrics validated
- [ ] User feedback collected
- **Stop if**: Critical issues found

## Stop Conditions

| Condition | Action |
|-----------|--------|
| Business model unclear | STOP, clarify business model |
| Architecture incomplete | STOP, complete architecture |
| Security issues | STOP, fix security |
| Tests failing | STOP, fix tests |
| Build fails | STOP, fix build |
| Verification fails | STOP, fix issues |
| Deployment fails | STOP, fix deployment |
| Critical acceptance issues | STOP, fix issues |

## Exit Criteria

- [ ] All quality gates passed
- [ ] SaaS deployed and accessible
- [ ] Auth system working
- [ ] Billing integrated (if applicable)
- [ ] All acceptance scenarios passed
- [ ] Postmortem completed
- [ ] Business metrics documented

## Example Usage

```
User: "Build a project management SaaS"

Workflow Execution:
1. /brainstorm → PRD.md (SaaS requirements, business model)
2. /grill → QuestionList.md (missing requirements, risks)
3. /plan → Context.md, Architecture.md, Plan.md
4. /scaffold → Project scaffolding, setup infra
5. /build → Implement auth, projects, tasks, billing
6. /debug → Fix any issues
7. /verify → Verification.md
8. /deploy → Deploy to Vercel/AWS
9. /accept → ACCEPTANCE_REPORT.md
10. /postmortem → POSTMORTEM.md
```

---

*Workflow Version: 1.0*
*Last Updated: 2026-06-17*