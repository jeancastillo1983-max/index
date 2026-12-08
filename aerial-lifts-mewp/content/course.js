/* ==========================================================================
   COURSE — Aerial Lifts / MEWP Operator & Occupant Safety (Upchurch)
   Metadata, characters, story world and registration helpers.
   Every other content file calls COURSE.addModule / addMedia / addScene / setExam.
   ========================================================================== */
(function (root) {
  'use strict';
  var COURSE = {
    meta: {
      id: 'MEWP-2026',
      title: 'Aerial Lifts & MEWPs: Operator and Occupant Safety',
      subtitle: 'Check it. Plan it. Tie to the platform. Know how you get down.',
      org: 'Upchurch',
      version: '1.0 (Nov 2026)',
      minutes: 300,
      audience: 'Operators and occupants of scissor lifts and boom lifts, and the foremen who supervise them',
      standards: ['29 CFR 1926.453 (aerial lifts)', '29 CFR 1926.451–.452(w) and 1926.454 (scissor lifts as mobile scaffolds)',
                  '29 CFR 1926.21(b)(2) (training)', '29 CFR 1926.416(a) and OSHA aerial-lift guidance (10 ft from lines up to 50 kV)',
                  'ANSI/SAIA A92.20 (design)', 'ANSI/SAIA A92.22 (safe use)', 'ANSI/SAIA A92.24 (training)',
                  'Course design: ANSI/ASSP Z490.1'],
      passRule: '80% overall, 100% on critical items, 3 attempts',
      certificate: 'Aerial Lifts & MEWPs: Operator and Occupant Knowledge Component Complete. This certificate confirms completion of the theory component only. The holder is not authorized to operate a MEWP until the employer\'s practical evaluation is signed by a qualified evaluator and the holder has been familiarized with each make and model they will use (ANSI/SAIA A92.24; 29 CFR 1926.453(b)(2)(ii)).',
      disclaimer: 'Riverside Medical Office and every character in this course are fictional composites. No real incident or company is named. This online course is the theory part of MEWP training: it does not replace hands-on training, the practical evaluation or familiarization on each machine.',
      filePrefix: 'MEWP',
      program: 'Equipment operator program',
      certPrefix: 'MEWP',
      certStandards: '29 CFR 1926.453 · 1926.451/.452(w)/.454 · 1926.21(b)(2) · ANSI/SAIA A92.20/.22/.24',
      passNote: 'Next: hands-on training, the practical evaluation with a qualified evaluator, and familiarization on each make and model before you operate.',
      fieldKicker: 'Before you operate',
      fieldNav: 'Practical evaluation',
      fieldTitle: 'Practical evaluation',
      fieldSub: 'Hands-on, on the machine you will run. Signed by a qualified evaluator.',
      fieldHero: 'img_boom_lift',
      fieldLead: 'The exam covers the theory. Before you operate, a qualified evaluator watches you do these eight things on the MEWP you will use, and you are familiarized on each make and model (ANSI/SAIA A92.24).',
      fieldForm: { title: 'Operator practical evaluation form', desc: 'Evaluated tasks, evaluator signature, and the familiarization record for each make and model.',
                   file: 'jobaids/operator-practical-evaluation.html', pdf: 'jobaids/pdf/operator-practical-evaluation.pdf' },
      durationLabel: '5 hours',
      homeFacts: [['5 hours', 'self-paced, 11 parts'], ['15–35 min', 'per module, bookmarked'], ['80% + 100%', 'overall + critical items'], ['Practical evaluation', 'before you operate']],
      fieldNote: 'Passing the exam is the theory half. You operate a MEWP on our sites only after hands-on training, a practical evaluation signed by a qualified evaluator, and familiarization on each make and model.',
      examMinutes: 20,
      fieldVerification: [
        ['Performs a complete pre-start inspection and function test (ground and platform controls) on the assigned MEWP', 'Module 3'],
        ['Locates the manual, decals, emergency lowering and ground controls; explains the load capacity chart (familiarization)', 'Modules 2 & 3'],
        ['Completes a workplace risk assessment for a real task: ground, slope, overhead, power lines, wind, traffic', 'Modules 4 & 7'],
        ['Dons and adjusts a harness and attaches the lanyard to the platform anchor (boom lift)', 'Module 5'],
        ['Drives and positions the MEWP through a course: stowed travel, elevated travel (if rated), approach to an overhead structure', 'Module 6'],
        ['Stays at least 10 ft from energized lines and explains when a qualified-line-clearance setup is required', 'Module 7'],
        ['Demonstrates emergency lowering from the ground controls and explains the site rescue plan', 'Module 8'],
        ['Explains occupant duties and briefs an occupant before going up (supervisors: assigns and verifies)', 'Module 9']
      ]
    },

    project: {
      name: 'Riverside Medical Office',
      summary: '4-story structural steel frame, composite metal deck with concrete slabs, curtain wall going in before winter.',
      facts: [
        ['Frame', 'Structural steel, composite metal deck, cast-in-place slabs, 14 ft floor to floor'],
        ['Now', 'Curtain-wall installation on the east and north faces from boom lifts'],
        ['Atrium', 'Three-story atrium: MEP overhead rough-in from scissor lifts under ducts, sprinkler main and joists'],
        ['Roof', 'Two atrium skylights being set from a boom lift reaching over the parapet'],
        ['Ground', 'North parking lot slopes toward River Road (about 4°); soft fill behind the new curb after rain'],
        ['Utilities', 'Energized 13.2 kV distribution line along River Road, about 30 ft from the north face'],
        ['Schedule', 'Owner wants the building dried in before the first freeze; glazing is the critical path'],
        ['Rhythm', '6:30 a.m. huddle, lifts start 7:00']
      ]
    },

    characters: {
      tasha: { id: 'tasha', name: 'Tasha', role: 'Lead hand and the site\'s MEWP supervisor',
               carries: 'Your stand-in. Runs lifts, signs off occupants, gets pushback, sometimes gets it wrong.',
               hat: 'white', look: 'orange CP sticker on hat, braids' },
      ray:   { id: 'ray',   name: 'Ray',   role: 'Foreman, 28 years in',
               carries: 'Has run every lift on the market. Ties off to the steel "because it\'s stronger than that little ring."',
               hat: 'white', look: 'gray beard, sunglasses on hat brim' },
      dee:   { id: 'dee',   name: 'Dee',   role: 'Second-year apprentice',
               carries: 'New to scissor lifts. Does what the crew does. The person you protect.',
               hat: 'green', look: 'young, ear protection around neck' },
      marco: { id: 'marco', name: 'Marco', role: 'Superintendent',
               carries: 'Glazing is the critical path and the freeze is coming. Responds to the right argument.',
               hat: 'white', look: 'collared shirt, radio, glasses' },
      safety:{ id: 'safety', name: 'Jordan', role: 'Safety manager',
               carries: 'Signs the practical evaluations. Owns the rescue plan.', hat: 'blue', look: 'tablet' },
      nina:  { id: 'nina', name: 'Nina', role: 'Glazing foreman (curtain-wall sub)',
               carries: 'Runs two boom lifts on the curtain wall. Fast, proud of her crew, counts every panel.',
               hat: 'white', look: { base: 'dee', skin: '#C68B5E', hair: '#1E1612', hat: '#F4F6F7', shirt: '#2E6F73', vest: '#C6E23A', bg: '#CDE7E4' } },
      vic:   { id: 'vic', name: 'Vic', role: 'Electrical foreman',
               carries: 'Knows what a 13.2 kV line can do and says so. Owns the scissor lifts in the atrium.',
               hat: 'white', look: { base: 'marco', skin: '#7A4E33', hair: '#1A1410', hat: '#FFC629', shirt: '#3D5878', vest: '#C6E23A', bg: '#F3E3B8' } },
      owen:  { id: 'owen', name: 'Owen', role: 'Rental fleet technician (qualified mechanic)',
               carries: 'Delivers the lifts, does the annual inspections, walks new operators through familiarization.',
               hat: 'white', look: { base: 'luis', skin: '#E2B48C', hair: '#8A5A33', hat: '#F26B1D', shirt: '#5C6E80', vest: '#C6E23A', bg: '#E4D9F0' } },
      narrator: { id: 'narrator', name: 'Crew', role: 'Narrator', carries: '', hat: 'none', look: '' }
    },

    /* Module order is fixed; files register into these slots. */
    order: ['m0', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8', 'm9'],
    outline: [
      { id: 'm0', num: 0, title: 'Start here: the lift is not the hazard, the day is', minutes: 15, build: 'Rise' },
      { id: 'm1', num: 1, title: 'How MEWPs hurt people', minutes: 25, build: 'Rise + Storyline' },
      { id: 'm2', num: 2, title: 'Know your machine: groups, types and the rules', minutes: 30, build: 'Rise + Storyline' },
      { id: 'm3', num: 3, title: 'Pre-start inspection and familiarization', minutes: 35, build: 'Storyline' },
      { id: 'm4', num: 4, title: 'Plan the lift: the workplace risk assessment', minutes: 35, build: 'Storyline' },
      { id: 'm5', num: 5, title: 'On the platform: fall protection and capacity', minutes: 30, build: 'Storyline' },
      { id: 'm6', num: 6, title: 'Driving and positioning: tip-over, crush and entrapment', minutes: 35, build: 'Storyline' },
      { id: 'm7', num: 7, title: 'Power lines: the 10-foot rule and beyond', minutes: 25, build: 'Rise + Storyline' },
      { id: 'm8', num: 8, title: 'Rescue: getting them down', minutes: 25, build: 'Rise + Storyline' },
      { id: 'm9', num: 9, title: 'Leading the lift: one shift at Riverside', minutes: 25, build: 'Storyline' },
      { id: 'exam', num: 'Exam', title: 'Final assessment', minutes: 20, build: 'LMS / Storyline quiz' }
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
    audio: {},          // clipKey → [src, seconds]  (generated: content/audio.js)
    addAudio: function (map) { Object.assign(this.audio, map); },
    setExam: function (exam) { this.exam = exam; },
    getModule: function (id) { return this.modules.find(function (m) { return m.id === id; }) || null; }
  };
  root.COURSE = COURSE;
})(typeof window !== 'undefined' ? window : globalThis);
