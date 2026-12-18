# 06: Build plan

## 1. Approach

- **Every stage ends deployable and demonstrable.** From Stage 1 onwards, the latest work is running on staging behind Cloudflare.
- **Tests are written in the same stage as the feature**, not afterwards. Each stage has explicit exit criteria.
- **Two tracks run side by side:**
  - **Track A, the app:** Stages 0–10 below.
  - **Track B, content:** specification data, entered and reviewed in batches from Stage 2 onwards (section 4).
- **Pilot early.** Teachers use the MVP after Stage 5, so their feedback shapes Stages 6–9.
- **Small vertical slices.** Each stage is sized for a few focused sessions, not weeks.

## 2. Stage overview

| Stage | Name | Outcome you can see | Depends on |
|-------|------|---------------------|------------|
| 0 | Decisions and spikes | Answers to open questions; proven launcher behaviour per device | none |
| 1 | Walking skeleton and deployment | A "hello" page live on staging via Cloudflare; CI publishes images | 0 |
| 2 | Curriculum data foundation | Schemas, all 52 entry codes accounted for, 4 pilot specifications complete | 1 |
| 3 | Selection journey | Year → subject → spec → unit → topics working on phone and desktop | 2 |
| 4 | Prompt engine and first 5 teacher tools | Real prompts for lesson plan, Do Now, hinge, misconceptions, exit ticket | 3 |
| 5 | Launchers and prompt screen (**teacher MVP**) | Copy and Open in Copilot, ChatGPT and Gemini, with share link; **pilot with teachers** | 4 |
| 6 | Visual tool menu and full teacher MVP set | Icon grid with categories; 11 more teacher tools | 5 |
| 7 | Student mode | Student menu, 8 tutor-style tools, guardrails; **student pilot** | 5 (6 helpful) |
| 8 | Content completion and review | All offered specifications entered and signed off by heads of department | 2 (Track B) |
| 9 | Polish and hardening | Accessibility, performance, security headers, help page, favourites | 6, 7 |
| 10 | Launch and handover | Production live; staff and student guides; runbooks | 8, 9 |

```mermaid
flowchart LR
    S0[0 Decisions<br/>and spikes] --> S1[1 Skeleton<br/>and deploy]
    S1 --> S2[2 Data<br/>foundation]
    S2 --> S3[3 Selection<br/>journey]
    S3 --> S4[4 Prompt engine<br/>+ 5 tools]
    S4 --> S5[5 Launchers<br/>TEACHER MVP]
    S5 --> S6[6 Tool menu<br/>+ teacher set]
    S5 --> S7[7 Student<br/>mode]
    S2 -.->|Track B| S8[8 Content<br/>completion]
    S6 --> S9[9 Polish and<br/>hardening]
    S7 --> S9
    S8 --> S10[10 Launch]
    S9 --> S10
```

## 3. Stages in detail

---

### Stage 0: Decisions and spikes

**Goal.** Remove the unknowns that would otherwise cause rework.

**Tasks**

