/* ==========================================================================
   Module 7 — Plan the lift, run the lift (30 min · Rise + Storyline)
   Lift planning (load weight 1926.1417(o)(3), wind 1417(n), operator authority 1418),
   pre-lift meeting, signals plan (1419(f), (h), 1420, 1421), signal person
   qualification (1926.1428), personnel hoisting awareness (1926.1431).
   Facts: docs/rigging-signal-person/facts-subpart-cc.md (osha.gov reg text, Nov 2026).
   ========================================================================== */
COURSE.addModule({
  id: 'm7', num: 7, title: 'Plan the lift, run the lift', minutes: 30,
  build: 'Rise + Storyline',
  tagline: 'Every surprise at the hook was a question nobody asked at the meeting.',
  hero: 'img_m7_hero',
  objectives: [
    'Plan a lift: verified load weight, rigging, route, power lines, wind and the signal plan.',
    'Run a pre-lift meeting in the right order and confirm who has the stop.',
    'Explain how a signal person is qualified (1926.1428 Option 1 or 2, documentation, written/oral and practical test, retraining).',
    'Recognize when hoisting personnel is allowed and what it takes (awareness only).'
  ],
  citations: ['29 CFR 1926.1417(o)(3)', '29 CFR 1926.1417(n)', '29 CFR 1926.1418', '29 CFR 1926.1419(f), (h), (j)', '29 CFR 1926.1420', '29 CFR 1926.1421', '29 CFR 1926.1428', '29 CFR 1926.1431'],
  jobAids: [
    { title: 'Pre-lift checklist', file: 'jobaids/pre-lift-checklist.html', pdf: 'jobaids/pdf/pre-lift-checklist.pdf',
      desc: 'Run the pre-lift meeting from one page, then sign it.' },
    { title: 'Signal person practical evaluation form', file: 'jobaids/signal-person-practical-evaluation.html', pdf: 'jobaids/pdf/signal-person-practical-evaluation.pdf',
      desc: 'What the qualified evaluator checks: each signal, radio and voice protocol, positioning, stop.' }
  ],
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm7-l1', title: 'The rooftop unit', minutes: 10, blocks: [
      { type: 'hero', kicker: 'Module 7 · Plan and run', title: 'The rooftop unit',
        text: `One pick, 6,800 lb, four stories up, with a spreader bar. The plan happens at 6:45. The surprises happen at 7:30 if it didn't.`,
        media: 'img_rooftop_unit',
        narration: `Today's big pick is the rooftop unit. Sixty-eight hundred pounds, four stories up, on a spreader bar. Everything we do at the six forty-five meeting decides how seven thirty goes.`,
        sb: { visual: 'Full-bleed photo: rooftop HVAC unit on slings with spreader bar.', search: 'rooftop unit crane lift spreader bar', build: 'Rise: Banner as lesson opener.' } },

      { type: 'mcq', id: 'm7-open-weight',
        question: `Ray says the RTU is "about five thousand, it's the same unit as the last job." The submittal says 6,800 lb. What weight goes to Bev?`,
        options: [
          { text: `6,800 lb plus the spreader bar, slings and shackles`, correct: true, fb: `The operator plans on the hook load: the unit plus everything under the hook.` },
          { text: `5,000 lb, Ray's done this unit before`, correct: false, fb: `Memory isn't a source. The submittal is.` },
          { text: `6,800 lb; the rigging is too light to matter`, correct: false, fb: `A spreader bar and four slings can add hundreds of pounds. It's all hook load.` }
        ],
        explain: `Load weight must be verified by a source or a calculation the operator can see before the lift (or by a load weighing device after a trial hoist on heavy lifts).`,
        cite: '1926.1417(o)(3)',
        narration: `Decide first. Ray says about five thousand. The submittal says sixty-eight hundred. What weight goes to Bev?` },

      { type: 'scenario', id: 'm7-plan', title: 'Lift planning: the RTU morning',
        intro: `6:45 a.m. Delivery truck arrives 7:30. Every call costs minutes. Watch the clock, and watch what you skip.`,
        clock: { label: 'Minutes used before the pick', unit: 'min', limit: 45, warnAt: 30 },
        start: 'n1',
        narration: `Six forty-five. The truck shows at seven thirty. Every call you make costs minutes, and so does every call you skip, later.`,
        sb: { visual: 'Storyline: crane cab, Bev, Ray, Andre, Tasha at the pre-lift table; clock top right.', search: 'pre-lift meeting crane crew', build: 'Storyline: number variable Clock (min) +time on each choice; amber at 30, red at 45. Track flags WeightOK, WindOK, LineOK, SignalOK; end node chosen by flags.' },
        nodes: {
          n1: { speaker: 'bev',
            text: `Bev: "What am I picking, what's under the hook, and how far out am I going?"`,
            choices: [
              { text: `Hand her the submittal: 6,800 lb, plus the spreader bar and rigging from their tags. Radius to the curb from the layout.`, next: 'n2', tone: 'good', time: 5,
                fb: `Verified weight and radius. Bev checks her chart.`, cite: '1926.1417(o)(3)' },
              { text: `"About five, Ray says. Same as last time."`, next: 'n2w', tone: 'bad', time: 1,
                fb: `Bev doesn't move a hook on "about." She'll ask again, and she should.`, cite: '1926.1418' }
            ] },
          n2w: { speaker: 'bev',
            text: `Bev: "I don't lift guesses. Get me the paper or I'm not picking it." She means it.`,
            choices: [
              { text: `Pull the submittal on your phone: 6,800 lb. Add the rigging weights.`, next: 'n2', tone: 'ok', time: 6,
                fb: `Right answer, ten minutes late. The operator can stop and refuse until safety is assured.`, cite: '1926.1418' }
            ] },
          n2: { speaker: 'andre',
            text: `Andre checks the forecast: gusts to 25 mph by 9:00. The RTU is a big flat box, like a sail.`,
            choices: [
              { text: `Ask Bev to check her manufacturer's wind limits and the gust forecast against this load; plan to pick first thing and stop if it picks up.`, next: 'n3', tone: 'good', time: 4,
                fb: `Wind is a competent-person and operator call against the manufacturer's limits. A big flat load makes it worse.`, cite: '1926.1417(n)' },
              { text: `It's calm right now. Go.`, next: 'n3', tone: 'bad', time: 0,
                fb: `It's calm at 6:50. The pick is at 7:45 and lands at 8:15.` }
            ] },
          n3: { speaker: 'tasha',
            text: `The route to the roof swings the load within about 22 ft of the River Road line. The warning line from yesterday's steel is still up.`,
            choices: [
              { text: `Walk it: is the warning line still at 20 ft, flagged, visible to Bev? Put a dedicated spotter on it again.`, next: 'n4', tone: 'good', time: 6,
                fb: `22 ft is close to the trigger. Yesterday's setup only counts if it's still right today.`, cite: '1926.1408(b)(3)–(4)' },
              { text: `22 ft is more than 20. Nothing to do.`, next: 'n4', tone: 'bad', time: 0,
                fb: `A gust, a little more boom, a swinging load: 2 ft is nothing. If it could get within 20 ft, the measures go in.`, cite: '1926.1408(a)(2)' }
            ] },
          n4: { speaker: 'ray',
            text: `Ray: "I'll signal from the roof. Andre can signal from the ground. Between us we'll see everything."`,
            choices: [
              { text: `"One signal person. Andre goes to the roof with a radio, tested on our dedicated channel; Bev is hands-free. Anyone can call stop."`, next: 'n5', tone: 'good', time: 5,
                fb: `One voice at a time, radio tested, and the stop belongs to everyone.`, cite: '1926.1419(h), (j); 1926.1420' },
              { text: `Two signal people, more eyes. Sounds good.`, next: 'n5x', tone: 'bad', time: 0,
                fb: `Two people signaling one crane is how loads go the wrong way.`, cite: '1926.1419(h)' }
            ] },
          n5x: { speaker: 'bev',
            text: `During the trial lift Ray signals "swing left" while Andre radios "hold." Bev stops the crane. "Who am I listening to?"`,
            choices: [
              { text: `Fix it now: Andre is the one signal person. Ray uses only stop.`, next: 'n5', tone: 'ok', time: 8,
                fb: `Caught it on the trial lift, which is what a trial lift is for. It cost you eight minutes.`, cite: '1926.1419(h)' }
            ] },
          n5: { speaker: 'andre',
            text: `Halfway up, Andre's radio cuts out. Bev hears static.`,
            choices: [
              { text: `Bev safely stops and holds. Nothing moves until the radio is back and a signal is given and understood.`, next: 'endcheck', tone: 'good', time: 3,
                fb: `Lost communication means stop. Every time.`, cite: '1926.1419(f)' },
              { text: `Bev keeps booming up slowly; she knows where the roof is.`, next: 'bad', tone: 'bad', time: 0,
                fb: `She can't see the landing. That's why there's a signal person.`, cite: '1926.1419(f)' }
            ] },
          endcheck: { speaker: 'tasha',
            text: `Radio's back. Andre: "Bev, Andre. Lower, ten feet, slow... five... two... stop." The RTU sits on the curb.`,
            choices: [
              { text: `Finish the set and debrief.`, next: 'good', tone: 'good', time: 2, fb: `Done.` }
            ] },
          bad: { end: true, outcome: 'bad', title: 'Blind boom',
            text: `With no signal, Bev booms up into a gust. The RTU swings toward the parapet and Nico, who was waiting for a signal that never came, has to dive back. Andre calls all stop when the radio crackles back. Nobody hurt. Pick done for the day.`,
            cite: '1926.1419(f)' },
          good: { end: true, outcome: 'good', title: 'Set by 8:10',
            text: `Verified weight, wind checked, line watched, one signal person, and a stop when the radio dropped. The RTU is on the curb by 8:10. The meeting took longer than Ray wanted. The pick took less time than anyone expected.` }
        } },

      { type: 'callout', variant: 'receipt', title: 'The operator\'s stop is real',
        body: `Whenever there's a safety concern, the operator may stop and refuse to handle a load until a qualified person decides safety is assured. Bev's "I don't lift guesses" is the rule, not attitude.`,
        cite: '1926.1418',
        narration: `Bev's I don't lift guesses isn't attitude. The operator can stop and refuse any load until a qualified person decides it's safe.` },

      { type: 'continue' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm7-l2', title: 'The meeting and the signal person', minutes: 10, blocks: [
      { type: 'sequence', id: 'm7-seq-prelift', title: 'Run the pre-lift meeting',
        prompt: `Put the pre-lift meeting in the order you'd run it at the crane.`,
        items: [
          `Load: verified weight of the load plus rigging, center of gravity, pick points`,
          `Rigging: slings, hitch, sling angle, hardware, inspected today`,
          `Route and landing: path that keeps the load off people, landing area ready`,
          `Zones: swing radius barricaded, fall zone cleared, power lines and their clearance`,
          `Signals: one named signal person, method agreed (hand, radio tested, voice), lost-communication rule`,
          `The stop: anyone can call stop or emergency stop, and Bev obeys it`,
          `Trial lift: a few inches up, check balance, rigging and brakes, then go`
        ],
        fb: `Load, rigging, route, zones, signals, the stop, then a trial lift. Each step depends on the one before.`,
        narration: `Put the pre-lift meeting in order. Start with the load, end with the trial lift.`,
        sb: { build: 'Storyline drag-to-order, 7 items, check button; correct-order layer.' } },

      { type: 'callout', variant: 'tip', title: 'Voice signals: agree first, then say them the same way',
        body: `Before operations, operator, signal person and lift director agree on voice signals. Each one: <b>function and direction</b>, then <b>distance or speed</b>, then <b>function and stop</b>. "Lower, ten feet... five... two... lower, stop."`,
        cite: '1926.1421(a)–(b)',
        narration: `Voice signals get agreed before the lift. Then every one goes the same way. Function and direction. Distance or speed. Then function and stop.` },

      { type: 'dialogue', title: 'Jordan on what makes Andre qualified',
        lines: [
          { speaker: 'dee', text: `So if I pass this course, I can signal?` },
          { speaker: 'safety', text: `This course is the knowledge part. A qualified evaluator also has to watch you do it, a practical test, and document it.` },
          { speaker: 'andre', text: `My card's from a third-party evaluator. Option 1. It goes with me to any employer.` },
          { speaker: 'safety', text: `Option 2 is our own qualified evaluator. That one's good with Upchurch only. Either way the paperwork is on site, and it says which signals you're qualified for: hand, radio.` },
          { speaker: 'dee', text: `And once I'm qualified, that's it?` },
          { speaker: 'safety', text: `Until your signaling shows you're not meeting it. Then you stop signaling until you're retrained and reassessed.` }
        ],
        narration: `Listen to Jordan explain what makes a signal person qualified.` },

      { type: 'tabs', items: [
        { title: 'What you must know', body: `The signals used (Standard Method hand signals if hand signals), how to apply them, basic crane operation and limits (swinging, raising, lowering, stopping loads, boom deflection), and the signal rules 1926.1419–1422 and 1428. <cite>1926.1428(c)(1)–(4)</cite>` },
        { title: 'How it\'s shown', body: `An oral or written test <b>and</b> a practical test. <cite>1926.1428(c)(5)</cite>` },
        { title: 'Who evaluates', body: `Option 1: third-party qualified evaluator, portable. Option 2: the employer's qualified evaluator, good with that employer only. <cite>1926.1428(a)(1)–(2)</cite>` },
        { title: 'Paperwork', body: `Kept available at the site while you work, listing each type of signaling you're qualified for. <cite>1926.1428(a)(3)</cite>` },
        { title: 'When it\'s pulled', body: `If your actions show you don't meet the requirements: no signaling until retrained and reassessed. <cite>1926.1428(b)</cite>` }
      ],
        narration: `Five tabs: what you have to know, how you show it, who evaluates, the paperwork, and when it's pulled.` },

      { type: 'callout', variant: 'note', title: 'And riggers?',
        body: `There's no federal card for riggers. A qualified rigger is one who meets the qualified-person criteria for the rigging being done, and your employer decides that from what you can show you can do. That's why the field evaluation form has rigger items too.`,
        cite: '1926.1401; 1926.1425(c)(3)',
        narration: `Riggers don't get a federal card. A qualified rigger meets the qualified person criteria for the job in front of them, and the employer decides from what you can show. That's what the field evaluation is for.` },

      { type: 'reflect', id: 'm7-gut-practical', prompt: `Which signal would you be least confident giving in front of an evaluator tomorrow? What will you practice?`,
        narration: `Gut check. Which signal would you be least sure of in front of an evaluator tomorrow?` },

      { type: 'continue' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm7-l3', title: 'People on the hook, and Monday', minutes: 10, blocks: [
      { type: 'quote', speaker: 'nico', mood: 'serious',
        text: `Somebody always asks to ride the ball up to the deck. The answer is no. There's a whole rule for putting people on a crane, and riding the hook isn't in it.`,
        narration: `Somebody always asks to ride the ball up to the deck. The answer is no. There's a whole rule for putting people on a crane, and riding the hook isn't in it.` },

      { type: 'cards', title: 'Hoisting personnel: awareness', mode: 'plain',
        cards: [
          { front: `When is it allowed at all?`, back: `Only when the employer shows ladders, stairs, aerial lifts, scaffolds or a personnel hoist would be more hazardous or aren't possible.`, cite: '1926.1431(a)' },
          { front: `In what?`, back: `A personnel platform built for the job: supports its own weight plus at least 5 times the intended load. Not the hook, not a load, not a bucket.`, cite: '1926.1431(b)(1), (e)(4)' },
          { front: `How much of the crane?`, back: `Total load no more than 50% of the rated capacity for that configuration.`, cite: '1926.1431(d)' },
          { front: `Tested how?`, back: `Trial lift each shift and at each new location; proof test to 125% of rated capacity, held 5 minutes, at each jobsite.`, cite: '1926.1431(h), (j)' },
          { front: `Wind and lines?`, back: `Over 20 mph at the platform, a qualified person decides if it's safe. No hoisting personnel within 20 ft of lines up to 350 kV.`, cite: '1926.1431(k)(8), (n)' },
          { front: `Who meets first?`, back: `Pre-lift meeting with the operator, signal person, the people riding and the person in charge of the task.`, cite: '1926.1431(m)' }
        ],
        narration: `Hoisting people on a crane is its own rule. You don't need to run one from this course. You need to know it's rare, it's planned, and riding the hook is never it. Flip the cards.` },

      { type: 'mcq', id: 'm7-ride',
        question: `Nico's harness lanyard is on the deck above and he asks Bev to "just bump him up" standing on the beam she's picking. What do you say?`,
        options: [
          { text: `No. Take the stairs or the lift. Personnel go up only in a platform under the personnel hoisting rule.`, correct: true, fb: `Right. A load is not a ride.` },
          { text: `Okay if he holds the load line.`, correct: false, fb: `Never. That's how people fall with the load.` },
          { text: `Okay if Bev goes slowly.`, correct: false, fb: `Speed doesn't make a beam a platform.` }
        ],
        explain: `Hoisting personnel is prohibited unless conventional means are more hazardous or impossible, and then only in a personnel platform meeting 1926.1431.`, cite: '1926.1431(a)–(b)',
        narration: `Nico wants a bump up on the beam. What do you say?` },

      { type: 'callout', variant: 'monday', title: 'Monday',
        body: `Run your next pre-lift meeting from the checklist, out loud, in order. Ask your signal person where their qualification paperwork is. If they can't show it on site, they don't signal today.`,
        narration: `Monday. Run the next pre-lift meeting from the checklist, out loud, in order. And ask your signal person where their paperwork is. If it isn't on site, they don't signal today.` },

      { type: 'download', title: 'Pre-lift checklist',
        desc: `One page for the 6:45 meeting at the crane, with sign-in.`,
        file: 'jobaids/pre-lift-checklist.html', pdf: 'jobaids/pdf/pre-lift-checklist.pdf' },
      { type: 'download', title: 'Signal person practical evaluation form',
        desc: `What a qualified evaluator checks in the practical test.`,
        file: 'jobaids/signal-person-practical-evaluation.html', pdf: 'jobaids/pdf/signal-person-practical-evaluation.pdf' },

      { type: 'video', media: 'vid_m7',
        caption: `Planning a crane lift.`,
        watchFor: `Listen for who confirms the load weight, and who has the stop.`,
        sb: { visual: 'Embedded YouTube video with poster.', search: 'n/a (web video)', build: 'Rise: Multimedia > Embed.' } }
    ] }
  ],

  kc: { title: 'Knowledge check: plan and run the lift', questions: [
    { question: `Mid-lift, the radio between Andre and Bev goes dead. What must Bev do?`,
      options: [
        { text: `Safely stop operations that need signals until communication is back and a signal is given and understood`, correct: true, fb: `Lost communication means stop.` },
        { text: `Finish the lift slowly`, correct: false, fb: `She can't see what the signal person sees.` },
        { text: `Switch to hand signals from whoever is closest`, correct: false, fb: `Not until a proper signal from the signal person is re-established and understood.` }
      ],
      explain: `If communication between operator and signal person is lost, the operator safely stops until it is reestablished and a proper signal is given and understood.`, cite: '1926.1419(f)' },
    { question: `How is a signal person qualified? (Select all that apply.)`, multi: true,
      options: [
        { text: `Evaluated by a qualified evaluator (third party or the employer's own)`, correct: true, fb: `Option 1 or Option 2.` },
        { text: `An oral or written test and a practical test`, correct: true, fb: `Both are required.` },
        { text: `Documentation available at the site`, correct: true, fb: `Yes, listing each type of signaling.` },
        { text: `Completing this online course`, correct: false, fb: `This is the knowledge component only.` }
      ],
      explain: `Option 1 (third-party, portable) or Option 2 (employer, not portable); oral or written test plus practical test; documentation on site.`, cite: '1926.1428(a), (c)' },
    { question: `Ray and Andre both want to signal the RTU pick. What's the rule?`,
      options: [
        { text: `One person signals at a time; anyone may still give stop or emergency stop`, correct: true, fb: `One voice, and the stop belongs to everyone.` },
        { text: `Two signal people are better than one`, correct: false, fb: `Conflicting signals are how loads go the wrong way.` },
        { text: `The foreman always signals`, correct: false, fb: `The qualified signal person signals.` }
      ],
      explain: `Only one person gives signals at a time, except anyone may give a stop or emergency stop.`, cite: '1926.1419(h), (j)' },
    { question: `Before a lift, what load weight does the operator need?`,
      options: [
        { text: `A verified weight from a source or calculation, including the rigging under the hook`, correct: true, fb: `Verified hook load.` },
        { text: `The foreman's best estimate`, correct: false, fb: `An estimate isn't verification.` },
        { text: `Only the weight of the load, not the rigging`, correct: false, fb: `Rigging is hook load too.` }
      ],
      explain: `Load weight is verified by a source or calculation provided to the operator before the lift.`, cite: '1926.1417(o)(3)' }
  ] }
});
