# New course playbook (Upchurch safety curriculum)

You are building one complete course in this repo, to the same standard as the reference course
**Fall Protection Competent Person** (`fall-protection-cp/`). Build straight through to the end: do not stop
for approvals or ask the user questions. Make sensible decisions, record them in your final report.

## 0. Read first (in this order)
1. `.claude/skills/elearning-course-builder/SKILL.md` — the pipeline and every build command.
2. `docs/BUILD-SPEC.md` — the reference course's contract: block schema (§2–§5), story world (§6), facts format (§7),
   scenes (§8), media (§9), design (§10). Your course follows the same contract.
3. `fall-protection-cp/content/course.js`, `m3.js`, `m5.js`, `exam.js`, `scenes.js`, `media.js` — real examples of every block type.
4. `deliverables/README.md` — what the finished deliverables are.

## 1. Non-negotiables (the client's standards)
- **Instructional strategy:** decide first, then learn (most lessons open with a choice the learner might get wrong);
  peer voice (Tasha narrates in first person); citations only as `<cite>` receipts in feedback; ≤60 words per block body;
  every risk paired with a doable action; "field-check" and "monday" callouts; something usable Monday at the end of
  every module (job aid, checklist, script); no gore; respect experienced learners (test-outs).
- **Rich interactions** in every module: scenarios (branching, clocks, scored capstone), hotspot scenes, sorts, sequences,
  match-to-diagram, calculators where the topic has math, myth/field-truth cards, polls, reflections, knowledge checks.
- **Accuracy:** every regulation number, threshold and statistic must be verified (WebSearch the eCFR / OSHA / ANSI or
  manufacturer sources). Put the verified facts and their citations in your course spec §7. Federal OSHA only.
