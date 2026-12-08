/* ==========================================================================
   Module 1 — Your authority and the access plan (15 min) · CP level (v2)
   Opens the course. Learner = the competent person who plans access and
   approves, corrects or stops the crew's use of ladders and stairways.
   Voice: Tasha (newly designated competent person), first person, peer to peer.
   Facts: docs/ladders-stairways/BUILD-SPEC.md §7/§7a (1926.32(f); 1926.1051(a), (a)(1)–(4), (b);
   1926.1053(a)(7), (a)(12), (b)(3), (b)(4), (b)(12), (b)(19); ANSI A14).
   ========================================================================== */
COURSE.addModule({
  id: 'm1', num: 1, title: 'Your authority and the access plan', minutes: 15,
  build: 'Rise + Storyline',
  tagline: 'Before anyone climbs, somebody decided how they get up there. On this job, that somebody is you.',
  hero: 'img_m1_hero',
  objectives: [
    'Explain the competent person\'s duty to identify existing and predictable ladder and stairway hazards, and the authority to take prompt corrective measures.',
    'Plan access for a work area: a stairway or ladder at every break of 19 inches or more, enough access for the crew size and traffic, a clear point of access, and protection in place before work starts.',
    'Make the selection call for the crew: ladder type, duty rating against the real load, and nonconductive side rails near energized equipment.'
  ],
  citations: ['1926.32(f)', '1926.1050(a)', '1926.1051(a)', '1926.1051(a)(1)', '1926.1051(a)(2)', '1926.1051(a)(3)', '1926.1051(a)(4)', '1926.1051(b)', '1926.1053(a)(7)', '1926.1053(b)(3)', '1926.1053(b)(4)', '1926.1053(b)(12)', '1926.1053(b)(19)', 'ANSI A14.1 / A14.2 / A14.5'],
  jobAids: [{ title: 'Access-plan card', file: 'jobaids/access-plan-card.html', pdf: 'jobaids/pdf/access-plan-card.pdf',
              desc: 'Front: plan access for a work area and make the ladder selection call. Back: the setup checks you approve, send back or stop.' }],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: 'm1-l1', title: 'Decide first: Nate\'s 7:05 access plan', minutes: 5, blocks: [
      { type: 'hero', kicker: 'Module 1 · Your authority and the access plan', title: 'Ladders & Stairways Competent Person',
        text: `You don't climb in this course. You decide who climbs, on what, and whether the work goes ahead.`,
        media: 'img_course_hero',
        narration: `Welcome back to Riverside. I'm Tasha, and I was just named competent person for ladders and stairways on this job. That means I'm not the one climbing. I'm the one who says yes, not yet, or stop. For the next seventy-five minutes, so are you.`,
        sb: { visual: 'Full-bleed photo: crew at a stand-down in front of a steel frame, everyone in PPE.', search: 'construction foreman crew briefing hard hats', build: 'Rise: Cover page + Banner block with image overlay.' } },

      { type: 'charintro', characters: ['tasha', 'ray', 'dee', 'marco', 'nate', 'rosa'],
        narration: `The people you'll be making calls about. Ray, our foreman, twenty-eight years in and not shy about it. Dee, our apprentice, who copies whatever the crew does. Marco, the super, with the owner's date on his desk. Nate runs the drywall sub, twelve people and a lot of ladders. And Rosa, journeyman electrician on Level 4.`,
        sb: { visual: 'Six character cards: illustrated avatars, name, role, one line.', search: 'construction crew portraits hard hats', build: 'Rise: Flashcard grid (6) or Image & Text x6.' } },

      { type: 'labeled', src: 'assets/art/riverside-interior.svg',
        alt: 'Cutaway of Riverside Medical Office in the interior finish phase: loading dock step, Stair 1, Stair 2 with pan stairs, a Level 2 mezzanine, Level 4 MEP rough-in and a roof hatch with a fixed ladder.',
        markers: [
          { x: 8, y: 88, title: 'Loading dock step', body: `A 24-inch step-down with no stair. Your access plan has a gap. <em>Module 1</em>` },
          { x: 18, y: 45, title: 'Stair 1', body: `Permanent stair, rails done. Still yours to audit. <em>Module 2</em>` },
          { x: 38, y: 55, title: 'Stair 2: pan stairs', body: `Steel pans, no concrete yet. Open or closed is your call. <em>Module 2</em>` },
          { x: 62, y: 68, title: 'Level 2 mezzanine', body: `One extension ladder, twenty people. You approve the setup or send it back. <em>Modules 1 and 3</em>` },
          { x: 55, y: 22, title: 'Level 4 MEP rough-in', body: `Ladders next to live panels. Your selection call. <em>Modules 1 and 3</em>` },
          { x: 80, y: 10, title: 'Roof hatch', body: `A fixed ladder up to a hatch. Open hatch, open hole. <em>Module 3</em>` }
        ],
        caption: `Tap each marker. Every one of these spots needs a decision from you before the course is done.`,
        narration: `Here's the job right now. Steel's topped out, roof's on, and we're inside. Drywall on one through three, rough-in on four. Every spot on this drawing is a call somebody has to make. Tap through them.`,
        sb: { visual: 'assets/art/riverside-interior.svg with 6 markers.', search: 'building interior construction cutaway', build: 'Rise: Labeled Graphic block, 6 markers at the listed % positions.' } },

      { type: 'stats',
        items: [
          { value: '81%', label: 'of construction workers\' fall injuries treated in US emergency departments involved a ladder', source: 'CDC MMWR 63(16), Occupational Ladder Fall Injuries, United States, 2011 (2014)' },
          { value: '1 in 4', label: 'fatal falls to a lower level in private construction involved a ladder (2011–14)', source: 'BLS, The Economics Daily, 2016' },
          { value: 'Top 10', label: 'Ladders (1926.1053) is one of OSHA\'s most-cited standards: #5 in FY2026, preliminary', source: 'OSHA Top 10 Most Frequently Cited Standards, FY2026 (preliminary, Oct 2025 to Aug 2026)' }
        ],
        note: `Most of those falls start with a decision made before anyone climbed: which ladder, how many, set where. Those decisions are now yours.`,
        narration: `Eighty-one percent of construction fall injuries that reach the emergency room involve a ladder. About one in four of our fatal falls do too. And ladders sit in OSHA's top ten every year. Almost every one of those started with a decision on the ground. Which ladder. How many. Set where. Those decisions are now yours.`,
        sb: { visual: 'Three stat tiles, numbers count up.', search: 'ladder safety statistics icons', build: 'Rise: Statement block or three-column Image & Text. Figures verified in docs/ladders-stairways/BUILD-SPEC.md §7a.' } },

      { type: 'quote', speaker: 'nate', mood: 'calm',
        text: `Board delivery at 7:05. Fourteen of my hangers plus Rosa's six electricians up to the mezzanine. One ladder. They'll take turns. Sound good?`,
        narration: `Board delivery at seven-oh-five. Fourteen of my hangers plus Rosa's six electricians up to the mezzanine. One ladder. They'll take turns. Sound good?` },

      { type: 'scenario', id: 'm1-sc-mezz', title: 'Decide first: approve, send back, or stop?',
        intro: `Nate's plan: twenty people, one extension ladder to an 8-foot mezzanine, a morning of loads going up and people coming down at the same time. He wants your OK. Make the call before I tell you the rule.`,
        start: 'ask',
        nodes: {
          ask: { speaker: 'nate', text: `It's only twenty guys. The rule's twenty-five, right? So one ladder is fine.`,
            choices: [
              { text: `Send it back: under 25, but up and down at the same time is two-way traffic. Add a second ladder or a double-cleat before the delivery.`, next: 'good', tone: 'good', fb: `Right call. Two triggers, not one: 25 people, or simultaneous two-way traffic.`, cite: '1926.1051(a)(2)' },
              { text: `Approve it. Twenty is under 25, and taking turns works.`, next: 'ok', tone: 'ok', fb: `You remembered half the rule. "Take turns" lasts until break.` },
              { text: `Approve it if they pass material up hand to hand so fewer people climb.`, next: 'bad', tone: 'bad', fb: `That swaps one problem for another. The access question is still open.` }
            ] },
          good: { end: true, outcome: 'good', title: 'Second ladder by 7:15',
            text: `Nate grumbles, then grabs a second extension ladder and sets it at the other end of the mezzanine. Up one, down the other. The delivery lands on time. That's what a competent person's "no" usually costs: ten minutes.`,
            cite: '1926.1051(a)(2)' },
          ok: { end: true, outcome: 'ok', title: '9:30, coffee break',
            text: `Fourteen people want down while two electricians climb up with conduit. Someone swings around the side rail to get past. Nobody falls this time. You approved a plan the rule doesn't: 25 <em>or</em> two-way traffic.`,
            cite: '1926.1051(a)(2)' },
          bad: { end: true, outcome: 'bad', title: 'Still one ladder, now with loads',
            text: `Fewer climbers, but now people lean off the ladder to hand up boxes, and break still sends traffic both ways. Fix the access first: a second ladder or a double-cleat ladder.`,
            cite: '1926.1051(a)(2); 1926.1053(b)(22)' }
        },
        narration: `Nate's plan. Twenty people, one extension ladder, an eight-foot mezzanine, and a morning of loads going up while people come down. He wants your OK. Make the call before I tell you the rule.`,
        sb: { visual: 'Nate and Tasha at the base of an extension ladder to the Level 2 mezzanine; drywall carts behind.', search: 'construction extension ladder platform workers',
              build: 'Storyline branching: 1 decision slide (3 choices: send back / approve / approve with condition), 3 outcome slides; outcome banner colored by tone. Variable M1_Access (text). Replay returns to ask.' } },

      { type: 'callout', variant: 'receipt', title: 'The receipt', cite: '1926.1051(a)(2)',
        body: `When ladders are the only way up or down for <b>25 or more</b> people, <b>or</b> a ladder serves <b>two-way traffic at the same time</b>: a double-cleated ladder, or two or more separate ladders.`,
        narration: `Here's the receipt. Twenty-five or more people, or two-way traffic at the same time. Either one, and the plan needs a double-cleat ladder or a second ladder.` },

      { type: 'callout', variant: 'note', title: 'How this course works',
        body: [`Most lessons open with a call: approve it, send it back, or stop the work. Make it before I explain anything.`,
               `The exam is the knowledge half. Your safety manager watches you do the competent person tasks on site and signs off before you're designated.`],
        narration: `Quick note on how this works. Most lessons start with a call: approve, send back, or stop. Make it before I explain. And the exam is only half. Your safety manager watches you do the real tasks on site and signs off before you're designated.` },

      { type: 'testout', id: 'm1-testout-access', title: 'You probably already know this',
        text: `Next lesson covers your authority and the access plan. Get all three right and skip it.`,
        skips: ['m1-l2'],
        questions: [
          { question: `As competent person, you must be able to identify which hazards?`, options: [
            { text: 'Existing and predictable hazards, with authority to take prompt corrective measures', correct: true, fb: 'Right. Both halves: the eyes and the authority.' },
            { text: 'Only hazards that already exist on the floor today', correct: false, fb: 'Predictable hazards count too: tomorrow\'s access, not just today\'s.' },
            { text: 'Hazards the safety manager points out to you', correct: false, fb: 'Seeing them is your job, not a hand-off.' }] },
          { question: `Your access plan must give people a stairway or ladder wherever the break in elevation is…`, options: [
            { text: '19 inches or more', correct: true, fb: 'Right. Unless there is a ramp, runway, sloped embankment or personnel hoist.' },
            { text: '30 inches or more', correct: false, fb: '30 inches is a stair rail trigger. Access is 19 inches.' },
            { text: '6 feet or more', correct: false, fb: '6 feet is the Subpart M trigger. Access is 19 inches.' }] },
          { question: `The only point of access to Level 3 is blocked by a pallet of board. What do you require?`, options: [
            { text: 'Clear it, or provide a second point of access and make sure it\'s used', correct: true, fb: 'Right. A single point of access stays clear.' },
            { text: 'Workers can climb over the pallet carefully', correct: false, fb: 'Approving that is approving people climbing material.' },
            { text: 'Nothing, as long as a ladder exists somewhere on the floor', correct: false, fb: 'Access has to be usable, not just present.' }] }
        ],
        narration: `Next lesson covers your authority and the access plan. Get all three right and you can skip it.`,
        sb: { build: 'Storyline 3-question quiz; on pass set Skip_M1L2 = True and mark m1-l2 complete; on fail continue to lesson 2.' } },

      { type: 'continue', label: 'Continue to lesson 2' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm1-l2', title: 'Your authority and the access plan', minutes: 5, blocks: [
      { type: 'text', heading: 'Two halves of one job',
        body: [`A competent person can identify <b>existing and predictable</b> hazards, and has <b>authority to take prompt corrective measures</b> to eliminate them.`,
               `Eyes without authority is a spectator. Authority without eyes is a guess. You're on this job with both. <cite>1926.32(f)</cite>`],
        narration: `Here's what the title means. You can spot the hazards that exist now and the ones that are coming. And you're authorized to fix them, promptly, without asking permission first. Eyes without authority is a spectator. Authority without eyes is a guess.` },

      { type: 'quote', speaker: 'ray', mood: 'pushback',
        text: `Twenty-eight years and nobody ever "planned access." You put a ladder where the guys need to go up.`,
        narration: `Twenty-eight years and nobody ever planned access. You put a ladder where the guys need to go up.` },

      { type: 'quote', speaker: 'tasha', mood: 'calm',
        text: `And then somebody blocks it with a pallet, the crew doubles, and Stair 2 closes for the pour. Predictable means I see that coming the afternoon before.`,
        narration: `And then somebody blocks it with a pallet, the crew doubles, and Stair 2 closes for the pour. Predictable means I see that coming the afternoon before.` },

      { type: 'accordion', title: 'Your access plan, five checks',
        items: [
          { title: '1 · Every break of 19 in or more', body: `Stairway or ladder at every personnel point of access with a break of 19 inches or more, unless there's a ramp, runway, sloped embankment or personnel hoist. <cite>1926.1051(a)</cite>` },
          { title: '2 · No temporary spiral stairs', body: `Spiral stairways are only allowed as a permanent part of the structure. <cite>1926.1051(a)(1)</cite>` },
          { title: '3 · Enough access for the crew', body: `Ladders the only access for 25 or more, or two-way traffic: double-cleated ladder or two or more ladders. <cite>1926.1051(a)(2)</cite>` },
          { title: '4 · Keep a way open', body: `One point of access: keep it clear, or provide and use a second one. Two or more: at least one stays clear. <cite>1926.1051(a)(3)–(4)</cite>` },
          { title: '5 · Protection before work', body: `Stairway and ladder fall protection systems go in before employees start the work that needs them. <cite>1926.1051(b)</cite>` }
        ],
        narration: `Five checks for every work area. Access at every break of nineteen inches or more. No temporary spiral stairs. Enough access for the crew size and the traffic. One way up always kept open. And the protection goes in before the work starts, not after.`,
        sb: { visual: 'Rise accordion, 5 rows with a numbered icon.', build: 'Rise: Accordion block.' } },

      { type: 'sort', id: 'm1-sort-plan', title: 'Your morning walk: approve or fix the plan?',
        prompt: `Tap each item from tomorrow's look-ahead, then tap your call.`,
        buckets: [
          { id: 'ok', label: 'Approve as planned' },
          { id: 'fix', label: 'Fix it before work starts', hint: 'Access gap or plan the rule doesn\'t allow' }
        ],
        items: [
          { text: 'Loading dock step-down, 24 inches, crew hops it carrying board', bucket: 'fix', fb: 'Over 19 inches with no stair or ladder. Set one before the delivery.' },
          { text: 'Generator pad curb, 16 inches, no step', bucket: 'ok', fb: 'Under 19 inches: not a Subpart X access point. A step is still a nice touch.' },
          { text: 'Platform at 30 inches, reached by a built ramp', bucket: 'ok', fb: 'A ramp is one of the listed alternatives. Approved.' },
          { text: 'Sub wants a rented spiral stair to Level 3 until Stair 2 is poured', bucket: 'fix', fb: 'Spiral stairs that won\'t be permanent aren\'t allowed. Send it back.' },
          { text: 'Stair 2 closes for the pour; one ladder left to Level 3; crew comes down at lunch while fitters go up', bucket: 'fix', fb: 'Two-way traffic on the only ladder. Second ladder or double-cleat.' },
          { text: 'Two ladders to the mezzanine; one gets a lift parked in front of it at 10', bucket: 'ok', fb: 'With two points of access, one must stay clear, and it is. Watch it, though: the lift moves.' },
          { text: 'Landing rails for Stair 2 "go in after the crew moves up"', bucket: 'fix', fb: 'Protection goes in before the work that needs it.' }
        ],
        narration: `Here's tomorrow's look-ahead. Tap each item, then make your call: approve it as planned, or fix it before work starts.`,
        sb: { visual: 'Seven text cards with a look-ahead clipboard icon; two buckets.', search: 'construction look-ahead schedule clipboard', build: 'Storyline drag-and-drop, 7 items, 2 drop targets, per-item feedback layer with citation. Rise alternative: Sorting activity.' } },

      { type: 'mcq', id: 'm1-mcq-twoway',
        question: `Stair 2 is closed for the pour. For three days the only way to Level 3 is one extension ladder. Eight people work up there, but at lunch they all come down while the sprinkler fitters go up. Marco asks if the plan is good. Your call?`,
        options: [
          { text: 'Send it back: add a second ladder or a double-cleat job-made ladder before the closure', correct: true, fb: 'Right. Under 25 people, but simultaneous two-way traffic triggers it.' },
          { text: 'Approve it: only 8 people work up there', correct: false, fb: 'Head count is one trigger. Two-way traffic is the other.' },
          { text: 'Approve it with a "one at a time" sign', correct: false, fb: 'Signs don\'t survive lunch. Give them a way to pass.' }],
        explain: `Double-cleated ladder or two or more ladders when ladders are the only access for 25 or more employees, or when a ladder serves simultaneous two-way traffic.`,
        cite: '1926.1051(a)(2)',
        narration: `Stair 2 is out for three days. One ladder to Level 3. Marco wants your OK. What's your call?`,
        sb: { build: 'Storyline multiple choice, 3 options, feedback layer per option with citation.' } },

      { type: 'callout', variant: 'tip', title: 'Walk tomorrow\'s access today',
        body: `Predictable hazards are the ones on the look-ahead: a stair closing, a crew doubling, a lift parking. Walk the access points the afternoon before a crew moves, and fix the plan then.`,
        cite: '1926.32(f); 1926.1051(b)',
        narration: `Predictable hazards live on the look-ahead. A stair closing, a crew doubling, a lift that's going to park in front of the only ladder. Walk tomorrow's access this afternoon, and fix the plan while it's still cheap.` },

      { type: 'callout', variant: 'field-check', title: 'Field check', input: true,
        body: `On your job right now, where is the access plan weakest: a step people hop, a single ladder with two-way traffic, or a way up that gets blocked? Write down one spot and what you'd change.`,
        narration: `On your job right now, where's the access plan weakest? Write down one spot and what you'd change.` },

      { type: 'continue' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm1-l3', title: 'The selection call', minutes: 5, blocks: [
      { type: 'quote', speaker: 'ray', mood: 'pushback',
        text: `A ladder's a ladder. Let 'em grab whatever's closest to the gang box.`,
        narration: `A ladder's a ladder. Let 'em grab whatever's closest to the gang box.` },

      { type: 'art', src: 'assets/art/m1-ladder-types.svg',
        alt: 'Four ladders side by side, labeled A to D: a stepladder, an extension ladder, a fixed ladder and a job-made double-cleat ladder.',
        caption: `Four ladders, four jobs. Which one goes where is your call, not the gang box's.`,
        sb: { visual: 'assets/art/m1-ladder-types.svg (A–D).', search: 'ladder types stepladder extension ladder fixed ladder', build: 'Rise: Image block above a Tabs block.' } },

      { type: 'tabs',
        items: [
          { title: 'A · Stepladder', body: [`<b>Self-supporting.</b> Approve it fully open, spreaders locked, on a level floor.`, `Folded and leaned on a wall is not what it's designed for: send it back. <cite>1926.1053(b)(4)</cite>`] },
          { title: 'B · Extension ladder', body: [`<b>Non-self-supporting.</b> For reaching an upper level.`, `Approve only a length that lands at 1:4 and still extends <b>3 ft above</b> the landing. Module 3 is the setup check.`] },
          { title: 'C · Fixed ladder', body: [`Built into the structure, like our roof hatch ladder.`, `Climbs of 24 ft or more need a safety device, SRL with rest platforms, or cage or well. Module 3.`] },
          { title: 'D · Job-made ladder', body: [`Built on site to the standard. A <b>double-cleat</b> has a center rail for two-way traffic.`, `Never a single-rail ladder. <cite>1926.1053(b)(19)</cite>`] }
        ],
        narration: `Four kinds of ladder on this job, and you decide which one goes where. Stepladders stand on their own, fully open. Extension ladders need the right length to land and extend. Fixed ladders have their own rules. Job-made double-cleats handle two-way traffic. Single-rail ladders never get approved.`,
        sb: { build: 'Rise: Tabs block, 4 tabs.' } },

      { type: 'image', media: 'img_ext_ladder', size: 'inline', caption: `Read the labels before you approve the ladder. They tell you type and rating.`,
        sb: { visual: 'Photo: fiberglass stepladders and an extension ladder with labels showing.', search: 'fiberglass extension ladder label' } },

      { type: 'text', heading: 'Approve the rating against the real load',
        body: [`The duty rating covers <b>person + clothing and PPE + tools + material</b>. Add all of it, then read the label.`,
               `Upchurch policy: <b>Type I or better</b> on our jobs, Type IA for anyone carrying material.`],
        cite: '1926.1053(b)(3); ANSI A14',
        narration: `When you approve a ladder, you're approving a load. The rating covers the person, their PPE, their tools and whatever they're carrying. Add it all up, then read the label. Our company policy is Type One or better, and Type One-A for anyone carrying material.` },

      { type: 'table', title: 'ANSI A14 duty ratings',
        headers: ['Type', 'Duty', 'Rated load'],
        rows: [
          ['IAA', 'Special duty', '375 lb'],
          ['IA', 'Extra heavy duty', '300 lb'],
          ['I', 'Heavy duty', '250 lb'],
          ['II', 'Medium duty', '225 lb'],
          ['III', 'Light duty (household)', '200 lb · not on our jobs']
        ],
        note: `Never approve a load past the maximum intended load or the manufacturer's rated capacity. <cite>1926.1053(b)(3)</cite>`,
        narration: `Here's the scale. Triple-A, three seventy-five. One-A, three hundred. Type One, two fifty. Type Two, two twenty-five. Type Three is a household ladder at two hundred, and it stays off our jobs.`,
        sb: { visual: 'Table beside assets/art/m1-duty-label.svg (label sticker).', build: 'Rise: Table block; optional image of the duty label.' } },

      { type: 'art', src: 'assets/art/m1-duty-label.svg', alt: 'A ladder duty-rating label: Type IA, extra heavy duty, 300 lb.',
        caption: `No label, no way to know the rating. No rating, no approval.` },

      { type: 'mcq', id: 'm1-mcq-duty',
        question: `Nate weighs 210 lb. Boots, PPE and his tool belt add 15. He's about to carry a 47-lb bucket of mud up a Type I ladder to the mezzanine. Your call?`,
        options: [
          { text: 'Send it back: 210 + 15 + 47 = 272 lb, over Type I\'s 250. Swap in a Type IA (300 lb)', correct: true, fb: 'Right. Add everything, then read the label.' },
          { text: 'Approve it: he weighs 210, under 250', correct: false, fb: 'The rating counts everything going up the ladder, not just body weight.' },
          { text: 'Approve it: ratings have a safety factor built in', correct: false, fb: 'The safety factor is the maker\'s margin. Your limit is the label.' }],
        explain: `Duty rating = person + clothing and PPE + tools + materials. A ladder may not be loaded beyond its maximum intended load or the manufacturer\'s rated capacity.`,
        cite: '1926.1053(b)(3); ANSI A14',
        narration: `Quick math before you approve. Nate, his gear, and a bucket of mud, on a Type One. What's your call?`,
        sb: { visual: 'Nate avatar, bucket of mud, ladder label close-up.', build: 'Storyline multiple choice with a calculator layer showing 210 + 15 + 47 = 272 vs 250.' } },

      { type: 'video', media: 'vid_m1',
        caption: `From the US Department of Labor.`,
        watchFor: `Count how many of the fixes are decisions made on the ground: picking, placing, and inspecting the ladder.`,
        narration: `A short one from OSHA. Count how many of the fixes are decisions made on the ground, before anyone climbs. That's your part of the job.`,
        sb: { visual: 'Embedded YouTube video with poster and caption.', search: 'n/a (web video)', build: 'Rise: Multimedia > Embed block (YouTube). Storyline alternative: Web Object.' } },

      { type: 'quote', speaker: 'rosa', mood: 'serious',
        text: `If you're approving ladders for Level 4, near a live panel it's fiberglass. Aluminum is a conductor with rungs on it.`,
        narration: `If you're approving ladders for Level 4, near a live panel it's fiberglass. Aluminum is a conductor with rungs on it.` },

      { type: 'callout', variant: 'receipt', title: 'The receipt', cite: '1926.1053(b)(12)',
        body: `Where the worker or the ladder could contact exposed energized electrical equipment, the ladder needs <b>nonconductive side rails</b>. Your selection call on Level 4: fiberglass.`,
        narration: `If the worker or the ladder could touch exposed energized equipment, the side rails must be nonconductive. Your call on Level 4 is fiberglass, every time.` },

      { type: 'cards', title: 'Myth or field truth: the competent person\'s call', mode: 'myth',
        cards: [
          { front: `"If the safety manager didn't flag it, it's not my call."`, back: `A competent person identifies hazards and has authority to take prompt corrective measures. Seeing it and fixing it is your job.`, verdict: 'myth', cite: '1926.32(f)' },
          { front: `"Under 25 people means one ladder is enough."`, back: `Two-way traffic at the same time also requires a double-cleat ladder or a second ladder.`, verdict: 'myth', cite: '1926.1051(a)(2)' },
          { front: `"Two short ladders lashed together make one long one."`, back: `Not unless the maker designed them to be joined. Send it back for the right length.`, verdict: 'myth', cite: '1926.1053(a)(7)' },
          { front: `"Fiberglass is the right call near live panels."`, back: `Nonconductive side rails are required where the worker or ladder could contact exposed energized equipment.`, verdict: 'truth', cite: '1926.1053(b)(12)' }
        ],
        narration: `Myth or field truth. Flip each card.`,
        sb: { build: 'Rise flashcard grid, 4 cards; front = claim, back = verdict + why + cite.' } },

      { type: 'callout', variant: 'monday', title: 'Monday',
        body: `Walk tomorrow's access with the access-plan card: every 19-inch break, crew size and traffic at each ladder, a clear way up. Then walk the ladder rack and pull any Type III, any unlabeled ladder, and any aluminum ladder headed to electrical work.`,
        narration: `Monday, walk tomorrow's access with the access-plan card. Every nineteen-inch break, the crew size and traffic at each ladder, one way up kept clear. Then walk the ladder rack and pull any Type Three, anything with no label, and any aluminum ladder headed to electrical work.` },

      { type: 'download', title: 'Access-plan card', desc: 'Front: plan access and make the selection call. Back: the setup checks you approve, send back or stop.',
        file: 'jobaids/access-plan-card.html', pdf: 'jobaids/pdf/access-plan-card.pdf' },

      { type: 'continue', label: 'Knowledge check' }
    ] }
  ],

  kc: { title: 'Knowledge check: authority and the access plan', questions: [
    { id: 'm1-kc1', question: `Nate's crew hops a 24-inch step-down at the loading dock all day carrying board. No ramp, runway or hoist. As competent person, what do you require?`, options: [
      { text: 'A stairway or ladder at that point of access', correct: true, fb: 'Right. 19 inches or more.' },
      { text: 'Nothing: it\'s under 6 feet', correct: false, fb: '6 feet is Subpart M. Access is 19 inches.' },
      { text: 'A warning sign at the edge', correct: false, fb: 'A sign doesn\'t give them a way down.' }],
      explain: `A stairway or ladder is required at all personnel points of access with a break in elevation of 19 inches or more, unless a ramp, runway, sloped embankment or personnel hoist is provided.`, cite: '1926.1051(a)' },
    { id: 'm1-kc2', question: `When must your plan provide a double-cleated ladder or two or more ladders? Select all that apply.`, multi: true, options: [
      { text: 'Ladders are the only access for 25 or more employees', correct: true, fb: 'Right. One trigger.' },
      { text: 'A ladder serves simultaneous two-way traffic', correct: true, fb: 'Right. The other trigger.' },
      { text: 'The ladder is longer than 16 feet', correct: false, fb: 'Length isn\'t a trigger for this rule.' }],
      explain: `Double-cleated ladder or two or more separate ladders for 25 or more employees, or when a ladder serves simultaneous two-way traffic.`, cite: '1926.1051(a)(2)' },
    { id: 'm1-kc3', question: `Rosa's crew is about to pull wire beside an open, energized panel on an aluminum extension ladder. Your call?`, options: [
      { text: 'Stop it and swap in a ladder with nonconductive (fiberglass) side rails', correct: true, fb: 'Right. Nonconductive rails near exposed energized equipment.' },
      { text: 'Approve it if they keep one hand off the rails', correct: false, fb: 'The ladder itself can make contact. The rule is about the rails.' },
      { text: 'Approve it once they wear rubber gloves', correct: false, fb: 'PPE doesn\'t change the ladder rule.' }],
      explain: `Ladders shall have nonconductive side rails if they are used where the employee or the ladder could contact exposed energized electrical equipment.`, cite: '1926.1053(b)(12)' },
    { id: 'm1-kc4', question: `The super says, "You're the competent person, but run any changes by me first." What does the competent person definition require you to have?`, options: [
      { text: 'Authority to take prompt corrective measures, without waiting for sign-off', correct: true, fb: 'Right. Fix it now, then tell Marco what you did.' },
      { text: 'A degree or professional certificate', correct: false, fb: 'That describes a qualified person, not a competent person.' },
      { text: 'Five years on the job', correct: false, fb: 'No set years. Capability plus authority.' }],
      explain: `A competent person is capable of identifying existing and predictable hazards and has authorization to take prompt corrective measures to eliminate them.`, cite: '1926.32(f)' }
  ] }
});
