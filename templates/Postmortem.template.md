# Postmortem Template

## Purpose

Capture lessons learned, identify improvements, and document experience for future reference.

## Required Inputs

- Project completion
- Test results
- Deployment logs
- Team feedback

## Required Outputs

- POSTMORTEM.md
- Lessons learned
- Improvement recommendations

## Sections

### 1. Executive Summary

```markdown
# POSTMORTEM: [Project Name]

**Project**: [Name]
**Duration**: [Time]
**Date**: [Date]
**Status**: [Complete/Incomplete]

## Summary
[Brief project overview and outcomes]

## Key Metrics
- [Metric 1]: [Value]
- [Metric 2]: [Value]
- [Metric 3]: [Value]
```

### 2. What Worked Well

```markdown
## What Worked Well ✅

### 1. [Success 1]
- **Description**: [What happened]
- **Impact**: [Why it mattered]
- **Repeatable**: [Yes/No]

### 2. [Success 2]
- **Description**: [What happened]
- **Impact**: [Why it mattered]
- **Repeatable**: [Yes/No]
```

### 3. What Wasted Time

```markdown
## What Wasted Time ❌

### 1. [Issue 1]
- **Description**: [What happened]
- **Time Lost**: [Duration]
- **Root Cause**: [Why it happened]
- **Solution**: [How to avoid]

### 2. [Issue 2]
- **Description**: [What happened]
- **Time Lost**: [Duration]
- **Root Cause**: [Why it happened]
- **Solution**: [How to avoid]
```

### 4. Prompts to Template

```markdown
## Prompts to Template 📝

### 1. [Prompt 1]
```
[Template text]
```

### 2. [Prompt 2]
```
[Template text]
```
```

### 5. Documents to Auto-Generate

```markdown
## Documents to Auto-Generate 📄

### 1. [Document 1]
- **Trigger**: [When to generate]
- **Content**: [What to include]
- **Format**: [Template/format]

### 2. [Document 2]
- **Trigger**: [When to generate]
- **Content**: [What to include]
- **Format**: [Template/format]
```

### 6. Skills to Upgrade

```markdown
## Skills to Upgrade 🔄

### 1. [Skill 1]
- **Current**: [Current capability]
- **Upgrade**: [What to add]
- **Priority**: [High/Medium/Low]

### 2. [Skill 2]
- **Current**: [Current capability]
- **Upgrade**: [What to add]
- **Priority**: [High/Medium/Low]
```

### 7. New Skills Needed

```markdown
## New Skills Needed 🆕

### 1. [Skill 1]
- **Purpose**: [What it does]
- **Features**: [Key features]
- **Priority**: [High/Medium/Low]

### 2. [Skill 2]
- **Purpose**: [What it does]
- **Features**: [Key features]
- **Priority**: [High/Medium/Low]
```

### 8. Process Improvements

```markdown
## Process Improvements 📈

### 1. [Improvement 1]
- **Current**: [Current process]
- **Proposed**: [New process]
- **Benefit**: [Why better]

### 2. [Improvement 2]
- **Current**: [Current process]
- **Proposed**: [New process]
- **Benefit**: [Why better]
```

### 9. Time Breakdown

```markdown
## Time Breakdown ⏱️

| Phase | Duration | Percentage |
|-------|----------|------------|
| Planning | [Time] | [%] |
| Setup | [Time] | [%] |
| Development | [Time] | [%] |
| Testing | [Time] | [%] |
| Deployment | [Time] | [%] |
| **Total** | [Time] | **100%** |
```

### 10. Key Takeaways

```markdown
## Key Takeaways 💡

### 1. [Lesson 1]
- **Context**: [When/where]
- **Learning**: [What was learned]
- **Application**: [How to apply]

### 2. [Lesson 2]
- **Context**: [When/where]
- **Learning**: [What was learned]
- **Application**: [How to apply]
```

### 11. Recommendations

```markdown
## Recommendations 🚀

### For This Project
1. [Recommendation 1]
2. [Recommendation 2]

### For Future Projects
1. [Recommendation 1]
2. [Recommendation 2]

### For Team
1. [Recommendation 1]
2. [Recommendation 2]
```

### 12. Conclusion

```markdown
## Conclusion

[Final summary and next steps]

**Next Steps**:
1. [Step 1]
2. [Step 2]
3. [Step 3]
```

## Checklist

- [ ] What worked well documented
- [ ] What wasted time documented
- [ ] Prompts templated
- [ ] Auto-generate documents identified
- [ ] Skills to upgrade identified
- [ ] New skills identified
- [ ] Process improvements proposed
- [ ] Time breakdown calculated
- [ ] Key takeaways recorded
- [ ] Recommendations provided
- [ ] Conclusion written

## Example

