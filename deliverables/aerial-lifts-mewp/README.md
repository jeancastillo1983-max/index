# Aerial Lifts & MEWPs: Operator and Occupant Safety — deliverables

Version 1.0 (Nov 2026). Five hours, self-paced: orientation, nine modules, final exam. Everything here is generated from one
source (`aerial-lifts-mewp/content/`), so a content change is made once and rebuilt into every format.
**This is the theory component only.** Operators also need hands-on training, a practical evaluation by a qualified evaluator
and familiarization on each make/model (ANSI/SAIA A92.24) before they run a MEWP.

| File | What it is | Use it for |
|---|---|---|
| `MEWP_SCORM12.zip` | Complete HTML5 course, SCORM 1.2 (mastery 80) | Upload to the LMS as a SCORM 1.2 package. Reports `passed` + score on an exam pass; bookmarks with `lesson_location`/`suspend_data`. |
| `MEWP_Storyboard.docx` | Master storyboard, 220 screens | Every screen: on-screen text, narration, interaction and branching logic, visual + thumbnail, Content Library search term, citations, Rise 360 / Storyline 360 build note. Includes all 105 exam items with keys, the practical-evaluation items and media licenses. |
| `powerpoint/MEWP_M0…M9_*.pptx` | Facilitator / review decks, one per module (507 slides) | Instructor-led sessions. Branching scenarios are decision slides; answers, feedback, citations and narration are in the speaker notes. |
| `MEWP_Narration-MP3.zip` | Every narration clip as MP3, named by storyboard screen code, with an index CSV | Storyline 360 (Insert › Audio) or Rise 360 (Audio block). Free neural voices (Kokoro, Apache-2.0), one per character, cast in `aerial-lifts-mewp/voices.json`. |
| `MEWP_Voice-Auditions.zip` | Each character's line in four candidate voices | Pick different voices: edit `aerial-lifts-mewp/voices.json`, rerun `tools/build-audio.py`. |
| `job-aids/*.pdf` | 5 print-ready job aids (Letter) | Pre-start inspection checklist (boom + scissor, tag-out) · workplace risk assessment form (+ filled north-lot example) · power-line clearance pocket cards · MEWP rescue plan (+ filled example) · operator practical evaluation + familiarization record. |

## What's in the course
- **Modules** (minutes): 0 Start here (15) · 1 How MEWPs hurt people (25) · 2 Know your machine: groups, types and the rules (30) ·
  3 Pre-start inspection and familiarization (35) · 4 Plan the lift: the workplace risk assessment (35) · 5 On the platform: fall
  protection and capacity (30) · 6 Driving and positioning: tip-over, crush and entrapment (35) · 7 Power lines (25) · 8 Rescue (25) ·
  9 Leading the lift: one shift at Riverside (25) · Final exam (20).
- **Interactions**: inspection walks with hotspots on an illustrated boom lift and scissor lift; spot-the-hazard scenes (north lot,
  atrium) with ranking; MEWP group/type classifier sort; label-the-parts on a boom and a scissor; Nina's workplace risk assessment
  scenario; load/occupant capacity checks; rescue clock scenario; scored 10-decision capstone; find-the-errors pre-start sheet;
  sequences, sorts, myth/field-truth cards, polls, gut checks, test-outs, crew-talk builder and commitment card.
- **Exam**: 35 questions drawn from 105 (3 per slot), 34 scenario-based, 7 critical items (pre-start inspection, ground and slope,
  tie-off to the platform, rated capacity, entrapment/overhead crush, power-line distance, rescue plan); pass = 80% and all critical
  items; 3 attempts; missed modules reopen for review.
- **Media**: licensed photos (public domain U.S. Government, CC0, Pexels) and crops of the course's own illustrations; 16 YouTube
  videos verified by oEmbed (JLG, Genie, IPAF, Haulotte, WorkSafeBC, WorkSafe Victoria and others) — credits in
  `aerial-lifts-mewp/assets/CREDITS.md`. Video posters whose thumbnails showed incomplete PPE are branded title cards.

## Before launch
1. **Qualified-person review** of technical content and all exam items (keys and citations are in the storyboard). The ANSI/SAIA A92
   details were verified from public summaries and manufacturer manuals, not the standards' text — see
   `docs/aerial-lifts-mewp/FACTS-VERIFIED.md` (items marked [S]).
2. **Videos**: several are from non-U.S. bodies (IPAF, WorkSafeBC, WorkSafe Victoria); the course tells learners to use OSHA's
   distances and their machine's decals. Recheck availability before each rollout.
3. **LMS test**: run the SCORM zip in your LMS (or SCORM Cloud) end to end — bookmark, exam fail → review flags, pass → `passed`.
4. **Practical evaluation**: a qualified evaluator signs `job-aids/operator-practical-evaluation.pdf` (and the familiarization record
   for each make/model) before anyone operates.

## Rebuild
`COURSE=aerial-lifts-mewp` with every tool — see `.claude/skills/elearning-course-builder/SKILL.md` and
`docs/aerial-lifts-mewp/BUILD-SPEC.md`. Course-local helpers live in `aerial-lifts-mewp/dev/` (scene generators, `merge-scenes.js`,
`fix-svg.py`, `build-media.py`, `audition-voices.py`, `exam-test.js`).
