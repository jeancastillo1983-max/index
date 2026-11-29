/* ==========================================================================
   Module 5 — Signals and communication on your lift (25 min · Storyline)
   The competent person's job: know when a signal person is required, confirm
   their documentation is on site (not evaluate them), recognize the 19 Standard
   Method signals, and enforce one voice, anyone's stop, radio/voice protocol
   and stop-on-lost-communication.
   Facts: docs/rigging-signal-person/facts-subpart-cc.md §4, §5, §8.
   ========================================================================== */
COURSE.addModule({
  id: 'm5', num: 5, title: 'Signals and communication on your lift', minutes: 25,
  build: 'Storyline',
  tagline: 'Bev can only move the hook as well as we talk to her. Setting that up is my job.',
  hero: 'img_m5_hero',
  objectives: [
    'Recognize when a signal person is required: the load or its landing is out of the operator\'s full view, the view in the direction of travel is blocked, or site conditions call for one.',
    'Confirm the signal person\'s qualification documentation is on site and lists the type of signaling used today.',
    'Recognize the 19 Standard Method hand signals, including stop and emergency stop, and make sure the chart is posted.',
    'Enforce one signal person at a time, anyone\'s stop, directions from the operator\'s view, the radio and voice protocol, and stop when communication is lost.'
  ],
  citations: ['29 CFR 1926.1419(a)', '29 CFR 1926.1419(c)', '29 CFR 1926.1419(f)', '29 CFR 1926.1419(h)', '29 CFR 1926.1419(j)', '29 CFR 1926.1419(k)',
    '29 CFR 1926.1419(m)', '29 CFR 1926.1420', '29 CFR 1926.1421', '29 CFR 1926.1422', '29 CFR 1926.1417(y)', '29 CFR 1926.1428(a)', 'Appendix A to Subpart CC'],
  jobAids: [
    { title: 'Hand-signal chart', file: 'jobaids/hand-signal-chart.html', pdf: 'jobaids/pdf/hand-signal-chart.pdf',
      desc: 'All 19 Standard Method signals with figures. Post it on the equipment or near the hoisting work.' }
  ],
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm5-l1', title: 'When the operator can\'t see it', minutes: 10, blocks: [
      { type: 'hero', kicker: 'Module 5 · Signals', title: 'Signals and communication on your lift',
        text: 'Bev has 24 years in the seat. She still can\'t see through four floors of steel. Making sure someone can is on me.',
        media: 'img_m5_hero',
        narration: 'This module is about the conversation between the ground and the seat. Bev is as good an operator as I\'ve worked with, and she still can\'t see through four floors of steel. As the competent person, I make sure the right voice is set up before the hook moves.',
        sb: { visual: 'Photo: signal person in full PPE in the operator\'s line of sight, crane behind.', search: 'crane signal person hand signals', build: 'Rise: Banner. Storyline scenes below embedded.' } },

      { type: 'scenario', id: 'm5-open', title: 'Decide first: Nico\'s beam at Level 4',
        intro: 'East lot, 7:20 a.m. Bev is picking a W12×26 roof beam. Nico is waiting to connect it at Level 4, on the far side of the frame. You\'re Tasha, the competent person on this lift.',
        start: 'q',
        narration: 'Decide first. Nico is waiting at Level 4, on the far side of the frame from Bev. Ray is on the ground near the crane. You\'re the competent person. What do you set up before the hook moves?',
        sb: { visual: 'Art: crane on the east lot, beam rising; Nico at L4 behind columns, out of the cab\'s view.', search: 'ironworker connector steel beam crane', build: 'Storyline: one decision slide, three choices → feedback layer per choice → continue. Variable M5_Open.' },
        nodes: {
          q: { speaker: 'ray', text: '“Bev can see the beam come up. Nico can holler when it\'s close. We\'ve done it that way forever.” Once the beam passes Level 3 it\'s behind the frame, out of Bev\'s view.',
            choices: [
              { text: 'Put Andre where Bev can see him and he can see the landing, or on a tested radio. Check his documentation is on site first.', next: 'good', tone: 'good',
                fb: 'Right. The landing is out of Bev\'s full view, so a signal person is required. You confirm the paperwork; you don\'t test him.', cite: '1926.1419(a)(1) · 1926.1428(a)(3)' },
              { text: 'Let Nico wave her in himself from Level 4.', next: 'ok', tone: 'ok',
                fb: 'Only if Nico is a qualified signal person with documentation on site, and Bev can actually see him. Behind the columns, she can\'t.', cite: '1926.1419(a) · 1926.1428(a)' },
              { text: 'Ray\'s right. Bev\'s been doing this 24 years. She\'ll feel it.', next: 'bad', tone: 'bad',
                fb: 'Experience doesn\'t see through steel. When the load or its landing is out of the operator\'s full view, a signal person is required.', cite: '1926.1419(a)(1)' }
            ] },
          good: { end: true, outcome: 'good', title: 'One voice, in view',
            text: 'Andre\'s documentation is in the site binder and lists radio. He goes up, tests the radio with Bev on the dedicated channel, and calls the beam in. Nico never has to holler.', cite: '1926.1420' },
          ok: { end: true, outcome: 'ok', title: 'Close, but check two things',
            text: 'Is Nico\'s signal person documentation on site? Can Bev see his hands from the cab? If either answer is no, use Andre or a radio.', cite: '1926.1428(a)(3)' },
          bad: { end: true, outcome: 'bad', title: 'Blind pick',
            text: 'The beam swings into a column at Level 4 and Nico has nowhere to go. Hollering isn\'t a signal system. I stop it and get a signal person in place first.', cite: '1926.1419(a)(1)' }
        } },

      { type: 'text', heading: 'Three times you need a signal person',
        body: ['1. The <b>point of operation</b> (the load\'s travel, or the area near or at where it lands) isn\'t in the operator\'s full view.',
          '2. The crane is <b>traveling</b> and the view in the direction of travel is blocked.',
          '3. The operator or the person handling the load says one is needed for <b>site-specific safety</b> reasons.'],
        narration: 'There are three triggers. The load or its landing is out of the operator\'s full view. The crane is traveling and can\'t see where it\'s going. Or the operator or the person handling the load says we need one. Any one is enough, and I check for all three when I plan the pick.',
        sb: { visual: 'Three icons: eye with a wall, crane with obstructed path, hand raised.', search: 'crane operator view obstructed', build: 'Rise: Text block with numbered list. Cite 1926.1419(a)(1)–(3).' } },

      { type: 'sort', id: 'm5-need-sort', title: 'Signal person required?',
        prompt: 'You\'re planning today\'s Riverside picks. Sort each one.',
        buckets: [{ id: 'yes', label: 'Signal person required' }, { id: 'no', label: 'Not required by the rule' }],
        items: [
          { text: 'Curtain-wall panel landing at Level 3, inside the slab edge, behind the frame from the cab', bucket: 'yes', fb: 'The landing is out of Bev\'s full view.' },
          { text: 'Crane walking across the lot with the view blocked by a material trailer', bucket: 'yes', fb: 'Traveling with the view in the direction of travel obstructed.' },
          { text: 'Rebar bundle set on the ground 40 ft in front of the cab, wide open view, nobody near', bucket: 'no', fb: 'Full view of the load and landing. Bev can still ask for a signal person any time.' },
          { text: 'Bev says the wind gusts and the crowd at the gate make her want a signal person', bucket: 'yes', fb: 'The operator called it for site-specific safety. That\'s enough.' },
          { text: 'Dee, on the tag line, says she can\'t see the landing and wants someone to call it', bucket: 'yes', fb: 'The person handling the load can call for one too.' }
        ],
        narration: 'Sort these five picks. Most need a signal person by rule. One doesn\'t, though Bev could still ask.',
        sb: { visual: 'Two buckets; five text chips.', search: 'crane lift construction site', build: 'Storyline: drag and drop, 5 items, 2 targets; feedback layer per drop. Cite 1926.1419(a)(1)–(3) on each.' } },

      { type: 'callout', variant: 'receipt', title: 'Your check: the documentation, not a test',
        body: 'I don\'t evaluate or qualify signal persons. A qualified evaluator does that. My check is simple: before anyone signals, their documentation is <b>on site</b> and lists the <b>type of signaling</b> they\'re qualified for, like hand or radio. Wrong type or no paper, they don\'t signal.',
        cite: '1926.1428(a)',
        narration: 'One point on qualification. I don\'t test signal persons. That\'s a qualified evaluator\'s job. What I check is that their documentation is on site and lists the type of signaling we\'re using today. No paper, or the wrong type, and they don\'t signal on my lift.' },

      { type: 'mcq', id: 'm5-mcq-who', question: 'Nico is a skilled connector but has no signal person documentation on site. He offers to signal Bev on the Level 4 pick. What\'s your call?',
        options: [
          { text: 'Fine, if Bev agrees.', correct: false, fb: 'Agreement doesn\'t replace qualification.' },
          { text: 'No. Use Andre, whose documentation is on site and lists the signaling we\'re using. Nico can still give a stop.', correct: true, fb: 'Right. Paper on site first, then signals. Anyone can give a stop.' },
          { text: 'Fine, after you watch him run a few signals.', correct: false, fb: 'You\'re not his evaluator. Check the documentation instead.' }
        ],
        explain: 'Before anyone gives signals, the employer makes sure they\'re qualified, with the documentation available at the site listing each type of signaling. Anyone can still give a stop.',
        cite: '1926.1428(a)',
        narration: 'Quick check. Nico wants to signal. What do you say?' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm5-l2', title: 'The Standard Method', minutes: 8, blocks: [
      { type: 'callout', variant: 'receipt', title: 'The Standard Method and the chart',
        body: 'Crane hand signals are the <b>Standard Method</b>: the 19 signals in Appendix A. A different signal is allowed only when the Standard Method can\'t work or doesn\'t cover the operation, and it\'s agreed before the lift. The chart is posted on the crane or near the work.',
        cite: '1926.1419(c) · 1926.1422 · Appendix A',
        narration: 'Hand signals are the Standard Method, the nineteen in Appendix A. You only use another signal when the standard ones can\'t do the job, and everybody agrees on it before the lift. And the chart gets posted on the crane or near the work. I check that it\'s there.' },

      { type: 'text', heading: 'Read them from Bev\'s seat',
        body: 'I need to know these well enough to spot a wrong one. Good signals are big, clear and held long enough to read, against a plain background. Every direction is from <b>Bev\'s</b> point of view: "swing left" means her left. <cite>1926.1419(k)</cite>',
        narration: 'I\'m not the one giving signals, but I have to know them well enough to catch a wrong one. Big, clear, held long enough to read. And every direction is from the operator\'s seat. Swing left means Bev\'s left, not yours.',
        sb: { visual: 'Andre facing the cab, arm extended, crane in background.', search: 'crane hand signals construction', build: 'Rise: Text + image.' } },

      { type: 'video', media: 'vid_m5_signals',
        watchFor: 'How long each signal is held, and where the signal person stands relative to the cab.',
        narration: 'A short video on crane hand signals. Watch how long each signal is held, and where the signal person stands.' },

      { type: 'signals', id: 'm5-sig-identify', mode: 'identify', title: 'Name it: all 19 signals',
        intro: 'Here\'s every signal in Appendix A. Name each one. Some, like crawler and trolley travel, won\'t come up with our wheeled hydraulic crane.',
        rounds: [
          { signal: 'stop' }, { signal: 'emergency-stop' }, { signal: 'hoist' }, { signal: 'lower' },
          { signal: 'move-slowly' }, { signal: 'dog-everything' }, { signal: 'swing' }, { signal: 'raise-boom' },
          { signal: 'lower-boom' }, { signal: 'raise-boom-lower-load' }, { signal: 'lower-boom-raise-load' },
          { signal: 'main-hoist' }, { signal: 'whipline' }, { signal: 'extend-boom' }, { signal: 'retract-boom' },
          { signal: 'travel' }, { signal: 'travel-both-tracks' }, { signal: 'travel-one-track' }, { signal: 'trolley-travel' }
        ],
        explain: 'Stop is one arm; emergency stop is both arms. Same motion, palm down, back and forth.',
        narration: 'All nineteen signals. Look at each figure and name it. Watch one arm versus two on the stops.',
        sb: { visual: 'Figures sig-*.svg (Andre in full PPE), 4 name options per round.', search: 'crane hand signal chart', build: 'Storyline: 19 slides, figure + 4 radio buttons; correct/incorrect layers show the Appendix A description. Variable M5_SigScore.' } },

      { type: 'signals', id: 'm5-sig-perform', mode: 'perform', title: 'What should Andre give?',
        intro: 'Read the situation. Tap the signal or signals Andre should give Bev, in order. If he gives something else, you\'d catch it.',
        rounds: [
          { signals: ['move-slowly', 'hoist'], prompt: 'The RTU is just off the trailer. Bring it up, <b>slowly</b>, to check the balance.' },
          { signals: ['emergency-stop'], prompt: 'A laborer just walked under the load. Stop everything, now.' },
          { signals: ['main-hoist', 'lower'], prompt: 'Bev was on the whipline. Now the beam on the main hook comes down to Nico.' },
          { signals: ['swing'], prompt: 'The curtain-wall panel needs to move toward the building, to Bev\'s right.' },
          { signals: ['stop'], prompt: 'The beam is at Nico\'s height. Stop the hoist.' }
        ],
        explain: 'Order matters: pick the line or the speed first, then the motion.',
        narration: 'Five situations. Tap what Andre should give, in order. Some take two signals, like move slowly then hoist.',
        sb: { visual: 'Situation text + 4–6 figure tiles.', search: 'crane signal person', build: 'Storyline: 5 slides; learner clicks figure tiles in order (sequence variable); feedback shows the correct sequence with Appendix A descriptions.' } },

      { type: 'callout', variant: 'warning', title: 'Stop, emergency stop, and anyone\'s stop',
        body: '<b>One arm</b>, palm down, back and forth is stop. <b>Both arms</b> is emergency stop. Anyone on site who sees a safety problem gives one, and Bev obeys it. I tell every crew member that at the pre-lift meeting.',
        cite: 'Appendix A · 1926.1419(j) · 1926.1417(y)',
        narration: 'Stop is one arm. Emergency stop is both arms. Anyone who sees a problem can give either one, and Bev will obey it. I say that out loud at every pre-lift meeting.' },

      { type: 'callout', variant: 'field-check', title: 'Field check: is the chart posted?',
        body: 'Walk to the crane today. Is the hand-signal chart on the machine, or posted where the hoisting happens? If not, print the one from this module and put it up.',
        narration: 'Field check. Is the hand-signal chart on the crane or posted near the work? If it isn\'t, print the one from this module and put it up.' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm5-l3', title: 'Radio, voice, and one voice only', minutes: 7, blocks: [
      { type: 'quote', speaker: 'bev', mood: 'serious',
        text: 'Give me one voice, on one channel, in the same order every time. Two voices and I stop. Dead air and I stop.',
        narration: 'Here\'s Bev at the six forty-five pre-lift meeting.' },

      { type: 'accordion', items: [
        { title: 'One voice at a time', body: 'Only one person signals the crane at a time. The only exception: anyone can give a stop. I name the signal person out loud. <cite>1926.1419(h)</cite>' },
        { title: 'Radio: three musts', body: 'Test the radios on site before the lift. Use a dedicated channel. The operator receives hands-free. <cite>1926.1420</cite>' },
        { title: 'Voice signals: agree first', body: 'Before the lift, the operator, signal person and lift director agree on the voice signals. Agree again if someone new joins, a signal changes, or the signals are confusing. <cite>1926.1421(a)</cite>' },
        { title: 'Every voice signal, in order', body: '1. Function and direction ("hoist up"). 2. Distance and/or speed ("ten feet, slow"). 3. Function and stop ("hoist, stop"). Two cranes? Name the crane first. <cite>1926.1421(b)</cite> <cite>1926.1419(m)</cite>' }
      ],
        narration: 'Here\'s what I set up and listen for. One voice at a time. Radios tested on site, a dedicated channel, and the operator hands-free. Voice signals agreed before the lift. And every call in the same order: function and direction, then distance or speed, then function and stop.',
        sb: { visual: 'Accordion; radio icon.', search: 'crane radio communication', build: 'Rise: Accordion (4).' } },

      { type: 'sequence', id: 'm5-voice-seq', title: 'Put Andre\'s radio call in order',
        prompt: 'Andre is lowering the curtain-wall panel the last few feet to Level 3. Bev is one of two cranes on site. Order the call you should hear.',
        items: [
          '“Crane one.”',
          '“Load down.”',
          '“Five feet, slow.”',
          '“Two feet… one foot…”',
          '“Load down, stop.”'
        ],
        fb: 'Name the crane if there\'s more than one, then function and direction, then distance or speed, then function and stop.',
        narration: 'Put Andre\'s radio call in order. If it comes out jumbled on your lift, that\'s a re-brief.',
        sb: { visual: 'Five radio-call strips to drag into order.', search: 'crane radio', build: 'Storyline: sequence drag; Check reveals order. Cite 1926.1421(b), 1926.1419(m).' } },

      { type: 'callout', variant: 'receipt', title: 'Lost communication = stop',
        body: 'If the radio cuts out or Bev loses sight of the signal person, she safely stops. It stays stopped until communication is back and a proper signal is given and understood. I plan where Andre stands and make sure there\'s a spare battery.',
        cite: '1926.1419(f)',
        narration: 'If communication is lost, the operator safely stops. Nothing moves until they\'re talking again and a proper signal is understood. I plan where the signal person stands, and I make sure there\'s a spare battery.' },

      { type: 'scenario', id: 'm5-mixup', title: 'Signal mix-up: the curtain-wall pick',
        intro: 'Panel 3-14 is coming in to Level 3. Andre is the designated signal person on the deck. Ray is on the ground by the trailer. You\'re Tasha, the competent person.',
        start: 'a',
        narration: 'Signal mix-up. Andre is the signal person for this pick. Ray is on the ground, and he\'s about to help. You\'re the competent person. Sort it out.',
        sb: { visual: 'Scenario cards: Andre on L3 slab edge with radio; Ray on ground waving; Tasha by the crane; Bev in cab.', search: 'curtain wall panel crane installation', build: 'Storyline: branching, 2 decision points, 3 endings. Variable M5_MixUp.' },
        nodes: {
          a: { speaker: 'bev', text: 'On the radio Andre says “load down, slow.” At the same time Ray, below, gives a big “swing” toward the building. Bev stops everything. “Who\'s got this load?”',
            choices: [
              { text: 'I get on the radio: “Andre has the load. Ray, hands down. Bev, wait for Andre.” Then a 60-second re-brief.', next: 'b', tone: 'good',
                fb: 'One signal person at a time. Bev did exactly right by stopping when she got two.', cite: '1926.1419(h) · 1926.1419(g)' },
              { text: 'Let Ray take it from here. He\'s got the better view of the trailer.', next: 'swap', tone: 'ok',
                fb: 'Switching mid-lift without a re-brief is how mix-ups repeat. Can Ray see the landing at Level 3? Is his documentation on site?', cite: '1926.1419(h) · 1926.1428(a)' },
              { text: 'Tell Bev to follow whichever signal is safer.', next: 'bad', tone: 'bad',
                fb: 'You just asked the operator to guess. One voice. Always.', cite: '1926.1419(h)' }
            ] },
          b: { speaker: 'ray', text: '“I was just helping. The panel was drifting toward the column.”',
            choices: [
              { text: '“Then that\'s a stop, Ray. Anyone can stop it. Give it as a stop, not a swing.”', next: 'good', tone: 'good',
                fb: 'Exactly. Anyone who sees a problem gives stop or emergency stop. Directing the load stays with one person.', cite: '1926.1419(j) · 1926.1417(y)' },
              { text: '“Fine, just don\'t do it again.”', next: 'ok2', tone: 'ok',
                fb: 'Ray\'s concern was real. Tell him what to do with it.' }
            ] },
          swap: { end: true, outcome: 'ok', title: 'It worked, barely',
            text: 'Ray waves it in, but he can\'t see the slab edge. The panel bumps the edge form. Next time: one designated signal person who can see the landing, and a re-brief before any change.', cite: '1926.1419(h)' },
          good: { end: true, outcome: 'good', title: 'One voice, and everyone has the stop',
            text: 'The re-brief takes a minute. Andre lands the panel. Ray now knows his move is the stop signal, not a direction. Bev says, “That\'s how I like it.”', cite: '1926.1419(h) · 1926.1419(j)' },
          ok2: { end: true, outcome: 'ok', title: 'Panel landed, lesson half-learned',
            text: 'The pick finishes, but Ray still thinks helping means signaling. I catch him at lunch: if you see a problem, give stop. Directions come from the signal person.', cite: '1926.1419(j)' },
          bad: { end: true, outcome: 'bad', title: 'Two voices, one load',
            text: 'Bev refuses to guess, as she should. The lift sits while everyone argues. I set it up right: one designated signal person, and everyone else has the stop.', cite: '1926.1419(h)' }
        } },

      { type: 'callout', variant: 'monday', title: 'Monday: post the chart, name the voice',
        body: 'Print the hand-signal chart and post it on the crane or near the work. Check the signal person\'s documentation is on site. At the pre-lift meeting, name the signal person out loud, test the radios with the operator, and remind everyone they all have the stop.',
        narration: 'Monday. Post the chart. Check the signal person\'s paper is on site. Name them out loud at the pre-lift meeting, test the radios, and remind everyone they all have the stop.' },

      { type: 'download', title: 'Hand-signal chart', desc: 'All 19 Standard Method signals, with stop and emergency stop up top.',
        file: 'jobaids/hand-signal-chart.html', pdf: 'jobaids/pdf/hand-signal-chart.pdf' }
    ] }
  ],

  kc: { title: 'Knowledge check', questions: [
    { question: 'You\'re planning the curtain-wall pick. Panels land at Level 3 behind the frame, out of Bev\'s full view. What do you set up?', options: [
      { text: 'A qualified signal person (hand signals in Bev\'s view, or radio)', correct: true, fb: 'Right: the point of operation is out of the operator\'s full view.' },
      { text: 'Nothing, if Bev has done the pick before', correct: false, fb: 'Experience doesn\'t replace a view of the landing.' },
      { text: 'A second operator in the cab', correct: false, fb: 'That doesn\'t give anyone a view of the landing.' }
    ], explain: 'A signal person is required when the point of operation is not in full view of the operator.', cite: '1926.1419(a)(1)' },
    { question: 'A new signal person shows up for the RTU pick, which will run on radio. What\'s your check as the competent person?', options: [
      { text: 'Run them through all 19 signals yourself before the pick', correct: false, fb: 'Evaluating signal persons is a qualified evaluator\'s job, not yours.' },
      { text: 'Confirm their qualification documentation is on site and lists radio signaling', correct: true, fb: 'Right. Documentation on site, listing the type of signaling.' },
      { text: 'Ask Bev if she\'s comfortable with them', correct: false, fb: 'Comfort doesn\'t replace qualification.' }
    ], explain: 'The employer keeps the signal person\'s documentation available at the site, listing each type of signaling they\'re qualified for.', cite: '1926.1428(a)(3)' },
    { question: 'Mid-lift, Andre\'s radio goes dead. What should happen?', options: [
      { text: 'Bev finishes the motion she was on', correct: false, fb: 'No. She stops.' },
      { text: 'Bev safely stops until communication is back and a proper signal is given and understood', correct: true, fb: 'Right.' },
      { text: 'Whoever is closest switches to hand signals', correct: false, fb: 'Only a qualified signal person she can see, after communication is reestablished.' }
    ], explain: 'Lost communication means a safe stop until communication is reestablished and a proper signal is given and understood.', cite: '1926.1419(f)' },
    { question: 'Ray sees the panel drifting toward a column while Andre is signaling. What do you expect Ray to do?', options: [
      { text: 'Give a swing signal to steer it away', correct: false, fb: 'Only one person gives directions.' },
      { text: 'Give stop (or emergency stop)', correct: true, fb: 'Right. Anyone can stop it, and Bev obeys.' },
      { text: 'Nothing, it\'s Andre\'s lift', correct: false, fb: 'Anyone aware of a safety problem must alert with a stop.' }
    ], explain: 'Only one person signals at a time, but anyone aware of a safety problem gives a stop or emergency stop, and the operator obeys.', cite: '1926.1419(h) · 1926.1419(j) · 1926.1417(y)' }
  ] }
});