```markdown
# POSTMORTEM: AI Native Todo App

**Project**: AI Native Todo App
**Duration**: ~2 hours
**Date**: 2026-06-16
**Status**: ✅ Complete

## Summary
Successfully built and deployed an AI-powered Todo application using Next.js, Tailwind CSS, and MiMo API. The project followed TDD methodology and CPEVO workflow.

## Key Metrics
- Tests: 86 passing
- Build Time: 29 seconds
- Deployment: Successful

## What Worked Well ✅

### 1. TDD Methodology
- **Description**: Test-first approach caught bugs early
- **Impact**: 86 tests provided confidence for refactoring
- **Repeatable**: Yes

### 2. CPEVO Workflow
- **Description**: Structured approach prevented scope creep
- **Impact**: Clear milestones kept progress visible
- **Repeatable**: Yes

### 3. Skill-Based Development
- **Description**: Using specialized skills for each phase
- **Impact**: Consistent quality across phases
- **Repeatable**: Yes

## What Wasted Time ❌

### 1. Jest Configuration
- **Description**: Multiple iterations to configure Jest with TypeScript
- **Time Lost**: ~20 minutes
- **Root Cause**: No pre-configured template
- **Solution**: Create Jest template

### 2. Module Path Issues
- **Description**: `@/` path alias not working in tests
- **Time Lost**: ~15 minutes
- **Root Cause**: Missing moduleNameMapper
- **Solution**: Standardize jest.config

### 3. Client-Side API Key
- **Description**: Environment variables not accessible client-side
- **Time Lost**: ~15 minutes
- **Root Cause**: Security model not understood
- **Solution**: Use API routes for sensitive operations

## Prompts to Template 📝

### 1. Brainstorming Prompt
```
Explore requirements for [PROJECT_NAME]:

Target: [GOAL]
Requirements: [LIST]
Output: Problem, Goals, Users, Scenarios
```

### 2. Planning Prompt
```
Create implementation plan for [PROJECT_NAME]:

Based on: PRD.md, Context.md, Architecture.md
Output: TaskTree.md with milestones and acceptance criteria
```

## Documents to Auto-Generate 📄

### 1. Context.md
- **Trigger**: After PRD creation
- **Content**: Project type, tech stack, dependencies, constraints
- **Format**: Context.template.md

### 2. Architecture.md
- **Trigger**: After Context.md
- **Content**: System diagram, components, data flow
- **Format**: Architecture.template.md

## Skills to Upgrade 🔄

### 1. compose:brainstorm
- **Current**: Basic requirement exploration
- **Upgrade**: Add structured templates, auto-generate PRD
- **Priority**: High

### 2. compose:planning
- **Current**: Create task tree
- **Upgrade**: Auto-generate from PRD, dependency visualization
- **Priority**: High

## New Skills Needed 🆕

### 1. compose:design-system
- **Purpose**: Create consistent UI components
- **Features**: Component library, theme configuration
- **Priority**: Medium

### 2. compose:ai-integration
- **Purpose**: Integrate AI services
- **Features**: API route generation, error handling
- **Priority**: Medium

## Process Improvements 📈

### 1. Pre-Configured Templates
- **Current**: Manual setup each project
- **Proposed**: Pre-configured project templates
- **Benefit**: Save 30+ minutes per project

### 2. Quality Gates
- **Current**: Manual verification
- **Proposed**: Automated quality checks
- **Benefit**: Consistent quality

## Time Breakdown ⏱️

| Phase | Duration | Percentage |
|-------|----------|------------|
| Planning | 20 min | 17% |
| Setup | 15 min | 13% |
| Core Development | 30 min | 25% |
| UI Development | 25 min | 21% |
| Testing & Fixing | 15 min | 13% |
| Deployment | 15 min | 13% |
| **Total** | **120 min** | **100%** |

## Key Takeaways 💡

### 1. Start with Templates
- **Context**: Every project needs setup
- **Learning**: Pre-configured templates save 30+ minutes
- **Application**: Create template library

### 2. Test Early, Test Often
- **Context**: TDD methodology
- **Learning**: 86 tests provide confidence
- **Application**: Always use TDD

## Recommendations 🚀

### For This Project
1. Create template library
2. Document best practices
3. Plan v2 release

### For Future Projects
1. Use pre-configured templates
2. Follow TDD methodology
3. Document as you go

### For Team
1. Share knowledge base
2. Review postmortems
3. Continuously improve

## Conclusion

The AI Native Todo App project was successful, achieving all goals within 2 hours. Key improvements for v2 include template library, skill upgrades, and process automation.

**Next Steps**:
1. Create template library
2. Upgrade existing skills
3. Document best practices
4. Plan v2 release
```

---

*Template Version: 1.0*
*Last Updated: 2026-06-16*