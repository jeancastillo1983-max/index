/* ==========================================================================
   Module 9 — Leading the lift: one shift at Riverside (25 min · Storyline)
   l1 roles (operator, occupant, supervisor) · l2 crew talk (toolbox builder,
   Ray coaches a new glazier: thread payoff) · l3 scored capstone (10 calls,
   score/area/cite on every choice) · l4 the practical evaluation, familiarization,
   commitment card, job aid. Last module: no kc.
   Voice: Tasha, lead hand and the site's MEWP supervisor, first person.
   ========================================================================== */
COURSE.addModule({
  id: 'm9', num: 9, title: 'Leading the lift: one shift at Riverside', minutes: 25,
  build: 'Storyline',
  tagline: 'Ten calls. One shift. Then the part a screen can’t do: the practical.',
  hero: 'img_m9_hero',
  objectives: [
    'Describe the duties of the MEWP operator, the occupant and the supervisor, and who may run a lift.',
    'Lead a five-minute crew talk built from a real story, a hazard and a commitment.',
    'Apply inspection, planning, fall protection, capacity, positioning, power-line and rescue decisions in one continuous scenario.',
    'Explain what the practical evaluation and familiarization require before anyone is authorized to operate.'
  ],
  citations: ['29 CFR 1926.453(b)(2)(i)–(ix)', '29 CFR 1926.21(b)(2)', '29 CFR 1926.451(g)', '29 CFR 1926.452(w)', '29 CFR 1926.454',
              '29 CFR 1926.416(a)(1)', 'OSHA Aerial Lifts fact sheet; Hazard Alert OSHA 3842', 'ANSI/SAIA A92.22', 'ANSI/SAIA A92.24'],
  jobAids: [{ title: 'Operator practical evaluation + familiarization record', file: 'jobaids/operator-practical-evaluation.html',
              pdf: 'jobaids/pdf/operator-practical-evaluation.pdf',
              desc: 'Ten observed tasks signed by a qualified evaluator, a familiarization line for every make and model, and an occupant briefing log.' }],

  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm9-l1', title: 'Decide first: who gets to ride?', minutes: 6, blocks: [
      { type: 'hero', kicker: 'Module 9 · Leading the lift', title: 'One shift at Riverside',
        text: `Everything you’ve learned, in one day. First, who gets the keys and who gets to ride.`,
        media: 'img_m9_hero',
        narration: `Last module. Everything from the walkaround to the rescue, in one shift at Riverside. But first, a question I get every week: who gets the keys, and who gets to ride.`,
        sb: { visual: 'Wide photo: boom lifts at a curtain wall, end of day light.', search: 'boom lift curtain wall construction', build: 'Rise: Banner block with image overlay.' } },

      { type: 'mcq', id: 'm9-mcq-ride',
        question: `7:10 a.m. Nina needs a third person in her boom basket to steady a glass unit. Marco sends a new glazier who has never been in a MEWP. What do you do?`,
        options: [
          { text: `Let him ride. Only the operator needs training.`, correct: false,
            fb: `Occupants need instruction too: the fall protection on that machine, the emergency stop, and how to bring the platform down if the operator can’t.` },
          { text: `Brief him on that machine before he goes up: harness and platform anchor, e-stop, how to lower if Nina can’t. Check the load with three people.`, correct: true,
            fb: `Right. A briefed occupant is a backup operator in an emergency. And a third person plus glass is a capacity question.` },
          { text: `He can’t ride until he’s passed the full operator course.`, correct: false,
            fb: `Too strict for an occupant who won’t run it. He needs the occupant briefing, not operator authorization.` }
        ],
        explain: `Operators are trained, evaluated and familiarized. Occupants are instructed on the machine they ride. Supervisors make sure both happened.`,
        cite: 'ANSI/SAIA A92.22; A92.24',
        narration: `Seven ten. Nina needs a third person in the basket to steady a glass unit, and Marco sends a glazier who's never been in a lift. What's your call?`,
        sb: { visual: 'Photo of a boom basket at the curtain wall; Nina and the new glazier avatars.', search: 'boom lift basket glazing curtain wall', build: 'Rise: Knowledge check (multiple choice), feedback per option.' } },

      { type: 'tabs',
        items: [
          { title: 'Operator', body: `Trained, practically evaluated and familiarized on that make and model. Does the pre-start inspection and function test, reads the decals, runs the machine, and stops when something is wrong. <cite>1926.453(b)(2)(i)–(ii)</cite>` },
          { title: 'Occupant', body: `Rides, doesn’t drive. Briefed on the fall protection for that machine, the emergency stop, and how to bring the platform down if the operator can’t. Stays on the floor, inside the rails. <cite>A92.22</cite>` },
          { title: 'Supervisor', body: `Assigns only authorized operators and briefed occupants. Makes sure the risk assessment and rescue plan exist before anyone goes up. Stops a lift that isn’t right. <cite>A92.24</cite>` }
        ],
        narration: `Three roles. The operator is trained, evaluated and familiarized on that exact machine. The occupant rides, doesn't drive, and is briefed on the fall protection, the emergency stop, and how to get the platform down if the operator can't. The supervisor, that's me on this job, assigns only people who are ready, makes sure the risk assessment and the rescue plan are real, and stops the lift when it isn't right.`,
        sb: { visual: 'Three tabs with role icons: steering joystick, harness, clipboard.', search: 'construction supervisor clipboard aerial lift', build: 'Rise: Tabs block.' } },

      { type: 'sort', id: 'm9-sort-roles', title: 'Whose job is it?',
        prompt: `Tap each duty, then tap the role that owns it.`,
        buckets: [ { id: 'op', label: 'Operator' }, { id: 'occ', label: 'Occupant' }, { id: 'sup', label: 'Supervisor' } ],
        items: [
          { text: `Function-test the ground and platform controls before the shift`, bucket: 'op', fb: `Operator. Lift controls are tested each day before use. <cite>1926.453(b)(2)(i)</cite>` },
          { text: `Know how to bring the platform down if the operator collapses`, bucket: 'occ', fb: `Occupant. That briefing is what turns a rider into a backup.` },
          { text: `Confirm the new operator has a signed practical evaluation`, bucket: 'sup', fb: `Supervisor. Only authorized persons operate. <cite>1926.453(b)(2)(ii)</cite>` },
          { text: `Keep both feet on the platform floor and stay clipped to the platform anchor`, bucket: 'occ', fb: `Occupant (and operator). Stand firmly on the floor; tie to the platform. <cite>1926.453(b)(2)(iv)–(v)</cite>` },
          { text: `Make sure a rescue plan exists for this lift before work starts`, bucket: 'sup', fb: `Supervisor. No plan, no lift. <cite>A92.22</cite>` },
          { text: `Read the capacity decal and add up people, tools and materials`, bucket: 'op', fb: `Operator. Never exceed the manufacturer’s load limit. <cite>1926.453(b)(2)(vi)</cite>` }
        ],
        narration: `Quick sort. Six duties, three roles. Tap a duty, then tap whose job it is.`,
        sb: { visual: 'Three bucket cards with role avatars (Nina operator, glazier occupant, Tasha supervisor).', search: 'n/a', build: 'Storyline: drag-and-drop, 6 items × 3 drop targets; correct/incorrect states with per-item feedback layer.' } },

      { type: 'callout', variant: 'receipt', title: 'The receipt', cite: '1926.453(b)(2)(ii); 1926.21(b)(2); 1926.454',
        body: `Only authorized persons run an aerial lift. Every employee gets trained on the hazards of their work. Scissor lifts are scaffolds, so their operators are trained under the scaffold rule too.`,
        narration: `The receipt. Only authorized persons run an aerial lift. Every worker gets trained on the hazards of their own work. And because scissor lifts count as scaffolds, the scaffold training rule covers their operators too.` }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm9-l2', title: 'The crew talk', minutes: 5, blocks: [
      { type: 'dialogue', title: 'Ray and the new glazier, 6:40 a.m.',
        lines: [
          { speaker: 'ray', text: `Where are you clipping that?` },
          { speaker: 'nina', text: `He was going for the embed plate on the slab edge. It’s right there.` },
          { speaker: 'ray', text: `That’s what I used to do. Steel looks stronger than that little ring.` },
          { speaker: 'ray', text: `But the basket moves and the building doesn’t. Boom drifts, you get pulled out. Clip to the platform anchor. Every time.` },
          { speaker: 'tasha', text: `Twenty-eight years, and he’s the one saying it. That’s the talk right there.` }
        ],
        narration: `Ray, coaching the new glazier. Where are you clipping that? He was going for the embed plate on the slab edge. That's what I used to do, steel looks stronger than that little ring. But the basket moves and the building doesn't. Clip to the platform anchor, every time. Twenty-eight years, and he's the one saying it. That's the talk right there.`,
        sb: { visual: 'Dialogue: Ray, Nina and Tasha avatars at the boom basket on the north lot.', search: 'construction foreman coaching worker harness', build: 'Storyline: click-to-advance dialogue slide; Rise alt: Conversation built from Quote blocks.' } },

      { type: 'toolbox', id: 'm9-toolbox', title: 'Crew talk builder: five minutes before the lifts start',
        stories: [
          { id: 'ray', label: 'Ray and the steel', text: `For years Ray clipped to the building steel from the boom basket because it looked stronger. It is, until the boom drifts or the machine moves. Then it’s the thing that pulls you out of the basket. He clips to the platform anchor now and makes sure the new guys do too.` },
          { id: 'dee', label: 'Dee and the duct', text: `Dee was raising her scissor under the atrium duct with her hands on the controls. The rail closed on the duct and the pressure bar cut the lift. Nobody got hurt. She’d had a two-minute walk-through, not a familiarization.` },
          { id: 'nina', label: 'Nina’s slope', text: `After two days of rain, Nina set her boom on the north lot with one wheel on the new fill. The tilt alarm went off at 30 feet with a glass unit on board. She brought it down, we laid mats on firm ground, and the panel went in an hour later.` },
          { id: 'vic', label: 'Vic’s line', text: `Vic stopped a boom swing toward River Road because the line there is 13,200 volts. Ten feet is the floor, not the target. We moved the setup so the boom couldn’t reach the line, and put a spotter on the swing.` },
          { id: 'stuck', label: 'The stuck platform', text: `Ray got light-headed at about 40 feet and couldn’t work the controls. The glazier with him had been briefed, but froze. I used the ground controls to bring them down in under three minutes, because we’d walked the plan that morning.` }
        ],
        hazards: [
          { id: 'tie', label: 'Tie-off on a boom', text: `On a boom lift, harness and lanyard go to the manufacturer’s platform anchor. Never the building, a beam, or the next machine.` },
          { id: 'overhead', label: 'Overhead crush', text: `Look up before you go up. Slow, single functions near ducts, joists and canopies. Head and hands inside the rails.` },
          { id: 'ground', label: 'Ground and slope', text: `Firm, level ground. No soft fill, no curb edges, no holes. If the tilt alarm sounds, stop and come down.` },
          { id: 'lines', label: 'Power lines', text: `Treat every line as energized. At least 10 feet from lines up to 50 kV, more above. Set up so the boom can’t reach it.` },
          { id: 'rescue', label: 'Getting down', text: `Before anyone goes up: who runs the ground controls, where the emergency lowering is, and who calls 911 in parallel.` }
        ],
        commitments: [
          { id: 'c1', label: 'Walkaround before the key turns', text: `Starting today: no lift moves until the pre-start inspection and function test are done and anything wrong is tagged out.` },
          { id: 'c2', label: 'Platform anchor only', text: `Starting today: on a boom lift, everyone in the basket is clipped to the platform anchor. If I see a lanyard on the steel, I’ll stop you.` },
          { id: 'c3', label: 'Ground-control check at huddle', text: `Starting today: every huddle names who runs the ground controls if a platform gets stuck, and that person shows me where the emergency lowering is.` },
          { id: 'c4', label: 'Familiarization first', text: `Starting today: a new make or model gets a familiarization line signed before anyone runs it, even if they’ve run its cousin.` }
        ],
        narration: `Your turn to give the talk. Five minutes, three parts: a story from this job, a hazard, and a commitment. Pick one of each and the builder writes the script. Read it out loud once before you give it.`,
        sb: { visual: 'Three columns of choice chips; script appears on a clipboard with a copy button.', search: 'toolbox talk construction crew aerial lift', build: 'Storyline: three pick-one sets → text variables Story, Hazard, Commitment; script layer concatenates them. Rise alt: downloadable talk template.' } },

      { type: 'callout', variant: 'tip', title: 'Make it stick',
        body: `Open with the story, not the rule. Ask one person to say the commitment back in their own words. End on time.`,
        narration: `Open with the story, not the rule. Ask one person to say the commitment back in their own words. And end on time, so they trust you next time.` },

      { type: 'continue', label: 'Start the shift' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm9-l3', title: 'Capstone: one shift at Riverside', minutes: 10, blocks: [
      { type: 'text', heading: 'How this works',
        body: [`Ten calls, 6:30 a.m. to 3:30 p.m. Each one is scored. A bad call doesn’t end the shift; it makes the next call harder.`,
               `At the end you get a scorecard: every call, why it mattered, and the receipt.`],
        narration: `Ten calls, from the six thirty huddle to three thirty. Each one is scored. A bad call doesn't end the shift. It makes the next one harder, like a real day. At the end you get a scorecard with every call, why it mattered, and the citation behind it.` },

      { type: 'charintro', characters: ['tasha', 'nina', 'vic', 'owen', 'ray', 'dee', 'marco'] },

      { type: 'scenario', id: 'm9-capstone', title: 'Capstone: one shift at Riverside', scored: true,
        intro: `Wednesday at Riverside. Curtain wall on the north face, MEP in the atrium, a skylight on the roof. You supervise the lifts. Make the calls.`,
        start: 'd1',
        narration: `Wednesday. Glazing on the north face, Vic's crew in the atrium, a skylight going in after lunch. You supervise the lifts. Go.`,
        sb: { visual: 'Node media: photos (curtain wall, boom lift, atrium MEP, power lines, skylight) and the scenes scene-northlot.svg / scene-atrium.svg where available. Time-of-day chip on each decision; score hidden until the debrief.', search: 'boom lift curtain wall; scissor lift ductwork; power lines boom lift', build: 'Storyline: one scene, ~14 slides. Number variable CapScore (+choice score). Text variables Area_m2..m8 for the debrief. Consequence slides (d2x, d6x, d9x) reached only from bad/ok choices. Debrief slide lists each decision with score, area and citation.' },
        nodes: {
          d1: { speaker: 'tasha', media: 'img_toolbox_talk',
            text: `6:30 a.m. huddle. Two booms on the north face, three scissors in the atrium, a skylight after lunch. You get three minutes. What goes in them?`,
            choices: [
              { text: `Who runs which machine, who rides, the north-lot risk assessment, and who runs the ground controls if a platform gets stuck. Each person says their piece back.`, next: 'd2', tone: 'good', score: 10, area: 'm4', cite: 'ANSI/SAIA A92.22',
                fb: `Assignments, the plan and the rescue roles, with a teach-back. Three minutes that pay all day.` },
              { text: `The glazing sequence and the panel count, then “Be safe up there.”`, next: 'd2', tone: 'ok', score: 4, area: 'm4', cite: 'ANSI/SAIA A92.22',
                fb: `The sequence helps. “Be safe” is not a risk assessment or a rescue plan.` },
              { text: `Skip it. The freeze is coming and glazing is the critical path.`, next: 'd2', tone: 'bad', score: 0, area: 'm4', cite: 'ANSI/SAIA A92.22',
                fb: `The huddle is the cheapest control on the job. Skipping it costs you by 9 a.m.` }
            ] },

          d2: { speaker: 'nina', media: 'img_boom_articulating',
            text: `6:50 a.m. Nina’s walkaround on the 45-ft boom: a wet hydraulic hose at the turntable, a fresh puddle underneath, and the platform e-stop button is cracked. “It still works. We’ll call Owen at lunch.”`,
            choices: [
              { text: `Tag it out of service and pull the key. Call Owen now; Nina’s crew starts on the second boom after its own walkaround.`, next: 'd3', tone: 'good', score: 10, area: 'm3', cite: '1926.453(b)(2)(i)',
                fb: `A leak and a broken e-stop are out-of-service defects. Tagged, keyed, reported, and the crew still has work.` },
              { text: `Run it this morning but keep it low.`, next: 'd2x', tone: 'bad', score: 0, area: 'm3', cite: '1926.453(b)(2)(i)',
                fb: `“Low” is still a failing hydraulic system and an e-stop you can’t trust.` },
              { text: `Wipe the hose, check the fluid level, and go if it’s full.`, next: 'd2x', tone: 'ok', score: 3, area: 'm3', cite: '1926.453(b)(2)(i)',
                fb: `Topping up hides the leak. The e-stop is still cracked. A qualified mechanic decides when it runs again.` }
            ] },
          d2x: { speaker: 'nina', media: 'img_boom_articulating',
            text: `8:15 a.m. At 30 ft the boom creeps down an inch at a time and the platform e-stop doesn’t latch when Nina hits it.`,
            choices: [
              { text: `Bring it down from the ground controls now, tag it out, call Owen.`, next: 'd3', tone: 'ok', score: 5, area: 'm3', cite: '1926.453(b)(2)(ix)',
                fb: `Good recovery: the ground controls override the platform. The walkaround already told you this was coming.` },
              { text: `Let her finish the panel first. Ten more minutes.`, next: 'd3', tone: 'bad', score: 0, area: 'm3', cite: '1926.453(b)(2)(i)',
                fb: `Ten minutes on a machine that is failing, with no working e-stop.` }
            ] },

          d3: { speaker: 'owen', media: 'img_boom_lift',
            text: `7:20 a.m. Owen drops off a 60-ft telescopic boom for the north face. Marco: “Dee can run it. She’s been on scissors all month.”`,
            choices: [
              { text: `Not yet. Scissors are Group A; this is a Group B boom. Dee needs boom training and a practical evaluation, then Owen’s familiarization on this model.`, next: 'd4', tone: 'good', score: 10, area: 'm2', cite: '1926.453(b)(2)(ii); A92.24',
                fb: `Right. Familiarization is for a new model of a type you’re already qualified on. A new group or type needs training and evaluation first.` },
              { text: `Have Owen give Dee a ten-minute familiarization, then she runs it.`, next: 'd4', tone: 'ok', score: 4, area: 'm2', cite: 'ANSI/SAIA A92.24',
                fb: `Familiarization is the last step, not the whole path. She was never trained or evaluated on a boom.` },
              { text: `Sure. Controls are basically the same.`, next: 'd4', tone: 'bad', score: 0, area: 'm2', cite: '1926.453(b)(2)(ii)',
                fb: `Only authorized persons operate. A boom reaches beyond its tipping lines. A scissor never does.` }
            ] },

          d4: { speaker: 'nina', media: 'img_parking_lot',
            text: `8:30 a.m. North lot. Two days of rain. Nina wants the 60-ft boom on the slope by the new curb, one wheel on fresh fill, to reach panel N-14.`,
            choices: [
              { text: `Move to firm, level ground and use mats if needed. If the reach doesn’t work from there, re-plan the panel order. Check that the slope is inside the decal limit.`, next: 'd5', tone: 'good', score: 10, area: 'm4', cite: '1926.453(b)(2)(vii); A92.22',
                fb: `Ground conditions are part of the risk assessment. A wheel on soft fill is a tip-over waiting for the boom to swing.` },
              { text: `Chock the wheels and go. Chocks are what the rule says for an incline.`, next: 'd5', tone: 'ok', score: 3, area: 'm4', cite: '1926.453(b)(2)(vii)',
                fb: `Chocks stop rolling. They don’t stop a wheel sinking into wet fill.` },
              { text: `Set up and let the tilt alarm tell us if it’s a problem.`, next: 'd5', tone: 'bad', score: 0, area: 'm4', cite: 'ANSI/SAIA A92.22',
                fb: `The alarm is the last warning, not the plan. By then she’s at 40 ft with glass on board.` }
            ] },

          d5: { speaker: 'nina', media: 'img_glazing',
            text: `9:10 a.m. Set up on firm ground. Platform decal: 500 lb max. Nina 175 lb, glazier 210 lb, glass unit 280 lb, cups and tools 30 lb. “We’re fine. It’s one panel.”`,
            choices: [
              { text: `That’s 695 lb on a 500-lb platform. One person and the glass, or set the unit with the telehandler and use the boom only to fasten.`, next: 'd6', tone: 'good', score: 10, area: 'm5', cite: '1926.453(b)(2)(vi)',
                fb: `People, tools and materials all count. 175 + 210 + 280 + 30 = 695. Never exceed the manufacturer’s load limit.` },
              { text: `Leave the cups and tools on the ground. That gets them closer.`, next: 'd6', tone: 'ok', score: 3, area: 'm5', cite: '1926.453(b)(2)(vi)',
                fb: `665 lb is still 165 over. Closer isn’t under.` },
              { text: `If it’s overloaded, the load sensor will stop it.`, next: 'd6x', tone: 'bad', score: 0, area: 'm5', cite: '1926.453(b)(2)(vi)',
                fb: `Not every machine has load sensing, and none is a license to overload. The limit is the decal.` }
            ] },
          d6x: { speaker: 'nina', media: 'img_glazing',
            text: `9:40 a.m. The overload alarm sounds as the platform leaves the ground. Nina: “Override it, it’s just touchy.”`,
            choices: [
              { text: `No override. Unload to the decal limit and re-plan the lift.`, next: 'd6', tone: 'ok', score: 5, area: 'm5', cite: '1926.453(b)(2)(vi)',
                fb: `Right call, half an hour late. The math at 9:10 would have saved the trip.` },
              { text: `Jumper the sensor so the panel goes in.`, next: 'd6', tone: 'bad', score: 0, area: 'm5', cite: 'ANSI/SAIA A92.22',
                fb: `Defeating a safety device turns an alarm into a tip-over.` }
            ] },

          d6: { speaker: 'vic', media: 'img_wind_flag',
            text: `10:30 a.m. Gusts pick up. The decal says 28 mph max. Vic’s handheld anemometer reads gusts to 31 at platform height, and Nina has a glass unit that catches the wind like a sail.`,
            choices: [
              { text: `Bring the platform down and stop glazing until the gusts drop under the manufacturer’s rating. Move the crew to inside work.`, next: 'd7', tone: 'good', score: 10, area: 'm4', cite: 'ANSI/SAIA A92.22; OSHA 3842',
                fb: `Wind limits come from the manufacturer, and a big panel makes it worse. Stop, lower, re-plan.` },
              { text: `Keep going but stay below 20 ft.`, next: 'd7', tone: 'ok', score: 3, area: 'm4', cite: 'ANSI/SAIA A92.22',
                fb: `The rating is the rating. Lower height helps a little; a glass sail in 31-mph gusts doesn’t.` },
              { text: `Keep going. The gusts come and go.`, next: 'd7', tone: 'bad', score: 0, area: 'm4', cite: 'ANSI/SAIA A92.22',
                fb: `Gusts are what tip machines over. The decal limit is a gust limit too.` }
            ] },

          d7: { speaker: 'ray', media: 'img_skylight',
            text: `12:45 p.m. Ray and a glazier set the atrium skylight from the boom, reaching over the parapet. The glazier unclips and puts one foot on the parapet: “Faster if I step onto the roof.”`,
            choices: [
              { text: `Stop. Back in the basket, both feet on the floor, clipped to the platform anchor. If the job needs someone on the roof, they get there by the roof access with roof fall protection.`, next: 'd8', tone: 'good', score: 10, area: 'm5', cite: '1926.453(b)(2)(iii)–(v)',
                fb: `Stand firmly on the floor, tie to the platform, never to the building. Leaving the basket at height isn’t in today’s plan.` },
              { text: `Let him, if he clips his lanyard to the roof curb first.`, next: 'd8', tone: 'bad', score: 0, area: 'm5', cite: '1926.453(b)(2)(iii)',
                fb: `Belting off to the structure is prohibited. If the boom moves, he’s tied to the building and the basket isn’t.` },
              { text: `Fine, but only while Ray holds the platform still.`, next: 'd8', tone: 'bad', score: 0, area: 'm5', cite: '1926.453(b)(2)(iv)',
                fb: `Nobody climbs on the edge or steps out. Holding still isn’t a fall protection system.` }
            ] },

          d8: { speaker: 'dee', media: 'img_atrium_mep',
            text: `1:30 p.m. Atrium. Dee is in a scissor under the sprinkler main, about 3 ft of clearance, raising with her hands on the controls. Vic wants her to drive 20 ft to the next hanger without lowering.`,
            choices: [
              { text: `Lower to a safe height first, then travel. Before raising again, look up, use slow single functions, keep head and hands inside the rails, and put a spotter on it.`, next: 'd9', tone: 'good', score: 10, area: 'm6', cite: 'ANSI/SAIA A92.22; 1926.452(w)(6)',
                fb: `Overhead crush happens in the last few inches. Lower, look, slow. Secondary guarding is a backup, not the plan.` },
              { text: `Drive slowly. The pressure bar will stop it if she gets close.`, next: 'd9', tone: 'ok', score: 3, area: 'm6', cite: 'ANSI/SAIA A92.22',
                fb: `Secondary guarding is a last line. Not every machine has it, and it can’t guard every body part.` },
              { text: `Drive at full speed. She’s rated for elevated travel.`, next: 'd9', tone: 'bad', score: 0, area: 'm6', cite: '1926.452(w)(6)',
                fb: `Rated for elevated travel doesn’t mean under a pipe at full speed. That’s how the rail closes on the main.` }
            ] },

          d9: { speaker: 'vic', media: 'img_power_lines',
            text: `2:15 p.m. The last north panel is near the corner by River Road. Nina’s boom would swing to about 8 ft from the 13.2 kV line. “It’s fine, I’ll watch it.”`,
            choices: [
              { text: `No. Keep the whole machine, load and people at least 10 ft away. Re-position so the boom can’t reach the line, add a dedicated spotter, and call the utility about covers or a de-energize window.`, next: 'd10', tone: 'good', score: 10, area: 'm7', cite: '1926.416(a)(1); OSHA aerial-lift guidance',
                fb: `Treat every line as energized. 10 ft minimum up to 50 kV. Set it up so the boom physically can’t get there.` },
              { text: `Go ahead with a spotter watching the line.`, next: 'd9x', tone: 'ok', score: 3, area: 'm7', cite: '1926.416(a)(1)',
                fb: `A spotter helps, but 8 ft is already inside the minimum. Fix the setup.` },
              { text: `Rubber tires insulate it. Go.`, next: 'd9x', tone: 'bad', score: 0, area: 'm7', cite: '1926.416(a)(1)',
                fb: `Tires don’t protect anyone touching the machine or the ground. Electricity can arc before contact.` }
            ] },
          d9x: { speaker: 'vic', media: 'img_power_lines',
            text: `2:25 p.m. A gust swings the glass unit toward the line. Vic yells “STOP!” and Nina freezes the boom 6 ft from the conductor.`,
            choices: [
              { text: `Move the boom away from the line slowly, nobody on the ground touches the machine, then re-plan from at least 10 ft.`, next: 'd10', tone: 'ok', score: 4, area: 'm7', cite: '1926.416(a)(1)',
                fb: `Recovered without contact. Luck, not the plan.` },
              { text: `Finish the panel. She’s almost done.`, next: 'd10', tone: 'bad', score: 0, area: 'm7', cite: '1926.416(a)(1)',
                fb: `Six feet from 13,200 volts with a gusting sail on board. Stop.` }
            ] },

          d10: { speaker: 'tasha', media: 'img_curtain_wall',
            text: `3:05 p.m. Ray is at about 40 ft at the curtain wall. He radios that he’s dizzy and can’t work the controls. The glazier with him is frozen. Ray is conscious and clipped in.`,
            choices: [
              { text: `Keep talking to Ray. Run the plan: I take the ground controls and bring the platform down, using emergency lowering if the power fails. Someone calls 911 and meets EMS at the gate.`, next: 'endgood', tone: 'good', score: 10, area: 'm8', cite: '1926.453(b)(2)(ix); A92.22',
                fb: `The lower controls override the upper ones. Platform down in minutes, with 911 called in parallel, not as the plan.` },
              { text: `Call 911 and wait for the fire department’s ladder truck.`, next: 'endok', tone: 'ok', score: 2, area: 'm8', cite: 'ANSI/SAIA A92.22',
                fb: `911 is a phone call, not a rescue plan. You had ground controls 40 ft below him.` },
              { text: `Send someone up a ladder to the basket to help.`, next: 'endbad', tone: 'bad', score: 0, area: 'm8', cite: '1926.453(b)(2)(iv)',
                fb: `Now two people are at risk. The machine has its own way down. Use it.` }
            ] },

          endgood: { end: true, outcome: 'good', title: 'Shift over. Everybody got down.',
            text: `Ray was on the ground in under three minutes and checked out fine. The north face is two panels short, and nobody got hurt. Check your scorecard: anything under 10 is next week’s practice.`, cite: 'ANSI/SAIA A92.22' },
          endok: { end: true, outcome: 'ok', title: 'Shift over. Too long at 40 feet.',
            text: `Ray waited eighteen minutes for a ladder truck while the ground controls sat unused below him. He’s OK. The plan wasn’t. Check your scorecard, then replay the shift.`, cite: '1926.453(b)(2)(ix)' },
          endbad: { end: true, outcome: 'bad', title: 'Shift over. Two people at risk instead of one.',
            text: `The ladder slid on the wet lot and the helper had to be talked down. Ray came down by the ground controls in the end. Check your scorecard, then replay the shift.`, cite: 'ANSI/SAIA A92.22' }
        } },

      { type: 'callout', variant: 'note', title: 'Reading your scorecard',
        body: `90 or more: you’re leading the lift. 70–89: solid, with a gap or two. Under 70: replay it, then revisit the modules your scorecard flags.`,
        narration: `Ninety or better, you're leading the lift. Seventy to eighty-nine, solid with a gap or two. Under seventy, replay it and go back to the modules it flags. That's what it's for.` },

      { type: 'continue', label: 'Before you go' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm9-l4', title: 'The practical evaluation and what’s next', minutes: 4, blocks: [
      { type: 'art', src: 'assets/art/m9-authorization-path.svg',
        alt: 'Four steps to authorization: 1 theory (this course), 2 hands-on training with a qualified trainer, 3 practical evaluation signed by an evaluator, 4 familiarization on each make and model.',
        caption: 'This course is step 1. You run a lift after all four.',
        narration: `Here's the whole path. This course is step one. Then hands-on training on the kind of machine you'll run, a practical evaluation signed by a qualified evaluator, and familiarization on each make and model before you run it.`,
        sb: { visual: 'Four-step road graphic (assets/art/m9-authorization-path.svg).', search: 'n/a (custom illustration)', build: 'Rise: Image block, full width; or Process block with four steps.' } },

      { type: 'process', title: 'What the evaluator will watch you do',
        steps: [
          { title: 'Inspect and test', body: `A full pre-start walkaround and function test of the ground and platform controls, and tagging out what fails.` },
          { title: 'Plan', body: `A workplace risk assessment for a real task: ground, slope, overhead, power lines, wind, traffic, rescue.` },
          { title: 'Tie off and load', body: `Harness fit, lanyard to the platform anchor, and the load added up against the decal.` },
          { title: 'Drive and position', body: `A travel course, an approach to an overhead structure, and staying 10 ft or more from lines.` },
          { title: 'Get down', body: `Emergency lowering from the ground controls, and the site rescue plan explained in your own words.` }
        ],
        narration: `Here's what the evaluator watches you do. Inspect and test. Plan the lift. Tie off and add up the load. Drive and position. And get the platform down from the ground. Doing it, not describing it.`,
        sb: { visual: 'Step cards with icons (walkaround, clipboard, harness, steering, lowering valve).', search: 'aerial lift operator evaluation', build: 'Rise: Process block, 5 steps; mirrors the practical evaluation job aid.' } },

      { type: 'quote', speaker: 'owen', mood: 'calm',
        text: `Every machine I drop off, somebody asks where the emergency lowering is after it’s stuck. Ask me before. That’s what familiarization is.`,
        narration: `Every machine I drop off, somebody asks where the emergency lowering is after it's stuck. Ask me before. That's what familiarization is.` },

      { type: 'commitment', id: 'm9-commitment', title: 'Your commitment card',
        prompt: `What is the one thing you will do differently the next time you go up, or send someone up?`,
        examples: [
          `Full walkaround and function test before the key turns, every shift.`,
          `Clip to the platform anchor, never the steel.`,
          `Add up people, tools and materials against the decal before every lift with material.`,
          `Look up before I go up: slow, single functions near anything overhead.`,
          `Name who runs the ground controls at every huddle.`
        ],
        narration: `One thing. Not ten. What will you do differently the next time you go up, or send someone up? Write it in your own words, save the card, and put it where you'll see it.`,
        sb: { visual: 'Card preview in brand colors with the learner’s text, name and date; download as PNG.', search: 'n/a', build: 'Storyline: text entry → variable Commitment; card layer shows it. Rise alt: text entry + downloadable template.' } },

      { type: 'download', title: 'Operator practical evaluation + familiarization record',
        desc: `Ten observed tasks for the evaluator, a familiarization line for every make and model, and the occupant briefing log.`,
        file: 'jobaids/operator-practical-evaluation.html', pdf: 'jobaids/pdf/operator-practical-evaluation.pdf' },

      { type: 'text', heading: 'What’s next: the final exam',
        body: [`35 questions drawn from pools, mostly Riverside scenarios. About 20 minutes. Pass with 80% and all 7 critical items right. 3 attempts.`,
               `Miss one and the course reopens the module behind it before your next try.`],
        narration: `Next is the final exam. Thirty-five questions, mostly Riverside scenarios, about twenty minutes. You need eighty percent and all seven critical items: the pre-start inspection, ground and slope, tying off to the platform, capacity, overhead crush, power lines and the rescue plan. Three attempts. If you miss, the course sends you back to the module you need first.` },

      { type: 'callout', variant: 'warning', title: 'The certificate is not the keys',
        body: `Passing earns a theory certificate. You run a MEWP on our sites only after hands-on training, a signed practical evaluation, and familiarization on that make and model. <cite>1926.453(b)(2)(ii)</cite> <cite>A92.24</cite>`,
        narration: `Important. Passing gets you a certificate for the theory part. You don't run a lift on our sites until you've had hands-on training, your practical evaluation is signed, and you've been familiarized on that exact make and model.` },

      { type: 'callout', variant: 'monday', title: 'Monday',
        body: `Do your commitment once before 10 a.m. Then book your practical evaluation with Jordan, and ask for a familiarization on the machine you’ll run next.`,
        narration: `Monday. Do the thing on your commitment card once before ten. Then book your practical evaluation with Jordan, and ask for a familiarization on the next machine you'll run. See you at the exam.` }
    ] }
  ]
});
