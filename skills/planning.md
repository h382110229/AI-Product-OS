# Skill: Planning

## Purpose

Create structured implementation plan with milestones, tasks, and dependencies.

## Inputs

- PRD.md
- Context.md
- Architecture.md

## Outputs

- Plan.md
- TaskTree.md

## Process

### Step 1: Review Context
1. Read Context.md
2. Understand constraints
3. Note dependencies

### Step 2: Review Architecture
1. Read Architecture.md
2. Identify components
3. Understand data flow

### Step 3: Define Milestones
1. Group related features
2. Set milestone goals
3. Define acceptance criteria

### Step 4: Break Down Tasks
1. Create task hierarchy
2. Identify dependencies
3. Estimate time

### Step 5: Document Plan
1. Use Plan template
2. Include milestones
3. Include task tree
4. Include dependencies

## Checklist

- [ ] Context reviewed
- [ ] Architecture reviewed
- [ ] Milestones defined
- [ ] Tasks broken down
- [ ] Dependencies identified
- [ ] Time estimated
- [ ] Acceptance criteria set

## Stop Conditions

| Condition | Action |
|-----------|--------|
| No Context.md | STOP, complete context first |
| No Architecture.md | STOP, complete architecture first |
| Unclear milestones | CLARIFY milestone goals |
| Missing dependencies | IDENTIFY all dependencies |
| Unrealistic estimates | REVISE time estimates |

## Example

**Input**: Context.md + Architecture.md for Todo App

**Process**:
1. Milestone 1: Project Setup (1h)
   - T1.1: Initialize project
   - T1.2: Create directories
   - T1.3: Install dependencies

2. Milestone 2: Core Functionality (2.5h)
   - T2.1: Data model
   - T2.2: Zustand store
   - T2.3: LocalStorage
   - T2.4: Validation

3. Milestone 3: UI Components (5.5h)
   - T3.1: Layout
   - T3.2: Task input
   - T3.3: Task list
   - T3.4: Filters
   - T3.5: Theme toggle
   - T3.6: Export/Import

**Output**: Plan.md + TaskTree.md

## Associated Template

- [Plan.template.md](../templates/Plan.template.md)

## Associated Rules

- R-DEV-01: Context Before Code
- R-DEV-02: Plan Before Implementation
- R-ARCH-01: Context Before Architecture

---

*Skill Version: 1.0*
*Last Updated: 2026-06-16*