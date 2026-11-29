/* ==========================================================================
   Module 6 — Control the lift zone (35 min · Storyline)
   Power lines (1926.1408–1411, Table A), swing radius (1926.1424), fall zone and
   keeping clear of the load (1926.1425), tag lines (1926.1417(w), 1408(b)(2)).
   Facts: docs/rigging-signal-person/facts-subpart-cc.md (osha.gov reg text, Nov 2026).
   ========================================================================== */
COURSE.addModule({
  id: 'm6', num: 6, title: 'Control the lift zone', minutes: 35,
  build: 'Storyline',
  tagline: 'The load goes where people aren\'t. The boom stays where the line isn\'t.',
  hero: 'img_m6_hero',
  objectives: [
    'As the designated competent person, walk and set the lift zone before the pick, decide on existing and predictable hazards, and stop the pick when it isn\'t safe.',
    'Apply the 20 ft power-line rule (lines up to 350 kV) and the Table A distances, and set up encroachment prevention.',
    'Barricade the swing radius of the rotating superstructure and protect anyone who must enter it.',
    'Keep everyone out of the fall zone except those hooking, unhooking, guiding or making the initial connection, and rig for them.',
    'Use tag lines to control load rotation, nonconductive near power lines.'
  ],
  citations: ['29 CFR 1926.32(f)', '29 CFR 1926.1408', '29 CFR 1926.1408 Table A', '29 CFR 1926.1409', '29 CFR 1926.1410', '29 CFR 1926.1424(a)', '29 CFR 1926.1425', '29 CFR 1926.1417(w)', '29 CFR 1926.1417(y)'],
  jobAids: [
    { title: 'Pre-lift checklist', file: 'jobaids/pre-lift-checklist.html', pdf: 'jobaids/pdf/pre-lift-checklist.pdf',
      desc: 'Power lines, swing radius, fall zone, tag lines, signals and the stop: one page for the pre-lift meeting.' }
  ],
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm6-l1', title: 'Respect the line', minutes: 12, blocks: [
      { type: 'hero', kicker: 'Module 6 · The lift zone', title: 'Respect the line',
        text: `River Road runs along our north side with a 13.8 kV line on the poles. The lift zone is mine to set and mine to stop.`,
        media: 'img_power_lines_crane',
        narration: `Our crane sits on the east lot. River Road runs along the north side, and there's a thirteen point eight kV distribution line on those poles. I'm the designated competent person, so the lift zone is mine. Today we figure out how close is too close, who's watching, and when I stop the pick.`,
        sb: { visual: 'Full-bleed photo: crane boom with overhead distribution lines in frame.', search: 'crane near power lines construction', build: 'Rise: Banner (image overlay) as lesson opener.' } },

      { type: 'mcq', id: 'm6-open-line',
        question: `Bev will be booming toward River Road for the roof steel. At full working radius, the load line could swing within about 15 ft of the 13.8 kV line. What's the rule?`,
        options: [
          { text: `Fine. 13.8 kV is a small line; 10 ft is enough with nobody watching.`, correct: false, fb: `Table A's 10 ft is only an option if you go through the steps: know the voltage, then set up encroachment prevention. It's not "nobody watching."` },
          { text: `Anything that could get within 20 ft of a line up to 350 kV triggers a choice: deenergize and ground, keep 20 ft, or use the Table A distance with encroachment prevention.`, correct: true, fb: `That's it. The 20 ft check comes first. Then you pick an option and set it up before the hook moves.` },
          { text: `Power lines are the utility's problem. Call them if something touches.`, correct: false, fb: `After contact is too late. The planning is on us, before the lift.` }
        ],
        explain: `If the equipment, load line or load could get within 20 ft of a line up to 350 kV, choose: deenergize and ground (confirmed by the utility), keep 20 ft, or use the Table A distance.`,
        cite: '1926.1408(a)(2)',
        narration: `Decide first. The load line could get within fifteen feet of that thirteen point eight kV line. What's the rule?` },

      { type: 'text', heading: 'Twenty feet starts the conversation',
        body: [`If any part of the crane, the load line or the load (rigging too) could come within <b>20 ft</b> of a line up to 350 kV, you pick an option before work starts.`,
               `Over 350 kV up to 1,000 kV, the trigger is <b>50 ft</b>.`],
        narration: `Twenty feet is the trigger for lines up to three hundred fifty kV. That includes the rigging, not just the boom. For lines over three hundred fifty up to a thousand kV, the trigger is fifty feet.`,
        sb: { visual: 'Diagram assets/art/dg-power-line.svg alongside.', build: 'Rise: Text block with image.' } },

      { type: 'art', src: 'assets/art/dg-power-line.svg', alt: 'Crane boom near an overhead power line, with the 20 ft minimum clearance zone around the line and a dedicated spotter on the ground watching the gap.',
        caption: 'The 20 ft zone wraps the line in every direction: above, below and to the side.' },

      { type: 'table', title: 'Table A: minimum clearance when you use Option 3',
        headers: ['Line voltage (nominal kV, AC)', 'Minimum clearance'],
        rows: [['up to 50', '10 ft'], ['over 50 to 200', '15 ft'], ['over 200 to 350', '20 ft'], ['over 350 to 500', '25 ft'],
               ['over 500 to 750', '35 ft'], ['over 750 to 1,000', '45 ft'], ['over 1,000', 'set by the utility or a registered engineer']],
        note: `Table A is only usable once the utility has told you the voltage. Until then, assume the line is energized and use 20 ft. <cite>1926.1408(a)(2)(iii)</cite> <cite>1926.1408(e)</cite>`,
        narration: `Table A lets you work closer than twenty feet on lower-voltage lines, but only when you know the voltage from the utility. Up to fifty kV it's ten feet. Our River Road line is thirteen point eight kV, so Table A says ten. Until the utility confirms, it's twenty, and it's live.`,
        sb: { visual: 'Two-column table, Upchurch styling.', build: 'Rise: Table block.' } },

      { type: 'process', title: 'Encroachment prevention: what we set up for Option 2 or 3',
        steps: [
          { title: 'Planning meeting', body: `I run it: Bev, the signal person and everyone in the area go over where the line is and how we keep clear.` },
          { title: 'Nonconductive tag lines', body: `If we use tag lines, they're nonconductive. No wet manila, no wire.` },
          { title: 'Warning line, barricade or signs', body: `Elevated warning line, barricade or line of signs at 20 ft (or the Table A distance), flagged so Bev can see it.` },
          { title: 'Plus at least one more', body: `Proximity alarm, dedicated spotter, range-control warning device, range limiter, or an insulating link.` }
        ],
        narration: `When you keep the distance instead of killing the line, four things go in. A planning meeting. Nonconductive tag lines. A flagged warning line, barricade or signs the operator can see. And at least one more measure: an alarm, a dedicated spotter, a range control or limiting device, or an insulating link.`,
        sb: { visual: 'Four-step process with icons (meeting, tag line, flagged line, spotter/alarm).', build: 'Rise: Process block.' } },

      { type: 'callout', variant: 'receipt', title: 'The spotter is a job, not a bystander',
        body: `A dedicated spotter watches the gap and nothing else, stays in continuous contact with the operator, uses a ground line or landmarks, and must meet the signal person qualifications. If Bev can't see the warning line, a spotter is required.`,
        cite: '1926.1408(b)(3)–(4); 1926.1401 "dedicated spotter"',
        narration: `A dedicated spotter is a real job. They watch the gap, nothing else. They stay in contact with the operator, use a painted line or landmarks, and they have to meet the same qualifications as a signal person.` },

      { type: 'scenario', id: 'm6-line', title: 'The steel pick by River Road',
        intro: `7:10 a.m. Bev's first pick swings a 30 ft roof beam toward the north side.`,
        start: 'n1',
        narration: `Seven ten. First pick of the day swings toward River Road. You're Tasha, the competent person. The zone is yours. Make the calls.`,
        sb: { visual: 'Storyline: east lot, crane, River Road poles in background; flagged warning line on stanchions.', search: 'crane power line spotter', build: 'Storyline: 3 decision slides, 3 end layers. Variable LineScore.' },
        nodes: {
          n1: { speaker: 'ray',
            text: `Ray: "Utility hasn't called back on the voltage. It's a little 13 kV line, everybody knows it. Ten feet's the number. Let's go."`,
            choices: [
              { text: `Treat it as energized at 20 ft until the utility confirms. Set the flagged warning line at 20 ft and put Dee on as dedicated spotter with a radio to Bev.`, next: 'n2', tone: 'good',
                fb: `Right. No confirmed voltage, no Table A. Twenty feet, line plus spotter.`, cite: '1926.1408(a)(2), (b)(3)–(4), (e)' },
              { text: `Use 10 ft. Ray's right about the voltage.`, next: 'bad1', tone: 'bad',
                fb: `He may be right. But Table A depends on the voltage the utility gives you, not what everybody knows.`, cite: '1926.1408(a)(2)(iii)' },
              { text: `Skip the barricade; just tell Bev to be careful.`, next: 'bad1', tone: 'bad',
                fb: `"Be careful" isn't one of the measures. The warning line and a second measure are.` }
            ] },
          n2: { speaker: 'tasha',
            text: `The warning line is up. Dee is on the spotter radio. A gust kicks the beam and it starts to rotate toward the road. Dee's tag line is manila rope, wet from the night.`,
            choices: [
              { text: `Stop. Swap to a dry nonconductive tag line before the pick goes on.`, next: 'good', tone: 'good',
                fb: `Tag lines near lines must be nonconductive. A wet natural rope isn't something you want in your hands near 13.8 kV.`, cite: '1926.1408(b)(2)' },
              { text: `Keep going; Dee just needs to hold it tighter.`, next: 'ok1', tone: 'bad',
                fb: `The rotation is exactly what a tag line is for, but this one is the wrong kind of rope near a power line.` }
            ] },
          bad1: { end: true, outcome: 'bad', title: 'Too close, nobody watching',
            text: `Halfway through the swing the load line drifts toward the road. Bev can't judge the gap from the cab, and no one is watching it. Andre calls all stop with 12 ft to spare. Nobody hurt, and the pick is down for an hour while you set up what should have been there.`,
            cite: '1926.1408(b)' },
          ok1: { end: true, outcome: 'ok', title: 'Line held, rope wrong',
            text: `The beam lands. Then I look at the wet manila and know I let it go: near a line, tag lines are nonconductive, every time. I stop the next pick until the right rope is on.`,
            cite: '1926.1408(b)(2)' },
          good: { end: true, outcome: 'good', title: 'Clean pick by the road',
            text: `Four-minute delay for a dry poly tag line. The utility calls at 9: 13.8 kV, so Table A allows 10 ft. You keep the line at 20 anyway for the rest of the steel. Nobody minds.`,
            cite: '1926.1408 Table A' }
        } },

      { type: 'callout', variant: 'field-check', title: 'Field check',
        body: `You set the zone. Where is the closest overhead line to your crane today? Do you know its voltage from the utility, or from a guess?`, input: true,
        narration: `Field check. Where's the closest overhead line to your crane today, and do you know its voltage from the utility, or from a guess?` },

      { type: 'continue' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm6-l2', title: 'Swing radius, fall zone, tag lines', minutes: 12, blocks: [
      { type: 'poll', id: 'm6-poll-under',
        question: `Be honest: in the last month, have you seen someone walk under a suspended load "for a second"?`,
        options: [{ label: 'Yes, more than once', pct: 58 }, { label: 'Once', pct: 27 }, { label: 'Never', pct: 15 }],
        note: 'Illustrative peer results from Upchurch crew sessions; not a survey statistic.',
        narration: `Quick and honest. In the last month, have you seen somebody walk under a suspended load just for a second?` },

      { type: 'text', heading: 'Two zones around every pick',
        body: [`<b>Swing radius:</b> the area the rotating upperworks and counterweight sweep. It crushes people against anything nearby.`,
               `<b>Fall zone:</b> the area where the load or rigging could land if it drops. Height and swing make it bigger than the load's footprint.`],
        narration: `Every pick has two zones. The swing radius is what the counterweight and upperworks sweep when Bev rotates. It pins people against stacks and walls. The fall zone is where the load or rigging could land if it drops, and it's bigger than the load.` },

      { type: 'callout', variant: 'receipt', title: 'I own the zone',
        body: `As the competent person, I walk the zone before the pre-lift meeting and set it: barricades, route, who's allowed in. I look for what's there <b>and what's coming</b>, like the deck crew due back at 10:30 or the afternoon wind. If it isn't safe, I stop the pick and fix it.`,
        cite: '1926.32(f)',
        narration: `The zone is my job. I walk it before the pre-lift meeting and set it up. I look for the hazards that are there and the ones I can predict, like a crew coming back or the wind picking up. And I'm authorized to fix it, which includes stopping the pick.` },

      { type: 'art', src: 'assets/art/dg-swing-radius.svg', alt: 'Plan view of a mobile crane with the counterweight swing radius marked off by a barricade; workers outside the barricade.',
        caption: 'Barricade the swing radius of the counterweight. If someone has to go in, Bev knows before she rotates.' },

      { type: 'accordion', items: [
        { title: 'Swing radius: what the rule asks for', body: `Train everyone working near the crane on the struck-by and crush areas. Mark the boundaries with control lines, warning lines, railings or barriers. Signs and markings only if barriers are infeasible. <cite>1926.1424(a)(1)–(2)</cite>` },
        { title: 'Going in? Tell the operator first', body: `Before anyone enters a hazard area out of Bev's view, the operator is told. Bev doesn't rotate until a pre-arranged signal says they're clear. <cite>1926.1424(a)(3)</cite>` },
        { title: 'Two cranes overlap?', body: `If one crane's working radius reaches another, the controlling contractor sets up a system to coordinate them. <cite>1926.1424(b)</cite>` }
      ],
        narration: `Swing radius rules are short. Train the crew. Barricade it. If someone has to go in where Bev can't see them, she's told first and doesn't rotate until a pre-arranged signal says they're clear.` },

      { type: 'art', src: 'assets/art/dg-fall-zone.svg', alt: 'Elevation of a suspended load with the fall zone shaded below and around it; workers standing outside the zone with tag lines.',
        caption: 'The fall zone: where the load or rigging could land. Guide it from outside with a tag line.' },

      { type: 'text', heading: 'Who can be in the fall zone',
        body: [`Route loads so nobody is under them. While the load is suspended, the only people in the fall zone are the ones <b>hooking, unhooking or guiding</b> it, making the <b>initial connection</b>, or running a concrete bucket.`,
               `For them: rigged so it can't shift, self-closing latches, and rigged by a <b>qualified rigger</b>.`],
        narration: `Here's the rule. Route the load so nobody's under it. The only people in the fall zone are the ones hooking, unhooking or guiding it, or making the first connection. And when they're in there, the load is rigged so it can't shift, the hooks have self-closing latches, and a qualified rigger rigged it.`,
        sb: { build: 'Rise: Text block; cite chips 1926.1425(a)–(c).' } },

      { type: 'callout', variant: 'receipt', title: 'Receipt',
        body: `Routing: <cite>1926.1425(a)</cite>. Fall zone exceptions: <cite>1926.1425(b)</cite>. Conditions for those workers: <cite>1926.1425(c)(1)–(3)</cite>. Landing a load: only the people needed to receive it. <cite>1926.1425(d)</cite>`,
        narration: `The receipts are in fourteen twenty-five. Routing, the exceptions, and the three conditions for anyone who has to be in there.` },

      { type: 'sort', id: 'm6-sort-zone', title: 'In the fall zone or out?',
        prompt: `Nico is connecting a roof beam. Who may be in the fall zone while it hangs there?`,
        buckets: [{ id: 'in', label: 'May be in the fall zone', hint: 'doing the job, rigged for it' }, { id: 'out', label: 'Stays out', hint: 'route them around' }],
        items: [
          { text: `Nico, making the initial connection at the column`, bucket: 'in', fb: `Initial connection is an allowed exception, with a qualified rigger's rigging and latched hooks.` },
          { text: `Dee, holding the tag line from 15 ft away`, bucket: 'out', fb: `A tag line lets her guide it from outside the fall zone. That's the point.` },
          { text: `Andre, signaling`, bucket: 'out', fb: `The signal person needs a view, not a spot under the load.` },
          { text: `An electrician cutting across to the trailer`, bucket: 'out', fb: `Route him around, or hold the pick. Nobody walks under it.` },
          { text: `Tasha, unhooking after the beam is bolted and the crane is slacked off`, bucket: 'in', fb: `Unhooking is an allowed exception.` },
          { text: `Ray, "just watching" to make sure it lines up`, bucket: 'out', fb: `Watching isn't on the list. Watch from outside.` }
        ],
        narration: `Nico is connecting a roof beam. Sort who may be in the fall zone and who stays out.`,
        sb: { visual: 'Two buckets; chips with avatar icons.', build: 'Storyline drag-and-drop: 6 items, 2 drop targets, feedback layer per item.' } },

      { type: 'cards', title: 'Myth or field truth: tag lines', mode: 'myth',
        cards: [
          { front: `"A tag line is for steering the load into place."`, back: `It's for controlling rotation and swing so nobody has to put hands on the load. Use one when rotation would be hazardous.`, verdict: 'myth', cite: '1926.1417(w)' },
          { front: `"Wrap it around your hand so you don't lose it."`, back: `Never wrap it. If the load runs, you go with it. Hold it so you can let go.`, verdict: 'myth' },
          { front: `"Near a power line, the tag line has to be nonconductive."`, back: `Yes. Dry, nonconductive line, every time near power lines.`, verdict: 'truth', cite: '1926.1408(b)(2)' },
          { front: `"With a tag line I can stand anywhere."`, back: `Stand outside the fall zone, clear of pinch points, with a way out. The line is long so you can be far.`, verdict: 'myth', cite: '1926.1425(a)–(b)' }
        ],
        narration: `Myth or field truth. Flip each card.` },

      { type: 'callout', variant: 'field-check', title: 'Field check',
        body: `On your next pick, walk the ground under the load path. Is it barricaded or just "everybody knows"? Set one route and barricade it before lunch.`,
        narration: `Field check. Next pick, walk the ground under the load path. Is it barricaded, or is it just everybody knows? Set one route and barricade it before lunch.` },

      { type: 'continue' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm6-l3', title: '"Just swing it over them"', minutes: 11, blocks: [
      { type: 'hotspot', id: 'm6-hs-liftzone', scene: 'liftzone', title: 'Spot the hazard: the east lot at 9:20',
        intro: `Steel pick in progress. Tap every hazard you see. Some things are done right. When you're done, rank the three you'd stop first.`,
        timeLimit: 90, minFind: 5, rank: true,
        hazards: ['worker-under-load', 'power-line-close', 'no-tag-line', 'damaged-sling', 'swing-radius-open', 'hook-latch-missing', 'two-signalers'],
        narration: `Nine twenty on the east lot. A steel pick is in the air. Tap every hazard. Some things are done right. Then rank the three you'd stop first.`,
        sb: { visual: 'Illustrated scene assets/art/scene-liftzone.svg (1600×900); regions from content/scenes.js liftzone.', search: 'n/a (custom illustration)', build: 'Storyline: 7 hazard hotspots + 2 decoys (barricade-good, signal-person-good). Variable HazFound. 90 s soft timer. Rank layer: drag top 3; compare to severity.' } },

      { type: 'quote', speaker: 'ray', mood: 'pushback',
        text: `It's up for thirty seconds. Swing it over them. Stopping the deck crew costs us twenty minutes.`,
        narration: `It's up for thirty seconds. Swing it over them. Stopping the deck crew costs us twenty minutes.` },

      { type: 'scenario', id: 'm6-swing-over', title: 'Curtain wall over the deck crew',
        intro: `10:40 a.m. Curtain-wall panels, about 1,100 lb each, go to Level 3. The shortest path crosses the Level 2 deck where the rebar crew is tying.`,
        start: 'n1',
        narration: `Ten forty. Curtain wall panels, about eleven hundred pounds each, are going to Level three. The shortest swing crosses the Level two deck, right over the rebar crew. Ray wants to swing it over them. You're the competent person, and the zone is yours.`,
        sb: { visual: 'Storyline: elevation of Riverside, crane, panel on clips, rebar crew on L2 deck.', search: 'curtain wall panel crane lift', build: 'Storyline branching: 4 decision nodes, 3 ends. Variable SwingScore.' },
        nodes: {
          n1: { speaker: 'ray',
            text: `Ray: "It's up for thirty seconds. Swing it over them. They'll be fine; Bev's the best operator we've got."`,
            choices: [
              { text: `"Not over people. Let's look at the route first. Andre, can Bev come around the west side?"`, next: 'n2', tone: 'good',
                fb: `Your call as the competent person. Start with the route: if a path keeps the load off people, use it.`, cite: '1926.1425(a)' },
              { text: `"Okay, but yell 'heads up' as it goes over."`, next: 'nearmiss', tone: 'bad',
                fb: `A shout doesn't move anyone out of the fall zone. They're tying rebar, heads down.` },
              { text: `Stop the whole pick and walk away from Ray.`, next: 'n2', tone: 'ok',
                fb: `Stopping is your authority, and it's right here. But a stop without a fix just restarts the argument. Bring a plan.`, cite: '1926.32(f)' }
            ] },
          n2: { speaker: 'andre',
            text: `Andre: "West route adds about forty feet of swing and keeps it off the deck except the last bay. The last bay is the rebar crew's area for another ten minutes."`,
            choices: [
              { text: `Ask the rebar foreman to move his two guys out of the last bay for the three picks, about ten minutes, and barricade it.`, next: 'n3', tone: 'good',
                fb: `Reroute plus clear the last bay. That's how you keep the schedule and the crew.`, cite: '1926.1425(a)–(b)' },
              { text: `Let the rebar guys keep working in the last bay; it's just the last bay.`, next: 'nearmiss', tone: 'bad',
                fb: `"Just the last bay" is still under the load.` }
            ] },
          n3: { speaker: 'marco',
            text: `Marco radios: "Why's the deck crew standing around?" Ray looks at you.`,
            choices: [
              { text: `"Ten minutes for three panels. If one drops on the deck, we lose the day and maybe a person. They're back in after the third."`, next: 'good', tone: 'good',
                fb: `Schedule argument, cost argument, and a time on it. Marco can say yes to that.` },
              { text: `"OSHA says so."`, next: 'ok', tone: 'ok',
                fb: `True, but it's the weakest argument you have. Lead with time and risk.` }
            ] },
          nearmiss: { end: true, outcome: 'bad', title: 'The clip that didn\'t hold',
            text: `On the second panel a lifting clip pin backs out and the panel drops two feet, catching on the other clip. It swings hard, ten feet over two rebar workers who never looked up. Nobody's hurt. The pick is down the rest of the morning while Jordan investigates.`,
            cite: '1926.1425(a)–(b)' },
          ok: { end: true, outcome: 'ok', title: 'Done right, sold wrong',
            text: `The panels go in the west route and the bay stays clear. Marco grumbles for an hour because nobody told him why it was worth ten minutes. Next time, lead with the schedule.` },
          good: { end: true, outcome: 'good', title: 'Ten minutes, three panels, nobody under it',
            text: `Panels land clean on the west route. The rebar crew is back in the bay at 10:58. Ray grunts. "Fine. West route next time." That's a yes from Ray.`,
            cite: '1926.1425(a)' }
        } },

      { type: 'callout', variant: 'monday', title: 'Monday',
        body: `You own the zone. Walk your next pick's route before the pre-lift meeting. Mark where the load will travel, flag the swing radius, name who clears the fall zone, and tell the crew you'll stop the pick if any of it slips. Use the pre-lift checklist.`,
        narration: `Monday. You own the zone. Walk the route before the pre-lift meeting. Mark where the load goes, flag the swing radius, and name who clears the fall zone. Tell the crew you'll stop the pick if any of it slips. The checklist is next.` },

      { type: 'download', title: 'Pre-lift checklist',
        desc: `Power lines, swing radius, fall zone, tag lines, signals and the stop on one page.`,
        file: 'jobaids/pre-lift-checklist.html', pdf: 'jobaids/pdf/pre-lift-checklist.pdf' },

      { type: 'video', media: 'vid_m6_powerline',
        caption: `Crane contact with an overhead power line.`,
        watchFor: `Count the measures from this module that were missing before the contact.`,
        sb: { visual: 'Embedded YouTube video with poster.', search: 'n/a (web video)', build: 'Rise: Multimedia > Embed.' } }
    ] }
  ],

  kc: { title: 'Knowledge check: the lift zone', questions: [
    { question: `You're setting the lift zone. The utility hasn't told you the voltage of a line near the crane's working radius. What clearance do you plan for?`,
      options: [
        { text: `20 ft, and treat the line as energized`, correct: true, fb: `No confirmed voltage means no Table A. Twenty feet, assume it's live.` },
        { text: `10 ft, since most distribution lines are under 50 kV`, correct: false, fb: `Table A needs the voltage from the utility.` },
        { text: `Whatever the operator is comfortable with`, correct: false, fb: `The distance is set by the rule, not by comfort.` }
      ],
      explain: `Up to 350 kV, keep 20 ft unless you've determined the voltage and use the Table A distance. Assume lines are energized.`, cite: '1926.1408(a)(2), (e)' },
    { question: `Using Option 2 (keep 20 ft), which set of measures is required?`,
      options: [
        { text: `Planning meeting, nonconductive tag lines, a visible flagged warning line/barricade/signs, plus at least one of: proximity alarm, dedicated spotter, range-control warning, range limiter, insulating link`, correct: true, fb: `That's the full encroachment prevention set.` },
        { text: `A dedicated spotter only`, correct: false, fb: `A spotter is one option for the "plus one," not the whole set.` },
        { text: `A warning sign in the cab only`, correct: false, fb: `Not enough on its own.` }
      ],
      explain: `Encroachment prevention: meeting, nonconductive tag lines, warning line/barricade/signs, and at least one more device or spotter.`, cite: '1926.1408(b)' },
    { question: `Who may be in the fall zone of a suspended roof beam? (Select all that apply.)`, multi: true,
      options: [
        { text: `The connector making the initial connection`, correct: true, fb: `Allowed exception.` },
        { text: `A worker unhooking the load`, correct: true, fb: `Allowed exception.` },
        { text: `The signal person, for a better view`, correct: false, fb: `Signal from outside the fall zone.` },
        { text: `A worker crossing to the trailer`, correct: false, fb: `Route him around or hold the pick.` }
      ],
      explain: `Only those hooking, unhooking or guiding the load, making the initial connection, or running a concrete bucket; the load rigged by a qualified rigger with self-closing latches.`, cite: '1926.1425(b)–(c)' },
    { question: `Dee needs to go behind the crane to pick up a tag line, where Bev can't see her. As the competent person, what do you make sure happens first?`,
      options: [
        { text: `Bev is told, and doesn't rotate until a pre-arranged signal confirms Dee is clear`, correct: true, fb: `That's the swing radius protection.` },
        { text: `Dee moves quickly between swings`, correct: false, fb: `Timing the counterweight is how people get pinned.` },
        { text: `Nothing; the barricade is enough`, correct: false, fb: `The barricade keeps people out. Going in needs the operator to know.` }
      ],
      explain: `Before entering an out-of-view hazard area, the operator is informed; no rotation until a pre-arranged system confirms the worker is safe.`, cite: '1926.1424(a)(3)' }
  ] }
});
