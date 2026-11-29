/* ==========================================================================
   Module 7 — Leading the crew: plans, pressure and stop work (35 min · Rise + Storyline)
   Tasha, the designated rigging competent person, runs the RTU pre-lift meeting
   (load weight 1926.1417(o)(3), wind 1417(n), operator authority 1418, signals 1419–1420),
   checks crew qualification records (qualified rigger = employer determination, 1926.1401;
   signal person documentation on site, 1926.1428(a)), coaches Dee, and stops the
   curtain-wall pick under schedule pressure (1926.32(f) prompt corrective measures).
   Personnel hoisting awareness (1926.1431).
   Facts: docs/rigging-signal-person/facts-subpart-cc.md and facts-rigging.md only.
   ========================================================================== */
COURSE.addModule({
  id: 'm7', num: 7, title: 'Leading the crew: plans, pressure and stop work', minutes: 35,
  build: 'Rise + Storyline',
  tagline: 'Knowing the rule was never the hard part. Saying it out loud at the crane is.',
  hero: 'img_m7_hero',
  objectives: [
    'Run a pre-lift meeting as the competent person: verified weight, wind, power lines, one signal person, who has the stop.',
    'Check crew qualification records: who is a qualified rigger for which tasks, and whether signal person documentation is on site.',
    'Stop an unsafe pick under schedule pressure using prompt corrective measures, and back the operator\'s stop.',
    'Recognize when hoisting personnel is allowed and what it takes (awareness only).'
  ],
  citations: ['29 CFR 1926.32(f)', '29 CFR 1926.1401', '29 CFR 1926.1417(n)', '29 CFR 1926.1417(o)(3)', '29 CFR 1926.1417(y)',
              '29 CFR 1926.1418', '29 CFR 1926.1419(f), (h), (j)', '29 CFR 1926.1420', '29 CFR 1926.1425(a)–(c)',
              '29 CFR 1926.1428(a)–(b)', '29 CFR 1926.1430(d), (g)', '29 CFR 1926.1431', 'OSHA Cranes & Derricks FAQ (qualified rigger)'],
  jobAids: [
    { title: 'Pre-lift checklist', file: 'jobaids/pre-lift-checklist.html', pdf: 'jobaids/pdf/pre-lift-checklist.pdf',
      desc: 'Run the pre-lift meeting from one page, name the competent person, and have everyone sign.' },
    { title: 'Crew qualification record', file: 'jobaids/crew-qualification-record.html', pdf: 'jobaids/pdf/crew-qualification-record.pdf',
      desc: 'Who is a qualified rigger for which tasks, signal person documentation on file, training dates, CP review.' },
    { title: 'Stop-work scripts', file: 'jobaids/stop-work-scripts.html', pdf: 'jobaids/pdf/stop-work-scripts.pdf',
      desc: 'What to say and what to fix: someone under the load, power line, bad rigging, lost communication, wind, schedule push.' }
  ],
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm7-l1', title: 'The RTU morning: you run the meeting', minutes: 12, blocks: [
      { type: 'hero', kicker: 'Module 7 · Leading the crew', title: 'You run the meeting',
        text: `One pick, 6,800 lb, four stories up, on a spreader bar. I'm the designated competent person, so the 6:45 meeting is mine.`,
        media: 'img_rooftop_unit',
        narration: `Today's big pick is the rooftop unit. Sixty-eight hundred pounds, four stories up, on a spreader bar. I'm the designated competent person now, so the six forty-five meeting is mine to run. Everything we settle there decides how seven thirty goes.`,
        sb: { visual: 'Full-bleed photo: rooftop HVAC unit on slings with spreader bar.', search: 'rooftop unit crane lift spreader bar', build: 'Rise: Banner as lesson opener.' } },

      { type: 'mcq', id: 'm7-open-weight',
        question: `Ray says the RTU is "about five thousand, same unit as the last job." The submittal says 6,800 lb. As the CP, what weight do you give Bev?`,
        options: [
          { text: `6,800 lb plus the spreader bar, slings and shackles`, correct: true, fb: `The operator plans on the hook load: the unit plus everything under the hook.` },
          { text: `5,000 lb; Ray has set this unit before`, correct: false, fb: `Memory isn't a source. The submittal is.` },
          { text: `6,800 lb; the rigging is too light to matter`, correct: false, fb: `A spreader bar and four slings can add hundreds of pounds. It's all hook load.` }
        ],
        explain: `Load weight is verified by a source or calculation provided to the operator before the lift. The 1401 definition of load includes slings and shackles.`,
        cite: '1926.1417(o)(3); 1926.1401',
        narration: `Decide first. Ray says about five thousand. The submittal says sixty-eight hundred. What weight do I hand Bev?`,
        sb: { visual: 'Submittal sheet on a clipboard next to the RTU.', search: 'equipment submittal clipboard', build: 'Rise: Knowledge check (single choice), feedback per option.' } },

      { type: 'scenario', id: 'm7-plan', title: 'The RTU pre-lift meeting: your call',
        intro: `6:45 a.m. The truck arrives at 7:30. You're the competent person running this meeting. Every call costs minutes; every skipped call costs more, later.`,
        clock: { label: 'Minutes used before the pick', unit: 'min', limit: 45, warnAt: 30 },
        start: 'n1',
        narration: `Six forty-five. The truck shows at seven thirty. I'm running the meeting. Every call I make costs minutes, and so does every call I skip, just later.`,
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
              { text: `"Wind is my call to adjust. Bev, check your manufacturer's limits for this load. We pick first thing, and I stop it if the gusts come early."`, next: 'n3', tone: 'good', time: 4,
                fb: `The competent person adjusts the operation for wind. You own it, with Bev's chart.`, cite: '1926.1417(n)' },
              { text: `It's calm right now. Go.`, next: 'n3', tone: 'bad', time: 0,
                fb: `It's calm at 6:50. The pick is at 7:45 and lands at 8:15.`, cite: '1926.1417(n)' }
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
              { text: `Finish the set and debrief the crew.`, next: 'good', tone: 'good', time: 2, fb: `Done.` }
            ] },
          bad: { end: true, outcome: 'bad', title: 'Blind boom',
            text: `With no signal, Bev booms up into a gust. The RTU swings toward the parapet and Nico, waiting for a signal that never came, steps back fast. Andre calls all stop when the radio returns. Nobody hurt. Pick done for the day.`,
            cite: '1926.1419(f)' },
          good: { end: true, outcome: 'good', title: 'Set by 8:10',
            text: `Verified weight, wind checked, line watched, one signal person, and a stop when the radio dropped. The RTU is on the curb by 8:10. The meeting took longer than Ray wanted. The pick took less time than anyone expected.` }
        } },

      { type: 'callout', variant: 'receipt', title: 'Two stops, both real',
        body: `Mine: as the competent person I'm authorized to take prompt corrective measures. Bev's: the operator may stop and refuse any load until a qualified person decides safety is assured. Her "I don't lift guesses" is the rule, not attitude.`,
        cite: '1926.32(f); 1926.1418',
        narration: `Two stops, and both are real. Mine comes from the definition of a competent person: I'm authorized to fix it, promptly. Bev's comes from the crane rule: she can refuse any load until a qualified person says it's safe.`,
        sb: { visual: 'Receipt chip graphic: two badges, CP and operator.', search: 'crane operator cab', build: 'Rise: Note block styled as receipt.' } },

      { type: 'sequence', id: 'm7-seq-prelift', title: 'Run the pre-lift meeting',
        prompt: `Put the pre-lift meeting in the order you'd run it at the crane.`,
        items: [
          `Who's who: I'm the competent person; Bev operates; Andre signals; the qualified rigger is named`,
          `Load: verified weight of the load plus rigging, center of gravity, pick points`,
          `Rigging: slings, hitch, sling angle, hardware, inspected today`,
          `Route and zones: path off people, swing radius barricaded, fall zone cleared, power-line clearance`,
          `Signals: one signal person, method agreed, radio tested, lost-communication rule`,
          `The stop: anyone can call stop or emergency stop, and Bev obeys it`,
          `Trial lift: a few inches up, check balance, rigging and brakes, then go`
        ],
        fb: `Roles, load, rigging, route and zones, signals, the stop, then a trial lift. Each step depends on the one before.`,
        narration: `Put my meeting in order. Start with who's who, end with the trial lift.`,
        sb: { visual: 'Seven cards on a clipboard.', search: 'crane pre-lift meeting', build: 'Storyline drag-to-order, 7 items, check button; correct-order layer.' } },

      { type: 'callout', variant: 'field-check', title: 'Field check',
        body: `At your next meeting, ask each person to say their role out loud: operator, signal person, qualified rigger, tag lines, competent person. If two people claim the same job, or nobody claims one, fix it before the hook moves.`,
        narration: `Field check. Next meeting, have everybody say their role out loud. Two people claiming the same job, or nobody claiming one, gets fixed before the hook moves.` },

      { type: 'continue', label: 'Who\'s qualified for what' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm7-l2', title: 'Who\'s qualified for what', minutes: 12, blocks: [
      { type: 'text', heading: 'I check the paper. I don\'t write it.',
        body: [`As the CP, I don't qualify riggers and I don't evaluate signal persons. My employer decides who is a qualified rigger, and for which loads. A qualified evaluator tests signal persons.`,
               `My job is to check the record before the pick and keep people off tasks they aren't qualified for.`],
        narration: `Here's a line I had to learn. As the competent person, I don't qualify riggers, and I don't evaluate signal persons. The employer decides who's a qualified rigger, and for which loads. A qualified evaluator tests signal persons. My job is to check the record before the pick, and keep people off work they aren't qualified for.`,
        sb: { visual: 'Tasha with clipboard at the site trailer, binder labeled Crew Records.', search: 'construction foreman clipboard trailer', build: 'Rise: Text block with image.' } },

      { type: 'tabs', items: [
        { title: 'Qualified rigger', body: `No federal card. A qualified rigger meets the qualified-person criteria, and the employer decides it for the specific loads on this job. Ordinary loads don't cover heavy or eccentric ones. Required when anyone is in the fall zone. <cite>1926.1401; 1926.1425(c)(3)</cite>` },
        { title: 'Signal person', body: `Qualified by a third-party evaluator (Option 1, portable) or the employer's own evaluator (Option 2, this employer only). Paperwork stays on site and lists each type of signaling: hand, radio. <cite>1926.1428(a)</cite>` },
        { title: 'When it\'s pulled', body: `If a signal person's actions show they don't meet the requirements, they stop signaling until retrained and reassessed. <cite>1926.1428(b)</cite>` },
        { title: 'Training', body: `Each competent person and qualified person is trained on the crane rules for their role, and the employer checks they understood it. Refresher when conduct shows it's needed. <cite>1926.1430(d), (g)</cite>` }
      ],
        narration: `Four tabs. Riggers: no federal card, the employer decides for the specific loads. Signal persons: Option 1 or Option 2, paperwork on site listing each type of signaling. When it gets pulled. And training for everyone in a role, me included.`,
        sb: { visual: 'Four tabs with icons: shackle, hand signal, stop, book.', search: 'rigging crew training', build: 'Rise: Tabs block (4).' } },

      { type: 'checkreview', id: 'm7-crew-record', title: 'Crew qualification record review',
        intro: `This is the Riverside crew record the morning of the RTU pick. Four entries would put the wrong person on the wrong task. Find them.`,
        columns: ['Name', 'Role today', 'Qualified rigger for', 'Signal person documentation', 'Notes'],
        rows: [
          { cells: ['Andre', 'Signal person, RTU', '—', 'Option 1, third party; hand + radio; copy in trailer', '—'] },
          { cells: ['Ray', 'Rigging RTU', 'Steel beams, rebar bundles, curtain-wall panels (employer determined 3/2026)', '—', 'RTU on spreader bar not listed'],
            error: { text: `Ray's determination doesn't cover a 6,800 lb unit on a spreader bar. Ordinary loads don't qualify someone for heavy or unusual ones. Get the employer's determination first, or assign someone who has it.`, cite: '1926.1401; OSHA Cranes & Derricks FAQ' } },
          { cells: ['Dee', 'Tag lines; rigging rebar', '"All rigging"', '—', '2nd-year apprentice'],
            error: { text: `"All rigging" isn't a determination. The employer decides for specific loads, and Dee is still learning. She rigs under a qualified rigger until it's on paper.`, cite: '1926.1401; 1926.1425(c)(3)' } },
          { cells: ['Sam', 'Backup signal person', '—', 'Option 2 from his last employer', 'New hire this week'],
            error: { text: `Option 2 documentation isn't portable. Another employer can't rely on it. Sam doesn't signal until he is qualified for this employer.`, cite: '1926.1428(a)(2)' } },
          { cells: ['Kevin', 'Signal person, curtain wall (radio)', '—', 'Option 1; hand signals only', '—'],
            error: { text: `The documentation must list each type of signaling. Radio isn't on it, so Kevin doesn't signal by radio today.`, cite: '1926.1428(a)(3)' } },
          { cells: ['Nico', 'Connector, rigging roof steel', 'Steel beams and dunnage (apprenticeship; employer confirmed for this site)', '—', '—'] },
          { cells: ['Bev', 'Operator', '—', '—', 'Certified operator'] }
        ],
        findCount: 4,
        narration: `Here's the actual crew record the morning of the rooftop unit. Four entries would put the wrong person on the wrong task. Click the rows you'd fix before six forty-five.`,
        sb: { visual: 'Clipboard table; flagged rows highlight red with sticky-note feedback.', search: 'clipboard crew list', build: 'Storyline: table built in shapes; each row a button with Selected state; Submit compares to correct set (4 rows) and reveals feedback layer per row.' } },

      { type: 'mcq', id: 'm7-bev-rigger',
        question: `Short a hand, Ray says, "Bev's a certified operator. She can rig the dunnage, she's qualified." What do you say?`,
        options: [
          { text: `"Operator certification doesn't make her a qualified rigger. Let's check who the employer has determined for dunnage."`, correct: true, fb: `Right. Different role, different determination.` },
          { text: `"Sure. Certified is certified."`, correct: false, fb: `A certified operator is not automatically a qualified rigger.` },
          { text: `"Only if she has a rigger card."`, correct: false, fb: `There's no federal rigger card. The employer decides, for the specific loads.` }
        ],
        explain: `A qualified rigger meets the qualified-person criteria for the rigging being done; the employer determines it. Operator certification doesn't carry over.`,
        cite: '1926.1401; OSHA Cranes & Derricks FAQ',
        narration: `Ray's short a hand and wants Bev to rig. She's a certified operator. What do you say?`,
        sb: { visual: 'Ray pointing at Bev in the cab; dunnage on cribbing.', search: 'crane operator rigging', build: 'Rise: Knowledge check (single choice).' } },

      { type: 'dialogue', title: 'Coaching Dee',
        lines: [
          { speaker: 'dee', text: `Can I rig the RTU? I've watched Ray do a hundred picks.` },
          { speaker: 'tasha', text: `Not today. Watching isn't on your record yet. Today you rig the rebar with Ray checking every hitch, and you run the tag line on the RTU.` },
          { speaker: 'dee', text: `So how do I get there?` },
          { speaker: 'tasha', text: `Show me, not tell me. Weight, hitch, angle, hardware. Talk me through each pick before Ray checks it.` },
          { speaker: 'tasha', text: `When you've done enough, I'll ask Jordan to look at it. The employer decides, for the loads you've shown you can handle.` },
          { speaker: 'dee', text: `And if I see something wrong on Ray's rigging?` },
          { speaker: 'tasha', text: `Call stop. Anyone can. Bev stops for you the same as for me.` }
        ],
        narration: `Dee wants to rig the big one. Listen to how I coach her: a real task today, a clear path, and the stop is hers too.`,
        sb: { visual: 'Tasha and Dee at a rebar bundle; Ray in background.', search: 'apprentice construction mentor', build: 'Storyline: dialogue reveal, click to advance.' } },

      { type: 'callout', variant: 'tip', title: 'Coach on the pick, not after it',
        body: `Give an apprentice a real task with a checker, have them say the plan out loud before the hook moves, and say what they got right. If they're in the fall zone hooking or guiding, a qualified rigger rigged it.`,
        cite: '1926.1425(c)(3)',
        narration: `Coach on the pick, not after it. Real task, a checker, say it out loud first, and tell them what they got right.` },

      { type: 'callout', variant: 'field-check', title: 'Field check',
        body: `Before tomorrow's first pick, pull the crew record. For every rigger, does the list of loads match today's picks? For every signal person, is the paperwork on site, and does it list hand and radio if you'll use both?`,
        narration: `Field check. Pull the record before tomorrow's first pick. Do the riggers' loads match today's picks? Is every signal person's paperwork on site, listing the signals you'll actually use?` },

      { type: 'continue', label: 'Stop work under pressure' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm7-l3', title: 'Stop work under pressure', minutes: 11, blocks: [
      { type: 'quote', speaker: 'marco', mood: 'pushback',
        text: `The owner walks Level 3 at one o'clock. I need the last two panels on before lunch. Make it happen.`,
        narration: `Eleven fifteen. Gusts are picking up. Marco needs the last two curtain-wall panels set before the owner walks Level three at one.` },

      { type: 'scenario', id: 'm7-stop', title: 'Stop work: the curtain-wall pick',
        intro: `Gusts are kicking the 1,100 lb panels on their clips. Bev has slowed down. Marco isn't a villain; he answers to an owner. You're the competent person.`,
        start: 's1',
        narration: `Pick what I say. Marco isn't the bad guy. He answers to an owner who calls every morning. He'll listen to the right argument.`,
        sb: { visual: 'Dialogue sim: Marco (pushback) at the crane mat; curtain-wall panel swinging on the hook; Dee on tag line.', search: 'curtain wall panel crane wind', build: 'Storyline: dialogue sim, 2 decision points, 4 ends. Variable M7_Stop. Marco and Ray state changes per choice.' },
        nodes: {
          s1: { speaker: 'marco',
            text: `Marco: "Two panels, twenty minutes. Owner walk at one." The last panel took Dee and a second tag line to hold.`,
            choices: [
              { text: `"Marco, I'm holding the panels. They're sails in these gusts. If one hits the frame, the owner walks past a broken panel. Crew preps clips on Level 3 now; when it drops, they go in twenty minutes."`, next: 's2', tone: 'good',
                fb: `You stopped it, talked his schedule, and gave him a fix with a time on it. Wind is the competent person's call to adjust.`, cite: '1926.32(f); 1926.1417(n)' },
              { text: `"Ask Bev. It's her crane."`, next: 's1b', tone: 'ok',
                fb: `Bev can refuse, but you just left her alone with the super. The wind call is yours too.`, cite: '1926.1418; 1926.1417(n)' },
              { text: `"Let's try one and see how it flies."`, next: 'bad', tone: 'bad',
                fb: `"See how it flies" is the test you don't want to run with 1,100 lb of glass.`, cite: '1926.1417(n)' }
            ] },
          s1b: { speaker: 'bev',
            text: `Bev, on the radio: "I'm not flying panels in this until somebody who knows the numbers says it's okay." Marco looks at you.`,
            choices: [
              { text: `"Bev's right, and it's my call too. We hold. Crew preps clips so the panels go in twenty minutes when it drops."`, next: 's2', tone: 'ok',
                fb: `Recovered. Back the operator's stop out loud, and own it.`, cite: '1926.1418; 1926.32(f)' }
            ] },
          s2: { speaker: 'ray',
            text: `1:40. Wind is down. First panel's up. The short swing crosses the Level 2 walkway, where the rebar crew is working. Ray: "Just swing it over them. It's up for a second."`,
            choices: [
              { text: `"Stop. We route it along the east side, or Dee holds the walkway for two minutes with a barricade. Nobody under it."`, next: 'good', tone: 'good',
                fb: `Route that keeps the load off people, and the walkway clear while it passes.`, cite: '1926.1425(a)–(b)' },
              { text: `"Okay, but tell the rebar crew to watch up."`, next: 'ok', tone: 'ok',
                fb: `"Watch up" isn't a route. They're still under the load.`, cite: '1926.1425(a)' },
              { text: `"Fine. Quick."`, next: 'bad2', tone: 'bad',
                fb: `One second over them is the second that matters if a clip lets go.`, cite: '1926.1425(b)' }
            ] },
          good: { end: true, outcome: 'good', title: 'Panels set by 2:30, nobody under them',
            text: `Both panels are on by 2:30. The owner walked Level 3 at one and saw a crew prepping clips, not a damaged panel. Ray grumbles, then routes the next pick east without being asked. Marco asks you to check the forecast before he promises a date next time.`,
            cite: '1926.32(f)' },
          ok: { end: true, outcome: 'ok', title: 'Set, but over people',
            text: `The panel lands fine. The rebar crew ducked and kept working under it. You held the line on wind and gave it away on the route. Next time: barricade or reroute, every time.`,
            cite: '1926.1425(a)' },
          bad: { end: true, outcome: 'bad', title: 'The panel spun',
            text: `A gust catches the panel at Level 2. It spins, the tag line burns through Dee's gloves, and the corner clips the frame. Nico steps back. Andre calls all stop. Nobody hurt; one panel cracked, a week for a replacement.`,
            cite: '1926.1417(n); 1926.1417(w)' },
          bad2: { end: true, outcome: 'bad', title: 'Over their heads',
            text: `The panel crosses the walkway with six people under it. Nothing falls, this time. The rebar crew just learned that the competent person lets loads go over them when the schedule's tight.`,
            cite: '1926.1425(a)–(b)' }
        } },

      { type: 'dialogue', title: 'The stop, word for word',
        lines: [
          { speaker: 'tasha', text: `Bev, all stop. Hold the panel.` },
          { speaker: 'tasha', text: `Marco, it's catching every gust. Dee can't hold it on one tag line.` },
          { speaker: 'tasha', text: `If it hits the frame, we lose a panel and a week, not twenty minutes.` },
          { speaker: 'tasha', text: `Here's the fix: crew preps the clips now. When the wind drops, both go in twenty minutes. I'll call you.` },
          { speaker: 'marco', text: `Twenty minutes. Call me the second it drops.` }
        ],
        narration: `Same stop, five lines. Stop the load. Say what I see. Say why it matters to him. Offer the fix with a time on it. Then follow up, like I said I would.`,
        sb: { visual: 'Chat bubbles over Riverside east lot; labels Stop, Say, Why, Fix, Follow up.', search: 'superintendent radio crane', build: 'Storyline: dialogue reveal; mirrors stop-work scripts job aid.' } },

      { type: 'callout', variant: 'warning', title: 'The pressure is predictable. Plan for it.',
        body: `Schedule pressure isn't a surprise; it's a hazard you can see coming. Check the forecast at 6:45, tell the super then, and have the "when it drops" plan ready. A stop with a plan is a short delay. A stop without one becomes a fight.`,
        cite: '1926.32(f)',
        narration: `The pressure is predictable. A competent person spots predictable hazards, and the schedule push is one of them. Check the forecast at the meeting, tell the super early, and have the when-it-drops plan ready.` },

      { type: 'reflect', id: 'm7-gut-stop',
        prompt: `Gut check: who on your site is hardest for you to stop? What's your first line to them?`,
        placeholder: `The person, and the words you'll use.`,
        narration: `Gut check, private. Who's the hardest person on your site for you to stop? Write the first line you'll say.` },

      { type: 'cards', title: 'Hoisting personnel: awareness only', mode: 'plain',
        cards: [
          { front: `When is it allowed?`, back: `Only when the employer shows stairs, ladders, aerial lifts, scaffolds or a personnel hoist would be more hazardous or aren't possible. Never on the hook or the load.`, cite: '1926.1431(a)' },
          { front: `In what, and how much?`, back: `A personnel platform built for the job, supporting its own weight plus 5 times the intended load. Total load no more than 50% of the crane's rated capacity.`, cite: '1926.1431(d); 1926.1431(e)(4)' },
          { front: `Tested how?`, back: `Trial lift before each shift with people. Proof test to 125% of rated capacity, held 5 minutes, at each jobsite.`, cite: '1926.1431(h); 1926.1431(j)' },
          { front: `Wind and meeting?`, back: `Over 20 mph at the platform, a qualified person decides. Pre-lift meeting with the operator, signal person, riders and the person in charge.`, cite: '1926.1431(k)(8); 1926.1431(m)' }
        ],
        narration: `Hoisting people is its own rule. You won't run one from this course. Know it's rare, it's planned, and riding the hook or the load is never it. Flip the cards.`,
        sb: { visual: 'Four flip cards; personnel platform icon.', search: 'crane personnel platform', build: 'Rise: Flashcard grid (4).' } },

      { type: 'mcq', id: 'm7-ride',
        question: `Nico asks Bev to "just bump him up" standing on the beam she's picking. You're the CP. What do you say?`,
        options: [
          { text: `"No. Take the stairs or the lift. People go up only in a platform under the personnel hoisting rule."`, correct: true, fb: `Right. A load is not a ride.` },
          { text: `"Okay if he holds the load line."`, correct: false, fb: `Never. That's how people fall with the load.` },
          { text: `"Okay if Bev goes slowly."`, correct: false, fb: `Speed doesn't make a beam a platform.` }
        ],
        explain: `Hoisting personnel is prohibited unless conventional means are more hazardous or not possible, and then only in a personnel platform meeting 1926.1431.`,
        cite: '1926.1431(a)–(b)',
        narration: `Nico wants a bump up on the beam. What do I say?`,
        sb: { visual: 'Nico on a beam at the hook, Bev in the cab.', search: 'ironworker steel beam crane', build: 'Rise: Knowledge check (single choice).' } },

      { type: 'callout', variant: 'monday', title: 'Monday',
        body: `Run your next pre-lift meeting from the checklist with your name on the competent person line. Pull the crew qualification record first. Put the stop-work card in your hard hat, and use the schedule-push line once this week.`,
        narration: `Monday. Run the next pre-lift meeting from the checklist, with your name on the competent person line. Pull the crew record first. Put the stop-work card in your hard hat, and use that schedule line at least once this week.` },

      { type: 'download', title: 'Pre-lift checklist',
        desc: `One page for the 6:45 meeting at the crane, with the competent person named and a sign-in.`,
        file: 'jobaids/pre-lift-checklist.html', pdf: 'jobaids/pdf/pre-lift-checklist.pdf' },
      { type: 'download', title: 'Crew qualification record',
        desc: `Qualified riggers and their tasks, signal person documentation on file, training dates, CP review.`,
        file: 'jobaids/crew-qualification-record.html', pdf: 'jobaids/pdf/crew-qualification-record.pdf' },
      { type: 'download', title: 'Stop-work scripts',
        desc: `What to say and what to fix for six stops, plus pocket cards.`,
        file: 'jobaids/stop-work-scripts.html', pdf: 'jobaids/pdf/stop-work-scripts.pdf' },

      { type: 'video', media: 'vid_m7',
        caption: `Planning a crane lift.`,
        watchFor: `Listen for who confirms the load weight, and who has the stop.`,
        narration: `Watch for two things: who confirms the load weight, and who has the stop.`,
        sb: { visual: 'Embedded YouTube video with poster.', search: 'n/a (web video)', build: 'Rise: Multimedia > Embed.' } }
    ] }
  ],

  kc: { title: 'Knowledge check: leading the crew', questions: [
    { question: `Gusts are kicking the curtain-wall panels and Marco wants two more set before lunch. You're the competent person. What do you do?`,
      options: [
        { text: `Hold the panels, tell Marco why in schedule terms, and have the crew prep so they go in fast when the wind drops`, correct: true, fb: `Prompt corrective measures, with a fix he can say yes to.` },
        { text: `Let Bev decide alone; it's her crane`, correct: false, fb: `Bev can refuse, and you back her. The wind call is yours to adjust too.` },
        { text: `Set one and see how it flies`, correct: false, fb: `That's the test you don't run with 1,100 lb of glass.` }
      ],
      explain: `A competent person is authorized to take prompt corrective measures, and adjusts operations for wind.`, cite: '1926.32(f); 1926.1417(n)' },
    { question: `Who decides whether Ray is a qualified rigger for the RTU on a spreader bar?`,
      options: [
        { text: `The employer, for the specific loads on this job`, correct: true, fb: `No federal card; the employer determines it.` },
        { text: `Ray, from his 28 years`, correct: false, fb: `Experience counts as evidence, but the employer makes the call, for this load.` },
        { text: `You, as the competent person, by watching one pick`, correct: false, fb: `You check the record and keep people off tasks they aren't determined for.` }
      ],
      explain: `A qualified rigger meets the qualified-person criteria; the employer determines it for the specific loads. Ordinary loads don't cover heavy or unusual ones.`, cite: '1926.1401; OSHA Cranes & Derricks FAQ' },
    { question: `Before Andre signals the RTU pick by radio, what do you check? (Select all that apply.)`, multi: true,
      options: [
        { text: `His qualification documentation is available on site`, correct: true, fb: `It stays on site while he works.` },
        { text: `It lists radio signals as well as hand signals`, correct: true, fb: `Each type of signaling must be listed.` },
        { text: `It's Option 1 (third party) or Option 2 from this employer`, correct: true, fb: `Option 2 isn't portable.` },
        { text: `You run his practical test yourself before the pick`, correct: false, fb: `A qualified evaluator tests. You check the paper.` }
      ],
      explain: `Signal person documentation from a third-party or the employer's qualified evaluator, kept on site, listing each type of signaling.`, cite: '1926.1428(a)' },
    { question: `Marco tells Bev, "Tasha's overruled, just fly it." Bev still has a safety concern. What's the rule?`,
      options: [
        { text: `Bev may stop and refuse the load until a qualified person decides safety is assured`, correct: true, fb: `The operator's authority is in the rule, and you back it.` },
        { text: `The superintendent outranks the operator`, correct: false, fb: `Not on whether the hook moves.` },
        { text: `Bev must lift but may go slower`, correct: false, fb: `Slower isn't safer when the concern is unresolved.` }
      ],
      explain: `Whenever there's a safety concern, the operator has authority to stop and refuse to handle loads until a qualified person has determined that safety has been assured.`, cite: '1926.1418' }
  ] }
});