- **PPE in every image:** every person in every photo, video poster, illustration and avatar wears a hard hat,
  hi-vis, safety glasses and work boots; gloves where hands handle material; fall protection when exposed at an edge.
  The only exception is the specific hazard a hotspot scene teaches (that worker still wears all other PPE).
  Photos failing this are cropped or replaced; YouTube posters failing it become branded title cards
  (1280×720, #10161C ground, caution-stripe band, white title, play button, no people).
- **Media:** real licensed photos (US government public domain, CC0, CC BY, CC BY-SA, Pexels, Unsplash) recorded with
  author/license/source in `content/media.js` and `assets/CREDITS.md`; YouTube videos from credible channels verified
  with `https://www.youtube.com/oembed?url=…`. Illustrations in the course's flat style (docs/BUILD-SPEC.md §8).
  Use a descriptive User-Agent for Wikimedia (`CourseMediaBot/1.0 (safety training build)`), ≤1 request/second.
- **Branding:** Upchurch (logo + black/blue/green). It comes with the synced player — do not restyle.
- **Voices:** every narration and character line voiced with the free Kokoro voices (tools/build-audio.py), one voice per
  character, cast in `<course>/voices.json`. Pace about 160–175 words per minute.
- **Story world:** the same fictional project, **Riverside Medical Office** (4-story steel and concrete, schedule pressure),
  and the recurring crew where they fit: Tasha (narrator, lead hand / competent person), Ray (foreman, 28 years in),
  Marco (superintendent), Dee (apprentice), Jordan (safety manager). Add 1–3 course-specific characters; give each an
  avatar with `look: { base: '<existing id>', skin, hair, hat, shirt, vest, bg }` in `content/course.js` (no engine edits).

## 2. Repo rules (several sessions work in parallel)
- Work only in your course folder `<slug>/`, `docs/<slug>/`, `deliverables/<slug>/` and your session branch.
- **Never edit shared files:** `tools/*`, `fall-protection-cp/*`, `docs/BUILD-SPEC.md`, `.claude/*`, root files.
  The player files inside your course folder are synced copies — never edit them; run `node tools/sync-engine.js <slug>`.
  If you find a bug in a shared file, work around it in your content if you can; otherwise make the smallest fix in the
  shared file on your branch and list it clearly in your final report.
- Commit and push to your branch often (`git push -u origin <your branch>`). Do not open a pull request.
- If the lead session messages you about player/tool updates: `git fetch origin claude/training-course-development-qjsvh2
  && git merge --no-edit FETCH_HEAD`, then `node tools/sync-engine.js <slug>` and rebuild.

## 3. Steps
1. **Scaffold:** `node tools/sync-engine.js <slug> --init`. Write `<slug>/content/course.js` from the reference
   (meta: title, subtitle, `filePrefix`, `examMinutes`, `fieldVerification` items, certificate wording, standards, audience,
   disclaimer; project; characters incl. new `look`s; `order` + `outline` with minutes).
   Optional meta the player reads (all fall back to the reference course's wording): `lang` ('en'/'es'; Spanish narration uses `"lang": "es-419"` in voices.json), `durationLabel`
   (otherwise computed from `minutes`), `homeFacts`, `program`, `fieldNote`, `examFormats` (otherwise listed from the pool
   types), `passNote`, `certPrefix`, `certStandards`, `fieldTitle`/`fieldSub`/`fieldHero`/`fieldLead`/`fieldKicker`/`fieldNav` (page kicker; menu and button label), `fieldForm`
   ({ title, desc, file, pdf } for the sign-off download). Course-only interaction types go in `content/blocks.js`
   (`FP.register` + `COURSE.blockTypes[type] = { label, required, interactive, deck(b), storyboard(b) }`); the loader,
   validator, decks and storyboard pick them up.
2. **Spec + outline:** write `docs/<slug>/BUILD-SPEC.md` (your course's §1–§11, modeled on docs/BUILD-SPEC.md: objectives,
   module list with minutes that add up to the total, activities per module, exam blueprint, story beats, verified facts
   with citations, scene hazard ids, media wishlist) and `docs/<slug>/OUTLINE.md` (the client-facing outline & strategy,
   modeled on the approved Fall Protection outline: audience, time, delivery, standards, strategy, mindsets, design
   principles, characters, activity types, module outline, assessment plan, field verification, assumptions).
3. **Fan out** about 10 subagents (fork them so they inherit the spec): media; 2–4 content builders (modules + their
   scenes/art + job aids); exam pool; anything else your topic needs. Each writes only its own files and runs
   `COURSE=<slug> node tools/validate.js <modules>` until clean. Then integrate.
4. **Build and test** (always with `COURSE=<slug>`):
   `node tools/sync-engine.js <slug>` (refreshes index.html script tags after modules exist) →
   `node tools/validate.js` → `node tools/render-art.js` → `python3 tools/make-thumbs.py` → `node tools/build-pdfs.js` →
   Kokoro setup (SKILL.md → Voices) then `~/.cache/fpcp-tts/venv/bin/python tools/build-audio.py` →
   `~/.cache/fpcp-tts/venv/bin/python tools/audition-voices.py` (edit its CANDIDATES/LINES for your cast if needed —
   that file is shared, so copy it to `<slug>/dev/` and run the copy) → `node tools/package-audio.js` →
   `cd tools && npm install && cd ..` → `NODE_PATH=tools/node_modules node tools/build-storyboard.js` →
   `NODE_PATH=tools/node_modules node tools/build-pptx.js` → `node tools/build-scorm.js`.
   QA: `node tools/smoke-test.js` (zero issues), serve the course on :8199 (`npx http-server <slug> -p 8199 -s`) and run
   `node tools/exam-test.js pass` and `fail`, look at screenshots (`node tools/shots.js <dir> <routes>`) at desktop and
   phone, light and dark, and fix what looks wrong. Validate every .pptx (pptx skill's validate.py).
5. **Preview:** `node tools/build-artifact.js` then publish `dist/<slug>/artifact/index.html` with the Artifact tool
   (root = that folder, files from files.json; ≤255 files per publish — split into batches; icon: one generic word).
6. **Report** (final message, ≤25 lines): modules + minutes, interactions, exam blueprint, deliverables with paths,
   preview URL, facts verified (sources), decisions you made, anything left for a qualified person to review, and any
   shared-file changes.
