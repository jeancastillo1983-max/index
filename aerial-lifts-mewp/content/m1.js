/* ==========================================================================
   Module 1 — How MEWPs hurt people (25 min · Rise + Storyline)
   The four killers: tip-over, falls/ejection (incl. catapult), crushing/entrapment, electrocution.
   Thread start: Ray clips to the building steel from the boom basket.
   ========================================================================== */
COURSE.addModule({
  id: 'm1', num: 1, title: 'How MEWPs hurt people', minutes: 25,
  build: 'Rise + Storyline',
  tagline: 'Four ways it goes wrong. Four things you can check before you go up.',
  hero: 'img_m1_hero',
  objectives: [
    'Name the four main ways MEWP incidents hurt people: tip-over, falls and ejection, crushing and entrapment, and electrocution.',
    'Match a real-world situation to the hazard behind it and to the control that prevents it.',
    'Explain the catapult effect and why a boom-lift lanyard goes to the platform anchor, never to the building.'
  ],
  citations: ['1926.453(b)(2)(iii)', '1926.453(b)(2)(iv)', '1926.453(b)(2)(v)', '1926.453(b)(2)(vi)', '1926.453(b)(2)(vii)', '1926.451(g)(1)', '1926.416(a)(1)', '1926.502(d)', 'OSHA Hazard Alert 3842', 'NIOSH, Aerial lift deaths 2011–2014'],
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm1-l1', title: 'Decide first: four calls before lunch', minutes: 8, blocks: [
      { type: 'hero', kicker: 'Module 1 · How MEWPs hurt people', title: 'Four calls before lunch',
        text: `Before I tell you anything, make four calls I had to make on one Riverside morning. Quick. Like the real thing.`,
        media: 'img_m1_hero',
        narration: `Module one. Before I tell you anything, make four calls I had to make on one Riverside morning. Go with your gut. That's what you'd have on site.`,
        sb: { visual: 'Full-bleed photo of boom and scissor lifts working on a building.', search: 'boom lift scissor lift construction site', build: 'Rise banner block.' } },

      { type: 'scenario', id: 'm1-four-calls', title: 'Four calls before lunch',
        intro: `Riverside, a Tuesday. You're supervising the lifts. Four things land on you before 11:00.`,
        start: 'c1',
        nodes: {
          c1: { speaker: 'dee',
            text: `7:20, atrium. Dee is 18 ft up in the scissor. "The next hanger run is over there. Can I just drive over the cords and that pile of drywall scraps? It's faster than coming down."`,
            choices: [
              { text: `"Come down, clear the path, then move it."`, next: 'c2', tone: 'good',
                fb: `Right. An elevated scissor rolling a wheel over debris can rock enough to tip. Clear the path, travel low, and follow the manufacturer's elevated-drive limits.`, cite: 'OSHA 3842; 1926.452(w)(6)(i)' },
              { text: `"Go slow and you'll be fine."`, next: 'c2', tone: 'bad',
                fb: `Slow doesn't fix a wheel dropping off a drywall pile at 18 ft. Riding rules need a surface free of pits, holes and obstructions. That's a <b>tip-over</b> setup.`, cite: '1926.452(w)(6)(i)' },
              { text: `"Have someone kick the cords out of the way while you drive."`, next: 'c2', tone: 'ok',
                fb: `Better, but now a ground worker is beside a moving lift and the drywall is still there. Lower, clear, then travel.`, cite: 'OSHA 3842' }
            ] },
          c2: { speaker: 'ray',
            text: `8:05, north face. Ray is in the boom basket at the curtain-wall anchor clips. His lanyard is hooked around the spandrel beam. "Stronger than that little ring, Tasha."`,
            choices: [
              { text: `"Clip back to the platform anchor before you do anything else."`, next: 'c3', tone: 'good',
                fb: `Right. Belting off to an adjacent structure is prohibited. If the boom moves, drops or the machine gets hit, he's tied to a building that doesn't move with him.`, cite: '1926.453(b)(2)(iii)' },
              { text: `"Fine, as long as the beam is rated for 5,000 lb."`, next: 'c3', tone: 'bad',
                fb: `Strength isn't the problem. The lift and the building move separately. That's a <b>fall and ejection</b> setup: he can be pulled out of the basket or left hanging off the steel.`, cite: '1926.453(b)(2)(iii)' },
              { text: `"Leave it. He's been doing this 28 years."`, next: 'c3', tone: 'bad',
                fb: `Twenty-eight years doesn't change what happens if the basket moves away from that beam. Say it now.`, cite: '1926.453(b)(2)(iii)' }
            ] },
          c3: { speaker: 'nina',
            text: `9:40, main entry. Nina's operator is raising the 45-ft boom under the entry canopy steel, looking down at the glass rack, back to the canopy.`,
            choices: [
              { text: `"Stop. Look up first. Approach the steel slowly, facing it, with a spotter."`, next: 'c4', tone: 'good',
                fb: `Right. Raising blind toward overhead steel can pin the operator against the controls. Face the direction of travel, go slow near structures, use a spotter.`, cite: 'OSHA 3842; ANSI/SAIA A92.22' },
              { text: `"The machine has sensors. It'll stop by itself."`, next: 'c4', tone: 'bad',
                fb: `Not every machine has secondary guarding, and none of it replaces looking up. That's a <b>crushing and entrapment</b> setup.`, cite: 'ANSI/SAIA A92.22' },
              { text: `"Have her stop at the canopy height and go up from there by feel."`, next: 'c4', tone: 'ok',
                fb: `Stopping is good. "By feel" isn't. Face the steel, feather the controls, and have someone on the ground watching the gap.`, cite: 'OSHA 3842' }
            ] },
          c4: { speaker: 'vic',
            text: `10:50, north lot. Vic radios: "Your boom is swinging toward the River Road line. That's 13.2 kV. How close are they?" The operator guesses "plenty."`,
            choices: [
              { text: `"Stop all movement. Get a spotter on it. Keep the whole machine and load at least 10 feet away, or relocate."`, next: 'end', tone: 'good',
                fb: `Right. Treat every line as energized. At least 10 ft from lines up to 50 kV, more for higher voltage, unless the utility de-energizes or guards it.`, cite: '1926.416(a)(1); OSHA Aerial Lifts fact sheet' },
              { text: `"It's insulated wire. Just don't touch it."`, next: 'end', tone: 'bad',
                fb: `Overhead line covering isn't rated insulation. Treat every line as energized. That's an <b>electrocution</b> setup.`, cite: '1926.416(a)(1)' },
              { text: `"Keep the basket away from it. The boom doesn't matter."`, next: 'end', tone: 'bad',
                fb: `Any part of the machine, the load, or a tool can make contact. The whole MEWP stays at least 10 ft away.`, cite: '1926.416(a)(1); OSHA 3842' }
            ] },
          end: { end: true, outcome: 'good', title: 'Four calls, four killers',
            text: `Dee's drive was a tip-over. Ray's beam was a fall and ejection. The canopy was a crush. The line was electrocution. Those four cover most of the deaths. The rest of this course is how you stop each one.`,
            cite: 'NIOSH, Aerial lift deaths 2011–2014' }
        },
        narration: `You're supervising the lifts on a Tuesday. Four things land on you before eleven. Make each call.`,
        sb: { visual: 'Four scene cards: atrium scissor over debris, Ray in the boom basket clipped to the spandrel beam, boom rising under the canopy steel, boom swinging toward the River Road line. Character avatar on each card.', search: 'scissor lift atrium; boom lift curtain wall; power lines boom lift', build: 'Storyline: 4 decision slides + 1 end slide. Choices branch to the next call regardless of answer; feedback layer per choice (tone colour). Variable M1_Good counts good calls; end slide shows "x of 4" and names the four killers.' } },

      { type: 'callout', variant: 'note', title: 'Notice what all four had in common',
        body: `Nobody was a bad operator. Every call was about something <b>around</b> the machine: ground, an anchor point, overhead steel, a wire. That's where you look first.`,
        narration: `Notice what those four had in common. Nobody was a bad operator. Every call was about something around the machine. The ground, an anchor point, overhead steel, a wire. That's where you look first.` },

      { type: 'callout', variant: 'field-check', title: 'Field check', input: true,
        body: `Which of the four would you most likely have let ride on your own job? Jot down why. Nobody sees this but you.`,
        narration: `Which of those four would you most likely have let ride on your own job? Jot down why. Nobody sees this but you.` }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm1-l2', title: 'The four killers', minutes: 10, blocks: [
      { type: 'labeled', src: 'assets/art/m1-four-hazards.svg',
        alt: 'Four panels: a boom lift tipping on a slope with a wheel sunk in soft fill; a boom whipping as a wheel drops into a pothole while the worker stays clipped to the platform; a scissor lift rising toward a duct and sprinkler main; a boom lift inside the danger zone of an overhead power line.',
        markers: [
          { x: 25, y: 18, title: '1 · Tip-over', body: `Soft ground, a slope past the rating, a curb or hole, wind, overload, driving elevated over junk. <b>Control:</b> firm, level ground, mats, stay inside the ratings, travel low.` },
          { x: 75, y: 18, title: '2 · Falls and ejection', body: `Leaning out, climbing rails, an open gate, or getting thrown when the boom whips. <b>Control:</b> guardrails, feet on the floor, harness and lanyard to the platform anchor on booms.` },
          { x: 25, y: 68, title: '3 · Crushing and entrapment', body: `Pinned between the rail and a duct, beam or canopy, or caught by the machine on the ground. <b>Control:</b> look up, go slow near structures, spotter, keep people out of the stack.` },
          { x: 75, y: 68, title: '4 · Electrocution', body: `The boom, the load or a tool gets too close to an energized line. <b>Control:</b> treat every line as live, at least 10 ft from lines up to 50 kV, more above.` }
        ],
        narration: `Here they are, the four killers. Tip-over. Falls and ejection. Crushing and entrapment. Electrocution. Tap each one. Notice that every hazard comes with a control you can actually do.`,
        sb: { visual: 'Four-panel flat illustration assets/art/m1-four-hazards.svg (1600×900), numbered 1–4, no text.', search: 'n/a (custom illustration)', build: 'Rise: Labeled graphic, 4 markers. Storyline: 4 hotspots with layers.' } },

      { type: 'text', heading: 'Where the deaths come from',
        body: [`Between 2011 and 2014, 87 workers died on aerial and scissor lifts. 48 of them fell. The rest were mostly tip-overs, crushing and electrocution.`,
               `Same four, every year. The fixes are known, and most of them take minutes. <cite>NIOSH, aerial lift deaths 2011–2014</cite>`],
        narration: `Between twenty eleven and twenty fourteen, eighty-seven workers died on aerial and scissor lifts. Forty-eight of them fell. Most of the rest were tip-overs, crushing and electrocution. Same four, every year. And the fixes are known. Most take minutes.` },

      { type: 'sort', id: 'm1-sort-killers', title: 'Which killer is it?',
        prompt: `Each card is a composite of a real kind of incident. Tap a card, then tap the hazard behind it.`,
        buckets: [
          { id: 'tip', label: 'Tip-over', hint: 'Ground, slope, wind, load' },
          { id: 'fall', label: 'Fall or ejection', hint: 'Out of the platform' },
          { id: 'crush', label: 'Crush or entrapment', hint: 'Pinned or caught' },
          { id: 'elec', label: 'Electrocution', hint: 'Lines and voltage' }
        ],
        items: [
          { text: `A boom is set up with one wheel on fresh fill behind a new curb. The fill gives as the platform swings out.`, bucket: 'tip',
            fb: `Soft ground under a loaded wheel. Mats or a different spot, decided before anyone goes up.`, cite: '1926.453(b)(2)(vii)' },
          { text: `A scissor is raised outdoors in gusty wind with a sheet of plywood leaning on the rails.`, bucket: 'tip',
            fb: `Wind plus a sail. Outdoor scissors are generally limited to wind below 28 mph, and the manufacturer's rating rules.`, cite: 'OSHA 3842' },
          { text: `Three workers, a glass unit and a crate of anchors go up on one boom platform "just this once."`, bucket: 'tip',
            fb: `Over capacity. Manufacturer load limits can't be exceeded: people plus tools plus materials.`, cite: '1926.453(b)(2)(vi)' },
          { text: `An occupant steps onto the scissor's midrail to reach a hanger rod.`, bucket: 'fall',
            fb: `Standing on the rail puts the top rail below your knees. Feet on the deck. Reposition the lift instead.`, cite: 'OSHA 3842; 1926.451(g)(1)' },
          { text: `A boom's wheel drops into a pothole while the basket is high. The occupant, not tied off, is thrown over the rail.`, bucket: 'fall',
            fb: `That's the catapult effect. A harness and short lanyard to the platform anchor keeps you in the basket.`, cite: '1926.453(b)(2)(v)' },
          { text: `A worker unclips "for a second" to reach further out over the rail.`, bucket: 'fall',
            fb: `Stand firmly on the floor, stay clipped. If you can't reach, move the platform.`, cite: '1926.453(b)(2)(iv)' },
          { text: `Raising a scissor under a duct, the operator's chest ends up pinned between the rail and the duct.`, bucket: 'crush',
            fb: `Overhead entrapment. Look up before you go up, slow down near structure, keep your body clear of the rail line.`, cite: 'ANSI/SAIA A92.22' },
          { text: `A laborer steps into the scissor stack to grab a dropped tool while the platform comes down.`, bucket: 'crush',
            fb: `Nobody inside the machine's footprint while it moves. Stop, lower to the bottom, then retrieve.`, cite: 'OSHA 3842' },
          { text: `A boom operator watching the glass unit swings the basket toward the River Road line.`, bucket: 'elec',
            fb: `Treat every line as energized and keep the whole machine at least 10 ft away (up to 50 kV). Spotter on the line.`, cite: '1926.416(a)(1)' },
          { text: `A worker on a scissor outside raises a 20-ft length of conduit upright under an overhead line.`, bucket: 'elec',
            fb: `Tools and materials count. A long conductive piece can reach the line even when the platform can't.`, cite: '1926.416(a)(1); OSHA 3842' }
        ],
        sb: { visual: 'Ten incident cards (short text, small icon); four labeled bins with the m1-four-hazards panel thumbnails.', search: 'aerial lift accident icons', build: 'Storyline drag-and-drop: 10 drag items, 4 drop targets, per-item feedback layer; Submit enables when all are placed. Variable M1_SortScore.' } },

      { type: 'cards', mode: 'myth', title: 'Myth or field truth?',
        cards: [
          { front: `"Tie off to the steel. It's stronger than the basket anchor."`, verdict: 'myth',
            back: `The building doesn't move with the lift. If the boom moves or drops, you're pulled out or left hanging off the beam. Platform anchor only.`, cite: '1926.453(b)(2)(iii)' },
          { front: `"On a scissor lift, the guardrails are your fall protection."`, verdict: 'truth',
            back: `OSHA treats scissors as mobile scaffolds: complete guardrails do the job. Gate closed, feet on the deck. Use an anchor too if the manufacturer or site rules call for it.`, cite: '1926.451(g)(1)' },
          { front: `"A body belt is fine in a boom basket."`, verdict: 'myth',
            back: `Body belts aren't allowed for fall arrest. Our rule: full-body harness with the lanyard to the platform anchor.`, cite: '1926.502(d); 1926.453(b)(2)(v)' },
          { front: `"Tip-overs happen on rough terrain, not on a job like ours."`, verdict: 'myth',
            back: `Soft fill at a curb, a sloped lot, a hole in a slab, wind on a panel, or an overload will tip a machine anywhere.`, cite: '1926.453(b)(2)(vii)' },
          { front: `"Lines with that black coating are insulated."`, verdict: 'myth',
            back: `Treat all overhead lines as energized. Covering on a line is weather protection, not insulation you can touch.`, cite: '1926.416(a)(1)' },
          { front: `"Wind only matters on the big booms."`, verdict: 'myth',
            back: `A scissor raised over 39 ft in high gusts blew over. Check the machine's wind rating before you raise it.`, cite: 'OSHA 3842' }
        ],
        narration: `You've heard all of these on a jobsite. Some of them you've probably said. Call each one before you flip it.`,
        sb: { visual: 'Six flip cards. Front: quote in big condensed type. Back: MYTH (red) or FIELD TRUTH (green) stamp plus 1–2 lines.', search: 'construction worker talking', build: 'Rise: Flashcards block (6 cards). Storyline: card states Normal/Flipped.' } },

      { type: 'video', media: 'vid_m1', caption: 'How aerial-lift incidents happen.',
        watchFor: `Count how many of the four killers show up, and what the operator could have checked from the ground.`,
        narration: `Watch this one for the moment it could have been stopped. Count how many of the four killers you see.`,
        sb: { build: 'Rise: Multimedia › Embed (YouTube). Storyline: Web object or linked video.' } },

      { type: 'mcq', id: 'm1-q-common',
        question: `Which question, asked before anyone goes up, prevents the most of these four?`,
        options: [
          { text: `"Has everyone run this kind of lift before?"`, correct: false, fb: `Experience helps, but every one of Tuesday's calls involved an experienced hand.` },
          { text: `"What's under it, over it and next to it, and is any of that going to change today?"`, correct: true, fb: `Right. Ground, overhead and power lines are where all four start.` },
          { text: `"Is the battery charged?"`, correct: false, fb: `Worth checking, but a dead battery strands you. It doesn't tip you over.` }
        ],
        explain: `Tip-overs start under the machine, crushing starts over it, electrocution starts next to it, and falls start when the platform meets any of those. That's why ANSI/SAIA A92.22 puts a workplace risk assessment before use.`,
        cite: 'ANSI/SAIA A92.22',
        narration: `Quick one. Which question prevents the most of these four?`,
        sb: { build: 'Storyline: pick-one, feedback layers. Rise: Knowledge Check.' } }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm1-l3', title: 'Catapult, ejection and Ray\'s beam', minutes: 7, blocks: [
      { type: 'dialogue', title: 'Ray and the spandrel beam',
        lines: [
          { speaker: 'tasha', text: `Ray, your hook's on the beam again.` },
          { speaker: 'ray', text: `That beam'll hold a truck. That little ring on the floor? I don't know.` },
          { speaker: 'tasha', text: `The beam holds. The question is what happens when the basket moves and the beam doesn't.` },
          { speaker: 'ray', text: `The basket isn't going anywhere. I'm parked.` },
          { speaker: 'tasha', text: `Nina's truck backs in under you at ten. Humor me. Clip to the ring.` }
        ],
        narration: `Ray, your hook's on the beam again. That beam'll hold a truck. That little ring on the floor? I don't know. The beam holds. The question is what happens when the basket moves and the beam doesn't. The basket isn't going anywhere. I'm parked. Nina's truck backs in under you at ten. Humor me. Clip to the ring.`,
        sb: { visual: 'Character dialogue: Tasha (ground, radio) and Ray (in the boom basket) avatars, chat bubbles.', search: 'boom lift worker harness lanyard', build: 'Storyline dialogue slide, click-to-advance; Rise: scenario block conversation.' } },

      { type: 'text', heading: 'The catapult effect',
        body: [`A boom is a long lever. When a wheel drops into a hole, hits a curb, or something bumps the chassis, the tip whips. The higher and further out you are, the harder it whips.`,
               `An unclipped occupant gets thrown over the rail. Someone clipped to a building beam gets yanked out of a basket that moved away.`],
        narration: `Here's the physics. A boom is a long lever. When a wheel drops into a hole, hits a curb, or something bumps the chassis, the tip whips. The higher and further out you are, the harder it whips. If you're not clipped in, it throws you over the rail. If you're clipped to a building beam, the basket moves away and you get yanked out of it.` },

      { type: 'process', title: 'Tie-off on a boom lift, every time',
        steps: [
          { title: 'Full-body harness', body: `Fitted snug, dorsal D-ring between the shoulder blades. Body belts don't go on a boom for fall arrest.` },
          { title: 'Short lanyard', body: `As short as the work allows, so you stay inside the basket. Check the manufacturer's spec for that anchor.` },
          { title: 'Platform anchor only', body: `Clip to the anchor point the manufacturer put on the platform. Never the rail, the boom outside the basket, or the building.` },
          { title: 'Feet on the floor', body: `No sitting or standing on the rails, no buckets, planks or ladders to gain height. Move the platform instead.` }
        ],
        narration: `Four things, every time you step into a boom basket. Full-body harness, fitted. A short lanyard, so you stay inside. Clip to the anchor the manufacturer put on the platform, never the rail and never the building. And keep your feet on the floor.`,
        sb: { visual: 'Four-step strip: harness fit, short lanyard, platform anchor close-up, feet on floor.', search: 'boom lift harness lanyard anchor point', build: 'Rise: Process block, 4 steps.' } },

      { type: 'callout', variant: 'receipt', title: 'The receipts', cite: '1926.453(b)(2)(iii)–(v); 1926.502(d)',
        body: `No belting off to an adjacent pole, structure or equipment. Stand firmly on the floor of the basket. Lanyard attached to the boom or basket. Since 1998 a body belt can't be part of a fall arrest system.`,
        narration: `The receipts. No belting off to an adjacent pole, structure or equipment. Stand firmly on the floor of the basket. Lanyard attached to the boom or basket. And since nineteen ninety-eight, a body belt can't be part of a fall arrest system.` },

      { type: 'mcq', id: 'm1-q-catapult',
        question: `Nina's truck backs into the boom's tire with Ray at 35 ft. Which setup keeps Ray in the basket?`,
        options: [
          { text: `Harness, short lanyard, clipped to the platform anchor`, correct: true, fb: `Right. He moves with the basket, and the short lanyard keeps him inside it.` },
          { text: `Harness, lanyard around the spandrel beam`, correct: false, fb: `The basket whips away from the beam. He's yanked out and left hanging off the building.` },
          { text: `Gripping the top rail with both hands`, correct: false, fb: `Nobody out-grips a whipping boom. Clip in.` }
        ],
        explain: `A boom whips when the chassis is jolted. Tie-off to the platform anchor keeps you moving with the basket. Tie-off to adjacent structures is prohibited.`,
        cite: '1926.453(b)(2)(iii); 1926.453(b)(2)(v)',
        narration: `Back to Ray. Nina's truck backs into the boom's tire. Which setup keeps him in the basket?`,
        sb: { build: 'Storyline: pick-one with an animation layer of the boom whip for each choice. Rise: Knowledge Check.' } },

      { type: 'reflect', id: 'm1-gut-tieoff',
        prompt: `Gut check: where do people on your job actually clip in when they're in a boom basket? Be honest.`,
        placeholder: `Only you see this. What you've seen, who, how often.`,
        narration: `Gut check. Only you will see this. Where do people on your job actually clip in when they're in a boom basket?`,
        sb: { build: 'Storyline text-entry (variable Gut_M1), ungraded.' } },

      { type: 'checklist', id: 'm1-four-questions', title: 'Four questions before you go up',
        items: [
          `<b>Check it:</b> did this machine pass its walkaround and function test today, ground and platform controls?`,
          `<b>Under it:</b> will the ground hold it, is it level enough for the rating, and is anything going to drive into it?`,
          `<b>Over and next to it:</b> what steel, ducts or canopies am I raising toward, and how far is the nearest power line, really?`,
          `<b>Getting down:</b> if it quits up there, who brings us down, from where, and how fast?`
        ],
        narration: `Here's your Monday tool. Four questions before you go up. Check it. Under it. Over and next to it. Getting down. If you can't answer one of them, you're not going up yet.`,
        sb: { visual: 'Pocket checklist with four tick boxes.', search: 'checklist clipboard construction', build: 'Rise: Checklist (Text + checkboxes via Storyline embed) or printable PDF.' } },

      { type: 'callout', variant: 'monday', title: 'Monday',
        body: `Before your first lift goes up, ask the four questions out loud with whoever's in the basket. Watch where they clip in. If it's not the platform anchor, fix it before they leave the ground.`,
        narration: `Monday. Before your first lift goes up, ask the four questions out loud with whoever's going in the basket. Then watch where they clip in. If it's not the platform anchor, fix it before they leave the ground.` }
    ] }
  ],

  kc: { title: 'Knowledge check: Module 1', questions: [
    { question: `Ray's lanyard is hooked to a spandrel beam while he works from the boom basket. What's wrong with that?`,
      options: [
        { text: `Nothing, if the beam can hold 5,000 lb.`, correct: false, fb: `Strength isn't the issue. The building doesn't move with the basket.` },
        { text: `Belting off to an adjacent structure is prohibited. He clips to the platform anchor.`, correct: true, fb: `Right. If the lift moves or drops, he's pulled out or left hanging.` },
        { text: `It's fine as long as the lift is parked with the brakes set.`, correct: false, fb: `Parked lifts still get bumped, settle and drift. The rule has no exception for parked.` }
      ],
      explain: `Belting off to an adjacent pole, structure or equipment while working from an aerial lift is not permitted. Attach the lanyard to the boom or basket at the manufacturer's anchor.`, cite: '1926.453(b)(2)(iii)' },
    { question: `What is the "catapult effect" on a boom lift?`,
      options: [
        { text: `The boom tip whips when the chassis is jolted, and can throw an occupant out of the basket.`, correct: true, fb: `Right. Harness, short lanyard, platform anchor.` },
        { text: `The platform drops suddenly when hydraulic pressure is lost.`, correct: false, fb: `That's a mechanical failure, not the catapult effect.` },
        { text: `The machine rolls downhill when the brakes aren't set.`, correct: false, fb: `That's a runaway or tip-over hazard, not catapult.` }
      ],
      explain: `A wheel dropping into a hole, hitting a curb, or a vehicle striking the chassis makes the boom whip. A short lanyard to the platform anchor keeps the occupant inside.`, cite: '1926.453(b)(2)(v)' },
    { question: `On a scissor lift with complete guardrails and the gate closed, what is the fall protection?`,
      options: [
        { text: `The guardrails, with your feet on the deck.`, correct: true, fb: `Right. OSHA treats scissors as mobile scaffolds; guardrails do the job.` },
        { text: `A body belt tied to the top rail.`, correct: false, fb: `Body belts aren't for fall arrest, and the top rail isn't an anchor.` },
        { text: `None is needed under 20 ft.`, correct: false, fb: `Scaffold fall protection applies above 10 ft. Guardrails are how a scissor meets it.` }
      ],
      explain: `Scissor lifts are covered as mobile scaffolds. Employees more than 10 ft up are protected by guardrails. Use an anchor too if the manufacturer or site rules require it.`, cite: '1926.451(g)(1)' },
    { question: `The boom is swinging toward the 13.2 kV line on River Road. What's the minimum distance the whole machine keeps?`,
      options: [
        { text: `At least 10 feet, unless the utility de-energizes or guards the line.`, correct: true, fb: `Right. 10 ft for lines up to 50 kV, more above.` },
        { text: `3 feet, because the line is coated.`, correct: false, fb: `Coating isn't insulation. Treat it as energized.` },
        { text: `Just keep the basket away; the boom can be closer.`, correct: false, fb: `Any part of the machine, a tool or the load counts.` }
      ],
      explain: `Treat every overhead line as energized. OSHA guidance sets at least 10 ft from lines up to 50 kV; the employer must prevent any approach close enough for contact.`, cite: '1926.416(a)(1); OSHA Aerial Lifts fact sheet' }
  ] }
});
