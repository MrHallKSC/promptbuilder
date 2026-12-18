# 03: Curriculum data

This document defines what curriculum data the app needs, where it comes from, how it is structured and how it is kept accurate.

## 1. Two kinds of data

| Data | What it answers | File(s) | Changes |
|------|-----------------|---------|---------|
| **Offerings map** | "4th Year Biology: which board and specification?" | `content/offerings.yaml` | Every year (new exam-entry list) |
| **Specification content** | "What are the units, topics and sub-topics of Pearson Edexcel 4BI1?" | `content/specs/<board>-<code>.yaml`, one per specification | Rarely (when a board revises a specification) |

## 2. Source: *Exams – boards and codes 2026*

### 2.1 Year group to qualification mapping (confirmed 18 Dec 2026)

| School name (shown in the app) | National year (used in prompts) | Age | Key stage | Column used from the document |
|-------------------------------|--------------------------------|-----|-----------|-------------------------------|
| *(KS3, name to confirm when added)* | Years 7–9 | 11–14 | KS3 | Not covered; left out for now (Q1) |
| **4th Year** | Year 10 | 14–15 | KS4 | GCSE / IGCSE |
| **5th Year** | Year 11 | 15–16 | KS4 | GCSE / IGCSE |
| **Lower Sixth** | Year 12 | 16–17 | KS5 | GCE (A-level and Level 3) |
| **Upper Sixth** | Year 13 | 17–18 | KS5 | GCE (A-level and Level 3) |

- The screens use the school's names. Prompts use the national year and age, e.g. "Year 10 (age 14–15)" and "Year 12 (Lower Sixth)", because AI tools understand those reliably; "4th Year" could be read as Scottish S4 or US 4th grade.
- Working assumption ("go with the assumptions for now"): 4th Year and Lower Sixth study the same specifications as the 2026 entries.

### 2.2 4th and 5th Year: GCSE and International GCSE (24 in the document, 23 used)

"Suffix" is the part of the entry code after the base specification code. It usually encodes a tier, option or route. Items marked **?** are **working assumptions**: you said to go with them for now (18 Dec 2026), and heads of department can correct them during review (Stage 8).

| Board | Entry code | Spec | Qualification | Subject (as in doc) | Suffix meaning (interpreted) |
|-------|-----------|------|---------------|---------------------|------------------------------|
| AQA | 8201 | 8201 | GCSE | Art & Design (Art, craft and design) | none |
| AQA | 8552 | 8552 | GCSE | Design & Technology | none |
| AQA | 8035 | 8035 | GCSE | Geography | none |
| AQA | 8136 | 8136 | GCSE | Economics | none |
| AQA | 8464F | 8464 | GCSE | Combined Science: Trilogy | F = Foundation tier. Still taught (confirmed 18 Dec 2026); both tiers supported in the app |
| Pearson Edexcel | 4BI1 | 4BI1 | International GCSE | Biology | none |
| Pearson Edexcel | 4CH1 | 4CH1 | International GCSE | Chemistry | none |
| Pearson Edexcel | 4PH1 | 4PH1 | International GCSE | Physics | none |
| Pearson Edexcel | 4SD0 | 4SD0 | International GCSE | Science (Double Award) | none. Built from the three separate sciences (§2.5) |
| Pearson Edexcel | 4HI1A | 4HI1 | International GCSE | History | A = option set **?** (which depth studies, investigation and breadth study?) |
| Pearson Edexcel | 4MA1H | 4MA1 | International GCSE | Mathematics A | H = Higher tier |
| Pearson Edexcel | 4MA1F | 4MA1 | International GCSE | Mathematics A | F = Foundation tier |
| Pearson Edexcel | 4EA1BE | 4EA1 | International GCSE | English Language A | BE = option **?** (exam or coursework route?) |
| Pearson Edexcel | 4ET1B | 4ET1 | International GCSE | English Literature | B = option **?** (and which set texts?) |
| Pearson Edexcel | 4GN1 | 4GN1 | International GCSE | German | none |
| Pearson Edexcel | 4FR1 | 4FR1 | International GCSE | French | none |
| Pearson Edexcel | 4SP1 | 4SP1 | International GCSE | Spanish | none |
| Pearson Edexcel | 4RS1B | 4RS1 | International GCSE | Religious Studies | B = option **?** (which religions or papers?) |
| Pearson Edexcel | 1BS0 | 1BS0 | GCSE | Business | none |
| Pearson Edexcel | 1CP2 | 1CP2 | GCSE | Computer Science | none |
| ~~Pearson Edexcel~~ | ~~7M20~~ | n/a | n/a | ~~Further Maths~~ | **Left out** (decided 18 Dec 2026) |
| OCR | J536A | J536 | GCSE | Music | A = entry option **?** |
| OCR | J587B | J587 | GCSE | Physical Education | B = entry option **?** |
| Cambridge (CIE) | 0994AY | 0994 | IGCSE (9–1) | Drama | AY = option / administrative zone **?** (which set texts?) |
| WJEC | n/a | n/a | n/a | (heading only, no entries) | n/a |

