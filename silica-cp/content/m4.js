/* ==========================================================================
   Module 4 — Leading the crew: subs, respirators, medical, training (15 min · Storyline)
   Decide first: the branching crew talk with Wes (flooring sub) and Marco.
   Then respirators under 1910.134, medical surveillance (30+ days/yr), training,
   HazCom and records. Ray's dust thread resolves here. Voice: Tasha, first person.
   Facts: docs/silica-cp/BUILD-SPEC.md §7 only.
   ========================================================================== */
COURSE.addModule({
  id: 'm4', num: 4, title: 'Leading the crew: subs, respirators, medical, training', minutes: 15,
  build: 'Storyline',
  tagline: 'The plan only works if the people around the dust follow it. Getting them there is the job.',
  hero: 'img_m4_hero',
  objectives: [
    'Hold the line when a sub or crew refuses silica controls under schedule pressure, using the Table 1 route that fits the job.',
    'Explain how respirators work under a 1910.134 program and when medical surveillance must be offered (respirator required 30 or more days a year).',
    'Name what every exposed worker must be trained on, including the competent person\'s name, and where hazard communication and silica records fit.'
  ],
  citations: ['29 CFR 1926.1153(b)', '29 CFR 1926.1153(c)(1) Table 1 (xii), (xiii)', '29 CFR 1926.1153(e)', '29 CFR 1926.1153(g)(1)(iv)', '29 CFR 1926.1153(g)(4)',
              '29 CFR 1926.1153(h)', '29 CFR 1926.1153(i)', '29 CFR 1926.1153(j)', '29 CFR 1910.134', '29 CFR 1910.1200', '29 CFR 1910.1020'],
  jobAids: [
    { title: 'Crew talk scripts', file: 'jobaids/crew-talk-scripts.html', pdf: 'jobaids/pdf/crew-talk-scripts.pdf',
      desc: 'Word-for-word answers for the sub who refuses controls, "just today", the beard and the respirator, and dry sweeping. Plus a 5-minute silica toolbox talk.' },
    { title: 'Field verification sign-off', file: 'jobaids/field-verification-signoff.html', pdf: 'jobaids/pdf/field-verification-signoff.pdf',
      desc: 'The seven field tasks your safety manager watches you do before you are designated as the silica competent person.' }
  ],
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm4-l1', title: 'Decide first: Wes says no water', minutes: 6, blocks: [
      { type: 'hero', kicker: 'Module 4 · Leading the crew', title: 'Subs, respirators, medical, training',
        text: 'Knowing Table 1 is the easy half. The hard half is the sub with a schedule who says no.',
        media: 'img_m4_hero',
        narration: 'Module four. Knowing Table 1 is the easy half. The hard half is a sub with a schedule who looks at you and says no. Let\'s start there.',
        sb: { visual: 'Full-bleed photo: crew at a huddle, everyone in hard hats, hi-vis, glasses.', search: 'construction foreman talking with subcontractor', build: 'Rise: Banner block.' } },

      { type: 'quote', speaker: 'wes', mood: 'pushback',
        text: 'We\'re grinding the high spots today. Dry. Water wrecks my moisture numbers, and I\'m out of days.',
        narration: 'We\'re grinding the high spots today. Dry. Water wrecks my moisture numbers, and I\'m out of days.' },

      { type: 'scenario', id: 'm4-crew-talk', title: 'Crew talk: the flooring sub and the schedule', scored: true, kicker: 'Scored crew talk',
        intro: 'Level 1, 7:10 a.m. Wes\'s crew has two 5-inch handheld grinders and one walk-behind floor grinder. Six hours of grinding, indoors. The clinic next door is open, with air intakes on the wall facing you. Five calls. Each one is scored.',
        start: 'w1',
        narration: 'Level one, ten after seven. Wes has six hours of grinding to do, indoors, and the clinic next door is open to patients. Five calls. Each one is scored. Wes isn\'t a villain. He just doesn\'t know there\'s a way to do this without water.',
        sb: { visual: 'Dialogue sim: Wes (pushback pose) beside a handheld grinder and a shop vac on the Level 1 slab; Marco on the radio later.', search: 'concrete floor grinding dust extractor; flooring contractor', build: 'Storyline: 5 decision slides (w1–w5) + 3 outcome slides. Variable M4_Score (number, +score per choice). Wes and Marco character states change per choice. Debrief layer: table of choices, score, area, receipt.' },
        nodes: {
          w1: { speaker: 'wes',
            text: '"Dry. Water wrecks my moisture numbers and my adhesive won\'t take. I\'m out of days." His guy is already plugging in a grinder with no shroud.',
            choices: [
              { text: '"You don\'t need water. Indoors, Table 1 puts a shroud and a dust collector on those handheld grinders. Not a drop on your slab."', next: 'w2', tone: 'good', score: 10, area: 'Table 1',
                cite: '1926.1153(c)(1) Table 1 (xii)',
                fb: 'You solved his real problem. For handheld grinders indoors, Table 1\'s route is shroud plus collector. The water option is outdoors only.' },
              { text: '"Not without water. That\'s the rule."', next: 'w2', tone: 'ok', score: 4, area: 'Table 1',
                cite: '1926.1153(c)(1) Table 1 (xii)',
                fb: 'Wrong rule, and now it\'s a fight. Indoors, Table 1 doesn\'t even list water for handheld grinders. It lists a shroud and a dust collector.' },
              { text: '"Your crew, your call. Just keep it quick."', next: 'w1x', tone: 'bad', score: 0, area: 'Authority',
                cite: '1926.1153(b) "competent person"; (g)(1)(iv)',
                fb: 'Quick dry grinding is still a cloud. And it drifts onto my crew and toward the clinic.' }
            ] },
          w1x: { speaker: 'narrator',
            text: 'Four minutes later the bay is gray. Dee is patching 30 feet away, coughing. The haze is rolling toward the open bay door on the clinic side.',
            choices: [
              { text: 'Walk over, stop the grinder, and get Wes: "This isn\'t working for either of us. Give me two minutes, I have a way you keep your slab dry."', next: 'w2', tone: 'ok', score: 4, area: 'Authority',
                cite: '1926.1153(b) "competent person"',
                fb: 'Recovered. Stop the exposure first, then offer the fix. Cheaper to start there next time.' }
            ] },
          w2: { speaker: 'wes',
            text: '"Shrouds? My guys run shop vacs. The shrouds are back at the shop. I\'m not driving across town."',
            choices: [
              { text: '"A shop vac won\'t cut it. The collector needs 25 cfm per inch of wheel, a 99% filter, and a cyclone or filter cleaning. Sal has two extractors that qualify, and we have shrouds in the crib. Twenty minutes."', next: 'w3', tone: 'good', score: 10, area: 'Table 1',
                cite: '1926.1153(c)(1) Table 1 (xii)',
                fb: 'Specific numbers and a fix with a time on it. Five-inch wheel times 25 is 125 cfm. That\'s the spec, not a guess.' },
              { text: '"Shop vacs are fine for now. Just hook them up."', next: 'w3', tone: 'ok', score: 3, area: 'Table 1',
                cite: '1926.1153(c)(1); (d)',
                fb: 'A bag-type shop vac doesn\'t meet the collector spec. Now you\'re off Table 1, and the plan says nothing about exposure monitoring.' },
              { text: '"Then hand your guys dust masks and go."', next: 'w3', tone: 'bad', score: 0, area: 'Controls first',
                cite: '1926.1153(c)(1); (e)',
                fb: 'A mask isn\'t a control. Table 1 asks for the shroud and collector first, and any respirator on top.' }
            ] },
          w3: { speaker: 'wes',
            text: '"Fine. Extractors and shrouds. But we\'re grinding six hours. Do my guys need respirators on top of all that?"',
            choices: [
              { text: '"Over four hours indoors, yes: APF 10, like a half-face with P100s. Your respirator program covers it: medically cleared, fit tested, trained. The walk-behind with its own collector needs none."', next: 'w4', tone: 'good', score: 10, area: 'Respirators',
                cite: '1926.1153(c)(1) Table 1 (xii), (xiii); 1910.134',
                fb: 'Right on both. Handheld grinding indoors over 4 hours needs APF 10. The walk-behind floor grinder with a compliant collector needs none.' },
              { text: '"No. The extractor handles it."', next: 'w4', tone: 'ok', score: 3, area: 'Respirators',
                cite: '1926.1153(c)(1) Table 1 (xii)',
                fb: 'True for 4 hours or less. At six hours indoors, the handheld grinders need APF 10.' },
              { text: '"Grab whatever\'s in the gang box. It\'s just dust, no fit test needed."', next: 'w4', tone: 'bad', score: 0, area: 'Respirators',
                cite: '1926.1153(e)(2); 1910.134',
                fb: 'A respirator only works inside a program: medical evaluation, fit test, training. Gang-box guesswork isn\'t one.' }
            ] },
          w4: { speaker: 'marco',
            text: 'Marco on the radio: "Tasha, let the flooring guys go today. We\'ll sort out vacs tomorrow. Owner walk is Thursday."',
            choices: [
              { text: '"Marco, the clinic intakes face this bay and the owner said no dust. Dry grinding puts it in their air and in every duct we hung. That\'s rework and an owner call. Twenty minutes and it\'s done right."', next: 'w5', tone: 'good', score: 10, area: 'Escalation',
                cite: '1926.1153(g)(1)(iv)',
                fb: 'You spoke Marco\'s language: the owner, rework, Thursday\'s walk. And you came with a time.' },
              { text: '"OSHA says no. 1926.1153. I\'m not signing off."', next: 'w5', tone: 'ok', score: 4, area: 'Escalation',
                cite: '1926.1153(c)(1)',
                fb: 'Right rule, weak argument. A citation number doesn\'t move a super with an owner walk on Thursday.' },
              { text: '"Okay. Just today."', next: 'endBad', tone: 'bad', score: 0, area: 'Escalation',
                cite: '1926.1153(b) "competent person"; (g)(4)',
                fb: '"Just today" is six hours of dust for everybody on Level 1, and the clinic next door.' }
            ] },
          w5: { speaker: 'tasha',
            text: 'Extractors are on. Last thing before they start: Dee is scheduled to patch in that bay, and two electricians are pulling wire 20 feet away.',
            choices: [
              { text: 'Tape off the grinding bay and post it. Move Dee\'s patching upstairs this morning, swing the electricians to the east side, and set the exhaust fan to blow away from the clinic.', next: 'endGood', tone: 'good', score: 10, area: 'Restrict access',
                cite: '1926.1153(g)(1)(iv); (c)(2)(i)',
                fb: 'Fewer people in the dust, and less dust in the air. Restricting access includes dust from another employer.' },
              { text: 'Tell everybody nearby to keep their distance.', next: 'endOk', tone: 'ok', score: 5, area: 'Restrict access',
                cite: '1926.1153(g)(1)(iv)',
                fb: 'Better than nothing, but "keep your distance" isn\'t a boundary. Tape it, post it, move the work.' },
              { text: 'Have Dee sweep up behind them as they go. Saves a step later.', next: 'endOk', tone: 'bad', score: 0, area: 'Housekeeping',
                cite: '1926.1153(f)(1); (g)(1)(iv)',
                fb: 'You just put the apprentice in the dust, with a broom. HEPA-vac the dust when the grinding\'s done, from outside the boundary.' }
            ] },
          endGood: { end: true, outcome: 'good', title: 'Ground by 2:00, slab dry, clinic clean',
            text: 'Wes loses 20 minutes and keeps his moisture numbers. The bay is taped and posted, nobody else is in it, and the clinic never smells a thing. Wes asks to borrow the extractors tomorrow too.',
            cite: '1926.1153(c)(1) Table 1 (xii); (g)(1)(iv)' },
          endOk: { end: true, outcome: 'ok', title: 'Controls on, but people in the dust',
            text: 'The grinders are shrouded and the extractors run. But nobody drew a line, so people drift through all day. Controls cut the dust. Restricting access cuts the number of people in it.',
            cite: '1926.1153(g)(1)(iv)' },
          endBad: { end: true, outcome: 'bad', title: 'Six hours of dry grinding',
            text: 'The bay is gray by 8:00. The clinic calls the owner by 10:00, and the owner calls Marco. You spend Thursday cleaning ducts instead of walking the owner. Next time, offer the fix before the schedule decides for you.',
            cite: '1926.1153(c)(1); (g)(4)' }
        } },

      { type: 'tabs',
        items: [
          { title: 'What moved Wes', body: 'Solving his real problem. He needed a dry slab, and indoors Table 1\'s grinder route is shroud plus collector, no water at all. Plus a fix he could have in 20 minutes.' },
          { title: 'What moved Marco', body: 'The owner\'s open clinic, rework in fresh ductwork, Thursday\'s owner walk. And a fix with a time on it.' },
          { title: 'Your authority', body: 'The competent person can identify existing and foreseeable silica hazards and is authorized to take prompt corrective measures. That\'s the job. <cite>1926.1153(b)</cite>' }
        ],
        narration: 'Here\'s what worked. Wes moved when I solved his actual problem: a dry slab. Marco moved for the owner, the rework, and a fix with a time on it. And the authority to fix it is written into the definition of my job.',
        sb: { visual: 'Three tabs with icons: wrench, clock, badge.', search: 'superintendent radio construction', build: 'Rise: Tabs block (3).' } },

      { type: 'callout', variant: 'field-check', title: 'Field check', input: true,
        body: 'Which sub on your site is most likely to say "not today" to silica controls? What do they actually need: a dry slab, a deadline, a tool? Write the fix you\'d offer them.',
        narration: 'Field check. Which sub on your site is most likely to say not today? What do they actually need? Write down the fix you\'d offer them.' },

      { type: 'continue', label: 'Respirators and medical' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm4-l2', title: 'Respirators and medical surveillance', minutes: 5, blocks: [
      { type: 'text', heading: 'A respirator is a program, not a mask',
        body: ['When Table 1 or your plan calls for a respirator, it comes with a written respiratory protection program under 1910.134. <cite>1926.1153(e)</cite>',
               'That means a medical evaluation, a fit test for tight-fitting facepieces, training, and a respirator matched to the job.'],
        narration: 'When Table 1 or the plan calls for a respirator, it doesn\'t come out of the gang box. It comes with a written respiratory protection program. That means a medical evaluation, a fit test for tight-fitting facepieces, training, and a respirator matched to the job.' },

      { type: 'dialogue', title: 'Ray and the beard',
        lines: [
          { speaker: 'ray', text: 'Fit test? I\'ve had this beard since \'98. Not shaving it for a piece of rubber.' },
          { speaker: 'tasha', text: 'Nobody\'s asking you to. But a tight-fitting mask can\'t seal over a beard, so it won\'t protect you.' },
          { speaker: 'ray', text: 'So what, I just sit out?' },
          { speaker: 'tasha', text: 'No. Jordan has loose-fitting hood PAPRs. No seal needed, and it covers APF 10 and 25. Beard stays.' },
          { speaker: 'ray', text: '...Huh. Fine. Get me one.' }
        ],
        narration: 'Fit test? I\'ve had this beard since ninety-eight. Not shaving it for a piece of rubber. Nobody\'s asking you to. But a tight-fitting mask can\'t seal over a beard, so it won\'t protect you. So what, I just sit out? No. Jordan has loose-fitting hood P A P Rs. No seal needed, and it covers A P F ten and twenty-five. Beard stays. Huh. Fine. Get me one.',
        sb: { visual: 'Dialogue: Ray (arms crossed, beard) and Tasha; final frame shows a loose-fitting hood PAPR on the tailgate.', search: 'powered air purifying respirator loose fitting hood construction', build: 'Storyline: dialogue, click to advance. Rise alt: Quote blocks in sequence.' } },

      { type: 'callout', variant: 'receipt', title: 'The receipt', cite: '1910.134(g)(1)(i)',
        body: 'Tight-fitting facepieces can\'t be worn with facial hair that comes between the seal and the face. Respect the beard. Change the respirator, not the person: a loose-fitting PAPR needs no seal.',
        narration: 'A tight-fitting facepiece can\'t be worn with facial hair in the seal. Respect the beard. Change the respirator, not the person.' },

      { type: 'accordion',
        items: [
          { title: 'Who gets medical surveillance', body: 'Every worker who will be required by the silica standard to wear a respirator 30 or more days a year. Offered at no cost, at a reasonable time and place. <cite>1926.1153(h)(1)</cite>' },
          { title: 'When', body: 'Within 30 days of the initial assignment, unless they\'ve had a qualifying exam in the last three years. Then at least every three years, or sooner if the doctor says so. <cite>1926.1153(h)(2)–(3)</cite>' },
          { title: 'What\'s in it', body: 'Medical and work history, a physical focused on the lungs, a chest X-ray, a breathing test (spirometry), a TB test at the first exam, and anything else the provider thinks is needed. <cite>1926.1153(h)(2)</cite>' },
          { title: 'What the employer sees', body: 'The worker gets the full report. The employer gets a short opinion: the date, that the exam met the standard, and any respirator limits. More only with the worker\'s written OK. <cite>1926.1153(h)(5)–(6)</cite>' }
        ],
        narration: 'Medical surveillance, four things. Who: anyone the standard requires to wear a respirator thirty or more days a year. When: within thirty days of assignment, unless they\'ve had a qualifying exam in the last three years, then every three years. What: history, a lung-focused physical, chest X-ray, a breathing test, and a TB test at the first exam. And privacy: the employer only gets a short opinion unless the worker signs off on more.',
        sb: { visual: 'Accordion with icons: person, calendar, stethoscope, lock.', search: 'occupational health clinic spirometry', build: 'Rise: Accordion (4).' } },

      { type: 'sort', id: 'm4-medsurv', title: 'Does the standard require medical surveillance to be offered?',
        prompt: 'Count the days a respirator is required by the silica standard this year. Tap each worker, then tap a bucket.',
        buckets: [
          { id: 'yes', label: 'Yes: offer it', hint: 'Required respirator use, 30+ days/yr' },
          { id: 'no', label: 'Not triggered (yet)', hint: 'Under 30 days, or no respirator required' }
        ],
        items: [
          { text: 'Wes\'s grinder hand: shrouded handheld grinding indoors, 6 hours a day, about 60 days this year.', bucket: 'yes',
            fb: 'Over 4 hours indoors means APF 10, on about 60 days. Offer it within 30 days of assignment. <cite>1926.1153(h)(1)</cite>' },
          { text: 'Dee: handheld wet saw indoors, 2 hours a day, about 40 days this year.', bucket: 'yes',
            fb: 'Handheld saws indoors need APF 10 even at 4 hours or less. 40 days crosses 30. <cite>Table 1 (ii); (h)(1)</cite>' },
          { text: 'Mason tuckpointing at the clinic, 3 hours a day, 20 days this year.', bucket: 'no',
            fb: 'APF 10 is required, but the job is expected to need it on only 20 days this year. If the schedule changes so they will need it 30 or more days, offer surveillance then. <cite>1926.1153(h)(1)</cite>' },
          { text: 'Sal: rig-mounted core drill with water, most of the year.', bucket: 'no',
            fb: 'Table 1 requires no respirator for a wet rig-mounted core drill, so there are no required days to count. <cite>Table 1 (vi)</cite>' },
          { text: 'Ray wears a PAPR by choice on Sal\'s wet coring days.', bucket: 'no',
            fb: 'Voluntary use doesn\'t count toward the 30 days. The trigger is use required by the standard. <cite>1926.1153(h)(1)</cite>' },
          { text: 'Laborer jackhammering outdoors with water, 2 hours a day, 50 days.', bucket: 'no',
            fb: 'Outdoors at 4 hours or less, Table 1 requires no respirator for a water-fed jackhammer. <cite>Table 1 (x)</cite>' }
        ],
        narration: 'Sort the crew. For each person, count the days the silica standard requires a respirator. Thirty or more in a year, medical surveillance gets offered.',
        sb: { visual: 'Six worker cards with avatars and tool icons; two bins.', search: 'construction worker respirator', build: 'Storyline: drag-and-drop, 6 items, 2 targets; feedback layer per item. Variable M4_MedSort.' } },

      { type: 'continue', label: 'Training, HazCom and records' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm4-l3', title: 'Training, HazCom and records', minutes: 4, blocks: [
      { type: 'accordion',
        items: [
          { title: 'What every exposed worker must know', body: 'The health hazards. The tasks on this site that make silica dust. The controls, work practices and respirators we use. What the silica standard says. Who the competent person is. What medical surveillance is for. <cite>1926.1153(i)(2)(i)</cite>' },
          { title: 'Hazard communication', body: 'Silica goes in the HazCom program: labels and SDSs available, training that covers cancer, lung effects, immune system effects and kidney effects. <cite>1926.1153(i)(1); 1910.1200</cite>' },
          { title: 'Records', body: 'Air monitoring results, objective data and medical surveillance records are kept and made available under 1910.1020. A copy of the standard is available to workers free. <cite>1926.1153(j); (i)(2)(ii)</cite>' }
        ],
        narration: 'Training, in plain terms. Every exposed worker has to be able to tell you the health hazards, which tasks here make silica dust, what we do about it, what the standard says, who the competent person is, and what medical surveillance is for. That one about the competent person? That\'s you. Make sure they know your name.',
        sb: { visual: 'Accordion with icons: graduation cap, label, folder.', search: 'construction toolbox talk', build: 'Rise: Accordion (3).' } },

      { type: 'mcq', id: 'm4-train-cp',
        question: 'Dee aces the quiz on health effects and Table 1. Asked who the site\'s silica competent person is, she shrugs. Is her training complete?',
        options: [
          { text: 'No. Workers must know who the competent person is.', correct: true, fb: 'Right. It\'s one of the six things every exposed worker has to know. Say your name at every huddle until they\'re sick of it.' },
          { text: 'Yes. Knowing the hazards and controls is what counts.', correct: false, fb: 'Close, but the identity of the competent person is on the list too.' },
          { text: 'Yes, as long as the CP\'s name is in the written plan.', correct: false, fb: 'The plan isn\'t enough. Each worker has to know it.' }
        ],
        explain: 'Each exposed worker must be able to demonstrate knowledge of the hazards, tasks, controls, the standard, the competent person\'s identity and medical surveillance.',
        cite: '1926.1153(i)(2)(i)(E)',
        narration: 'Quick one. Dee knows the hazards and Table 1, but she can\'t tell you who the competent person is. Is her training complete?',
        sb: { visual: 'Dee avatar with a question mark; three answer cards.', search: 'n/a', build: 'Rise: Knowledge check (multiple choice) with feedback per option.' } },

      { type: 'quote', speaker: 'ray', mood: 'serious',
        text: 'Doc wants another look at my X-ray. Probably nothing. But I\'m done telling Dee dry cutting never hurt anybody. I don\'t know that. Nobody does until it\'s too late.',
        narration: 'Doc wants another look at my X-ray. Probably nothing. But I\'m done telling Dee dry cutting never hurt anybody. I don\'t know that. Nobody does until it\'s too late.' },

      { type: 'toolbox', id: 'm4-toolbox', title: 'Toolbox talk builder: five minutes on silica',
        stories: [
          { id: 'wes', label: 'Wes and the dry slab', text: 'Wes wanted to dry-grind Level 1 because water would wreck his moisture readings. Turned out he never needed water. Shrouds and real dust extractors kept his slab dry and kept the dust out of the clinic next door.' },
          { id: 'ray', label: 'Ray\'s forty years', text: 'Ray cut dry for forty years and felt fine. Then the doctor wanted another look at his chest X-ray. Silica disease shows up years after the dust. Feeling fine today doesn\'t tell you anything.' },
          { id: 'dee', label: 'Dee and the broom', text: 'Dee was sweeping up after everybody with a push broom. She was the one breathing the dust nobody claimed. Now the crew uses a HEPA vac and wet sweeping, and Dee isn\'t the last one in the cloud.' }
        ],
        hazards: [
          { id: 'see', label: 'The dust you can\'t see', text: 'The dust that hurts you is too small to see. A clean-looking bay can still be over the limit. That\'s why we use the controls every time, not just when it looks dusty.' },
          { id: 'table1', label: 'Controls on every tool', text: 'Every cutting, drilling and grinding tool here has a Table 1 control: water to the blade, or a shroud and a real dust extractor. If the water stops or the vac clogs, the tool stops.' },
          { id: 'sweep', label: 'No dry sweeping, no blowing off', text: 'Dry sweeping and compressed air put the dust right back in the air. Wet sweep or HEPA vac. Nobody blows off their clothes with the air hose.' },
          { id: 'resp', label: 'Respirators that fit', text: 'When the plan calls for a respirator, it\'s one you\'ve been fit tested and cleared for. If you have a beard, ask for a loose-fitting PAPR.' }
        ],
        commitments: [
          { id: 'c1', label: 'Check the control before the cut', text: 'Starting today: before any cut, core or grind, check the water reaches the blade or the extractor pulls. No control, no cut.' },
          { id: 'c2', label: 'No dry sweeping', text: 'Starting today: no push brooms on silica dust. HEPA vac or wet sweep, every time.' },
          { id: 'c3', label: 'Tape it off', text: 'Starting today: every grinding or cutting bay gets taped off and posted, and nobody works downwind of somebody else\'s dust.' },
          { id: 'c4', label: 'Know who to call', text: 'Starting today: if a control isn\'t working, you stop and call me. I\'m the silica competent person on this site.' }
        ],
        narration: 'Your Monday tool. Five minutes, three parts: a story, a hazard, a commitment. Pick one of each and the builder writes the talk. Read it out loud once before you give it.',
        sb: { visual: 'Three columns of choice chips; script appears on a clipboard with a copy button.', search: 'toolbox talk construction crew', build: 'Storyline: three pick-one sets → text variables Story, Hazard, Commitment; script layer concatenates them. Rise alt: download the crew talk scripts.' } },

      { type: 'video', media: 'vid_m4',
        caption: 'Respirators and silica on the jobsite.',
        watchFor: 'Watch for how the respirator is put on and checked. Would your crew do it the same way?',
        narration: 'Watch how the respirator goes on and gets checked. Would your crew do it the same way?',
        sb: { visual: 'Embedded YouTube video with poster.', search: 'n/a (web video)', build: 'Rise: Multimedia > Embed.' } },

      { type: 'download', title: 'Crew talk scripts',
        desc: 'Word-for-word answers for the sub who refuses controls, "just today", the beard, and dry sweeping. Plus a 5-minute silica talk.',
        file: 'jobaids/crew-talk-scripts.html', pdf: 'jobaids/pdf/crew-talk-scripts.pdf' },
      { type: 'download', title: 'Field verification sign-off',
        desc: 'The seven tasks your safety manager watches you do before you\'re designated.',
        file: 'jobaids/field-verification-signoff.html', pdf: 'jobaids/pdf/field-verification-signoff.pdf' },

      { type: 'callout', variant: 'monday', title: 'Monday',
        body: 'Give one five-minute silica talk and say your name as the competent person. Ask Jordan for the list of everyone required to wear a respirator, and estimate each person\'s required-respirator days for the year. Anyone expected to reach 30 gets surveillance offered.',
        narration: 'Monday. Give one five-minute silica talk, and say your name as the competent person. Then ask Jordan for the list of everyone required to wear a respirator, and count their days toward thirty.' }
    ] }
  ],

  kc: { title: 'Knowledge check: leading the crew', questions: [
    { question: 'Wes\'s crew will grind slab high spots indoors for six hours with 5-inch handheld grinders. He refuses water. What does Table 1 call for?',
      options: [
        { text: 'A shroud and dust collector (at least 125 cfm for a 5-inch wheel, 99% filter, cyclone or filter cleaning), plus APF 10 respirators', correct: true, fb: 'Right. Indoors, the handheld grinder route is shroud plus collector. Over 4 hours indoors adds APF 10.' },
        { text: 'Integrated water to the grinding surface, no respirator', correct: false, fb: 'The water option for handheld grinders is outdoors only.' },
        { text: 'A shop vac on the shroud and no respirator', correct: false, fb: 'A shop vac doesn\'t meet the collector spec, and six hours indoors needs APF 10.' }
      ],
      explain: 'Table 1 (xii): shroud and dust collection with 25 cfm per inch of wheel, a 99% filter and a cyclone or filter cleaning. Indoors over 4 hours: APF 10.',
      cite: '1926.1153(c)(1) Table 1 (xii)' },
    { question: 'Which worker must be offered medical surveillance?',
      options: [
        { text: 'Someone the standard requires to wear a respirator on 35 days this year', correct: true, fb: 'Right. 30 or more days of required use triggers it.' },
        { text: 'Someone who wears a respirator by choice every day', correct: false, fb: 'Voluntary use doesn\'t count toward the trigger.' },
        { text: 'Anyone who works around silica, whether or not a respirator is required', correct: false, fb: 'The trigger is required respirator use, 30 or more days a year.' }
      ],
      explain: 'Medical surveillance is offered to each worker required by the standard to use a respirator 30 or more days per year.',
      cite: '1926.1153(h)(1)' },
    { question: 'Ray has a full beard. His task needs APF 10. What\'s the right move?',
      options: [
        { text: 'Give him a loose-fitting PAPR under the respirator program', correct: true, fb: 'Right. No seal needed, and the beard stays.' },
        { text: 'Fit-test a half-face over the beard and pull the straps tight', correct: false, fb: 'Facial hair in the seal means a tight-fitting facepiece can\'t be used.' },
        { text: 'Skip the respirator. He\'s been doing this for 28 years', correct: false, fb: 'Experience doesn\'t filter dust.' }
      ],
      explain: 'Tight-fitting facepieces can\'t be worn with facial hair in the seal. A loose-fitting PAPR needs no seal.',
      cite: '1910.134(g)(1)(i); 1926.1153(e)' },
    { question: 'Which of these must every worker covered by the silica standard be able to tell you? (Select all that apply.)', multi: true,
      options: [
        { text: 'Who the competent person is', correct: true, fb: 'Yes. (i)(2)(i)(E).' },
        { text: 'The specific tasks on site that make silica dust', correct: true, fb: 'Yes. (i)(2)(i)(B).' },
        { text: 'What medical surveillance is for', correct: true, fb: 'Yes. (i)(2)(i)(F).' },
        { text: 'The lab that analyzes the air samples', correct: false, fb: 'That goes in the monitoring records, not the training.' }
      ],
      explain: 'Training covers health hazards, tasks, controls and respirators, the standard, the competent person\'s identity, and medical surveillance.',
      cite: '1926.1153(i)(2)(i)' }
  ] }
});
