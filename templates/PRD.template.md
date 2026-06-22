# PRD Template

## Purpose

Define product requirements, user needs, and success criteria before any development begins.

## Required Inputs

- User interviews or feedback
- Business objectives
- Market research
- Competitive analysis

## Required Outputs

- PRD.md
- QuestionList.md (if gaps found)

## Sections

### 1. Overview

```markdown
## Overview

[Product Name] is a [type of product] that [main purpose].

### Problem Statement
[What problem does this solve?]

### Target Users
[Who will use this?]

### Goals
[What does success look like?]
```

### 2. Requirements

```markdown
## Requirements

### Functional Requirements
- [ ] [Requirement 1]
- [ ] [Requirement 2]
- [ ] [Requirement 3]

### Non-Functional Requirements
- Performance: [metrics]
- Security: [requirements]
- Accessibility: [standards]
```

### 3. User Stories

```markdown
## User Stories

### Story 1: [Title]
**As a** [user type]
**I want to** [action]
**So that** [benefit]

**Acceptance Criteria:**
- [ ] [Criterion 1]
- [ ] [Criterion 2]
```

### 4. Scope

```markdown
## Scope

### In Scope
- [Feature 1]
- [Feature 2]

### Out of Scope
- [Feature 3]
- [Feature 4]
```

### 5. Success Criteria

```markdown
## Success Criteria

| Metric | Target | Measurement |
|--------|--------|-------------|
| [Metric 1] | [Target] | [How to measure] |
| [Metric 2] | [Target] | [How to measure] |
```

### 6. Risks

```markdown
## Risks

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| [Risk 1] | [L/M/H] | [L/M/H] | [Strategy] |
| [Risk 2] | [L/M/H] | [L/M/H] | [Strategy] |
```

## Checklist

- [ ] Problem clearly stated
- [ ] Users identified
- [ ] Goals measurable
- [ ] Requirements specific
- [ ] Scope defined
- [ ] Success criteria quantifiable
- [ ] Risks identified
- [ ] Mitigations planned

## Example

```markdown
# PRD: AI Native Todo App

## Overview

AI Native Todo App is a smart task management application that uses AI to help users organize their tasks efficiently.

### Problem Statement
Traditional todo apps require manual input and organization. Users spend too much time managing tasks instead of completing them.

### Target Users
- Individual users managing personal tasks
- Developers learning AI integration

### Goals
- Users can add tasks via natural language
- AI automatically categorizes and prioritizes tasks
- Tasks persist across sessions

## Requirements

### Functional Requirements
- [x] Add task via text input
- [x] Add task via natural language (AI)
- [x] Complete task
- [x] Delete task
- [x] Filter tasks by status
- [x] Sort tasks by time/priority
- [x] Auto-categorize tasks (AI)
- [x] Recommend priority (AI)

### Non-Functional Requirements
- Performance: < 2s response time
- Security: API keys protected
- Accessibility: WCAG 2.1 AA

## User Stories

### Story 1: Add Task via Natural Language
**As a** busy professional
**I want to** add tasks using natural language
**So that** I can quickly capture thoughts without formatting

**Acceptance Criteria:**
- [x] Input "明天下午3点开会" creates task with date
- [x] AI parses date, time, and priority
- [x] Task appears in list immediately

## Scope

### In Scope
- Task CRUD operations
- AI-powered features
- LocalStorage persistence
- Dark mode

### Out of Scope
- User authentication
- Cloud sync
- Multi-user collaboration

## Success Criteria

| Metric | Target | Measurement |
|--------|--------|-------------|
| Task completion rate | > 80% | User testing |
| AI accuracy | > 90% | Automated tests |
| Response time | < 2s | Performance tests |

## Risks

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| AI API downtime | Medium | High | Fallback to manual input |
| LocalStorage limits | Low | Medium | 1000 task limit |
| Browser compatibility | Low | Low | Chrome-first approach |
```

---

*Template Version: 1.0*
*Last Updated: 2026-06-16*