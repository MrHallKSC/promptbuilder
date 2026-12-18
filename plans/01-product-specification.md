# 01: Product specification

## 1. Summary

PromptBuilder helps teachers and students use AI well by writing the prompt for them. A user says who they are (teacher or student), which year group they are in or teach, and which subject. PromptBuilder works out the exam board and specification the school uses for that year and subject. It lists the specification's units and topics, then offers a visual menu of prompt types. Each choice produces a high-quality, specification-aligned prompt that the user can edit. They then open it in Microsoft Copilot, ChatGPT or Gemini with one click.

## 2. Problem and goals

**Problem.** Generic prompts ("make me a lesson on photosynthesis") produce generic output. Good output needs the right context: year group, exam board, specification code, tier, the precise topic, and a clear task and output format. Teachers rarely have time to write this each time. Students tend to use AI to get answers rather than to learn.

**Goals**

| # | Goal |
|---|------|
| G1 | Get a teacher from "I need a hinge question for Lower Sixth photosynthesis" to a strong, specification-aligned prompt in under a minute. |
| G2 | Ground every prompt in the school's actual specification (board, code, unit, topic, tier, chosen options). |
| G3 | Give students prompts that make AI behave as a tutor (questions, hints, feedback) rather than an answer machine. |
| G4 | Work with whichever AI tool staff and students are allowed to use, with no AI costs or API keys. |
| G5 | Be cheap and simple to host and maintain: one container on Unraid behind Cloudflare. Content can be edited without changing code. |
| G6 | Encourage good teaching practice through the tools offered, in the language the school already uses: WalkThrus, *Teach Like a Champion* techniques and adaptive teaching. |

## 3. Non-goals (version 1)

- Calling an AI model from the app, or showing AI output inside the app.
- User accounts, saved prompt libraries on a server, or class or student management.
- Storing or processing any personal data about students.
- Producing finished resources (slides, worksheets) itself. The AI tool does that.
- Covering every UK specification. Only the school's own specifications are included (see 03).
- Years 7–9 (KS3), which are left out for now (decided 18 Dec 2026; see Q1 in 07).

## 4. Users and roles

| Role | Who | Needs |
|------|-----|-------|
| **Teacher** | Classroom teachers, cover supervisors, trainees | Fast, accurate planning and assessment prompts for a specific class and topic |
| **Student** | 4th Year to Upper Sixth (Years 10–13) at launch | Revision and understanding prompts that make them think; age-appropriate wording |
| **Head of department (reviewer)** | One per department | Check that their specifications' units and topics are correct and complete; choose the options or set texts the school teaches |
| **Maintainer** | You, initially | Update the exam-board map each year, add or edit tools and prompt text, deploy updates |

There are no logins in the app, and the site is public for now (decided 18 Dec 2026, Q9). If access control is ever wanted, it sits in front of the app (see 05 §9.3).

## 5. Core journey (summary)

```
Teacher / Student → Year group → Subject → (board and specification found automatically)
   → Unit → Topic(s) / sub-topic(s) → Prompt type (icon menu) → Options → Prompt
   → Copy  |  Open in Copilot  |  Open in ChatGPT  |  Open in Gemini
```

Note: the original brief went from year group straight to exam board. A **subject** step is needed in between, because the board depends on year *and* subject. For example, 4th Year Biology is Pearson Edexcel IGCSE 4BI1, but 4th Year Geography is AQA GCSE 8035. Detailed journeys and wireframes are in 02.

## 6. Functional requirements

Priority uses MoSCoW: **M**ust, **S**hould, **C**ould. "Stage" refers to the build stage in 06.

### 6.1 Role selection

| ID | Requirement | Priority | Stage |
|----|-------------|----------|-------|
| FR-01 | The home screen offers two clear choices, **Teacher** and **Student**. The choice is remembered on the device and can be changed at any time. | M | 3 |

### 6.2 Year group, subject and specification lookup

