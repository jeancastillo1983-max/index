/* ==========================================================================
   Module 8 — Capstone: lift day at Riverside (20 min · Storyline)
   One scored branching day, 10 decisions from the 6:45 pre-lift meeting to the
   last pick. A weak call opens a harder consequence node. Every choice carries
   score, area and cite for the debrief scorecard. Max score: 100.
   Then the roof-set hotspot (scene `roofset`), a commitment card, and the
   hand-off to the exam and the practical field evaluation.
   ========================================================================== */
COURSE.addModule({
  id: 'm8', num: 8, title: 'Capstone: lift day at Riverside', minutes: 20,
  build: 'Storyline',
  tagline: 'Ten calls. One crane. Nobody under it.',
  hero: 'img_m8_hero',
  objectives: [
    'Apply load, rigging, inspection, signal, lift-zone and planning decisions in one continuous lift day.',
    'Spot and rank the rigging and signaling hazards in a rooftop-unit set.'
  ],
  citations: ['29 CFR 1926.251(a)(1), (a)(2)(iii), (a)(6)', '29 CFR 1926.1408(a)(2), (b)', '29 CFR 1926.1417(w), (y)', '29 CFR 1926.1418',
              '29 CFR 1926.1419(f), (h), (j)', '29 CFR 1926.1420(a), (b)', '29 CFR 1926.1421(a)', '29 CFR 1926.1425(a), (b), (c), (d)', '29 CFR 1926.1428', 'ASME B30.9', 'ASME B30.26'],
  kc: false,
  jobAids: [
    { title: 'Field evaluation form', file: 'jobaids/field-evaluation-form.html', pdf: 'jobaids/pdf/field-evaluation-form.pdf',
      desc: 'Signal person practical test (qualified evaluator) and rigger demonstration: 8 items, observed / pass / redo, with signatures.' }
  ],
  lessons: [

    { id: 'm8-l1', title: 'Lift day', minutes: 20, blocks: [
      { type: 'hero', kicker: 'Module 8 · Capstone', title: 'Lift day at Riverside',
        text: `Roof steel, rebar, a curtain-wall panel and the 6,800 lb rooftop unit. One crane, one day, and you're the rigger everybody looks at.`,
        media: 'img_m8_hero',
        narration: `This is it. One full lift day at Riverside. Roof steel, a rebar bundle, a curtain wall panel, and the big one: the sixty-eight hundred pound rooftop unit. Bev's in the seat, Andre's signaling, and I'm rigging. Today you make my calls.`,
        sb: { visual: 'Wide photo: mobile crane at a 4-story steel frame, late afternoon.', search: 'mobile crane steel building construction', build: 'Rise: Banner; Storyline capstone embedded below.' } },

      { type: 'text', heading: 'How this works',
        body: [`Ten calls, each one scored. A weak call doesn't end the day. It makes the next call harder, like a real lift day.`,
               `At the end you get a scorecard: every decision, the reason, and the receipt.`],
        narration: `Ten calls. Each one is scored. A weak call doesn't end the day, it just makes the next one harder, the way a real lift day goes. When you finish, the scorecard shows every decision, why it mattered, and the citation behind it.` },

      { type: 'charintro', characters: ['tasha', 'bev', 'andre', 'ray', 'nico', 'dee'] },

      { type: 'scenario', id: 'm8-capstone', title: 'Capstone: lift day at Riverside', scored: true,
        intro: `Tuesday at Riverside. 90-ton crane on the east lot. You're the qualified rigger on the picks. Make the calls.`,
        start: 'd1',
        narration: `Six forty-five a.m. Bev's warming up the crane, the steel truck is at the gate, and the crew is standing at the outriggers waiting on you. Go.`,
        sb: { visual: 'Reuses art: scene-liftzone.svg (east lot steel pick), scene-roofset.svg (RTU landing), dg-power-line.svg. Time-of-day chip on each decision; score hidden until debrief.',
              search: 'mobile crane pre-lift meeting; steel beam rigging; rooftop unit crane lift',
              build: 'Storyline: one scene, ~15 slides. Number variable CapScore (+choice score). Text variables Area_Load, Area_Rigging, Area_Signals, Area_Zone, Area_Planning for debrief. Consequence slides (d3x, d7x) reached only from weak choices. Debrief slide lists each decision with score, area and citation.' },
        nodes: {
          d1: { speaker: 'tasha', art: 'assets/art/scene-liftzone.svg',
            text: `6:45 a.m. pre-lift meeting at the crane. Andre, Ray, Dee and Nico are here. Bev leans out of the cab: "Who am I listening to today?" What do you settle first?`,
            choices: [
              { text: `Name Andre as the one signal person, test the radios on the dedicated channel right here, and agree the voice signals and the hand-signal backup with Bev.`, next: 'd2', tone: 'good', score: 10, area: 'Planning', cite: '1926.1420(a), (b); 1926.1421(a)',
                fb: `One named voice, radios tested on site, signals agreed before the first pick. Bev knows exactly who she's listening to.` },
              { text: `Andre signals. We'll sort out the radios when the first load is up.`, next: 'd2', tone: 'ok', score: 4, area: 'Planning', cite: '1926.1420(a)',
                fb: `Right person, wrong timing. Radios get tested on site before operations, not under a hanging load.` },
              { text: `Whoever's closest to the load signals. Everybody here knows the signals.`, next: 'd2', tone: 'bad', score: 0, area: 'Planning', cite: '1926.1419(h)',
                fb: `"Whoever's closest" is how two people end up signaling one crane. Only one person signals at a time, except stop.` }
            ] },

          d2: { speaker: 'nico', art: 'assets/art/dg-hitch-bridle.svg',
            text: `7:20 a.m. Roof beam: W12×26, 30 ft long, about 780 lb. Ray grabbed two short slings, so the bridle legs sit at about 30° from horizontal. Nico: "It's 780 pounds. Send it."`,
            choices: [
              { text: `Swap to longer slings so the legs are at 60° or steeper. At 30° each leg carries about the full 780 lb; at 60° it's about 450.`, next: 'd3', tone: 'good', score: 10, area: 'Load & math', cite: 'ASME B30.9; load angle factor 1/sin θ',
                fb: `Right. At 30° the factor is 2.0: each leg sees 390 × 2.0 = 780 lb. At 60° it's 390 × 1.155, about 450. Flatter legs, more tension.` },
              { text: `Check the tags: if each sling is rated over 390 lb, it's fine.`, next: 'd3', tone: 'ok', score: 3, area: 'Load & math', cite: 'ASME B30.9',
                fb: `390 is the load per leg only when the legs are vertical. At 30° each leg sees double that.` },
              { text: `Send it. It's a light beam.`, next: 'd3', tone: 'bad', score: 0, area: 'Load & math', cite: '1926.251(a)(1)',
                fb: `Light beams still get rigged at the actual angle. Low angles are how "light" picks overload slings.` }
            ] },

          d3: { speaker: 'dee', art: 'assets/art/eq-web-no-tag.svg',
            text: `8:05 a.m. Pre-shift inspection of the rigging for the rebar pick. Dee holds up a web sling: no cuts, no burns, but the tag is torn off. "It looks brand new."`,
            choices: [
              { text: `Out of service. Cut it or tag it "Do not use," and grab a tagged sling from the gang box.`, next: 'd4', tone: 'good', score: 10, area: 'Rigging & inspection', cite: '1926.251(a)(2)(iii); 1926.251(a)(6)',
                fb: `No legible tag means no rated load, so nobody can rig it within its rating. It doesn't get used.` },
              { text: `It looks good. Use it for the light pick, then pull it tonight.`, next: 'd3x', tone: 'bad', score: 0, area: 'Rigging & inspection', cite: '1926.251(a)(2)(iii)',
                fb: `"Light pick" assumes you know its rating. Without the tag, you don't.` },
              { text: `Write the rating on it in marker from a matching sling.`, next: 'd3x', tone: 'bad', score: 0, area: 'Rigging & inspection', cite: '1926.251(a)(2)(i)',
                fb: `Markings come from the manufacturer and are permanently affixed. A guess in marker is not a rating.` }
            ] },
          d3x: { speaker: 'tasha',
            text: `8:30 a.m. Jordan walks the gang box and finds the untagged sling rigged on the next load. "Whose call was this?"`,
            choices: [
              { text: `Mine. Land the load, swap the sling for a tagged one, re-inspect the rest, and brief the crew.`, next: 'd4', tone: 'ok', score: 5, area: 'Rigging & inspection', cite: '1926.251(a)(6)',
                fb: `Owned and fixed. Catch it at the pre-shift check next time and it costs nothing.` },
              { text: `It held fine. Keep going.`, next: 'd4', tone: 'bad', score: 0, area: 'Rigging & inspection', cite: '1926.251(a)(6)',
                fb: `"It held" is luck, not a rating. Damaged or untagged slings come out of service immediately.` }
            ] },

          d4: { speaker: 'ray',
            text: `9:00 a.m. A bundle of #5 rebar for the Level 4 slab. Ray: "Single basket hitch in the middle. Quick and done."`,
            choices: [
              { text: `Two double-wrapped chokers, spaced apart, cinched tight, with a tag line. Check the choker rating, not the vertical rating.`, next: 'd5', tone: 'good', score: 10, area: 'Rigging & inspection', cite: '1926.1425(c)(1); 1926.251(a)(1)',
                fb: `A single basket lets loose bars slide out. Chokers bite the bundle. A choker is rated at about 75–80 % of vertical, so size it on that.` },
              { text: `One choker in the middle, rated well over the bundle weight.`, next: 'd5', tone: 'ok', score: 4, area: 'Rigging & inspection', cite: '1926.1425(c)(1)',
                fb: `Rating's fine, but one pick point lets the bundle tip and bars can slide. Two chokers keep it level and tight.` },
              { text: `Basket hitch, like Ray said.`, next: 'd5', tone: 'bad', score: 0, area: 'Rigging & inspection', cite: '1926.1425(c)(1)',
                fb: `Bars in a single basket can shift and slide out. Rig it so nothing can be displaced.` }
            ] },

          d5: { speaker: 'andre', art: 'assets/art/dg-fall-zone.svg',
            text: `10:15 a.m. Curtain-wall panel, about 1,100 lb, going up the east face to Level 3. Two glaziers are working on Level 1 right under the hoisting path.`,
            choices: [
              { text: `Hold the pick. Move the glaziers out of the fall zone, or route the panel around them. Only the people receiving it are under it at the landing.`, next: 'd6', tone: 'good', score: 10, area: 'Lift zone', cite: '1926.1425(a), (b), (d)',
                fb: `Route loads away from people, and nobody in the fall zone except those hooking, guiding or receiving it.` },
              { text: `Yell up so they know it's coming, then go.`, next: 'd6', tone: 'bad', score: 0, area: 'Lift zone', cite: '1926.1425(b)',
                fb: `A warning doesn't change where the panel lands if a clip lets go. Clear the zone.` },
              { text: `Swing it fast so it's over them for only a second.`, next: 'd6', tone: 'bad', score: 0, area: 'Lift zone', cite: '1926.1425(a)',
                fb: `"Just a second" is Ray's line. Fast swings make the load harder to control, and the fall zone is still the fall zone.` }
            ] },

          d6: { speaker: 'bev',
            text: `11:00 a.m. Mid-pick. Andre is signaling "swing left." Ray, on the deck, starts waving Bev to come up. Bev stops the crane: "Two of you. Who's got it?"`,
            choices: [
              { text: `Ray steps back. Andre is the only signal person. If Ray sees a problem, he gives the stop, nothing else.`, next: 'd7', tone: 'good', score: 10, area: 'Signals', cite: '1926.1419(h), (j)',
                fb: `One person signals at a time. Anyone can give the stop, and Bev obeys it, but the moves come from one voice.` },
              { text: `Let Ray take over. He can see the landing better.`, next: 'd7', tone: 'ok', score: 4, area: 'Signals', cite: '1926.1419(h); 1926.1428',
                fb: `Changing signal persons mid-pick needs a clean handoff with Bev, and a qualified signal person. Ray isn't documented.` },
              { text: `Tell Bev to follow whoever makes more sense.`, next: 'd7', tone: 'bad', score: 0, area: 'Signals', cite: '1926.1419(h)',
                fb: `That puts the guessing on Bev with a load in the air. One signal person, every time.` }
            ] },

          d7: { speaker: 'andre',
            text: `12:40 p.m. Andre is out of Bev's sight behind the frame, on radio. Halfway up with a beam, his radio goes dead.`,
            choices: [
              { text: `Bev stops and holds. Nothing moves until radio contact is back, or Andre is in her view with the agreed hand signals, and she confirms she understands.`, next: 'd8', tone: 'good', score: 10, area: 'Signals', cite: '1926.1419(f)',
                fb: `Lost communication means the operator safely stops until it's restored and a proper signal is given and understood.` },
              { text: `Dee waves Bev on from the ground. She can see the beam.`, next: 'd7x', tone: 'bad', score: 0, area: 'Signals', cite: '1926.1419(f), (h)',
                fb: `Dee isn't the signal person, and Bev hasn't agreed anything with her. Stop until contact is back.` },
              { text: `Bev finishes slowly from memory. It was nearly landed.`, next: 'd7x', tone: 'bad', score: 0, area: 'Signals', cite: '1926.1419(f)',
                fb: `The operator can't see the landing. That's why there's a signal person. Stop, don't guess.` }
            ] },
          d7x: { speaker: 'nico',
            text: `12:42 p.m. The beam drifts into the column where Nico is connecting. He gets his hand back in time. Bev stops on her own.`,
            choices: [
              { text: `Stop everything. Fresh radio, test it on the channel, and Andre moves where Bev can see him before the next move.`, next: 'd8', tone: 'ok', score: 4, area: 'Signals', cite: '1926.1419(f); 1926.1420(a)',
                fb: `Right fix, after a near miss. The stop should have come the second the radio died.` },
              { text: `Nobody got hurt. Keep going.`, next: 'd8', tone: 'bad', score: 0, area: 'Signals', cite: '1926.1419(f)',
                fb: `A near miss with a connector's hand is a stop, a fix and a talk. Not a shrug.` }
            ] },

          d8: { speaker: 'marco', art: 'assets/art/dg-power-line.svg',
            text: `1:30 p.m. The last steel bundle has to land on the north side, near River Road. The 13.8 kV line is there. Marco: "Bev's good. She'll watch it."`,
            choices: [
              { text: `Check whether the boom, line or load could get within 20 ft. If so: warning line or barricade at 20 ft, a dedicated spotter in contact with Bev, nonconductive tag lines, and a quick meeting first.`, next: 'd9', tone: 'good', score: 10, area: 'Lift zone', cite: '1926.1408(a)(2), (b)',
                fb: `Up to 350 kV, the clearance is 20 ft unless the utility gives the voltage for Table A. You plan the encroachment prevention before the pick.` },
              { text: `Keep 10 ft. It's only 13.8 kV.`, next: 'd9', tone: 'ok', score: 3, area: 'Lift zone', cite: '1926.1408(a)(2)(iii), (c)',
                fb: `Table A does allow 10 ft up to 50 kV, but only once the utility confirms the voltage. Until then, it's 20 ft.` },
              { text: `Bev's got it. She's been doing this 24 years.`, next: 'd9', tone: 'bad', score: 0, area: 'Lift zone', cite: '1926.1408(b)',
                fb: `Operators can't judge distance to a wire from the cab. That's why the rule calls for a warning line plus a spotter or a device.` }
            ] },

          d9: { speaker: 'dee', art: 'assets/art/scene-roofset.svg',
            text: `2:45 p.m. The 6,800 lb rooftop unit is coming down onto its curb. Dee reaches under the corner to line it up with the rails.`,
            choices: [
              { text: `"Hands off, step out." Stop the descent, guide it with tag lines from outside, and push only on the side of the unit, never under it.`, next: 'd10', tone: 'good', score: 10, area: 'Lift zone', cite: '1926.1425(b), (d); 1926.1417(w)',
                fb: `Only the people receiving it are near it, and nobody puts a hand or foot under a suspended load.` },
              { text: `Tell her to be careful and keep going slowly.`, next: 'd10', tone: 'bad', score: 0, area: 'Lift zone', cite: '1926.1425(b)',
                fb: `"Careful" doesn't hold up 6,800 lb. Get her out from under it.` },
              { text: `Let Ray do it. He's done a hundred of these.`, next: 'd10', tone: 'bad', score: 0, area: 'Lift zone', cite: '1926.1425(b)',
                fb: `Experience doesn't change what happens if the load drops. Nobody goes under it.` }
            ] },

          d10: { speaker: 'ray',
            text: `4:10 p.m. Last pick. The wind is gusting and the tag lines are fighting the dunnage. Before anyone asks, Ray gives Bev the stop: "Not like this. Land it and we'll finish in the morning." Marco is on the radio.`,
            choices: [
              { text: `Back Ray. Bev lands it, the crew secures it, and you tell Marco the plan: first pick tomorrow at 7.`, next: 'endgood', tone: 'good', score: 10, area: 'Planning', cite: '1926.1418; 1926.1417(y)',
                fb: `Anyone can give the stop, the operator obeys it, and the operator can refuse loads until safety is assured. Ray just did the job.` },
              { text: `Wait for Marco to decide.`, next: 'endok', tone: 'ok', score: 3, area: 'Planning', cite: '1926.1417(y)',
                fb: `The stop doesn't wait for a superintendent. Back the stop, then call Marco.` },
              { text: `Talk Ray out of it. It's one more pick.`, next: 'endbad', tone: 'bad', score: 0, area: 'Planning', cite: '1926.1418; 1926.1417(y)',
                fb: `You just taught the crew that a stop is negotiable. Next time nobody gives it.` }
            ] },

          endgood: { end: true, outcome: 'good', title: 'Day over. Everything landed. Everyone went home.',
            text: `Ray called the stop himself, and you backed him. Check your scorecard: every call, the reason, and the receipt. Anything below 10 is what to practice this week.`, cite: '1926.1417(y)' },
          endok: { end: true, outcome: 'ok', title: 'Day over. The stop waited too long.',
            text: `Everybody went home, but the last stop sat on a radio while the load fought the wind. Check your scorecard for the calls that cost points.`, cite: '1926.1418' },
          endbad: { end: true, outcome: 'bad', title: 'Day over. The crew learned the wrong lesson.',
            text: `A stop got talked down. That's the habit that ends with someone under a load. Check your scorecard, then replay the day.`, cite: '1926.1417(y)' }
        } },

      { type: 'callout', variant: 'note', title: 'Reading your scorecard',
        body: `90 or more: you're rigging and signaling like a pro. 70–89: solid, with a gap or two. Under 70: replay it, then revisit the modules your scorecard flags.`,
        narration: `How to read the scorecard. Ninety or better, you're rigging and signaling like a pro. Seventy to eighty-nine, solid with a gap or two. Under seventy, replay the day and go back to the areas it flags. That's what it's for.` },

      { type: 'hotspot', id: 'm8-roofset', title: 'Last look: the rooftop unit set', scene: 'roofset', rank: true,
        intro: `Before Bev brings the RTU down, walk the roof. Find what's wrong with this set, then rank the three worst.`,
        hazards: ['hand-under-rtu', 'shackle-bolt-pin', 'eyebolt-side-load', 'sling-sharp-edge', 'signal-no-view', 'rtu-no-tagline'],
        narration: `One last walk before the unit comes down. Find what's wrong with this set, then rank the three that could hurt someone worst.`,
        sb: { visual: 'scene-roofset.svg: RTU over the curb on a spreader bar; 6 hazards, 2 decoys.', search: 'rooftop unit crane lift spreader bar', build: 'Storyline: hotspot slide, one layer per hazard; ranking drag layer after all found. Variable M8_HazardsFound.' } },

      { type: 'continue', label: 'Before you go' },

      { type: 'quote', speaker: 'bev', mood: 'calm',
        text: `I don't need heroes on the ground. I need one clear voice, a load that's rigged right, and nobody under it.`,
        narration: `Bev gets the last word.` },

      { type: 'commitment', id: 'm8-commitment', title: 'Your commitment card',
        prompt: `What's the one thing you'll do differently on your next pick?`,
        examples: [
          `Check the sling angle before I check the tag.`,
          `No tag, no lift. It goes in the out-of-service bin.`,
          `One signal person, named out loud at the pre-lift meeting.`,
          `If the radio drops, the hook stops.`,
          `Nobody under the load. Not for a second.`
        ],
        narration: `One thing, not ten. What will you do differently on your next pick? Write it in your own words and save the card where you'll see it.`,
        sb: { visual: 'Card preview in brand colors with learner text, name and date; download as PNG.', search: 'n/a', build: 'Storyline: text entry → variable Commitment; card layer shows it. Rise alt: text entry + downloadable template.' } },

      { type: 'text', heading: "What's next: the final exam",
        body: [`35 questions drawn from pools, mostly Riverside scenarios. Pass with 80 % and every one of the 7 critical items right. You get 3 attempts.`,
               `Miss a critical item and the course reopens the module behind it before your next try.`],
        narration: `Next is the final exam. Thirty-five questions, mostly scenarios like today. You need eighty percent and all seven critical items right: sling angles, removal from service, the emergency stop, when you need a signal person, the fall zone, power-line clearance, and stopping when communication is lost. Three attempts.` },

      { type: 'callout', variant: 'warning', title: 'The exam is not the qualification',
        body: `Passing earns a knowledge certificate. A signal person also needs a practical test documented by a qualified evaluator, and a qualified rigger is one your employer has seen do the work. <cite>1926.1428</cite> <cite>1926.1401</cite>`,
        narration: `Important. Passing the exam gets you a certificate for the knowledge part. To signal, you also need a practical test by a qualified evaluator, documented and kept at the site. To be a qualified rigger, your employer has to see you do the rigging. Both go on the field evaluation form.` },

      { type: 'download', title: 'Field evaluation form', desc: 'Bring it to your practical: 8 items, observed / pass / redo, with the evaluator\'s signature.',
        file: 'jobaids/field-evaluation-form.html', pdf: 'jobaids/pdf/field-evaluation-form.pdf' },

      { type: 'callout', variant: 'monday', title: 'Monday',
        body: `Do your commitment on the first pick of the day. Then ask Jordan to book your practical evaluation.`,
        narration: `Monday. Do the thing on your commitment card on the first pick of the day. Then ask Jordan to book your practical evaluation. See you at the exam.` }
    ] }
  ]
});
