# Workflow: Android

## Purpose

End-to-end workflow for building Android native applications.

## Target Project Type

- Android native apps
- Kotlin/Java applications
- Material Design apps
- Google Play Store apps

## Entry Conditions

- [ ] User has an Android app idea
- [ ] Target audience identified
- [ ] Core features defined
- [ ] Android version requirements set

## Command Sequence

```
brainstorm → grill → plan → scaffold → build → debug → verify → deploy → accept → postmortem
```

### Detailed Sequence

| Step | Command | Purpose | Duration |
|------|---------|---------|----------|
| 1 | `/brainstorm` | Explore Android app requirements | 30-60 min |
| 2 | `/grill` | Challenge requirements, find gaps | 20-40 min |
| 3 | `/plan` | Create Context, Architecture, Plan | 30-60 min |
| 4 | `/scaffold` | Setup project infrastructure | 15-30 min |
| 5 | `/build` | Implement Android features | 8-16 hours |
| 6 | `/debug` | Debug device/emulator issues | As needed |
| 7 | `/verify` | Verify implementation | 30-60 min |
| 8 | `/deploy` | Build APK/AAB | 20-40 min |
| 9 | `/accept` | Acceptance testing | 30-60 min |
| 10 | `/postmortem` | Capture lessons learned | 30-60 min |

## Required Artifacts

### Context Phase
- [ ] PRD.md (with Android-specific requirements)
- [ ] QuestionList.md
- [ ] Context.md (with Android SDK, Kotlin/Java)

### Architecture Phase
- [ ] Architecture.md (with Android architecture patterns)

### Planning Phase
- [ ] Plan.md
- [ ] TaskTree.md

### Implementation Phase
- [ ] Test files
- [ ] Production code
- [ ] Build output (APK/AAB)

### Verification Phase
- [ ] Verification.md
- [ ] Test evidence
- [ ] Device testing report

### Deployment Phase
- [ ] DEPLOYMENT_REPORT.md
- [ ] APK/AAB file
- [ ] Play Store listing (if applicable)

### Acceptance Phase
- [ ] ACCEPTANCE_REPORT.md
- [ ] Screenshots
- [ ] Device compatibility report

### Closure Phase
- [ ] POSTMORTEM.md

## Quality Gates

### Gate 1: Android Requirements Complete
- [ ] Android version requirements set
- [ ] Device compatibility defined
- [ ] Permissions identified
- **Stop if**: Requirements unclear

### Gate 2: Architecture Complete
- [ ] Android architecture pattern selected
- [ ] UI/UX design planned
- [ ] Data persistence strategy defined
- **Stop if**: Architecture incomplete

### Gate 3: Implementation Complete
- [ ] All tests passing
- [ ] Build successful
- [ ] No lint errors
- **Stop if**: Tests failing or build fails

### Gate 4: Device Testing Complete
- [ ] Tested on multiple devices
- [ ] Tested on multiple Android versions
- [ ] Performance acceptable
- **Stop if**: Device issues found

### Gate 5: Verification Complete
- [ ] Engineering verification passed
- [ ] User verification passed
- [ ] Device verification passed
- **Stop if**: Any verification fails

### Gate 6: Build Complete
- [ ] APK/AAB generated
- [ ] Signing configured
- [ ] ProGuard/R8 configured
- **Stop if**: Build fails

### Gate 7: Acceptance Complete
- [ ] All scenarios tested
- [ ] Device compatibility confirmed
- [ ] User feedback collected
- **Stop if**: Critical issues found

## Stop Conditions

| Condition | Action |
|-----------|--------|
| Requirements unclear | STOP, clarify requirements |
| Architecture incomplete | STOP, complete architecture |
| Device compatibility issues | STOP, fix compatibility |
| Tests failing | STOP, fix tests |
| Build fails | STOP, fix build |
| Verification fails | STOP, fix issues |
| Critical acceptance issues | STOP, fix issues |

## Exit Criteria

- [ ] All quality gates passed
- [ ] APK/AAB generated
- [ ] All acceptance scenarios passed
- [ ] Device compatibility confirmed
- [ ] Postmortem completed

## Example Usage

```
User: "Build a fitness tracking Android app"

Workflow Execution:
1. /brainstorm → PRD.md (Android app requirements)
2. /grill → QuestionList.md (device compatibility, permissions)
3. /plan → Context.md, Architecture.md, Plan.md
4. /scaffold → Project scaffolding, setup infra
5. /build → Implement activities, fragments, services
6. /debug → Fix device-specific issues
7. /verify → Verification.md
8. /deploy → Build APK/AAB
9. /accept → ACCEPTANCE_REPORT.md
10. /postmortem → POSTMORTEM.md
```

---

*Workflow Version: 1.0*
*Last Updated: 2026-06-17*