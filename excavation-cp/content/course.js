/* ==========================================================================
   COURSE — Excavation & Trenching Competent Person.
   Metadata, characters, story world and registration helpers.
   Every other content file calls COURSE.addModule / addMedia / addScene / setExam.
   ========================================================================== */
(function (root) {
  'use strict';
  var COURSE = {
    meta: {
      id: 'EXCP-2026',
      title: 'Excavation & Trenching Competent Person',
      subtitle: 'Read the dirt. Protect the hole. Get everyone out before the wall moves.',
      org: 'Upchurch',
      version: '1.0 (Nov 2026)',
      minutes: 360,
      audience: 'Foremen and lead hands being designated as excavation competent persons',
      standards: ['29 CFR 1926.32(f)', '29 CFR 1926 Subpart P (1926.650–652) and Appendices A–F',
                  'Manufacturer tabulated data for shields and shoring', 'Course design: ANSI/ASSP Z490.1'],
      passRule: '80% overall, 100% on critical items, 3 attempts',
      certificate: 'Excavation & Trenching Competent Person: Knowledge Component Complete. This certificate confirms completion of online training only. The holder is not designated as a competent person until the employer\'s field verification is signed and the employer grants authority to take prompt corrective measures under 29 CFR 1926.32(f) and 29 CFR 1926.650(b).',
      disclaimer: 'Riverside Medical Office and every character in this course are fictional composites. No real incident or company is named.',
      filePrefix: 'Excavation-CP',
      examMinutes: 25,
      certPrefix: 'EXCP',
      certStandards: '29 CFR 1926.650(b) · Subpart P (1926.650–652) · Appendices A–F',
      fieldHero: 'img_m6_hero',
      fieldVerification: [
        ['Confirms utility locates and marks are current, and exposes a line by safe hand digging or vacuum excavation before machine digging nearby', 'Module 3'],
        ['Walks an open excavation and identifies existing and predictable hazards, including spoil, equipment, water and atmosphere', 'Module 4'],
        ['Classifies soil at an actual excavation using at least one visual and one manual test, and records the result', 'Module 5'],
        ['Selects a protective system for a real trench and shows where the slope, shoring or shield data comes from', 'Module 6'],
        ['Checks a trench box against its tabulated data: depth rating, soil type, placement and gap at the walls', 'Module 6'],
        ['Completes a daily excavation inspection before work starts and after a rain, and states when workers must come out', 'Module 7'],
        ['Walks through the site cave-in emergency plan and confirms rescue contacts and equipment', 'Module 8'],
        ['Demonstrates a stop-work conversation (role-play with the safety manager is acceptable)', 'Module 8']
      ]
    },

    project: {
      name: 'Riverside Medical Office',
      summary: '4-story structural steel and concrete medical office; the site and utility work around it.',
      facts: [
        ['Building', '4-story structural steel frame, composite deck, cast-in-place slabs'],
        ['Foundations', 'Spread footings and grade beams; elevator pit 8 ft below slab'],
        ['Site utilities', 'Storm lateral to the detention vault; sanitary lateral to the city main under Riverside Avenue'],
        ['Street tie-in', 'Sanitary main 11 ft deep in Riverside Ave; one-weekend lane-closure permit'],
        ['Soils', 'Stiff clay over the north half; old fill and sand near the street; groundwater about 9 ft'],
        ['Schedule', '2 weeks behind; the city permit window for the tie-in cannot move'],
        ['Rhythm', '6:30 a.m. huddle; first trench inspection before anyone goes in']
      ]
    },

    characters: {
      ray:   { id: 'ray',   name: 'Ray',   role: 'Foreman, 28 years in',
               carries: 'Has dug more trench than anyone on site. "We\'ve never had a cave-in." Comes around by the end.',
               hat: 'white', look: 'gray beard, sunglasses on hat brim' },
      tasha: { id: 'tasha', name: 'Tasha', role: 'Lead hand, newly designated excavation competent person',
               carries: 'Your stand-in. Makes calls, gets pushback, sometimes gets it wrong.',
               hat: 'white', look: 'orange CP sticker on hat, braids' },
      dee:   { id: 'dee',   name: 'Dee',   role: 'Second-year apprentice',
               carries: 'Watches what the crew does, not what the rules say. The person you protect.',
               hat: 'green', look: 'young, ear protection around neck' },
      marco: { id: 'marco', name: 'Marco', role: 'Superintendent',
               carries: 'Not a villain. Schedule, the city permit window and money. Responds to the right argument.',
               hat: 'white', look: 'collared shirt, radio, glasses' },
      wes:   { id: 'wes',   name: 'Wes',   role: 'Excavator operator, 22 years on machines',
               carries: 'Reads dirt through the bucket. Fast, proud, sets spoil wherever the swing is shortest.',
               hat: 'yellow', desc: 'mustache, flannel under vest',
               look: { base: 'luis', skin: '#C68E66', hair: '#4A3A2E', hat: '#FFC629', shirt: '#6B4E3A', vest: '#C6E23A', bg: '#F3E3B5' } },
      nina:  { id: 'nina',  name: 'Nina',  role: 'Pipe layer, utility crew lead',
               carries: 'Spends her day in the bottom of the trench. Trusts the box, sometimes too much.',
               hat: 'orange', desc: 'ear protection around neck',
               look: { base: 'dee', skin: '#E2B08C', hair: '#7A3E1E', hat: '#F26B1D', shirt: '#2F6DB5', vest: '#C6E23A', bg: '#CFE6EC' } },
      safety:{ id: 'safety', name: 'Jordan', role: 'Safety manager',
               carries: 'Signs your field verification.', hat: 'blue', look: 'tablet' },
      narrator: { id: 'narrator', name: 'Crew', role: 'Narrator', carries: '', hat: 'none', look: '' }
    },

    /* Module order is fixed; files register into these slots. */
    order: ['m0', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8', 'm9'],
    outline: [
      { id: 'm0', num: 0, title: 'Start here: why you, why the dirt', minutes: 15, build: 'Rise' },
      { id: 'm1', num: 1, title: 'The wall that gave no warning', minutes: 30, build: 'Rise + Storyline' },
      { id: 'm2', num: 2, title: 'The competent person in the hole: authority and duty', minutes: 30, build: 'Rise + Storyline' },
      { id: 'm3', num: 3, title: 'Before the bucket: utilities, traffic and the street', minutes: 35, build: 'Rise + Storyline' },
      { id: 'm4', num: 4, title: 'Reading the open trench', minutes: 40, build: 'Storyline' },
      { id: 'm5', num: 5, title: 'Soil: what the dirt is telling you', minutes: 45, build: 'Storyline' },
      { id: 'm6', num: 6, title: 'Protective systems: slope, shore or shield', minutes: 50, build: 'Storyline' },
      { id: 'm7', num: 7, title: 'Daily inspection and changing conditions', minutes: 35, build: 'Storyline + Rise' },
      { id: 'm8', num: 8, title: 'Cave-in rescue, pressure and stop work', minutes: 35, build: 'Storyline' },
      { id: 'm9', num: 9, title: 'Capstone: tie-in weekend on Riverside Avenue', minutes: 20, build: 'Storyline' },
      { id: 'exam', num: 'Exam', title: 'Final assessment', minutes: 25, build: 'LMS / Storyline quiz' }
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
