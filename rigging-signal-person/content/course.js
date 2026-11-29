/* ==========================================================================
   COURSE — Rigging & Signal Person: metadata, characters, story world and registration helpers.
   Every other content file calls COURSE.addModule / addMedia / addScene / setExam.
   Course-local interaction types (sling calculator, hitch selector, hand signals) live in content/blocks.js.
   ========================================================================== */
(function (root) {
  'use strict';
  var COURSE = {
    meta: {
      id: 'RSP-2026',
      title: 'Rigging & Signal Person',
      subtitle: 'Know the load. Rig it right. One clear voice to the operator. Nobody under it.',
      org: 'Upchurch',
      version: '1.0 (Nov 2026)',
      minutes: 270,
      audience: 'Crew members and foremen who rig loads and signal cranes on Upchurch projects',
      standards: ['29 CFR 1926 Subpart CC (1926.1400–1442): 1926.1401, .1404, .1407–.1411, .1417, .1419–.1422, .1424, .1425, .1428, .1431',
                  '29 CFR 1926.251 Rigging equipment for material handling', 'ASME B30.9 Slings', 'ASME B30.26 Rigging Hardware',
                  'ASME B30.10 Hooks', 'Course design: ANSI/ASSP Z490.1'],
      passRule: '80% overall, 100% on critical items, 3 attempts',
      certificate: 'Rigging & Signal Person: Knowledge Component Complete. This certificate confirms completion of online training only. It does not qualify the holder as a signal person or a qualified rigger. A signal person must also pass a practical test and be documented as qualified by a qualified evaluator under 29 CFR 1926.1428, and a qualified rigger must demonstrate the ability to perform the rigging work to the employer (29 CFR 1926.1401). Both are recorded on the field evaluation form.',
      disclaimer: 'Riverside Medical Office and every character in this course are fictional composites. No real incident or company is named.',
      filePrefix: 'Rigging-SignalPerson',
      examMinutes: 20,
      program: 'Crane & rigging program',
      certPrefix: 'RSP',
      certStandards: '29 CFR 1926 Subpart CC · 1926.251 · ASME B30.9 / B30.10 / B30.26',
      examFormats: 'Scenario multiple choice · select all that apply · spot it on a lift scene · a sling-tension number · put the steps in order',
      passNote: 'Remember: you are not a qualified signal person or qualified rigger until the practical evaluation is done and documented.',
      fieldTitle: 'Field evaluation (practical)',
      fieldSub: 'Signal person practical test by a qualified evaluator (1926.1428) and rigger demonstration',
      fieldHow: 'The exam is the knowledge half. A qualified evaluator watches you signal, and your employer watches you rig, before you are qualified.',
      fieldLead: 'The online course is the knowledge half. A qualified evaluator watches you give signals on a real lift (the practical test in 29 CFR 1926.1428), and your employer watches you rig real loads, marking each item observed, pass or redo, with the date and a signature. You signal or rig unsupervised only after this is documented, and the signal person documentation must be available at the site.',
      fieldHero: 'img_m8_hero',
      fieldForm: { title: 'Field evaluation form (printable)', desc: 'Signal person practical test and rigger demonstration: each item observed, pass or redo, with evaluator, date and signature.', file: 'jobaids/field-evaluation-form.html', pdf: 'jobaids/pdf/field-evaluation-form.pdf' },
      fieldVerification: [
        ['Signal person: gives every standard hand signal used on the job (Appendix A) correctly and clearly, including stop and emergency stop', 'Module 5'],
        ['Signal person: runs a radio or voice lift with the agreed protocol (function, direction, distance/speed, stop) on a tested, dedicated channel', 'Module 5'],
        ['Signal person: positions to see the load and be seen by the operator, and stops the lift when the view or communication is lost', 'Modules 5 & 7'],
        ['Rigger: estimates the weight and center of gravity of a real load and checks it against the lift plan', 'Module 2'],
        ['Rigger: selects slings, hitch and hardware and works out sling tension at the actual sling angle', 'Modules 2 & 3'],
        ['Rigger: inspects slings, shackles and hooks before the shift and removes a defective item from service', 'Module 4'],
        ['Rigger: rigs and tag-lines a load, makes the trial lift, and keeps everyone out of the fall zone', 'Module 6'],
        ['Leads a pre-lift meeting: swing radius barricades, power-line clearance, signals, and who has the stop', 'Modules 6 & 7']
      ]
    },

    project: {
      name: 'Riverside Medical Office',
      summary: '4-story structural steel frame, composite metal deck with concrete slabs, low-slope TPO roof. Crane work every day.',
      facts: [
        ['Frame', 'Structural steel, composite metal deck, cast-in-place slabs'],
        ['Height', '4 stories, 14 ft floor to floor'],
        ['Cranes', '90-ton hydraulic mobile crane on the east lot; telehandler for small picks'],
        ['Picks this phase', 'Roof steel and screen dunnage, a 6,800 lb rooftop unit, unitized curtain-wall panels, rebar bundles'],
        ['Overhead lines', '13.8 kV distribution line along River Road, north side of the site'],
        ['Schedule', '2 weeks behind after a steel delivery slip'],
        ['Rhythm', '6:30 a.m. huddle; crane pre-lift meeting at 6:45']
      ]
    },

    characters: {
      ray:   { id: 'ray',   name: 'Ray',   role: 'Foreman, 28 years in',
               carries: 'Has rigged more picks than anyone on site. "Just swing it over them, it\'s up for a second." Comes around.',
               hat: 'white', look: 'gray beard, sunglasses on hat brim' },
      tasha: { id: 'tasha', name: 'Tasha', role: 'Lead hand, qualified rigger',
               carries: 'Your stand-in and narrator. Rigs, signals, makes calls, sometimes gets pushback.',
               hat: 'white', look: 'orange sticker on hat, braids' },
      dee:   { id: 'dee',   name: 'Dee',   role: 'Second-year apprentice',
               carries: 'On tag lines and learning to rig. Watches what the crew does, not what the rules say.',
               hat: 'green', look: 'young, ear protection around neck' },
      marco: { id: 'marco', name: 'Marco', role: 'Superintendent',
               carries: 'Schedule, owner and money pressure. Responds to the right argument.',
               hat: 'white', look: 'collared shirt, radio, glasses' },
      safety:{ id: 'safety', name: 'Jordan', role: 'Safety manager',
               carries: 'Runs the practical evaluations and signs the field evaluation form.', hat: 'blue', look: 'tablet' },
      bev:   { id: 'bev',   name: 'Bev',   role: 'Crane operator, 24 years in the seat',
               carries: 'Calm, exact, and the final word on whether the hook moves. Stops for anyone\'s stop signal.',
               hat: 'white',
               look: { base: 'marco', skin: '#E3B38E', hair: '#B9B3AA', hat: '#F4F6F7', shirt: '#3D4E5E', vest: '#F7893B', bg: '#F3E1C7' } },
      andre: { id: 'andre', name: 'Andre', role: 'Qualified signal person',
               carries: 'One voice to the operator. Knows the signals cold and isn\'t shy about calling all stop.',
               hat: 'orange',
               look: { base: 'narrator', skin: '#6B4430', hair: '#1E1510', hat: '#F26B1D', shirt: '#24313D', vest: '#C6E23A', bg: '#FFE3B8' } },
      nico:  { id: 'nico',  name: 'Nico',  role: 'Ironworker connector',
               carries: 'Lands steel at the top of the frame. Needs the load controlled, not "close enough."',
               hat: 'navy',
               look: { base: 'dee', skin: '#A86F4C', hair: '#2B1D14', hat: '#2E4A73', shirt: '#6B4A2E', vest: '#C6E23A', bg: '#D6E4F0' } },
      narrator: { id: 'narrator', name: 'Crew', role: 'Narrator', carries: '', hat: 'none', look: '' }
    },

    /* Module order is fixed; files register into these slots. */
    order: ['m0', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8'],
    outline: [
      { id: 'm0', num: 0, title: 'Start here: every pick, every time', minutes: 10, build: 'Rise' },
      { id: 'm1', num: 1, title: 'Who does what on a pick', minutes: 20, build: 'Rise + Storyline' },
      { id: 'm2', num: 2, title: 'Know the load: weight, center of gravity, sling angles', minutes: 35, build: 'Storyline' },
      { id: 'm3', num: 3, title: 'Slings, hitches and hardware', minutes: 30, build: 'Storyline + Rise' },
      { id: 'm4', num: 4, title: 'Inspect it or tag it out', minutes: 35, build: 'Storyline' },
      { id: 'm5', num: 5, title: 'Signals: one clear voice to the operator', minutes: 35, build: 'Storyline' },
      { id: 'm6', num: 6, title: 'Control the lift zone', minutes: 35, build: 'Storyline' },
      { id: 'm7', num: 7, title: 'Plan the lift, run the lift', minutes: 30, build: 'Rise + Storyline' },
      { id: 'm8', num: 8, title: 'Capstone: lift day at Riverside', minutes: 20, build: 'Storyline' },
      { id: 'exam', num: 'Exam', title: 'Final assessment', minutes: 20, build: 'LMS / Storyline quiz' }
    ],

    modules: [],
    media: {},
    scenes: {},
    exam: null,
    blockTypes: {},     // course-local block types (content/blocks.js)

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
