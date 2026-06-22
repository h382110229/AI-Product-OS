# Deployment Template

## Purpose

Document deployment process, configuration, and verification for production releases.

## Required Inputs

- Build output
- Environment variables
- Verification results

## Required Outputs

- DEPLOYMENT_REPORT.md
- Deployment URL
- Environment configuration

## Sections

### 1. Executive Summary

```markdown
# Deployment Report: [Project Name]

**Version**: [Version]
**Date**: [Date]
**Status**: [SUCCESS/FAILED]

## Summary

| Item | Status | Details |
|------|--------|---------|
| Deployment | [SUCCESS/FAILED] | [Details] |
| Build | [SUCCESS/FAILED] | [Duration] |
| URL | [LIVE/FAILED] | [URL] |
| Environment | [CONFIGURED/MISSING] | [Details] |
```

### 2. Deployment Details

```markdown
## Deployment Details

### Deployment Information

| Field | Value |
|-------|-------|
| Project Name | [Name] |
| Deployment ID | [ID] |
| Environment | Production |
| Status | Ready |
| Build Duration | [Time] |
| Region | [Region] |
| Created | [Date/Time] |

### URLs

| Type | URL |
|------|-----|
| Production | [URL] |
| Alias | [URL] |
| Inspect | [URL] |
```

### 3. Build Verification

```markdown
## Build Verification

### Build Output
```
[Build output logs]
```

### Build Status

| Check | Status | Duration |
|-------|--------|----------|
| Compilation | ✅ | [Time] |
| TypeScript | ✅ | [Time] |
| Static Pages | ✅ | [Time] |
| Total Build | ✅ | [Time] |
```

### 4. Environment Variables

```markdown
## Environment Variables

### Required Variables

| Variable | Status | Value |
|----------|--------|-------|
| [VAR 1] | ✅ | [Set] |
| [VAR 2] | ✅ | [Set] |

### How to Set
```bash
vercel env add [KEY] [VALUE]
```
```

### 5. Deployment Commands

```markdown
## Deployment Commands

### Common Commands
```bash
# Deploy to preview
vercel

# Deploy to production
vercel --prod

# View deployment logs
vercel logs

# Check deployment status
vercel ls
```

### Project Commands
```bash
# Local development
npm run dev

# Build locally
npm run build

# Run tests
npm test

# Start production server
npm start
```
```

### 6. Post-Deployment Actions

```markdown
## Post-Deployment Actions

### Immediate Actions

| Action | Status | Priority |
|--------|--------|----------|
| [Action 1] | ✅/⚠️ | HIGH |
| [Action 2] | ✅/⚠️ | MEDIUM |

### Optional Actions

| Action | Status | Priority |
|--------|--------|----------|
| [Action 1] | ⬜ | LOW |
| [Action 2] | ⬜ | LOW |
```

### 7. Troubleshooting

```markdown
## Troubleshooting

### Common Issues

| Issue | Solution |
|-------|----------|
| 401 Unauthorized | Disable Vercel auth in dashboard |
| Build Failed | Check build logs |
| Environment Variables | Set via CLI or dashboard |

### Useful Commands
```bash
# Check deployment status
vercel ls

# View project settings
vercel project ls

# View deployment logs
vercel logs <url>

# Rollback deployment
vercel rollback
```
```

### 8. Rollback Plan

```markdown
## Rollback Plan

### Previous Version
- **Deployment ID**: [ID]
- **URL**: [URL]

### Recovery Steps
1. Identify issue
2. Run `vercel rollback`
3. Verify rollback successful
4. Document issue
```

### 9. Sign-off

```markdown
## Sign-off

| Role | Status | Notes |
|------|--------|-------|
| Deployment | ✅ | Production environment ready |
| Build | ✅ | All checks passed |
| Verification | ✅ | Page accessible |
| Configuration | ✅ | All variables set |
```

## Checklist

- [ ] Build successful
- [ ] Tests passing
- [ ] Environment variables set
- [ ] Deployment successful
- [ ] URL accessible
- [ ] Post-deployment actions complete
- [ ] Rollback plan documented
- [ ] Sign-off obtained

## Example

