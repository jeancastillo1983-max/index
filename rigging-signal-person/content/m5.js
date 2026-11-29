/* ==========================================================================
   Module 5 — Signals: one clear voice to the operator (35 min · Storyline)
   Objectives: know when a signal person is required; give and read the 19
   Standard Method hand signals (Appendix A); run radio and voice signals;
   one signal person at a time, anyone can stop, stop when communication is lost.
   Facts: docs/rigging-signal-person/facts-subpart-cc.md §5, §8.
   ========================================================================== */
COURSE.addModule({
  id: 'm5', num: 5, title: 'Signals: one clear voice to the operator', minutes: 35,
  build: 'Storyline',
  tagline: 'Bev can only move the hook as well as you can talk to her.',
  hero: 'img_m5_hero',
  objectives: [
    'Recognize when a signal person is required: the load or its landing is out of the operator\'s full view, the view in the direction of travel is blocked, or site conditions call for one.',
    'Give and read the 19 Standard Method hand signals in Appendix A, including stop and emergency stop.',
    'Run radio and voice signals: tested on site, dedicated channel, agreed signals, function and direction, then distance or speed, then stop.',
    'Keep one signal person at a time, give directions from the operator\'s view, and stop when communication is lost.'
  ],
  citations: ['29 CFR 1926.1419(a)', '29 CFR 1926.1419(c)', '29 CFR 1926.1419(f)', '29 CFR 1926.1419(h)', '29 CFR 1926.1419(j)', '29 CFR 1926.1419(k)',
    '29 CFR 1926.1419(m)', '29 CFR 1926.1420', '29 CFR 1926.1421', '29 CFR 1926.1422', '29 CFR 1926.1417(y)', '29 CFR 1926.1428', 'Appendix A to Subpart CC'],
  jobAids: [
    { title: 'Hand-signal chart', file: 'jobaids/hand-signal-chart.html', pdf: 'jobaids/pdf/hand-signal-chart.pdf',
      desc: 'All 19 Standard Method signals with figures. Post it on the equipment or near the hoisting work.' },
    { title: 'Signal person practical evaluation form', file: 'jobaids/signal-person-practical-evaluation.html', pdf: 'jobaids/pdf/signal-person-practical-evaluation.pdf',
      desc: 'For the qualified evaluator: knowledge test record, every signal pass or redo, radio and voice, and the types of signaling qualified for.' }
  ],
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm5-l1', title: 'When the operator can\'t see it', minutes: 10, blocks: [
      { type: 'hero', kicker: 'Module 5 · Signals', title: 'One clear voice to the operator',
        text: 'Bev has 24 years in the seat. She still can\'t see through four floors of steel.',
        media: 'img_m5_hero',
        narration: 'This module is about the conversation between the ground and the seat. Bev is as good an operator as I\'ve worked with. She still can\'t see through four floors of steel. That\'s where we come in.',
        sb: { visual: 'Photo: signal person in full PPE in the operator\'s line of sight, crane behind.', search: 'crane signal person hand signals', build: 'Rise: Banner. Storyline scenes below embedded.' } },

      { type: 'scenario', id: 'm5-open', title: 'Decide first: Nico\'s beam at Level 4',
        intro: 'East lot, 7:20 a.m. Bev is picking a W12×26 roof beam. Nico is waiting to connect it at Level 4, on the far side of the frame.',
        start: 'q',
        narration: 'Decide first. Nico is waiting at Level 4, on the far side of the frame from Bev. Ray is on the ground near the crane. What do you set up before the hook moves?',
        sb: { visual: 'Art: crane on the east lot, beam rising; Nico at L4 behind columns, out of the cab\'s view.', search: 'ironworker connector steel beam crane', build: 'Storyline: one decision slide, three choices → feedback layer per choice → continue. Variable M5_Open.' },
        nodes: {
          q: { speaker: 'ray', text: '“Bev can see the beam come up. Nico can holler when it\'s close. We\'ve done it that way forever.” Once the beam passes Level 3 it\'s behind the frame, out of Bev\'s view.',
            choices: [
              { text: 'Put a qualified signal person where Bev can see them and they can see the landing, or set up a tested radio with Andre on the deck.', next: 'good', tone: 'good',
                fb: 'Right. The landing point is out of Bev\'s full view, so a signal person is required.', cite: '1926.1419(a)(1)' },
              { text: 'Let Nico wave her in himself from Level 4.', next: 'ok', tone: 'ok',
                fb: 'Only if Nico is a qualified signal person and Bev can actually see him. Behind the columns, she can\'t.', cite: ['1926.1419(a)', '1926.1428(a)'] },
              { text: 'Ray\'s right. Bev\'s been doing this 24 years. She\'ll feel it.', next: 'bad', tone: 'bad',
                fb: 'Experience doesn\'t see through steel. When the load or its landing is out of the operator\'s full view, a signal person is required.', cite: '1926.1419(a)(1)' }
            ] },
          good: { end: true, outcome: 'good', title: 'One voice, in view',
            text: 'Andre goes up with a radio, tests it with Bev on the dedicated channel, and calls the beam in. Nico never has to holler.', cite: '1926.1420' },
          ok: { end: true, outcome: 'ok', title: 'Close, but check two things',
            text: 'Is Nico qualified as a signal person, with documentation at the site? Can Bev see his hands from the cab? If either answer is no, use Andre or a radio.', cite: '1926.1428(a)(3)' },
          bad: { end: true, outcome: 'bad', title: 'Blind pick',
            text: 'The beam swings into a column at Level 4 and Nico has nowhere to go. Hollering isn\'t a signal system. Get a signal person in place first.', cite: '1926.1419(a)(1)' }
        } },

      { type: 'text', heading: 'Three times you need a signal person',
        body: ['1. The <b>point of operation</b> (the load\'s travel, or the area near or at where it lands) isn\'t in the operator\'s full view.',
          '2. The crane is <b>traveling</b> and the view in the direction of travel is blocked.',
          '3. The operator or the person handling the load says one is needed for <b>site-specific safety</b> reasons.'],
        narration: 'There are three triggers. The load or its landing is out of the operator\'s full view. The crane is traveling and can\'t see where it\'s going. Or the operator or the person handling the load says we need one. Any one of the three is enough.',
        sb: { visual: 'Three icons: eye with a wall, crane with obstructed path, hand raised.', search: 'crane operator view obstructed', build: 'Rise: Text block with numbered list.' } },

      { type: 'sort', id: 'm5-need-sort', title: 'Signal person required?',
        prompt: 'Sort each Riverside pick.',
        buckets: [{ id: 'yes', label: 'Signal person required' }, { id: 'no', label: 'Not required by the rule' }],
        items: [
          { text: 'Curtain-wall panel landing at Level 3, inside the slab edge, behind the frame from the cab', bucket: 'yes', fb: 'The landing is out of Bev\'s full view.' },
          { text: 'Crane walking across the lot with the view blocked by a material trailer', bucket: 'yes', fb: 'Traveling with the view in the direction of travel obstructed.' },
          { text: 'Rebar bundle set on the ground 40 ft in front of the cab, wide open view, nobody near', bucket: 'no', fb: 'Full view of the load and landing. Bev can still ask for a signal person any time.' },
          { text: 'Bev says the wind gusts and the crowd at the gate make her want a signal person', bucket: 'yes', fb: 'The operator called it for site-specific safety. That\'s enough.' },
          { text: 'Dee, on the tag line, says she can\'t see the landing and wants someone to call it', bucket: 'yes', fb: 'The person handling the load can call for one too.' }
        ],
        narration: 'Sort these five picks. Some need a signal person by rule. One doesn\'t, though Bev could still ask.',
        sb: { visual: 'Two buckets; five text chips.', search: 'crane lift construction site', build: 'Storyline: drag and drop, 5 items, 2 targets; feedback layer per drop. Cite 1926.1419(a)(1)–(3) on each.' } },

      { type: 'callout', variant: 'receipt', title: 'The Standard Method',
        body: 'Hand signals on a crane are the <b>Standard Method</b>: the 19 signals in Appendix A. A different signal is allowed only when the Standard Method can\'t work or doesn\'t cover the operation, and then the operator, signal person and lift director agree on it before the lift. The chart is posted on the crane or near the work.',
        cite: ['1926.1419(c)', '1926.1422', 'Appendix A'],
        narration: 'Hand signals have to be the Standard Method, the nineteen in Appendix A. You only make up a signal when the standard ones can\'t do the job, and then everybody agrees on it before the lift. And the chart gets posted on the crane or near the work.' },

      { type: 'callout', variant: 'field-check', title: 'Field check: is the chart posted?',
        body: 'Walk to the crane today. Is the hand-signal chart on the machine, or posted where the hoisting happens? If not, print the one from this module and put it up.',
        narration: 'Field check. Is the hand-signal chart on the crane or posted near the work? If it isn\'t, print the one from this module.' },

      { type: 'mcq', id: 'm5-mcq-who', question: 'Nico is a skilled connector but has no signal person documentation. Can he signal Bev on the Level 4 pick?',
        options: [
          { text: 'Yes, if Bev agrees.', correct: false, fb: 'Agreement doesn\'t replace qualification.' },
          { text: 'No. A signal person must be qualified under 1926.1428 before giving signals, with the documentation available at the site.', correct: true, fb: 'Right. The employer has to have that documentation before the first signal.' },
          { text: 'Yes, connectors are exempt.', correct: false, fb: 'There\'s no connector exemption for signaling.' }
        ],
        explain: 'Before anyone gives signals, the employer makes sure they meet the qualification requirements, through a third-party or the employer\'s own qualified evaluator. Anyone can still give a stop.',
        cite: '1926.1428(a)',
        narration: 'Quick check before we get to the signals themselves.' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm5-l2', title: 'The 19 signals', minutes: 15, blocks: [
      { type: 'text', heading: 'Learn them like a language',
        body: 'Big, clear, held long enough to read. Stand where Bev can see you against a plain background, not in front of the stacked steel. Directions are always from <b>Bev\'s</b> point of view: "swing left" means her left. <cite>1926.1419(k)</cite>',
        narration: 'Treat the signals like a language. Make them big and clear, and hold them long enough to read. Stand where Bev can see you against a plain background. And every direction is from her seat. Swing left means her left, not yours.',
        sb: { visual: 'Andre facing the cab, arm extended, crane in background.', search: 'crane hand signals construction', build: 'Rise: Text + image.' } },

      { type: 'video', media: 'vid_m5_signals',
        watchFor: 'How long each signal is held, and where the signal person stands relative to the cab.',
        narration: 'A short video on crane hand signals. Watch how long each signal is held, and where the signal person stands.' },

      { type: 'signals', id: 'm5-sig-everyday', mode: 'identify', title: 'Name it: the everyday signals',
        intro: 'You\'ll see these on every pick. Name each one.',
        rounds: [
          { signal: 'hoist' }, { signal: 'lower' }, { signal: 'stop' }, { signal: 'emergency-stop' },
          { signal: 'swing' }, { signal: 'raise-boom' }, { signal: 'lower-boom' }, { signal: 'move-slowly' },
          { signal: 'dog-everything' }, { signal: 'main-hoist' }
        ],
        explain: 'Stop is one arm; emergency stop is both arms. Same motion, palm down, back and forth.',
        narration: 'Ten signals you\'ll use every day. Look at each figure and name it. Pay attention to one arm versus two.',
        sb: { visual: 'Figures sig-*.svg (Andre in full PPE), 4 name options per round.', search: 'crane hand signal chart', build: 'Storyline: 10 slides, figure + 4 radio buttons; correct/incorrect layers show the Appendix A description. Variable M5_SigScore.' } },

      { type: 'signals', id: 'm5-sig-less', mode: 'identify', title: 'Name it: the less common ones',
        intro: 'Telescoping, the whipline, combined boom-and-load moves, travel and trolley. Name each one.',
        rounds: [
          { signal: 'whipline' }, { signal: 'extend-boom' }, { signal: 'retract-boom' },
          { signal: 'raise-boom-lower-load' }, { signal: 'lower-boom-raise-load' }, { signal: 'travel' },
          { signal: 'travel-both-tracks' }, { signal: 'travel-one-track' }, { signal: 'trolley-travel' }
        ],
        explain: 'Crawler travel and trolley travel won\'t come up with our hydraulic crane, but a signal person qualified for hand signals knows the whole Standard Method.',
        narration: 'Nine less common signals. Some, like trolley travel and crawler travel, won\'t come up with our truck crane. You still need to know them.',
        sb: { visual: 'Figures sig-*.svg, 4 name options.', search: 'telescoping boom hand signal', build: 'Storyline: 9 slides, same template as the everyday set.' } },

      { type: 'cards', mode: 'myth', title: 'Myth or field truth?',
        cards: [
          { front: 'Only the signal person can stop the crane.', back: 'Anyone who sees a safety problem gives stop or emergency stop, and Bev obeys it.', verdict: 'myth', cite: ['1926.1419(j)', '1926.1417(y)'] },
          { front: 'A thumbs-up means "you\'re good, take it."', back: 'Thumb up with the arm out is <b>raise boom</b>. Waving a thumbs-up can move the boom. Use the standard signals only.', verdict: 'myth', cite: '1926.1419(c)' },
          { front: '"Move slowly" is a hand held in front of the hand giving the signal.', back: 'Yes. One hand flat in front of the signaling hand turns any motion into a slow one.', verdict: 'truth', cite: 'Appendix A' },
          { front: 'Dog everything means stop and hold it all.', back: 'Hands held together at waist level: stop all motion and hold. Use it for a pause, not a hazard. For a hazard, give stop or emergency stop.', verdict: 'truth', cite: 'Appendix A' }
        ],
        narration: 'Four quick cards. Flip each one and decide: myth or field truth.',
        sb: { visual: 'Flip cards, myth/truth stamp.', search: 'crane signal', build: 'Rise: Flashcards (4).' } },

      { type: 'signals', id: 'm5-sig-perform', mode: 'perform', title: 'Give the signal: Riverside picks',
        intro: 'Here\'s the situation. Tap the signal or signals Andre gives Bev, in order.',
        rounds: [
          { signals: ['move-slowly', 'hoist'], prompt: 'The RTU is just off the trailer. Bring it up, <b>slowly</b>, to check the balance.' },
          { signals: ['main-hoist', 'lower'], prompt: 'Bev was on the whipline for a bundle of clips. Now the beam on the main hook needs to come down to Nico.' },
          { signals: ['swing'], prompt: 'The curtain-wall panel needs to move toward the building, which is to Bev\'s right.' },
          { signals: ['dog-everything'], prompt: 'Nico needs a minute to get his bolts out. Everything holds where it is.' },
          { signals: ['emergency-stop'], prompt: 'A laborer just walked under the load. Stop everything, now.' },
          { signals: ['lower-boom-raise-load'], prompt: 'The rebar bundle needs to go farther out, but it\'s already near the deck: boom down and keep the load where it is.' },
          { signals: ['stop'], prompt: 'The beam is at Nico\'s height. Stop the hoist.' },
          { signals: ['whipline', 'hoist'], prompt: 'Switch to the auxiliary line and lift the light bundle of deck clips.' }
        ],
        explain: 'Order matters: pick the line or the speed first, then the motion.',
        narration: 'Now you\'re Andre. Read the situation and give the signal. Some need two signals in a row, like move slowly then hoist. Order matters.',
        sb: { visual: 'Situation text + 4–6 figure tiles.', search: 'crane signal person', build: 'Storyline: 8 slides; learner clicks figure tiles in order (sequence variable); feedback shows the correct sequence with Appendix A descriptions.' } },

      { type: 'callout', variant: 'warning', title: 'Stop versus emergency stop',
        body: 'Both are palm down, swinging back and forth. <b>One arm</b> is stop. <b>Both arms</b> is emergency stop. Anyone on site who sees a problem can give either one, and the operator obeys.',
        cite: ['Appendix A', '1926.1419(j)', '1926.1417(y)'],
        narration: 'Stop is one arm. Emergency stop is both arms. Anyone who sees a problem can give either one, and Bev will obey it. That includes you, even if you\'re not the signal person.' },

      { type: 'callout', variant: 'tip', title: 'Practice before you\'re tested',
        body: 'Stand in front of a mirror or a buddy with the chart and run all 19. A qualified evaluator will watch you do them on a real crane before you signal on your own.',
        cite: '1926.1428(c)(5)',
        narration: 'Practice them with a buddy and the chart. A qualified evaluator will watch you give them for real before you\'re qualified.' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm5-l3', title: 'Radio, voice, and one voice only', minutes: 10, blocks: [
      { type: 'quote', speaker: 'bev', mood: 'serious',
        text: 'Give me one voice, on one channel, in the same order every time. Two voices and I stop. Dead air and I stop.',
        narration: 'Here\'s Bev at the six forty-five pre-lift meeting.' },

      { type: 'accordion', items: [
        { title: 'Radio: three musts', body: 'Test the radios on site before the lift. Use a dedicated channel. The operator receives hands-free.' },
        { title: 'Voice signals: agree first', body: 'Before the lift, the operator, signal person and lift director agree on the voice signals. Agree again if someone new joins, a signal is changed, or the signals are confusing. Everyone must understand the language used.' },
        { title: 'Every voice signal, in order', body: '1. Function and direction ("hoist up"). 2. Distance and/or speed ("ten feet, slow"). 3. Function and stop ("hoist, stop").' },
        { title: 'More than one crane', body: 'If you signal two cranes, name the crane before every function and direction.' }
      ],
        narration: 'Radio and voice signals have their own rules. Test on site, use a dedicated channel, and the operator listens hands-free. Agree on the words before the lift. And every call goes in the same order: function and direction, then distance or speed, then function and stop.',
        sb: { visual: 'Accordion; radio icon.', search: 'crane radio communication', build: 'Rise: Accordion (4). Cite 1926.1420(a)–(c), 1926.1421(a)–(c), 1926.1419(m).' } },

      { type: 'sequence', id: 'm5-voice-seq', title: 'Put Andre\'s radio call in order',
        prompt: 'Andre is lowering the curtain-wall panel the last few feet to Level 3. Order the call.',
        items: [
          '“Crane one.”',
          '“Load down.”',
          '“Five feet, slow.”',
          '“Two feet… one foot…”',
          '“Load down, stop.”'
        ],
        fb: 'Name the crane if there\'s more than one, then function and direction, then distance or speed, then function and stop.',
        narration: 'Put Andre\'s radio call in the right order. Bev is running one of two cranes on site today.',
        sb: { visual: 'Five radio-call strips to drag into order.', search: 'crane radio', build: 'Storyline: sequence drag; Check reveals order. Cite 1926.1421(b), 1926.1419(m).' } },

      { type: 'callout', variant: 'receipt', title: 'Lost communication = stop',
        body: 'If the radio cuts out or Bev loses sight of the signal person, she safely stops. It stays stopped until communication is back and a proper signal is given and understood. Plan the spot you\'ll stand in, and carry a spare battery.',
        cite: '1926.1419(f)',
        narration: 'If communication is lost, the operator safely stops. Nothing moves until you\'re talking again and a proper signal is understood. Plan your spot and carry a spare battery.' },

      { type: 'scenario', id: 'm5-mixup', title: 'Signal mix-up: the curtain-wall pick',
        intro: 'Panel 3-14 is coming in to Level 3. Andre is the designated signal person on the deck. Ray is on the ground by the trailer.',
        start: 'a',
        narration: 'Signal mix-up. Andre is the signal person for this pick. Ray is on the ground, and he\'s about to help.',
        sb: { visual: 'Scenario cards: Andre on L3 slab edge with radio; Ray on ground waving; Bev in cab.', search: 'curtain wall panel crane installation', build: 'Storyline: branching, 2 decision points, 3 endings. Variable M5_MixUp.' },
        nodes: {
          a: { speaker: 'bev', text: 'On the radio Andre says “load down, slow.” At the same time Ray, below, gives a big “swing” toward the building. Bev stops everything. “Who\'s got this load?”',
            choices: [
              { text: 'Tasha gets on the radio: “Andre has the load. Ray, hands down. Bev, wait for Andre.” Then a 60-second re-brief.', next: 'b', tone: 'good',
                fb: 'One signal person at a time. Bev did exactly right by stopping when she got two.', cite: ['1926.1419(h)', '1926.1419(g)'] },
              { text: 'Let Ray take it from here. He\'s got the better view of the trailer.', next: 'swap', tone: 'ok',
                fb: 'Switching mid-lift without a re-brief is how mix-ups repeat. And can Ray see the landing at Level 3?', cite: '1926.1419(h)' },
              { text: 'Tell Bev to follow whichever signal is safer.', next: 'bad', tone: 'bad',
                fb: 'You just asked the operator to guess. One voice. Always.', cite: '1926.1419(h)' }
            ] },
          b: { speaker: 'ray', text: '“I was just helping. The panel was drifting toward the column.”',
            choices: [
              { text: '“Then that\'s a stop, Ray. Anyone can stop it. But give it to Andre or Bev as a stop, not a swing.”', next: 'good', tone: 'good',
                fb: 'Exactly. Anyone who sees a problem gives stop or emergency stop. Directing the load stays with one person.', cite: ['1926.1419(j)', '1926.1417(y)'] },
              { text: '“Fine, just don\'t do it again.”', next: 'ok2', tone: 'ok',
                fb: 'Ray\'s concern was real. Teach him what to do with it.' }
            ] },
          swap: { end: true, outcome: 'ok', title: 'It worked, barely',
            text: 'Ray waves it in, but he can\'t see the slab edge. The panel bumps the edge form. Next time: one designated signal person who can see the landing, and a re-brief before any change.', cite: '1926.1419(h)' },
          good: { end: true, outcome: 'good', title: 'One voice, and everyone has the stop',
            text: 'The re-brief takes a minute. Andre lands the panel. Ray now knows his move is the stop signal, not a direction. Bev says, “That\'s how I like it.”', cite: ['1926.1419(h)', '1926.1419(j)'] },
          ok2: { end: true, outcome: 'ok', title: 'Panel landed, lesson half-learned',
            text: 'The pick finishes, but Ray still thinks helping means signaling. Tell him: if you see a problem, give stop. Directions come from the signal person.', cite: '1926.1419(j)' },
          bad: { end: true, outcome: 'bad', title: 'Two voices, one load',
            text: 'Bev refuses to guess, as she should. The lift sits while everyone argues. Set it up right: one designated signal person, and everyone else has the stop.', cite: '1926.1419(h)' }
        } },

      { type: 'reflect', id: 'm5-reflect', prompt: 'On your last crane day, who was the signal person, and did everyone know it? What would you say at tomorrow\'s pre-lift meeting?',
        placeholder: 'e.g. “Andre has the load. Everyone else has the stop.”',
        narration: 'Gut check. Think about your last crane day. Did everyone know who the signal person was?' },

      { type: 'callout', variant: 'monday', title: 'Monday: post the chart, name the voice',
        body: 'Print the hand-signal chart and post it on the crane or near the work. At the pre-lift meeting, say out loud who the signal person is, test the radios with the operator, and remind everyone they all have the stop.',
        narration: 'Monday. Post the chart. Name the signal person out loud at the pre-lift meeting. Test the radios. And remind everyone they all have the stop.' },

      { type: 'download', title: 'Hand-signal chart', desc: 'All 19 Standard Method signals, with stop and emergency stop up top.',
        file: 'jobaids/hand-signal-chart.html', pdf: 'jobaids/pdf/hand-signal-chart.pdf' },
      { type: 'download', title: 'Signal person practical evaluation form', desc: 'For the qualified evaluator who tests and documents signal persons under 1926.1428.',
        file: 'jobaids/signal-person-practical-evaluation.html', pdf: 'jobaids/pdf/signal-person-practical-evaluation.pdf' }
    ] }
  ],

  kc: { title: 'Knowledge check', questions: [
    { question: 'The curtain-wall panel lands at Level 3 behind the frame, out of Bev\'s full view. What\'s required?', options: [
      { text: 'A qualified signal person (hand signals in view, or radio)', correct: true, fb: 'Right: the point of operation is out of the operator\'s full view.' },
      { text: 'Nothing, if Bev has done the pick before', correct: false, fb: 'Experience doesn\'t replace a view of the landing.' },
      { text: 'A second operator in the cab', correct: false, fb: 'That doesn\'t give anyone a view of the landing.' }
    ], explain: 'A signal person is required when the point of operation is not in full view of the operator.', cite: '1926.1419(a)(1)' },
    { question: 'Which signal is the emergency stop?', options: [
      { text: 'One arm out, palm down, swinging back and forth', correct: false, fb: 'That\'s stop.' },
      { text: 'Both arms out, palms down, swinging back and forth', correct: true, fb: 'Right. Two arms is emergency stop.' },
      { text: 'Hands held together at waist level', correct: false, fb: 'That\'s dog everything.' }
    ], explain: 'Emergency stop: both arms extended to the sides, palms down, swinging back and forth.', cite: 'Appendix A to Subpart CC' },
    { question: 'Mid-lift, Andre\'s radio goes dead. What does Bev do?', options: [
      { text: 'Finish the motion she was on', correct: false, fb: 'No. She stops.' },
      { text: 'Safely stop until communication is back and a proper signal is given and understood', correct: true, fb: 'Right.' },
      { text: 'Switch to hand signals from whoever is closest', correct: false, fb: 'Only a qualified signal person she can see, after communication is reestablished.' }
    ], explain: 'Lost communication means a safe stop until communication is reestablished and a proper signal is given and understood.', cite: '1926.1419(f)' },
    { question: 'Which voice call follows the required order?', options: [
      { text: '“Ten feet, slow, hoist up… hoist, stop.”', correct: false, fb: 'Function and direction come first.' },
      { text: '“Hoist up, ten feet, slow… hoist, stop.”', correct: true, fb: 'Function and direction, distance/speed, then function and stop.' },
      { text: '“Up, up, up… whoa!”', correct: false, fb: 'Not an agreed voice signal.' }
    ], explain: 'Each voice signal: function and direction; distance and/or speed; function and stop.', cite: '1926.1421(b)' },
    { question: 'Ray sees the panel drifting toward a column while Andre is signaling. What should Ray do?', options: [
      { text: 'Give a swing signal to steer it away', correct: false, fb: 'Only one person gives directions.' },
      { text: 'Give stop (or emergency stop)', correct: true, fb: 'Right. Anyone can stop it, and Bev obeys.' },
      { text: 'Nothing, it\'s Andre\'s lift', correct: false, fb: 'Anyone aware of a safety problem must alert with a stop.' }
    ], explain: 'Only one person signals at a time, but anyone aware of a safety problem gives a stop or emergency stop, and the operator obeys.', cite: ['1926.1419(h)', '1926.1419(j)', '1926.1417(y)'] }
  ] }
});
