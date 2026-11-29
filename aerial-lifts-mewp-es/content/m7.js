/* ==========================================================================
   Module 7 — Power lines: the 10-foot rule and beyond (25 min · Rise + Storyline)
   Voice: Tasha (site MEWP supervisor), first person, peer to peer.
   Facts (docs/aerial-lifts-mewp/FACTS-VERIFIED.md §5): 1926.416(a)(1) no work close enough
   to contact unless de-energized and grounded or effectively guarded; 1926.416(a)(3) find out
   where lines are, post signs, tell employees. 1926.416 sets no distance: OSHA Aerial Lifts fact
   sheet and Hazard Alert 3842 = treat lines as energized, stay at least 10 ft away (lines up to
   50 kV). Over 50 kV: related equipment rule 1926.600(a)(6) = 10 ft + 0.4 in per kV over 50 kV
   (or twice the insulator length), never less than 10 ft. Subpart CC Table A does not apply
   (1926.1400(c)(5)).
   Distances computed with 10 ft + 0.4 in × (kV − 50), rounded UP to the next inch:
   69 kV → 7.6 in → 10 ft 8 in · 115 kV → 26 in → 12 ft 2 in · 138 kV → 35.2 in → 13 ft 0 in ·
   230 kV → 72 in → 16 ft 0 in · 345 kV → 118 in → 19 ft 10 in.
   ========================================================================== */
