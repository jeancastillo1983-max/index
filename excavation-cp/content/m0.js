/* ==========================================================================
   Module 0 — Start here: why you, why the dirt (15 min · Rise)
   Objectives: why cave-ins kill and why the competent person is the last line
   of defense in a trench; how the course works, including the field sign-off.
   ========================================================================== */
COURSE.addModule({
  id: 'm0', num: 0, title: 'Start here: why you, why the dirt', minutes: 15,
  build: 'Rise',
  tagline: 'You already know how to dig. This is about what the dirt is about to do.',
  hero: 'img_m0_hero',
  objectives: [
    'Explain why trench cave-ins are deadly and why the excavation competent person is the last line of defense.',
    'Describe how the course works, including the field sign-off required before designation.'
  ],
  citations: ['29 CFR 1926.650(b)', '29 CFR 1926.32(f)', '29 CFR 1926.651(k)', 'NIOSH Science Blog: Preventing Trenching Fatalities (2019)', 'NIOSH Trenching and Excavation Safety'],
  jobAids: [{ title: 'Field verification sign-off', file: 'jobaids/field-verification-signoff.html',
              pdf: 'jobaids/pdf/field-verification-signoff.pdf', desc: 'The eight field items your safety manager signs before you are designated.' }],
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm0-l1', title: 'Why you', minutes: 8, blocks: [
      { type: 'hero', kicker: 'Module 0 · Start here', title: 'Why you, why the dirt',
        text: `You've been named the person who reads the hole before anyone climbs in. Fifteen minutes on what that means.`,
        media: 'img_m0_hero',
        narration: `Welcome to Riverside. If you're here, somebody looked at your crew and decided you're the one who should be reading the dirt before anybody climbs down into it. Let's talk about why that matters, and why it's you.`,
        sb: { visual: 'Full-bleed photo: crew laying pipe inside a trench box, everyone in full PPE, excavator in the background.', search: 'trench box pipe laying construction', build: 'Rise: Cover page + Banner block with image overlay.' } },

      { type: 'quote', speaker: 'ray', mood: 'pushback',
        text: `Twenty-eight years. We've never had a cave-in. Not once.`,
        narration: `That's Ray. Foreman. Twenty-eight years in, and he's proud of that record. You'll hear that line from Ray a lot.` },
      { type: 'quote', speaker: 'tasha', mood: 'calm',
        text: `I believe him. I also know that's exactly what everybody says the day before.`,
        narration: `And that's me, Tasha. Lead hand, newly designated excavation competent person on this job. Ray's not lying about his record. That's not what this course is about.` },

      { type: 'mcq', id: 'm0-q-depth',
        question: `Decide first. Your crew's storm lateral is 6 feet deep in stiff clay that's been standing straight all morning. Can someone go in without a box, a slope or shoring?`,
        options: [
          { text: `Yes. Good clay stands. It's been fine all morning.`, correct: false, fb: `That's the most common last sentence in a cave-in report. Standing all morning says nothing about the next minute.` },
          { text: `No. At 5 feet or more, everyone in the trench needs a protective system unless it's entirely in stable rock.`, correct: true, fb: `Right. Clay isn't rock. At 6 feet the trench needs sloping, shoring or a shield before anyone goes in.` },
          { text: `Only if they're in and out in under ten minutes.`, correct: false, fb: `The wall doesn't check the clock. Short jobs get people killed because they feel too short to protect.` }
        ],
        explain: `Protection is required at 5 feet and deeper, unless the excavation is entirely in stable rock. Under 5 feet, the competent person still has to look and decide.`,
        cite: '1926.652(a)(1)',
        narration: `Before I tell you anything, make a call.`,
        sb: { build: 'Storyline: pick-one, feedback layer per option, unscored. Rise alternative: Knowledge Check block.' } },

      { type: 'stats',
        items: [
          { value: '3,000 lb', label: 'what one cubic yard of dirt can weigh: about a compact car', source: 'NIOSH, Preventing Trenching Fatalities (2019)' },
          { value: '19 a year', label: 'average trenching deaths in construction, 2013–2017 (97 in five years)', source: 'NIOSH bulletin, from BLS CFOI data' },
          { value: '373', label: 'trenching deaths 2003–2017; more than 80% in construction', source: 'NIOSH Trenching and Excavation Safety' }
        ],
        note: `And no downward trend from 2008 to 2018. The fixes are known, and none of them are new. They just have to be in the hole before people are.`,
        narration: `One cubic yard of dirt can weigh three thousand pounds. That's a car, and a wall can drop several of them on someone in a second. Nineteen people a year, on average, die in construction trenches. And the number hasn't been going down. That's not because nobody knows the rule. It's because somebody looked at a straight wall and decided it would hold.`,
        sb: { visual: 'Three stat tiles; a compact-car silhouette beside a cube of soil for the first tile.', search: 'soil cubic yard weight icon car', build: 'Rise: Statement block or three-column Image & Text. Numbers verified against NIOSH (2019 bulletin; topic page).' } },

      { type: 'text', heading: 'Why the competent person is the last line of defense',
        body: [`Spoil creeps to the edge. Rain loosens a face overnight. The box gets dragged ahead and nobody's inside it.`,
               `Trenches change by the hour. The competent person is the one there every day with the eyes to catch it and the <b>authority to fix it</b>, before anyone climbs in.`],
        narration: `Here's the thing about a trench. It's never the same hole twice. Spoil creeps toward the edge. Rain soaks a face overnight. The box gets pulled ahead and the crew keeps working behind it. You're the one who's there every day, who can see the change, and who's allowed to stop the work until it's fixed. The engineer designs. The safety manager visits. You're the one standing at the edge at six-thirty.`,
        sb: { visual: 'Simple three-panel strip: spoil at edge, rain overnight, box pulled ahead.', search: 'trench excavation rain spoil pile', build: 'Rise: Text block with 3-image gallery.' } },

      { type: 'accordion', title: 'The two halves of the title',
        items: [
          { title: 'You can see it', body: `You can identify <b>existing and predictable</b> hazards: the crack that's there now, and the wall that will move when the rain hits or the truck backs up.` },
          { title: 'You can fix it', body: `Your employer has given you the <b>authority to take prompt corrective measures</b>: stop work, pull people out, call for the box, move the spoil. Now, not at the next meeting.` }
        ],
        narration: `OSHA's definition has two halves. You can see existing and predictable hazards. And you're authorized to fix them promptly. One without the other isn't a competent person.`,
        sb: { build: 'Rise: Accordion, 2 items. Citation chip 1926.650(b) on the second item feedback.' } },

      { type: 'callout', variant: 'field-check', title: 'Field check',
        body: `Think of the last trench you saw someone climb into. Who checked it first? What did they check? Who could have stopped it?`,
        input: true,
        narration: `Take a second with this. Not the textbook answer. The last trench you actually saw somebody climb into.` },

      { type: 'video', media: 'vid_m0',
        caption: `From federal trench safety outreach.`,
        watchFor: `Watch for how fast it happens, and what was missing before anyone went in.`,
        narration: `Watch this short video. Notice how fast a wall lets go, and what wasn't there before anyone went in.`,
        sb: { visual: 'Embedded YouTube video with poster and caption.', search: 'n/a (web video)', build: 'Rise: Multimedia > Embed block (YouTube). Storyline alternative: Web Object.' } },

      { type: 'continue', label: 'Meet the job and the crew' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm0-l2', title: 'How this course works', minutes: 7, blocks: [
      { type: 'text', heading: 'Welcome to the dirt side of Riverside',
        body: [`Same project as the rest of our training: Riverside Medical Office. This time we're below grade.`,
               `Elevator pit. Footings. A storm lateral to the detention vault. A sanitary tie-in 11 feet down under Riverside Avenue, on a one-weekend permit that can't move.`],
        narration: `One project runs through this whole course: Riverside Medical Office. Steel's going up, but we're working below it. An eight-foot elevator pit. Footings and grade beams. A storm lateral across the north lot. And the big one: a sanitary tie-in eleven feet down, under Riverside Avenue, on a one-weekend lane closure the city won't move.`,
        sb: { visual: 'Site plan illustration of the Riverside lot and street with the four excavations called out.', search: 'construction site plan utilities trench', build: 'Rise: Text block + image.' } },

      { type: 'table', title: 'The site work at a glance',
        headers: ['', 'Riverside Medical Office'],
        rows: [
          ['Foundations', 'Spread footings and grade beams; elevator pit 8 ft below slab'],
          ['Storm lateral', 'North lot to the detention vault; stiff clay, 6 to 7 ft deep'],
          ['Sanitary tie-in', 'City main 11 ft deep under Riverside Ave; old fill and sand, traffic, groundwater about 9 ft'],
          ['Schedule', '2 weeks behind; the lane-closure permit is one weekend'],
          ['Daily rhythm', '6:30 a.m. huddle; first trench inspection before anyone goes in']
        ],
        note: `Riverside and everyone on it are fictional composites.`,
        narration: `Keep a few of these in mind. Eleven feet, in old fill, next to traffic, with water at nine feet. That one will get its own weekend at the end of the course.` },

      { type: 'charintro', characters: ['tasha', 'ray', 'wes', 'nina', 'dee', 'marco', 'safety'],
        narration: `Meet the crew. Me, Tasha, the new competent person. Ray, our foreman, who's never had a cave-in and will tell you so. Wes, who's run an excavator for twenty-two years and reads dirt through the bucket. Nina, our pipe layer, who spends her whole day in the bottom of the trench. Dee, second-year apprentice, who watches everything we do. Marco, our superintendent, with the city and the owner both on his phone. And Jordan, our safety manager, who signs off on me in the field.`,
        sb: { visual: 'Seven character cards with illustrated avatars, name, role, one line.', search: 'construction worker portrait hard hat (Content Library photo characters)', build: 'Rise: Flashcard grid or Image & Text x7. Storyline: character states for each.' } },

      { type: 'quote', speaker: 'nina', mood: 'calm',
        text: `I'm the one at the bottom. I trust whoever checked the hole that morning. Make it worth it.`,
        narration: `Remember that. Nina doesn't read the walls from down there. She trusts that you did.` },

      { type: 'process', title: 'How every module works',
        steps: [
          { title: 'Decide first', body: `Most lessons open with a call you have to make. You'll miss some. That's on purpose: the miss is where the learning starts.` },
          { title: 'See the rule behind it', body: `After you decide, you see why. Subpart P citations show up as receipts, not lectures.` },
          { title: 'Take something Monday', body: `Every module ends with something you can use on site: a checklist, a field card, words for a hard conversation.` },
          { title: 'Prove it in a real trench', body: `Your safety manager watches you do it for real before you're designated.` }
        ],
        narration: `Every module runs the same way. You decide first. Then you see the rule behind it. Then you get something you can use Monday. And at the end, you prove it in a real trench.`,
        sb: { build: 'Rise: Process block, 4 steps, icon per step.' } },

      { type: 'coursemap',
        narration: `Here's the map. Ten modules and a final exam, about six hours total. The course bookmarks where you stop, so you can do a module at lunch and pick up the next one tomorrow.`,
        sb: { visual: 'Riverside site-work timeline: modules as phases of the dig.', search: 'construction schedule timeline', build: 'Rise: Timeline or Process block generated from the module list.' } },

      { type: 'accordion',
        items: [
          { title: 'Time and bookmarking', body: `About 6 hours in 11 parts. Modules run 15 to 50 minutes. The course remembers where you stopped.` },
          { title: 'Already know it? Test out', body: `Some lessons start with a short test-out. Get every question right and that lesson is marked done. Experience counts here.` },
          { title: 'Knowledge checks', body: `3 to 5 practice questions after Modules 1 through 8. Not graded. Feedback tells you why and cites the rule.` },
          { title: 'Final exam', body: `40 questions, mostly Riverside scenarios. You need 80% <b>and all 8 critical items</b>, like protection at 5 feet, egress within 25 feet and stop work. 3 attempts.` },
          { title: 'Field verification', body: `Your safety manager watches you check locates, classify soil, pick and verify a protective system, inspect a trench, walk the emergency plan and hold a stop-work talk. Eight items.` },
          { title: 'What the certificate means', body: `It says you finished the knowledge part. It does <b>not</b> make you the competent person. Your employer does that, after the field sign-off.` }
        ],
        narration: `Open these when you want the details. The one to read twice is the last one. The certificate does not make you the competent person. Your employer does, after your safety manager signs off on you in the field.` },

      { type: 'callout', variant: 'warning', title: 'The certificate is not the designation',
        body: `You're the competent person when two things are true: you can identify existing and predictable hazards, and your employer has given you authority to fix them promptly. This course builds the first. The field sign-off and your employer grant the second.`,
        cite: '1926.650(b)',
        narration: `I'll say it once more because people get it wrong. Passing a course doesn't make you competent. Seeing the hazards, and having the authority to fix them, does.` },

      { type: 'download', title: 'Field verification sign-off',
        desc: `The eight things your safety manager will watch you do in a real excavation. Look at it now so nothing's a surprise.`,
        file: 'jobaids/field-verification-signoff.html', pdf: 'jobaids/pdf/field-verification-signoff.pdf',
        narration: `Here's the sign-off sheet. Eight items. Read it now, so you know what you're working toward.` },

      { type: 'callout', variant: 'monday', title: 'Before Monday',
        body: `Ask your safety manager two things: who signs your field verification, and what you'll be authorized to stop, pull people out of and spend money on once you're designated. Write the answers down.`,
        narration: `Before Monday, ask your safety manager two questions. Who signs your field verification? And what, exactly, will you be allowed to stop, pull people out of and spend money on once you're designated? Get it in writing if you can. You'll need it in Module 2.` }
    ] }
  ]
});
