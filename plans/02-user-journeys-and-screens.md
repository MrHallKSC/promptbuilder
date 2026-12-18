# 02: User journeys and screens

## 1. Overall flow

```mermaid
flowchart LR
    H[Home<br/>Teacher or Student] --> Y[Year group<br/>dropdown]
    Y --> S[Subject]
    S -->|board and spec<br/>found automatically| U[Unit]
    U --> T[Topics /<br/>sub-topics]
    T --> M[Prompt type<br/>icon menu]
    M --> O[Options]
    O --> P[Prompt<br/>editable]
    P --> C[Copy]
    P --> L1[Open in Copilot]
    P --> L2[Open in ChatGPT]
    P --> L3[Open in Gemini]
```

Year and subject are on **one screen**: the subject list appears as soon as a year is chosen. The breadcrumb at the top of every screen lets the user jump back to any earlier step without losing later choices where they still apply.

## 2. Journeys

### Journey A: Teacher makes hinge questions (main path)

1. Opens the site → taps **Teacher** (remembered next time).
2. Chooses **Lower Sixth** from the dropdown. Subject tiles appear for the Lower Sixth offer.
3. Taps **Biology**. A card shows: *AQA · A-level · Biology · 7402* with a "View specification" link.
4. Unit list: taps **3.5 Energy transfers in and between organisms** (badge: Upper Sixth).
5. Topic checklist: ticks **3.5.1 Photosynthesis**. Optional focus: "light-independent reaction".
6. Tool menu: taps **Hinge questions** under *Check understanding*.
7. Options: 3 questions, 4 options each, class profile "mixed". The prompt updates live.
8. Taps **Open in ChatGPT**. The prompt is copied, ChatGPT opens in a new tab with the prompt pre-filled (or a toast says "Copied — paste into ChatGPT").
9. Back in PromptBuilder, the follow-ups panel suggests "Now turn these into a Microsoft Forms quiz".

Target for a returning teacher: about 6 taps and under 60 seconds.

### Journey B: Student tests themself before a test

1. Taps **Student** → **4th Year** → **Chemistry** (*Pearson Edexcel · International GCSE · 4CH1*).
2. Picks **Section 1 Principles of chemistry** → **(c) Atomic structure**.
3. Sees the student menu and taps **Test me**. Options: 10 questions, "mix of question types".
4. Reads a one-line reminder ("AI is a tutor, not a shortcut. Never use it for coursework or NEA unless your teacher says so.").
5. Taps **Open in Copilot**: Microsoft 365 Copilot Chat, signed in with their school account. It is the only provider shown to students.

### Journey C: Teacher shares a set-up with a colleague

1. Builds the prompt as in Journey A.
2. Taps **Copy link to this prompt** and pastes the link into Teams.
3. The colleague opens the link and lands on the same tool, topic and options, ready to adjust.

### Journey D: Head of department checks the data

1. Opens `/review/aqa-7402` (a link supplied by the maintainer).
2. Sees the full specification tree, its source PDF link and version, its tags (Higher-only, required practicals, Lower/Upper Sixth) and the school options selected.
3. Uses **Report a problem** (a pre-filled email or Microsoft Form) to send corrections. The maintainer updates the YAML file and marks it reviewed.

### Journey E: Maintainer prepares for a new academic year

1. Receives the new *Exams – boards and codes* list.
2. Edits `content/offerings.yaml` (year → subject → specification). CI checks every referenced specification exists.
3. Adds any new specification files, which go through review.
4. Pushes the change. CI builds and publishes a new image, and Unraid pulls the update.

## 3. Screens

Wireframes are low-fidelity. Icons are shown as `[icon]`.

### 3.1 Home

```
┌──────────────────────────────────────────────────────────┐
│  [logo]  PromptBuilder                         About  ☾  │
├──────────────────────────────────────────────────────────┤
│                                                          │
│        Build a great AI prompt in under a minute         │
│                                                          │
│   ┌──────────────────────┐    ┌──────────────────────┐   │
│   │  [chalkboard icon]   │    │   [student icon]     │   │
│   │      I'm a teacher   │    │    I'm a student     │   │
│   │  Plan, assess, adapt │    │  Learn, revise, test │   │
│   └──────────────────────┘    └──────────────────────┘   │
│                                                          │
│   Recent:  L6 Biology · 3.5.1 · Hinge questions  →       │
└──────────────────────────────────────────────────────────┘
```