(The document lists "Biology (ICGSE)"; this is assumed to be a typo for IGCSE.)

### 2.3 Lower and Upper Sixth: A-level and Level 3 (28 in the document, 27 used)

| Board | Entry code | Spec | Qualification | Subject (as in doc) | Suffix meaning (interpreted) |
|-------|-----------|------|---------------|---------------------|------------------------------|
| AQA | 7201 | 7201 | A-level | Art & Design (Art, craft and design) | none |
| AQA | 7402 | 7402 | A-level | Biology | none |
| AQA | 7405 | 7405 | A-level | Chemistry | none |
| AQA | 7517A | 7517 | A-level | Computer Science | A = C# programming language |
| AQA | 7552 | 7552 | A-level | D&T: Product Design | none |
| AQA | 7262 | 7262 | A-level | Drama & Theatre | none. **?** Which set plays and practitioners? |
| AQA | 7993 | 7993 | Level 3 Extended Project | Extended Project (EPQ) | none |
| AQA | 7652T | 7652 | A-level | French | T = teacher-conducted speaking test (likely). **?** Which literary text and film? |
| AQA | 7662T | 7662 | A-level | German | as French |
| AQA | 7692T | 7692 | A-level | Spanish | as French |
| AQA | 7037 | 7037 | A-level | Geography | none. **?** Which optional physical and human topics? |
| AQA | 7172 | 7172 | A-level | Philosophy | none |
| AQA | 7408D | 7408 | A-level | Physics | D = option topic. Likely *Turning points in physics* **?** |
| AQA | 7717AB | 7717 | A-level | English Literature B | AB = Paper 1 option A (*Aspects of tragedy*) + Paper 2 option B (*Elements of political and social protest writing*) **?** |
| AQA | 7182 | 7182 | A-level | Psychology | none. **?** Which three Paper 3 options? |
| AQA | 1350/2A | 1350 | Level 3 Certificate | Mathematical Studies (Core Maths) | 2A = Paper 2A, *Statistical techniques* **?** |
| AQA | 7272 | 7272 | A-level | Music | none. **?** Which two optional areas of study? |
| Pearson Edexcel | 9BS0 | 9BS0 | A-level | Business | none |
| Pearson Edexcel | 9EC0 | 9EC0 | A-level | Economics A | none |
| Pearson Edexcel | 9FM0E0 | 9FM0 | A-level | Further Mathematics | E0 = option combination **?** (which of Further Pure, Statistics, Mechanics, Decision?) |
| Pearson Edexcel | 9HI0G6 | 9HI0 | A-level | History | G6 = route / option combination **?** (Papers 1–3 options and coursework) |
| Pearson Edexcel | 9MA0 | 9MA0 | A-level | Mathematics | none |
| Pearson Edexcel | 9PL0A | 9PL0 | A-level | Politics | A = Component 3 option. Likely *USA* (B = Global politics) **?** Also which Component 2 political idea? |
| OCR | H408B | H408 | A-level | Classical Civilisation | B = component combination **?** |
| OCR | H470B | H470 | A-level | English Language | B = entry option **?** |
| OCR | H555A | H555 | A-level | Physical Education | A = entry option **?** |
| OCR | H573A | H573 | A-level | Religious Studies | A = component combination **?** (e.g. Philosophy, Ethics, Christianity) |
| ~~Cambridge (CIE)~~ | ~~9618SY~~ | n/a | n/a | ~~AS Computer Science~~ | **Removed**: no longer taught (18 Dec 2026) |

**Handling unclear suffixes.** Each specification file contains *all* of its options. A `schoolSelection` block lists the ones the school teaches. Until a head of department confirms, every option is shown and the specification is marked *draft*. The interpretations above become the starting selection.

### 2.4 Decisions and remaining assumptions

