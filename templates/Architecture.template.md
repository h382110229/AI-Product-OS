# Architecture Template

## Purpose

Define system architecture, component design, and technical decisions before development begins.

## Required Inputs

- Context.md
- PRD.md
- Technical constraints

## Required Outputs

- Architecture.md
- Component diagrams
- Decision log

## Sections

### 1. Overview

```markdown
# Architecture: [Project Name]

## Overview
[High-level system description]

## Architecture Style
[Monolith / Microservices / Serverless / etc.]
```

### 2. Components

```markdown
## Components

### [Component 1]
- **Purpose**: [What it does]
- **Location**: [File path]
- **Interfaces**: [What it exposes]
- **Dependencies**: [What it needs]

### [Component 2]
- **Purpose**: [What it does]
- **Location**: [File path]
- **Interfaces**: [What it exposes]
- **Dependencies**: [What it needs]
```

### 3. Data Flow

```markdown
## Data Flow

### [Flow 1]
```
User Input → Component A → Component B → Output
```

### [Flow 2]
```
Trigger → Service → Database → Response
```
```

### 4. Technology Stack

```markdown
## Technology Stack

| Layer | Technology | Rationale |
|-------|------------|-----------|
| Frontend | [Tech] | [Why] |
| Backend | [Tech] | [Why] |
| Database | [Tech] | [Why] |
| AI | [Tech] | [Why] |
```

### 5. Decision Log

```markdown
## Decision Log

| ID | Decision | Rationale | Date | Status |
|----|----------|-----------|------|--------|
| D-01 | [Decision] | [Why] | [When] | Approved |
| D-02 | [Decision] | [Why] | [When] | Pending |
```

### 6. File Structure

```markdown
## File Structure

```
src/
├── app/           # Pages and routes
├── components/    # UI components
├── hooks/         # Custom hooks
├── services/      # External services
├── store/         # State management
├── types/         # TypeScript types
└── utils/         # Utility functions
```
```

### 7. Security

```markdown
## Security

### API Keys
- [How API keys are protected]

### Data Validation
- [Input validation strategy]

### XSS Prevention
- [How XSS is prevented]
```

### 8. Performance

```markdown
## Performance

### Optimization Strategies
- [Strategy 1]
- [Strategy 2]

### Metrics
- [Metric 1]: [Target]
- [Metric 2]: [Target]
```

## Checklist

- [ ] All components identified
- [ ] Interfaces defined
- [ ] Data flow documented
- [ ] Technology justified
- [ ] Decisions logged
- [ ] File structure defined
- [ ] Security addressed
- [ ] Performance considered

## Example

```markdown
# Architecture: AI Native Todo App

## Overview
A client-side todo application with AI-powered features, using Next.js and MiMo API.

## Architecture Style
- Client-side SPA with API routes for AI services
- No backend database (LocalStorage only)

## Components

### TaskInput
- **Purpose**: Capture user input for new tasks
- **Location**: src/components/TaskInput.tsx
- **Interfaces**: onAdd(title: string)
- **Dependencies**: validateTaskTitle

### TaskList
- **Purpose**: Display and manage task list
- **Location**: src/components/TaskList.tsx
- **Interfaces**: tasks, onToggle, onDelete
- **Dependencies**: Task model

### TaskFilter
- **Purpose**: Filter and sort tasks
- **Location**: src/components/TaskFilter.tsx
- **Interfaces**: filter, sortBy, onFilterChange, onSortChange
- **Dependencies**: None

### AIService
- **Purpose**: Handle AI API calls
- **Location**: src/services/ai.ts
- **Interfaces**: parseNaturalLanguage, suggestTasks, categorizeTask, recommendPriority
- **Dependencies**: OpenAI SDK, MiMo API

### TodoStore
- **Purpose**: Manage application state
- **Location**: src/store/todoStore.ts
- **Interfaces**: tasks, addTask, updateTask, deleteTask, setFilter, setSortBy
- **Dependencies**: Zustand, LocalStorage

## Data Flow

### Add Task Flow
```
User Input → TaskInput → AIService (parse) → TodoStore → TaskList → UI Update
```

### Filter Flow
```
User Click → TaskFilter → TodoStore (setFilter) → TaskList (filtered) → UI Update
```

## Technology Stack

| Layer | Technology | Rationale |
|-------|------------|-----------|
| Framework | Next.js 14+ | Modern React, App Router |
| Language | TypeScript | Type safety |
| Styling | Tailwind CSS | Utility-first CSS |
| State | Zustand | Simple, lightweight |
| AI | MiMo API | User provided, OpenAI compatible |
| Storage | LocalStorage | No backend required |

## Decision Log

| ID | Decision | Rationale | Date | Status |
|----|----------|-----------|------|--------|
| D-01 | Use Next.js App Router | Modern React patterns | 2026-06-16 | Approved |
| D-02 | Use Zustand | Simple state management | 2026-06-16 | Approved |
| D-03 | Use API routes for AI | Protect API keys | 2026-06-16 | Approved |
| D-04 | Use LocalStorage | No backend needed | 2026-06-16 | Approved |

## File Structure

```
src/
├── app/
│   ├── api/ai/     # AI API route
│   ├── layout.tsx   # Root layout
│   └── page.tsx     # Main page
├── components/
│   ├── TaskInput.tsx
│   ├── TaskList.tsx
│   ├── TaskFilter.tsx
│   ├── ThemeToggle.tsx
│   ├── ExportImport.tsx
│   ├── AISuggestion.tsx
│   └── UndoToast.tsx
├── hooks/
│   └── useAI.ts
├── services/
│   └── ai.ts
├── store/
│   └── todoStore.ts
├── types/
│   └── task.ts
└── utils/
    ├── storage.ts
    └── validation.ts
```

## Security

### API Keys
- MiMo API key stored in environment variables
- API calls routed through Next.js API routes
- No client-side API key exposure

### Data Validation
- Input validation on task title (1000 char limit)
- HTML escaping for XSS prevention
- Type checking with TypeScript

## Performance

### Optimization Strategies
- useMemo for filtered tasks
- useCallback for event handlers
- Debounced saves (300ms)
- Lazy loading for AI features

### Metrics
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3s
- API Response: < 2s
```

---

*Template Version: 1.0*
*Last Updated: 2026-06-16*