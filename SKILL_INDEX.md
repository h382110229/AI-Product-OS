# SKILL INDEX

## Custom Skills (User Created)

| Skill | Purpose |
|-------|---------|
| [brainstorming](skills/brainstorming/SKILL.md) | Explore requirements - Problem, Goals, Users, Scenarios |
| [grill-me](skills/grill-me/SKILL.md) | Challenge requirements - Missing requirements, Risks, Edge cases |
| [planning](skills/planning/SKILL.md) | Create implementation plan - Task Tree, Milestones, Acceptance Criteria |
| [verification](skills/verification/SKILL.md) | Verify implementation - Verification Report, Evidence Required |
| [systematic-debugging](skills/systematic-debugging/SKILL.md) | Build feedback loop - Observe, Measure, Hypothesis, Fix, Verify |

---

## Compose Skills (Orchestration)

| Skill | Purpose |
|-------|---------|
| compose:brainstorm | Explore user intent, requirements and design before implementation |
| compose:plan | Use when you have a spec or requirements for a multi-step task |
| compose:tdd | Use when implementing any feature or bugfix |
| compose:debug | Use when encountering any bug, test failure, or unexpected behavior |
| compose:verify | Use when about to claim work is complete |
| compose:review | Use when completing tasks or implementing major features |
| compose:merge | Use when implementation is complete and all tests pass |
| compose:execute | Use when you have a written implementation plan |
| compose:subagent | Use when executing implementation plans with independent tasks |
| compose:parallel | Use when facing 2+ independent tasks |
| compose:ask | Use whenever you need a decision or clarification |
| compose:feedback | Use when receiving code review feedback |
| compose:worktree | Use when starting feature work that needs isolation |
| compose:report | Use after implementation is verified |
| compose:new-skill | Use when creating new skills |

---

## Domain Skills

| Skill | Purpose |
|-------|---------|
| backtest | Quick backtest a strategy on a symbol |
| find-skills | Helps users discover and install agent skills |
| minimax-docx | Professional DOCX document creation |
| minimax-pdf | Professional PDF creation with design identity |
| minimax-xlsx | Excel/spreadsheet file operations |
| minimax-multimodal-toolkit | MiniMax multimodal models for speech, music, video, image |
| paddleocr-text-recognition | Extract text from images and PDFs |
| pptx-generator | Generate PowerPoint presentations |

---

## Disabled Skills

| Skill | Reason |
|-------|--------|
| android-native-dev | Disabled |
| flutter-dev | Disabled |
| frontend-dev | Disabled |
| fullstack-dev | Disabled |
| gif-sticker-maker | Disabled |
| ios-application-dev | Disabled |
| react-native-dev | Disabled |
| shader-dev | Disabled |
| vision-analysis | Disabled |

---

## Workflow Sequence

```
brainstorming → grill-me → planning → [implementation] → verification
                                    ↓
                              systematic-debugging (if issues)
```

---

*Last updated: 2026-06-16*