### 3.2 Class: year and subject

```
┌──────────────────────────────────────────────────────────┐
│  Teacher › Class                                         │
├──────────────────────────────────────────────────────────┤
│  Year group   [ Lower Sixth          ▾ ]                 │
│                                                          │
│  Subject                                                 │
│  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐  │
│  │Biology │ │Business│ │Comp Sci│ │Drama   │ │Physics │  │
│  └────────┘ └────────┘ └────────┘ └────────┘ └────────┘  │
│  ┌────────┐ ┌────────┐ ┌────────┐  …                     │
│  │Economics│ │English │ │French  │                       │
│  └────────┘ └────────┘ └────────┘                        │
│                                                          │
│  ┌────────────────────────────────────────────────────┐  │
│  │ AQA · A-level · Biology · 7402  View specification↗│  │
│  └────────────────────────────────────────────────────┘  │
│                                     [ Choose unit → ]    │
└──────────────────────────────────────────────────────────┘
```

- If the subject is tiered, a **Tier** toggle (Foundation | Higher) appears in the specification card.
- The dropdown lists **4th Year, 5th Year, Lower Sixth, Upper Sixth**. Years 7–9 are hidden for now.
- In 4th and 5th Year, the science tiles are **Biology**, **Chemistry** and **Physics** (separate IGCSEs; a student may take one, two or all three) and **Science (Double Award)**. Choosing Double Award shows its units grouped under Biology, Chemistry and Physics headings (see 03 §2.5).
- Subjects without reviewed content show "coming soon".

### 3.3 Unit

```
┌──────────────────────────────────────────────────────────┐
│  Teacher › Lower Sixth › Biology (AQA 7402) › Unit       │
├──────────────────────────────────────────────────────────┤
│  3.1  Biological molecules                      L6   ›   │
│  3.2  Cells                                     L6   ›   │
│  3.3  Organisms exchange substances with …      L6   ›   │
│  3.4  Genetic information, variation and …      L6   ›   │
│  3.5  Energy transfers in and between organisms U6   ›   │
│  3.6  Organisms respond to changes in …         U6   ›   │
│  3.7  Genetics, populations, evolution and …    U6   ›   │
│  3.8  The control of gene expression            U6   ›   │
└──────────────────────────────────────────────────────────┘
```

### 3.4 Topics

```
┌──────────────────────────────────────────────────────────┐
│  … › Biology (AQA 7402) › 3.5 Energy transfers › Topics  │
├──────────────────────────────────────────────────────────┤
│  (•) Whole unit   ( ) Choose topics                      │
│                                                          │
│   [✓] 3.5.1 Photosynthesis                               │
│   [ ] 3.5.2 Respiration                                  │
│   [ ] 3.5.3 Energy and ecosystems                        │
│   [ ] 3.5.4 Nutrient cycles                              │
│                                                          │
│  Anything more specific? (optional)                      │
│  [ light-independent reaction                          ] │
│                                       [ Choose tool → ]  │
└──────────────────────────────────────────────────────────┘
```

- Sub-topics are shown as an expandable second level (▸). Ticking a parent ticks all of its children.
- Tags are shown as small chips: `Higher only`, `Required practical`, `Paper 2 only`.

### 3.5 Prompt type menu (the visual menu)

```
┌──────────────────────────────────────────────────────────┐
│  … › 3.5.1 Photosynthesis › What do you need?   [search] │
├──────────────────────────────────────────────────────────┤
│  PLAN                                                    │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐     │
│  │[notebook]│ │ [wand]   │ │ [path]   │ │ [swap]   │     │
│  │Lesson    │ │Improve my│ │Sequence  │ │Cover     │     │
│  │plan      │ │lesson    │ │of lessons│ │lesson    │     │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘     │
│  TEACH                                                   │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐     │
│  │[slides]  │ │[bulb]    │ │[youtube] │ │ [Aa]     │     │
│  │Lesson    │ │Explain-  │ │Find a    │ │Key       │     │
│  │PowerPoint│ │ations    │ │video     │ │vocabulary│     │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘     │
│  CHECK UNDERSTANDING                                     │
│  [Do Now] [Hinge questions] [Question planning]          │
│  [Misconceptions] [Exit ticket] …                        │
│  ADAPTIVE TEACHING · ASSESS · RESOURCES …                │
└──────────────────────────────────────────────────────────┘
```

