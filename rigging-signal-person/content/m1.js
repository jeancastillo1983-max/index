/* ==========================================================================
   Module 1 — The competent person on a lift: your authority and your duty
   (25 min · Rise + Storyline)
   Objectives: the two-part test (1926.32(f)) applied to lifts; the designated
   CP's daily inspection (1926.251(a)(6)); how the CP differs from operator,
   qualified rigger, signal person, qualified evaluator and lift director;
   the operator's authority (1926.1418) and anyone's stop (1417(y), 1419(j)).
   ========================================================================== */
COURSE.addModule({
  id: 'm1', num: 1, title: 'The competent person on a lift: your authority and your duty', minutes: 25,
  build: 'Rise + Storyline',
  tagline: 'Seeing it is half the job. Being allowed to fix it is the other half.',
  hero: 'img_m1_hero',
  objectives: [
    'Apply the two-part competent person test to a lift: identify existing and predictable hazards, and take prompt corrective measures.',
    'Tell what the competent person owns on a lift from what the operator, qualified rigger, signal person, qualified evaluator and lift director own.',
    'Use the stop: the operator\'s authority to refuse a load, anyone\'s stop or emergency stop, and your authority to correct the hazard.'
  ],
  citations: ['1926.32(f)', '1926.251(a)(6)', '1926.1401', '1926.1418', '1926.1417(y)', '1926.1417(n)', '1926.1419(a)', '1926.1419(h)', '1926.1419(j)', '1926.1421(a)', '1926.1425(a)', '1926.1425(c)(3)', '1926.1428(a)'],
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm1-l1', title: 'What makes you the competent person', minutes: 9, blocks: [
      { type: 'hero', kicker: 'Module 1', title: 'Your authority and your duty',
        text: `Five people at Riverside know a lot about cranes. Only some of them meet the definition of a competent person. Decide before I tell you the rule.`,
        media: 'img_m1_hero',
        narration: `Everybody on a lift thinks they know who's in charge of the rigging. Usually it's whoever's been there longest. Let's test that. You decide first, then I'll show you the rule.`,
        sb: { visual: 'Photo: crew around a load on the ground, crane behind; everyone in full PPE.', search: 'crane rigging crew steel', build: 'Rise: Banner block.' } },

      { type: 'sort', id: 'm1-sort-cp', title: 'Who meets the definition?',
        prompt: `Read each person. Do they meet OSHA's definition of a competent person for rigging and lifts on this job?`,
        buckets: [
          { id: 'yes', label: 'Meets the definition' },
          { id: 'no', label: 'Missing a piece' }
        ],
        items: [
          { text: `<b>Tasha</b>, lead hand. Spots rigging hazards now and coming, and the company has authorized her to tag out gear and stop picks.`, bucket: 'yes', fb: `Both parts: she can identify the hazards, and she's authorized to correct them promptly.` },
          { text: `<b>Ray</b>, foreman. 28 years; sees every rigging problem on the lot. As foreman he can stop his crew. Lets the walkway picks ride.`, bucket: 'yes', fb: `Surprise: Ray meets both parts. That's why the walkway picks are his problem too. Capability plus authority means duty.` },
          { text: `<b>Dee</b>, apprentice. Will yell when she sees a frayed sling. No say over anyone's work; still learning what's coming.`, bucket: 'no', fb: `Spotting a frayed sling is a start. She lacks the authority, and the eye for predictable hazards. Yet.` },
          { text: `<b>Marco</b>, superintendent. Authority over everything on site. Admits he couldn't tell a cut sling from a good one.`, bucket: 'no', fb: `All authority, no capability for this hazard. Both parts are required.` },
          { text: `<b>Andre</b>, qualified signal person. Knows every hand signal cold. Has no say over the rigging or the crew.`, bucket: 'no', fb: `Qualified to signal isn't the same as competent to run the rigging. Different role, different test.` }
        ],
        narration: `Read each one carefully. One of these is going to surprise you.`,
        sb: { visual: 'Five character cards (Tasha, Ray, Dee, Marco, Andre avatars) dragged into two columns.', search: 'construction workers portraits hard hat', build: 'Storyline drag-and-drop: 5 items, 2 targets; feedback layer per item; Ray card triggers a "twist" layer.' } },

      { type: 'text', heading: 'The two-part test',
        body: [`A competent person is <b>capable of identifying existing and predictable hazards</b> and is <b>authorized to take prompt corrective measures</b> to eliminate them. <cite>1926.32(f)</cite>`,
               `Both parts. Knowing without authority is just noticing. Authority without knowing is just rank.`],
        narration: `Here's the rule. Two parts. You can identify existing and predictable hazards. And you're authorized to take prompt corrective measures to eliminate them. Ray has both. That's why "I just let it ride" doesn't work for Ray. It won't work for you either.` },

      { type: 'tabs',
        items: [
          { title: 'Existing', body: [`What's wrong <b>right now</b>.`, `A web sling with a cut edge. No tag on a chain. Dee standing under the rebar while Ray hooks it.`] },
          { title: 'Predictable', body: [`What's going to be wrong <b>later today</b>.`, `Gusts building by noon. The RTU landing where Nico can't see the hook. The walkway filling up at 10:00 when the drywall crew shows up.`] },
          { title: 'Prompt corrective measures', body: [`Fix it <b>now</b>, or stop the pick until it's fixed.`, `Tag out the sling and swap it. Clear the walkway. Add a signal person. "I'll bring it up Thursday" isn't prompt.`] }
        ],
        narration: `Predictable is the word people skip. Anybody can see a cut sling. A competent person sees the walkway that's going to be full at ten, and reroutes the pick before then.`,
        sb: { build: 'Rise: Tabs block (3 tabs).' } },

      { type: 'callout', variant: 'receipt', title: 'Your daily duty',
        body: `Each day before use, a competent person designated by the employer inspects every sling and all its fastenings and attachments. Damaged or defective slings come out of service immediately. More checks during use when conditions call for it.`,
        cite: '1926.251(a)(6)',
        narration: `This is the one rigging duty the rule hands to you by name. Every day, before use, you inspect the slings and hardware. If it's damaged, it's out. Not after this pick. Immediately.` },

      { type: 'dialogue', title: 'Marco gets it, sort of',
        lines: [
          { speaker: 'marco', text: `So if we designate you, you can stop my crane?` },
          { speaker: 'tasha', text: `Bev runs the crane. If I see a rigging or lift-zone hazard I can't fix fast, I can stop the pick until it's fixed.` },
          { speaker: 'marco', text: `And if I don't give you that?` },
          { speaker: 'tasha', text: `Then I'm not the competent person. I'm just the person who noticed.` }
        ],
        narration: `Then I'm not the competent person. I'm just the person who noticed. Hold onto that line.`,
        sb: { visual: 'Marco with radio and Tasha with clipboard at the crane mats; crane behind.', search: 'construction supervisor talking foreman', build: 'Storyline dialogue sim, 4 lines, Next button; Marco state "pushback" → "thinking".' } },

      { type: 'callout', variant: 'field-check', title: 'Field check',
        body: `Who on your job does the daily sling inspection today? Were they designated by name? If you don't know, ask before the next pick.`,
        input: true,
        narration: `Quick one. On your job, who actually inspects the slings each morning? Were they designated, or did it just fall to whoever showed up first?` },

      { type: 'continue', label: 'Next: six roles, one lift' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm1-l2', title: 'Six roles, one lift', minutes: 8, blocks: [
      { type: 'mcq', id: 'm1-q-andre',
        question: `Andre shows up for the RTU pick. Marco says, "You're the competent person. Check him out on hand signals before he signals Bev." What do you do?`,
        options: [
          { text: `Run him through all 19 signals and sign off if he gets them right.`, correct: false, fb: `That's an evaluation. A qualified evaluator does that, with an oral or written test and a practical test.` },
          { text: `Confirm his signal person qualification documentation is on site and lists hand signals, then set the signal plan with him and Bev.`, correct: true, fb: `Right. You check the paperwork and the plan. You don't evaluate him.` },
          { text: `Take his word. He's done this for years.`, correct: false, fb: `Years help, but the documentation has to be available at the site before he signals.` }
        ],
        explain: `Before a signal person signals, the employer makes sure a qualified evaluator found them qualified, and keeps that documentation at the site, listing each type of signaling. Your job is to confirm it's there.`,
        cite: '1926.1428(a)',
        narration: `Decide first. Marco just handed you a job. Is it yours?`,
        sb: { build: 'Storyline: pick-one, feedback layers, unscored. Andre and Marco avatars on the base layer.' } },

      { type: 'labeled', src: 'assets/art/dg-roles.svg',
        alt: 'Diagram of a pick: operator in the crane cab, qualified rigger at the load, signal person in the operator\'s view, two tag-line holders, and a lift director near the crane.',
        markers: [
          { x: 19, y: 50, title: 'Operator (Bev)', body: `Runs the crane and its limits. Can stop and refuse a load until a qualified person says it's safe. <cite>1926.1418</cite>` },
          { x: 48, y: 36, title: 'Qualified rigger (Ray, Tasha)', body: `Meets the qualified-person criteria for this rigging; the employer judges it. Required when anyone works in the fall zone. <cite>1926.1425(c)(3)</cite>` },
          { x: 80, y: 50, title: 'Signal person (Andre)', body: `The one voice to Bev when she can't see the load or her view is blocked. <cite>1926.1419(a)</cite>` },
          { x: 34, y: 86, title: 'Tag lines (Dee)', body: `Controls spin and swing. Never wraps the line around a hand.` },
          { x: 90, y: 86, title: 'Lift director (if there is one)', body: `Not defined in the rule, but named as a party to agreeing on signals before the lift. <cite>1926.1421(a)</cite>` },
          { x: 62, y: 70, title: 'You: the competent person', body: `Inspect the gear daily, check the plan, own the lift zone, stop what's unsafe. <cite>1926.32(f)</cite>` }
        ],
        caption: `Tap each role. One person can wear two hats. Nobody skips a hat.`,
        narration: `Tap through the lift. Bev in the cab. The qualified rigger at the load. Andre where Bev can see him. Dee on the tag line. A lift director on planned lifts. And you, watching all of it.`,
        sb: { visual: 'Roles diagram (assets/art/dg-roles.svg) with 6 markers; the competent-person marker sits over the lift zone.', search: 'crane lift crew roles diagram', build: 'Rise: Labeled Graphic, 6 markers.' } },

      { type: 'sort', id: 'm1-sort-roles', title: 'Whose job is it?',
        prompt: `Tap a duty, then tap the role that owns it.`,
        buckets: [
          { id: 'cp', label: 'Competent person' },
          { id: 'op', label: 'Operator' },
          { id: 'rig', label: 'Qualified rigger' },
          { id: 'sig', label: 'Signal person' },
          { id: 'eval', label: 'Qualified evaluator' },
          { id: 'ld', label: 'Lift director' }
        ],
        items: [
          { text: 'Inspects the slings and hardware each day before use and pulls damaged ones', bucket: 'cp', fb: `The designated competent person. <cite>1926.251(a)(6)</cite>` },
          { text: 'Sees the walkway filling up and reroutes the pick before it does', bucket: 'cp', fb: `Predictable hazard, prompt corrective measure. <cite>1926.32(f)</cite>` },
          { text: 'Refuses the pick until a qualified person says the wind problem is handled', bucket: 'op', fb: `The operator's authority to stop and refuse. <cite>1926.1418</cite>` },
          { text: 'Rigs the curtain-wall panel so it can\'t slip while Nico makes the connection', bucket: 'rig', fb: `Fall-zone work needs a qualified rigger. <cite>1926.1425(c)(3)</cite>` },
          { text: 'Gives hand signals when the RTU is out of the operator\'s view', bucket: 'sig', fb: `Required when the point of operation isn't in full view. <cite>1926.1419(a)</cite>` },
          { text: 'Gives the written or oral test and the practical test, and documents the result', bucket: 'eval', fb: `Third party or the employer's own. Not you. <cite>1926.1428(a)</cite>` },
          { text: 'Agrees on the voice signals with the operator and signal person before a planned lift', bucket: 'ld', fb: `If there is one. <cite>1926.1421(a)</cite>` }
        ],
        narration: `Sort these duties. Watch for the one people usually hand to the competent person by mistake.`,
        sb: { visual: 'Seven duty chips, six role buckets with avatars (Tasha, Bev, Ray, Andre, Jordan as evaluator stand-in, Marco as lift director).', search: 'n/a', build: 'Storyline: drag-and-drop, 7 drag items, 6 drop targets, feedback per item; Submit after all placed.' } },

      { type: 'table', title: 'What you check for each role',
        headers: ['Role', 'How they get there', 'What you check as the competent person'],
        rows: [
          ['<b>Operator</b>', 'The employer qualifies the operator for the crane.', 'She has a real weight and the plan. Back her stop, every time.'],
          ['<b>Qualified rigger</b>', 'Meets the qualified-person criteria. No federal card; the employer judges it for the loads.', 'Who is qualified for which tasks, especially fall-zone rigging.'],
          ['<b>Signal person</b>', 'Qualified evaluator: oral or written test plus a practical test, documented.', 'The documentation is on site and lists the signal types. You don\'t evaluate.'],
          ['<b>Qualified evaluator</b>', 'Third party, or the employer\'s own person.', 'That an evaluation exists. You aren\'t one by being the CP.'],
          ['<b>Lift director</b>', 'Assigned on planned lifts, if there is one.', 'Who it is, and that signals were agreed before the lift.']
        ],
        note: `One person can hold two roles, like Tasha as competent person and qualified rigger. Each role still has to be met on its own.`,
        narration: `Here's the cheat sheet. For every other role on the lift, your job isn't to be them. It's to check they're in place.` },

      { type: 'callout', variant: 'receipt', title: 'Two roles, two ways in',
        body: [`<b>Signal person:</b> a qualified evaluator, an oral or written test plus a practical test, documentation at the site.`,
               `<b>Qualified rigger:</b> meets the qualified-person criteria. No federal card; your employer judges it for the loads on the job.`],
        cite: '1926.1428(a), (c)(5) · 1926.1401',
        narration: `Two roles people mix up. The signal person needs a qualified evaluator and paperwork on site. The qualified rigger carries no federal card. The employer decides. Neither comes with being the competent person.` },

      { type: 'continue', label: 'Next: who owns the stop' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm1-l3', title: 'Who owns the stop', minutes: 8, blocks: [
      { type: 'text', heading: 'Decide first',
        body: `Gusts are building. Marco wants two more curtain-wall panels set before lunch. Bev says no. You're the competent person. Whose side are you on, and what do you do next?`,
        narration: `Wind is gusting. Marco wants two more panels before lunch. Bev says no. You're the competent person. Before you watch it play out, decide what you do.` },

      { type: 'dialogue', title: 'East lot, 11:20 a.m.',
        lines: [
          { speaker: 'marco', text: `Two panels, Bev. Fifteen minutes. The glazers are standing around on my dime.` },
          { speaker: 'bev', text: `That panel is a sail. I'm not flying it in these gusts until somebody who knows the numbers says it's okay.` },
          { speaker: 'marco', text: `Tasha, you're the competent person. Tell her it's fine.` },
          { speaker: 'tasha', text: `Bev's stop stands. I'm calling the pick off until we check the crane's wind limits against the panel. Glazers can prep the next bay.` },
          { speaker: 'marco', text: `And if the numbers say it's in?` },
          { speaker: 'tasha', text: `Then we fly it, and Bev's the one who says go.` }
        ],
        narration: `Listen for how I back Bev and still give Marco a way to say yes.`,
        sb: { visual: 'Bev in the cab door, Marco with radio, Tasha with clipboard; panel on the ground behind.', search: 'crane operator talking supervisor', build: 'Storyline dialogue sim, Next button, 6 lines; Marco state "pushback" → "thinking".' } },

      { type: 'callout', variant: 'receipt', title: 'Two authorities, same direction',
        body: [`<b>Bev:</b> with a safety concern, the operator can stop and refuse a load until a qualified person decides safety is assured. <cite>1926.1418</cite>`,
               `<b>You:</b> the competent person adjusts the equipment or operations for wind. <cite>1926.1417(n)</cite> You never use your authority to overrule a stop.`],
        narration: `Bev's authority to refuse holds until a qualified person says it's safe. Not until somebody yells louder. And the rule hands wind adjustments to the competent person. Your authority adds to her stop. It never overrides it.` },

      { type: 'cards', mode: 'plain', title: 'Four kinds of stop',
        cards: [
          { front: `Bev refuses the lift`, back: `Operator's authority. Holds until a qualified person says safety is assured.`, cite: '1926.1418' },
          { front: `Dee throws a stop signal`, back: `Anyone who sees a safety problem gives a stop or emergency stop. The operator obeys it, whoever gives it.`, cite: '1926.1417(y)' },
          { front: `Only one person signals`, back: `One signal person at a time. The exception is a stop, which anyone can give.`, cite: '1926.1419(h), (j)' },
          { front: `You call the pick off`, back: `Your prompt corrective measure: stop the pick, fix the hazard, then restart. That's what designation means.`, cite: '1926.32(f)' }
        ],
        narration: `Four kinds of stop. Bev refusing. Anyone throwing a stop signal. The one-voice rule, whose only exception is the stop. And yours: calling the pick off until it's fixed.`,
        sb: { build: 'Rise: Flashcards block, 4 cards.' } },

      { type: 'quote', speaker: 'dee', mood: 'worried',
        text: `What if I throw a stop and I'm wrong? Ray will never let me hear the end of it.`,
        narration: `Dee's worry is the real reason stops don't get called.` },
      { type: 'quote', speaker: 'tasha', mood: 'calm',
        text: `A wrong stop costs thirty seconds. A missed one costs somebody. Throw it, and I'll back you every time.`,
        narration: `As the competent person, backing the stop out loud is part of the job. If the crew sees you back it, they'll throw it.` },

      { type: 'quote', speaker: 'ray', mood: 'proud',
        text: `Twenty-eight years, never dropped one. When the walkway's busy, just swing it over them. It's up for a second.`,
        narration: `Ray says this a lot. Hold onto it. We'll come back to it in Module 6.` },

      { type: 'cards', mode: 'myth', title: 'Myth or field truth?',
        cards: [
          { front: `"Now that I'm the competent person, I can signal the crane."`, verdict: 'myth',
            back: `Signaling takes a qualified evaluator's tests and documentation. Designation doesn't include it.`, cite: '1926.1428(a)' },
          { front: `"As competent person, I sign off our signal persons."`, verdict: 'myth',
            back: `A qualified evaluator does that. You confirm the documentation is on site.`, cite: '1926.1428(a)' },
          { front: `"I've got a rigging card from a class, so I'm a qualified rigger."`, verdict: 'myth',
            back: `A class helps. Your employer still decides whether you're qualified for the loads on this job.`, cite: '1926.1401' },
          { front: `"The daily sling inspection is the competent person's job."`, verdict: 'truth',
            back: `Each day before use, by a competent person designated by the employer.`, cite: '1926.251(a)(6)' },
          { front: `"If the load is only up for a second, it's fine to be under it."`, verdict: 'myth',
            back: `A second is all a sling needs. Route loads so nobody is under them, or clear the area first.`, cite: '1926.1425(a)' }
        ],
        narration: `Call each one before you flip it. The ones you miss are the ones your crew believes too.`,
        sb: { visual: 'Five flip cards: quote front, MYTH / FIELD TRUTH stamp on back.', search: 'construction workers talking', build: 'Rise: Flashcards block (5). Storyline: card states Normal/Flipped.' } },

      { type: 'callout', variant: 'field-check', title: 'Field check',
        body: `On your last pick, did everyone know they could stop it? Did the competent person back a stop out loud, or did somebody get ribbed for it?`,
        input: true,
        narration: `Think about your last pick. When somebody called a stop, what happened to them afterward?` },

      { type: 'callout', variant: 'monday', title: 'Monday: say it at the pre-lift',
        body: `Open your next pre-lift meeting with two sentences: "Anybody sees anything, throw a stop. Bev stops for anyone, and I'll back you." Then confirm the signal person's documentation is on site before the first pick.`,
        narration: `Monday, two sentences at the pre-lift. Anybody sees anything, throw a stop. I'll back you. Then check the signal person's paperwork before the first pick.` }
    ] }
  ],

  kc: { title: 'Knowledge check: Module 1', questions: [
    { question: `You're the rigging competent person. Ray's crew is about to fly rebar over a walkway full of drywall hands. Ray says, "It's up for a second." What do you do?`,
      options: [
        { text: `Let it go. Ray is the foreman and it's his crew.`, correct: false, fb: `Seeing it and letting it ride is exactly what the definition rules out.` },
        { text: `Stop the pick until the walkway is cleared or the load is rerouted, then restart.`, correct: true, fb: `Prompt corrective measures. That's what you're authorized for.` },
        { text: `Write it up for the Thursday safety meeting.`, correct: false, fb: `Not prompt. The load flies in two minutes.` }
      ],
      explain: `A competent person identifies existing and predictable hazards and is authorized to take prompt corrective measures to eliminate them. Route loads so nobody is under them.`, cite: '1926.32(f); 1926.1425(a)' },
    { question: `A laborer who isn't the signal person gives an emergency stop. Bev should:`,
      options: [
        { text: `Ignore it; only the signal person signals.`, correct: false, fb: `Stop and emergency stop are the exception.` },
        { text: `Obey it and stop.`, correct: true, fb: `Whoever gives it.` },
        { text: `Finish the swing, then stop.`, correct: false, fb: `Stop now, not after.` }
      ],
      explain: `Anyone aware of a safety problem gives a stop or emergency stop, and the operator obeys it no matter who gives it.`, cite: '1926.1417(y); 1926.1419(j)' },
    { question: `Bev refuses a pick over a wind concern. Marco tells you, the competent person, to overrule her. Until when can she hold?`,
      options: [
        { text: `Until the competent person tells her to go.`, correct: false, fb: `Your authority backs a stop. It doesn't override it.` },
        { text: `Until a qualified person determines that safety has been assured.`, correct: true, fb: `That's the rule.` },
        { text: `Fifteen minutes, then she must resume.`, correct: false, fb: `There's no time limit.` }
      ],
      explain: `The operator has authority to stop and refuse to handle loads until a qualified person has determined that safety has been assured.`, cite: '1926.1418' },
    { question: `A new signal person arrives for the afternoon picks. As the competent person, what's your part?`,
      options: [
        { text: `Give them a practical test on the hand signals.`, correct: false, fb: `That's a qualified evaluator's job, not yours.` },
        { text: `Confirm their qualification documentation is available at the site and lists the type of signaling they'll use.`, correct: true, fb: `Right. Check it's there; don't evaluate.` },
        { text: `Nothing. Signal persons are the operator's business.`, correct: false, fb: `The paperwork has to be on site before they signal. You check.` }
      ],
      explain: `The employer keeps the signal person's documentation, from a qualified evaluator, available at the site, listing each type of signaling the person is qualified for.`, cite: '1926.1428(a)' }
  ] }
});
