/* ==========================================================================
   COURSE — Ladders & Stairways (29 CFR 1926 Subpart X) for Upchurch.
   Metadata, characters, story world and registration helpers.
   Every other content file calls COURSE.addModule / addMedia / addScene / setExam.
   ========================================================================== */
(function (root) {
  'use strict';
  var COURSE = {
    meta: {
      id: 'LADST-2026',
      title: 'Ladders & Stairways',
      subtitle: 'Every trip up starts at the bottom: the setup, the stairs, and the call you make before anyone climbs.',
      org: 'Upchurch',
      version: '1.0 (Nov 2026)',
      minutes: 75,
      audience: 'All field workers who use ladders and stairways, and the foremen and competent persons who train and inspect for them',
      standards: ['29 CFR 1926 Subpart X (1926.1050–1926.1060)', '29 CFR 1926.32(f) (competent person)',
                  'ANSI A14.1 / A14.2 / A14.5 portable ladder duty ratings', 'Course design: ANSI/ASSP Z490.1'],
      passRule: '80% overall, 100% on critical items, 3 attempts',
      certificate: 'Ladders & Stairways: Knowledge Component Complete. This certificate confirms completion of online training only. Ladder and stairway training under 29 CFR 1926.1060 is complete when a competent person has also observed the worker set up, inspect and climb a ladder on site and signed the field verification.',
      disclaimer: 'Riverside Medical Office and every character in this course are fictional composites. No real incident or company is named.',
      filePrefix: 'Ladders-Stairways',
      examMinutes: 10,
      program: 'Field safety program',
      certPrefix: 'LADST',
      certStandards: '29 CFR 1926 Subpart X (1926.1050–1926.1060) · ANSI A14',
      passNote: 'Next: a competent person watches you set up, inspect and climb a ladder on site and signs your field verification.',
      fieldKicker: 'Training record',
      fieldTitle: 'Field verification: ladders and stairways',
      fieldSub: 'Observed on a live site by a competent person',
      fieldHero: 'img_m4_hero',
      fieldLead: 'The online course is the knowledge half. A competent person (your foreman or safety manager) watches you do these six things on site and marks each one observed, pass or redo, with the date and a signature. Item 6 is for foremen who train crews.',
      fieldForm: { title: 'Ladder talk and training record (printable)', desc: 'Two pages: the 10-minute talk script and the training record with observed setup, inspection and climb, signed by the competent person.', file: 'jobaids/ladder-talk-training-record.html', pdf: 'jobaids/pdf/ladder-talk-training-record.pdf' },
      durationLabel: '75 min',
      homeFacts: [['75 min', 'self-paced, 4 modules + exam'], ['15–20 min', 'per module, bookmarked'], ['80% + 100%', 'overall + critical items'], ['Field check', 'set up, inspect, climb']],
      fieldNote: 'Passing the exam is the knowledge half. A competent person watches you set up, inspect and climb a ladder on site and signs the field half.',
      fieldVerification: [
        ['Picks the right ladder for a real task: type, length, duty rating and material (nonconductive near energized parts)', 'Module 1'],
        ['Walks a stairway and identifies missing stair rails, handrails, landing guardrails and unfilled pan stairs', 'Module 2'],
        ['Sets up an extension ladder at 1:4, 3 ft above the landing, secured, with the base and top area clear', 'Module 3'],
        ['Climbs and descends facing the ladder with at least one hand on it at all times, nothing carried that affects balance', 'Module 3'],
        ['Inspects a portable ladder and correctly keeps it in service or tags it "Do Not Use" and removes it', 'Module 4'],
        ['(Foremen) Delivers the ladder talk to a crew member and completes the training record', 'Module 4']
      ]
    },

    project: {
      name: 'Riverside Medical Office',
      summary: '4-story steel and concrete medical office building, now in the interior finish phase.',
      facts: [
        ['Frame', 'Structural steel, composite metal deck, cast-in-place slabs (topped out)'],
        ['Phase', 'Interior finish: drywall on Levels 1–3, MEP rough-in on Level 4'],
        ['Height', '4 stories, 14 ft floor to floor; roof access by a fixed ladder to a roof hatch'],
        ['Stairs', 'Stair 1 permanent (complete); Stair 2 steel pan stairs, concrete fill not poured yet'],
        ['Schedule', '2 weeks behind; inspections for turnover before flu season'],
        ['Crew', 'About 40 people inside on a busy day: drywall, electricians, plumbers, sprinkler fitters'],
        ['Rhythm', '6:30 a.m. huddle in the Level 1 lobby']
      ]
    },

    characters: {
      tasha: { id: 'tasha', name: 'Tasha', role: 'Lead hand and competent person',
               carries: 'Your stand-in. Narrates, makes the calls, trains the crew, sometimes gets it wrong.',
               hat: 'white', look: 'orange CP sticker on hat, braids' },
      ray:   { id: 'ray',   name: 'Ray',   role: 'Foreman, 28 years in',
               carries: 'Knows the work cold, cuts corners he has "earned". The voice of "it has always been fine".',
               hat: 'white', look: 'gray beard, sunglasses on hat brim' },
      dee:   { id: 'dee',   name: 'Dee',   role: 'Second-year apprentice',
               carries: 'Copies what the crew does. Carries more up a ladder than anyone should.',
               hat: 'green', look: 'young, ear protection around neck' },
      marco: { id: 'marco', name: 'Marco', role: 'Superintendent',
               carries: 'Schedule and owner pressure. Responds to the right argument.',
               hat: 'white', look: 'collared shirt, radio, glasses' },
      nate:  { id: 'nate',  name: 'Nate',  role: 'Drywall foreman (subcontractor), crew of 12',
               carries: 'Fast, friendly, and his crew lean stepladders against walls when nobody is looking.',
               hat: 'yellow', look: 'yellow hat, radio, collared work shirt' },
      rosa:  { id: 'rosa',  name: 'Rosa',  role: 'Journeyman electrician, MEP rough-in',
               carries: 'Knows exactly why an aluminum ladder never goes near a live panel.',
               hat: 'orange', look: 'orange hat, ear protection around neck' },
      safety:{ id: 'safety', name: 'Jordan', role: 'Safety manager',
               carries: 'Signs the field verification.', hat: 'blue', look: 'tablet' },
      narrator: { id: 'narrator', name: 'Crew', role: 'Narrator', carries: '', hat: 'none', look: '' }
    },

    /* Module order is fixed; files register into these slots. */
    order: ['m1', 'm2', 'm3', 'm4'],
    outline: [
      { id: 'm1', num: 1, title: 'Getting up there: access and the right ladder', minutes: 15, build: 'Rise + Storyline' },
      { id: 'm2', num: 2, title: 'Stairways: rails, landings and pan stairs', minutes: 15, build: 'Storyline + Rise' },
      { id: 'm3', num: 3, title: 'Set it up right, climb it right', minutes: 20, build: 'Storyline' },
      { id: 'm4', num: 4, title: 'Inspect, tag out and train the crew', minutes: 15, build: 'Storyline + Rise' },
      { id: 'exam', num: 'Exam', title: 'Final assessment', minutes: 10, build: 'LMS / Storyline quiz' }
    ],

    modules: [],
    media: {},
    scenes: {},
    exam: null,

    addModule: function (m) {
      var i = this.modules.findIndex(function (x) { return x.id === m.id; });
      if (i >= 0) this.modules[i] = m; else this.modules.push(m);
      var order = this.order;
      this.modules.sort(function (a, b) { return order.indexOf(a.id) - order.indexOf(b.id); });
      return m;
    },
    addMedia: function (map) { Object.assign(this.media, map); },
    addScene: function (id, scene) { scene.id = id; this.scenes[id] = scene; },
    audio: {},
    addAudio: function (map) { Object.assign(this.audio, map); },
    setExam: function (exam) { this.exam = exam; },
    getModule: function (id) { return this.modules.find(function (m) { return m.id === id; }) || null; }
  };

  /* Course-specific avatars (art.js draws them from an existing base; no engine edits). */
  COURSE.characters.nate.look = { base: 'marco', skin: '#8D5A3B', hair: '#1E1A17', hat: '#FFC629', shirt: '#4A5B6C', vest: '#C6E23A', bg: '#F3E3B5' };
  COURSE.characters.rosa.look = { base: 'dee', skin: '#C68B5E', hair: '#4A2E1E', hat: '#F26B1D', shirt: '#2E4A73', vest: '#C6E23A', bg: '#D6E6F5' };

  root.COURSE = COURSE;
})(typeof window !== 'undefined' ? window : globalThis);