- Tiles are large (at least 44 × 44 px tap target), with a one-line description on hover or focus and below the name on mobile.
- The selected or favourite state uses the filled icon weight; the default state uses the regular weight.
- Arrow keys move between tiles; Enter opens a tile.

### 3.6 Options and prompt (desktop: two columns; mobile: stacked)

```
┌───────────────────────────┬──────────────────────────────┐
│ Hinge questions        ☆  │  Your prompt         1,412 ch│
│ Quick multiple-choice …   │ ┌──────────────────────────┐ │
│                           │ │You are an experienced UK │ │
│ How many questions? [3 ▾] │ │secondary Biology teacher │ │
│ Options per question[4 ▾] │ │…                         │ │
│ Class profile [Mixed   ▾] │ │ (editable)               │ │
│ [ ] Ask me questions first│ └──────────────────────────┘ │
│                           │ [Copy] [🔗 Copy link]        │
│                           │                              │
│                           │ Open in:                     │
│                           │ [Copilot] [ChatGPT] [Gemini] │
│                           │                              │
│                           │ Next, try asking:            │
│                           │ • "Make question 2 harder"  ⧉│
│                           │ • "Turn these into a Forms  ⧉│
│                           │    quiz"                     │
└───────────────────────────┴──────────────────────────────┘
```

- Once the user edits the prompt text by hand, changes to the options no longer overwrite it. A **Reset to generated** link brings back the generated version.
- After an **Open in…** click, a toast says: "Prompt copied. If it isn't already in the box, paste it with Ctrl+V (⌘V on Mac/iPad)."
- Tools with a paste box (e.g. *Improve my lesson plan*) show it in the left column with a red-outlined privacy note.

### 3.7 Student reminder

A dismissible banner at the top of the student menu (it comes back each new session):

> **Use AI to learn, not to do the work for you.** These prompts make the AI act like a tutor. Never use AI for coursework or NEA unless your teacher has said you can. Don't share personal information.

### 3.8 Specification review page (`/review/:specId`)

A plain, printable page showing the spec header (board, code, version, source link, review status, reviewer, date), the school options chosen, and the full tree with refs and tags. It has a **Report a problem** link.

## 4. URL scheme

Each step has its own URL, so links can be shared and Back works.

| Screen | Path |
|--------|------|
| Home | `/` |
| Year and subject | `/teacher` · `/teacher/y12` |
| Units | `/teacher/y12/aqa-7402` |
| Topics | `/teacher/y12/aqa-7402/3-5` |
| Tool menu | `/teacher/y12/aqa-7402/3-5/tools?topics=3-5-1&focus=…&tier=higher` |
| Options and prompt | `/teacher/y12/aqa-7402/3-5/tools/hinge-questions?topics=3-5-1&count=3&options=4` |
| Student equivalents | `/student/…` (same shape; only student tools) |
| Review | `/review/aqa-7402` |
| Help | `/about` |

URLs use the national year number (`y10`–`y13`), so links keep working if the school's year names ever change.

Pasted text (lesson plans, student answers) is **never** put into the URL.

## 5. Visual design

- **Look:** calm, uncluttered, card-based, with generous spacing, in the spirit of Apple's design language.
- **Icons:** Phosphor Icons (MIT), which are close in feel to SF Symbols and come in six weights. Regular weight is used for tiles and Fill for selected or favourite states. See 05 for why SF Symbols themselves can't be used.
- **Colour:** neutral greys plus one accent colour, set in configuration (the school colour if wanted, see Q18). Each category has a subtle tint so the menu is easy to scan. Every colour meets 4.5:1 contrast.
- **Typography:** the system font stack (San Francisco on Apple devices, Segoe UI on Windows) for a native feel and zero font downloads.
- **Dark mode:** follows the device setting, with a manual toggle.
- **Provider buttons:** use each provider's official logo and name, following their brand guidelines. All buttons are the same size and always in the same order. **Copilot comes first, labelled "School account"**, because it is the school's approved tool (Microsoft 365 Copilot Chat).
- **Motion:** minimal (fades and slides under 200 ms), and turned off when reduced motion is set.
