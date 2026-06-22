# Templates Index

**Project**: AI-Product-OS  
**Version**: 1.0  
**Last Updated**: 2026-06-16

---

## Overview

This document provides an index of all templates for the AI-Product-OS development process.

## Template List

| Template | File | Purpose | Layer |
|----------|------|---------|-------|
| PRD | [PRD.template.md](templates/PRD.template.md) | Product requirements | Context |
| Context | [Context.template.md](templates/Context.template.md) | Project context | Context |
| Architecture | [Architecture.template.md](templates/Architecture.template.md) | System architecture | Architecture |
| Plan | [Plan.template.md](templates/Plan.template.md) | Implementation plan | Development |
| Verification | [Verification.template.md](templates/Verification.template.md) | Verification report | Verification |
| Deployment | [Deployment.template.md](templates/Deployment.template.md) | Deployment report | Deployment |
| Acceptance | [Acceptance.template.md](templates/Acceptance.template.md) | Acceptance test report | Acceptance |
| Postmortem | [Postmortem.template.md](templates/Postmortem.template.md) | Lessons learned | Memory |
| Jest Config | [jest.config.template.ts](templates/jest.config.template.ts) | Pre-configured Jest testing | Development |
| TSConfig | [tsconfig.template.json](templates/tsconfig.template.json) | Pre-configured TypeScript | Development |
| ESLint Config | [eslint.config.template.mjs](templates/eslint.config.template.mjs) | Pre-configured flat ESLint | Development |

---

## Template Details

### PRD.template.md

**Purpose**: Define product requirements, user needs, and success criteria.

**Required Inputs**:
- User interviews or feedback
- Business objectives
- Market research

**Required Outputs**:
- PRD.md
- QuestionList.md (if gaps found)

**Sections**:
1. Overview
2. Requirements
3. User Stories
4. Scope
5. Success Criteria
6. Risks

---

### Context.template.md

**Purpose**: Define project context, constraints, and assumptions.

**Required Inputs**:
- PRD.md
- Technical constraints
- Business constraints

**Required Outputs**:
- Context.md

**Sections**:
1. Project Overview
2. Dependencies
3. Constraints
4. Key Decisions
5. Assumptions

---

### Architecture.template.md

**Purpose**: Define system architecture, component design, and technical decisions.

**Required Inputs**:
- Context.md
- PRD.md
- Technical constraints

**Required Outputs**:
- Architecture.md
- Component diagrams
- Decision log

**Sections**:
1. Overview
2. Components
3. Data Flow
4. Technology Stack
5. Decision Log
6. File Structure
7. Security
8. Performance

---

### Plan.template.md

**Purpose**: Create structured implementation plan with milestones and tasks.

**Required Inputs**:
- Context.md
- Architecture.md
- PRD.md

**Required Outputs**:
- Plan.md
- TaskTree.md

**Sections**:
1. Overview
2. Milestones
3. Task Tree
4. Dependencies
5. Risks & Mitigations
6. Acceptance Criteria
7. Summary

---

### Verification.template.md

**Purpose**: Verify implementation completeness with evidence.

**Required Inputs**:
- Implementation code
- Test results
- Build output

**Required Outputs**:
- Verification.md
- Test evidence
- Build evidence

**Sections**:
1. Executive Summary
2. Engineering Verification
3. User Verification
4. Deployment Verification
5. Risk Assessment
6. Production Readiness
7. Go / No-Go Decision
8. Sign-off

---

### Deployment.template.md

**Purpose**: Document deployment process, configuration, and verification.

**Required Inputs**:
- Build output
- Environment variables
- Verification results

**Required Outputs**:
- DEPLOYMENT_REPORT.md
- Deployment URL

**Sections**:
1. Executive Summary
2. Deployment Details
3. Build Verification
4. Environment Variables
5. Deployment Commands
6. Post-Deployment Actions
7. Troubleshooting
8. Rollback Plan
9. Sign-off

---

### Acceptance.template.md

**Purpose**: Define acceptance criteria, test scenarios, and verification evidence.

