/* ==========================================================================
   Module 1 — Who does what on a pick (20 min · Rise + Storyline)
   Objectives: name the roles on a pick and what each owns; use the stop
   (anyone's stop / emergency stop; the operator's authority to refuse).
   ========================================================================== */
COURSE.addModule({
  id: 'm1', num: 1, title: 'Who does what on a pick', minutes: 20,
  build: 'Rise + Storyline',
  tagline: 'Everybody on a pick owns something. Everybody owns the stop.',
  hero: 'img_m1_hero',
  objectives: [
    'Name what the operator, qualified rigger, signal person, qualified evaluator and lift director each own on a pick.',
    'Explain the operator\'s authority to stop and refuse a load, and why anyone may give a stop or emergency stop.',
    'Tell apart how a signal person and a qualified rigger become qualified.'
  ],
  citations: ['1926.1401', '1926.1418', '1926.1417(y)', '1926.1419(j)', '1926.1419(h)', '1926.1428(a)', '1926.1425(c)(3)', '1926.1404(r)(1)'],
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm1-l1', title: 'Five jobs, one pick', minutes: 7, blocks: [
      { type: 'hero', kicker: 'Module 1', title: 'Who does what on a pick',
        text: `A steel pick looks like one job. It's at least five. Know which one is yours, and which one belongs to everybody.`,
        media: 'img_m1_hero',
        narration: `A steel pick looks like one job. It's at least five, and on a bad day nobody's sure who owns which piece. Let's sort that out.`,
        sb: { visual: 'Photo: crew around a load on the ground, crane behind; everyone in full PPE.', search: 'crane rigging crew steel', build: 'Rise: Banner block.' } },

      { type: 'mcq', id: 'm1-q-stop',
        question: `Andre is signaling a beam up to Nico. Dee, on a tag line, sees a sling slipping and yells "STOP!" with her arm out. Andre didn't see it. What should Bev do?`,
        options: [
          { text: `Keep going. Only the signal person gives signals.`, correct: false, fb: `One person signals at a time, except a stop. A stop from anyone counts.` },
          { text: `Stop. Anyone can give a stop or emergency stop, and the operator obeys it.`, correct: true, fb: `Right. Bev stops first and sorts it out after.` },
          { text: `Radio Andre and ask if he agrees.`, correct: false, fb: `Asking first means the load keeps moving. Stop, then talk.` }
        ],
        explain: `Anyone who sees a safety problem alerts the operator or signal person with a stop or emergency stop signal, and the operator obeys it no matter who gives it.`,
        cite: '1926.1417(y), 1926.1419(j)',
        narration: `Decide first. Dee is the newest person on the pick. Does her stop count?`,
        sb: { build: 'Storyline: pick-one, feedback layers, unscored. Bev and Dee avatars on the base layer.' } },

      { type: 'labeled', src: 'assets/art/dg-roles.svg',
        alt: 'Diagram of a pick: operator in the crane cab, signal person standing in the operator\'s view, qualified rigger at the load, two tag-line holders outside the fall zone, lift director near the crane.',
        markers: [
          { x: 22, y: 40, title: 'Operator (Bev)', body: `Runs the crane, knows its limits, and has the authority to stop and refuse a load until a qualified person says it's safe. <cite>1926.1418</cite>` },
          { x: 48, y: 62, title: 'Signal person (Andre)', body: `The one voice to the operator when she can't see the load or her view is blocked. Qualified by a qualified evaluator. <cite>1926.1428(a)</cite>` },
          { x: 74, y: 70, title: 'Qualified rigger (Tasha)', body: `Knows the weight, picks the gear and hitch, rigs it so it can't slip. Required when anyone works in the fall zone. <cite>1926.1425(c)(3)</cite>` },
          { x: 86, y: 48, title: 'Tag lines (Dee)', body: `Controls spin and swing from outside the fall zone. Never wraps the line around a hand.` },
          { x: 12, y: 78, title: 'Lift director (if there is one)', body: `On planned lifts, the person in charge of the whole pick. Takes part in agreeing on signals. <cite>1926.1421(a)</cite>` }
        ],
        caption: `Tap each role. Most picks need all of them, even if one person wears two hats.`,
        narration: `Tap through the pick. Bev in the cab. Andre where Bev can see him. Me at the load. Dee on the tag line, outside the fall zone. And on planned lifts, a lift director running the whole thing. One person can wear two hats. Nobody can skip a hat.`,
        sb: { visual: 'Roles diagram (assets/art/dg-roles.svg) with 5 markers.', search: 'crane lift crew roles diagram', build: 'Rise: Labeled Graphic, 5 markers.' } },

      { type: 'sort', id: 'm1-sort-roles', title: 'Whose job is it?',
        prompt: `Tap a duty, then tap the role that owns it.`,
        buckets: [
          { id: 'op', label: 'Operator' },
          { id: 'rig', label: 'Qualified rigger' },
          { id: 'sig', label: 'Signal person' },
          { id: 'eval', label: 'Qualified evaluator' },
          { id: 'ld', label: 'Lift director' }
        ],
        items: [
          { text: 'Refuses to make the pick until a qualified person says the wind problem is handled', bucket: 'op', fb: `The operator's authority to stop and refuse. <cite>1926.1418</cite>` },
          { text: 'Checks the load chart for the radius and configuration', bucket: 'op', fb: `The chart is the operator's tool. You still give her a real weight.` },
          { text: 'Picks the sling and hitch, and rigs the load so it can\'t slip', bucket: 'rig', fb: `That's rigging. Required by a qualified rigger when people work in the fall zone. <cite>1926.1425(c)(3)</cite>` },
          { text: 'Estimates the weight and finds the center of gravity', bucket: 'rig', fb: `No weight, no lift. Module 2 is all this.` },
          { text: 'Gives hand signals when the load is out of the operator\'s view', bucket: 'sig', fb: `When the operator can't see the point of operation, a signal person is required. <cite>1926.1419(a)</cite>` },
          { text: 'Gives the written or oral test and the practical test, and documents the result', bucket: 'eval', fb: `Third party (Option 1) or the employer's own (Option 2). <cite>1926.1428(a)</cite>` },
          { text: 'Runs the pre-lift meeting and agrees on voice signals with the operator and signal person', bucket: 'ld', fb: `On planned lifts, if there is one. <cite>1926.1421(a)</cite>` }
        ],
        narration: `Sort these duties. Some are obvious. Watch for the two that people usually hand to the wrong person.`,
        sb: { visual: 'Seven duty chips, five role buckets with avatars (Bev, Tasha, Andre, Jordan, Marco as lift director).', search: 'n/a', build: 'Storyline: drag-and-drop, 7 drag items, 5 drop targets, feedback per item; Submit after all placed.' } },

      { type: 'callout', variant: 'receipt', title: 'Two roles, two ways in',
        body: [`<b>Signal person:</b> qualified evaluator, oral or written test plus a practical test, paperwork at the site.`,
               `<b>Qualified rigger:</b> meets the qualified-person criteria. No federal card; your employer judges it for the loads you'll rig.`],
        cite: '1926.1428(a), (c)(5) · 1926.1401',
        narration: `Two roles, two different paths. The signal person needs a qualified evaluator, a test and a practical, and paperwork on site. The qualified rigger doesn't carry a federal card. The employer decides, based on what you've shown you can do with the loads on that job.` },

      { type: 'continue', label: 'Next: the stop' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm1-l2', title: 'Who owns the stop', minutes: 7, blocks: [
      { type: 'text', heading: 'Decide first',
        body: `Gusts are picking up. Marco wants the last two curtain-wall panels set before lunch. Bev says no. Who wins?`,
        narration: `Here's the setup. Wind is gusting. Marco wants two more curtain-wall panels set before lunch. Bev, in the seat, says no. Before you watch it play out, decide who wins.` },

      { type: 'dialogue', title: 'East lot, 11:20 a.m.',
        lines: [
          { speaker: 'marco', text: `Two panels, Bev. Fifteen minutes. The glazers are standing around on my dime.` },
          { speaker: 'bev', text: `That panel is a sail. I'm not flying it in these gusts until somebody who knows the numbers says it's okay.` },
          { speaker: 'marco', text: `You've flown worse.` },
          { speaker: 'bev', text: `And I've stopped worse. It's my call to stop, and I'm making it.` },
          { speaker: 'tasha', text: `Marco, let's get the crane's wind limits and the panel area to the lift director. If it's in, we fly it. If not, the glazers can prep the next bay.` },
          { speaker: 'marco', text: `Fine. Make it quick.` }
        ],
        narration: `Listen to how Bev says it, and how I give Marco a way to say yes.`,
        sb: { visual: 'Bev in the cab door, Marco with radio, Tasha with clipboard; panel on the ground behind.', search: 'crane operator talking supervisor', build: 'Storyline dialogue sim, Next button, 6 lines; Marco state "pushback" → "thinking".' } },

      { type: 'callout', variant: 'receipt', title: 'The operator\'s stop',
        body: `Whenever there's a safety concern, the operator has the authority to stop and refuse to handle a load until a qualified person decides safety has been assured.`,
        cite: '1926.1418',
        narration: `That's the rule Bev is standing on. When there's a safety concern, she can stop and refuse the load until a qualified person decides it's safe. Not until somebody yells louder. Until a qualified person decides.` },

      { type: 'cards', mode: 'plain', title: 'Three kinds of stop',
        cards: [
          { front: `Bev refuses the lift`, back: `Operator's authority. Holds until a qualified person says safety is assured.`, cite: '1926.1418' },
          { front: `Dee throws a stop signal`, back: `Anyone who sees a safety problem gives a stop or emergency stop. The operator obeys it, whoever gives it.`, cite: '1926.1417(y)' },
          { front: `Only one person signals`, back: `Signals come from one person at a time. The exception is a stop, which anyone can give.`, cite: '1926.1419(h), (j)' }
        ],
        narration: `Three kinds of stop. The operator refusing a lift. Anyone throwing a stop or emergency stop. And the one-voice rule, which has exactly one exception: the stop.`,
        sb: { build: 'Rise: Flashcards block, 3 cards.' } },

      { type: 'quote', speaker: 'dee', mood: 'worried',
        text: `What if I throw a stop and I'm wrong? Ray will never let me hear the end of it.`,
        narration: `Dee's worry is the real reason stops don't get called.` },
      { type: 'quote', speaker: 'bev', mood: 'calm',
        text: `A wrong stop costs me thirty seconds. A missed one costs somebody. Throw it.`,
        narration: `And that's Bev's answer. Thirty seconds, against somebody's life.` },

      { type: 'callout', variant: 'field-check', title: 'Field check',
        body: `On your last pick, did everyone on the ground know they could stop it? Did anyone actually say so out loud at the pre-lift meeting?`,
        input: true,
        narration: `Think about your last pick. Did anybody say out loud that everybody owns the stop?` },

      { type: 'continue', label: 'Next: myths about qualified' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm1-l3', title: 'Myth or field truth', minutes: 6, blocks: [
      { type: 'quote', speaker: 'ray', mood: 'proud',
        text: `Twenty-eight years, never dropped one. When the walkway's busy, just swing it over them. It's up for a second.`,
        narration: `Ray says this a lot. Hold onto it. We'll come back to it in Module 6.` },

      { type: 'cards', mode: 'myth', title: 'Myth or field truth?',
        cards: [
          { front: `"I've got a rigging card from a class, so I'm a qualified rigger."`, verdict: 'myth',
            back: `A class helps. Your employer still decides whether you're qualified for the loads on this job, from what you can show.`, cite: '1926.1401' },
          { front: `"A certified crane operator is automatically a qualified signal person."`, verdict: 'myth',
            back: `Different roles. A signal person needs a qualified evaluator's test and practical, documented.`, cite: '1926.1428(a)' },
          { front: `"Anybody can stop a pick."`, verdict: 'truth',
            back: `Stop and emergency stop are open to everyone, and the operator obeys them.`, cite: '1926.1417(y)' },
          { front: `"If the load is only up for a second, it's fine to be under it."`, verdict: 'myth',
            back: `A second is all a sling needs to fail. Route loads so nobody is under them, and keep the fall zone clear.`, cite: '1926.1425(a)' },
          { front: `"Signal-person paperwork has to be at the site."`, verdict: 'truth',
            back: `Paper or electronic, available on site while the person signals, listing the types of signaling they're qualified for.`, cite: '1926.1428(a)(3)' }
        ],
        narration: `Call each one before you flip it. The ones you miss are the ones your crew believes too.`,
        sb: { visual: 'Five flip cards: quote front, MYTH / FIELD TRUTH stamp on back.', search: 'construction workers talking', build: 'Rise: Flashcards block (5). Storyline: card states Normal/Flipped.' } },

      { type: 'callout', variant: 'monday', title: 'Monday: say the stop out loud',
        body: `At your next pre-lift huddle, say one sentence: "Anybody sees anything, throw a stop. Bev stops for anyone." Watch who looks relieved.`,
        narration: `Monday, try one sentence at the pre-lift huddle. Anybody sees anything, throw a stop. The operator stops for anyone. Then watch the apprentice's face.` }
    ] }
  ],

  kc: { title: 'Knowledge check: Module 1', questions: [
    { question: `A laborer who isn't the signal person gives an emergency stop. The operator should:`,
      options: [
        { text: `Ignore it; only the designated signal person signals.`, correct: false, fb: `Stop and emergency stop are the exception.` },
        { text: `Obey it and stop.`, correct: true, fb: `Whoever gives it.` },
        { text: `Finish the swing, then stop.`, correct: false, fb: `Stop now, not after.` }
      ],
      explain: `The operator obeys a stop or emergency stop signal no matter who gives it.`, cite: '1926.1417(y)' },
    { question: `Bev has a safety concern about the wind and refuses a pick. Until when can she hold?`,
      options: [
        { text: `Until the superintendent tells her to go.`, correct: false, fb: `Rank isn't the test.` },
        { text: `Until a qualified person determines that safety has been assured.`, correct: true, fb: `That's the rule.` },
        { text: `Fifteen minutes, then she must resume.`, correct: false, fb: `There's no time limit.` }
      ],
      explain: `The operator has authority to stop and refuse to handle loads until a qualified person has determined safety has been assured.`, cite: '1926.1418' },
    { question: `How does someone become a qualified signal person?`,
      options: [
        { text: `Completing an online course.`, correct: false, fb: `That's the knowledge half.` },
        { text: `A qualified evaluator (third party or the employer's own) assesses them with an oral or written test and a practical test, and it's documented.`, correct: true, fb: `Both tests, documented, kept at the site.` },
        { text: `Working five years as a rigger.`, correct: false, fb: `Experience helps, but the rule wants the evaluation.` }
      ],
      explain: `Option 1 is a third-party qualified evaluator; Option 2 is the employer's own qualified evaluator. Either way: oral or written test plus a practical test, documented.`, cite: '1926.1428(a), (c)(5)' },
    { question: `Which is true about a qualified rigger under federal OSHA?`,
      options: [
        { text: `They must carry a card from an accredited third party.`, correct: false, fb: `No third-party requirement for riggers.` },
        { text: `They meet the criteria for a qualified person, and the employer determines that for the rigging being done.`, correct: true, fb: `Right.` },
        { text: `Any crane operator is a qualified rigger.`, correct: false, fb: `A certified operator isn't automatically a qualified rigger.` }
      ],
      explain: `A qualified rigger is a rigger who meets the criteria for a qualified person. The employer decides, for the specific loads and lifts.`, cite: '1926.1401' }
  ] }
});
