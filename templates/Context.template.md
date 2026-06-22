# Context Template

## Purpose

Define project context, constraints, and assumptions before architecture design begins.

## Required Inputs

- PRD.md
- Technical constraints
- Business constraints
- Timeline

## Required Outputs

- Context.md

## Sections

### 1. Project Overview

```markdown
# Context: [Project Name]

## Project Type
[Web Application / Mobile App / CLI Tool / Library]

## Tech Stack
- Framework: [Name]
- Language: [Name]
- Styling: [Name]
- State Management: [Name]
```

### 2. Dependencies

```markdown
## Dependencies

### Runtime Dependencies
| Package | Version | Purpose |
|---------|---------|---------|
| [Name] | [Version] | [Why needed] |

### Dev Dependencies
| Package | Version | Purpose |
|---------|---------|---------|
| [Name] | [Version] | [Why needed] |
```

### 3. Constraints

```markdown
## Constraints

### Technical Constraints
- [Constraint 1]
- [Constraint 2]

### Business Constraints
- [Constraint 1]
- [Constraint 2]

### Time Constraints
- [Constraint 1]
- [Constraint 2]
```

### 4. Key Decisions

```markdown
## Key Decisions

| Decision | Rationale | Date |
|----------|-----------|------|
| [Decision 1] | [Why] | [When] |
| [Decision 2] | [Why] | [When] |
```

### 5. Assumptions

```markdown
## Assumptions

1. [Assumption 1]
2. [Assumption 2]
3. [Assumption 3]
```

## Checklist

- [ ] Project type defined
- [ ] Tech stack documented
- [ ] Dependencies listed
- [ ] Constraints identified
- [ ] Key decisions recorded
- [ ] Assumptions listed
- [ ] Context complete enough for architecture

## Example

```markdown
# Context: AI Native Todo App

## Project Type
Web Application - AI Native Todo App

## Tech Stack
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **AI**: MiMo API (OpenAI compatible)

## Dependencies

### Runtime Dependencies
| Package | Version | Purpose |
|---------|---------|---------|
| next | 16.x | Framework |
| react | 18.x | UI library |
| zustand | 5.x | State management |
| openai | 6.x | AI integration |

### Dev Dependencies
| Package | Version | Purpose |
|---------|---------|---------|
| typescript | 5.x | Type checking |
| jest | 30.x | Testing |
| tailwindcss | 4.x | Styling |

## Constraints

### Technical Constraints
- No backend server (frontend only)
- Chrome compatibility primary
- LocalStorage for persistence

### Business Constraints
- No user authentication
- No cloud sync
- Single user only

### Time Constraints
- 2 hour development window
- Must deploy to production

## Key Decisions

| Decision | Rationale | Date |
|----------|-----------|------|
| Use Next.js App Router | Modern React patterns | 2026-06-16 |
| Use Zustand for state | Simple, lightweight | 2026-06-16 |
| Use MiMo API for AI | User provided API key | 2026-06-16 |
| Use LocalStorage | No backend required | 2026-06-16 |

## Assumptions

1. Users have stable internet connection (for AI API)
2. Users browser supports LocalStorage
3. MiMo API is available and responsive
4. Chrome is primary target browser
```

---

*Template Version: 1.0*
*Last Updated: 2026-06-16*