COURSE.addModule({
  id: 'm7', num: 7, title: 'Power lines: the 10-foot rule and beyond', minutes: 25,
  build: 'Rise + Storyline',
  tagline: 'Ten feet is the floor, not the target.',
  hero: 'img_m7_hero',
  objectives: [
    'Identify overhead lines before setup and treat every line as energized until the utility confirms otherwise.',
    'Keep the whole machine, the load and anything you hold at least 10 ft from lines up to 50 kV, and farther for higher voltages.',
    'Respond to a line contact: stay on, keep everyone back, call the utility and 911.'
  ],
  citations: ['29 CFR 1926.416(a)(1)', '29 CFR 1926.416(a)(3)', 'OSHA Aerial Lifts fact sheet', 'OSHA Hazard Alert 3842 (scissor lifts)',
              '29 CFR 1926.600(a)(6) (related equipment rule, lines over 50 kV)', '29 CFR 1926.1400(c)(5) (Subpart CC excludes aerial lifts)'],
  jobAids: [{ title: 'Power-line clearance card', file: 'jobaids/power-line-clearance-card.html', pdf: 'jobaids/pdf/power-line-clearance-card.pdf',
              desc: 'Pocket card: voltage to minimum distance, the before-you-set-up check, and what to do if the machine contacts a line.' }],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: 'm7-l1', title: 'Decide first: the north line', minutes: 6, blocks: [
      { type: 'hero', kicker: 'Module 7 · Power lines', title: 'The 10-foot rule and beyond',
        text: `The line on River Road doesn't care how good an operator you are. Make a call first.`,
        media: 'img_m7_hero',
        narration: `Module seven. Power lines. There's a thirteen thousand volt line on River Road, about thirty feet off our north face. Before I explain anything, you make a call.`,
        sb: { visual: 'Full-bleed photo: overhead distribution lines on wooden poles along a road, equipment in the background.', search: 'overhead power lines utility pole road construction', build: 'Rise: Banner block with image overlay.' } },

      { type: 'quote', speaker: 'nina', mood: 'pushback',
        text: `If I set the boom closer to the road I can reach the whole corner without repositioning. Saves us an hour.`,
        narration: `If I set the boom closer to the road, I can reach the whole corner without repositioning. Saves us an hour.` },

      { type: 'scenario', id: 'm7-decide', title: 'Decide first: Nina\'s setup',
        intro: `North face, 7:20 a.m. Nina wants the boom closer to River Road. You're the MEWP supervisor on site.`,
        start: 'n0',
        narration: `You're Tasha. Nina wants to set up closer to River Road so the boom reaches the whole corner. The line is energized. What do you say?`,
        sb: { visual: 'Storyline: north lot illustration, boom lift, utility pole with three conductors; Nina and Vic avatars.', search: 'boom lift near power lines; utility pole', build: 'Storyline: 2-level branching, 3 endings on layers. Variable M7_Decide (good/ok/bad). Replay button.' },
        nodes: {
          n0: { speaker: 'nina',
            text: `“The line's thirty feet from the wall. Boom tip only has to come within about eight feet of it at the far end of the corner. We'll be careful.”`,
            choices: [
              { text: `No. We keep the whole machine and the glass at least 10 ft from that line. Let's find a setup that reaches without getting closer.`, next: 'n1', tone: 'good',
                fb: `Right call. Eight feet is inside the minimum for a line up to 50 kV. "Careful" isn't a distance.`, cite: 'OSHA Aerial Lifts fact sheet' },
              { text: `Okay, but put a spotter on it and go slow.`, next: 'n1b', tone: 'ok',
                fb: `A spotter helps you stay out. It doesn't make eight feet legal. The minimum still applies.` },
              { text: `Ask Vic. If he says the line's dead, go ahead.`, next: 'n1c', tone: 'bad',
                fb: `Vic is the electrical foreman, not the utility. Only the utility can tell you a line is de-energized and grounded.` }
            ] },
          n1: { speaker: 'vic',
            text: `Vic walks over. “That's 13.2 kV. Ten feet is the floor, not the target. Wind moves those wires, and the boom bounces when you stop.” Nina: “So how do I reach the corner?”`,
            choices: [
              { text: `Two setups: do the corner from the west end, then reposition. And call the utility about covering or de-energizing the line for Thursday.`, next: 'endgood', tone: 'good',
                fb: `Reposition beats reaching. The utility is the only one who can guard or de-energize the line.`, cite: '1926.416(a)(1)' },
              { text: `Swing the boom slowly and stop when the spotter yells.`, next: 'endok', tone: 'ok',
                fb: `Better than nothing, but you're planning to work near the edge of the zone. Plan the setup so you can't get there.` }
            ] },
          n1b: { speaker: 'vic',
            text: `Vic overhears. “A spotter is great. Eight feet is still eight feet. On a gusty day those conductors swing, and you won't see the arc coming.”`,
            choices: [
              { text: `Fair. We set up so the closest point of the machine stays at least 10 ft off, spotter included.`, next: 'endgood', tone: 'good',
                fb: `Good recovery. Distance first, spotter second.`, cite: 'OSHA Aerial Lifts fact sheet' },
              { text: `We'll take the chance. It's one corner.`, next: 'endbad', tone: 'bad',
                fb: `"One corner" is how contacts happen.` }
            ] },
          n1c: { speaker: 'vic',
            text: `Vic shakes his head. “I don't own that line. The utility does. Unless they tell us in writing it's de-energized and grounded, it's live.”`,
            choices: [
              { text: `Then we treat it as energized and stay at least 10 ft away. I'll call the utility today.`, next: 'endgood', tone: 'good',
                fb: `Right. Every line is energized until the utility confirms otherwise.`, cite: '1926.416(a)(3)' },
              { text: `It's probably fine. Those are just distribution lines.`, next: 'endbad', tone: 'bad',
                fb: `Distribution lines kill people every year. 13.2 kV doesn't need a direct hit to arc.` }
            ] },
          endgood: { end: true, outcome: 'good', title: 'Two setups, nobody near the line',
            text: `You lose about forty minutes to the extra setup. Nobody gets within the zone, and the utility comes Thursday to cover the line for the last bay. That's the trade every time.`, cite: '1926.416(a)(1)' },
          endok: { end: true, outcome: 'ok', title: 'Legal on paper, close in practice',
            text: `The spotter stops Nina twice at about 11 feet. Nobody got hurt, but the plan relied on catching mistakes. Set up so the machine can't reach the zone.`, cite: 'OSHA Aerial Lifts fact sheet' },
          endbad: { end: true, outcome: 'bad', title: 'Inside the zone',
            text: `A gust swings the conductors and the boom bounces as Nina stops. Nobody touched anything this time. Next time you won't get a warning. Replay it.`, cite: '1926.416(a)(1)' }
        } },

      { type: 'callout', variant: 'receipt', title: 'The receipt', cite: '1926.416(a)(1); OSHA Aerial Lifts fact sheet',
        body: `Nobody works close enough to contact a line unless it's de-energized and grounded or effectively guarded. OSHA's aerial lift guidance puts the floor at 10 ft for lines up to 50 kV.`,
        narration: `Here's the receipt. Nobody works close enough to contact a line unless it's de-energized and grounded, or effectively guarded. OSHA's guidance for aerial lifts puts the floor at ten feet for lines up to fifty thousand volts.` },

      { type: 'continue', label: 'How far is far enough' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm7-l2', title: 'Minimum approach distances', minutes: 10, blocks: [
      { type: 'text', heading: 'Find the line before you find the spot',
        body: [`Before setup, look up. Ask the GC or the utility what's overhead and what voltage it carries. Post signs and tell the crew.`,
               `Treat every line as energized until the utility tells you otherwise. <cite>1926.416(a)(3)</cite>`],
        narration: `Find the line before you pick the spot. Look up before you set up. Ask what's overhead and what voltage it carries. Post the signs and tell the crew. And treat every line as energized until the utility tells you otherwise.` },

      { type: 'table', title: 'Minimum distance from energized overhead lines',
        headers: ['Line voltage', 'Keep at least', 'How'],
        rows: [
          ['Up to 50 kV (most distribution, incl. our 13.2 kV)', '<b>10 ft</b>', 'OSHA aerial lift guidance'],
          ['69 kV', '10 ft 8 in', '10 ft + 0.4 in per kV over 50'],
          ['115 kV', '12 ft 2 in', '10 ft + 0.4 in per kV over 50'],
          ['138 kV', '13 ft 0 in', '10 ft + 0.4 in per kV over 50'],
          ['230 kV', '16 ft 0 in', '10 ft + 0.4 in per kV over 50'],
          ['345 kV', '19 ft 10 in', '10 ft + 0.4 in per kV over 50']
        ],
        note: `Over 50 kV uses the method in the related equipment rule <cite>1926.600(a)(6)</cite>, rounded up. Don't know the voltage? Get it from the utility in writing. Until then, stay farther away.`,
        narration: `Here's the table. Up to fifty thousand volts, which covers most distribution lines including ours, it's ten feet. Above that, add four tenths of an inch for every thousand volts over fifty. Don't know the voltage? Get it from the utility, in writing. Until you have it, stay farther away.`,
        sb: { visual: 'Simple table; first row highlighted.', search: 'n/a', build: 'Rise: Table block (or Text with table). Values computed 10 ft + 0.4 in × (kV − 50), rounded up to the next inch.' } },

      { type: 'labeled', src: 'assets/art/m7-clearance.svg',
        alt: 'Boom lift beside a utility pole with three conductors. A dashed zone extends 10 ft around the conductors; the platform stays 12 ft from the nearest conductor while a spotter on the ground watches and cones mark the area.',
        markers: [
          { x: 75, y: 4, title: 'The zone', body: `10 ft in every direction from the conductors: above, below and to the side. Nothing of yours goes in it.` },
          { x: 75, y: 18, title: 'Conductors', body: `Bare, energized, and they move. Wind and heat make lines sway and sag. Leave room for that.` },
          { x: 57, y: 38, title: 'The closest point', body: `Measure from the nearest part of the machine, the load or anything in your hands, not from the operator.` },
          { x: 51, y: 72, title: 'Spotter', body: `One job: watch the gap and stop you. Agreed signals before you go up.` },
          { x: 75, y: 52, title: 'Signs and voltage', body: `Know the voltage before setup. Post signs. Tell everyone who works near it. <cite>1926.416(a)(3)</cite>` }
        ],
        narration: `Tap each marker. The zone goes all the way around the conductors. You measure from the closest point of anything you're running or holding. And the spotter has one job: watch that gap.`,
        sb: { visual: 'Custom SVG assets/art/m7-clearance.svg with 5 markers.', search: 'boom lift near power lines diagram', build: 'Rise: Labeled graphic, 5 markers. Storyline alt: hotspots with hover layers.' } },

      { type: 'cards', title: 'Myth or field truth?', mode: 'myth',
        cards: [
          { front: `"The platform has rubber tires, so we're grounded out."`, back: `Tires don't protect you. Current takes the path through the machine and anyone touching it.`, verdict: 'myth' },
          { front: `"It's only the boom tip that matters."`, back: `The whole machine counts: boom, platform, load, the aluminum mullion you're holding. Measure from the closest one.`, verdict: 'myth' },
          { front: `"Lines move, so leave more than the minimum."`, back: `Yes. Wind, heat and the boom's own bounce close the gap. Plan your setup with room to spare.`, verdict: 'truth' },
          { front: `"Those covers on the line mean it's insulated."`, back: `Line hose and covers are only protection when the utility installed them for your work. Treat it as bare.`, verdict: 'myth', cite: '1926.416(a)(1)' }
        ],
        narration: `Four things you'll hear on site. Flip each one. Myth, or field truth?`,
        sb: { visual: 'Four flip cards with myth/truth stamps.', search: 'n/a', build: 'Rise: Flashcards, 4 cards.' } },

      { type: 'sort', id: 'm7-sort-setups', title: 'Safe setup or not?',
        prompt: `Our line is 13.2 kV. Sort each setup.`,
        buckets: [{ id: 'ok', label: 'Good to go', hint: 'Everything stays 10 ft or more away' }, { id: 'no', label: 'Stop and re-plan', hint: 'Something gets too close' }],
        items: [
          { text: `Boom tip stays 14 ft from the nearest conductor, spotter on the ground with agreed signals`, bucket: 'ok', fb: `Distance plus a spotter. That's the plan.` },
          { text: `Platform 11 ft away, but Nina raises a 12-ft aluminum mullion toward the line`, bucket: 'no', fb: `The mullion counts. Its tip is now well inside 10 ft.` },
          { text: `Scissor lift driven under the line with 9 ft between the guardrail and the wires`, bucket: 'no', fb: `Scissor lifts count too. Nine feet is inside the minimum.` },
          { text: `Utility confirms in writing the line is de-energized and grounded for Thursday's work`, bucket: 'ok', fb: `De-energized and grounded by the utility is the best fix there is.` },
          { text: `Lift 12 ft away on a gusty afternoon, lines visibly swinging`, bucket: 'no', fb: `The gap is moving. Stop until the wind drops or move farther away.` },
          { text: `Vic says he "doesn't think" the line is hot anymore`, bucket: 'no', fb: `Only the utility can say that, in writing.` }
        ],
        narration: `Sort these. Good to go, or stop and re-plan. Watch for the things that get close besides the platform.`,
        sb: { visual: 'Six setup cards, two buckets with check and stop icons.', search: 'boom lift power line', build: 'Storyline: drag-and-drop, 6 items, 2 drop zones, per-item feedback layer. Rise alt: Sorting activity.' } },

      { type: 'callout', variant: 'field-check', title: 'Field check', input: true,
        body: `Picture your current job. Where is the nearest overhead line to a spot where a lift might set up? Do you know its voltage? Write it down.`,
        narration: `Picture your current job. Where's the nearest overhead line to anywhere a lift might set up? Do you actually know its voltage? Write it down.` },

      { type: 'continue', label: 'If it happens anyway' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm7-l3', title: 'If contact happens', minutes: 9, blocks: [
      { type: 'quote', speaker: 'vic', mood: 'serious',
        text: `If that boom ever touches the line, the machine and the ground around it are energized. The first person who runs to help is the next one down.`,
        narration: `If that boom ever touches the line, the machine and the ground around it are energized. The first person who runs over to help is the next one down.` },

      { type: 'process', title: 'If the machine contacts a line',
        steps: [
          { title: 'Stay on', body: `If you're on the platform, stay there. Don't touch anything metal, and don't try to climb down.` },
          { title: 'Keep everyone back', body: `Yell it. Nobody touches the machine or anyone on it. The ground around it may be energized too.` },
          { title: 'Call the utility and 911', body: `Only the utility can de-energize the line. Tell them the pole or location and that a machine is in contact.` },
          { title: 'Wait for the all-clear', body: `Stay put until the utility confirms the line is de-energized. A line can re-energize on its own.` },
          { title: 'Only if fire forces you off', body: `Jump clear, feet together, never touching the machine and the ground at once. Shuffle away in small steps. (Utility guidance.)` }
        ],
        narration: `If the machine contacts a line. One: if you're on the platform, stay there. Two: keep everyone back, and nobody touches the machine. Three: call the utility and nine one one. Four: wait until the utility says it's dead. Five: only if fire forces you off, jump clear with your feet together and shuffle away.`,
        sb: { visual: 'Five steps with icons: person on platform, stop hand, phone, clock, jump.', search: 'electrical safety icons', build: 'Rise: Process block, 5 steps. Step 5 labeled as utility guidance (not an OSHA rule).' } },

      { type: 'callout', variant: 'warning', title: 'Never run in to help',
        body: `The instinct is to grab them. Don't. Keep yourself and everyone else back until the utility says the line is dead.`,
        narration: `Your instinct will be to grab them. Don't. Keep yourself and everybody else back until the utility says the line is dead.` },

      { type: 'video', media: 'vid_m7',
        caption: `Aerial lifts and overhead power lines.`,
        watchFor: `Watch how close "close" looks from the platform, and how much of the machine besides the platform can reach the line.`,
        narration: `Watch this one. Notice how close close really looks from the platform, and how many parts of the machine besides the platform can reach a line.`,
        sb: { visual: 'Embedded YouTube video with poster.', search: 'n/a (web video)', build: 'Rise: Multimedia > Embed. Storyline alt: Web Object.' } },

      { type: 'mcq', id: 'm7-contact-mcq',
        question: `Ray's boom brushes the River Road line. He's on the platform, unhurt. Dee runs toward the ground controls. What do you yell?`,
        options: [
          { text: `"Dee, stop! Nobody touches the machine. Ray, stay where you are." Then call the utility and 911.`, correct: true, fb: `Right. Keep everyone back and Ray on the platform until the utility de-energizes the line.` },
          { text: `"Dee, lower him with the ground controls!"`, correct: false, fb: `Touching the ground controls puts Dee in the current's path.` },
          { text: `"Ray, climb down the boom!"`, correct: false, fb: `Climbing down means touching the machine and the ground. Stay on.` }
        ],
        explain: `Stay on, keep others back, call the utility. No one touches an energized machine.`, cite: '1926.416(a)(1)',
        narration: `Ray's boom brushes the line. He's on the platform, unhurt. Dee runs toward the ground controls. What do you yell?` },

      { type: 'checklist', id: 'm7-presetup', title: 'Before you set up near a line',
        items: [
          'Look up and walk the whole swing and reach area',
          'Get the voltage from the utility or the GC, in writing if over 50 kV',
          'Mark a 10 ft line (more for higher voltage) on the ground or with cones',
          'Plan the setup so the machine and load can\'t reach the zone',
          'Assign a spotter with agreed signals',
          'Check the wind: lines and booms both move',
          'Call the utility early if you need the line covered or de-energized'
        ],
        narration: `Here's the check I run before any lift sets up near a line. Seven items. It takes five minutes.` },

      { type: 'download', title: 'Power-line clearance card',
        desc: `Pocket card: voltage to minimum distance, the before-you-set-up check, and what to do if contact happens.`,
        file: 'jobaids/power-line-clearance-card.html', pdf: 'jobaids/pdf/power-line-clearance-card.pdf',
        narration: `Here's the pocket card. Distances by voltage on one side, what to do if contact happens on the other.` },

      { type: 'callout', variant: 'monday', title: 'Monday',
        body: `Walk every lift location on your job and look up. Mark any line within reach of a boom, find out its voltage, and put the card in each lift's manual box.`,
        narration: `Here's your Monday. Walk every place a lift works on your job and look up. Mark any line a boom could reach, find out the voltage, and put this card in each lift's manual box.` }
    ] }
  ],

  kc: { title: 'Knowledge check: power lines', questions: [
    { question: `The line along River Road is 13.2 kV. What's the minimum distance between it and any part of the boom lift, the load or tools?`,
      options: [
        { text: `10 ft`, correct: true, fb: `Right. 10 ft for lines up to 50 kV.` },
        { text: `6 ft`, correct: false, fb: `Too close. The floor is 10 ft.` },
        { text: `3 ft, if a spotter is watching`, correct: false, fb: `A spotter doesn't shrink the distance.` }
      ],
      explain: `Treat lines as energized and stay at least 10 ft away (lines up to 50 kV).`, cite: 'OSHA Aerial Lifts fact sheet; 1926.416(a)(1)' },
    { question: `A transmission line is rated 115 kV. Using 10 ft plus 0.4 in per kV over 50 kV, what is the minimum distance?`,
      options: [
        { text: `About 12 ft 2 in`, correct: true, fb: `Right: 65 × 0.4 in = 26 in, plus 10 ft.` },
        { text: `10 ft`, correct: false, fb: `10 ft is for lines up to 50 kV.` },
        { text: `About 15 ft`, correct: false, fb: `Check the math: 65 kV over × 0.4 in = 26 in.` }
      ],
      explain: `10 ft + 0.4 in × (115 − 50) = 10 ft + 26 in = 12 ft 2 in.`, cite: '1926.600(a)(6)' },
    { question: `Who can tell you an overhead line is safe to work near because it's de-energized?`,
      options: [
        { text: `The utility that owns the line, after it's de-energized and grounded`, correct: true, fb: `Yes. Get it confirmed.` },
        { text: `The electrical foreman on site`, correct: false, fb: `Vic doesn't own the line. The utility does.` },
        { text: `Anyone, if the line isn't humming`, correct: false, fb: `Silent lines can be fully energized.` }
      ],
      explain: `Treat every line as energized until the utility confirms it's de-energized and grounded.`, cite: '1926.416(a)(1)' },
    { question: `A boom contacts a line. The operator on the platform is unhurt. What should the operator do?`,
      options: [
        { text: `Stay on the platform, warn others away and wait for the utility to de-energize the line`, correct: true, fb: `Right. Stay on, keep everyone back.` },
        { text: `Climb down the boom as fast as possible`, correct: false, fb: `That puts the operator in the current's path.` },
        { text: `Have a coworker run the ground controls to lower the platform`, correct: false, fb: `That coworker would be touching an energized machine.` }
      ],
      explain: `Nobody touches an energized machine. Stay on unless fire forces an exit.`, cite: '1926.416(a)(1)' }
  ] }
});
