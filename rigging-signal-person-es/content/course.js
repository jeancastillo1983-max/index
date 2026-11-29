/* ==========================================================================
   COURSE — Rigging Competent Person: metadata, characters, story world and registration helpers.
   Every other content file calls COURSE.addModule / addMedia / addScene / setExam.
   Course-local interaction types (sling calculator, hitch selector, hand signals) live in content/blocks.js.
   ========================================================================== */
(function (root) {
  'use strict';
  var COURSE = {
    meta: {
      id: 'RCP-ES-2026',
      lang: 'es',
      title: 'Rigging Competent Person',
      subtitle: 'Rigging, signals and the lift zone: what you inspect, what you allow, and when you stop the pick.',
      org: 'Upchurch',
      version: '1.0 (Nov 2026)',
      minutes: 270,
      audience: 'Foremen and lead hands being designated as competent persons for rigging and crane lifts on Upchurch projects',
      standards: ['29 CFR 1926.32(f) competent person', '29 CFR 1926.251 Rigging equipment for material handling',
                  '29 CFR 1926 Subpart CC (1926.1400–1442): 1926.1401, .1404, .1407–.1411, .1417–.1422, .1424, .1425, .1428, .1431',
                  'ASME B30.9 Slings', 'ASME B30.26 Rigging Hardware', 'ASME B30.10 Hooks', 'Course design: ANSI/ASSP Z490.1'],
      passRule: '80% overall, 100% on critical items, 3 attempts',
      certificate: 'Rigging Competent Person: Knowledge Component Complete. This certificate confirms completion of online training only. The holder is not designated as a competent person until the employer\'s field verification is signed and the employer grants authority to take prompt corrective measures under 29 CFR 1926.32(f). It does not qualify the holder as a signal person (29 CFR 1926.1428) or as a qualified rigger (29 CFR 1926.1401).',
      disclaimer: 'Riverside Medical Office and every character in this course are fictional composites. No real incident or company is named.',
      filePrefix: 'Rigging-SignalPerson-ES',
      examMinutes: 20,
      program: 'Competent person program',
      durationLabel: '4.5 hours',
      homeFacts: [['4.5 hours', 'self-paced, 10 parts'], ['10–35 min', 'per module, bookmarked'], ['80% + 100%', 'overall + critical items'], ['Field sign-off', 'before designation']],
      fieldNote: 'Passing the exam is the knowledge half. Your safety manager signs the field half on a real lift before you are designated.',
      certPrefix: 'RCP',
      certStandards: '29 CFR 1926.32(f) · 1926.251 · Subpart CC · ASME B30.9 / B30.10 / B30.26',
      examFormats: 'Scenario multiple choice · select all that apply · spot it on a lift scene · a sling-tension number · put the steps in order',
      passNote: 'Remember: you are not designated as the rigging competent person until your safety manager signs the field verification.',
      fieldTitle: 'Field verification sign-off',
      fieldSub: 'Completed by your safety manager on a live lift',
      fieldHow: 'Passing the exam is the knowledge half. Your safety manager signs the field half on a real lift before you are designated.',
      fieldLead: 'The online course is the knowledge half. Your safety manager watches you do these eight things on real lifts and marks each one observed, pass, or redo, with the date and a signature. You are designated only after this is signed and your employer gives you the authority to take prompt corrective measures (29 CFR 1926.32(f)).',
      fieldHero: 'img_m8_hero',
      fieldForm: { title: 'Field verification sign-off (printable)', desc: 'One page. Eight items observed on live lifts, each marked observed, pass or redo, with date and signature.', file: 'jobaids/field-verification-signoff.html', pdf: 'jobaids/pdf/field-verification-signoff.pdf' },
      fieldVerification: [
        ['Performs the pre-shift rigging inspection (slings, shackles, hooks) and removes and tags out a defective or untagged item', 'Module 4'],
        ['Verifies the weight and center of gravity of a real load, including the rigging, before it is picked', 'Module 2'],
        ['Checks the crew\'s rigging plan for two real picks: sling, hitch, hardware and sling tension at the actual angle', 'Modules 2 & 3'],
        ['Walks the lift zone: swing-radius barricades, power-line distance (20 ft / Table A) and encroachment measures, fall zone and load route', 'Module 6'],
        ['Confirms the signal person\'s qualification documentation is on site and the signal method is set and tested before the lift', 'Module 5'],
        ['Runs a pre-lift meeting: weight, rigging, signals, who has the stop, lost-communication rule', 'Module 7'],
        ['Stops a lift or corrects an unsafe condition and explains why (role-play with the safety manager is acceptable)', 'Modules 1 & 7'],
        ['Reviews crew records: who is a qualified rigger for which tasks, signal person documentation, training', 'Module 7']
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
      tasha: { id: 'tasha', name: 'Tasha', role: 'Lead hand, newly designated rigging competent person',
               carries: 'Your stand-in and narrator. Inspects, approves, stops picks, sometimes gets it wrong, gets pushback.',
               hat: 'white', look: 'orange sticker on hat, braids' },
      dee:   { id: 'dee',   name: 'Dee',   role: 'Second-year apprentice',
               carries: 'On tag lines and learning to rig. Watches what the crew does, not what the rules say.',
               hat: 'green', look: 'young, ear protection around neck' },
      marco: { id: 'marco', name: 'Marco', role: 'Superintendent',
               carries: 'Schedule, owner and money pressure. Responds to the right argument.',
               hat: 'white', look: 'collared shirt, radio, glasses' },
      safety:{ id: 'safety', name: 'Jordan', role: 'Safety manager',
               carries: 'Signs your field verification. Backs the stop when it matters.', hat: 'blue', look: 'tablet' },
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
      { id: 'm0', num: 0, title: 'Start here: why you, why now', minutes: 10, build: 'Rise' },
      { id: 'm1', num: 1, title: 'The competent person on a lift: your authority and your duty', minutes: 25, build: 'Rise + Storyline' },
      { id: 'm2', num: 2, title: 'Check the load: weight, center of gravity, sling angles', minutes: 35, build: 'Storyline' },
      { id: 'm3', num: 3, title: 'Approve the rigging: slings, hitches and hardware', minutes: 30, build: 'Storyline + Rise' },
      { id: 'm4', num: 4, title: 'Your daily inspection: in service or tagged out', minutes: 35, build: 'Storyline' },
      { id: 'm5', num: 5, title: 'Signals and communication on your lift', minutes: 25, build: 'Storyline' },
      { id: 'm6', num: 6, title: 'Control the lift zone', minutes: 35, build: 'Storyline' },
      { id: 'm7', num: 7, title: 'Leading the crew: plans, pressure and stop work', minutes: 35, build: 'Rise + Storyline' },
      { id: 'm8', num: 8, title: 'Capstone: one lift day as the competent person', minutes: 20, build: 'Storyline' },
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