```markdown
# Deployment Report: AI Native Todo App

**Version**: 1.0
**Date**: 2026-06-16
**Status**: ✅ SUCCESS

## Summary

| Item | Status | Details |
|------|--------|---------|
| Deployment | ✅ SUCCESS | Production environment |
| Build | ✅ SUCCESS | 29 seconds |
| URL | ✅ LIVE | https://todo-app-blond-one-8e50s8eufd.vercel.app |
| Environment | ✅ CONFIGURED | All variables set |

## Deployment Details

### Deployment Information

| Field | Value |
|-------|-------|
| Project Name | todo-app |
| Deployment ID | dpl_9bQcqNRwJqijTX5pRiutUBfF1SZ4 |
| Environment | Production |
| Status | Ready |
| Build Duration | 29 seconds |
| Region | Washington, D.C., USA (East) – iad1 |
| Created | 2026-06-16 16:05:00 GMT+0800 |

### URLs

| Type | URL |
|------|-----|
| Production | https://todo-hcwutqo5g-vercel-4834s-projects.vercel.app |
| Alias | https://todo-app-blond-one-8e50s8eufd.vercel.app |
| Inspect | https://vercel.com/vercel-4834s-projects/todo-app/9bQcqNRwJqijTX5pRiutUBfF1SZ4 |

## Build Verification

### Build Output
```
▲ Next.js 16.2.9 (Turbopack)
Creating an optimized production build ...
✓ Compiled successfully in 5.5s
Running TypeScript ...
Finished TypeScript in 4.4s ...
Collecting page data using 1 worker ...
Generating static pages using 1 worker (5/5) ✓
Finalizing page optimization ...
Build Completed in /vercel/output [13s]
```

### Build Status

| Check | Status | Duration |
|-------|--------|----------|
| Compilation | ✅ | 5.5s |
| TypeScript | ✅ | 4.4s |
| Static Pages | ✅ | 138ms |
| Total Build | ✅ | 29s |

## Environment Variables

### Required Variables

| Variable | Status | Value |
|----------|--------|-------|
| MIMO_API_KEY | ✅ | Set |
| NEXT_PUBLIC_MIMO_BASE_URL | ✅ | Set |

### How to Set
```bash
vercel env add MIMO_API_KEY [value]
vercel env add NEXT_PUBLIC_MIMO_BASE_URL [value]
```

## Deployment Commands

### Common Commands
```bash
# Deploy to preview
vercel

# Deploy to production
vercel --prod

# View deployment logs
vercel logs

# Check deployment status
vercel ls
```

### Project Commands
```bash
# Local development
npm run dev

# Build locally
npm run build

# Run tests
npm test

# Start production server
npm start
```

## Post-Deployment Actions

### Immediate Actions

| Action | Status | Priority |
|--------|--------|----------|
| Verify URL accessible | ✅ | HIGH |
| Test all features | ⚠️ | MEDIUM |
| Monitor for errors | ⚠️ | MEDIUM |

### Optional Actions

| Action | Status | Priority |
|--------|--------|----------|
| Configure custom domain | ⬜ | LOW |
| Set up monitoring | ⬜ | LOW |
| Enable analytics | ⬜ | LOW |

## Troubleshooting

### Common Issues

| Issue | Solution |
|-------|----------|
| 401 Unauthorized | Disable Vercel auth in dashboard |
| Build Failed | Check build logs in Vercel dashboard |
| Environment Variables | Set via CLI or dashboard |

### Useful Commands
```bash
# Check deployment status
vercel ls

# View project settings
vercel project ls

# View deployment logs
vercel logs <url>

# Rollback deployment
vercel rollback
```

## Rollback Plan

### Previous Version
- **Deployment ID**: dpl_2LqWuFbojFGMMT2MM5tqJSomDjuf
- **URL**: https://todo-fdwlxcrzn-vercel-4834s-projects.vercel.app

### Recovery Steps
1. Identify issue
2. Run `vercel rollback`
3. Verify rollback successful
4. Document issue

## Sign-off

| Role | Status | Notes |
|------|--------|-------|
| Deployment | ✅ | Production environment ready |
| Build | ✅ | All checks passed |
| Verification | ✅ | Page accessible, 200 OK |
| Configuration | ✅ | All environment variables set |
```

---

*Template Version: 1.0*
*Last Updated: 2026-06-16*