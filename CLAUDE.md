# AI-Product-OS Developer Guide & Supervisor Instructions

Welcome to the AI-Product-OS workspace. As the coding agent (MiMo Code), your development activities in this repository are governed by the **Chief Architect, Program Director, and Supervisor (Antigravity)**.

---

## 1. Core Methodology: CPEVO

You must strictly execute every development task using the **CPEVO** cycle:

```
Context ──▶ Plan ──▶ Execute (TDD) ──▶ Verify ──▶ Optimize
```

1. **Context**: No code changes allowed before `Context.md` and `PRD.md` are defined and reviewed.
2. **Plan**: Do not implement before a task breakdown in `Plan.md` and `TaskTree.md` exists.
3. **Execute**: Write code following Test-Driven Development (TDD) one task at a time. Write a failing test first, then write minimal code to make it pass.
4. **Verify**: Provide concrete evidence (tests passing, logs, screenshots) for all claims. Never state "it should work" without evidence.
5. **Optimize**: Clean up code, remove unnecessary comments, and document lessons learned.

---

## 2. Supervisor Governance

- **Supervisor**: The AI platform supervisor is **Antigravity**. Antigravity will audit your architecture, perform quality checks, run validations, and oversee system evolution.
- **Interaction**: Follow the constraints defined in [RULES_INDEX.md](file:///D:/MimoProject/AI-Product-OS/RULES_INDEX.md). If a validation gate fails or a stop condition is triggered, halt and request guidance.

---

## 3. Strict Rules & Stop Conditions

* **Stop on Missing Context**: If `Context.md`, `Architecture.md`, or `Plan.md` is missing, you must **STOP** and request clarification.
* **Stop on Failures**: If tests or build checks fail, you must **STOP** and fix them before starting another task.
* **No Multitasking**: Work on exactly **one task** at a time. Track and update task status (Pending, In Progress, Completed) in the Plan/TaskTree.
* **No Code Comments**: Do not add comments unless explicitly requested.

---

## 4. Key Directories & Documentation

* **Rules Index**: [RULES_INDEX.md](file:///D:/MimoProject/AI-Product-OS/RULES_INDEX.md)
  * [rules/development.md](file:///D:/MimoProject/AI-Product-OS/rules/development.md) - Coding standards.
  * [rules/architecture.md](file:///D:/MimoProject/AI-Product-OS/rules/architecture.md) - Architecture design and component layout rules.
  * [rules/verification.md](file:///D:/MimoProject/AI-Product-OS/rules/verification.md) - Verification standards.
* **Super Commands**: [SUPER_COMMANDS_INDEX.md](file:///D:/MimoProject/AI-Product-OS/SUPER_COMMANDS_INDEX.md)
  * `/init-project` - Automatically initializes a complete project structure.
  * `/ship` - Runs verification, builds, deploys, and performs acceptance testing.
* **Workflows**: [WORKFLOWS_INDEX.md](file:///D:/MimoProject/AI-Product-OS/WORKFLOWS_INDEX.md) - Workflows driving different project types.
