/* ==========================================================================
   Module 1 — The dust you can't see (15 min · Rise + Storyline)
   Course orientation + why respirable crystalline silica matters, PEL/AL,
   scope, and the competent person's job under 1926.1153(g)(4).
   Voice: Tasha, the designated silica competent person, first person, peer to peer.
   ========================================================================== */
COURSE.addModule({
  id: 'm1', num: 1, title: 'The dust you can\'t see', minutes: 15,
  build: 'Rise + Storyline',
  tagline: 'The cloud you can see is the big stuff. The dust that hurts you is the part you can\'t.',
  hero: 'img_m1_hero',
  objectives: [
    'Explain how respirable crystalline silica harms workers (silicosis, lung cancer, COPD, kidney disease, TB risk) and why you can\'t judge exposure by looking.',
    'State the permissible exposure limit (50 µg/m³) and action level (25 µg/m³) as 8-hour time-weighted averages, and when the standard applies.',
    'Describe the competent person\'s role: frequent and regular inspections of job sites, materials and equipment to implement the written exposure control plan, with authority to take prompt corrective measures.'
  ],
  citations: ['29 CFR 1926.1153(a)', '29 CFR 1926.1153(b)', '29 CFR 1926.1153(c)', '29 CFR 1926.1153(d)', '29 CFR 1926.1153(g)(4)', '29 CFR 1926.1153(i)(1)'],
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm1-l1', title: 'Decide first: what\'s in the air at 7:05', minutes: 6, blocks: [
      { type: 'hero', kicker: 'Module 1 · The dust you can\'t see', title: 'What\'s in the air at 7:05',
        text: 'Riverside, Level 1. The core rig is running, the floor looks clean. Before I tell you anything, make a call.',
        media: 'img_m1_hero',
        narration: 'Welcome back to Riverside. Level one, five after seven. The core rig is running and the floor looks clean. Before I tell you anything, I want you to make a call.',
        sb: { visual: 'Full-bleed photo: concrete cutting or core drilling with water, worker in full PPE.', search: 'concrete core drilling water construction worker', build: 'Rise: Cover page + Banner block with image overlay.' } },

      { type: 'quote', speaker: 'tasha', mood: 'calm',
        text: 'I\'m Tasha. Lead hand, and the silica competent person on this job. That means the written plan is mine to run, every day, on the floor.',
        narration: 'I\'m Tasha. Lead hand, and the silica competent person on this job. That means the written plan is mine to run, every day, on the floor.' },

      { type: 'mcq', id: 'm1-q-decide',
        question: 'Sal\'s core rig is running wet. Twenty feet away, Dee is sweeping up yesterday\'s grinding dust with a push broom. The air looks clear. Is anyone over the action level?',
        options: [
          { text: 'No. The air looks clear, so exposure is low.', correct: false, fb: 'That\'s the trap. The dust that hurts you is too small to see. Clear-looking air proves nothing.' },
          { text: 'Only Sal. He\'s the one cutting concrete.', correct: false, fb: 'Sal\'s running water at the bit, which is his Table 1 control. Dee\'s dry broom is the bigger question.' },
          { text: 'You can\'t tell by looking. But dry sweeping is a red flag I\'d fix right now.', correct: true, fb: 'Right. You can\'t see respirable dust. You can see the practices that make it, and dry sweeping is one of them.' }
        ],
        explain: 'Exposure is measured, or controlled by following Table 1. Your eyes can\'t measure it. What you can do is spot the practices that put dust in the air, like dry sweeping, and fix them.',
        cite: '1926.1153(f)(1)',
        narration: 'Here\'s your call. Sal\'s core rig is running wet. Twenty feet away, Dee is sweeping yesterday\'s grinding dust with a push broom. The air looks clear. Is anybody over the action level?',
        sb: { visual: 'Small illustration or photo of a clean-looking slab with a broom; three answer buttons.', search: 'worker sweeping concrete floor broom', build: 'Storyline: pick-one, unscored, feedback layer per option. Rise alternative: Knowledge Check block (multiple choice).' } },

      { type: 'text', heading: 'Why I asked',
        body: ['Most of us learned to judge dust by the cloud. If you could see it, you dealt with it. If you couldn\'t, you were fine.',
               'Silica turned that upside down. The particles that do the damage are the ones you <b>can\'t</b> see. So we manage the work, not the look of the air.'],
        narration: 'Most of us learned to judge dust by the cloud. If you could see it, you dealt with it. If you couldn\'t, you were fine. Silica turns that upside down. The particles that do the damage are the ones you can\'t see. So we manage the work, not the look of the air.' },

      { type: 'charintro', characters: ['tasha', 'ray', 'dee', 'marco', 'safety', 'sal', 'wes'],
        narration: 'Meet the crew. Me, Tasha, running the silica plan. Ray, our foreman, twenty-eight years in, who has cut a lot of concrete dry. Dee, our second-year apprentice, who ends up sweeping after everybody. Marco, our super, juggling the owner and the schedule. Jordan, our safety manager, who owns the written plan and the respirator program. Sal, the concrete cutter, who is proud of his water setup. And Wes, the flooring sub\'s foreman, who needs that slab ground and dry, yesterday.',
        sb: { visual: 'Seven character cards with illustrated avatars, name, role, one line each.', search: 'construction worker portrait hard hat', build: 'Rise: Flashcard grid or Image & Text x7. Storyline: character states for each.' } },

      { type: 'quote', speaker: 'ray', mood: 'pushback',
        text: 'Forty years of concrete dust between me and my old man, and we\'re both fine. Now there\'s a plan for sweeping?',
        narration: 'Forty years of concrete dust between me and my old man, and we\'re both fine. Now there\'s a plan for sweeping?' },

      { type: 'callout', variant: 'note', title: 'Follow the thread',
        body: 'Ray says he\'s fine. Notice how often he stops on the stairs. His story runs through all four modules, and so do the chances somebody has to say something.',
        narration: 'Ray says he\'s fine. Watch how often he stops to catch his breath on the stairs. His story runs through all four modules.' },

      { type: 'coursemap',
        narration: 'Here\'s the map. Four short modules and a ten-minute exam, about seventy-five minutes in all. The course bookmarks where you stop, so you can do a module at lunch and pick up the next one tomorrow.',
        sb: { visual: 'Riverside project timeline: modules as phases of the job.', search: 'construction schedule timeline', build: 'Rise: Process or Timeline block generated from the module list.' } },

      { type: 'process', title: 'How this course works',
        steps: [
          { title: 'Decide first', body: 'Most lessons open with a call. You\'ll miss some on purpose. The miss is where it sticks.' },
          { title: 'See the rule behind it', body: 'After you decide, you see why. Citations show up as receipts, not lectures.' },
          { title: 'Take something Monday', body: 'Every module ends with something for the floor: the Table 1 card, an inspection checklist, words for a hard conversation.' },
          { title: 'Prove it on site', body: 'Fifteen exam questions, then Jordan watches you do it for real before you\'re designated.' }
        ],
        narration: 'Every module runs the same way. Decide first. See the rule behind it. Take something you can use Monday. Then prove it on a real site.',
        sb: { build: 'Rise: Process block, 4 steps.' } },

      { type: 'callout', variant: 'warning', title: 'The certificate is not the designation',
        body: 'Passing this course covers the knowledge part. You become the competent person when your employer designates you and gives you authority to take prompt corrective measures, after Jordan signs your field verification.',
        cite: '1926.1153(b); 1926.1153(g)(4)',
        narration: 'One thing up front. Passing this course covers the knowledge part. You become the competent person when your employer designates you and gives you the authority to fix things on the spot, after your safety manager signs off on you in the field.' },

      { type: 'testout', id: 'm1-testout-basics', title: 'You probably already know this',
        text: 'The next lesson covers what silica does to the body. If you\'ve been the silica CP before, get all three right and skip it.',
        skips: ['m1-l2'],
        questions: [
          { question: 'The OSHA permissible exposure limit for respirable crystalline silica in construction is…', options: [
            { text: '50 µg/m³ as an 8-hour time-weighted average', correct: true, fb: 'Right. The action level is half that: 25 µg/m³.' },
            { text: '25 µg/m³ as an 8-hour time-weighted average', correct: false, fb: '25 is the action level. The PEL is 50.' },
            { text: '100 µg/m³ as a 15-minute limit', correct: false, fb: 'No. The PEL is 50 µg/m³ averaged over 8 hours.' }] },
          { question: 'The silica competent person must be able to identify existing and ______ hazards, and have authority to take prompt corrective measures.', options: [
            { text: 'foreseeable', correct: true, fb: 'Right. Tomorrow\'s dust is part of the job.' },
            { text: 'reported', correct: false, fb: 'Not just reported ones. You go find them.' },
            { text: 'measured', correct: false, fb: 'You don\'t need a sample to see a dry saw. Existing and foreseeable.' }] },
          { question: 'Which disease is NOT one of the effects silica training has to cover?', options: [
            { text: 'Hearing loss', correct: true, fb: 'Right. Noise does that. Silica hits the lungs, the immune system and the kidneys, and causes cancer.' },
            { text: 'Kidney effects', correct: false, fb: 'Kidney effects are on the list, along with cancer, lung effects and immune system effects.' },
            { text: 'Lung cancer', correct: false, fb: 'Cancer is on the list. Silica is a known cause of lung cancer.' }] }
        ],
        narration: 'If you\'ve been the silica competent person before, take these three. Get them all right and you can skip the next lesson.',
        sb: { build: 'Storyline: 3-question quiz; on 100% set M1_TestOut = true and mark lesson m1-l2 complete. Rise: Knowledge Check x3 + Continue button with conditional (Storyline block).' } },

      { type: 'continue', label: 'What the dust does' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm1-l2', title: 'What the dust does', minutes: 5, blocks: [
      { type: 'text', heading: 'Where it comes from',
        body: ['Concrete, block, brick, mortar, stone and tile all contain crystalline silica. The rock is harmless on the slab.',
               'Cut, core, grind, drill or chip it, and you make <b>respirable</b> dust: particles small enough to get past your nose and throat and settle deep in your lungs.'],
        narration: 'Concrete, block, brick, mortar, stone and tile all contain crystalline silica. Sitting there on the slab, it\'s harmless. Cut it, core it, grind it, drill it or chip it, and you make respirable dust. Particles small enough to get past your nose and throat and settle deep in your lungs.' },

      { type: 'art', src: 'assets/art/m1-dust-size.svg',
        alt: 'Size comparison: a grain of beach sand next to a respirable dust particle too small to see.',
        caption: 'OSHA: respirable particles are at least 100 times smaller than ordinary sand you\'d find on a beach or playground.',
        narration: 'Look at the scale. OSHA puts it this way: respirable particles are at least a hundred times smaller than ordinary beach sand. The cloud you can see is mostly the big stuff falling out. The part that hurts you hangs in the air, and you can\'t see it.',
        sb: { visual: 'Flat illustration assets/art/m1-dust-size.svg: sand grain vs respirable particle (at least 100x smaller).', search: 'sand grain dust particle size comparison', build: 'Rise: Image block (full width) with caption.' } },

      { type: 'callout', variant: 'tip', title: 'The dust you can\'t see',
        body: 'A clear room after a cut doesn\'t mean clean air. Judge the controls, not the haze: water reaching the blade, a shroud on the tool, a vacuum pulling, nobody sweeping dry.',
        narration: 'A clear room after a cut doesn\'t mean clean air. So don\'t judge the haze. Judge the controls. Water reaching the blade. A shroud on the tool. A vacuum that\'s actually pulling. Nobody sweeping dry.' },

      { type: 'tabs',
        items: [
          { title: 'Silicosis', body: ['Dust scars the lungs. Breathing gets harder, and it doesn\'t heal. No cure; it can disable and kill.', 'Usually it shows up after 10 or more years. Heavy exposure can do it in 5 to 10, or even months.', '<b>What you do:</b> stop the dust at the tool, every cut.'] },
          { title: 'Lung cancer', body: ['Silica causes lung cancer. Smoking on top of it stacks the risk.', '<b>What you do:</b> controls on every task, and respirators where Table 1 says.'] },
          { title: 'COPD', body: ['Chronic obstructive pulmonary disease: a cough that won\'t quit, getting winded on the stairs, a breathing problem that keeps getting worse.', '<b>What you do:</b> take the cough seriously. It\'s what medical surveillance is for.'] },
          { title: 'Kidneys', body: ['Silica exposure is linked to kidney disease. It\'s the one nobody on the crew expects.', '<b>What you do:</b> make sure training covers it. It\'s on the required list.'] },
          { title: 'TB risk', body: ['Silica exposure raises the risk of tuberculosis. That\'s why the medical exam includes a TB test.', '<b>What you do:</b> explain the exam to your crew, so nobody dodges it.'] }
        ],
        narration: 'Here\'s what it does, plainly. Silicosis scars the lungs, usually over ten years or more, faster with heavy exposure, and there\'s no cure. Silica causes lung cancer. It causes COPD, the cough that won\'t quit. It\'s linked to kidney disease. And it raises the risk of tuberculosis. Open each tab. Every one comes with something you can do about it.',
        sb: { visual: 'Five tabs, simple icons (lungs, kidney, shield); no medical images.', search: 'lungs icon simple', build: 'Rise: Tabs block (5 tabs), each with health effect + "What you do".' } },

      { type: 'callout', variant: 'receipt', title: 'The receipt', cite: '1926.1153(i)(1)',
        body: 'Your hazard communication training has to cover at least cancer, lung effects, immune system effects and kidney effects. If your crew only hears "it\'s bad for your lungs," the talk is incomplete.',
        narration: 'Your hazard communication training has to cover at least four things: cancer, lung effects, immune system effects and kidney effects. If your crew only hears it\'s bad for your lungs, the talk isn\'t finished.' },

      { type: 'stats',
        items: [
          { value: '2.3 million', label: 'U.S. workers exposed to respirable crystalline silica on the job', source: 'OSHA' },
          { value: '2 million', label: 'of them are construction workers', source: 'OSHA Fact Sheet FS-3681' },
          { value: '600,000+', label: 'workplaces where those construction workers are exposed', source: 'OSHA Fact Sheet FS-3681' }
        ],
        note: 'Most of the people exposed work where we work. The controls that make those numbers are known, cheap, and already on most of our tools.',
        narration: 'About two point three million workers are exposed to silica on the job, and about two million of them work in construction. That\'s us, on more than six hundred thousand worksites. The controls only protect anybody if somebody on site runs them.',
        sb: { visual: 'Three stat tiles, numbers count up.', search: 'construction concrete dust statistics icons', build: 'Rise: Statement block or three-column Image & Text; numbers from OSHA silica pages and Fact Sheet FS-3681.' } },

      { type: 'quote', speaker: 'ray', mood: 'worried',
        text: 'It\'s the cold. Everybody\'s got a cough this time of year.',
        narration: 'It\'s the cold. Everybody\'s got a cough this time of year.' },

      { type: 'cards', mode: 'myth', title: 'Myth or field truth?',
        cards: [
          { front: '"If I can\'t see the dust, it\'s fine."', verdict: 'myth',
            back: 'Backwards. The respirable particles are the ones you can\'t see. Judge the controls, not the haze.' },
          { front: '"Outside, the wind takes care of it."', verdict: 'myth',
            back: 'Wind moves dust, often onto the next guy. Table 1 still calls for water or a vac outdoors, and a respirator for some tasks.', cite: '1926.1153(c)(1)' },
          { front: '"Wet cutting means no respirator, ever."', verdict: 'myth',
            back: 'Depends on the row. A handheld saw with water indoors still needs APF 10. Check Table 1 for the tool, the place and the hours.', cite: '1926.1153(c)(1) Table 1' },
          { front: '"The dust mask from the truck is a respirator."', verdict: 'myth',
            back: 'A respirator here means one used under a respiratory protection program: medical evaluation, fit test, training.', cite: '1926.1153(e); 1910.134' },
          { front: '"Only sandblasters get silicosis."', verdict: 'myth',
            back: 'Cutting, coring, grinding, chipping and tuckpointing concrete and masonry all make respirable silica. That\'s our everyday work.' },
          { front: '"Short jobs don\'t count."', verdict: 'myth',
            back: 'Short tasks add up. Several Table 1 tasks over four hours in a shift move every one of them to the more-than-4-hours column.', cite: '1926.1153(c)(3)' },
          { front: '"Controls at the tool beat a respirator."', verdict: 'truth',
            back: 'Water or a shroud and vac stops dust for everyone nearby. A respirator protects one person, if it fits.' }
        ],
        narration: 'Myth or field truth. You\'ve heard every one of these on a jobsite. Flip each card.',
        sb: { visual: 'Seven flip cards; front = claim in quotes, back = verdict stamp + why + cite chip.', search: 'n/a', build: 'Rise: Flashcard grid (7 cards). Storyline: flip states.' } },

      { type: 'video', media: 'vid_m1',
        caption: 'Silica hazards in construction.',
        watchFor: 'Watch for how little visible dust it takes. Then watch what the controls look like on the tool.',
        narration: 'Watch for how little visible dust it takes, and what the controls look like right on the tool.',
        sb: { visual: 'Embedded YouTube video with poster and caption.', search: 'n/a (web video)', build: 'Rise: Multimedia > Embed block (YouTube). Storyline alternative: Web Object.' } },

      { type: 'callout', variant: 'field-check', title: 'Field check', input: true,
        body: 'Who on your crew coughs the most in the morning? What task were they on yesterday, and was it wet, vacuumed, or dry?',
        narration: 'Think about your own crew. Who coughs the most in the morning? What were they doing yesterday, and was it wet, vacuumed, or dry? Jot it down. Nobody sees it but you.' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm1-l3', title: 'Your job as the competent person', minutes: 4, blocks: [
      { type: 'mcq', id: 'm1-q-scope',
        question: 'Dee is mixing one small bag of mortar for a patch, outdoors, a few minutes a week. Wes says, "The silica rule covers anything with concrete in it." Is he right?',
        options: [
          { text: 'Yes. Any task with silica-containing material is covered.', correct: false, fb: 'Close, but there\'s a carve-out: exposure that stays below 25 µg/m³ under any foreseeable conditions.' },
          { text: 'Not if exposure will stay below 25 µg/m³ under any foreseeable conditions.', correct: true, fb: 'Right. OSHA names mixing small amounts of mortar or concrete as a task expected to stay below that line.' },
          { text: 'No. The rule only covers cutting and grinding.', correct: false, fb: 'Coring, drilling, chipping, sweeping and more can all put silica in the air. The test is the exposure, not the tool.' }
        ],
        explain: 'The standard covers all occupational exposure to respirable crystalline silica in construction, except where exposure will remain below 25 µg/m³ as an 8-hour TWA under any foreseeable conditions.',
        cite: '1926.1153(a)',
        narration: 'Decide first. Is Wes right?',
        sb: { build: 'Storyline: pick-one, unscored, feedback layer per option. Rise: Knowledge Check block.' } },

      { type: 'table', title: 'Two numbers to know',
        headers: ['', 'Level', 'What it means for you'],
        rows: [
          ['Action level', '25 µg/m³, 8-hr TWA', 'The scope line. Below it under any foreseeable conditions, the rule doesn\'t apply. At or above it, monitoring obligations kick in on the assessment route.'],
          ['Permissible exposure limit (PEL)', '50 µg/m³, 8-hr TWA', 'Nobody goes over it, measured as if they weren\'t wearing a respirator.']
        ],
        note: 'µg/m³ = micrograms per cubic meter of air. A TWA averages exposure over an 8-hour day.',
        narration: 'Two numbers. The action level is twenty-five micrograms per cubic meter, averaged over eight hours. The permissible exposure limit is fifty. And exposure is counted as if the worker weren\'t wearing a respirator. The respirator is backup, not the measurement.',
        sb: { build: 'Rise: Table block.' } },

      { type: 'tabs',
        items: [
          { title: 'Existing', body: ['What\'s putting dust in the air <b>right now</b>.', 'Dee\'s dry broom. A saw with the water line kinked. A shop vac on a grinder shroud.'] },
          { title: 'Foreseeable', body: ['What will put dust in the air <b>later today or tomorrow</b>.', 'The flooring sub starts grinding at noon. The tuckpointers move to the wall with the clinic\'s air intake.'] },
          { title: 'Prompt corrective measures', body: ['Fix it <b>now</b>, or stop the exposure until it\'s fixed.', 'Swap the broom for a HEPA vac. Reconnect the water. Move the electrician out of the drift.'] }
        ],
        narration: 'The definition of a competent person has three parts. You can spot existing hazards. You can spot foreseeable ones, the dust that\'s coming this afternoon. And you have the authority to fix them promptly. Open each tab.',
        sb: { build: 'Rise: Tabs block (3 tabs).' } },

      { type: 'callout', variant: 'receipt', title: 'The receipt', cite: '1926.1153(b); 1926.1153(g)(4)',
        body: 'Your employer designates a competent person to make <b>frequent and regular inspections of job sites, materials and equipment</b> to implement the written exposure control plan. That\'s the job: walk, look, fix.',
        narration: 'Here\'s the receipt. Your employer designates a competent person to make frequent and regular inspections of job sites, materials and equipment, to implement the written exposure control plan. That\'s the job. Walk, look, fix.' },

      { type: 'process', title: 'Two ways to comply, one plan',
        steps: [
          { title: 'Route 1: Table 1', body: 'Match the task to its row. Fully and properly use the listed controls and respirator. No air sampling needed for that task. <cite>1926.1153(c)</cite>' },
          { title: 'Route 2: Exposure assessment', body: 'Task not on Table 1, or controls not fully used? Keep exposure at or below the PEL and assess it with sampling or objective data. <cite>1926.1153(d)</cite>' },
          { title: 'Either way: the written plan', body: 'Tasks, controls, housekeeping, and how you restrict access. You\'re the one who makes it real on the floor. <cite>1926.1153(g)</cite>' }
        ],
        narration: 'There are two ways to comply. Route one is Table 1: match the task to its row and fully use the listed controls and respirator. Route two is an exposure assessment, for tasks that aren\'t on the table or when the controls aren\'t fully used. Either way, there\'s a written plan, and you\'re the one who makes it real on the floor. Module two is all Table 1.',
        sb: { build: 'Rise: Process block, 3 steps.' } },

      { type: 'reflect', id: 'm1-gut-dry',
        prompt: 'Gut check: What\'s one dusty habit on your site that everybody just accepts?',
        placeholder: 'Only you see this. Be specific: the task, the tool, who.',
        narration: 'Gut check. Only you will see this. What\'s one dusty habit on your site that everybody just accepts? Be specific.',
        sb: { build: 'Storyline text-entry (variable GutCheck_M1), ungraded; or Rise open-ended Knowledge Check.' } },

      { type: 'callout', variant: 'monday', title: 'Monday',
        body: 'Ask Jordan, or whoever owns it, for your site\'s written exposure control plan. Find your name in it, and the three dustiest tasks this week. If either is missing, that\'s your first fix.',
        narration: 'Monday. Ask your safety manager for the site\'s written exposure control plan. Find your name in it. Find the three dustiest tasks you\'ve got this week. If either one is missing, that\'s your first fix.' }
    ] }
  ],

  kc: { title: 'Knowledge check: the dust you can\'t see', questions: [
    { id: 'm1-kc1', question: 'Right after Sal finishes a cut, the room looks clear. What does that tell you about respirable silica exposure?', options: [
      { text: 'Nothing. Respirable particles are too small to see.', correct: true, fb: 'Right. Judge the controls, not the haze.' },
      { text: 'Exposure is below the action level.', correct: false, fb: 'Clear air isn\'t a measurement. The harmful fraction is invisible.' },
      { text: 'The dust has settled, so it\'s safe to dry sweep.', correct: false, fb: 'Dry sweeping puts it right back in the air. Use wet methods or a HEPA vac.' }],
      explain: 'Respirable crystalline silica is the fine fraction that reaches deep into the lungs and can\'t be seen. You manage exposure with controls (Table 1) or by assessment, never by eye.',
      cite: '1926.1153(b); 1926.1153(c)' },
    { id: 'm1-kc2', question: 'What are the action level and the PEL for respirable crystalline silica in construction?', options: [
      { text: 'Action level 25 µg/m³; PEL 50 µg/m³; both 8-hour TWAs', correct: true, fb: 'Right.' },
      { text: 'Action level 50 µg/m³; PEL 100 µg/m³; both 8-hour TWAs', correct: false, fb: 'Those are double. 25 and 50.' },
      { text: 'Action level 25 µg/m³; PEL 50 µg/m³; both 15-minute limits', correct: false, fb: 'Right numbers, wrong averaging time: they\'re 8-hour time-weighted averages.' }],
      explain: 'Action level 25 µg/m³ and PEL 50 µg/m³, each as an 8-hour time-weighted average, measured as if no respirator were worn.',
      cite: '1926.1153(b); 1926.1153(d)(1)' },
    { id: 'm1-kc3', question: 'Which best describes the silica competent person\'s job under the standard?', options: [
      { text: 'Frequent and regular inspections of job sites, materials and equipment to implement the written exposure control plan', correct: true, fb: 'Right, with authority to take prompt corrective measures.' },
      { text: 'Writing the respiratory protection program and running fit tests', correct: false, fb: 'That\'s the respirator program under 1910.134. Useful to know, but not the CP\'s defined job.' },
      { text: 'Taking air samples every shift', correct: false, fb: 'Sampling is part of the assessment route, not the CP\'s defined duty.' }],
      explain: 'The employer designates a competent person to make frequent and regular inspections of job sites, materials and equipment to implement the written exposure control plan.',
      cite: '1926.1153(g)(4)' },
    { id: 'm1-kc4', question: 'Which list matches what silica hazard communication training must cover at a minimum?', options: [
      { text: 'Cancer, lung effects, immune system effects, kidney effects', correct: true, fb: 'Right. All four.' },
      { text: 'Lung effects only', correct: false, fb: 'Lungs are the big one, but cancer, immune system and kidney effects are required too.' },
      { text: 'Silicosis, hearing loss, skin irritation', correct: false, fb: 'Hearing loss and skin irritation aren\'t on the silica list.' }],
      explain: 'The hazard communication program must address at least cancer, lung effects, immune system effects and kidney effects.',
      cite: '1926.1153(i)(1)' }
  ] }
});
