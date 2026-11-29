/* ==========================================================================
   Module 2 — The competent person in the hole: authority and duty
   (30 min · Rise + Storyline)
   Objectives: apply the two-part definition (1926.650(b)); list the excavation
   competent person's duties under Subpart P; separate them from the RPE's and
   the operator's; use the authority when it's inconvenient.
   ========================================================================== */
COURSE.addModule({
  id: 'm2', num: 2, title: 'The competent person in the hole: authority and duty', minutes: 30,
  build: 'Rise + Storyline',
  tagline: 'If you can\'t stop it, you\'re not the competent person. You\'re just the person who noticed.',
  hero: 'img_m2_hero',
  objectives: [
    'Apply the two-part definition of an excavation competent person.',
    'List the competent person\'s duties under Subpart P, and tell them apart from the RPE\'s and the crew\'s.',
    'Use your authority to inspect, remove workers and stop work when it\'s inconvenient.'
  ],
  citations: ['1926.650(b)', '1926.32(f)', '1926.651(k)(1)', '1926.651(k)(2)', '1926.651(c)(1)(i)', '1926.651(h)(2)', '1926.652(a)(1)', '1926.652(d)', 'Appendix A (c)'],
  jobAids: [{ title: 'Competent person authority card', file: 'jobaids/cp-authority-card.html',
              pdf: 'jobaids/pdf/cp-authority-card.pdf', desc: 'Wallet card: what the excavation competent person must do, and what you are authorized to stop.' }],
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm2-l1', title: 'What the title actually means', minutes: 10, blocks: [
      { type: 'hero', kicker: 'Module 2', title: 'Your authority and your duty',
        text: `Five people at Riverside. Only some of them are an excavation competent person. Decide before I tell you the rule.`,
        media: 'img_m2_hero',
        narration: `Everybody on a site thinks they know who the competent person is. Usually it's whoever's dug the most dirt. Let's test that. Five people at Riverside. You decide who meets the definition, before I tell you what it is.`,
        sb: { visual: 'Foreman at a trench edge with a clipboard, crew and excavator behind, all in full PPE.', search: 'construction supervisor trench inspection', build: 'Rise: Banner block.' } },

      { type: 'sort', id: 'm2-who-cp', title: 'Who\'s the competent person?',
        prompt: `Read each person. Do they meet OSHA's definition of a competent person for this excavation work?`,
        buckets: [
          { id: 'yes', label: 'Meets the definition' },
          { id: 'no', label: 'Missing a piece' }
        ],
        items: [
          { text: `<b>Tasha</b>, lead hand. Trained in soils and protective systems, spots today's and tomorrow's trench hazards, designated in writing with authority to stop work and pull people out.`, bucket: 'yes', fb: `Both parts: she can identify existing and predictable hazards, and she's authorized to fix them promptly.` },
          { text: `<b>Ray</b>, foreman. 28 years, can read a trench wall at a glance, and runs the crew, so he can stop work and order the box. Sometimes lets "good clay" ride.`, bucket: 'yes', fb: `Surprise: Ray meets both parts. That's exactly why the unprotected lateral is his problem too. Capability plus authority equals duty.` },
          { text: `<b>Wes</b>, operator. 22 years, reads soil through the bucket better than anyone. No authority over the pipe crew's work or the protective system.`, bucket: 'no', fb: `Great eye, no authority. His read of the dirt is gold, so ask for it. But he can't be the one who decides.` },
          { text: `<b>Marco</b>, superintendent. Authority over everything on site. Admits he's never done a thumb test or read a trench box tab plate.`, bucket: 'no', fb: `All authority, not the capability. Authority without the eye isn't enough.` },
          { text: `<b>Priya</b>, the registered engineer who designed the shoring for the street tie-in. Visits once, no say over the crew's daily work.`, bucket: 'no', fb: `Priya designs the system and stamps it. She's not on site every day with authority to correct hazards. You implement her design and inspect it.` }
        ],
        narration: `Read each one carefully. One of these is going to surprise you.`,
        sb: { visual: 'Five character cards dragged into two columns.', search: 'construction workers portraits hard hat; engineer with plans', build: 'Storyline drag-and-drop: 5 items, 2 targets; feedback layer per item; Ray card triggers a "twist" layer.' } },

      { type: 'text', heading: 'The two-part test',
        body: [`A competent person is <b>capable of identifying existing and predictable hazards</b> in the surroundings or working conditions, and has <b>authorization to take prompt corrective measures</b> to eliminate them.`,
               `Both parts. A card in your wallet isn't either one.`],
        narration: `Here it is. Subpart P defines it in two parts. One: you can identify existing and predictable hazards. Two: you're authorized to take prompt corrective measures to eliminate them. You need both. Ray has both. That's why "this clay stands" doesn't get Ray off the hook. And it won't get you off either.`,
        sb: { build: 'Rise: Statement block. Citation chip 1926.650(b) in the feedback layer of the sort.' } },

      { type: 'tabs',
        items: [
          { title: 'Existing', body: [`What's wrong <b>right now</b>.`, `Spoil at the lip. No ladder. A crack two feet back from the edge. Nina outside the box.`] },
          { title: 'Predictable', body: [`What's going to be wrong <b>later today or tomorrow</b>.`, `The face that softens after tonight's rain. The truck that'll back to the edge at noon. The box that gets dragged ahead with the crew still behind it.`] },
          { title: 'Prompt corrective measures', body: [`Fix it <b>now</b>, or get people out until it's fixed.`, `Pull spoil back, drop in a ladder, set the box, stop the truck. "I'll bring it up Thursday" isn't prompt.`] }
        ],
        narration: `"Predictable" is the word most people skip. Anybody can see a crack. A competent person sees the rain coming and plans tomorrow's six-thirty inspection around it.`,
        sb: { build: 'Rise: Tabs block (3 tabs).' } },

      { type: 'dialogue', title: 'Marco gets it, sort of',
        lines: [
          { speaker: 'marco', text: `So if I designate you, you can shut down the tie-in?` },
          { speaker: 'tasha', text: `If I find signs of a cave-in or a bad atmosphere, I pull people out until it's fixed. That's the "prompt corrective measures" part.` },
          { speaker: 'marco', text: `And if I don't give you that?` },
          { speaker: 'tasha', text: `Then I'm not the competent person. I'm just the person who noticed.` }
        ],
        narration: `Then I'm not the competent person. I'm just the person who noticed. Keep that line. You'll need it at the end of this module.`,
        sb: { build: 'Storyline dialogue sim, 4 lines, Next button; Marco state "skeptical" → "thinking".' } },

      { type: 'testout', id: 'm2-testout-duties', title: 'You probably already know this',
        text: `If you've been the go-to person on trenches for years, answer these three. Get all three right and you'll skip the duties lesson.`,
        questions: [
          { question: `When does the competent person have to inspect an excavation people will work in?`,
            options: [
              { text: `Daily before work starts, as needed during the shift, and after every rainstorm or other hazard-increasing event`, correct: true },
              { text: `Once a week, and after any cave-in`, correct: false },
              { text: `Only when the safety manager asks for it`, correct: false }
            ] },
          { question: `During your inspection you find a fresh tension crack and the face starting to slough. What happens?`,
            options: [
              { text: `Workers keep working and you watch it`, correct: false },
              { text: `Exposed workers come out of the hazardous area until precautions are taken`, correct: true },
              { text: `You write it up for tomorrow's huddle`, correct: false }
            ] },
          { question: `Who must design sloping or a protective system for an excavation deeper than 20 feet?`,
            options: [
              { text: `The competent person`, correct: false },
              { text: `A registered professional engineer`, correct: true },
              { text: `The excavator operator`, correct: false }
            ] }
        ],
        skips: ['m2-l2'],
        narration: `If you've been the trench person on your crew for a while, you might know the next part already. Answer three questions. Get all three and you skip ahead.`,
        sb: { build: 'Storyline: 3-question pre-test; if Score = 100, jump past Lesson 2 and mark it complete (Rise: Continue block + Storyline block that sets completion).' } },

      { type: 'continue', label: 'Next: your duties, day by day' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm2-l2', title: 'Your duties, day by day', minutes: 10, blocks: [
      { type: 'mcq', id: 'm2-q-duties', multi: true,
        question: `Decide first. Select every job Subpart P gives the excavation competent person.`,
        options: [
          { text: `Inspect the excavation, adjacent areas and protective systems daily, and after rain or other hazard-increasing events`, correct: true, fb: `Yes. Before work starts, as needed, and after anything that makes it worse.` },
          { text: `Remove workers when there's evidence of a possible cave-in, system failure or bad atmosphere`, correct: true, fb: `Yes. That's the authority part in action.` },
          { text: `Classify the soil using at least one visual and one manual test`, correct: true, fb: `Yes. Appendix A puts soil classification on the competent person.` },
          { text: `Monitor water removal equipment`, correct: true, fb: `Yes. If pumps are keeping a trench workable, you're watching them.` },
          { text: `Design the protective system for a 22-ft deep excavation`, correct: false, fb: `Over 20 feet, a registered professional engineer designs it.` },
          { text: `Write the manufacturer's tabulated data for the trench box`, correct: false, fb: `The manufacturer provides it, approved by an engineer. You follow it and keep it on site.` }
        ],
        explain: `The competent person inspects, classifies soil, monitors water removal, examines damaged system parts, designs simple employee ramps, decides whether a trench under 5 ft shows signs of a cave-in, and removes workers. The engineering belongs to the RPE or the manufacturer.`,
        cite: '1926.651(k); 1926.651(h)(2); Appendix A',
        narration: `Pick every one you think is yours.`,
        sb: { build: 'Storyline pick-many, single feedback layer listing the correct set.' } },

      { type: 'timeline', title: 'A competent person\'s day at Riverside',
        items: [
          { label: '6:15', title: 'Before the huddle', body: `Check the weather and last night's rain. Pull the trench box tab data and the locate ticket for today's cuts.` },
          { label: '6:30', title: 'Huddle', body: `Today's cuts, depths, soil, protection, who goes in. Ask Wes what the bucket felt like yesterday.` },
          { label: '6:45', title: 'Inspection, before anyone enters', body: `Walls, edges, spoil, box, ladder, water, air. Nobody in until it's done. <cite>1926.651(k)(1)</cite>` },
          { label: 'All shift', title: 'As needed', body: `Each time the box moves, the cut gets deeper, a truck backs in, or the soil changes, look again.` },
          { label: '2:10', title: 'Hazard-increasing event', body: `Rain squall, a water line weeping, vibration from a compactor. Re-inspect before people go back in.` },
          { label: '3:30', title: 'End of shift', body: `Walk the edges, barricade or cover anything left open, set tomorrow's plan.` }
        ],
        narration: `Here's what a day looks like. The part people skip is "as needed." Every time the hole changes, you look again. Not because a rule says so. Because the dirt doesn't care what you saw at six forty-five.`,
        sb: { build: 'Rise: Timeline block (6 entries).' } },

      { type: 'sort', id: 'm2-duties', title: 'Whose job is it?',
        prompt: `Tap each task, then tap who owns it on a Riverside excavation.`,
        buckets: [
          { id: 'cp', label: 'Competent person', hint: 'Tasha' },
          { id: 'rpe', label: 'Registered engineer or manufacturer', hint: 'Design and tabulated data' },
          { id: 'crew', label: 'Everyone on the crew', hint: 'Operators, pipe layers, laborers' }
        ],
        items: [
          { text: `Classify the street tie-in soil with a visual and a manual test`, bucket: 'cp', fb: `Yours. At least one visual and one manual test, every deposit.` },
          { text: `Decide whether a 4½-ft footing trench shows any sign of a possible cave-in`, bucket: 'cp', fb: `Yours. Under 5 ft, your examination decides whether protection is needed.` },
          { text: `Inspect the lateral after last night's storm, before anyone enters`, bucket: 'cp', fb: `Yours. After every rainstorm or other hazard-increasing event.` },
          { text: `Examine a trench box with a bent spreader and decide if it stays in service`, bucket: 'cp', fb: `Yours to examine and pull. If you're in doubt, it stays out until an engineer approves it.` },
          { text: `Design shoring for a 22-ft deep lift station pit`, bucket: 'rpe', fb: `Over 20 ft, a registered professional engineer designs it.` },
          { text: `Approve the tabulated data plate and manual for the trench box`, bucket: 'rpe', fb: `The manufacturer's data, approved by an RPE. You follow it and keep it on site.` },
          { text: `Stay out from under Wes's loaded bucket`, bucket: 'crew', fb: `Everyone. And you enforce it.` },
          { text: `Speak up when the wall looks wrong`, bucket: 'crew', fb: `Everyone. The best competent people make it easy to tell them.` }
        ],
        narration: `Some of these are yours. Some belong to an engineer or the manufacturer. Some belong to everybody.`,
        sb: { visual: 'Eight task cards; three labeled bins with avatars (Tasha, an engineer, the crew).', search: 'engineer plans construction trench box', build: 'Storyline drag-and-drop: 8 items, 3 targets, per-item feedback.' } },

      { type: 'accordion', title: 'The fine print that matters',
        items: [
          { title: 'Under 5 feet is your call', body: `A trench under 5 ft needs no protective system only if <b>your examination</b> finds no indication of a potential cave-in. Shallow isn't automatically safe. <cite>1926.652(a)(1)(ii)</cite>` },
          { title: 'Damaged gear', body: `Bent box, cracked strut, leaking hydraulic shore: you examine it. If you're in doubt, it's out of service until a registered engineer approves it. <cite>1926.652(d)</cite>` },
          { title: 'Ramps for people', body: `A structural ramp used only by workers to get in and out is designed by a competent person. A ramp for equipment needs a competent person qualified in structural design. <cite>1926.651(c)(1)(i)</cite>` },
          { title: 'Water', body: `If pumps are keeping a trench workable, you're monitoring the pumps. <cite>1926.651(h)(2)</cite>` },
          { title: 'Written records', body: `Federal OSHA doesn't require a written daily inspection. Upchurch does. If it isn't written down, it's your word against the wall.` }
        ],
        narration: `Open these. The first one trips people up. Under five feet doesn't mean no protection. It means your examination decides.`,
        sb: { build: 'Rise: Accordion, 5 items.' } },

      { type: 'cards', mode: 'myth', title: 'Myth or field truth?',
        cards: [
          { front: `"Under 5 feet, you never need protection."`, verdict: 'myth',
            back: `Under 5 ft, protection isn't required only if the competent person sees no sign of a potential cave-in. Cracks, sand or water can change that.`, cite: '1926.652(a)(1)(ii)' },
          { front: `"The competent person has to be standing at the trench all day."`, verdict: 'myth',
            back: `You inspect before work, as needed during the shift, and after hazard-increasing events. You need to be available and actually looking, not glued to one spot.`, cite: '1926.651(k)(1)' },
          { front: `"If I see signs of a cave-in, I can pull everybody out."`, verdict: 'truth',
            back: `Not just can: must. Exposed workers come out until precautions are taken.`, cite: '1926.651(k)(2)' },
          { front: `"The operator decides where spoil goes."`, verdict: 'myth',
            back: `The operator places it. You decide where it's allowed: at least 2 ft back or behind a retaining device.`, cite: '1926.651(j)(2)' }
        ],
        narration: `Call each one before you flip it.`,
        sb: { visual: 'Four flip cards with MYTH / FIELD TRUTH stamps.', search: 'trench inspection construction', build: 'Rise: Flashcards block (4 cards).' } },

      { type: 'callout', variant: 'field-check', title: 'Field check',
        body: `On your site, who inspects excavations before the crew goes in? Is it written down? If you asked tomorrow, could they show you?`,
        input: true,
        narration: `Think about your own site. Who inspects before the crew goes in? Is it written anywhere? Could they show you tomorrow?` },

      { type: 'continue', label: 'Next: authority when it\'s inconvenient' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm2-l3', title: 'Authority when it\'s inconvenient', minutes: 10, blocks: [
      { type: 'text', heading: '6:20 a.m., the north lot',
        body: `Overnight rain. The pipe truck is due at 7:00 and Marco wants the crew laying pipe the minute it lands.`,
        narration: `Six-twenty in the morning. It rained most of the night. The pipe truck is due at seven, and Marco wants the crew in the storm lateral laying pipe the minute it lands.`,
        sb: { visual: 'Wet site at dawn, puddles at the trench edge, pipe truck arriving.', search: 'construction site rain morning trench', build: 'Rise: Text block with image.' } },

      { type: 'scenario', id: 'm2-marco', title: 'Skip the inspection?',
        intro: `Marco calls before you've even reached the trench.`,
        start: 'n1',
        nodes: {
          n1: { speaker: 'marco',
            text: `"Tasha, the box is in and the walls looked great yesterday. Skip the walk this morning. Get Nina's crew in so we're laying pipe when the truck lands."`,
            choices: [
              { text: `"Okay. The box is in, so they're protected."`, next: 'end_skip', tone: 'bad', fb: `The box was set before a night of rain. Water, a shifted box or slumped spoil won't show up on yesterday's look.`, cite: '1926.651(k)(1)' },
              { text: `"It rained all night. I'll walk it first. Fifteen minutes, and I'll have Nina's crew staged at the edge so we lose nothing."`, next: 'n2', tone: 'good', fb: `You held the line and protected his schedule at the same time.`, cite: '1926.651(k)(1)' },
              { text: `"I'm not allowed to skip it. Take it up with Jordan."`, next: 'n2b', tone: 'ok', fb: `True, but handing it off to the safety manager makes you sound like you don't own it. Own it.` }
            ] },
          n2: { speaker: 'tasha', art: 'assets/art/scene-lateral-rain.svg',
            text: `At the trench: two inches of water in the bottom, the spoil pile slumped toward the edge, and the box sitting a few inches off-plumb. What now?`,
            choices: [
              { text: `Nobody in. Pump it out, have Wes pull the spoil back at least 2 feet, reset the box. Then inspect again.`, next: 'n3', tone: 'good', fb: `Out, fix, re-inspect, then in. In that order.`, cite: '1926.651(k)(2); 1926.651(h)(1); 1926.651(j)(2)' },
              { text: `Let Nina's crew go in to pump it out themselves, since the box is still mostly there.`, next: 'end_inside', tone: 'bad', fb: `A shifted box in standing water is evidence of a possible failure. People stay out until it's fixed.`, cite: '1926.651(k)(2)' },
              { text: `It's only two inches. Let them work and keep an eye on it.`, next: 'end_inside', tone: 'bad', fb: `Workers can't be in accumulating water without precautions, and the box moved overnight.`, cite: '1926.651(h)(1)' }
            ] },
          n2b: { speaker: 'marco',
            text: `"Jordan's not here till nine. I'm asking you." He's waiting.`,
            choices: [
              { text: `"Then it's me. I'm walking it now. Fifteen minutes. I'll call you the second they can go in."`, next: 'n2', tone: 'good', fb: `That's ownership. Same answer, your authority.`, cite: '1926.650(b)' },
              { text: `"Fine. I guess it's probably okay."`, next: 'end_skip', tone: 'bad', fb: `"Probably okay" is how a skipped inspection becomes a habit.` }
            ] },
          n3: { speaker: 'marco',
            text: `Marco arrives as Wes is moving spoil. "This is costing me an hour, Tasha." The pipe truck is pulling in.`,
            choices: [
              { text: `"Forty minutes. Box was off-plumb and there's water in it. If that wall had come in on Nina, the street tie-in doesn't happen this year."`, next: 'end_good', tone: 'good', fb: `Facts, the time it costs, and the cost of not doing it, in Marco's terms.` },
              { text: `"Rules are rules, Marco."`, next: 'end_ok', tone: 'ok', fb: `It's true, and it lands like a wall. Marco needs the reason in his language.` }
            ] },
          end_good: { end: true, outcome: 'good', title: 'Forty minutes, and Marco learns something',
            text: `Pipe was going in by 7:45. Marco didn't say thanks. But at the next morning's huddle he asked, "What'd the trench look like after the rain?" That question is your authority, working.`,
            cite: '1926.651(k)(1)' },
          end_ok: { end: true, outcome: 'ok', title: 'Done right, sold badly',
            text: `The trench got fixed and inspected. Marco walked away thinking safety is the department of "no." Next time he'll call Ray instead of you.` },
          end_inside: { end: true, outcome: 'bad', title: 'The crew went in',
            text: `Nothing happened. But Nina's crew worked in water, in a box that had moved, behind a slumped spoil pile. You saw it and let them in. That's what the inspection was for.`,
            cite: '1926.651(k)(2)' },
          end_skip: { end: true, outcome: 'bad', title: 'Yesterday\'s inspection',
            text: `Nina's crew climbed into water and a box that had shifted overnight. Nobody knew, because nobody looked. Inspections exist for exactly the mornings when everybody's in a hurry.`,
            cite: '1926.651(k)(1)' }
        },
        narration: `Your call. Marco wants to skip the morning walk. What do you say?`,
        sb: { visual: 'Phone call node, then the after-rain trench scene (assets/art/scene-lateral-rain.svg), then Marco on site.', search: 'construction superintendent phone; trench water rain', build: 'Storyline branching: 4 decision slides, 4 endings. Variable Marco_Thread stored for M8.' } },

      { type: 'accordion', title: 'What worked, and why',
        items: [
          { title: 'Hold the line, protect the schedule', body: `"I'll walk it first" plus "the crew will be staged at the edge." Marco hears that you're keeping his morning moving.` },
          { title: 'Out, fix, re-inspect, then in', body: `When you find evidence of a problem, people stay out until precautions are taken, and you check again before they go back. <cite>1926.651(k)(2)</cite>` },
          { title: 'Speak the boss\'s language', body: `Minutes it costs, against what a cave-in costs: the street, the permit, the job. Not "rules are rules."` },
          { title: 'Own it', body: `"Take it up with Jordan" gives your authority away. The designation is yours.` }
        ],
        narration: `Open these. Notice none of them is "be louder." It's facts, the fix, and the cost, said like you own it.`,
        sb: { build: 'Rise: Accordion, 4 items.' } },

      { type: 'quote', speaker: 'marco', mood: 'calm',
        text: `Just tell me how long and why. I can sell an hour. I can't sell a funeral.`,
        narration: `Marco, later that week. Just tell me how long and why. I can sell an hour. I can't sell a funeral. That's the key to Marco. Bring him the time and the reason.` },

      { type: 'reflect', id: 'm2-gut-authority',
        prompt: `Gut check: What exactly are you authorized to stop on your site? Who gave you that authority, and is it written down?`,
        placeholder: `Only you see this. If you're not sure, that's your answer.`,
        narration: `Gut check. What exactly are you allowed to stop? Who said so? If you're not sure, that's your answer, and it's your Monday job.`,
        sb: { build: 'Storyline text entry (variable GutCheck_M2) or Rise open-ended Knowledge Check, ungraded.' } },

      { type: 'download', title: 'Competent person authority card',
        desc: `Wallet card: your duties under Subpart P on one side, what you're authorized to stop and who to call on the other. Fill in the blanks with your safety manager.`,
        file: 'jobaids/cp-authority-card.html', pdf: 'jobaids/pdf/cp-authority-card.pdf',
        narration: `Here's your authority card. One side is your duties. The other side is blank on purpose. Fill it in with your safety manager.` },

      { type: 'callout', variant: 'monday', title: 'Monday',
        body: `Sit down with your safety manager and fill in the back of the authority card: what you can stop, who you call, and what you can spend without asking. Both of you sign it.`,
        narration: `Monday, sit down with your safety manager. Fill in the back of that card: what you can stop, who you call, what you can spend without asking. Both of you sign it. Then you're not just the person who noticed.` }
    ] }
  ],

  kc: { title: 'Knowledge check: Module 2', questions: [
    { question: `Wes can read soil better than anyone on site, but he has no authority over the pipe crew or the protective system. Is he the excavation competent person?`,
      options: [
        { text: `Yes. Capability is what matters.`, correct: false, fb: `Capability is half of it. The other half is authority to correct hazards promptly.` },
        { text: `No. He has the eye but not the authority to take prompt corrective measures.`, correct: true, fb: `Right. Ask for his read, but the call isn't his.` },
        { text: `Yes, as long as he's been doing it over 10 years.`, correct: false, fb: `There's no years-of-service rule.` }
      ],
      explain: `A competent person can identify existing and predictable hazards AND is authorized to take prompt corrective measures to eliminate them.`, cite: '1926.650(b)' },
    { question: `It rained hard overnight. Before the crew enters the storm lateral at 7:00, what has to happen?`,
      options: [
        { text: `Nothing new. Yesterday's inspection covers today.`, correct: false, fb: `Daily inspections happen before work starts, and rain is a hazard-increasing event.` },
        { text: `The competent person inspects the excavation, adjacent areas and protective system before anyone goes in.`, correct: true, fb: `Yes. Before work, and after every rainstorm.` },
        { text: `The crew checks the walls as they work.`, correct: false, fb: `The inspection is the competent person's job, and it happens before exposure.` }
      ],
      explain: `Daily inspections before the start of work and as needed during the shift, and after every rainstorm or other hazard-increasing occurrence.`, cite: '1926.651(k)(1)' },
    { question: `A footing trench is 4½ feet deep in sandy fill with water seeping from one face. What applies?`,
      options: [
        { text: `No protection is ever needed under 5 feet.`, correct: false, fb: `Under 5 ft, protection can be skipped only if the competent person sees no indication of a potential cave-in.` },
        { text: `The competent person's examination shows signs of a potential cave-in, so the trench needs a protective system.`, correct: true, fb: `Right. Seeping sand is a strong indication.` },
        { text: `Only a ladder is needed.`, correct: false, fb: `Under 4 ft no ladder is required. Here the issue is the cave-in risk.` }
      ],
      explain: `Protection is required unless the excavation is in stable rock or is less than 5 ft deep AND the competent person's examination provides no indication of a potential cave-in.`, cite: '1926.652(a)(1)' },
    { question: `A trench box has a bent spreader. Tasha isn't sure it's still good. What's the rule?`,
      options: [
        { text: `Keep using it until the job is done, then send it in.`, correct: false, fb: `Damaged parts don't stay in service on a guess.` },
        { text: `The competent person examines it; if its suitability is in doubt, it's removed from service until a registered engineer approves it.`, correct: true, fb: `Yes. Doubt means out.` },
        { text: `The operator decides because he set the box.`, correct: false, fb: `Examining damaged protective-system parts belongs to the competent person.` }
      ],
      explain: `Damaged materials or equipment in protective systems are examined by a competent person; if in doubt, removed from service until evaluated and approved by a registered professional engineer.`, cite: '1926.652(d)' }
  ] }
});