**Required Inputs**:
- PRD.md
- Verification.md
- Deployment URL

**Required Outputs**:
- ACCEPTANCE_REPORT.md
- Screenshots
- Test evidence

**Sections**:
1. Executive Summary
2. Test Environment
3. Acceptance Scenarios
4. Feature Verification
5. Evidence Summary
6. Screenshots
7. Issues Found
8. Recommendations
9. Sign-off

---

### Postmortem.template.md

**Purpose**: Capture lessons learned, identify improvements, and document experience.

**Required Inputs**:
- Project completion
- Test results
- Deployment logs

**Required Outputs**:
- POSTMORTEM.md
- Lessons learned
- Improvement recommendations

**Sections**:
1. Executive Summary
2. What Worked Well
3. What Wasted Time
4. Prompts to Template
5. Documents to Auto-Generate
6. Skills to Upgrade
7. New Skills Needed
8. Process Improvements
9. Time Breakdown
10. Key Takeaways
11. Recommendations
12. Conclusion

---

### jest.config.template.ts

**Purpose**: Provide a pre-configured Jest test environment with TypeScript, ESM, path mapping, and mock configurations.

**Required Inputs**:
- None

**Required Outputs**:
- jest.config.ts

---

### tsconfig.template.json

**Purpose**: Provide a pre-configured TSConfig optimized for Next.js/React and path mappings.

**Required Inputs**:
- None

**Required Outputs**:
- tsconfig.json

---

### eslint.config.template.mjs

**Purpose**: Provide a pre-configured Flat ESLint rule configuration optimized for Next.js Web Vitals and React development.

**Required Inputs**:
- None

**Required Outputs**:
- eslint.config.mjs

---

## Input/Output Relationships

```
PRD.template.md
    │
    ▼
Context.template.md
    │
    ▼
Architecture.template.md
    │
    ▼
Plan.template.md
    │
    ▼
[Development]
    │
    ▼
Verification.template.md
    │
    ▼
Deployment.template.md
    │
    ▼
Acceptance.template.md
    │
    ▼
Postmortem.template.md
```

---

## Workflow Position

### Layer 1: Context
- **Templates**: PRD, Context
- **Purpose**: Define requirements and project context
- **Output**: PRD.md, Context.md

### Layer 2: Architecture
- **Templates**: Architecture
- **Purpose**: Define system design
- **Output**: Architecture.md

### Layer 3: Development
- **Templates**: Plan
- **Purpose**: Plan implementation
- **Output**: Plan.md, TaskTree.md

### Layer 4: Verification
- **Templates**: Verification
- **Purpose**: Verify implementation
- **Output**: Verification.md

### Layer 5: Deployment
- **Templates**: Deployment
- **Purpose**: Document deployment
- **Output**: DEPLOYMENT_REPORT.md

### Layer 6: Acceptance
- **Templates**: Acceptance
- **Purpose**: Validate features
- **Output**: ACCEPTANCE_REPORT.md

### Layer 7: Memory
- **Templates**: Postmortem
- **Purpose**: Capture lessons
- **Output**: POSTMORTEM.md

---

## Usage Guide

### For New Projects
1. Start with PRD.template.md
2. Complete Context.template.md
3. Complete Architecture.template.md
4. Complete Plan.template.md
5. Implement features
6. Complete Verification.template.md
7. Complete Deployment.template.md
8. Complete Acceptance.template.md
9. Complete Postmortem.template.md

### For Existing Projects
1. Identify current phase
2. Use appropriate template
3. Complete all sections
4. Generate required outputs
5. Move to next phase

---

## Template Structure

Each template includes:

1. **Purpose**: Why this template exists
2. **Required Inputs**: What's needed before starting
3. **Required Outputs**: What must be produced
4. **Sections**: Detailed structure
5. **Checklist**: Quality verification
6. **Example**: Real-world example

---

## Updates

To update templates:
1. Edit specific template file
2. Update this index
3. Notify team
4. Update automation if needed

---

*Generated: 2026-06-16*