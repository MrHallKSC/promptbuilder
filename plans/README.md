# PromptBuilder: planning documents

PromptBuilder is a web app for teachers and students. It turns a few clicks into a well-structured AI prompt about the exact part of the exam specification they are working on. The user picks a year group and subject. The app then looks up the exam board and specification the school teaches for that year. The user picks a unit, topics and the kind of help they want (lesson plan, hinge questions, "test me", and so on). The app writes a prompt that opens in Microsoft Copilot, ChatGPT or Gemini.

The app does **not** call an AI itself. It builds prompts and hands them to the AI tool the user already has access to. That keeps it free to run, removes the need for API keys, and avoids storing any user data.

## Documents

| # | Document | What it covers |
|---|----------|----------------|
| 01 | [Product specification](01-product-specification.md) | Goals, users, functional and non-functional requirements, privacy and safeguarding, success measures, risks |
| 02 | [User journeys and screens](02-user-journeys-and-screens.md) | Step-by-step flows, screen wireframes, URL scheme, visual design |
| 03 | [Curriculum data](03-curriculum-data.md) | The year → board → specification map (from *Exams – boards and codes 2026*), the data model for units and topics, how specification content is sourced and checked |
| 04 | [Prompt tool catalogue](04-prompt-tool-catalogue.md) | Every teacher and student tool, its icon, options and prompt outline, shared prompt blocks, worked example prompts, quality rubric |
| 05 | [Technical architecture](05-technical-architecture.md) | Stack, repository layout, prompt engine, AI launchers, Docker on Unraid, Cloudflare, CI/CD, security, testing |
| 06 | [Build plan](06-build-plan.md) | Build stages, each one deployable and testable, with exit criteria, the parallel content track, the risk register and the backlog |
| 07 | [Open questions and decisions](07-open-questions-and-decisions.md) | Questions that need your answers, the default assumed for each, and a decision log |

## Reading order

1. Check **07**: §1 records the answers so far and how they were interpreted; §2 lists the questions still open, each with a default.
2. Skim **01** and **02** to check the product is what you want.
3. Check **04**: this is where the teaching value is, so add, remove or reorder tools here.
4. **06** is the build sequence. Stage 0 resolves the remaining unknowns before any real code is written.

## Status

| Item | Status |
|------|--------|
| Planning documents | Draft v0.4, 18 Dec 2026: your answers added, including hosting at `https://prompts.mrhall.dev` on hal. The remaining open questions in 07 §2 all have defaults and don't block Stages 0–1 |
| Code | Stage 1 (walking skeleton) deployed 18 Dec 2026 as v0.0.2. The live site is at `https://prompts.mrhall.dev` (`promptbuilder`, port 8095) and staging at `http://192.168.1.101:8094` (`promptbuilder-staging`). Both pass `scripts/check-container.sh`. Next: the Stage 0 launcher test on devices, using `https://prompts.mrhall.dev/spike/launchers.html` |
