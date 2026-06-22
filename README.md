# AI-Product-OS

**AI-Product-OS** is an Agentic Software Development Framework and Meta-OS designed to guide AI agents (and human developers) through a highly structured, test-driven product development lifecycle.

## Overview

Unlike standard scaffolding tools, AI-Product-OS defines the **thinking process** and **execution rules** for AI Agents using the **CPEVO Methodology**:
- **C**ontext: Define requirements via PRDs and challenge them (Brainstorm & Grill Me).
- **P**lan: Break down tasks, create Architecture and Task Trees.
- **E**xecute: Write code strictly via Test-Driven Development (TDD).
- **V**erify: Validate features against requirements.
- **O**ptimize: Deploy, reflect, and capture lessons (Postmortem).

## Architecture

The OS is composed of several fundamental layers:
1. **Rules (`rules/`)**: Strict constraints the AI Agent must follow (e.g., no code before PRD).
2. **Templates (`templates/`)**: Standardized markdown formats for PRDs, Context, Architecture, Verification, and CI/CD Pipelines.
3. **Skills (`skills/`)**: SOPs (Standard Operating Procedures) defining how the Agent should execute tasks (e.g., scaffolding, dependency injection).
4. **Workflows (`workflows/`)**: Orchestration pipelines defining the lifecycle of specific product types (e.g., Website, SaaS, Android).
5. **Commands (`commands/`)**: User-facing slash commands (e.g., `/init-project`, `/deploy`) to trigger complex agent behaviors.

## Features

- **Agent-Native Governance**: Ensures LLMs don't skip planning or testing.
- **Automated Scaffolding**: Built-in scripts (`scripts/setup-project.js`) to autonomously inject Jest, ESLint, and TypeScript templates into new projects.
- **CI/CD Ready**: Includes GitHub Actions templates for automated testing, linting, and Vercel deployments.
- **Tech-Agnostic**: While currently rich in Next.js/React tooling, the core CPEVO methodology applies to Android, iOS, or Backend development.

## Getting Started

To use this OS with your AI Agent (e.g., Claude, Antigravity, or Cursor):

1. Clone this repository into your workspace.
2. Instruct your Agent to read `CLAUDE.md` and `RULES_INDEX.md`.
3. To start a new project, issue the command to your Agent:
   ```text
   /init-project name: my-new-app type: website
   ```
4. The Agent will guide you through requirements gathering, system architecture, and automatically scaffold the project environment in the `projects/` directory.

## Directory Structure

- `commands/`: Index of available user commands.
- `rules/`: Core governance constraints.
- `scripts/`: OS-level automation scripts (e.g., template injection).
- `skills/`: Agent capability definitions.
- `templates/`: Markdown and Configuration file templates.
- `workflows/`: Process orchestrations for different domains.
- `projects/`: The target directory where your initialized projects will live.

---
*Built for the next generation of AI-assisted Software Engineering.*
