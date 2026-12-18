# 04: Prompt tool catalogue

A **tool** is one kind of prompt the app can build. This document lists every tool, with its icon, options and the outline of its prompt. It also sets out the shared building blocks and the quality bar.

**Priority key**

| Code | Meaning |
|------|---------|
| **A** | MVP, first batch: teacher tools in Stage 4 (proves the prompt engine), student tools at the start of Stage 7 |
| **B** | MVP, second batch: teacher tools in Stage 6, student tools later in Stage 7 |
| **L** | Later (backlog, after launch or if time allows) |

★ marks the tools named in the original brief. Icon names are [Phosphor Icons](https://phosphoricons.com) (MIT). A build test checks that each one exists.

## 1. Prompt design principles

Every generated prompt follows the same structure, because it consistently gets better results from all three AI tools:

1. **Role**: who the AI should be ("an experienced UK secondary Biology teacher and assessment designer…").
2. **Context**: year group and age range, board, qualification, specification code, tier, unit, topics, focus, and the school's chosen options (language, set texts). It comes from the data, so it is always correct and complete. Prompts give the **national year** ("Year 10", "Year 12 (Lower Sixth)"); the school's names (4th Year, 5th Year) appear only on screen, because AI tools could misread "4th Year".
3. **Task**: one clear job with numbered steps.
4. **Constraints**: stay within the named specification; use British English and UK school terminology; pitch for the year group; reflect the school's approach of WalkThrus, *Teach Like a Champion* techniques and adaptive teaching (§2.1).
5. **Output format**: headings, tables or numbered lists, so the output can be copied into a resource.
6. **Accuracy check**: "Check accuracy against the {{board}} {{code}} specification; if unsure whether something is on the specification, say so rather than guessing."
7. **Optional "ask me first"**: "Before you start, ask me up to 3 short questions if anything important is missing."
8. **No personal data**: prompts never ask for names. Paste boxes warn against them.

Other rules:

- Prompts are written in the **first person** ("I teach a Year 12 (Lower Sixth) class…"), which reads naturally when it is pasted.
- Aim for **under 2,500 characters**. Hard limit 4,000 by default, configurable, so prompts fit in a pre-fill link; see 05.
- No provider-specific tricks in the main text. If a tool works noticeably better in one provider, say so in a **works best with** hint on screen instead.

## 2. Shared building blocks (partials)

| Partial | Used by | Content |
|---------|---------|---------|
| `teacher-role` | All teacher tools | "You are an experienced UK secondary {{subject}} teacher with expert knowledge of the {{board}} {{qualification}} {{subject}} specification ({{code}})." |
| `class-context` | All teacher tools | Year, ages, qualification, board, code, tier, unit, topics, focus, school options, class profile |
| `student-intro` | All student tools | "I'm a {{promptYear}} student (age {{ages}}) studying {{board}} {{qualification}} {{subject}} ({{code}})…" |
| `student-ground-rules` | All student tools | See section 5 |
| `accuracy-check` | All tools | Stay within the specification; flag uncertainty; UK conventions |
| `ask-first` | When toggled on | Ask up to 3 clarifying questions first |
| `pedagogy` | Planning, checking-understanding and adaptive-teaching tools | The school's teaching approach (§2.1); text kept in `site.yaml` |

### 2.1 The school's teaching approach (`pedagogy` partial)

Decided 18 Dec 2026: lessons are **55 minutes**; there is **no fixed lesson structure**; staff use **WalkThrus** and Doug Lemov's ***Teach Like a Champion*** (TLAC); and this year's whole-school focus is **adaptive teaching**. Draft text, editable in `site.yaml`:

```text
How we teach: we don't use a fixed lesson structure, but we use WalkThrus and Doug Lemov's
Teach Like a Champion. Where they fit, name the specific techniques you are using (for example
Do Now, Cold Call, Show Me with mini-whiteboards, Turn and Talk, Everybody Writes, Check for
Understanding, I do / We do / You do, worked examples, Exit Ticket).
This year we have focused on adaptive teaching: anticipate likely barriers, check understanding
often and adapt in the moment, and use scaffolds that are gradually removed. Keep the same high
expectations for everyone, rather than giving some students easier tasks.
```

### 2.2 Context variables available to every template

`role`, `year` (10–13), `yearLabel` (school name, screens only), `promptYear` ("Year 10", "Year 12 (Lower Sixth)"), `ages`, `keyStage`, `board`, `qualification`, `subject`, `specTitle`, `code`, `entryCode`, `tier`, `options.*` (e.g. `programmingLanguage`), `unit.ref`, `unit.title`, `topics[]` (each with `ref`, `title`, `summary`, `tags`), `wholeUnit` (bool), `focus`, `retrievalUnits[]` (for Do Now), `assessment[]` (papers), `group` and `doubleAward` (Double Award Science; adds the "Double Award content only" instruction, see 03 §2.5), `school.lessonLength` (55), `school.pedagogy`, plus the tool's own option values.

## 3. Teacher tools

### 3.1 Summary

| Category | Tool | Icon | Produces | Priority |
|----------|------|------|----------|----------|
| **Plan** | ★ Lesson plan | `Notebook` | Timed lesson plan with objectives, activities, CFU points, adaptations | **A** |
| | ★ Improve my lesson plan | `MagicWand` | Specific feedback on a pasted plan, plus an improved version | **B** |
| | Sequence of lessons | `Path` | Lesson-by-lesson sequence for a unit, with retrieval and assessment points | L |
| | Cover lesson | `UserSwitch` | A self-contained lesson a non-specialist can deliver, with answers | **B** |
| **Teach** | ★ Lesson PowerPoint | `PresentationChart` | Slide-by-slide content with speaker notes (or a .pptx where the AI can make files) | **B** |
| | Explanations and analogies | `Lightbulb` | Several ways to explain a concept, with analogies and where they break down | L |
| | Worked examples | `ListNumbers` | I do / we do / you do examples with faded steps | L |
| | ★ Find a stimulus video | `YoutubeLogo` | Real, checked YouTube videos with timestamps and questions, plus a YouTube search link | **B** |
| | Reading text and questions | `BookOpenText` | An age-appropriate article on the topic with comprehension questions | L |
| | Key vocabulary | `TextAa` | Tier 2 and 3 vocabulary with definitions, etymology, examples and confusions | **B** |
| | Practical / fieldwork support | `Flask` | Method, risk points, expected results and questions (subject-gated) | L |
| | Discussion and debate | `Chats` | Discussion questions, debate motions, structured talk tasks | L |
| **Check understanding** | ★ Do Now activity | `Lightning` | 5-minute retrieval starter, optionally interleaving earlier units, with answers | **A** |
| | ★ Hinge questions | `Signpost` | Multiple-choice questions with diagnostic distractors and what to do next | **A** |
| | ★ Question planning | `SealQuestion` | A sequenced questioning plan: recall → deeper, probing follow-ups, cold-call | **B** |
| | ★ Common misconceptions | `Warning` | Misconceptions, why they arise, how to surface and fix each | **A** |
| | ★ Exit ticket | `Ticket` | 3-question exit ticket, answers, and how to act on the results | **A** |
| | Multiple-choice quiz | `ListChecks` | A quiz formatted for Microsoft Forms, Kahoot or Quizlet import | L |
| **Adaptive teaching** | Adaptive teaching plan | `ArrowsSplit` | Likely barriers, planned checks for understanding with responses for each outcome, scaffolds and how to fade them, stretch for those ready | **B** |
| | ★ Extension task creator | `RocketLaunch` | Stretch and challenge tasks that deepen rather than add volume | **B** |
| | Scaffolds and support | `Ladder` | Sentence starters, partially worked examples, chunked tasks (SEND, EAL, lower prior attainment) | **B** |
| | Adapt a resource | `Sliders` | Adapts a pasted task or text (reading age, EAL, dyslexia-friendly, challenge) | L |
| **Assess** | Exam-style questions and mark scheme | `Exam` | Board-style questions with command words, marks and a mark scheme | **B** |
| | Model answers | `Medal` | Model answers at different grade bands with annotations | L |
| | End-of-unit test | `ClipboardText` | A full test with a mark scheme, mapped to topics | L |
| | Whole-class feedback | `Megaphone` | A feedback sheet and re-teach plan from anonymised notes on common errors | L |
| **Resources** | Knowledge organiser | `SquaresFour` | One-page knowledge organiser (key facts, vocabulary, diagrams to include, self-quiz) | **B** |
| | Homework task | `House` | A purposeful homework with success criteria and answers | L |

Totals: 28 teacher tools (A: 5, B: 11, L: 12). *Adaptive teaching plan* was added on 18 Dec 2026 because adaptive teaching is this year's school focus.

### 3.2 MVP teacher tool details

Each entry gives **options** (defaults in bold), what the prompt **must include**, and **follow-ups** shown after generation.

#### ★ Lesson plan (`lesson-plan`): A
- **Options:** lesson length (**55** / 110 (double) / custom); where it sits in the sequence (**first** / middle / final / standalone); class profile (**mixed** / higher / lower prior attainment); needs to plan for (none / SEND / EAL / both, as general needs only); include homework (yes / **no**).
- **Must include:** objectives tied to the selected topics; a timed sequence adding up to the lesson length (no fixed structure imposed) that names the WalkThrus or TLAC technique used at each step; planned CFU points and how to adapt depending on what they show; likely misconceptions; scaffolds and how they are faded; resources list.
- **Follow-ups:** "Write the Do Now questions with answers", "Turn this into slides", "Make the independent practice harder".

#### ★ Do Now activity (`do-now`): A
- **Options:** number of questions (3 / **5** / 8); retrieval from (**this topic** / earlier units, picked from the specification list / mixed); question style (**short answer** / multiple choice / mixed); time (**5 min**).
- **Must include:** a TLAC-style Do Now (written, done independently with no instructions needed, quick to review); answers; a range of difficulty; interleaving earlier units when chosen; a note on what each question retrieves.
- **Follow-ups:** "Make a second version for next lesson", "Add one stretch question".

#### ★ Hinge questions (`hinge-questions`): A
- **Options:** number (1 / **3** / 5); options per question (3 / **4** / 5); response method (**Show Me with mini-whiteboards** / fingers / Forms).
- **Must include:** exactly one correct answer; every distractor tied to a named misconception; answerable in under a minute; what to do if many choose each distractor; a summary table.
- **Follow-ups:** "Make question 2 harder", "Write a follow-up question for students who chose B".

#### ★ Common misconceptions (`misconceptions`): A
- **Options:** number (**5** / 8); include diagnostic question for each (**yes** / no).
- **Must include:** each misconception, why students hold it (prior knowledge, everyday language), how to surface it, how to address it (explanation, example, non-example), and a diagnostic question.
- **Follow-ups:** "Turn these into a true/false starter", "Which of these appear in exam mark schemes?"

#### ★ Exit ticket (`exit-ticket`): A
- **Options:** number (**3** / 4); style (**recall → apply → explain** / all multiple choice / single extended question).
- **Must include:** a TLAC-style Exit Ticket mapped to the lesson objectives; model answers; how to sort responses (got it / nearly / not yet); suggested next-lesson actions for each group.
- **Follow-ups:** "Write a 5-minute re-teach for the 'not yet' group".

#### ★ Improve my lesson plan (`improve-lesson`): B
- **Options:** paste box for the plan (**required**, no personal data); focus areas (multi-select: **challenge**, pace, checking understanding, adaptive teaching, literacy, retrieval, engagement); output (**feedback + improved plan** / feedback only).
- **Must include:** keep what already works; specific, prioritised changes (top 3 first); the reason for each change; specification alignment check.
- **Note:** the pasted plan makes the prompt long, so it always uses copy-and-open (no pre-fill).

#### Cover lesson (`cover-lesson`): B
- **Options:** length (**55 min**); independence level (**fully independent** / some teacher talk); resources available (**exercise books only** / computers).
- **Must include:** plain-English instructions for a non-specialist; student-facing task sheet text; answers; behaviour-friendly structure (clear chunks, timings); an extension task.

#### ★ Lesson PowerPoint (`slides`): B
- **Options:** number of slides (8 / **12** / 16); include speaker notes (**yes**); style (**minimal text, dual coding** / text-rich for revision); output (**slide-by-slide text** / ask for a downloadable .pptx).
- **Must include:** title, content and a visual suggestion per slide (diagram or image description); CFU slides; no walls of text; speaker notes with explanations and questions to ask.
- **Works best with:** the free Microsoft 365 Copilot Chat gives slide-by-slide text to paste into PowerPoint (Copilot *inside* PowerPoint needs a paid licence). ChatGPT can usually create a .pptx file. Gemini can export to Google Slides.

#### ★ Find a stimulus video (`video-finder`): B
- **Options:** length (**under 5 min** / 5–15 min / any); purpose (**hook** / explanation / real-world application / revision); number (**3**).
- **Must include:** "Search YouTube and only recommend videos you have actually found. Give title, channel, URL, duration and suggested start/end timestamps. Say why each suits Year X and flag anything inaccurate or off-specification. If you cannot search the web, say so and give me 5 search terms instead."
- **App extra:** a **Search YouTube** button (`https://www.youtube.com/results?search_query=<topic + qualification + subject>`).
- **Works best with:** an AI with web search turned on (Gemini, ChatGPT with search, Copilot).

#### Key vocabulary (`vocabulary`): B
- **Options:** number of words (**10** / 15); include etymology (**yes**); include common confusions (**yes**).
- **Must include:** Tier 3 subject terms and Tier 2 academic words used in exam questions; student-friendly definitions; an example sentence in context; word parts or etymology; commonly confused pairs; a 5-question vocabulary check.

#### ★ Question planning (`question-planning`): B
- **Options:** number of questions (**8** / 12); framework (**recall → understanding → application → analysis/evaluation** / Bloom's); include probing follow-ups (**yes**).
- **Must include:** sequenced questions with expected answers, planned using named TLAC techniques: **Cold Call**, **Wait Time**, **No Opt Out**, **Right Is Right**, **Stretch It** (probing follow-ups such as "Why?", "How do you know?") and **Format Matters** ("say it again better").

#### Adaptive teaching plan (`adaptive-plan`): B
- **Options:** barriers to plan for (multi: **prior knowledge gaps**, **vocabulary and reading**, working memory, likely misconceptions, EAL); paste box for an existing lesson plan (optional, no personal data).
- **Must include:** the likely barriers for this topic and why; 3–4 planned check-for-understanding points, each with what to do if most students have got it, if some haven't, and if most haven't; scaffolds to use and how to fade them; how to stretch students who are ready without giving them a separate, easier or harder task; the WalkThrus or TLAC techniques to use (e.g. Show Me, Cold Call, Check for Understanding).
- **Follow-ups:** "Write the hinge question for check point 2", "Make the scaffolds for the main task".

#### ★ Extension task creator (`extension-task`): B
- **Options:** type (**deeper problem** / real-world application / research / beyond-the-specification link / university-style question for A-level); time (**10–15 min**).
- **Must include:** challenge through depth rather than more of the same; clear success criteria; an answer or exemplar; links to the specification and to later study where relevant.

#### Scaffolds and support (`scaffolds`): B
- **Options:** needs to support (multi: **lower prior attainment**, EAL, dyslexia-friendly, working memory); task to scaffold (optional paste box).
- **Must include:** sentence starters, partially worked examples, chunked instructions, a word bank, visual organisers; keep the same end goal (no lowering of expectations); a way to remove scaffolds over time.
- **Note:** asks for general needs only, never individual student details.

#### Exam-style questions and mark scheme (`exam-questions`): B
- **Options:** question types (multi: **short answer**, data or source response, **extended response**, multiple choice); total marks (**20**); tier if relevant.
- **Must include:** the board's command words and question styles for this specification (and the relevant paper, using `assessment` data when present); mark allocations; a mark scheme with indicative content and levels for extended responses; "clearly label these as practice questions, not real past-paper questions".

#### Knowledge organiser (`knowledge-organiser`): B
- **Options:** layout (**sections with tables** / bullet points); include a self-quiz (**yes**).
- **Must include:** key facts, key vocabulary with definitions, key diagrams or processes to include (described), common misconceptions, links to other topics, a 10-question self-quiz. Fits on one A4 page.

### 3.3 Later teacher tools (outline)

| Tool | Key idea |
|------|----------|
| Sequence of lessons | Number of lessons; builds in retrieval, CFU and an end assessment; links to prior and next units in the specification |
| Explanations and analogies | Three explanations at different levels, concrete examples and non-examples, analogies with limitations |
| Worked examples | Faded worked examples, self-explanation prompts, common-error examples |
| Reading text and questions | Reading age option; disciplinary literacy; vocabulary glossary; questions from retrieval to inference |
| Practical / fieldwork support | Gated to sciences (required practicals), Geography (fieldwork) and PE; method, variables, risks, expected results, analysis questions |
| Discussion and debate | Motions, roles, sentence stems for academic talk |
| Multiple-choice quiz | Output formatted for Microsoft Forms quick import, a Kahoot spreadsheet or Quizlet (term–definition) |
| Adapt a resource | Paste box; adapt to reading age, EAL, dyslexia-friendly formatting or added challenge |
| Model answers | Answers at 2–3 grade bands with examiner-style annotations |
| End-of-unit test | Mapped to topics, mixed difficulty, mark scheme, question-level analysis grid |
| Whole-class feedback | Paste anonymised notes on common errors; returns feedback sheet, re-teach and DIRT tasks |
| Homework task | Purposeful, retrieval-based; answers; time guidance |

## 4. Student tools

Every student tool includes the **ground rules** (section 5). Student tools never write work for the student to hand in.

On units tagged `nea` (e.g. AQA A-level Computer Science 4.14, the project), student mode shows the coursework warning prominently and offers only *Explain it to me* and *Teach it back*. This is a proposal to agree with the exams officer (Q14).

### 4.1 Summary

| Category | Tool | Icon | What the AI does | Priority |
|----------|------|------|------------------|----------|
| **Learn** | ★ Explain it to me | `ChalkboardTeacher` | Explains step by step at the right level, checks understanding as it goes | **A** |
| | Teach it back | `Student` | Plays a curious learner; the student explains; the AI probes gaps | **B** |
| | Make connections | `TreeStructure` | Shows how the topic links to other topics and the real world | L |
| | Why does this matter? | `GlobeHemisphereWest` | Real-world uses, careers and context | L |
| **Practise** | ★ Test me | `Target` | One question at a time, adapts difficulty, feedback, score and next steps | **A** |
| | Help, I'm stuck | `Lifebuoy` | Guides through a problem with hints; does not give the final answer straight away | **B** |
| | Practice exam question | `PencilLine` | Sets one exam-style question, the student answers, the AI marks against a mark scheme and coaches | **B** |
| | Flashcards | `Cards` | Makes flashcards and quizzes from them (Quizlet/Anki import format optional) | **B** |
| | Key words | `TextAa` | Vocabulary quiz both ways (term ↔ definition) | L |
| **Review and improve** | Common mistakes | `Warning` | Shows typical mistakes in this topic, then checks the student doesn't make them | **B** |
| | Exam technique | `Exam` | Command words and how to structure answers for this board, then practice | L |
| | Quiz me on my notes | `NotePencil` | The student pastes their own notes; the AI quizzes them and spots gaps against the topic list | L |
| | Check my practice answer | `SealCheck` | Feedback on a practice answer (what went well / even better if) without rewriting it | L |
| | Debate me | `Scales` | Argues the other side to strengthen essay arguments (essay subjects) | L |
| **Plan** | Revision plan | `CalendarCheck` | Spaced, interleaved plan to a test date, using the specification's units | **B** |
| | Memory tricks | `Brain` | Mnemonics and memory techniques, then tests recall | L |

Totals: 16 student tools (A: 2, B: 6, L: 8).

### 4.2 MVP student tool details

#### ★ Explain it to me (`explain`)
- **Options:** how (**step by step** / simply, like I'm new to it / with an analogy / with a real-world example); check my understanding as we go (**yes**).
- **Must include:** small chunks; a check question after each chunk, waiting for the reply; stays at the year level; a final 3-question check.

#### ★ Test me (`test-me`)
- **Options:** number of questions (5 / **10** / 15); type (**mixed** / quick recall / exam-style); start difficulty (**easy then harder** / hard).
- **Must include:** one question at a time; wait for an answer; feedback after each; a hint and a second try when wrong; adapt difficulty; score, strengths and the 2–3 things to revise at the end.

#### Help, I'm stuck (`stuck`)
- **Options:** paste box for the question (no personal data); what I've tried (optional).
- **Must include:** ask what the student already knows; give the smallest useful hint; one step at a time; show a full method only after two genuine attempts, then set a similar question to try alone. Includes the NEA and coursework reminder.

#### Teach it back (`teach-back`)
- **Options:** the AI's character (**a curious Year 7 student** / an examiner); length (**5 questions**).
- **Must include:** the AI asks the student to explain; asks "why" and "what if" questions; points out gaps or errors kindly; ends with a summary of what to revise.

#### Practice exam question (`practice-question`)
- **Options:** marks (4 / **6** / 9 / essay); command word (**any** / describe / explain / evaluate…).
- **Must include:** one question in this board's style; wait for the answer; mark against an indicative mark scheme; what earned marks and what was missing; ask the student to improve their answer (the AI does not rewrite it); then optionally a second question.

#### Flashcards (`flashcards`)
- **Options:** number (**15** / 25); format (**quiz me now** / give me a list to import into Quizlet / Anki).
- **Must include:** short questions and answers (one fact each); then quiz mode with spaced repeats of wrong answers.

#### Common mistakes (`mistakes`)
- **Must include:** 5 common mistakes or misconceptions explained simply; then a quick quiz designed to catch each one.

#### Revision plan (`revision-plan`)
- **Options:** test date or weeks available; hours per week; units to cover (from the specification list; default: all); confidence per unit (optional).
- **Must include:** spaced and interleaved sessions; active methods (retrieval, practice questions) rather than re-reading; weaker units more often; a simple weekly table.

## 5. Student ground rules (shared block)

Included at the end of every student prompt:

```text
Ground rules for you as my tutor:
- Help me learn. Don't just give me answers, and never write work for me to hand in as my own.
- Ask me one question at a time and wait for my reply.
- If I get something wrong or I'm stuck, give me a hint first and let me try again.
- Keep everything at the level of a {{promptYear}} student studying {{qualification}} {{subject}} ({{board}} {{code}}), and use British English.
- If I ask you to do my homework, coursework or NEA for me, remind me that it must be my own work and offer to help me understand it instead.
```

This is a nudge, not enforcement: a student can delete it. Its value lies in setting a good default and in teachers modelling the approach.

## 6. Worked example prompts

### 6.1 Teacher: Hinge questions

Selections: Teacher · Lower Sixth · AQA A-level Biology (7402) · 3.5 Energy transfers in and between organisms · 3.5.1 Photosynthesis · focus "light-independent reaction" · 3 questions · 4 options · mixed class.

```text
You are an experienced UK secondary Biology teacher and assessment designer with expert knowledge of the AQA A-level Biology specification (7402).

## Context
- I teach a Year 12 (Lower Sixth) class (students aged 16–17) studying AQA A-level Biology (7402).
- Unit: 3.5 Energy transfers in and between organisms
- Topic: 3.5.1 Photosynthesis, focusing on the light-independent reaction
- Class: mixed prior attainment

## Task
Write 3 hinge questions I can use mid-lesson to check whether the class is ready to move on.

For each question:
1. Write a multiple-choice question with 4 options (A–D) and exactly one correct answer.
2. Make every wrong option a plausible distractor that reveals a specific, common misconception, and name that misconception.
3. Make it answerable in under one minute, so the whole class can respond at once on mini-whiteboards (Show Me).
4. Give the correct answer with a one-sentence explanation.
5. Suggest what I should do next if many students choose each wrong option.

## Output format
A numbered section for each question, then a summary table with the columns: Question | Correct answer | Misconception behind each distractor.

## Accuracy
Use British English and terminology consistent with AQA A-level Biology. Keep all content within the AQA 7402 specification. If you are unsure whether something is on the specification, say so rather than guessing.
```

### 6.2 Student: Test me

Selections: Student · 4th Year · Pearson Edexcel International GCSE Chemistry (4CH1) · Section 1 Principles of chemistry · (c) Atomic structure · 10 questions · mixed · easy then harder.

```text
I'm a Year 10 student (age 14–15) studying Pearson Edexcel International GCSE Chemistry (4CH1). Please test me on: Principles of chemistry, Atomic structure.

How to test me:
- Ask me 10 questions in total: a mix of quick recall, short explanations and one exam-style question worth 3–4 marks.
- Start easy and make the questions harder if I'm getting them right (easier if I'm not).
- After each answer, tell me if I was right, what I got right and what was missing, in one or two sentences.
- At the end, give me my score, what I know well, and the 2–3 things I should revise next.

Ground rules for you as my tutor:
- Help me learn. Don't just give me answers, and never write work for me to hand in as my own.
- Ask me one question at a time and wait for my reply.
- If I get something wrong or I'm stuck, give me a hint first and let me try again.
- Keep everything at the level of a Year 10 student studying International GCSE Chemistry (Pearson Edexcel 4CH1), and use British English.
- If I ask you to do my homework, coursework or NEA for me, remind me that it must be my own work and offer to help me understand it instead.

Ready? Ask me the first question.
```

## 7. Tool file format

Each tool is one Markdown file: YAML front matter holds the metadata and options, and the body is the template, in Handlebars syntax.

```markdown
---
id: hinge-questions
audience: teacher
category: check-understanding
name: Hinge questions
summary: Quick multiple-choice questions that show whether the class is ready to move on.
icon: Signpost
priority: A
scope: topic            # topic | unit | course
appliesTo:              # optional gates
  qualifications: any
  subjects: any
fields:
  - { id: count,   label: How many questions?,  type: select, choices: [1, 3, 5], default: 3 }
  - { id: options, label: Options per question, type: select, choices: [3, 4, 5], default: 4 }
  - { id: method,  label: How will students answer?, type: select,
      choices: [mini-whiteboards, fingers, Microsoft Forms], default: mini-whiteboards }
followUps:
  - Make question 2 harder.
  - Write a follow-up question for students who chose the most common wrong answer.
bestWith: []
---
{{> teacher-role}}

## Context
{{> class-context}}

## Task
Write {{count}} hinge question{{#if (gt count 1)}}s{{/if}} I can use mid-lesson …
{{> accuracy-check}}
```

Field types: `select`, `multiselect`, `number`, `toggle`, `text` (short), `paste` (long; turns pre-fill off), `units` (multi-pick from the current specification, e.g. for retrieval).

## 8. Prompt quality rubric

Used in Stages 4, 6 and 7. A teacher runs each tool on 2–3 sample topics in at least two AI tools and scores the **output**:

| Criterion | 1 | 3 | 5 |
|-----------|---|---|---|
| **Specification accuracy** | Errors or off-specification content | Mostly accurate, minor drift | Accurate, on-specification, correct terminology |
| **Pitch** | Wrong level for the year | Roughly right | Right level for year, tier and qualification |
| **Usefulness** | Would not use | Usable with edits | Usable as-is or nearly |
| **Follows format** | Ignores structure | Partly | Exactly as requested |
| **Pedagogy** | Generic | Some good practice | Uses WalkThrus and TLAC techniques and adaptive teaching appropriately |
| **Student tools: tutor behaviour** | Gives answers straight away | Mixed | Questions, hints and feedback; makes the student think |

Target: an average of at least 4 per tool. Anything that scores below 3 on accuracy is fixed before release.
