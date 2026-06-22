# Deployment Rules

## Purpose

Ensure consistent, reliable deployments with proper verification and rollback capability.

## Rules

### R-DEP-01: Build Before Deploy
- **Rule**: Never deploy without successful build
- **Validation**: Build output shows success
- **Stop Condition**: Build fails → FIX before deploy

### R-DEP-02: Test Before Deploy
- **Rule**: All tests must pass before deployment
- **Validation**: Test output shows all passing
- **Stop Condition**: Tests failing → FIX before deploy

### R-DEP-03: Environment Variables
- **Rule**: All required environment variables configured
- **Validation**: Environment variable checklist
- **Stop Condition**: Missing variables → CONFIGURE before deploy

### R-DEP-04: Incremental Deployment
- **Rule**: Deploy small, incremental changes
- **Validation**: Diff shows focused changes
- **Stop Condition**: Large changes → SPLIT into smaller deploys

### R-DEP-05: Verify After Deploy
- **Rule**: Verify deployment is accessible and functional
- **Validation**: HTTP response, page content
- **Stop Condition**: Not accessible → INVESTIGATE and fix

### R-DEP-06: Rollback Plan
- **Rule**: Always have rollback capability
- **Validation**: Previous version available
- **Stop Condition**: No rollback → DOCUMENT recovery steps

### R-DEP-07: Monitor After Deploy
- **Rule**: Monitor for errors after deployment
- **Validation**: Error logs checked
- **Stop Condition**: Errors found → FIX and redeploy

### R-DEP-08: Document Deployment
- **Rule**: Record deployment details and URL
- **Validation**: DEPLOYMENT_REPORT.md exists
- **Stop Condition**: No documentation → CREATE report

## Required Outputs

### Pre-Deployment
1. **Build Output** - Successful build logs
2. **Test Output** - All tests passing
3. **Environment Checklist** - All variables configured

### Deployment
1. **Deployment Logs** - Deploy command output
2. **Deployment URL** - Production URL
3. **Deployment ID** - Version identifier

### Post-Deployment
1. **DEPLOYMENT_REPORT.md** - Complete deployment report
2. **Verification Evidence** - HTTP response, page content
3. **Rollback Plan** - Recovery steps documented

## Stop Conditions

| Condition | Action |
|-----------|--------|
| Build fails | FIX before deploy |
| Tests failing | FIX before deploy |
| Missing env vars | CONFIGURE before deploy |
| Large changes | SPLIT into smaller deploys |
| Not accessible | INVESTIGATE and fix |
| No rollback | DOCUMENT recovery steps |
| Errors found | FIX and redeploy |
| No documentation | CREATE report |

## Deployment Checklist

### Pre-Deployment
- [ ] All tests passing
- [ ] Build successful
- [ ] TypeScript clean
- [ ] Environment variables set
- [ ] Changes reviewed

### Deployment
- [ ] Deploy to staging first (if available)
- [ ] Deploy to production
- [ ] Verify deployment URL
- [ ] Check HTTP response
- [ ] Verify page content

### Post-Deployment
- [ ] Monitor for errors
- [ ] Check performance
- [ ] Verify all features
- [ ] Document deployment
- [ ] Update status

## Deployment Commands

### Vercel
```bash
# Deploy to preview
vercel

# Deploy to production
vercel --prod

# Check deployment status
vercel ls

# View deployment logs
vercel logs <url>
```

### Environment Variables
```bash
# Add environment variable
vercel env add <KEY> <VALUE>

# List environment variables
vercel env ls
```

## Rollback Procedure

1. **Identify Issue**
   - Check error logs
   - Identify root cause

2. **Rollback Decision**
   - If critical: Rollback immediately
   - If minor: Fix forward

3. **Execute Rollback**
   ```bash
   # Rollback to previous deployment
   vercel rollback
   ```

4. **Verify Rollback**
   - Check URL accessible
   - Verify functionality
   - Monitor for errors

5. **Document**
   - Record rollback reason
   - Document recovery steps
   - Update status

## Deployment Report Template

```markdown
# Deployment Report

## Summary
- **URL**: [PRODUCTION_URL]
- **Status**: [SUCCESS/FAILED]
- **Date**: [DATE]

## Build
- **Duration**: [TIME]
- **Status**: [SUCCESS/FAILED]

## Environment
- **Variables**: [LIST]
- **Status**: [CONFIGURED/MISSING]

## Verification
- **URL Accessible**: [YES/NO]
- **Page Content**: [VERIFIED/FAILED]
- **Features Working**: [YES/NO]

## Rollback Plan
- **Previous Version**: [VERSION]
- **Recovery Steps**: [STEPS]
```

---

*Last Updated: 2026-06-16*