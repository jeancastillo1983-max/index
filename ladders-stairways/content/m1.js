/* ==========================================================================
   Module 1 — Getting up there: access and the right ladder (15 min)
   Opens the course. Voice: Tasha (competent person), first person, peer to peer.
   Facts: docs/ladders-stairways/BUILD-SPEC.md §7 (1926.1050, .1051, .1053(a)(1), (b)(3), (b)(4), (b)(12), (b)(19); ANSI A14).
   ========================================================================== */
COURSE.addModule({
  id: 'm1', num: 1, title: 'Getting up there: access and the right ladder', minutes: 15,
  build: 'Rise + Storyline',
  tagline: 'The fall usually starts before anyone climbs: with the ladder somebody grabbed.',
  hero: 'img_m1_hero',
  objectives: [
    'Decide when a stairway or ladder is required (a break in elevation of 19 inches or more) and how many access points a crew needs.',
    'Pick the right ladder for the task: type, length, duty rating, and nonconductive side rails near energized parts.'
  ],
  citations: ['1926.1050(a)', '1926.1051(a)', '1926.1051(a)(2)', '1926.1051(a)(3)', '1926.1053(a)(1)', '1926.1053(b)(3)', '1926.1053(b)(4)', '1926.1053(b)(12)', '1926.1053(b)(19)', '1926.1060(a)', 'ANSI A14.1 / A14.2 / A14.5'],
  jobAids: [{ title: 'Ladder setup & selection pocket card', file: 'jobaids/ladder-pocket-card.html', pdf: 'jobaids/pdf/ladder-pocket-card.pdf',
              desc: 'Front: when you need a stair or ladder, which ladder, duty ratings, power lines. Back: the 1:4 setup table, 3 ft above, stepladder rules, climbing.' }],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: 'm1-l1', title: 'Decide first: the 7:05 delivery', minutes: 5, blocks: [
      { type: 'hero', kicker: 'Module 1 · Getting up there', title: 'Ladders & Stairways',
        text: `Seventy-five minutes on the thing every trade on this job uses every day, and almost nobody thinks about.`,
        media: 'img_course_hero',
        narration: `Welcome back to Riverside. I'm Tasha, competent person on this job. Ladders and stairs are the most ordinary things on site. That's exactly why they hurt people. Let's spend seventy-five minutes looking at them like we've never seen one before.`,
        sb: { visual: 'Full-bleed photo: interior finish work, worker on a stepladder at a ceiling grid, full PPE.', search: 'construction worker stepladder ceiling drywall hard hat', build: 'Rise: Cover page + Banner block with image overlay.' } },

      { type: 'charintro', characters: ['tasha', 'ray', 'dee', 'marco', 'nate', 'rosa'],
        narration: `Same crew, new phase. Ray, our foreman. Dee, our apprentice. Marco, the super. And two new faces: Nate runs the drywall crew, twelve people and a lot of ladders. Rosa is a journeyman electrician roughing in Level 4. You'll hear from all of them.`,
        sb: { visual: 'Six character cards: illustrated avatars, name, role, one line.', search: 'construction crew portraits hard hats', build: 'Rise: Flashcard grid (6) or Image & Text x6.' } },

      { type: 'labeled', src: 'assets/art/riverside-interior.svg',
        alt: 'Cutaway of Riverside Medical Office in the interior finish phase: loading dock step, Stair 1, Stair 2 with pan stairs, a Level 2 mezzanine, Level 4 MEP rough-in and a roof hatch with a fixed ladder.',
        markers: [
          { x: 8, y: 88, title: 'Loading dock step', body: `A 24-inch step-down with no stair. Everyone hops it carrying something. <em>Module 1</em>` },
          { x: 18, y: 45, title: 'Stair 1', body: `Permanent stair, rails done. The one everybody should use. <em>Module 2</em>` },
          { x: 38, y: 55, title: 'Stair 2: pan stairs', body: `Steel pans, no concrete yet. Fill is scheduled next week. <em>Module 2</em>` },
          { x: 62, y: 68, title: 'Level 2 mezzanine', body: `Mechanical platform 8 ft up. One extension ladder, twenty people who need it. <em>Modules 1 and 3</em>` },
          { x: 55, y: 22, title: 'Level 4 MEP rough-in', body: `Electricians, plumbers, sprinkler fitters, all on ladders, some next to live panels. <em>Module 3</em>` },
          { x: 80, y: 10, title: 'Roof hatch', body: `A fixed ladder up to a hatch. Open hatch, open hole. <em>Module 4</em>` }
        ],
        caption: `Tap each marker. Every one of these spots shows up before the course is done.`,
        narration: `Here's the job right now. Steel's topped out, the roof's on, and we're inside. Drywall on one through three, electrical and plumbing rough-in on four. Tap through the spots. You'll work every one of them.`,
        sb: { visual: 'assets/art/riverside-interior.svg with 6 markers.', search: 'building interior construction cutaway', build: 'Rise: Labeled Graphic block, 6 markers at the listed % positions.' } },

      { type: 'stats',
        items: [
          { value: '81%', label: 'of construction workers\' fall injuries treated in US emergency departments involved a ladder', source: 'CDC MMWR 63(16), Occupational Ladder Fall Injuries, United States, 2011 (2014)' },
          { value: '1 in 4', label: 'fatal falls to a lower level in private construction involved a ladder (2011–14)', source: 'BLS, The Economics Daily, 2016' },
          { value: 'Top 10', label: 'Ladders (1926.1053) is one of OSHA\'s most-cited standards: #5 in FY2026, preliminary', source: 'OSHA Top 10 Most Frequently Cited Standards, FY2026 (preliminary, Oct 2025 to Aug 2026)' }
        ],
        note: `Most ladder falls are from low heights, on ordinary days, doing ordinary work. The fixes are cheap: right ladder, right setup, two minutes of looking.`,
        narration: `Eighty-one percent. That's how many construction fall injuries that land in the emergency room involve a ladder. About one in four of our fatal falls involve one too. And ladders sit in OSHA's top ten citations every year. Not because the rules are hard. Because ladders feel too ordinary to think about.`,
        sb: { visual: 'Three stat tiles, numbers count up.', search: 'ladder safety statistics icons', build: 'Rise: Statement block or three-column Image & Text. Figures verified in docs/ladders-stairways/BUILD-SPEC.md §7a.' } },

      { type: 'quote', speaker: 'nate', mood: 'calm',
        text: `Board delivery at 7:05. I've got fourteen hangers and Rosa's six electricians all heading up to the mezzanine. One ladder. They'll take turns.`,
        narration: `Board delivery at seven-oh-five. I've got fourteen hangers and Rosa's six electricians all heading up to the mezzanine. One ladder. They'll take turns.` },

      { type: 'scenario', id: 'm1-sc-mezz', title: 'Decide first: one ladder, twenty people',
        intro: `Twenty people, one extension ladder to an 8-foot mezzanine, and a morning where they'll be going up and coming down all at once. Make the call before I tell you the rule.`,
        start: 'ask',
        nodes: {
          ask: { speaker: 'nate', text: `It's only twenty guys. The rule's twenty-five, right? We're fine with the one ladder.`,
            choices: [
              { text: `Twenty is under 25, but they'll be going up and down at the same time. That's two-way traffic: we need a double-cleat ladder or a second ladder.`, next: 'good', tone: 'good', fb: `Right. Two triggers, not one: 25 people, or simultaneous two-way traffic.`, cite: '1926.1051(a)(2)' },
              { text: `He's right, 25 is the number. One ladder is fine as long as they take turns.`, next: 'ok', tone: 'ok', fb: `You remembered half the rule. "Take turns" lasts until break.` },
              { text: `Tell them to pass material up hand to hand so fewer people climb.`, next: 'bad', tone: 'bad', fb: `Passing loads up a ladder is its own problem. The access question is still open.` }
            ] },
          good: { end: true, outcome: 'good', title: 'Second ladder by 7:15',
            text: `Nate grabs a second extension ladder from the gang box and sets it at the other end of the mezzanine. Up one, down the other. Ten minutes, and nobody's waiting at the bottom with their hands full.`,
            cite: '1926.1051(a)(2)' },
          ok: { end: true, outcome: 'ok', title: '9:30, coffee break',
            text: `Fourteen people want down at once while two electricians are still climbing up with conduit. Someone swings around the side rail to get past. Nobody falls this time. The rule says 25 <em>or</em> two-way traffic.`,
            cite: '1926.1051(a)(2)' },
          bad: { end: true, outcome: 'bad', title: 'Still one ladder, now with loads',
            text: `Fewer climbers, but now people are leaning off the ladder to hand up boxes. The ladder still has to handle traffic both ways at break. Fix the access first: a second ladder or a double-cleat ladder.`,
            cite: '1926.1051(a)(2); 1926.1053(b)(22)' }
        },
        narration: `Twenty people, one ladder, an eight-foot mezzanine, and a morning where they'll be going up and coming down at the same time. Make the call before I tell you the rule.`,
        sb: { visual: 'Nate and Tasha at the base of an extension ladder to the Level 2 mezzanine; drywall carts behind.', search: 'construction extension ladder platform workers',
              build: 'Storyline branching: 1 decision slide (3 choices), 3 outcome slides; outcome banner colored by tone. Variable M1_Access (text). Replay returns to ask.' } },

      { type: 'callout', variant: 'receipt', title: 'The receipt', cite: '1926.1051(a)(2)',
        body: `When ladders are the only way up or down for <b>25 or more</b> people, <b>or</b> a ladder carries <b>two-way traffic at the same time</b>, you need a double-cleated ladder or two or more separate ladders.`,
        narration: `Here's the receipt. Twenty-five or more people, or two-way traffic at the same time. Either one, and you need a double-cleat ladder or a second ladder.` },

      { type: 'callout', variant: 'note', title: 'How this course works',
        body: [`Most lessons open with a call you make before I explain anything. Get it wrong here, not on the job.`,
               `Online is half of it. A competent person also watches you set up, inspect and climb a ladder on site and signs it off. Foremen: you're the ones doing the watching.`],
        narration: `Quick note on how this works. Most lessons start with a call you make before I explain anything. Better to get it wrong here. And online is only half. A competent person also watches you set up, inspect and climb a ladder on site, and signs it off. Foremen, that's you.` },

      { type: 'testout', id: 'm1-testout-access', title: 'You probably already know this',
        text: `Next lesson covers when the job owes you a stair or ladder and how many access points a crew needs. Get all three right and skip it.`,
        skips: ['m1-l2'],
        questions: [
          { question: `A stairway or ladder is required at a point of access when the break in elevation is…`, options: [
            { text: '19 inches or more', correct: true, fb: 'Right. 19 inches, unless there is a ramp, runway, sloped embankment or personnel hoist.' },
            { text: '30 inches or more', correct: false, fb: '30 inches is the stair rail trigger. Access is 19 inches.' },
            { text: '6 feet or more', correct: false, fb: '6 feet is the Subpart M fall protection trigger. Access is 19 inches.' }] },
          { question: `There's only one point of access between two levels and a pallet of board is parked in front of it. What does the rule say?`, options: [
            { text: 'Keep it clear, or provide and use a second point of access', correct: true, fb: 'Right. A single point of access stays clear.' },
            { text: 'Workers can climb over the pallet carefully', correct: false, fb: 'A blocked access point is how people end up climbing the shelving instead.' },
            { text: 'Nothing, as long as a ladder exists somewhere on the floor', correct: false, fb: 'The access has to be usable, not just present.' }] },
          { question: `Which of these is never allowed on a construction job?`, options: [
            { text: 'A single-rail ladder', correct: true, fb: 'Right. Single-rail ladders shall not be used.' },
            { text: 'A job-made double-cleat ladder', correct: false, fb: 'Job-made ladders are allowed if built to the standard.' },
            { text: 'A fixed ladder to a roof hatch', correct: false, fb: 'Fixed ladders are fine; they have their own construction rules.' }] }
        ],
        narration: `Next lesson covers when the job owes you a stair or ladder, and how many access points a crew needs. Get all three right and you can skip it.`,
        sb: { build: 'Storyline 3-question quiz; on pass set Skip_M1L2 = True and mark m1-l2 complete; on fail continue to lesson 2.' } },

      { type: 'continue', label: 'Continue to lesson 2' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm1-l2', title: 'When you need a stair or ladder', minutes: 5, blocks: [
      { type: 'text', heading: '19 inches. That\'s the number.',
        body: [`Any personnel point of access with a break in elevation of <b>19 inches or more</b> needs a stairway or a ladder.`,
               `The only outs: a ramp, a runway, a sloped embankment, or a personnel hoist. "Everybody just hops it" isn't on the list. <cite>1926.1051(a)</cite>`],
        narration: `Nineteen inches. Any place people get from one level to another with a step of nineteen inches or more, the job owes them a stairway or a ladder. A ramp, a runway, a sloped embankment or a personnel hoist also works. Hopping it with your arms full doesn't.` },

      { type: 'sort', id: 'm1-sort-19in', title: 'Does it need a stair or ladder?',
        prompt: `Tap each spot on Riverside, then tap where it belongs.`,
        buckets: [
          { id: 'need', label: 'Needs a stairway or ladder', hint: '19 in or more, no ramp or hoist' },
          { id: 'no', label: 'Not required' }
        ],
        items: [
          { text: 'Loading dock step-down, 24 inches, no stair', bucket: 'need', fb: 'Over 19 inches. Set portable stairs or a ladder; people are carrying board off that dock.' },
          { text: 'Curb at the generator pad, 16 inches', bucket: 'no', fb: 'Under 19 inches. Not a Subpart X access point, though you may still want a step.' },
          { text: 'Level 2 mezzanine platform, 8 feet up', bucket: 'need', fb: 'Clearly. And with 20 people using it, two ladders or a double-cleat.' },
          { text: 'Elevator pit, 5 feet deep', bucket: 'need', fb: 'A break of 5 feet. The pit gets a ladder for access.' },
          { text: '30-inch loading platform with a ramp built to it', bucket: 'no', fb: 'A ramp is one of the listed alternatives. No ladder required.' },
          { text: 'Housekeeping pad in the mechanical room, 6 inches', bucket: 'no', fb: 'Under 19 inches. Trip hazard, not an access rule.' }
        ],
        narration: `Tap each spot on Riverside, then tap where it belongs.`,
        sb: { visual: 'Six text cards with small icons; two buckets.', search: 'loading dock construction; mezzanine ladder', build: 'Storyline drag-and-drop, 6 items, 2 drop targets, per-item feedback layer. Rise alternative: Sorting activity.' } },

      { type: 'callout', variant: 'warning', title: 'One way up means keep it open',
        body: `If there's only one point of access between levels, keep it clear. If work or equipment blocks it, set a second one and use it. With two or more, keep at least one clear.`,
        cite: '1926.1051(a)(3)–(4)',
        narration: `If there's only one way up, keep it open. If a pallet or a lift blocks it, set a second access point and use it. With two or more, at least one stays clear. A blocked ladder is how people end up climbing shelving.` },

      { type: 'mcq', id: 'm1-mcq-twoway',
        question: `Stair 2 is closed for the pour next week. For three days the only way to Level 3 is one extension ladder. Eight people work up there, but at lunch they all come down while the sprinkler fitters go up. What do you set up?`,
        options: [
          { text: 'A second ladder, or a double-cleat job-made ladder', correct: true, fb: 'Right. Fewer than 25 people, but simultaneous two-way traffic triggers it.' },
          { text: 'Nothing: only 8 people work up there', correct: false, fb: 'Head count is one trigger. Two-way traffic is the other.' },
          { text: 'A sign: "One at a time"', correct: false, fb: 'Signs don\'t survive lunch. Give them a way to pass.' }],
        explain: `Double-cleated ladder or two or more ladders when ladders are the only access for 25 or more employees, or when a ladder serves simultaneous two-way traffic.`,
        cite: '1926.1051(a)(2)',
        narration: `Stair 2 is out for three days. One ladder to Level 3. What do you set up?`,
        sb: { build: 'Storyline multiple choice, 3 options, feedback layer per option with citation.' } },

      { type: 'callout', variant: 'tip', title: 'Foreman: set access before the work starts',
        body: `Stair and ladder fall protection goes in <b>before</b> people start the work that needs it. Walk the access points the afternoon before a crew moves floors.`,
        cite: '1926.1051(b)',
        narration: `Foremen, this one's yours. The rails, the ladders, the access, all of it goes in before the crew starts the work that needs it. Walk the access the afternoon before a crew moves floors, not at seven the next morning.` },

      { type: 'callout', variant: 'field-check', title: 'Field check', input: true,
        body: `Where on your job do people hop a step-down, climb a stack of material, or wait in line at one ladder? Write down one spot.`,
        narration: `Where on your job do people hop a step-down, climb material, or line up at one ladder? Write down one spot.` },

      { type: 'continue' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm1-l3', title: 'Pick the ladder', minutes: 5, blocks: [
      { type: 'quote', speaker: 'ray', mood: 'pushback',
        text: `A ladder's a ladder. Grab whatever's closest to the gang box.`,
        narration: `A ladder's a ladder. Grab whatever's closest to the gang box.` },

      { type: 'art', src: 'assets/art/m1-ladder-types.svg',
        alt: 'Four ladders side by side, labeled A to D: a stepladder, an extension ladder, a fixed ladder and a job-made double-cleat ladder.',
        caption: `Four ladders, four different jobs. Tap through the tabs below.`,
        sb: { visual: 'assets/art/m1-ladder-types.svg (A–D).', search: 'ladder types stepladder extension ladder fixed ladder', build: 'Rise: Image block above a Tabs block.' } },

      { type: 'tabs',
        items: [
          { title: 'A · Stepladder', body: [`<b>Self-supporting.</b> Fully open, spreaders locked, on a level floor.`, `Never folded and leaned on a wall. That's not what it's designed for. <cite>1926.1053(b)(4)</cite>`] },
          { title: 'B · Extension ladder', body: [`<b>Non-self-supporting.</b> For getting to an upper level or reaching high work.`, `Long enough to land at 1:4 and still stick <b>3 ft above</b> the landing. Module 3 covers the setup.`] },
          { title: 'C · Fixed ladder', body: [`Built into the structure, like our roof hatch ladder.`, `Has its own rules for cages, safety devices and landings. Module 4.`] },
          { title: 'D · Job-made ladder', body: [`Built on site to the standard. A <b>double-cleat</b> job-made ladder has a center rail so traffic can pass both ways.`, `Never a single-rail ladder. <cite>1926.1053(b)(19)</cite>`] }
        ],
        narration: `Four kinds of ladder on this job. Stepladders stand on their own, fully open. Extension ladders lean on something and need the right length. Fixed ladders are built in. And job-made ladders, like a double-cleat, are built on site to the standard. Single-rail ladders are never allowed.`,
        sb: { build: 'Rise: Tabs block, 4 tabs.' } },

      { type: 'image', media: 'img_ext_ladder', size: 'inline', caption: `Length matters: too short and somebody stands on the top rung or steps over the rail.`,
        sb: { visual: 'Photo: fiberglass extension ladder set to an upper level, tied off, worker in PPE.', search: 'fiberglass extension ladder construction' } },

      { type: 'text', heading: 'Read the label before the ladder',
        body: [`Every commercial ladder carries a duty rating. It covers <b>you + clothes and PPE + tools + material</b>. All of it, not just body weight.`,
               `On our jobs: Type I or better. Type IA if you carry material.`],
        cite: '1926.1053(b)(3)',
        narration: `Every ladder has a duty rating on the label. That number is you, your boots and PPE, your tool belt, and whatever you're carrying up. All of it. On our jobs we use Type One or better, and Type One-A if you're carrying material.` },

      { type: 'table', title: 'ANSI A14 duty ratings',
        headers: ['Type', 'Duty', 'Rated load'],
        rows: [
          ['IAA', 'Special duty', '375 lb'],
          ['IA', 'Extra heavy duty', '300 lb'],
          ['I', 'Heavy duty', '250 lb'],
          ['II', 'Medium duty', '225 lb'],
          ['III', 'Light duty (household)', '200 lb · not on our jobs']
        ],
        note: `Never load a ladder past its rated capacity. <cite>1926.1053(b)(3)</cite>`,
        narration: `Here's the scale. Triple-A is three seventy-five. One-A is three hundred. Type One, two fifty. Type Two, two twenty-five. Type Three is a household ladder at two hundred pounds, and it stays at home.`,
        sb: { visual: 'Table beside assets/art/m1-duty-label.svg (label sticker).', build: 'Rise: Table block; optional image of the duty label.' } },

      { type: 'art', src: 'assets/art/m1-duty-label.svg', alt: 'A ladder duty-rating label: Type IA, extra heavy duty, 300 lb.',
        caption: `Find this sticker on the side rail. No label, no way to know the rating.` },

      { type: 'mcq', id: 'm1-mcq-duty',
        question: `Nate weighs 210 lb. Boots, harness-free PPE and his tool belt add 15. He's carrying a 47-lb bucket of mud up to the mezzanine. The ladder at the base is Type I. Can he use it?`,
        options: [
          { text: 'No. 210 + 15 + 47 = 272 lb, over Type I\'s 250. He needs a Type IA (300 lb)', correct: true, fb: 'Right. Add everything, then read the label.' },
          { text: 'Yes. He weighs 210, under 250', correct: false, fb: 'The rating counts everything going up the ladder, not just body weight.' },
          { text: 'Yes. Ratings have a safety factor built in', correct: false, fb: 'The safety factor is for the ladder maker. Your limit is the label.' }],
        explain: `Duty rating = person + clothing and PPE + tools + materials. Don\'t load a ladder beyond its maximum intended load or the manufacturer\'s rated capacity.`,
        cite: '1926.1053(b)(3); ANSI A14',
        narration: `Quick math. Nate, his gear, and a bucket of mud. Can he use the Type One?`,
        sb: { visual: 'Nate avatar, bucket of mud, ladder label close-up.', build: 'Storyline multiple choice with a calculator layer showing 210 + 15 + 47 = 272 vs 250.' } },

      { type: 'video', media: 'vid_m1',
        caption: `From the US Department of Labor.`,
        watchFor: `Watch for how often the fix is picking or setting the ladder, not climbing more carefully.`,
        narration: `A short one from OSHA. Watch how many of the fixes happen before anyone puts a foot on a rung.`,
        sb: { visual: 'Embedded YouTube video with poster and caption.', search: 'n/a (web video)', build: 'Rise: Multimedia > Embed block (YouTube). Storyline alternative: Web Object.' } },

      { type: 'quote', speaker: 'rosa', mood: 'serious',
        text: `Anywhere near a panel or a live circuit, I want fiberglass. Aluminum is a conductor with rungs on it.`,
        narration: `Anywhere near a panel or a live circuit, I want fiberglass. Aluminum is a conductor with rungs on it.` },

      { type: 'callout', variant: 'receipt', title: 'The receipt', cite: '1926.1053(b)(12)',
        body: `If you or the ladder could contact exposed energized electrical equipment, the ladder needs <b>nonconductive side rails</b>. On Level 4, that means fiberglass.`,
        narration: `If you or the ladder could touch exposed energized equipment, the side rails have to be nonconductive. On Level 4, that means fiberglass, every time.` },

      { type: 'cards', title: 'Myth or field truth: picking a ladder', mode: 'myth',
        cards: [
          { front: `"A ladder's a ladder. Whatever's closest is fine."`, back: `Type, length, duty rating and material all matter. The closest ladder is often the household Type III someone brought from home.`, verdict: 'myth', cite: '1926.1053(b)(3)' },
          { front: `"Wood and fiberglass are OK near power; aluminum isn't."`, back: `Fiberglass rails are the jobsite answer near exposed energized parts. Wood must stay uncoated except labels, and wet or dirty rails conduct.`, verdict: 'truth', cite: '1926.1053(b)(12); 1926.1053(a)(12)' },
          { front: `"Two short ladders lashed together make one long one."`, back: `Not unless the maker designed them to be joined. Get the right length.`, verdict: 'myth', cite: '1926.1053(a)(7)' },
          { front: `"The duty rating is body weight."`, back: `It's you, your PPE, your tools and your material. Add it all up.`, verdict: 'myth', cite: 'ANSI A14' }
        ],
        narration: `Myth or field truth. Flip each card.`,
        sb: { build: 'Rise flashcard grid, 4 cards; front = claim, back = verdict + why + cite.' } },

      { type: 'callout', variant: 'monday', title: 'Monday',
        body: `Walk your gang box and ladder rack. Read every label. Pull any Type III, any ladder with no label, and any aluminum ladder headed to electrical work. Keep the pocket card on you.`,
        narration: `Monday morning, walk your gang box and ladder rack and read every label. Pull any Type Three, anything with no label, and any aluminum ladder headed to electrical work. Keep the pocket card on you.` },

      { type: 'download', title: 'Ladder setup & selection pocket card', desc: 'Front: access rules, ladder types, duty ratings. Back: setup and climbing.',
        file: 'jobaids/ladder-pocket-card.html', pdf: 'jobaids/pdf/ladder-pocket-card.pdf' },

      { type: 'continue', label: 'Knowledge check' }
    ] }
  ],

  kc: { title: 'Knowledge check: access and the right ladder', questions: [
    { id: 'm1-kc1', question: `Which break in elevation requires a stairway or ladder at a personnel point of access (no ramp, runway, embankment or hoist)?`, options: [
      { text: '19 inches or more', correct: true, fb: 'Right. 1926.1051(a).' },
      { text: '24 inches or more', correct: false, fb: 'Lower than that: 19 inches.' },
      { text: '6 feet or more', correct: false, fb: '6 feet is fall protection under Subpart M. Access is 19 inches.' }],
      explain: `A stairway or ladder is required at all personnel points of access with a break in elevation of 19 inches or more, unless a ramp, runway, sloped embankment or personnel hoist is provided.`, cite: '1926.1051(a)' },
    { id: 'm1-kc2', question: `A single ladder is the only way to the mezzanine. When do you need a double-cleated ladder or two ladders? Select all that apply.`, multi: true, options: [
      { text: '25 or more employees use it as their only access', correct: true, fb: 'Right. One trigger.' },
      { text: 'It serves simultaneous two-way traffic', correct: true, fb: 'Right. The other trigger.' },
      { text: 'The ladder is longer than 16 feet', correct: false, fb: 'Length isn\'t a trigger for this rule.' }],
      explain: `Double-cleated ladder or two or more separate ladders for 25 or more employees, or when a ladder serves simultaneous two-way traffic.`, cite: '1926.1051(a)(2)' },
    { id: 'm1-kc3', question: `Rosa's crew is pulling wire next to an open, energized panel on Level 4. Which ladder?`, options: [
      { text: 'Fiberglass (nonconductive side rails)', correct: true, fb: 'Right. Nonconductive side rails near exposed energized equipment.' },
      { text: 'Aluminum, if they keep one hand off the rails', correct: false, fb: 'The ladder itself can make contact. Use nonconductive rails.' },
      { text: 'Any ladder, once they wear rubber gloves', correct: false, fb: 'PPE doesn\'t change the ladder rule.' }],
      explain: `Ladders shall have nonconductive side rails if they are used where the employee or the ladder could contact exposed energized electrical equipment.`, cite: '1926.1053(b)(12)' },
    { id: 'm1-kc4', question: `Dee (160 lb) plus PPE and tools (20 lb) is carrying a 30-lb box of fittings. What's the lowest duty rating she should use?`, options: [
      { text: 'Type II, 225 lb', correct: false, fb: '160 + 20 + 30 = 210 fits a Type II, but our jobs use Type I or better.' },
      { text: 'Type I, 250 lb', correct: true, fb: 'Right. 210 lb total, and Type I is the Upchurch minimum.' },
      { text: 'Type III, 200 lb', correct: false, fb: '210 lb is over 200, and Type III stays off our jobs.' }],
      explain: `Add person + PPE + tools + material (210 lb). Never exceed the rated capacity; Upchurch uses Type I (250 lb) or better on site.`, cite: '1926.1053(b)(3); ANSI A14' }
  ] }
});