1. Answer the open questions in 07 (or accept the defaults).
2. **Launcher link test** (no hosting needed): a list of test links pasted into a Teams chat or OneNote page and tapped on each device.
   - **Microsoft 365 Copilot Chat (free, school account)** first, because it is the school's tool: the exact URL to open, whether anything can pre-fill it, and its **maximum input length** (paste a 2,000, 4,000, 8,000 and 16,000-character prompt by hand).
   - Then ChatGPT `?q=`, consumer Copilot `?q=`, Gemini `?q=` / `?prompt=`, with prompts of 500, 2,000, 4,000 and 8,000 characters, including newlines, `£`, `–`, `≥`, quotes and emoji.
   - Devices: school Windows laptop (Edge and Chrome), iPad (Safari, with and without the provider apps installed), a phone, and a Chromebook if used. Signed in with school accounts.
   - The clipboard-and-new-tab order test needs a real page, so it moves to Stage 1 (served from the skeleton at `/spike/launchers.html`).
   - **Results so far (18 Dec 2026).** Full results are pasted in the build conversation; summary:

      | Device | Copying | M365 Copilot Chat | ChatGPT | Consumer Copilot | Gemini |
      |--------|---------|-------------------|---------|------------------|--------|
      | First device (not recorded), staging over plain http | Failed: browsers turn the Clipboard API off on http (05 §6.3). Fixed with the fallback | Not tested | Not tested | `?q=`: website opened, empty | `?q=` and `?prompt=`: website opened, empty |
      | iPhone, Safari, iOS 27.3, provider apps installed, https | Works when the copy starts before the tab opens. In "open, then copy" the Clipboard API failed twice and the fallback worked | Opens the app; `?q=` not filled in | `?q=` opens the **app with the prompt filled in, waiting for Send**. The plain link opens the website; pasting works | Opens the app; `?q=` not filled in | Opens the app; **`?prompt=` fills in the prompt and sends it straight away**; `?q=` does not fill in |

      - Website rows for ChatGPT marked "filled in" were probably an unsent draft from an earlier paste. The test page now starts each prompt with the time of the click, to tell a fresh prompt from an old draft.
      - Emerging direction (to confirm on the laptop and iPad): always copy first, then open the pre-fill link where any platform honours it (ChatGPT `?q=`, Gemini `?prompt=`). A link that ignores the parameter still opens normally with the prompt on the clipboard. M365 Copilot Chat has no pre-fill, so students always paste; the paste instruction must be prominent.
      - **Research on pre-filling Microsoft 365 Copilot Chat (18 Dec 2026):**
        - Microsoft documents no way to do it.
        - Consumer Copilot's `?q=` stopped filling the box in late 2025. It was then abused in the "Reprompt" attack, patched in January 2026.
        - A `q` parameter on Microsoft 365 Copilot Search, which ran the prompt automatically, was abused in "SearchLeak" (CVE-2026-42824, patched by June 2026).
        - Microsoft is closing these routes, not opening them, so PromptBuilder must not depend on one.
        - Teams' documented `message=` deep-link parameter only covers chats with people and bots, and is reported not to work in new Teams.
        - Undocumented candidates are on the test page for a school-account check: `m365.cloud.microsoft/chat?q=` and `?prompt=`, `copilot.cloud.microsoft/?q=`, and the Copilot Search link. Unless one of them works on the school's devices, Copilot is copy, then paste.
      - Still to test: whether the apps send pre-filled prompts automatically; length limits at 8,000 and 16,000 characters (pre-fill links and Copilot pasting); pasting inside the Copilot app; a school laptop (Edge and Chrome, on the school network and its web filter); an iPad.
3. **Server and Cloudflare checks.** Oliver runs these on hal and pastes back the output. None of them prints the tunnel token.
   ```bash
   docker ps -a --format 'table {{.Names}}\t{{.Status}}\t{{.Ports}}'      # running containers and their ports
   ss -tlnp | grep -E ':(8094|8095)\b' || echo "8094 and 8095 free"     # proposed host ports
   docker inspect stem-challenge -f '{{json .HostConfig.PortBindings}}'  # stopped containers don't show ports above
   docker inspect Unraid-Cloudflared-Tunnel -f '{{.HostConfig.NetworkMode}}'
   docker inspect Unraid-Cloudflared-Tunnel -f '{{range .Config.Env}}{{println .}}{{end}}' | cut -d= -f1   # variable NAMES only
   docker inspect Unraid-Cloudflared-Tunnel -f '{{range .Mounts}}{{.Source}} -> {{.Destination}}{{println}}{{end}}'
   docker inspect whitepad-server -f '{{.Config.Image}}'                # how WhitePad's image is referenced
   ```
   - In the Cloudflare Zero Trust dashboard: is the tunnel's routing managed in the dashboard (public hostnames listed) or in a local file? What hostnames exist already, and are any behind Access?
