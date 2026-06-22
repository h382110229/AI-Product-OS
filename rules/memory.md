# Memory Rules

## Purpose

Ensure experience沉淀 (accumulation) and reuse across projects through systematic knowledge management.

## Rules

### R-MEM-01: Capture Lessons Learned
- **Rule**: Document lessons after each project phase
- **Validation**: Lessons documented in POSTMORTEM.md
- **Stop Condition**: No lessons captured → CAPTURE before moving on

### R-MEM-02: Pattern Recognition
- **Rule**: Identify reusable patterns from successful implementations
- **Validation**: Patterns documented
- **Stop Condition**: No pattern documentation → DOCUMENT patterns

### R-MEM-03: Anti-Pattern Cataloging
- **Rule**: Document anti-patterns and failures
- **Validation**: Anti-patterns documented
- **Stop Condition**: Repeated mistake → CATALOG anti-pattern

### R-MEM-04: Template Creation
- **Rule**: Create templates for recurring tasks
- **Validation**: Templates exist
- **Stop Condition**: Recurring task without template → CREATE template

### R-MEM-05: Knowledge Sharing
- **Rule**: Share knowledge across team/projects
- **Validation**: Knowledge base accessible
- **Stop Condition**: Knowledge siloed → SHARE knowledge

### R-MEM-06: Regular Review
- **Rule**: Review and update memory periodically
- **Validation**: Review schedule exists
- **Stop Condition**: Stale knowledge → REVIEW and update

### R-MEM-07: Searchability
- **Rule**: Make knowledge searchable and discoverable
- **Validation**: Search mechanism exists
- **Stop Condition**: Knowledge buried → IMPROVE searchability

### R-MEM-08: Version Control
- **Rule**: Version control all documentation
- **Validation**: Git history exists
- **Stop Condition**: No version control → SETUP version control

## Required Outputs

### POSTMORTEM.md Structure
```markdown
# POSTMORTEM: [Project Name]

## Summary
[Project overview and outcomes]

## What Worked Well
1. [Success 1]
2. [Success 2]

## What Wasted Time
1. [Issue 1]
2. [Issue 2]

## Prompts to Template
1. [Prompt 1]
2. [Prompt 2]

## Documents to Auto-Generate
1. [Document 1]
2. [Document 2]

## Skills to Upgrade
1. [Skill 1]
2. [Skill 2]

## Key Takeaways
1. [Lesson 1]
2. [Lesson 2]

## Recommendations
1. [Recommendation 1]
2. [Recommendation 2]
```

### Pattern Template
```markdown
# Pattern: [Name]

## Context
[When does this pattern apply?]

## Problem
[What problem does it solve?]

## Solution
[How to implement?]

## Examples
[Code/config examples]

## Benefits
[Why use this pattern?]

## Drawbacks
[What are the trade-offs?]

## Related Patterns
[Links to related patterns]
```

### Anti-Pattern Template
```markdown
# Anti-Pattern: [Name]

## Context
[When does this anti-pattern occur?]

## Problem
[What goes wrong?]

## Symptoms
[How to recognize it?]

## Root Cause
[Why does it happen?]

## Solution
[How to fix/avoid?]

## Examples
[Real-world examples]

## Lessons Learned
[What we learned]
```

## Stop Conditions

| Condition | Action |
|-----------|--------|
| No lessons captured | CAPTURE before moving on |
| No pattern documentation | DOCUMENT patterns |
| Repeated mistake | CATALOG anti-pattern |
| Recurring task without template | CREATE template |
| Knowledge siloed | SHARE knowledge |
| Stale knowledge | REVIEW and update |
| Knowledge buried | IMPROVE searchability |
| No version control | SETUP version control |

## Memory Quality Matrix

| Quality | Indicator | Status |
|---------|-----------|--------|
| Searchable | Easy to find | Required |
| Accessible | Available to all | Required |
| Current | Up-to-date | Required |
| Actionable | Can be applied | Required |
| Versioned | History tracked | Required |

## Knowledge Lifecycle

```
Capture → Organize → Store → Retrieve → Apply → Update
   ↓         ↓         ↓         ↓         ↓        ↓
Document  Categorize  Save    Search    Use    Review
```

## Integration Points

### Input
- Project experiences
- Successes and failures
- Team feedback
- Metrics and data

### Output
- POSTMORTEM.md
- Pattern library
- Anti-pattern catalog
- Templates
- Best practices

### Dependencies
- All previous layers (Context, Architecture, Development, Verification, Deployment, Acceptance)

### Dependents
- Future projects
- Team knowledge base
- Skill improvements

## Memory Organization

```
memory/
├── patterns/           # Reusable patterns
├── anti-patterns/      # What to avoid
├── templates/          # Reusable templates
├── postmortems/        # Project retrospectives
├── best-practices/     # Proven approaches
└── lessons/            # Key learnings
```

---

*Last Updated: 2026-06-16*