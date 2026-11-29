/* ==========================================================================
   Module 0 — Start here: the lift is not the hazard, the day is (15 min · Rise)
   Voice: Tasha, lead hand and the site's MEWP supervisor, first person.
   ========================================================================== */
COURSE.addModule({
  id: 'm0', num: 0, title: 'Start here: the lift is not the hazard, the day is', minutes: 15,
  build: 'Rise',
  tagline: 'Check it. Plan it. Tie to the platform. Know how you get down.',
  hero: 'img_m0_hero',
  objectives: [
    'Describe why MEWP incidents keep happening on jobs where everyone "knows how to run a lift."',
    'Explain the four-step path to running a MEWP on an Upchurch job: this theory course, hands-on training, a practical evaluation and familiarization on each make and model.',
    'Tell the difference between an operator, an occupant and a supervisor, and what each one owes the crew.'
  ],
  citations: ['29 CFR 1926.21(b)(2)', '29 CFR 1926.453(b)(2)(ii)', '29 CFR 1926.454', 'ANSI/SAIA A92.22', 'ANSI/SAIA A92.24', 'NIOSH, Aerial lift deaths 2011–2014'],
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm0-l1', title: 'Why this matters', minutes: 8, blocks: [
      { type: 'hero', kicker: 'Module 0 · Start here', title: 'The lift is not the hazard. The day is.',
        text: `Wet ground, a hot line, a beam you didn't see, a schedule that won't wait. Fifteen minutes to see what this course is for.`,
        media: 'img_m0_hero',
        narration: `Welcome back to Riverside. The steel's topped out, and now the whole job lives on lifts. Booms on the curtain wall, scissors in the atrium. Let's talk about why that changes everything, and what this course is for.`,
        sb: { visual: 'Full-bleed photo: boom lifts at a building facade, workers in harnesses in the baskets.', search: 'boom lift construction curtain wall', build: 'Rise: Cover page + Banner block with image overlay.' } },

      { type: 'quote', speaker: 'ray', mood: 'pushback',
        text: `I've run every lift on the market. Booms, scissors, the old ones with no computer. What's a course going to tell me?`,
        narration: `I've run every lift on the market. Booms, scissors, the old ones with no computer. What's a course going to tell me?` },
      { type: 'quote', speaker: 'tasha', mood: 'calm',
        text: `Probably nothing about the joystick. A lot about the ground under it, the steel over it, and the wire next to it.`,
        narration: `Probably nothing about the joystick. A lot about the ground under it, the steel over it, and the wire next to it. I'm Tasha, lead hand, and on this job I supervise the lifts. Ray's right that he can drive. That's not what hurts people.` },

      { type: 'text', heading: 'What this course is really about',
        body: [`The controls are easy. People get hurt by what's around the machine: soft ground, a slope, a duct overhead, a power line, wind, a lanyard clipped to the wrong thing.`,
               `Four habits carry this course: <b>check it</b>, <b>plan it</b>, <b>tie to the platform</b>, and <b>know how you get down</b>.`],
        narration: `The controls are easy. Most of you learned them in ten minutes. People get hurt by what's around the machine. Soft ground. A slope. A duct overhead. A power line. Wind. A lanyard clipped to the wrong thing. Four habits carry this whole course. Check it. Plan it. Tie to the platform. Know how you get down.` },

      { type: 'poll', id: 'm0-poll-walkaround',
        question: `Be honest. Last month, how often did you go up in a lift without a real walkaround first?`,
        options: [
          { label: 'Never. I walk it every shift.', pct: 22 },
          { label: 'Once or twice', pct: 34 },
          { label: 'Most days, if someone used it yesterday', pct: 31 },
          { label: 'What walkaround?', pct: 13 }
        ],
        note: `Scripted peer results for this course. Most operators who answer honestly skip it when "somebody ran it yesterday." Module 3 is about why yesterday doesn't count.`,
        narration: `Pick the one that's true, not the one that sounds good. Nobody sees your answer but you.`,
        sb: { visual: 'Four large tap targets; bar chart animates in after choice.', search: 'construction worker boom lift inspection', build: 'Storyline: freeform pick-one, unscored. Results layer shows static bars (22/34/31/13). Variable Poll_M0 stored for the M9 debrief.' } },

      { type: 'stats',
        items: [
          { value: '87', label: 'workers killed operating an aerial lift or scissor lift in four years (all industries)', source: 'NIOSH, from BLS data, 2011–2014' },
          { value: '48', label: 'of those 87 deaths were falls from one level to another', source: 'NIOSH, from BLS data, 2011–2014' },
          { value: '142', label: 'construction workers killed and 1,450 injured in incidents involving aerial lifts', source: 'CPWR, from BLS data, 2011–2016' }
        ],
        note: `Behind each number is a crew that went home short. The causes repeat: falls, tip-overs, crushing and power lines. Every one has a known, cheap fix, and you'll practice all of them.`,
        narration: `Eighty-seven workers killed on aerial lifts and scissor lifts in four years. More than half of them fell. In construction alone, over a hundred and forty deaths and fourteen hundred injuries in six years. The causes repeat. Falls, tip-overs, crushing, power lines. And every one of them has a fix you can do on a Monday.`,
        sb: { visual: 'Three stat tiles, numbers count up.', search: 'safety statistics icons', build: 'Rise: Statement block or three-column Image & Text. Verify NIOSH (cdc.gov/niosh/falls/aerial-lift) and CPWR fact sheet before each rollout.' } },

      { type: 'table', title: 'Riverside Medical Office, envelope phase',
        headers: ['', 'Where the lifts work'],
        rows: [
          ['Curtain wall', 'East and north faces, from 60-ft telescopic and 45-ft articulating boom lifts'],
          ['Atrium', 'Three stories of MEP rough-in from electric scissor lifts under ducts, the sprinkler main and joists'],
          ['Roof', 'Two atrium skylights set from a boom reaching over the parapet'],
          ['North lot', 'Slopes toward River Road; soft fill behind the new curb after two days of rain'],
          ['Utilities', 'Energized 13.2 kV line along River Road, about 30 ft from the north face'],
          ['Schedule', 'Dried in before the first freeze. Glazing is the critical path']
        ],
        note: `Riverside and everyone on it are fictional composites.`,
        narration: `Here's the job. Booms on the curtain wall, scissors in the atrium, a skylight set over the parapet, a sloped lot that turned soft after the rain, and a live line along River Road. Keep that line in mind. It shows up a lot.` },

      { type: 'charintro', characters: ['tasha', 'ray', 'dee', 'marco', 'nina', 'vic', 'owen', 'safety'],
        narration: `Meet the crew. Me, Tasha. Ray, our foreman, twenty-eight years in. Dee, our apprentice, brand new to scissor lifts. Marco, the superintendent, with the freeze breathing down his neck. Nina, who runs the glazing crew and two of the booms. Vic, the electrical foreman, who owns the atrium scissors and respects that line on River Road. Owen, from the rental yard, who delivers the machines and knows every one of them. And Jordan, our safety manager, who signs your practical evaluation.`,
        sb: { visual: 'Eight character cards with illustrated avatars, name, role, one line.', search: 'construction worker portrait hard hat', build: 'Rise: Flashcard grid (8). Storyline: character states for each.' } },

      { type: 'quote', speaker: 'dee', mood: 'worried',
        text: `Honestly? I had a two-minute walk-through on the scissor. I watch what Ray does up there.`,
        narration: `Honestly? I had a two-minute walk-through on the scissor. I watch what Ray does up there.` },

      { type: 'callout', variant: 'note', title: 'Follow the threads',
        body: `Ray clips his lanyard to the building steel "because it's stronger than that little ring." Dee is driving a scissor she's never been shown. Both show up again. Watch for the moment someone could have said something.`,
        narration: `Two threads to follow. Ray clips to the building steel because, in his words, it's stronger than that little ring. And Dee is running a scissor nobody really showed her. Both come back. Watch for the moment someone could have said something.` }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm0-l2', title: 'How this course works, and what comes after it', minutes: 7, blocks: [
      { type: 'mcq', id: 'm0-q-when',
        question: `Gut check before we explain anything. You pass this course's final exam on Friday. When can you run the 60-ft boom on the north face?`,
        options: [
          { text: `Friday afternoon. The certificate makes it official.`, correct: false, fb: `Close, but no. The certificate covers the theory part only.` },
          { text: `After hands-on training, a signed practical evaluation, and familiarization on that make and model.`, correct: true, fb: `Right. Theory, then hands-on, then a qualified evaluator watches you, then you learn that specific machine.` },
          { text: `As soon as your foreman says you're good.`, correct: false, fb: `Your foreman can assign you. Authorization comes after training, evaluation and familiarization.` }
        ],
        explain: `Only authorized persons run an aerial lift. ANSI/SAIA A92.24 makes operator training theory plus hands-on practice plus an evaluation, and requires familiarization before you run a model you haven't used.`,
        cite: '1926.453(b)(2)(ii); ANSI/SAIA A92.24',
        narration: `Before I explain how this works, take a guess.`,
        sb: { build: 'Storyline: pick-one, feedback layers per option, unscored. Rise alternative: Knowledge Check block.' } },

      { type: 'process', title: 'The four-step path to running a MEWP here',
        steps: [
          { title: '1 · Theory (this course)', body: `Hazards, rules, inspection, risk assessment, fall protection, power lines, rescue. About five hours, at your own pace.` },
          { title: '2 · Hands-on training', body: `On a machine of the group and type you'll run, with a qualified trainer. Controls, travel, positioning, emergency lowering.` },
          { title: '3 · Practical evaluation', body: `A qualified evaluator watches you do it for real and signs the operator practical evaluation form. Pass or redo.` },
          { title: '4 · Familiarization', body: `Before you run a make or model you haven't used: manual on board, controls, safety devices, emergency lowering, ratings and anything special about that machine.` }
        ],
        narration: `Here's the path. One, this course: the theory. Two, hands-on training on the kind of machine you'll run. Three, a practical evaluation, where a qualified evaluator watches you and signs off. Four, familiarization on every make and model before you run it the first time. Skip any one of those and you're not authorized. That's not paperwork. That's how you find out where the emergency lowering is before you need it.`,
        sb: { visual: 'Four-step path graphic: book → hands on controls → clipboard sign-off → machine with checklist.', search: 'aerial lift training instructor', build: 'Rise: Process block, 4 steps, icon per step. Storyline: 4 tabs with next gating.' } },

      { type: 'tabs',
        items: [
          { title: 'Operator', body: [`<b>Who:</b> the person at the controls.`, `<b>Owes the crew:</b> a pre-start inspection, a workplace check before going up, staying inside the ratings, and knowing how to get everyone down. Theory + hands-on + evaluation + familiarization.`] },
          { title: 'Occupant', body: [`<b>Who:</b> anyone else on the platform.`, `<b>Owes the crew:</b> fall protection on, feet on the floor, eyes overhead, and knowing how to use the platform controls and emergency stop if the operator can't. Gets this course plus a briefing on that machine.`] },
          { title: 'Supervisor', body: [`<b>Who:</b> the foreman or lead who assigns the work.`, `<b>Owes the crew:</b> only trained, evaluated, familiarized operators; briefed occupants; a risk assessment and a rescue plan before anyone goes up; and stopping a lift that isn't right.`] }
        ],
        narration: `Three roles, and you might wear all three in a week. The operator runs the machine. The occupant rides along, and still has to know how to bring it down if the operator can't. The supervisor puts people on machines, and owns the plan before anyone leaves the ground. Open each tab.`,
        sb: { build: 'Rise: Tabs block (3 tabs). Storyline: 3 buttons with layers. Cite ANSI/SAIA A92.22 and A92.24 roles in the build note.' } },

      { type: 'coursemap',
        narration: `Here's the map. Ten modules and a final exam, about five hours. Each module runs fifteen to thirty-five minutes, and the course bookmarks where you stop. Do one at lunch, pick up the next tomorrow.`,
        sb: { visual: 'Riverside envelope-phase timeline: modules as phases of the job.', search: 'construction schedule timeline', build: 'Rise: Timeline or Process block generated from the module list.' } },

      { type: 'accordion',
        items: [
          { title: 'How every module runs', body: `Decide first: most lessons open with a call you might get wrong. Then the why, with the rule as a receipt. Then something you can use Monday.` },
          { title: 'Knowledge checks', body: `3 to 5 practice questions at the end of Modules 1 through 8. Not graded. Feedback says why and cites the rule.` },
          { title: 'Final exam', body: `35 scenario questions from Riverside. You need 80% <b>and every one of the 7 critical items</b>, like tying to the platform and power-line distance. 3 attempts. Miss one and the course sends you back to that module first.` },
          { title: 'The practical evaluation', body: `Eight items, observed on a real machine: pre-start inspection, familiarization, risk assessment, tie-off, driving and positioning, power-line distance, emergency lowering, briefing an occupant.` },
          { title: 'What the certificate means', body: `It says you finished the theory. It does <b>not</b> authorize you to run a lift. The signed practical evaluation and familiarization do that.` }
        ],
        narration: `Open these when you want the details. The one to read twice is the last one. The certificate at the end says you finished the theory. It doesn't put you in the seat. The practical evaluation and familiarization do.` },

      { type: 'callout', variant: 'warning', title: 'The certificate is not the authorization',
        body: `Only authorized persons run a lift. This course is the theory. Your authorization comes after hands-on training, a signed practical evaluation and familiarization on each make and model you'll run.`,
        cite: '1926.453(b)(2)(ii); ANSI/SAIA A92.24',
        narration: `One more time, because people get this wrong. Passing this course does not authorize you to run a lift. The practical evaluation and familiarization do.` },

      { type: 'reflect', id: 'm0-gut-lift',
        prompt: `Gut check: which lift on your job would you least want to be in if it quit at full height? Why?`,
        placeholder: `Only you see this. Which machine, where, and what worries you about it.`,
        narration: `Gut check. Only you will see this. Which lift on your job would you least want to be in if it quit at full height? And why?`,
        sb: { build: 'Storyline text-entry (variable Gut_M0), ungraded; or Rise open-ended Knowledge Check.' } },

      { type: 'callout', variant: 'monday', title: 'Before Monday',
        body: `Walk to the lift you'll use next. Find the manual box and open it. Is the operator's manual in there, for that make and model? Find the ground controls and the emergency lowering. If you can't find them, ask before you go up.`,
        narration: `Before Monday, walk to the lift you'll use next. Find the manual box and open it. Is the manual for that make and model actually in there? Then find the ground controls and the emergency lowering. If you can't find them, ask before you go up. You'll need that in Module 8.` }
    ] }
  ]
});