4. Pilot specifications (decided 18 Dec 2026): **AQA A-level Computer Science 7517 (C#)**, **Pearson Edexcel GCSE Computer Science 1CP2**, **AQA GCSE Geography 8035** and **Pearson Edexcel IGCSE Physics 4PH1**. Name the pilot teachers (you plus Computer Science, Geography and Physics colleagues).

**Deliverables.** Answers recorded in 07; a launcher results table (provider × device → works / pre-fills / auto-sends / max length); the initial `launchers.yaml` values.

**Exit criteria.** Every "blocking" question in 07 is answered or defaulted, and the mode for each provider is decided from tested evidence.

---

### Stage 1: Walking skeleton and deployment

**Goal.** Prove the whole path from a commit to a page on the internet before building features.

**Tasks**

- Scaffold Vite + React + TypeScript, ESLint, Prettier, Vitest, Playwright and Tailwind.
- Home page placeholder with the Teacher and Student cards (no routing yet). The footer shows the version and Git SHA.
- `VERSION` file (`0.0.1`); `Dockerfile` (multi-stage, `GIT_SHA` build argument, `HEALTHCHECK` on `/health`); `docker/nginx.conf` (SPA fallback, `/health` JSON, `/config.json` from `APP_ENV`, cache and security headers). See 05 §8.
- GitHub Actions, modelled on WhitePad's `docker.yml`:
  - **ci.yml:** lint → typecheck → unit tests → content validation → build → E2E smoke.
  - **docker.yml:** on pull requests, build the image, start it and wait for *healthy*, then check that `/health` reports the right version and commit (nothing is pushed). On `main`, push `ghcr.io/mrhallksc/promptbuilder:staging`. On a `vX.Y.Z` tag, push `:latest` and `:X.Y.Z`. Use `provenance: false` and `sbom: false` so Unraid's *Check for updates* works.
- `unraid/promptbuilder.xml` template. Oliver creates `promptbuilder-staging` (host 8094) and `promptbuilder` (host 8095) in the Docker tab (settings in 05 §9.3).
- After the first image push, set the `promptbuilder` GHCR package to **public** (the repository stays private; 05 §9.3).
- Oliver adds **one public hostname**, **`prompts.mrhall.dev`** → `http://192.168.1.101:8095`, to the existing `Unraid-Cloudflared-Tunnel`. Nothing else on the tunnel is touched.
- First release `v0.0.1`: a plain "coming soon" home page in production (unannounced), plus the throw-away **launcher test page** at `/spike/launchers.html` for the clipboard-and-new-tab test from Stage 0. It is deleted before launch.
- README: run locally in T3-Code, release, deploy and update on Unraid, roll back.

**Automated tests.** One unit test (sanity); a Playwright smoke test (home loads, both cards visible); the PR image test (starts healthy; `/health` version and commit match; `/` 200; `/anything` → index; security headers present).

**Manual checks** (in the order from the server brief, 05 §9.6):
1. Container logs clean for both containers.
2. `curl -s http://192.168.1.101:8094/health` and `…:8095/health` from the LAN show the expected version and commit.
3. The public `https://prompts.mrhall.dev/health` matches, and the page loads on a phone and a school laptop.
4. Restart both containers; they come back healthy.
5. Merge a visible change: Unraid's *Check for updates* offers it for `promptbuilder-staging`, and after *Apply update* the change shows at `http://192.168.1.101:8094`. Production is unchanged until a version tag is pushed.
6. Run the clipboard-and-new-tab test page on the Stage 0 devices and record the results.

**Exit criteria.** Both containers are healthy on hal. Production is reachable at `https://prompts.mrhall.dev` through the existing tunnel. A merge reaches staging and a tag reaches production through Unraid's update button. Rollback by tag is shown to work.

---

### Stage 2: Curriculum data foundation

**Goal.** A trustworthy, validated data layer, so the UI can be built on real content.

**Tasks**

- zod schemas for `site.yaml`, `offerings.yaml` and specification files (03 §3).
- `scripts/build-content.ts` and `scripts/validate-content.ts`, with readable errors.
- Enter **all 52 entry codes** from the 2026 document into `offerings.yaml`: 50 as offerings (with years, tiers and options) and 2 in `excluded` (Further Maths 7M20; Cambridge AS Computer Science 9618SY). The year groups are labelled 4th Year, 5th Year, Lower Sixth and Upper Sixth; Years 7–9 are disabled.
- Create a stub file (header only, `status: draft`) for every specification.
- **Fully populate the 4 pilot specifications** through the sourcing workflow (03 §5). Between them they cover most of the structures the data model must handle:
  - **AQA A-level Computer Science 7517**: a deep numbered tree (3 levels), the C# option added to prompts, an NEA component (`nea` tag), and the Lower/Upper Sixth split.
  - **Pearson Edexcel GCSE Computer Science 1CP2**: a numbered topic tree at GCSE level (Python).
  - **AQA GCSE Geography 8035**: optional topics chosen by the school (`schoolSelection`).
  - **Pearson Edexcel IGCSE Physics 4PH1**: `separate-science-only` content. It also proves the **Double Award** build (Physics part of 4SD0, 03 §2.5).
  - None of the pilots is tiered, so tiers (Higher-only content) are tested with a small fixture specification instead.
- `scripts/spec-extract/` helpers: PDF text → draft YAML outline.
- Developer-only page `/dev/data` showing the offerings map and any specification tree (staging only).
- Coverage report script.

**Automated tests.** Schema tests (valid and invalid fixtures, including a tiered fixture); referential integrity; "all 52 entry codes offered or excluded"; unique and URL-safe ids; depth ≤ 3; tier tags only on tiered specifications; the derived Double Award Physics contains no `separate-science-only` nodes.

**Manual checks.** The maintainer compares each pilot specification against its PDF (status → `checked`), and the relevant head of department reviews it (→ `reviewed`).

**Exit criteria.** `npm run validate` passes in CI; the 4 pilot specifications are `reviewed`; the coverage report accounts for all 52 entry codes (50 offered, 2 excluded).

---

### Stage 3: Selection journey

**Goal.** A user can reach any topic in a pilot specification quickly, on any device.

**Tasks**

- Routes and URL state for Home → Year/Subject → Units → Topics (02 §4).
- Home: role choice (remembered).
- Year dropdown with school names (4th Year … Upper Sixth); subject tiles filtered by year, including separate sciences and Science (Double Award); specification card (board · qualification · code · link); tier toggle.
- Unit list (refs, titles, Lower/Upper Sixth badges; Double Award units grouped under Biology, Chemistry and Physics); topic checklist tree with "Whole unit", parent and child ticking, tags and an optional focus box.
- Breadcrumb; "coming soon" for years or subjects without enabled content; remember the last year and subject.
- A placeholder "Tools" screen showing the summary of the selection.

**Automated tests.**
- Unit: URL ↔ state parsing, including invalid parameters.
- Component: topic tree selection rules.
- E2E (Chromium and WebKit, desktop and mobile): full path for each pilot specification; reload on a deep link restores state; the Back button behaves; tier toggle hides Higher-only topics (fixture specification); Years 7–9 are not offered; non-pilot subjects show "coming soon".
- axe: no serious or critical issues; keyboard-only path through every step.

**Manual checks.** A pilot teacher completes the journey on their own device without help.

**Exit criteria.** All E2E and accessibility tests are green, and the journey takes 5 or fewer taps from Home to the topic selected.

---

### Stage 4: Prompt engine and first five teacher tools

**Goal.** Turn selections into high-quality prompts, and prove that the tool format scales.

**Tasks**

- Tool file format (04 §7): front-matter schema, field types, partials and Handlebars helpers; precompile at build.
- Context builder (04 §2 variables); renderer; strict mode for missing variables.
- Options form renderer for the field types.
- Prompt screen v1: options and editable prompt (live update on wide screens, stacked on mobile), **Copy** button, generated-vs-edited behaviour, character count.
- `site.yaml` defaults: **55-minute** lessons and the pedagogy block (WalkThrus, *Teach Like a Champion*, adaptive teaching; 04 §2.1).
- Tools: **Lesson plan, Do Now, Hinge questions, Common misconceptions, Exit ticket**.
- A simple list of these 5 tools on the Tools screen (the visual grid comes in Stage 6).

**Automated tests.**
- Unit: context builder, helpers, error on missing variable.
- Render matrix: 5 tools × 4 pilot specifications (plus Double Award Physics) × sample topics, with no missing variables and within the length budget. Prompts use the national year ("Year 10"), never "4th Year".
- Golden snapshots: 2 per tool.
- Content validation: tool front matter, icons and field defaults.
- E2E: change an option → the prompt updates; edit the prompt → options no longer overwrite it; Reset works; Copy puts the exact text on the clipboard.

**Manual checks (quality).** 2–3 teachers run each tool on 2 pilot topics in at least 2 AI tools, always including **Microsoft 365 Copilot Chat** (the school's tool), and score the output with the rubric (04 §8). Prompt wording is iterated until each tool averages 4 or more.

**Exit criteria.** All automated tests are green and every tool meets the rubric target.

---

### Stage 5: Launchers and prompt screen (teacher MVP)

**Goal.** One click from prompt to AI tool, with a **teacher pilot**.

**Tasks**

- `launchers.yaml` schema and loader, with the values from the Stage 0 spike.
- Launcher buttons (logos, names, equal styling); click behaviour (05 §6.3); toast; clipboard-failure dialog; length fallback; prompts with a paste box always use copy-and-open.
- **Copy link to this prompt** (selection and options only).
- Follow-up suggestions panel and "works best with" hints.
- "Report a problem / give feedback" link (Microsoft Form or mailto).
- Promote to production (first `v0.1.0` tag) for pilot teachers.

**Automated tests.**
- Unit: URL encoding (newlines, `£`, emoji); prefill vs plain selection; length fallback at the limit; audience filtering.
- E2E: clicking each provider copies the prompt (clipboard permission granted in Playwright) and opens a pop-up with the expected URL (intercepted, never actually loading the provider); the share link reproduces the same prompt in a new context.

**Manual checks.** Repeat the Stage 0 launcher matrix against the real app. Pilot teachers use it for a week or two and give feedback through the form.

**Exit criteria.** The launcher matrix passes on all target devices; the pilot is underway; feedback is captured as issues.

---

### Stage 6: Visual tool menu and full teacher MVP set

**Goal.** The icon-based menu from the brief, and the complete MVP teacher toolkit.

**Tasks**

- Tool menu grid: categories, Phosphor icons (regular, fill when favourite), descriptions, arrow-key navigation, filtering by audience, subject, qualification and scope.
- Tools: **Question planning, Lesson PowerPoint, Extension task, Improve my lesson plan** (paste box and privacy warning), **Find a stimulus video** (+ Search YouTube link), **Exam-style questions and mark scheme**, **Knowledge organiser**, **Key vocabulary**, **Scaffolds and support**, **Adaptive teaching plan**, **Cover lesson**.
- `assessment` data (papers) for the pilot specifications, used by the exam-questions tool.
- Respond to pilot feedback from Stage 5.

**Automated tests.** Tool registry (unique ids, valid categories, icons exist, gates valid); render matrix and snapshots for all 16 teacher tools; E2E: menu shows correct tools per context, keyboard navigation, the paste-box tool never pre-fills and never writes pasted text to the URL; axe on the grid.

**Manual checks.** Rubric review of the 11 new tools; pilot teachers try the menu ("Could you find the tool you wanted in under 10 seconds?").

**Exit criteria.** 16 teacher tools meet the rubric target, and all tests are green.

---

### Stage 7: Student mode

**Goal.** Students get tutor-style prompts that make them think, with age- and policy-appropriate providers.

**Tasks**

- Student journey (same steps, student wording) and student tool menu.
- Shared `student-intro` and `student-ground-rules` partials (04 §5).
- Tools: **Explain it to me, Test me** (A); **Help, I'm stuck, Teach it back, Practice exam question, Flashcards, Common mistakes, Revision plan** (B).
- "Whole course" scope for the Revision plan, with a unit multi-pick.
- Student AI-use reminder banner; provider availability per year group from `launchers.yaml` (students: Microsoft 365 Copilot Chat with their school account).
- NEA handling: on units tagged `nea`, show the coursework warning and limit the tools offered (04 §4; agree with the exams officer).

**Automated tests.** Every student prompt contains the ground-rules block (matrix test); teacher tools are unreachable in student mode (unit and E2E, including a hand-typed teacher URL with `/student/`); providers shown to students match the configuration per year; snapshots; axe.

**Manual checks.**
- **Red-team session:** 2–3 staff role-play students trying to get the AI to just give answers or write an essay. Record how each provider behaves with the prompts, and tighten the wording if needed.
- **Student pilot** with one or two classes (e.g. a 4th Year GCSE Computer Science or Physics class and a Lower Sixth Computer Science class), with a short survey ("Did it help you learn rather than just giving answers?").

**Exit criteria.** All tests are green; the red-team findings are addressed; at least 70% of pilot students agree it helped them learn.

---

### Stage 8: Content completion and review (Track B; runs alongside Stages 3–7)

**Goal.** Every offered specification is accurate, complete and signed off.

**Tasks**

- Work through specifications in batches by department (order agreed with SLT; suggested: core subjects first, then by pilot demand).
- For each: sourcing workflow (03 §5) → `checked` → head of department review on `/review/<spec>` → `reviewed`.
- Resolve the code and option questions (Q4) with each head of department; set `schoolSelection`.
- Build `/review/:specId` (printable, with a report-a-problem link) and a coverage page.
- Add `assessment` (papers) data where the exam-questions tool needs it.

**Automated tests.** Validation in CI on every content change; a coverage threshold check (warning before launch, error at the launch gate).

**Exit criteria.** 100% of enabled offerings are `reviewed`, or explicitly deferred and shown as "coming soon".

---

### Stage 9: Polish and hardening

**Goal.** Production quality.

**Tasks**

- About / Help page (how to use, tips for good AI use, privacy, the school's AI guidance link).
- Favourites, recent prompts, tool search, unit and topic filter.
- School branding (accent colour, logo) and dark-mode polish; 404 and error pages.
- Accessibility audit (manual screen-reader pass with NVDA and VoiceOver).
- Performance budget (bundle size, lazy specification chunks), with Lighthouse CI.
- CSP and headers verified (e.g. Mozilla Observatory grade A); Dependabot and Trivy in place.
- Optional, depending on Q17: Cloudflare Web Analytics (cookieless). The site stays public (Q9), so no sign-in work is needed.

**Automated tests.** Lighthouse CI thresholds (performance and accessibility ≥ 90); axe zero serious or critical across all routes; header assertions in the container smoke test.

**Exit criteria.** The launch checklist (below) is all ticked except the content gate.

---

### Stage 10: Launch and handover

**Goal.** Go live for the whole school, and make it sustainable.

**Tasks**

- Final launcher matrix re-test (provider behaviour changes often).
- Tag `v1.0.0` → production. Announce to staff with a 1-page guide and a 3-minute demo (INSET or briefing); student guide via tutors or IT lessons.
- Runbooks in `docs/`: annual exam-entries update (03 §8); adding or editing a tool; adding a specification; changing a provider; releasing (bump `VERSION`, push tag, *Check for updates* on hal); rolling back (set the container's tag to the previous version in the Unraid Docker tab).
- Remove `/spike/` before `v1.0.0`.
- Remove `Disallow: /` from `public/robots.txt` (added in Stage 1 so search engines skip the site until launch), unless the school prefers it stays unlisted.
- Termly check: re-run the launcher matrix and review feedback.

**Exit criteria.** Production is live; guides are distributed; runbooks exist; a feedback route is in place.

## 4. Track B: content effort

The specification data is the largest single piece of work. Rough sizing per specification:

| Structure | Examples | Relative effort |
|-----------|----------|-----------------|
| Numbered content tree | Sciences, Maths, CS, Economics, Business, Psychology | Low–medium (mostly mechanical from the contents pages) |
| Options or routes | History, Politics, Geography A-level, RS, Classics, A-level Further Maths | Medium (need the school's choices) |
| Set texts or themes | English Literature, Drama, MFL, Music | Medium (themes plus the school's texts and works) |
| Skills or components | Art & Design, D&T, EPQ | Low (few nodes), but tools need care so they don't help students with coursework |

There are 50 entry codes in use, covering 49 specifications (Maths 4MA1 appears twice, once per tier). Double Award Science is built from the three separate sciences, so it needs a review rather than separate data entry. The 4 pilots are done in Stage 2, which leaves 45. Plan on batches of 5–8 specifications per sitting, with head-of-department review scheduled ahead of time.

## 5. Global definition of done (every stage)

- [ ] Code reviewed (self-review via PR, even when working alone)
- [ ] Tests for the new behaviour written and passing in CI
- [ ] Content validation passing
- [ ] Deployed to staging and checked on a phone and a laptop
- [ ] Accessible by keyboard; axe clean for new screens
- [ ] Docs or runbooks updated if behaviour or configuration changed
- [ ] `plans/` updated if a decision changed

## 6. Launch checklist

- [ ] All MVP teacher (16) and student (8) tools meet the rubric
- [ ] Launcher matrix re-tested within the last 2 weeks
- [ ] All enabled specifications `reviewed`
- [ ] Help page, privacy note and AI-use reminder approved by SLT or DSL
- [ ] Public access confirmed with SLT (no sign-in; Q9)
- [ ] Lighthouse ≥ 90; axe clean; security headers verified
- [ ] Rollback tested (deploy the previous tag)
- [ ] Staff and student guides ready

## 7. Risk register

| # | Risk | Likelihood | Impact | Mitigation | Owner |
|---|------|-----------|--------|------------|-------|
| R1 | Specification data has errors or invented topics | Medium | High | Official PDFs only; source recorded; checked and reviewed statuses; head of department sign-off; report-a-problem link | Maintainer + HoDs |
| R2 | AI providers change or block pre-filled links | High | Medium | Copy-and-open always works; configuration-driven; termly re-test | Maintainer |
| R3 | Students use prompts to get answers or do coursework | Medium | High | Tutor ground rules; reminders; red-team testing; school AI policy; teacher modelling | SLT / DSL |
| R4 | Age or policy limits on providers for students | Medium | High | Students see only Microsoft 365 Copilot Chat with school accounts (enterprise data protection); per-year provider configuration; confirm with DSL before the student pilot | DSL |
| R5 | Content workload stalls (49 specifications) | High | Medium | Pilot-first; batches; AI-assisted drafting with human check; "coming soon" for the rest | Maintainer |
| R6 | Scope creep (too many tools) | Medium | Medium | Prioritised catalogue (A, B, L); backlog | Maintainer |
| R7 | Prompt quality varies between providers | Medium | Medium | Rubric across at least 2 providers; "works best with" hints | Pilot teachers |
| R8 | Specification copyright if fuller text is included | Low | Medium | Titles only by default; restrict access if level C is used (Q7, Q9) | Maintainer |
| R9 | hal or home broadband outage; cache-only storage | Low | Medium | Stateless image; source on GitHub and images on GHCR, so it can be redeployed on any Docker host; push at the end of every session | Maintainer |
| R11 | Changing the shared tunnel breaks WhitePad or another route | Low | High | Add one new public hostname only; check existing routes first (Stage 0); never edit other routes or create a second connector | Oliver |
| R12 | Tunnel token exposed in chat, logs or the repo | Low | High | Server checks print variable names only; the token is never copied into docs or code | Oliver / maintainer |
| R10 | Board revises a specification | Low | Medium | `source.version` recorded; annual check (03 §8) | Maintainer |

## 8. Post-launch backlog

- The 12 "Later" teacher tools and 8 "Later" student tools (04).
- KS3 content (left out for now; Q1). Confirm the school's names for Years 7–9 at that point.
- Usage statistics and thumbs-up/down feedback (needs a small API; 05 §12).
- Web-based content editing for heads of department (Git-based CMS).
- Real YouTube search results via the YouTube Data API.
- Specification statements (level C) for subjects where the AI drifts.
- More providers (e.g. Claude) via `launchers.yaml`.
- Microsoft Teams tab or SharePoint link for easy staff access.
