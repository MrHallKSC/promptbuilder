# 07: Open questions and decision log

## 1. Answered (18 Dec 2026)

| # | Question | Answer | Where it changed the plan |
|---|----------|--------|---------------------------|
| **Q1** | Years 7–9 (KS3)? | **Leave out for now.** Hidden from the dropdown; add later | 01 §3, 03 §7 |
| **Q2** | Year → qualification mapping? | **4th and 5th Year = GCSE/IGCSE; Lower and Upper Sixth = GCE.** 4th Year and Lower Sixth are assumed to follow the same specifications as the 2026 entries | 03 §2.1 |
| **Q3** | Year-group names? | **4th Year (Y10), 5th Year (Y11), Lower Sixth (Y12), Upper Sixth (Y13).** Screens use these; prompts use the national year and age (D14) | 01, 02, 03 §2.1, 04 §1 |
| **Q4** | Unrecognised codes and option suffixes? | **Further Maths (7M20): leave out. Cambridge AS Computer Science (9618SY): removed, no longer taught. Everything else: go with the interpretations in 03 for now** | 03 §2.2–2.4 |
| **Q5** | Sciences and Combined Science tiers? | **Students take Double Award Science, or 1, 2 or 3 separate sciences.** Combined Science (8464F) assumed still taught, both tiers supported | 03 §2.5 (D15) |
| **Q6** | Pilot specifications? | **AQA A-level Computer Science 7517 (C#), Pearson Edexcel GCSE Computer Science 1CP2, AQA GCSE Geography 8035, Pearson Edexcel IGCSE Physics 4PH1.** Pilot teachers still to name | 06 Stage 0, 2 |
| **Q9** | Public or restricted? | **Public for now**: it only creates prompts | 01 §4, 05 §9.3 |
| **Q10** | Which AI tools and accounts? | **Microsoft 365 Copilot Chat, free version, with school accounts.** Students see Copilot only; teachers also see ChatGPT and Gemini (default kept) | 01 §8, 05 §6 (D17) |
| **Q12** | Teaching framework and lesson length? | **55-minute lessons. No fixed lesson structure. WalkThrus and *Teach Like a Champion*, plus this year's work on adaptive teaching** | 04 §2.1, tool details (D16) |
| **Q15** | Production hostname? | **`prompts.mrhall.dev`**, a new route on the existing `Unraid-Cloudflared-Tunnel`. Staging stays on the LAN and Tailscale (default kept) | 01 §9, 05 §9, 06 Stage 1 |
| **Q16** | Repository and image? | **`MrHallKSC/promptbuilder`**, its own repository (already on GitHub, **private**), publishing **`ghcr.io/mrhallksc/promptbuilder`**. The package is made public so Unraid pulls without credentials (D24) | 05 §9.3, 06 Stage 1 |
| **Q20** | Source location? | **Leave it where it is**: `/mnt/user/appdata/t3code/.t3/projects/promptbuilder` on hal; GitHub is the backup | 05 §9.7 |

### Follow-ups (18 Dec 2026)

- **A-level Further Maths (9FM0) stays.** Only the 4th/5th Year Further Maths (7M20) is left out.
- **Combined Science: Trilogy (AQA 8464) stays** at GCSE, alongside Science (Double Award) and the separate sciences.
- **Hosting:** the server brief for hal was supplied. PromptBuilder becomes an Unraid template container at **`prompts.mrhall.dev`**, one new public hostname on the existing `Unraid-Cloudflared-Tunnel`, following WhitePad's GHCR pattern (05 §9; D7, D20–D24).
- Still assumed: **students only see Copilot.** ChatGPT and Gemini are teacher-only until the school's AI policy allows students to use them.

## 2. Still open

Each has a **default**: what the plan assumes if you agree or don't answer. **Blocks** shows the first stage that needs the answer.

| # | Question | Why it matters | Default | Blocks | Answer |
|---|----------|----------------|---------|--------|--------|
| **Q6b** | Who are the **pilot teachers and classes** for Computer Science, Geography and Physics? | Quality scoring in Stages 4–6 and the student pilot in Stage 7 | You plus one colleague each from Geography and Physics | Stage 4 | |
| **Q7** | How much **specification detail** should prompts include: (A) titles only, (B) plus one-line summaries, or (C) plus the board's specification statements? | Accuracy versus effort. (C) is copyrighted text and would mean revisiting public access | (A) for all at launch; (B) where the pilot shows drift | Stage 2 | |
| **Q8** | Who will **maintain the content** long-term: you through GitHub, or heads of department through a web editor? | Decides whether a CMS is needed | You via GitHub; heads of department review on the read-only `/review` pages | Stage 8 | |
| **Q11** | Is a separate student mode enough, or must students be **blocked** from teacher tools (which needs sign-in)? | Sign-in complexity | Separate mode is enough (teacher prompts aren't sensitive; site is public) | Stage 7 | |
| **Q13** | Happy with the **tool list and priorities** in 04? It now has 16 teacher MVP tools, including the new **Adaptive teaching plan**, and 8 student MVP tools | Scope | As in 04 | Stage 4 | |
| **Q14** | How **strict** should student tools be, particularly on NEA units (e.g. the A-level Computer Science project)? | Academic integrity (JCQ) | Tutor-style ground rules everywhere; on NEA units, only *Explain it to me* and *Teach it back*, with a coursework warning. Agree with the exams officer | Stage 7 | |
| **Q17** | **Analytics**: none, Cloudflare Web Analytics (cookieless) or self-hosted? | Seeing which tools are used | None at launch; Cloudflare Web Analytics in Stage 9 if wanted | Stage 9 | |
| **Q18** | **Branding**: school name, logo or colour? | Look and feel | Neutral design with one accent colour in `site.yaml` | Stage 9 | |
| **Q19** | **Framework preference**? Will you edit the code yourself, and are you comfortable with React and TypeScript? | Maintainability | React + TypeScript + Vite (WhitePad's frontend is already React + Vite) | Stage 1 | |

## 3. Decision log

Status: **Proposed** (awaiting your confirmation) → **Accepted** / **Changed**.

| # | Decision | Rationale | Status |
|---|----------|-----------|--------|
| D1 | Static single-page app; no backend, database or API keys | Simplest, cheapest and most secure; all logic is deterministic (05 §1) | Proposed |
| D2 | Every "Open in…" button **copies the prompt and opens the provider**, and pre-fills only where tested to work; behaviour is set in configuration | Pre-fill links are undocumented and unreliable, especially for Copilot (05 §6) | Proposed |
| D3 | Add a **Subject** step between Year and Unit; the board and specification are looked up automatically | The board depends on year *and* subject | Proposed |
| D4 | **Phosphor Icons** instead of SF Symbols | The SF Symbols licence doesn't allow web use; Phosphor has a similar style | Proposed |
| D5 | All content (offerings, specifications, tools, prompt text, providers) in **YAML and Markdown in the repository**, validated in CI | Editable without code changes; bad data can't reach production | Proposed |
| D6 | **React + TypeScript + Vite**, Tailwind, React Aria, Handlebars, zod | Ecosystem, accessibility, type-safety (05 §2) | Accepted by default: Stage 1 is built on it (18 Dec 2026). Q19 can still change it, but the cost rises with each stage |
| D7 | **nginx-unprivileged** container built by GitHub Actions and pushed to **GHCR**, modelled on WhitePad's `docker.yml` (PR image test; `provenance: false` and `sbom: false` so Unraid's update check works). `:staging` from `main`; `:latest` and `:X.Y.Z` from version tags | Proven on hal by WhitePad; release is a deliberate step; easy rollback by tag | Proposed |
| D8 | Specification tree of at most **3 levels** (unit → topic → sub-topic), with per-specification level labels and node kinds | Covers numbered content, options, set texts, themes and components (03 §3) | Proposed |
| D9 | Specification **titles only** at launch (level A) | Effort and copyright; keeps a public site appropriate (03 §3.4) | Proposed (see Q7) |
| D10 | Prompts in the **first person**, **British English**, with a fixed structure: role, context, task, format, accuracy check | Consistent quality across providers (04 §1) | Proposed |
| D11 | Every student prompt includes the shared **ground rules** block | Makes the AI act as a tutor by default (04 §5) | Proposed |
| D12 | **No personal data**: no accounts; pasted text never goes into the URL or storage; privacy warnings on paste boxes | UK GDPR and safeguarding | Proposed |
| D13 | Pilot-first content: **4 pilot specifications fully done** (A-level CS, GCSE CS, GCSE Geography, IGCSE Physics) before scaling to all 49 | De-risks the data model and the quality bar early | Accepted (pilots chosen) |
| D14 | Screens use the **school's year names**; prompts use the **national year and age** ("Year 10, age 14–15"; "Year 12 (Lower Sixth)"); URLs use `y10`–`y13` | AI tools understand national year groups; "4th Year" could be misread | Accepted |
| D15 | **Double Award Science is built from the three separate-science files**, grouped by science and leaving out `separate-science-only` content; it is reviewed against 4SD0 | Enter science content once; keep Double Award consistent (03 §2.5) | Proposed |
| D16 | The `pedagogy` block names **WalkThrus and TLAC techniques**, builds in **adaptive teaching**, and defaults to **55-minute** lessons with no imposed structure. A new **Adaptive teaching plan** tool is added (B) | Matches how the school teaches (04 §2.1) | Accepted (tool proposed) |
| D17 | **Copilot = Microsoft 365 Copilot Chat (free, school account)**: listed first, labelled "School account", the only provider for students | School's approved tool; enterprise data protection | Accepted |
| D18 | **Public site**, no sign-in | Prompts only, no personal data, titles only | Accepted |
| D19 | KS3 hidden; Further Maths (7M20) and Cambridge AS Computer Science (9618SY) excluded, but kept in `offerings.yaml` as `excluded` | The yearly check still accounts for every entry code | Accepted |
| D20 | Deploy on **hal** as Unraid Docker-tab template containers: `promptbuilder` (host **8095**) and `promptbuilder-staging` (host **8094**) → container 8080, bridge network, autostart on, **no volumes** (stateless), no Compose. Ports to be confirmed free on hal in Stage 0 | Matches how hal is run; nothing to back up but the Git repository | Proposed |
| D21 | Production is published as **one new public hostname on the existing `Unraid-Cloudflared-Tunnel`**, pointing at `http://192.168.1.101:8095`. No second tunnel, no edits to WhitePad or other routes, no port forwarding, and the token is never printed | The server brief's rules; protects WhitePad | Accepted |
| D22 | `GET /health` returns status, version and commit (like WhitePad); Docker `HEALTHCHECK` uses it; deployments are verified in the brief's order: logs → LAN `/health` → public `https` → restart | Consistent operations across Oliver's apps | Proposed |
| D23 | Production hostname **`prompts.mrhall.dev`**; any public staging hostname would be `prompts-staging.mrhall.dev` behind Cloudflare Access | Confirmed by Oliver | Accepted |
| D24 | Repository **`MrHallKSC/promptbuilder` stays private**; the **GHCR package is made public** after the first push | The image only holds the public website; Unraid then pulls and checks for updates without stored credentials | Proposed |
