/* ==========================================================================
   Module 8 — Capstone: one lift day as the competent person (20 min · Storyline)
   One scored branching day, 10 decisions from the daily rigging inspection to
   the last pick. Every call is the competent person's: inspect and tag out,
   approve the rigging plan, confirm signal person documentation and the radio
   test, walk the zone, stop the pick, hold the line, back the crew's stop.
   A weak call opens a harder consequence node. Every choice carries score,
   area and cite for the debrief scorecard. Max score: 100.
   Then the roof-set hotspot (scene `roofset`), a commitment card, and the
   hand-off to the exam and the field verification sign-off.
   ========================================================================== */
COURSE.addModule({
  id: 'm8', num: 8, title: 'Capstone: one lift day as the competent person', minutes: 20,
  build: 'Storyline',
  tagline: 'Ten calls. One crane. Your authority.',
  hero: 'img_m8_hero',
  objectives: [
    'Make the competent person\'s calls across one lift day: inspect and tag out, approve rigging, confirm signals, control the zone and stop unsafe picks.',
    'Spot and rank the rigging and signaling hazards in a rooftop-unit set.'
  ],
  citations: ['29 CFR 1926.32(f)', '29 CFR 1926.251(a)(1), (a)(2)(iii), (a)(6)', '29 CFR 1926.1408(a)(2), (b), (e)', '29 CFR 1926.1417(w), (y)', '29 CFR 1926.1418',
              '29 CFR 1926.1419(f), (h), (j)', '29 CFR 1926.1420(a), (b)', '29 CFR 1926.1421(a)', '29 CFR 1926.1424(a)', '29 CFR 1926.1425(a), (b), (c), (d)', '29 CFR 1926.1428(a)', 'ASME B30.9', 'ASME B30.26'],
  kc: false,
  jobAids: [
    { title: 'Field verification sign-off', file: 'jobaids/field-verification-signoff.html', pdf: 'jobaids/pdf/field-verification-signoff.pdf',
      desc: 'The 8 tasks your safety manager watches you do on real lifts: observed / pass / redo, date, initials, signature and the employer\'s grant of authority.' }
  ],
  lessons: [

    { id: 'm8-l1', title: 'One lift day', minutes: 20, blocks: [
      { type: 'hero', kicker: 'Module 8 · Capstone', title: 'One lift day as the competent person',
        text: `Roof steel, rebar, a curtain-wall panel and the 6,800 lb rooftop unit. One crane, one day, and every call is yours.`,
        media: 'img_m8_hero',
        narration: `This is it. One full lift day at Riverside, and I'm the competent person on every pick. Roof steel, a rebar bundle, a curtain wall panel, and the sixty-eight hundred pound rooftop unit. Bev's in the seat, Andre's signaling, Ray's crew is rigging. Today you make my calls.`,
        sb: { visual: 'Wide photo: mobile crane at a 4-story steel frame, late afternoon.', search: 'mobile crane steel building construction', build: 'Rise: Banner; Storyline capstone embedded below.' } },

      { type: 'text', heading: 'How this works',
        body: [`Ten calls, each one scored. A weak call doesn't end the day. It makes the next call harder, like a real lift day.`,
               `At the end you get a scorecard: every decision, the reason, and the receipt.`],
        narration: `Ten calls. Each one is scored. A weak call doesn't end the day, it just makes the next one harder, the way a real lift day goes. When you finish, the scorecard shows every decision, why it mattered, and the citation behind it.` },

      { type: 'charintro', characters: ['tasha', 'bev', 'andre', 'ray', 'nico', 'dee', 'marco'] },

      { type: 'scenario', id: 'm8-capstone', title: 'Capstone: one lift day as the competent person', scored: true,
        intro: `Tuesday at Riverside. 90-ton crane on the east lot. You're the designated rigging competent person. Make the calls.`,
        start: 'd1',
        narration: `Six fifteen a.m. Bev's warming up the crane, the steel truck is at the gate, and the rigging is laid out on the mats waiting for me. Go.`,
        sb: { visual: 'Reuses art: eq-web-no-tag.svg, eq-wr-kink.svg, scene-liftzone.svg (east lot steel pick), dg-hitch-bridle.svg, dg-swing-radius.svg, dg-fall-zone.svg, dg-power-line.svg, scene-roofset.svg (RTU landing). Time-of-day chip on each decision; score hidden until debrief.',
              search: 'rigging inspection construction; mobile crane pre-lift meeting; rooftop unit crane lift',
              build: 'Storyline: one scene, ~15 slides. Number variable CapScore (+choice score). Text variables Area_Inspection, Area_Rigging, Area_Signals, Area_Zone, Area_Leadership for debrief. Consequence slides (d1x, d7x, d9x) reached only from weak choices. Debrief slide lists each decision with score, area and citation.' },
        nodes: {
          d1: { speaker: 'dee', art: 'assets/art/eq-web-no-tag.svg',
            text: `6:15 a.m. My daily inspection before anything gets used. Dee lays out today's rigging. One web sling has its tag torn off, "but it looks brand new." One wire rope sling has a kink near the eye.`,
            choices: [
              { text: `Both out of service now: tag them "Do not use," move them off the mats, log it, and pull tagged replacements from the gang box.`, next: 'd2', tone: 'good', score: 10, area: 'Inspection', cite: '1926.251(a)(2)(iii); 1926.251(a)(6)',
                fb: `My inspection, my call. No legible tag means no rated load, and a damaged sling comes out of service immediately. Off the mats so nobody grabs it.` },
              { text: `Pull the kinked one. The web sling is clean, so use it on the light picks.`, next: 'd1x', tone: 'ok', score: 3, area: 'Inspection', cite: '1926.251(a)(2)(iii)',
                fb: `Half right. "Light pick" assumes you know its rating. Without the tag, nobody does.` },
              { text: `Ray's crew inspected their own gear. Initial the log and move on.`, next: 'd1x', tone: 'bad', score: 0, area: 'Inspection', cite: '1926.251(a)(6)',
                fb: `The daily before-use inspection is done by the competent person the employer designated. That's me. Signing for a look I didn't take isn't an inspection.` }
            ] },
          d1x: { speaker: 'safety',
            text: `8:30 a.m. Jordan walks the mats and finds the untagged web sling rigged on the next load. "You did the inspection today. Whose call was this?"`,
            choices: [
              { text: `Mine. Land it, swap the sling, tag out the bad gear, re-inspect the rest, and brief the crew on why.`, next: 'd2', tone: 'ok', score: 4, area: 'Inspection', cite: '1926.251(a)(6); 1926.32(f)',
                fb: `Owned and fixed. Prompt corrective measures. Catch it at 6:15 next time and it costs nothing.` },
              { text: `It held fine. Keep going.`, next: 'd2', tone: 'bad', score: 0, area: 'Inspection', cite: '1926.251(a)(6)',
                fb: `"It held" is luck, not a rating. Defective or untagged slings come out of service immediately.` }
            ] },

          d2: { speaker: 'bev', art: 'assets/art/scene-liftzone.svg',
            text: `6:45 a.m. Pre-lift meeting at the crane. Andre will signal out of Bev's view on radio. Bev leans out of the cab: "Who am I listening to, and is it on paper?" What do you settle first?`,
            choices: [
              { text: `Confirm Andre's signal person documentation is on site and lists radio and hand signals, name him as the one voice, test the radios on the dedicated channel, and agree the voice signals with Bev.`, next: 'd3', tone: 'good', score: 10, area: 'Signals', cite: '1926.1428(a)(3); 1926.1420(a), (b); 1926.1421(a)',
                fb: `I don't evaluate Andre. I check his paperwork is here and covers radio. Then one named voice, radios tested on site, signals agreed before the first pick.` },
              { text: `Andre's done this for years. Name him and sort out the radios when the first load is up.`, next: 'd3', tone: 'ok', score: 3, area: 'Signals', cite: '1926.1428(a)(3); 1926.1420(a)',
                fb: `Right person, missing receipts. His documentation has to be at the site, and radios get tested before operations, not under a hanging load.` },
              { text: `Whoever's closest to the load signals. Everybody here knows the signals.`, next: 'd3', tone: 'bad', score: 0, area: 'Signals', cite: '1926.1419(h); 1926.1428(a)',
                fb: `"Whoever's closest" is how two people end up signaling one crane, and none of them documented. One qualified signal person at a time, except stop.` }
            ] },

          d3: { speaker: 'ray', art: 'assets/art/dg-hitch-bridle.svg',
            text: `7:20 a.m. Ray brings me his plan for the roof beam: W12×26, 30 ft, about 780 lb. Two short slings, so the bridle legs sit at about 30° from horizontal. "Sign it. It's 780 pounds."`,
            choices: [
              { text: `Not approved as drawn. Longer slings so the legs are 60° or steeper. At 30° each leg sees about 780 lb; at 60° about 450. Then I sign.`, next: 'd4', tone: 'good', score: 10, area: 'Load & rigging', cite: 'ASME B30.9; load angle factor 1/sin θ',
                fb: `At 30° the factor is 2.0: each leg sees 390 × 2.0 = 780 lb. At 60° it's 390 × 1.155, about 450. I check the crew's numbers at the real angle.` },
              { text: `Approve it if each sling tag says more than 390 lb.`, next: 'd4', tone: 'ok', score: 3, area: 'Load & rigging', cite: 'ASME B30.9',
                fb: `390 is the load per leg only when the legs are vertical. At 30° each leg sees double that.` },
              { text: `Sign it. Ray has rigged more beams than anyone here.`, next: 'd4', tone: 'bad', score: 0, area: 'Load & rigging', cite: '1926.251(a)(1)',
                fb: `Experience doesn't change the angle. Low angles are how "light" picks overload slings.` }
            ] },

          d4: { speaker: 'ray',
            text: `9:00 a.m. A bundle of #5 rebar for the Level 4 slab. Ray's plan: "Single basket hitch in the middle. Quick and done." Glaziers will be receiving near the landing.`,
            choices: [
              { text: `Rejected. Two double-wrapped chokers, spaced, cinched tight, sized on the choker rating, tag line on, and rigged by one of our qualified riggers.`, next: 'd5', tone: 'good', score: 10, area: 'Load & rigging', cite: '1926.1425(c)(1), (c)(3); 1926.251(a)(1)',
                fb: `A single basket lets loose bars slide out. Chokers bite the bundle at about 75–80 % of vertical. People in the fall zone means a qualified rigger rigs it.` },
              { text: `One choker in the middle, rated well over the bundle weight. Approved.`, next: 'd5', tone: 'ok', score: 4, area: 'Load & rigging', cite: '1926.1425(c)(1)',
                fb: `Rating's fine, but one pick point lets the bundle tip and bars can slide. Two chokers keep it level and tight.` },
              { text: `Approve the basket. It's Ray's crew.`, next: 'd5', tone: 'bad', score: 0, area: 'Load & rigging', cite: '1926.1425(c)(1)',
                fb: `Bars in a single basket can shift and slide out. Rig it so nothing can be displaced.` }
            ] },

          d5: { speaker: 'tasha', art: 'assets/art/dg-swing-radius.svg',
            text: `9:45 a.m. My zone walk before the steel picks. The warning line behind the counterweight is down. Someone dropped it to let the steel truck in, and a laborer is stacking dunnage inside the swing radius.`,
            choices: [
              { text: `Hold rotation. Get the laborer out, put the line back up, and tell Bev and the crew the area is closed while the upper swings.`, next: 'd6', tone: 'good', score: 10, area: 'Lift zone', cite: '1926.1424(a)(2), (a)(3)',
                fb: `Swing-radius areas get marked and kept clear. I fix the barricade before the next swing, not after.` },
              { text: `Tell the laborer to watch the counterweight and keep working.`, next: 'd6', tone: 'bad', score: 0, area: 'Lift zone', cite: '1926.1424(a)(2)(ii)',
                fb: `Watching doesn't stop a crush. The line goes back up and the area stays closed.` },
              { text: `Leave it for the truck. It's out in ten minutes.`, next: 'd6', tone: 'ok', score: 3, area: 'Lift zone', cite: '1926.1424(a)(2)(ii)',
                fb: `Fine for the truck, if the crane doesn't swing. Close the gap or hold rotation until it's back up.` }
            ] },

          d6: { speaker: 'andre', art: 'assets/art/dg-fall-zone.svg',
            text: `10:15 a.m. Curtain-wall panel, about 1,100 lb, going up the east face to Level 3. Two glaziers are working on Level 1 right under the hoisting path.`,
            choices: [
              { text: `Hold the pick. Move the glaziers out of the fall zone, or route the panel around them. Only the people receiving it are under it at the landing.`, next: 'd7', tone: 'good', score: 10, area: 'Lift zone', cite: '1926.1425(a), (b), (d)',
                fb: `Route loads away from people, and nobody in the fall zone except those hooking, guiding or receiving it.` },
              { text: `Yell up so they know it's coming, then go.`, next: 'd7', tone: 'bad', score: 0, area: 'Lift zone', cite: '1926.1425(b)',
                fb: `A warning doesn't change where the panel lands if a clip lets go. Clear the zone.` },
              { text: `Swing it fast so it's over them for only a second.`, next: 'd7', tone: 'bad', score: 0, area: 'Lift zone', cite: '1926.1425(a)',
                fb: `"Just a second" is Ray's line. Fast swings make the load harder to control, and the fall zone is still the fall zone.` }
            ] },

          d7: { speaker: 'andre',
            text: `12:40 p.m. Andre is out of Bev's sight behind the frame, on radio. Halfway up with a beam, his radio goes dead. Dee starts waving at the cab.`,
            choices: [
              { text: `Give Bev the stop. Nothing moves until radio contact is back, or Andre is in her view with hand signals, and she confirms she understands. Dee drops her arms.`, next: 'd8', tone: 'good', score: 10, area: 'Signals', cite: '1926.1419(f), (h), (j)',
                fb: `Lost communication means the operator safely stops until it's restored and a proper signal is given and understood. Anyone can give the stop. Dee isn't the signal person.` },
              { text: `Let Dee wave Bev on. She can see the beam.`, next: 'd7x', tone: 'bad', score: 0, area: 'Signals', cite: '1926.1419(f), (h)',
                fb: `Dee isn't documented and Bev hasn't agreed anything with her. Stop until contact is back.` },
              { text: `Bev finishes slowly from memory. It was nearly landed.`, next: 'd7x', tone: 'bad', score: 0, area: 'Signals', cite: '1926.1419(f)',
                fb: `The operator can't see the landing. That's why there's a signal person. Stop, don't guess.` }
            ] },
          d7x: { speaker: 'nico',
            text: `12:42 p.m. The beam drifts into the column where Nico is connecting. He gets his hand back in time. Bev stops on her own.`,
            choices: [
              { text: `Stop everything. Fresh radio, test it on the channel, Andre moves where Bev can see him, and I talk to the crew before the next move.`, next: 'd8', tone: 'ok', score: 4, area: 'Signals', cite: '1926.1419(f); 1926.1420(a)',
                fb: `Right fix, after a near miss. The stop should have come from me the second the radio died.` },
              { text: `Nobody got hurt. Keep going.`, next: 'd8', tone: 'bad', score: 0, area: 'Signals', cite: '1926.1419(f)',
                fb: `A near miss with a connector's hand is a stop, a fix and a talk. Not a shrug.` }
            ] },

          d8: { speaker: 'marco', art: 'assets/art/dg-power-line.svg',
            text: `1:30 p.m. The last steel bundle lands on the north side, near River Road and the 13.8 kV line. Marco: "Bev's good. She'll watch it." The utility hasn't confirmed anything.`,
            choices: [
              { text: `Check if the boom, line or load could get within 20 ft. If so: warning line at 20 ft, a dedicated spotter in contact with Bev, nonconductive tag lines, and a quick meeting first. The line is energized.`, next: 'd9', tone: 'good', score: 10, area: 'Lift zone', cite: '1926.1408(a)(2), (b), (e)',
                fb: `Up to 350 kV, it's 20 ft unless the utility gives the voltage for Table A. Assume energized. I plan the encroachment prevention before the pick.` },
              { text: `Keep 10 ft. It's only 13.8 kV.`, next: 'd9', tone: 'ok', score: 3, area: 'Lift zone', cite: '1926.1408(a)(2)(iii), (c)',
                fb: `Table A does allow 10 ft up to 50 kV, but only once the utility confirms the voltage. Until then, it's 20 ft.` },
              { text: `Bev's got it. She's been doing this 24 years.`, next: 'd9', tone: 'bad', score: 0, area: 'Lift zone', cite: '1926.1408(b)',
                fb: `Operators can't judge distance to a wire from the cab. The rule calls for a warning line plus a spotter or a device.` }
            ] },

          d9: { speaker: 'marco', art: 'assets/art/scene-roofset.svg',
            text: `2:45 p.m. The rooftop unit is hooked up. The tag lines aren't rigged yet and the mechanical sub is billing standby. Marco: "We're two weeks behind. Skip the tag lines and get it on the curb."`,
            choices: [
              { text: `"Five minutes, Marco." Tag lines on, nobody under it, then we fly it. Tell him what it costs if it spins into the screen wall.`, next: 'd10', tone: 'good', score: 10, area: 'Leadership', cite: '1926.32(f); 1926.1417(w); 1926.1425(b)',
                fb: `Holding the line is the job the employer gave me. A spinning 6,800 lb unit is a hazard, and I'm authorized to correct it.` },
              { text: `Fly it without tag lines, but slowly.`, next: 'd9x', tone: 'bad', score: 0, area: 'Leadership', cite: '1926.1417(w)',
                fb: `Slow doesn't stop rotation on a wide unit in wind. Tag lines first.` },
              { text: `Tell Marco it's his call. He's the superintendent.`, next: 'd9x', tone: 'bad', score: 0, area: 'Leadership', cite: '1926.32(f)',
                fb: `The corrective measure is mine to take. Hand it off and the crew learns the schedule outranks me.` }
            ] },
          d9x: { speaker: 'dee',
            text: `2:52 p.m. The unit starts turning at the curb. Dee reaches under the corner to line it up with the rails.`,
            choices: [
              { text: `"Hands off, step out." Stop the descent, rig tag lines, and guide it from outside. Then I tell Marco why we stopped.`, next: 'd10', tone: 'ok', score: 4, area: 'Leadership', cite: '1926.1425(b), (d); 1926.1417(w)',
                fb: `Right fix, late. Nobody puts a hand under a suspended load. The five minutes would have been cheaper.` },
              { text: `Tell her to be careful and keep going.`, next: 'd10', tone: 'bad', score: 0, area: 'Leadership', cite: '1926.1425(b)',
                fb: `"Careful" doesn't hold up 6,800 lb. Get her out from under it.` }
            ] },

          d10: { speaker: 'ray',
            text: `4:10 p.m. Last pick. The wind is gusting and the tag lines are fighting the dunnage. Before anyone asks, Ray gives Bev the stop: "Not like this. Land it, we'll finish in the morning." Marco's on the radio.`,
            choices: [
              { text: `Back Ray. Bev lands it, the crew secures it, and I tell Marco the plan: first pick tomorrow at 7.`, next: 'endgood', tone: 'good', score: 10, area: 'Leadership', cite: '1926.1418; 1926.1417(y)',
                fb: `Anyone can give the stop, the operator obeys it, and the operator can refuse loads until safety is assured. Ray just did the job.` },
              { text: `Wait for Marco to decide.`, next: 'endok', tone: 'ok', score: 3, area: 'Leadership', cite: '1926.1417(y)',
                fb: `The stop doesn't wait for a superintendent. Back the stop, then call Marco.` },
              { text: `Talk Ray out of it. It's one more pick.`, next: 'endbad', tone: 'bad', score: 0, area: 'Leadership', cite: '1926.1418; 1926.1417(y)',
                fb: `You just taught the crew that a stop is negotiable. Next time nobody gives it.` }
            ] },

          endgood: { end: true, outcome: 'good', title: 'Day over. Everything landed. Everyone went home.',
            text: `Ray called the stop himself, and you backed him. That's a crew that stops without you. Check your scorecard: anything below 10 is what to practice this week.`, cite: '1926.1417(y)' },
          endok: { end: true, outcome: 'ok', title: 'Day over. The stop waited too long.',
            text: `Everybody went home, but the last stop sat on a radio while the load fought the wind. Check your scorecard for the calls that cost points.`, cite: '1926.1418' },
          endbad: { end: true, outcome: 'bad', title: 'Day over. The crew learned the wrong lesson.',
            text: `A stop got talked down by the competent person. That's the habit that ends with someone under a load. Check your scorecard, then replay the day.`, cite: '1926.1417(y)' }
        } },

      { type: 'callout', variant: 'note', title: 'Reading your scorecard',
        body: `90 or more: you're running lifts like a competent person. 70–89: solid, with a gap or two. Under 70: replay it, then revisit the modules your scorecard flags.`,
        narration: `How to read the scorecard. Ninety or better, you're running lifts the way a competent person should. Seventy to eighty-nine, solid with a gap or two. Under seventy, replay the day and go back to the areas it flags. That's what it's for.` },

      { type: 'hotspot', id: 'm8-roofset', title: 'Last look: the rooftop unit set', scene: 'roofset', rank: true,
        intro: `Before Bev brings the RTU down, I walk the roof. Find what's wrong with this set, then rank the three worst.`,
        hazards: ['hand-under-rtu', 'shackle-bolt-pin', 'eyebolt-side-load', 'sling-sharp-edge', 'signal-no-view', 'rtu-no-tagline'],
        narration: `One last walk before the unit comes down. It's my set to approve. Find what's wrong, then rank the three that could hurt someone worst.`,
        sb: { visual: 'scene-roofset.svg: RTU over the curb on a spreader bar; 6 hazards, 2 decoys.', search: 'rooftop unit crane lift spreader bar', build: 'Storyline: hotspot slide, one layer per hazard; ranking drag layer after all found. Variable M8_HazardsFound.' } },

      { type: 'continue', label: 'Before you go' },

      { type: 'quote', speaker: 'bev', mood: 'calm',
        text: `I don't need a hero on the ground. I need somebody who checks the gear, keeps one clear voice, and stops it when it's wrong.`,
        narration: `Bev gets the last word.` },

      { type: 'commitment', id: 'm8-commitment', title: 'Your commitment card',
        prompt: `What's the one thing you'll do differently on your next lift day as the competent person?`,
        examples: [
          `Inspect every sling myself before the first pick, and tag out anything without a tag.`,
          `Check the sling angle on the crew's plan before I sign it.`,
          `See the signal person's paperwork before the radio test.`,
          `If the radio drops, I give the stop.`,
          `Hold the line with Marco in one sentence: what's wrong and the fastest fix.`
        ],
        narration: `One thing, not ten. What will you do differently on your next lift day as the competent person? Write it in your own words and save the card where you'll see it.`,
        sb: { visual: 'Card preview in brand colors with learner text, name and date; download as PNG.', search: 'n/a', build: 'Storyline: text entry → variable Commitment; card layer shows it. Rise alt: text entry + downloadable template.' } },

      { type: 'text', heading: "What's next: the final exam",
        body: [`35 questions drawn from pools, mostly Riverside scenarios where you're the competent person. Pass with 80 % and all 7 critical items right. You get 3 attempts.`,
               `Miss a critical item and the course reopens the module behind it before your next try.`],
        narration: `Next is the final exam. Thirty-five questions, mostly scenarios like today, with you as the competent person. You need eighty percent and all seven critical items right: stopping an unsafe pick, sling angles, removing damaged gear, stopping when communication is lost, the fall zone, power-line clearance, and stopping work under schedule pressure. Three attempts.` },

      { type: 'callout', variant: 'warning', title: 'The exam is not the designation',
        body: `Passing earns a knowledge certificate. You're designated only after your safety manager signs the field verification and your employer grants authority to take prompt corrective measures. It doesn't make you a signal person or a qualified rigger. <cite>1926.32(f)</cite> <cite>1926.1428(a)</cite>`,
        narration: `Important. Passing the exam gets you a certificate for the knowledge part. You're not the competent person until your safety manager watches you do the eight field items on real lifts, signs the sign-off, and your employer gives you the authority to fix what you find. And it doesn't make you a signal person or a qualified rigger.` },

      { type: 'download', title: 'Field verification sign-off', desc: 'The 8 tasks your safety manager watches you do on real lifts: observed / pass / redo, with signature and the employer\'s grant of authority.',
        file: 'jobaids/field-verification-signoff.html', pdf: 'jobaids/pdf/field-verification-signoff.pdf' },

      { type: 'callout', variant: 'monday', title: 'Monday',
        body: `Do your commitment on the first pick of the day. Then ask Jordan to book your field verification on a live lift.`,
        narration: `Monday. Do the thing on your commitment card on the first pick of the day. Then ask Jordan to book your field verification on a live lift. See you at the exam.` }
    ] }
  ]
});
