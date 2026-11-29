# Excavation & Trenching Competent Person — deliverables

Version 1.0 (Nov 2026). Six hours, self-paced: ten modules (335 min) plus a 25-minute final exam. Generated from one source
(`excavation-cp/content/`); rebuild any format with the tools in `tools/` run as `COURSE=excavation-cp`.

| File | What it is |
|---|---|
| `Excavation-CP_SCORM12.zip` | Complete HTML5 course, SCORM 1.2 (pass = 80% and every critical item). Upload to the LMS. |
| `Excavation-CP_Storyboard.docx` | Master storyboard: 237 screens with on-screen text, narration, interaction/branching logic, visuals, citations, Rise/Storyline build notes, all exam items with keys. |
| `powerpoint/Excavation-CP_M0…M9_*.pptx` | Facilitator / review decks, one per module (520 slides). Scenarios are decision slides; answers and narration in the notes. |
| `Excavation-CP_Narration-MP3.zip` | 400 narration clips (about 63 min), named by storyboard screen code, with an index CSV. Cast in `excavation-cp/voices.json`. |
| `Excavation-CP_Voice-Auditions.zip` | 24 audition clips: 4 candidate voices for each of 6 speakers. |
| `job-aids/*.pdf` | 9 job aids: daily excavation inspection, soil classification card, protective system selection, utility locate checklist, cave-in emergency plan, stop-work scripts, CP authority card, trench toolbox talk, field verification sign-off. |

## Before launch
1. **Qualified-person review** of the technical content and all 120 exam items (keys and citations are in the storyboard). Flagged:
   Appendix B bench heights (4 ft) and "Type B benching only in cohesive soil" (taken from the Appendix B figures, not re-read at build);
   the 18-in shield rule citation on the street scene; the gas/electric strike response steps on the utility checklist (general practice).
2. **Photos:** v1.0 ships with illustrations only (licensed-photo sources were unreachable at build). Add public-domain/CC photos to
   `excavation-cp/content/media.js` (ids in `docs/excavation-cp/BUILD-SPEC.md` §9) and rebuild.
3. **State law:** 811 wait times and tolerance zones are state-specific; the course says so — add your state's numbers if wanted.
4. **Videos:** six YouTube videos (U.S. DOL/OSHA, Oregon OSHA, NAHB, NAXSA) verified Nov 29 2026; recheck before each rollout.
5. **LMS test** end to end (bookmark, exam fail → review flags, pass → `passed`), then the safety manager signs the field verification.