| ID | Requirement | Priority | Stage |
|----|-------------|----------|-------|
| FR-02 | Year group is chosen from a dropdown showing the school's names: **4th Year, 5th Year, Lower Sixth, Upper Sixth** (Years 10–13). Labels are set in configuration. Years 7–9 are hidden for now. | M | 3 |
| FR-03 | Once a year is chosen, the subjects offered to that year are listed, taken from the curriculum map (03). In 4th and 5th Year this includes the separate sciences (Biology, Chemistry, Physics) and Science (Double Award). Double Award units are grouped under Biology, Chemistry and Physics headings. | M | 3 |
| FR-04 | Choosing a subject automatically shows the exam board, qualification and specification code (e.g. "AQA · A-level · 7402"), with a link to the official specification. The user never chooses a board by hand. | M | 3 |
| FR-05 | Where a specification is tiered (e.g. Foundation/Higher), the user picks a tier. Content flagged Higher-only is hidden for Foundation. | M | 3 |
| FR-06 | Where a specification has optional routes, options or set texts, only the ones the school teaches are shown. | S | 3 / 8 |
| FR-07 | Specifications whose content is not yet entered or reviewed are shown as "coming soon" (or "draft" for staff, configurable). | M | 3 |

### 6.3 Unit and topic selection

| ID | Requirement | Priority | Stage |
|----|-------------|----------|-------|
| FR-08 | Units are listed in specification order with their reference and title (e.g. "3.5 Energy transfers in and between organisms"). For A-level, a Lower Sixth / Upper Sixth badge appears where the department has set one. | M | 3 |
| FR-09 | After a unit is chosen, its topics and sub-topics are shown as an expandable checklist. The default is "Whole unit"; the user can pick one or more topics or sub-topics instead. | M | 3 |
| FR-10 | An optional free-text **focus** box (about 300 characters max) lets the user narrow the topic further, e.g. "only the Calvin cycle". | S | 3 |
| FR-11 | Units and topics can be filtered by typing. | C | 9 |
| FR-12 | A "Whole course" choice is available for tools that work across the course (e.g. revision plan, end-of-year retrieval). | C | 7 |

### 6.4 Prompt type menu

| ID | Requirement | Priority | Stage |
|----|-------------|----------|-------|
| FR-13 | A visual grid of prompt tools is shown, grouped by category. Each tool has an icon, a name and a one-line description. Teacher and student menus are different. | M | 6 |
| FR-14 | Tools can be limited by audience (teacher or student), qualification level, subject (e.g. "Practical support" only for sciences) and scope (topic, unit or course). | M (audience), S (others) | 4 / 6 |
| FR-15 | Users can search tools and mark favourites (stored on the device only). | C | 9 |

### 6.5 Options and prompt generation