| Item | Decision (18 Dec 2026) |
|------|------------------------|
| Years 7–9 (KS3) | Left out for now |
| Further Maths, 7M20 (4th/5th Year) | Left out. A-level Further Maths (9FM0) stays (confirmed) |
| Cambridge AS Computer Science, 9618SY | Removed; no longer taught. Lower and Upper Sixth Computer Science is AQA 7517 (C#) only |
| Option suffixes and set texts | Use the interpretations above; heads of department correct them in review |
| Combined Science: Trilogy (8464) | Still taught alongside Double Award (confirmed); both tiers supported |
| WJEC | No entries (the heading is present but empty) |

Totals: the document has **52 entry codes**. **50 are used**, covering **49 specifications** (Maths 4MA1 has two entries, one per tier). The 2 excluded codes are listed in `offerings.yaml` so the yearly check still accounts for every code.

### 2.5 Sciences in 4th and 5th Year

Students take **either Science (Double Award)** or **one, two or three separate sciences** (Biology 4BI1, Chemistry 4CH1, Physics 4PH1). AQA Combined Science: Trilogy (8464) is also taught (confirmed 18 Dec 2026) and is an ordinary subject with its own tiers.

- **Separate sciences** are three ordinary subjects.
- **Science (Double Award), 4SD0**, is not entered as a fourth copy of the content. Its specification file is **built from the three separate-science files**: it keeps their sections, groups them under Biology, Chemistry and Physics headings, and leaves out anything tagged `separate-science-only` (the Paper 2-only material printed in bold in the separate-science specifications). Each science is entered once; Double Award is checked against the 4SD0 specification in review.
- Where only part of a sub-section is separate-only (common in these specifications), the titles cannot show it. The Double Award prompt context therefore adds: "Only include content assessed in Science (Double Award); leave out Paper 2-only content from the separate-science specification."

```yaml
# content/specs/pearson-4sd0.yaml (illustrative)
id: pearson-4sd0
board: Pearson Edexcel
code: 4SD0
qualification: International GCSE
subject: Science (Double Award)
derivedFrom:
  - { spec: pearson-4bi1, group: Biology }
  - { spec: pearson-4ch1, group: Chemistry }
  - { spec: pearson-4ph1, group: Physics }
exclude: { tags: [separate-science-only] }
```

## 3. Specification content model

### 3.1 Why a flexible tree

Specifications are not structured alike, so the model is a generic three-level tree. Each specification can relabel the levels and mark what kind of node each one is.

| Subject type | Typical structure | Example |
|--------------|-------------------|---------|
| Sciences, Maths, CS, Economics, Business, Geography | Numbered content tree | AQA 7517 **4.2** → **4.2.3 Stacks** |
| Tiered GCSE / IGCSE | Content tree plus Higher-only flags | Edexcel 4MA1: Higher-only content |
| Separate vs double science (IGCSE) | Content tree plus "separate science only" tags; Double Award built from the separate files (§2.5) | 4PH1 Paper 2-only content not in 4SD0 |
| English Literature, Drama | Components → **set texts** the school chooses | 4ET1: poetry anthology, modern prose text, … |
| History, Politics, Classics, RS | Components → **options/routes** the school chooses | 9HI0: Paper 1 option → its themes |
| Modern foreign languages | **Themes** → sub-themes, plus grammar and the school's literary text or film | AQA 7652: social issues and trends → … |
| Music | **Areas of study** → set works | AQA 7272: Western classical tradition → … |
| Art & Design, D&T, EPQ | **Components / skills** (assessment objectives, portfolio stages), not content | 7993: planning, research, development, reflection |

### 3.2 Schema (described; implemented as zod schemas, see 05)

**Specification**

| Field | Type | Example | Notes |
|-------|------|---------|-------|
| `id` | string | `aqa-7402` | `<board>-<code>`, lower case |
| `board` | enum | `AQA` | AQA, Pearson Edexcel, OCR, Cambridge International, WJEC/Eduqas |
| `code` | string | `7402` | Base specification code |
| `qualification` | enum | `A-level` | GCSE, International GCSE, IGCSE, A-level, AS-level, Level 3 Certificate, Extended Project, KS3 |
| `subject` | string | `Biology` | Display name |
| `title` | string | `AQA A-level Biology` | Full official title |
| `source` | object | `{ url, version: "1.1", retrieved: 2027-01-10 }` | Official specification PDF |
| `levelLabels` | object | `{ unit: "Topic", topic: "Sub-topic", subtopic: "Section" }` | Board wording, shown in the UI |
| `tiers` | list? | `[Foundation, Higher]` | Only for tiered specifications |
| `options` | object? | `{ programmingLanguage: "C#" }` | Free-form facts added to prompts |
| `schoolSelection` | list? | `[unit-id, option-id, …]` | Options, routes or set texts taught at the school |
| `assessment` | list? | Papers: name, duration, marks, units covered | Used by exam-question tools (Stage 6+) |
| `derivedFrom` / `exclude` | list? / object? | See §2.5 | Build this specification from others, leaving out tagged content (Double Award) |
| `review` | object | `{ status: reviewed, by: "Head of Biology", on: 2027-01-20 }` | `draft` → `checked` → `reviewed` |
| `units` | list of Node | | Level 1 |

**Node** (unit, topic or sub-topic)

| Field | Type | Example | Notes |
|-------|------|---------|-------|
| `id` | string | `4-2-3` | Unique within the specification; used in URLs |
| `ref` | string? | `4.2.3` | The board's numbering, shown to the user |
| `title` | string | `Stacks` | As in the specification |
| `kind` | enum | `content` | content, option, set-text, theme, component, skill |
| `summary` | string? | One line in our own words | Optional; helps the AI (see 3.4) |
| `group` | string? | `Physics` | Heading the unit is grouped under (Double Award) |
| `years` | list? | `[13]` | Typical teaching year (shown as Lower/Upper Sixth), set by the department |
| `tags` | list? | `[higher-only]` | higher-only, separate-science-only, required-practical, as-content, nea, paper-1, … (`nea` makes student tools show the coursework warning prominently) |
| `keyTerms` | list? | `[LIFO, push, pop, stack pointer]` | Optional; used by vocabulary tools |
| `children` | list of Node? | | Max depth 3 (unit → topic → sub-topic) |

### 3.3 Example: AQA A-level Computer Science, a pilot specification (illustrative excerpt; checked against the official PDF in Stage 2)

```yaml
id: aqa-7517
board: AQA
code: "7517"
qualification: A-level
subject: Computer Science
title: AQA A-level Computer Science
source:
  url: https://www.aqa.org.uk/  # exact PDF URL recorded in Stage 2
  version: "TBC"
  retrieved: TBC
options:
  programmingLanguage: C#        # from entry code 7517A; added to every prompt
levelLabels: { unit: Section, topic: Topic, subtopic: Sub-topic }
review: { status: draft }
units:
  - id: "4-1"
    ref: "4.1"
    title: Fundamentals of programming
    children:
      - id: "4-1-1"
        ref: "4.1.1"
        title: Programming
        children:
          - { id: "4-1-1-1", ref: "4.1.1.1", title: Data types }
          - { id: "4-1-1-2", ref: "4.1.1.2", title: Programming concepts }
          # … through 4.1.1.16 Recursive techniques
      - id: "4-1-2"
        ref: "4.1.2"
        title: Programming paradigms
        children:
          - { id: "4-1-2-1", ref: "4.1.2.1", title: Programming paradigms }
          - { id: "4-1-2-2", ref: "4.1.2.2", title: Procedural-oriented programming }
          - { id: "4-1-2-3", ref: "4.1.2.3", title: Object-oriented programming }
  - id: "4-2"
    ref: "4.2"
    title: Fundamentals of data structures
    children:
      - { id: "4-2-1", ref: "4.2.1", title: Data structures and abstract data types }
      - { id: "4-2-2", ref: "4.2.2", title: Queues }
      - { id: "4-2-3", ref: "4.2.3", title: Stacks }
      - { id: "4-2-4", ref: "4.2.4", title: Graphs }
      - { id: "4-2-5", ref: "4.2.5", title: Trees }
      - { id: "4-2-6", ref: "4.2.6", title: Hash tables }
      - { id: "4-2-7", ref: "4.2.7", title: Dictionaries }
      - { id: "4-2-8", ref: "4.2.8", title: Vectors }
  # … 4.3 Fundamentals of algorithms … 4.13 Systematic approach to problem solving
  - id: "4-14"
    ref: "4.14"
    title: Non-exam assessment – the computer systems project
    kind: component
    tags: [nea]
# Lower/Upper Sixth `years` per unit set by the department during review
```

### 3.4 How much specification text to include (see Q7)

| Level | Content | Effort | Prompt quality |
|-------|---------|--------|----------------|
| **A: titles** | Unit, topic and sub-topic titles and refs | Low | Good. The AI knows most major specifications, and the code plus refs anchor it |
| **B: titles + summaries** | Plus a one-line summary per topic, in our own words | Medium | Better, especially for less well-known specifications (IGCSE, CIE, OCR options) |
| **C: specification statements** | The board's "students should be able to…" statements | High | Best alignment. This is copyrighted text, which boards permit for internal school use, so the site should then be behind school sign-in |

**Recommendation:** level A for every specification at launch. Add level B where the pilot shows the AI drifting off-specification. Trial level C on one pilot specification to measure the difference.

## 4. Offerings map format

```yaml
# content/offerings.yaml
academicYear: 2026-27
yearGroups:
  - { year: 7,  label: "Year 7",      keyStage: KS3, ages: "11–12", enabled: false }  # KS3 left for now
  # … 8, 9 likewise
  - { year: 10, label: "4th Year",    keyStage: KS4, ages: "14–15", enabled: true }
  - { year: 11, label: "5th Year",    keyStage: KS4, ages: "15–16", enabled: true }
  - { year: 12, label: "Lower Sixth", keyStage: KS5, ages: "16–17", enabled: true }
  - { year: 13, label: "Upper Sixth", keyStage: KS5, ages: "17–18", enabled: true }
offerings:
  - spec: aqa-7517
    entryCode: 7517A
    years: [12, 13]
    options: { programmingLanguage: "C#" }
  - spec: pearson-1cp2
    entryCode: 1CP2
    years: [10, 11]
  - spec: pearson-4ph1
    entryCode: 4PH1
    years: [10, 11]
  - spec: pearson-4sd0
    entryCode: 4SD0
    years: [10, 11]
  - spec: pearson-4ma1
    entryCode: [4MA1F, 4MA1H]
    years: [10, 11]
    tiers: [Foundation, Higher]
excluded:            # in the exam-entries document, deliberately not offered
  - { entryCode: 7M20,   reason: "Further Maths left out (18 Dec 2026)" }
  - { entryCode: 9618SY, reason: "Cambridge AS Computer Science no longer taught (18 Dec 2026)" }
```

## 5. Sourcing and verification workflow

Accuracy matters more than speed: one invented topic undermines trust in the whole tool.

```mermaid
flowchart LR
    A[Download official<br/>spec PDF] --> B[Extract text<br/>pdftotext]
    B --> C[Draft YAML<br/>script, AI-assisted]
    C --> D[Maintainer checks<br/>against PDF → 'checked']
    D --> E[HoD reviews on<br/>/review page → 'reviewed']
    E --> F[Live]
```

1. **Source**: only the official specification PDF from the board's website (AQA, Pearson Qualifications, OCR, Cambridge International). Record the URL, version or issue number and the date retrieved.
2. **Extract**: `pdftotext -layout` into a working folder (not committed).
3. **Draft**: a helper script turns the contents pages and headings into a YAML draft. AI help is allowed here, but the output is only a draft.
4. **Check**: the maintainer compares the YAML against the PDF's contents pages (refs, titles, order, tiers, tags) and sets `status: checked`.
5. **Review**: the head of department checks it on the `/review/<spec>` page, confirms the school's options or set texts, and the status becomes `reviewed` (with name and date).
6. **Publish**: production shows only `checked` or `reviewed` specifications, configurable. Drafts are visible in staging only.

## 6. Automated data checks (run in CI on every change)

- Every file matches the schema (zod); types, required fields and enums are correct.
- Every `spec` in `offerings.yaml` has a specification file, and every specification file is used somewhere (warning only).
- All 52 entry codes from the 2026 document appear in `offerings.yaml`, either as an offering or in `excluded` (a fixed test list, updated yearly).
- Every `derivedFrom` specification exists, and the derived Double Award tree contains no `separate-science-only` nodes.
- Node `id`s are unique within a specification and URL-safe; depth is at most 3.
- `ref` ordering is consistent (warning only).
- Tier tags only appear in tiered specifications.
- `schoolSelection` ids exist.
- `review.status` is `reviewed` for every enabled specification before the launch gate (Stage 10).
- A coverage report (specs × status) is generated as a build artefact.

## 7. Years 7–9 (KS3)

The document does not cover KS3. **Decided 18 Dec 2026: left out for now.** Options for later:

| Option | What it means | Effort |
|--------|---------------|--------|
| a. **Leave out at launch** (chosen) | Years 7–9 hidden from the dropdown | None |
| b. **School schemes of work** | Each department lists its KS3 units and topics in the same YAML format (`kind: content`, `board: School`) | Medium; needs every department |
| c. **National Curriculum** | Use the KS3 programmes of study | Medium, but too broad to be useful as units, and the school may not follow it |

The data model supports (b) and (c) without code changes: a "specification" with `board: School` and `qualification: KS3`. The school's names for Years 7–9 need confirming at that point.

## 8. Annual update runbook (summary)

1. Get the new entries list in June or July.
2. Update `offerings.yaml` and the fixed test list of entry codes.
3. For any new or revised specification, run the sourcing workflow (section 5).
4. Check each specification's `source.version` against the board website for revisions.
5. Open a pull request. CI validates it. Deploy to staging, spot-check, then promote to production before September.
