# Super Command: ship

## Purpose

Automatically execute the complete shipping pipeline: verify, build, deploy, and accept, then output a GO/NO-GO decision.

## Trigger

- Project implementation is complete
- User wants to deploy to production
- User wants final verification

## Inputs

| Input | Required | Description |
|-------|----------|-------------|
| Project Directory | Yes | Path to project directory |

## Outputs

| Output | Description |
|--------|-------------|
| GO / NO-GO | Final decision |
| Verification.md | Verification report |
| Build Output | Build logs |
| Deployment URL | Production URL |
| Acceptance Report | Acceptance test results |

## Invoked Commands

| Command | Purpose | Order |
|---------|---------|-------|
| /verify | Verify implementation | 1 |
| /build | Build for production | 2 |
| /deploy | Deploy to production | 3 |
| /accept | Acceptance testing | 4 |

## Related Skills

| Skill | Purpose |
|-------|---------|
| verification | Verify implementation |
| deployment | Deploy to production |
| acceptance | Acceptance testing |

## Related Templates

| Template | Purpose |
|----------|---------|
| Verification.template.md | Verification report |
| Deployment.template.md | Deployment report |
| Acceptance.template.md | Acceptance report |

## Related Rules

| Rule | Layer |
|------|-------|
| R-VER-01 to R-VER-08 | Verification |
| R-DEP-01 to R-DEP-08 | Deployment |
| R-ACC-01 to R-ACC-08 | Acceptance |

## Execution Process

### Step 1: Validate Inputs
```
Input: {
  project_dir: "projects/mini-todo"
}

Check:
- Directory exists? ✅
- Has source code? ✅
- Has tests? ✅
```

### Step 2: Execute /verify
```
[/verify]
    │
    ├──▶ Engineering Verification
    │       ├── Run tests
    │       ├── Check build
    │       └── Verify TypeScript
    │
    ├──▶ User Verification
    │       ├── Test scenarios
    │       └── Collect evidence
    │
    └──▶ Output: Verification.md
            └── Status: PASS/FAIL
```

### Step 3: Execute /build
```
[/build]
    │
    ├──▶ Run npm run build
    │
    ├──▶ Check output
    │       ├── Compiled successfully?
    │       ├── TypeScript clean?
    │       └── Static pages generated?
    │
    └──▶ Output: Build logs
            └── Status: SUCCESS/FAILED
```

### Step 4: Execute /deploy
```
[/deploy]
    │
    ├──▶ Pre-deployment checks
    │       ├── Tests passing?
    │       ├── Build successful?
    │       └── Environment configured?
    │
    ├──▶ Deploy to production
    │       └── Run deployment command
    │
    ├──▶ Post-deployment verification
    │       ├── URL accessible?
    │       └── Content correct?
    │
    └──▶ Output: DEPLOYMENT_REPORT.md
            └── URL: https://...
```

### Step 5: Execute /accept
```
[/accept]
    │
    ├──▶ Define scenarios
    │       └── From PRD.md
    │
    ├──▶ Test scenarios
    │       ├── Execute each scenario
    │       └── Collect evidence
    │
    └──▶ Output: ACCEPTANCE_REPORT.md
            └── Status: PASS/FAIL
```

### Step 6: Make GO/NO-GO Decision
```
Decision Matrix:

| Check | Weight | Status | Score |
|-------|--------|--------|-------|
| Verification | 25% | PASS/FAIL | X% |
| Build | 25% | SUCCESS/FAILED | X% |
| Deployment | 25% | SUCCESS/FAILED | X% |
| Acceptance | 25% | PASS/FAIL | X% |

Total Score: X%

IF score >= 80% → GO
IF score < 80% → NO-GO
```

### Step 7: Output Decision
```
┌─────────────────────────────────────────┐
│                                         │
│           GO ✅ / NO-GO ❌              │
│                                         │
│  Verification: PASS/FAIL                │
│  Build: SUCCESS/FAILED                  │
│  Deployment: SUCCESS/FAILED             │
│  Acceptance: PASS/FAIL                  │
│                                         │
│  Score: X%                              │
│                                         │
└─────────────────────────────────────────┘
```

## Stop Conditions

| Condition | Action |
|-----------|--------|
| Project directory not found | ERROR - directory not found |
| No source code | ERROR - no source code |
| Verification FAIL | STOP - fix verification issues |
| Build FAILED | STOP - fix build issues |
| Deployment FAILED | STOP - fix deployment issues |
| Acceptance FAIL | STOP - fix acceptance issues |
| Score < 80% | OUTPUT NO-GO |

## Success Criteria

- [ ] Verification passes
- [ ] Build succeeds
- [ ] Deployment succeeds
- [ ] Acceptance passes
- [ ] Score >= 80%
- [ ] GO decision made

## Example

### Input
```
/ship
  project_dir: projects/mini-todo
```

### Execution
```
1. Validate inputs ✅
2. Execute /verify → PASS ✅
3. Execute /build → SUCCESS ✅
4. Execute /deploy → SUCCESS ✅
5. Execute /accept → PASS ✅
6. Calculate score: 100% ✅
7. Output: GO ✅
```

### Output
```
┌─────────────────────────────────────────┐
│                                         │
│                GO ✅                    │
│                                         │
│  Verification: PASS                     │
│  Build: SUCCESS                         │
│  Deployment: SUCCESS                    │
│  Acceptance: PASS                       │
│                                         │
│  Score: 100%                            │
│                                         │
│  URL: https://mini-todo.vercel.app      │
│                                         │
└─────────────────────────────────────────┘
```

---

*Super Command Version: 1.0*
*Last Updated: 2026-06-17*