| ID | Requirement | Priority | Stage |
|----|-------------|----------|-------|
| FR-16 | Each tool shows a short options form (0–6 fields) with sensible defaults, e.g. lesson length, number of questions, class profile. | M | 4 |
| FR-17 | The prompt combines a role, the class context (year, age range, board, qualification, code, tier, unit, topics, focus, the school's chosen options), the task, constraints, the output format and an accuracy check. Prompts give the national year group and age (e.g. "Year 10, age 14–15"), because AI tools reliably understand those, while the screens use the school's names. | M | 4 |
| FR-18 | The prompt appears in an editable text box. On wide screens, it updates live as options change. | M (editable), S (live) | 4 |
| FR-19 | Tools that work on the user's own material (Improve my lesson plan, Adapt a resource, Check my answer) have a paste box. It is clearly labelled "do not include names or personal information". | M for those tools | 6 / 7 |
| FR-20 | Each tool can show **follow-up prompts** (e.g. "Make question 3 harder") and **works best with** hints. | S | 5 |
| FR-21 | An "Ask me questions first" toggle adds an instruction for the AI to ask up to 3 clarifying questions before answering. | S | 4 |

### 6.6 Opening the prompt in an AI tool

| ID | Requirement | Priority | Stage |
|----|-------------|----------|-------|
| FR-22 | The prompt screen has a **Copy prompt** button and **Open in Copilot**, **Open in ChatGPT** and **Open in Gemini** buttons, each with the provider's icon. Copilot means **Microsoft 365 Copilot Chat** (the free version, signed in with a school account); it is listed first and labelled "School account". | M | 5 |
| FR-23 | An Open button always copies the prompt to the clipboard and opens the provider in a new tab. If the provider is verified to support pre-filling via the link, the prompt is pre-filled too. A short message tells the user to paste (Ctrl+V / ⌘V) if the box is empty. | M | 5 |
| FR-24 | Each provider's URL, mode (pre-fill or copy-and-open), maximum pre-fill length, and the audiences and year groups that see it are set in configuration, not code. | M | 5 |
| FR-25 | If the prompt is too long to pre-fill safely, the button falls back to copy-and-open. | M | 5 |
| FR-26 | The video-finder tool also offers a direct **Search YouTube** link built from the topic. | S | 6 |

### 6.7 Sharing and persistence

| ID | Requirement | Priority | Stage |
|----|-------------|----------|-------|
| FR-27 | Every step is reflected in the page URL, so links can be bookmarked and shared and the browser Back button works. | M | 3 |
| FR-28 | The last year, subject and tier are remembered on the device. | S | 3 |
| FR-29 | A **Copy link to this prompt** button lets a teacher share the exact set-up with a colleague. | S | 5 |
| FR-30 | Recently used prompts are listed (stored on the device only). | C | 9 |

### 6.8 Student mode

| ID | Requirement | Priority | Stage |
|----|-------------|----------|-------|
| FR-31 | Every student prompt includes a shared **ground rules** block: tutor behaviour, one question at a time, hints before answers, no doing work for them, and the right level for their year. | M | 7 |
| FR-32 | Student mode shows a short, friendly reminder about responsible AI use. It covers not using AI for coursework or NEA unless the teacher allows it (JCQ rules) and not sharing personal information. | M | 7 |
| FR-33 | Student mode never shows teacher tools and uses student-friendly wording throughout. | M | 7 |
| FR-34 | Which AI providers are shown to students can be set per year group (to respect age limits and the school's AI policy). | M | 7 |

### 6.9 Content management

| ID | Requirement | Priority | Stage |
|----|-------------|----------|-------|
| FR-35 | All curriculum data, tools and prompt text are stored in readable files (YAML and Markdown) in the repository. They are validated automatically, so a bad file fails the build and never reaches the live site. | M | 2 / 4 |
| FR-36 | Each specification records its source (URL, version, date retrieved) and its review status (draft, checked, reviewed by head of department). | M | 2 |
| FR-37 | A read-only **specification review** page shows a specification's full tree for a head of department to check, with a link to report errors. | S | 8 |
| FR-38 | A coverage page shows which subjects have content and its review status. | C | 8 |

### 6.10 Help

| ID | Requirement | Priority | Stage |
|----|-------------|----------|-------|
| FR-39 | An About / Help page covers how to use the app, how to get the best from AI (check the output, iterate, use follow-ups), privacy, and the school's AI guidance. | S | 9 |
| FR-40 | The footer shows the app version and content version, to help when reporting problems. | S | 1 |

## 7. Non-functional requirements

| ID | Requirement |
|----|-------------|
| NFR-01 **Performance** | The first screen is usable within 2 seconds on a typical school connection. Specification data loads per specification, on demand. |
| NFR-02 **Devices** | Windows laptops (Edge, Chrome), Chromebooks, iPad and iPhone (Safari) and Android (Chrome). Responsive from 360 px wide up to desktop. |
| NFR-03 **Accessibility** | WCAG 2.2 AA: fully usable by keyboard, icons labelled for screen readers, sufficient contrast, reduced motion respected. |
| NFR-04 **Privacy** | No accounts. Nothing stored on the server. No tracking cookies and no third-party scripts in v1. Preferences are kept in the browser's local storage only. |
| NFR-05 **Security** | Static site. Strict Content Security Policy and security headers. The container runs as non-root. Dependencies and the image are scanned in CI. |
| NFR-06 **Hosting** | A single stateless Docker container on hal, published through the existing Cloudflare Tunnel. It survives restarts, needs no volumes, and reports its version at `GET /health`. |
| NFR-07 **Maintainability** | Adding a tool, editing prompt wording or adding a specification needs no code change; CI checks every change. |
| NFR-08 **Language** | British English throughout, with UK school terminology (scheme of work, mark scheme, NEA, and so on). Screens use the school's year names (4th Year, 5th Year, Lower Sixth, Upper Sixth). |
| NFR-09 **Resilience** | If an AI provider changes how its links work, copy-and-open still works. Provider behaviour is configuration. |
| NFR-10 **Browser support** | The current and previous major versions of Edge, Chrome, Safari and Firefox. |

## 8. Privacy, safeguarding and academic integrity

- **No personal data.** The app collects none. Paste boxes and the help page warn users not to put names or other identifying information into prompts, in line with UK GDPR and the school's data protection policy.
- **Age and policy.** AI providers have minimum ages and terms; for example, ChatGPT requires users to be 13+ with parental consent under 18. The school's approved tool is **Microsoft 365 Copilot Chat (free) with school accounts**. Signed in this way, it has Microsoft's enterprise data protection, so prompts are not used to train the models. Students therefore see only Copilot by default. The providers shown to students are configured per year group, so ChatGPT or Gemini can be switched on later if the policy changes (Q10).
- **Academic integrity.** Student prompts are written as tutoring conversations. A reminder states that AI must not be used to produce coursework or NEA unless the teacher allows it, and must then be acknowledged (JCQ AI guidance). These are nudges, not enforcement: a student can edit any prompt. They support the school's AI policy rather than replace it.
- **Accuracy.** Every prompt asks the AI to stay within the named specification and to flag uncertainty. The help page reminds users that AI output must be checked before use.
- **Specification copyright.** Only unit and topic titles are used to locate content, which is why a public site is fine for now (Q9). If fuller specification statements are added later (Q7), restricting the site to school accounts should be revisited.

## 9. Constraints and assumptions

- Hosted as one container on the Unraid server **hal** (Docker tab template, host port 8095 proposed). It is published as **`https://prompts.mrhall.dev`**, a new public hostname on the existing **`Unraid-Cloudflared-Tunnel`**, using the same GitHub Actions → GHCR → Unraid pattern as WhitePad. Details are in 05 §9.
- The code lives in the private GitHub repository `MrHallKSC/promptbuilder` (the backup), and on hal at `/mnt/user/appdata/t3code/.t3/projects/promptbuilder`. The image is `ghcr.io/mrhallksc/promptbuilder`.
- The *Exams – boards and codes 2026* document is the source for which board and specification each year group and subject uses. 4th and 5th Year use the GCSE/IGCSE column; Lower and Upper Sixth use the GCE column (confirmed 18 Dec 2026). Further Maths (7M20) and Cambridge AS Computer Science (9618SY) are excluded.
- Lessons are 55 minutes. There is no fixed lesson structure; staff use WalkThrus, *Teach Like a Champion* techniques, and this year's work on adaptive teaching (Q12).
- "Icons like SF Symbols": Apple's SF Symbols licence only permits use in apps for Apple platforms, so they cannot be used on a website. An open-source set with the same clean style will be used instead (Phosphor Icons, MIT licence; see 05).

## 10. Success measures

| Measure | Target |
|---------|--------|
| A returning user goes from the home screen to a ready prompt in | ≤ 6 choices and < 60 seconds |
| Pilot teachers' rating of MVP tool output (rubric in 04) | ≥ 4 / 5 average per tool |
| Known specification-data errors outstanding at launch | 0 |
| Staff using it at least once in the first half-term | Target to set with SLT |
| Student pilot: "this helped me learn rather than just giving me answers" | ≥ 70% agree |

## 11. Key risks (full register in 06)

| Risk | Mitigation |
|------|------------|
| Unit or topic data is wrong or invented | Taken from official specification PDFs only, the source is recorded, and heads of department sign off |
| AI providers change or block pre-filled links | Copy-and-open is always available; behaviour is configuration, not code |
| Students use the prompts to get answers | Tutor-style ground rules, integrity reminders, the school's AI policy and teacher modelling |
| Scope grows too large (too many tools or specifications) | MVP tool list, pilot specifications first, content added in batches |

## 12. Glossary

| Term | Meaning |
|------|---------|
| **Specification (spec)** | The exam board's document defining a qualification's content and assessment, e.g. AQA A-level Biology 7402 |
| **Entry code** | The code used for exam entries, sometimes with an option suffix, e.g. 7517A (Computer Science, C# option) |
| **Unit / topic / sub-topic** | The three levels of specification content used in the app. Each board's own labels ("Topic", "Section", "Theme") are shown where they differ |
| **Tier** | Foundation or Higher entry, which changes the content in some GCSE and IGCSE specifications |
| **4th Year / 5th Year** | The school's names for Years 10 and 11 (GCSE and IGCSE) |
| **Lower Sixth / Upper Sixth** | The school's names for Years 12 and 13 (A-level and Level 3) |
| **Double Award** | Pearson Edexcel IGCSE Science (Double Award) 4SD0, which covers the separate-science content without the Paper 2-only material |
| **Tool** | One kind of prompt the app can build, e.g. "Hinge questions" |
| **Launcher** | A button that opens the prompt in an AI provider |
| **NEA** | Non-exam assessment (coursework) |
| **HoD** | Head of department |
