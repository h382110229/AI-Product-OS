# Plan Template

## Purpose

Create structured implementation plan with milestones, tasks, and acceptance criteria.

## Required Inputs

- Context.md
- Architecture.md
- PRD.md

## Required Outputs

- Plan.md
- TaskTree.md

## Sections

### 1. Overview

```markdown
# Plan: [Project Name]

## Overview
[Brief description of implementation approach]

## Timeline
- Start: [Date]
- End: [Date]
- Duration: [Time]
```

### 2. Milestones

```markdown
## Milestones

### M1: [Milestone Name]
- **Duration**: [Time]
- **Deliverables**: [List]
- **Acceptance Criteria**: [List]

### M2: [Milestone Name]
- **Duration**: [Time]
- **Deliverables**: [List]
- **Acceptance Criteria**: [List]
```

### 3. Task Tree

```markdown
## Task Tree

### M1: [Milestone]

#### T1.1 [Task Name]
- [ ] [Subtask 1]
- [ ] [Subtask 2]
- **Dependencies**: [List]
- **Estimated**: [Time]
- **Status**: [Not Started / In Progress / Done]

#### T1.2 [Task Name]
- [ ] [Subtask 1]
- [ ] [Subtask 2]
- **Dependencies**: [List]
- **Estimated**: [Time]
- **Status**: [Not Started / In Progress / Done]
```

### 4. Dependencies

```markdown
## Dependencies

```
T1.1 → T1.2 → T2.1 → T2.2 → T3.1
```

| Task | Depends On | Reason |
|------|------------|--------|
| T1.2 | T1.1 | [Why] |
| T2.1 | T1.2 | [Why] |
```

### 5. Risks & Mitigations

```markdown
## Risks & Mitigations

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| [Risk 1] | [L/M/H] | [L/M/H] | [Strategy] |
| [Risk 2] | [L/M/H] | [L/M/H] | [Strategy] |
```

### 6. Acceptance Criteria

```markdown
## Acceptance Criteria

### M1 Acceptance
- [ ] [Criterion 1]
- [ ] [Criterion 2]

### M2 Acceptance
- [ ] [Criterion 1]
- [ ] [Criterion 2]
```

### 7. Summary

```markdown
## Summary

| Milestone | Tasks | Estimated Time |
|-----------|-------|----------------|
| M1 | [Count] | [Time] |
| M2 | [Count] | [Time] |
| **Total** | [Count] | [Time] |
```

## Checklist

- [ ] All milestones defined
- [ ] Tasks broken down sufficiently
- [ ] Dependencies identified
- [ ] Time estimates realistic
- [ ] Acceptance criteria measurable
- [ ] Risks identified
- [ ] Mitigations planned

## Example

```markdown
# Plan: AI Native Todo App

## Overview
Implement AI-powered todo application using TDD methodology across 5 milestones.

## Timeline
- Start: 2026-06-16
- End: 2026-06-16
- Duration: 2 hours

## Milestones

### M1: Project Setup
- **Duration**: 1 hour
- **Deliverables**: Next.js project, dependencies, directory structure
- **Acceptance Criteria**: Project builds successfully

### M2: Core Functionality
- **Duration**: 2.5 hours
- **Deliverables**: Task CRUD, state management, LocalStorage
- **Acceptance Criteria**: All core tests passing

### M3: UI Components
- **Duration**: 5.5 hours
- **Deliverables**: All UI components, responsive design, dark mode
- **Acceptance Criteria**: All component tests passing

### M4: AI Integration
- **Duration**: 6 hours
- **Deliverables**: AI service, natural language parsing, suggestions
- **Acceptance Criteria**: AI features working

### M5: Polish & Verify
- **Duration**: 5 hours
- **Deliverables**: Undo functionality, performance optimization, verification
- **Acceptance Criteria**: All tests passing, deployment successful

## Task Tree

### M1: Project Setup

#### T1.1 Initialize Project
- [x] Create Next.js 14 project
- [x] Configure TypeScript
- [x] Configure Tailwind CSS
- [x] Configure ESLint
- **Dependencies**: None
- **Estimated**: 30min
- **Status**: Done

#### T1.2 Directory Structure
- [x] Create src/app directory
- [x] Create src/components directory
- [x] Create src/hooks directory
- [x] Create src/services directory
- [x] Create src/store directory
- [x] Create src/utils directory
- **Dependencies**: T1.1
- **Estimated**: 15min
- **Status**: Done

#### T1.3 Install Dependencies
- [x] Install zustand
- [x] Install openai
- [x] Install uuid
- **Dependencies**: T1.1
- **Estimated**: 15min
- **Status**: Done

### M2: Core Functionality

#### T2.1 Data Model
- [x] Define Task interface
- [x] Define FilterState interface
- [x] Define SortOption type
- [x] Define StorageData interface
- **Dependencies**: T1.2
- **Estimated**: 30min
- **Status**: Done

#### T2.2 Zustand Store
- [x] Create todoStore.ts
- [x] Implement addTask
- [x] Implement updateTask
- [x] Implement deleteTask (soft delete)
- [x] Implement restoreTask
- [x] Implement setFilter
- [x] Implement setSortBy
- **Dependencies**: T2.1
- **Estimated**: 1h
- **Status**: Done

#### T2.3 LocalStorage Persistence
- [x] Implement saveToLocalStorage
- [x] Implement loadFromLocalStorage
- [x] Implement data version control
- **Dependencies**: T2.2
- **Estimated**: 45min
- **Status**: Done

#### T2.4 Validation Utilities
- [x] Implement task title validation
- [x] Implement special character handling
- [x] Implement debounce function
- **Dependencies**: T1.2
- **Estimated**: 30min
- **Status**: Done

## Dependencies

```
T1.1 → T1.2 → T2.1 → T2.2 → T2.3
T1.1 → T1.3
T1.2 → T2.4
```

| Task | Depends On | Reason |
|------|------------|--------|
| T1.2 | T1.1 | Need project to create directories |
| T1.3 | T1.1 | Need project to install dependencies |
| T2.1 | T1.2 | Need directories for type files |
| T2.2 | T2.1 | Need types for store implementation |
| T2.3 | T2.2 | Need store for persistence |
| T2.4 | T1.2 | Need directories for utility files |

## Risks & Mitigations

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| AI API unavailable | Medium | High | Fallback to manual input |
| LocalStorage limits | Low | Medium | 1000 task limit |
| Jest configuration issues | Medium | Medium | Pre-configured template |

## Acceptance Criteria

### M1 Acceptance
- [x] Project builds successfully
- [x] All dependencies installed
- [x] Directory structure complete

### M2 Acceptance
- [x] All core tests passing
- [x] LocalStorage persistence working
- [x] Validation utilities working

## Summary

| Milestone | Tasks | Estimated Time |
|-----------|-------|----------------|
| M1: Setup | 3 | 1h |
| M2: Core | 4 | 2.5h |
| M3: UI | 6 | 5.5h |
| M4: AI | 6 | 6h |
| M5: Polish | 4 | 5h |
| **Total** | **23** | **20h** |
```

---

*Template Version: 1.0*
*Last Updated: 2026-06-16*