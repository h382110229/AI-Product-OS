# Command: deploy

## Purpose

Deploy application to production with proper verification and documentation.

## Trigger

- Verification complete
- All tests passing
- Ready for deployment

## Inputs

- Build output
- Environment variables
- Verification results

## Outputs

- DEPLOYMENT_REPORT.md
- Deployment URL
- Environment configuration

## Invoked Skills

- [deployment.md](../skills/deployment.md)

## Related Templates

- [Deployment.template.md](../templates/Deployment.template.md)

## Related Rules

- R-DEP-01: Build Before Deploy
- R-DEP-02: Test Before Deploy
- R-DEP-03: Environment Variables
- R-DEP-05: Verify After Deploy
- R-DEP-06: Rollback Plan

## Execution Process

### Step 1: Load Skill
1. Load deployment skill
2. Review process steps

### Step 2: Pre-Deployment
1. Verify all tests passing
2. Check build successful
3. Confirm environment variables

### Step 3: Deploy
1. Run deployment command
2. Monitor build process
3. Capture deployment URL

### Step 4: Post-Deployment
1. Verify URL accessible
2. Check page content
3. Monitor for errors

### Step 5: Document
1. Use Deployment template
2. Record all details
3. Create rollback plan

## Stop Conditions

| Condition | Action |
|-----------|--------|
| Tests failing | FIX before deploy |
| Build fails | FIX and rebuild |
| Missing env vars | CONFIGURE before deploy |
| URL not accessible | INVESTIGATE and fix |
| Content wrong | FIX and redeploy |

## Success Criteria

- [ ] Tests passing
- [ ] Build successful
- [ ] Environment configured
- [ ] Deployment successful
- [ ] URL accessible
- [ ] Content verified
- [ ] Report generated
- [ ] Rollback plan documented
- [ ] DEPLOYMENT_REPORT.md generated

---

*Command Version: 1.0*
*Last Updated: 2026-06-17*