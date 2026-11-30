/* ==========================================================================
   COURSE — Silica Competent Person: metadata, characters, story world and registration helpers.
   Every other content file calls COURSE.addModule / addMedia / addScene / setExam.
   Spec: docs/silica-cp/BUILD-SPEC.md
   ========================================================================== */
(function (root) {
  'use strict';
  var COURSE = {
    meta: {
      id: 'SILCP-2026',
      title: 'Silica Competent Person',
      subtitle: 'The dust you can\'t see is the dust that does the damage. You run the plan that stops it.',
      org: 'Upchurch',
      version: '1.0 (Nov 2026)',
      minutes: 75,
      audience: 'Foremen and lead hands designated as the competent person who implements the written silica exposure control plan',
      standards: ['29 CFR 1926.1153 (Respirable crystalline silica, construction)', '29 CFR 1926.1153 Table 1 (specified exposure control methods)',
                  '29 CFR 1910.134 (Respiratory protection)', '29 CFR 1910.1200 (Hazard communication)', '29 CFR 1910.1020 (Access to exposure and medical records)',
                  'Course design: ANSI/ASSP Z490.1'],
      passRule: '80% overall, 100% on critical items, 3 attempts',
      certificate: 'Silica Competent Person: Knowledge Component Complete. This certificate confirms completion of online training only. The holder is not designated as the competent person under 29 CFR 1926.1153(g)(4) until the employer\'s field verification is signed and the employer grants authority to take prompt corrective measures to eliminate or minimize respirable crystalline silica hazards.',
      disclaimer: 'Riverside Medical Office and every character in this course are fictional composites. No real incident or company is named. This course covers federal OSHA requirements only; state plans may differ.',
      filePrefix: 'Silica-CP',
      certPrefix: 'SILICA',
      certStandards: '29 CFR 1926.1153 · 1926.1153(g)(4)',
      passNote: 'Next: your safety manager walks the field verification with you on site (Table 1 tasks, the written plan, housekeeping, access, a crew talk).',
      examMinutes: 10,
      fieldVerification: [
        ['Walks an active silica task and matches it to its Table 1 row: controls in place, working, and the right respirator for the shift length', 'Module 2'],
        ['Checks a water-fed tool (flow reaching the blade or bit) and a dust-collector vacuum (airflow, 99% filter, filter-cleaning mechanism) against Table 1', 'Module 2'],
        ['Reviews the site\'s written exposure control plan and points out one gap or change that needs an update', 'Module 3'],
        ['Corrects a housekeeping practice (dry sweeping or compressed air) on the spot with a compliant alternative', 'Module 3'],
        ['Sets up or verifies a restricted-access area and moves a bystander out of another trade\'s dust', 'Module 3'],
        ['Demonstrates a conversation with a sub or crew member who refuses controls (role-play with the safety manager is acceptable)', 'Module 4'],
        ['Explains to a worker who must wear a respirator 30 or more days a year how medical surveillance works and where the training and records live', 'Module 4']
      ]
    },

    project: {
      name: 'Riverside Medical Office',
      summary: '4-story steel frame with concrete slabs on metal deck. Interior MEP and finish work is underway; the adjacent clinic\'s brick is being tuckpointed.',
      facts: [
        ['Frame', 'Structural steel, composite metal deck, cast-in-place concrete slabs'],
        ['Height', '4 stories, 14 ft floor to floor; building is closed in'],
        ['This phase', 'Core drilling for MEP penetrations, saw-cutting slab control joints, grinding slab high spots for the flooring sub'],
        ['Next door', 'The health system\'s existing brick clinic, open to patients, getting its mortar joints tuckpointed'],
        ['Schedule', '2 weeks behind; the flooring sub needs the slab ground and dry before adhesive goes down'],
        ['Owner', 'Regional health system; wants turnover before flu season, and no dust in the open clinic'],
        ['Rhythm', '6:30 a.m. huddle; cutting and coring start at 7:00']
      ]
    },

    characters: {
      tasha: { id: 'tasha', name: 'Tasha', role: 'Lead hand, designated silica competent person',
               carries: 'Your stand-in. Runs the written plan day to day. Makes calls, gets pushback, sometimes gets it wrong.',
               hat: 'white', look: 'orange CP sticker on hat, braids' },
      ray:   { id: 'ray',   name: 'Ray',   role: 'Foreman, 28 years in',
               carries: 'Has cut concrete dry for decades and "never had a problem". Starts coughing more than he lets on. Comes around.',
               hat: 'white', look: 'gray beard, sunglasses on hat brim' },
      dee:   { id: 'dee',   name: 'Dee',   role: 'Second-year apprentice',
               carries: 'Sweeps up after everybody. Copies what the crew does. The person most likely to breathe the dust nobody claims.',
               hat: 'green', look: 'young, ear protection around neck' },
      marco: { id: 'marco', name: 'Marco', role: 'Superintendent',
               carries: 'Not a villain. Schedule, owner and money pressure. Responds to the right argument: the owner\'s open clinic, a stop-work order, rework.',
               hat: 'white', look: 'collared shirt, radio, glasses' },
      safety:{ id: 'safety', name: 'Jordan', role: 'Safety manager',
               carries: 'Owns the written exposure control plan and the respirator program. Signs your field verification.', hat: 'blue', look: 'tablet' },
      sal:   { id: 'sal', name: 'Sal', role: 'Concrete cutter, cutting and coring sub (20 years in)',
               carries: 'Runs the core rig and the walk-behind saw. Proud of his water setup. Fast, careful, and blunt about what works.',
               hat: 'orange', look: { base: 'dee', skin: '#B9835A', hair: '#2B211B', hat: '#F26B1D', shirt: '#3E4C59', vest: '#C6E23A', bg: '#F5DCC4' } },
      wes:   { id: 'wes', name: 'Wes', role: 'Foreman, flooring subcontractor',
               carries: 'Wants the slab ground today and wants it dry. Thinks water controls will wreck his moisture readings and his schedule.',
               hat: 'yellow', look: { base: 'marco', skin: '#E2B48F', hair: '#6B4A2E', hat: '#FFC629', shirt: '#7A4E2D', vest: '#F7893B', bg: '#E6E0CF' } },
      narrator: { id: 'narrator', name: 'Crew', role: 'Narrator', carries: '', hat: 'none', look: '' }
    },

    /* Module order is fixed; files register into these slots. */
    order: ['m1', 'm2', 'm3', 'm4'],
    outline: [
      { id: 'm1', num: 1, title: 'The dust you can\'t see', minutes: 15, build: 'Rise + Storyline' },
      { id: 'm2', num: 2, title: 'Table 1: match the task to the controls', minutes: 20, build: 'Storyline' },
      { id: 'm3', num: 3, title: 'The written plan and the daily walk', minutes: 15, build: 'Storyline + Rise' },
      { id: 'm4', num: 4, title: 'Leading the crew: subs, respirators, medical, training', minutes: 15, build: 'Storyline' },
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
    audio: {},          // clipKey → [src, seconds]  (generated: content/audio.js)
    addAudio: function (map) { Object.assign(this.audio, map); },
    setExam: function (exam) { this.exam = exam; },
    getModule: function (id) { return this.modules.find(function (m) { return m.id === id; }) || null; }
  };
  root.COURSE = COURSE;
})(typeof window !== 'undefined' ? window : globalThis);
