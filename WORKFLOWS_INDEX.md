# Workflows Index

**Project**: AI-Product-OS  
**Version**: 1.0  
**Last Updated**: 2026-06-17

---

## Overview

This document provides an index of all workflows for the AI-Product-OS development process.

Workflows are the **orchestration layer** that sequences Commands (interface layer) to complete specific project types.

## Workflow List

| Workflow | File | Purpose | Target Project |
|----------|------|---------|----------------|
| Website | [website.workflow.md](workflows/website.workflow.md) | Static websites, landing pages | Web |
| SaaS | [saas.workflow.md](workflows/saas.workflow.md) | SaaS applications | Web |
| Dashboard | [dashboard.workflow.md](workflows/dashboard.workflow.md) | Admin dashboards | Web |
| Android | [android.workflow.md](workflows/android.workflow.md) | Android native apps | Mobile |

---

## Workflow Details

### Website Workflow

**Purpose**: End-to-end workflow for building static websites, landing pages, and content-driven web applications.

**Target Project Types**:
- Static websites
- Landing pages
- Blog sites
- Portfolio sites
- Corporate websites
- Documentation sites

**Command Sequence**:
```
brainstorm → grill → plan → build → verify → deploy → accept → postmortem
```

**Duration**: 3-6 hours

**Outputs**:
- PRD.md, Context.md, Architecture.md, Plan.md
- Test files, Production code
- Verification.md, DEPLOYMENT_REPORT.md
- ACCEPTANCE_REPORT.md, POSTMORTEM.md

---

### SaaS Workflow

**Purpose**: End-to-end workflow for building SaaS applications with authentication, billing, and multi-tenancy.

**Target Project Types**:
- SaaS applications
- Subscription-based services
- B2B platforms
- Cloud services
- API platforms

**Command Sequence**:
```
brainstorm → grill → plan → build → debug → verify → deploy → accept → postmortem
```

**Duration**: 6-12 hours

**Outputs**:
- PRD.md (with business model), Context.md, Architecture.md
- Plan.md, Test files, Production code
- Verification.md (with security audit)
- DEPLOYMENT_REPORT.md, ACCEPTANCE_REPORT.md, POSTMORTEM.md

---

### Dashboard Workflow

**Purpose**: End-to-end workflow for building admin dashboards, analytics platforms, and data visualization applications.

**Target Project Types**:
- Admin dashboards
- Analytics platforms
- Data visualization tools
- Business intelligence apps
- Monitoring dashboards

**Command Sequence**:
```
brainstorm → grill → plan → build → debug → verify → deploy → accept → postmortem
```

**Duration**: 6-12 hours

**Outputs**:
- PRD.md (with metrics), Context.md, Architecture.md
- Plan.md, Test files, Production code
- Verification.md (with performance benchmarks)
- DEPLOYMENT_REPORT.md, ACCEPTANCE_REPORT.md, POSTMORTEM.md

---

### Android Workflow

**Purpose**: End-to-end workflow for building Android native applications.

**Target Project Types**:
- Android native apps
- Kotlin/Java applications
- Material Design apps
- Google Play Store apps

**Command Sequence**:
```
brainstorm → grill → plan → build → debug → verify → deploy → accept → postmortem
```

**Duration**: 10-20 hours

**Outputs**:
- PRD.md (with Android requirements), Context.md, Architecture.md
- Plan.md, Test files, Production code
- Verification.md (with device testing)
- DEPLOYMENT_REPORT.md (with APK/AAB), ACCEPTANCE_REPORT.md, POSTMORTEM.md

---

## Command Sequence Comparison

| Command | Website | SaaS | Dashboard | Android |
|---------|---------|------|-----------|---------|
| brainstorm | ✅ | ✅ | ✅ | ✅ |
| grill | ✅ | ✅ | ✅ | ✅ |
| plan | ✅ | ✅ | ✅ | ✅ |
| build | ✅ | ✅ | ✅ | ✅ |
| debug | Optional | ✅ | ✅ | ✅ |
| verify | ✅ | ✅ | ✅ | ✅ |
| deploy | ✅ | ✅ | ✅ | ✅ |
| accept | ✅ | ✅ | ✅ | ✅ |
| postmortem | ✅ | ✅ | ✅ | ✅ |

---

## Workflow Selection Guide

### Use Website Workflow when:
- Building static content sites
- No backend needed
- Simple forms (demo only)
- Landing pages, blogs, portfolios

### Use SaaS Workflow when:
- Building subscription-based services
- Authentication required
- Billing integration needed
- Multi-tenancy required

### Use Dashboard Workflow when:
- Building admin panels
- Data visualization needed
- Analytics platforms
- Monitoring tools

### Use Android Workflow when:
- Building native Android apps
- Kotlin/Java development
- Google Play Store deployment
- Device-specific features needed

---

## Quality Gates Summary

### All Workflows Share:
1. Context Complete
2. Architecture Complete
3. Plan Complete
4. Implementation Complete
5. Verification Complete
6. Deployment Complete
7. Acceptance Complete

### Additional Gates:
- **SaaS**: Business Model Complete, Security Review
- **Dashboard**: Data Requirements Complete, Performance Verified
- **Android**: Device Testing Complete, Build Complete

---

## Stop Conditions Summary

### Common Stop Conditions:
- Context incomplete
- Architecture incomplete
- Plan incomplete
- Tests failing
- Build fails
- Verification fails
- Deployment fails
- Critical acceptance issues

### Workflow-Specific:
- **SaaS**: Business model unclear, Security issues
- **Dashboard**: Data requirements unclear, Performance issues
- **Android**: Device compatibility issues

---

## Usage Guide

### Selecting a Workflow

1. **Identify project type** (website, SaaS, dashboard, Android)
2. **Select appropriate workflow**
3. **Check entry conditions**
4. **Execute command sequence**
5. **Verify quality gates**
6. **Check exit criteria**

### Customizing Workflows

Workflows can be customized by:
- Adding/removing commands (e.g., skip debug for simple projects)
- Adjusting quality gates
- Modifying exit criteria

---

## Updates

To update workflows:
1. Edit specific workflow file
2. Update this index
3. Notify team

---

*Generated: 2026-06-17*