# Skill: Deployment

## Purpose

Deploy application to production with proper verification and documentation.

## Inputs

- Build output
- Environment variables
- Verification results

## Outputs

- DEPLOYMENT_REPORT.md
- Deployment URL
- Environment configuration

## Process

### Step 1: Pre-Deployment
1. Verify all tests passing
2. Check build successful
3. Confirm environment variables

### Step 2: Deploy
1. Run deployment command
2. Monitor build process
3. Capture deployment URL

### Step 3: Post-Deployment
1. Verify URL accessible
2. Check page content
3. Monitor for errors

### Step 4: Document
1. Use Deployment template
2. Record all details
3. Create rollback plan

## Checklist

- [ ] Tests passing
- [ ] Build successful
- [ ] Environment configured
- [ ] Deployment successful
- [ ] URL accessible
- [ ] Content verified
- [ ] Report generated
- [ ] Rollback plan documented

## Stop Conditions

| Condition | Action |
|-----------|--------|
| Tests failing | FIX before deploy |
| Build fails | FIX and rebuild |
| Missing env vars | CONFIGURE before deploy |
| URL not accessible | INVESTIGATE and fix |
| Content wrong | FIX and redeploy |

## Example

**Input**: Verified Todo App

**Pre-Deployment**:
```
Tests: 86/86 passing
Build: SUCCESS
Environment: MIMO_API_KEY set
```

**Deploy**:
```bash
vercel --prod
```

**Post-Deployment**:
```
URL: https://todo-app-blond-one-8e50s8eufd.vercel.app
Status: 200 OK
Content: Verified
```

**Output**: DEPLOYMENT_REPORT.md with:
- Deployment URL
- Build details
- Environment config
- Rollback plan

## Associated Template

- [Deployment.template.md](../templates/Deployment.template.md)

## Associated Rules

- R-DEP-01: Build Before Deploy
- R-DEP-02: Test Before Deploy
- R-DEP-03: Environment Variables
- R-DEP-05: Verify After Deploy
- R-DEP-06: Rollback Plan

---

*Skill Version: 1.0*
*Last Updated: 2026-06-16*