/* ==========================================================================
   Module 8 — Cave-in rescue, pressure and stop work (35 min · Storyline)
   Objectives: respond to a cave-in without creating a second victim; plan the
   emergency response before digging; hold the line under schedule pressure and
   "we've never had a cave-in"; use stop-work authority.
   Facts (docs/excavation-cp/BUILD-SPEC.md §7, verified Nov 2026):
   1926.650(b) competent person = identifies existing and predictable hazards AND
   has authorization to take prompt corrective measures; 1926.651(k)(2) remove
   exposed employees on evidence of a possible cave-in; 1926.651(g)(2)(i) rescue
   equipment where hazardous atmospheres exist or may develop, attended when in use;
   1926.651(c)(2) egress within 25 ft at 4 ft+; 1926.652(a)(1) protection at 5 ft+.
   NIOSH: one cubic yard of dirt can weigh more than 3,000 lb.
   No unverified rescuer-death statistics are used.
   ========================================================================== */
COURSE.addModule({
  id: 'm8', num: 8, title: 'Cave-in rescue, pressure and stop work', minutes: 35,
  build: 'Storyline',
  tagline: 'The second cave-in victim is usually the one who jumped in to help.',
  hero: 'img_m8_hero',
  objectives: [
    'Respond to a cave-in in the first five minutes without creating a second victim.',
    'Plan the site cave-in emergency response before anyone enters the trench.',
    'Answer schedule pressure and "we\'ve never had a cave-in" with words that work.',
    'Use stop-work authority and remove workers when the ground shows signs of failure.'
  ],
  citations: ['29 CFR 1926.650(b)', '29 CFR 1926.651(k)(2)', '29 CFR 1926.651(g)(2)', '29 CFR 1926.651(c)(2)',
              '29 CFR 1926.652(a)(1)', '29 CFR 1926.652(g)(1)(iii)', 'NIOSH Science Bulletin: Preventing Trenching Fatalities (2019)'],
  jobAids: [
    { title: 'Cave-in emergency plan', file: 'jobaids/cave-in-emergency-plan.html', pdf: 'jobaids/pdf/cave-in-emergency-plan.pdf',
      desc: 'One page per excavation: who calls, what to say, who meets responders, what stays shut down. Riverside tie-in example filled in.' },
    { title: 'Stop-work scripts', file: 'jobaids/stop-work-scripts.html', pdf: 'jobaids/pdf/stop-work-scripts.pdf',
      desc: 'Word-for-word answers to the schedule push, "we\'ve never had a cave-in" and "it\'s only for a minute".' }
  ],
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm8-l1', title: 'The first five minutes of a cave-in', minutes: 13, blocks: [
      { type: 'hero', kicker: 'Module 8 · Rescue, pressure, stop work', title: 'The first five minutes',
        text: `A cave-in turns good people into a second victim. Your job is to keep it to one.`,
        media: 'img_m8_hero',
        narration: `This module is about the worst day and the conversations that keep you from having it. We start with the worst day. A wall comes in. What you do in the first five minutes decides whether it's one victim or two.`,
        sb: { visual: 'Banner photo: street trench with trench box, crew in full PPE standing clear at grade.', search: 'trench box street utility construction', build: 'Rise: Banner (image overlay) as module opener.' } },

      { type: 'quote', speaker: 'tasha', mood: 'serious',
        text: `Every instinct says jump in and dig. That instinct is how one cave-in becomes two.`,
        narration: `I'll tell you the hardest part up front. Every instinct you have says jump in and dig with your hands. That instinct is exactly how one cave-in becomes two. The wall that just came in has a neighbor, and it's loose now too.` },

      { type: 'mcq', id: 'm8-first-move',
        question: `Decide first. The wall at the open end of the box slides in. Nina's partner is buried to the waist. Nina is already climbing down the ladder toward him. What's your first move?`,
        options: [
          { text: `Shout "Everybody stay out!", stop the excavator and anything vibrating, and get Nina back up the ladder.`, correct: true, fb: `Yes. Freeze the scene first. The ground that just failed is next to ground that hasn't failed yet.` },
          { text: `Grab shovels and get two people in to dig him out fast.`, correct: false, fb: `That's the instinct that creates a second victim. Unprotected rescuers go in the same unstable hole.` },
          { text: `Have Wes swing the bucket in and lift the soil off him.`, correct: false, fb: `A bucket can't see a body under the dirt, and machine vibration at the edge can bring the next wall down.` },
          { text: `Call 911 and wait at the truck for the fire department.`, correct: false, fb: `Call 911, absolutely. But somebody has to freeze the scene and keep people out right now.` }
        ],
        explain: `Stop the scene, keep untrained people out, call 911, and support the buried worker from a protected position.`,
        cite: '1926.651(k)(2)',
        narration: `Decide first, before we teach anything. The wall slides in at the open end of the box. Nina's partner is buried to the waist, and Nina is already heading down the ladder. What's your first move?`,
        sb: { visual: 'Still frame: street trench, box, soil slumped at the open end, Nina on the ladder, Tasha at grade with radio.', search: 'trench box ladder', build: 'Storyline: pick-one question, 1 attempt, feedback layers per option.' } },

      { type: 'text', heading: 'You run this one',
        body: [`Saturday of tie-in weekend, Riverside Avenue, 11 ft deep, trench box in place. Nina's partner, Andre, stepped past the open end of the box to grab a fitting.`,
               `Make the calls. The clock runs on every choice.`],
        narration: `You're Tasha. It's the tie-in weekend on Riverside Avenue. Eleven feet deep, box in place. Nina's partner stepped past the open end of the box to grab a fitting. The wall comes in. Every choice costs time, and some choices cost more than time.` },

      { type: 'scenario', id: 'm8-rescue', title: 'Clock scenario: cave-in at the tie-in',
        intro: `Riverside Avenue, 10:40 a.m. Andre is partly buried at the open end of the box. Every choice costs time. Watch the clock.`,
        clock: { label: 'Minutes since the cave-in', unit: 'min', limit: 15, warnAt: 6 },
        start: 'n0',
        narration: `Ten forty in the morning. The wall at the open end of the box has just slid in. Andre is buried to the waist, conscious, yelling. The clock starts now.`,
        sb: { visual: 'Storyline scene: street cut, trench box, slumped soil at the open end, Andre (waist-deep, no injury shown), Nina on ladder, Wes in excavator cab, flaggers at the lane closure. Clock graphic top right.', search: 'trench box street sewer construction; excavator', build: 'Storyline: number variable Clock (min) adjusted +time on each choice; Clock>=6 amber state, >=15 red. Ends on separate layers with Replay. Track SecondVictim (T/F).' },
        nodes: {
          n0: { speaker: 'nina',
            text: `“Andre!” Nina is halfway down the ladder inside the box, heading for the open end. Wes has the bucket up. The compactor on the other lane is still pounding.`,
            choices: [
              { text: `“Nina, stop! Back up the ladder. Wes, bucket down, kill it. Shut off that compactor.” Everyone freezes.`, next: 'n1', tone: 'good', time: 1,
                fb: `Freeze the scene. The face next to the slide is loose now, and vibration is the last thing it needs.` },
              { text: `Let Nina go. She's closest, and she's in the box.`, next: 'second', tone: 'bad', time: 1,
                fb: `The box protects whoever stays inside it. Andre is outside the open end, and that's where Nina is heading.` },
              { text: `Tell Wes to swing over and scoop the dirt off Andre.`, next: 'bucket', tone: 'bad', time: 1,
                fb: `A bucket can't see a person under the soil, and a machine at the edge adds load and vibration to a failed wall.` }
            ] },
          second: { speaker: 'nina',
            text: `Nina steps off the end of the box to dig with her hands. A second slab of the face peels off and pins her legs. Now two people are trapped.`,
            choices: [
              { text: `Freeze everything now: everyone out of the hole, equipment off, call 911 for a trench rescue with two victims.`, next: 'n1late', tone: 'ok', time: 3,
                fb: `You stopped it from becoming three. Two victims is what jumping in usually buys.` }
            ] },
          bucket: { speaker: 'wes',
            text: `Wes eases the tracks toward the edge and starts to swing. The lip of the cut cracks under the tracks and more soil slides in around Andre.`,
            choices: [
              { text: `“Stop! Bucket down, back off the edge.” Then shut down the compactor and call 911.`, next: 'n1late', tone: 'ok', time: 3,
                fb: `Good recovery. Machine digging near a buried worker is for trained rescuers to decide, not the crew in a panic.` }
            ] },
          n1: { speaker: 'tasha',
            text: `Minute 1. The site is still. Nina is at grade, shaking. Andre is talking. Who calls, and what do they say?`,
            choices: [
              { text: `Marco calls 911: "Trench cave-in, one worker buried to the waist, 11 ft deep, Riverside Avenue at the medical office site, lane closure at the east end." Someone heads to the lane closure to meet them.`, next: 'n2', tone: 'good', time: 1,
                fb: `"Trench cave-in" gets the right team rolling. Depth, location and the entry point save minutes.` },
              { text: `Marco calls 911: "Somebody's hurt at the job site."`, next: 'n2slow', tone: 'ok', time: 3,
                fb: `Dispatch has to pull every detail out of him. Say "trench cave-in", the depth and exactly where to come.` },
              { text: `Call the office first so they can decide how to report it.`, next: 'n2slow', tone: 'bad', time: 5,
                fb: `911 first, every time. The office can find out a minute later.` }
            ] },
          n2: { speaker: 'nina',
            text: `Minute 2. Nina: "We can't just stand here!" Andre is buried to the waist, breathing hard. Ray and two laborers are grabbing shovels.`,
            choices: [
              { text: `"Shovels down. Nobody goes past the box." Count heads: who is where? Then talk to Andre from inside the box, staying behind its walls.`, next: 'n3', tone: 'good', time: 2,
                fb: `Account for everyone and keep the would-be rescuers out. Voice contact keeps Andre calm and tells you he's breathing.` },
              { text: `Let Ray and the laborers dig, but tell them to be careful.`, next: 'second', tone: 'bad', time: 1,
                fb: `"Be careful" doesn't hold up a wall. They are now standing in the same unprotected spot Andre was.` }
            ] },
          n2slow: { speaker: 'nina',
            text: `Minute 4. Dispatch finally has the address. Ray and two laborers are grabbing shovels.`,
            choices: [
              { text: `"Shovels down. Nobody goes past the box." Count heads, then talk to Andre from behind the box walls.`, next: 'n3', tone: 'good', time: 2,
                fb: `Right call, a few minutes later than it could have been.` },
              { text: `Let them dig. Every second counts.`, next: 'second', tone: 'bad', time: 1,
                fb: `Every second counts, and so does every person you put in the hole.` }
            ] },
          n1late: { speaker: 'tasha',
            text: `Minute 5. Everything is off. Marco is on with 911: "trench cave-in". You need to keep this from getting any worse.`,
            choices: [
              { text: `Count heads, keep everyone out of the hole and off the edges, and send someone to the lane closure to meet responders.`, next: 'n3late', tone: 'good', time: 2,
                fb: `Now you're running the scene instead of the scene running you.` }
            ] },
          n3: { speaker: 'tasha',
            text: `Minute 4. Everyone is accounted for. Andre is talking. What do you set up for the rescue team before they arrive?`,
            choices: [
              { text: `Keep the spoil, the truck and the excavator back from the edge. Clear a path from the lane closure. Have the trench depth, soil type, box size and the time of the slide ready.`, next: 'n4', tone: 'good', time: 2,
                fb: `Responders walk into a stable, quiet scene with the facts they need. That is the biggest thing a crew can do.` },
              { text: `Pull the box up with the excavator so the rescuers have room.`, next: 'boxmove', tone: 'bad', time: 2,
                fb: `Moving the box disturbs the walls around a buried worker. Leave the protective system exactly where it is.` }
            ] },
          boxmove: { speaker: 'wes',
            text: `As the box lifts, the opposite wall sheds a sheet of soil. Andre is now buried to the chest, and the rescue team will have to stabilize a bigger hole.`,
            choices: [
              { text: `Set it back down and shut the machine off. Wait for the rescue team.`, next: 'endbox', tone: 'ok', time: 4,
                fb: `Nobody new got buried. But the rescue just got slower and harder.` }
            ] },
          n3late: { speaker: 'tasha',
            text: `Minute 8. The scene is quiet. What do you have ready for the rescue team?`,
            choices: [
              { text: `Equipment and spoil back from the edge, a path from the lane closure, and the depth, soil type, box size and time of the slide.`, next: 'endlate', tone: 'good', time: 2,
                fb: `Good handoff. The early minutes are where this one was lost.` }
            ] },
          n4: { speaker: 'marco',
            text: `Minute 8. The engine company and the trench rescue team pull up at the lane closure. The battalion chief asks: "What have we got?"`,
            choices: [
              { text: `"One worker, Andre, buried to the waist at the east open end of the box, conscious. Eleven feet deep, Type C sand and fill, water at about nine feet. Slide at 10:40. Everyone else accounted for. Equipment is off."`, next: 'endgood', tone: 'good', time: 1,
                fb: `Clear, short, and everything they need to plan the rescue. Then you step back and let them work.` },
              { text: `"He's down there. Hurry."`, next: 'endok', tone: 'ok', time: 3,
                fb: `They'll get it done, but they just spent three minutes finding out what you already knew.` }
            ] },
          endgood: { end: true, outcome: 'good', title: 'One victim, a quiet scene, a fast rescue',
            text: `Nobody else went in. The machine and the compactor stopped. 911 heard "trench cave-in" in the first minute, and the rescue team walked into a stable scene with the facts. Andre goes to the hospital, and he goes home. That's what a cave-in response is supposed to look like.`, cite: '1926.651(k)(2)' },
          endok: { end: true, outcome: 'ok', title: 'Safe scene, slow handoff',
            text: `You kept it to one victim, which is the most important thing you did all day. The handoff cost time. Next time have the depth, soil, box size and time of the slide ready to say in one breath.`, cite: '1926.651(k)(2)' },
          endlate: { end: true, outcome: 'ok', title: 'Andre is out. The first minutes slipped.',
            text: `The rescue team got Andre out. But the start was messy: someone or something went toward the hole before the scene was frozen. "Everybody out, machines off" has to be the first words out of your mouth.`, cite: '1926.651(k)(2)' },
          endbox: { end: true, outcome: 'bad', title: 'The protective system moved',
            text: `Lifting the box around a buried worker shed another wall onto him. Never move the protective system during a rescue. Freeze the scene and let the trench rescue team stabilize it.`, cite: '1926.652(g)(1)(iii)' }
        } },

      { type: 'callout', variant: 'tip', title: 'What the best run had in common',
        body: [`"Everybody out, machines off" in the first ten seconds. 911 told "trench cave-in" with depth and location.`,
               `Heads counted. Nobody past the box. A quiet scene and the facts waiting for the rescue team.`],
        narration: `Look at the run that went well. Nothing heroic. Everybody out and machines off in the first ten seconds. A 911 call with the words "trench cave-in", the depth and the location. Heads counted. Nobody past the box. A quiet scene waiting for the people trained to dig him out.` },

      { type: 'process', title: 'The first five minutes',
        steps: [
          { title: '1. Freeze the scene', body: `"Everybody out, stay out." Stop the excavator, the compactor, the trucks, anything that shakes the ground.` },
          { title: '2. Call 911', body: `Say "trench cave-in". Give the number buried, depth, address and the exact entry point. Send someone to meet responders.` },
          { title: '3. Count heads', body: `Who was in the hole? Who is out? Everyone else leaves the trench by the ladder, inside the protected area.` },
          { title: '4. Make contact, from protection', body: `Talk to the buried worker from inside the box or from grade. Don't step past the protection to reach them.` },
          { title: '5. Get ready for the rescue team', body: `Spoil, equipment and trucks back from the edge. Have depth, soil type, protective system and time of the slide ready.` }
        ],
        narration: `Five steps, in order. Freeze the scene. Call 911 and say trench cave-in. Count heads and get everyone else out by the ladder. Talk to the buried worker from a protected spot. And get the scene ready for the people trained to do the dig.`,
        sb: { visual: 'Five numbered step cards with icons: stop hand, phone, headcount, speech bubble, clipboard.', search: 'stop hand icon; phone icon; clipboard', build: 'Rise: Process block, 5 steps + summary card.' } },

      { type: 'stats',
        items: [
          { value: '3,000+ lb', label: 'what one cubic yard of dirt can weigh, about a compact car', source: 'NIOSH Science Bulletin, Preventing Trenching Fatalities (2019)' },
          { value: 'Any moment', label: 'when a trench can collapse, including the moment after the first slide', source: 'NIOSH Trenching and Excavation Safety' },
          { value: '0', label: 'untrained coworkers who should go into the hole to dig', source: '29 CFR 1926.651(k)(2): remove exposed employees' }
        ],
        note: `You can't lift a car off someone with a shovel. Trained rescuers shore the hole first, then dig.`,
        narration: `Here's why the hand-dig instinct fails. One cubic yard of dirt can weigh more than three thousand pounds. That's a compact car. And a trench that just collapsed can collapse again any moment. Trained rescue teams shore the hole before anyone digs. Your crew doesn't have that gear. So your crew stays out.`,
        sb: { visual: 'Three stat tiles; first tile pairs a cube of soil with a compact car silhouette.', search: 'compact car silhouette; soil cube', build: 'Rise: three-column Statement block; sources in captions.' } },

      { type: 'continue', label: 'The plan before the cave-in' },

      { type: 'text', heading: 'The plan before anyone goes in',
        body: [`Rescue starts before the first bucket. Every excavation gets a short emergency plan, and the crew knows it at the huddle.`,
               `Who calls, what they say, who meets responders, which trench rescue team covers this address, and how they get in.`],
        narration: `Everything you just did faster in the good run, you did faster because it was planned. Every excavation gets a short emergency plan. Who calls. What they say. Who meets the responders. Which trench rescue team actually covers this address. And how they get to the hole.` },

      { type: 'accordion',
        items: [
          { title: 'Rescue contacts', body: `911 plus the site address and the entry point, posted where the crew can read it. Marco's and Jordan's numbers. Who calls is named at the huddle.` },
          { title: 'Nearest trench rescue team', body: `Not every fire department has technical trench rescue. Call the non-emergency line before the job: who responds to this address, and how long it takes.` },
          { title: 'Access for responders', body: `A clear lane from the street or gate to the excavation. Someone named to meet them. Keep trucks and spoil out of that lane.` },
          { title: 'Rescue equipment for bad air', body: `Where a hazardous atmosphere exists or could develop, rescue equipment like breathing apparatus, a harness and line, or a basket stretcher is ready at the excavation and attended when in use. <cite>1926.651(g)(2)(i)</cite>` },
          { title: 'Shutdown list', body: `What gets turned off when someone yells "cave-in": excavator, compactor, plate tamper, pumps on the far side, traffic in the closed lane.` }
        ],
        narration: `Open each one. Contacts. The trench rescue team that actually covers your address. Access for the responders. Rescue equipment where the air could be bad. And the shutdown list: everything that gets turned off the second someone yells cave-in.`,
        sb: { visual: 'Accordion with icons: phone, fire truck, road, breathing apparatus, power switch.', search: 'fire rescue truck; gas detector', build: 'Rise: Accordion block (5 items). Mirrors the cave-in emergency plan job aid.' } },

      { type: 'cards', title: 'Myth or field truth?', mode: 'myth',
        cards: [
          { front: `"If it's only to his waist, we can dig him out with shovels."`, back: `Soil around a buried worker is heavy and packed, and the wall next to the slide is loose. Untrained diggers go into the same hole. Freeze the scene and call for trench rescue.`, verdict: 'myth', cite: '1926.651(k)(2)' },
          { front: `"The excavator will get him out faster."`, back: `A bucket can't see a person under the dirt, and a machine at the edge loads and shakes a wall that just failed. Machines stop until trained rescuers decide.`, verdict: 'myth' },
          { front: `"Inside the box is the safest place to talk to him from."`, back: `True, if he's next to the box. The box protects whoever stays inside its walls. Past the open end, it protects nobody.`, verdict: 'truth', cite: '1926.652(g)(1)(iii)' },
          { front: `"911 knows where we are."`, back: `Dispatch knows an address. They don't know which lane closure, which end of the trench, or that it's a cave-in unless you say so. Send someone to meet them.`, verdict: 'myth' }
        ],
        narration: `Flip each card. Decide first, myth or field truth, then check yourself.`,
        sb: { visual: 'Flip cards: quote on front, MYTH / FIELD TRUTH stamp on back.', search: 'firefighter trench rescue', build: 'Rise: Flashcard grid (4 cards) with verdict label on back.' } },

      { type: 'callout', variant: 'field-check', title: 'Field check',
        body: `For the excavation you have open right now: who responds to a trench cave-in at that address, and how long does it take them to get there?`,
        input: true,
        narration: `Think about the excavation you have open right now. If it caved in this minute, who comes? Do they do trench rescue? How long until they're standing at your hole? If you don't know, that's your first call this week.` },

      { type: 'continue', label: 'Crew talks' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm8-l2', title: 'Crew talks', minutes: 12, blocks: [
      { type: 'text', heading: 'Most cave-ins start with a conversation',
        body: [`"We're behind." "We've never had a cave-in." "It's only for a minute."`,
               `You'll hear all three this month. Here are two of them, and you pick what to say.`],
        narration: `Most cave-ins start long before the wall moves. They start with a conversation. We're behind. We've never had a cave-in. It's only for a minute. You will hear every one of those this month. Let's practice two.` },

      { type: 'dialogue', title: 'Friday, 3:30 p.m.: the permit window',
        lines: [
          { speaker: 'marco', text: `The city gave us one weekend for the lane closure. If the tie-in isn't done by Sunday night, the next window is six weeks out.` },
          { speaker: 'marco', text: `The second trench box is stuck on a truck in another county. Can we run the last 20 feet with the one box and slope the rest?` },
          { speaker: 'tasha', text: `Sloping Type C to 11 feet needs about 37 feet of top width. We have one lane.` },
          { speaker: 'marco', text: `So make it work. You're the competent person.` }
        ],
        narration: `Friday afternoon. Marco has a real problem: one weekend from the city, and the second box is stuck on a truck. Listen to how he puts it.`,
        sb: { visual: 'Dialogue: Marco and Tasha at the site trailer with the street plan on the table.', search: 'construction superintendent site trailer plans', build: 'Rise: Dialogue as Storyline slide with character poses; Next button reveals each line.' } },

      { type: 'scenario', id: 'm8-talk-pressure', title: 'Your move: the permit window',
        intro: `Marco: "So make it work. You're the competent person." What do you say?`,
        start: 'n0',
        narration: `Marco is waiting. Pick what you say.`,
        sb: { visual: 'Storyline: Marco avatar (worried), three speech-bubble choices; response layers.', search: 'n/a (character avatars)', build: 'Storyline: branching conversation, 2 decisions, ends on outcome layers.' },
        nodes: {
          n0: { speaker: 'marco',
            text: `"So make it work. You're the competent person."`,
            choices: [
              { text: `"I am, and that means I won't put anyone in 11 feet of Type C without a system that fits. Here's what does fit: we lay the first 20 feet with our box, and I call the rental yard for a second box or hydraulic shoring with tabulated data for 11 feet."`, next: 'n1', tone: 'good',
                fb: `You said no to the unsafe plan and yes to the schedule, in the same breath. That's the argument Marco can work with.` },
              { text: `"Fine. We'll slope what we can and be quick about it."`, next: 'endbad', tone: 'bad',
                fb: `"What we can" in a 24-foot lane is a vertical wall with a slope on top. Quick doesn't help when the wall goes.` },
              { text: `"That's not my problem. Call Jordan."`, next: 'n1weak', tone: 'ok',
                fb: `Jordan can help, but you just handed away the authority the job gave you, and Marco still has no plan.` }
            ] },
          n1weak: { speaker: 'marco',
            text: `"Jordan's at another site till Monday. I need an answer now."`,
            choices: [
              { text: `"Then here's my answer: no one goes past the box. We lay what the box covers and I'll find shoring rated for 11 feet tonight."`, next: 'n1', tone: 'good',
                fb: `Back on track. Lead with the plan next time.` }
            ] },
          n1: { speaker: 'marco',
            text: `"And if nothing shows up by Saturday?"`,
            choices: [
              { text: `"Then we stop at the end of the box, and I'll tell the city myself. A cave-in shuts this street for a lot longer than six weeks."`, next: 'endgood', tone: 'good',
                fb: `You named the real schedule risk. A cave-in brings an investigation, a closed street and an empty crew.`, cite: '1926.652(a)(1)' },
              { text: `"Then we'll talk Saturday."`, next: 'endok', tone: 'ok',
                fb: `Saturday morning under a closed lane is the worst time to start that conversation.` }
            ] },
          endgood: { end: true, outcome: 'good', title: 'No unsafe hole, and a plan',
            text: `Marco makes two calls. The rental yard has a box with tabulated data for 12 feet in Type C, on site by 6 a.m. Saturday. The pressure didn't go away. It got pointed at a fix.`, cite: '1926.652(c)(2)' },
          endok: { end: true, outcome: 'ok', title: 'The right no, without a deadline',
            text: `You held the line, but left the hardest decision for the worst moment. Decide the stop point now, while there's still time to find another box.` },
          endbad: { end: true, outcome: 'bad', title: 'Sloped on paper, vertical in the street',
            text: `In Type C, 11 feet deep, you need 1½:1 the whole way down, about 37 feet of top width. In one lane, you'd be standing next to a near-vertical wall. Anyone past the box needs a protective system.`, cite: '1926.652(b)(1)' }
        } },

      { type: 'dialogue', title: 'Monday huddle: "never had one"',
        lines: [
          { speaker: 'ray', text: `Twenty-eight years. We've never had a cave-in. Not once.` },
          { speaker: 'ray', text: `This lateral's five and a half feet in good clay. The box takes an hour to set. We'll be in and out in two.` },
          { speaker: 'dee', text: `So, do we need the box or not?` }
        ],
        narration: `Monday huddle. Ray says it the way he always does, and Dee is watching to see what you do with it.`,
        sb: { visual: 'Dialogue: huddle at the storm lateral, Ray with arms crossed, Dee looking at Tasha.', search: 'construction crew morning huddle', build: 'Rise: Dialogue / Storyline slide, Next reveals lines.' } },

      { type: 'scenario', id: 'm8-talk-never', title: 'Your move: "we\'ve never had a cave-in"',
        intro: `Dee asked the question out loud. Everybody is looking at you.`,
        start: 'n0',
        narration: `Dee asked it out loud. The whole crew is looking at you. Pick what you say.`,
        sb: { visual: 'Storyline: Ray (pushback), Dee (worried), three speech-bubble choices.', search: 'n/a (character avatars)', build: 'Storyline: branching conversation, 2 decisions, outcome layers.' },
        nodes: {
          n0: { speaker: 'ray',
            text: `"Twenty-eight years, never had one."`,
            choices: [
              { text: `"Ray, you've done this longer than I've been alive, and you're the reason nobody's been hurt. At five and a half feet we need protection, so let's use your hour: Wes sets the box while you lay out the pipe."`, next: 'n1', tone: 'good',
                fb: `You respected his record and still held the rule. Giving Ray a job in the fix makes it his plan too.`, cite: '1926.652(a)(1)' },
              { text: `"The rule is five feet. End of discussion."`, next: 'n1cold', tone: 'ok',
                fb: `Correct, and Ray hears "the new CP thinks I'm reckless". You'll win this one and lose the next one he doesn't tell you about.` },
              { text: `"Ray's right, it's good clay. Just be quick."`, next: 'endbad', tone: 'bad',
                fb: `Dee just learned the rule is whatever the most senior guy says.` }
            ] },
          n1cold: { speaker: 'ray',
            text: `Ray shrugs. "Your call, boss." He sets the box, and he does it slowly.`,
            choices: [
              { text: `After the huddle, find Ray alone: "I need your eyes on this dirt more than anybody's. Tell me what you see."`, next: 'endok', tone: 'good',
                fb: `Good repair. The rule held; now the relationship has a chance too.` }
            ] },
          n1: { speaker: 'ray',
            text: `"Fine. But it's good clay." Dee is still listening.`,
            choices: [
              { text: `"It might be. But it's dug through old fill at the north end and the compactor's been running all morning. I'll show you both how I check it."`, next: 'endgood', tone: 'good',
                fb: `You turned the argument into a lesson: previously disturbed soil and vibration knock clay down from Type A.` },
              { text: `"Doesn't matter. Box goes in."`, next: 'endok', tone: 'ok',
                fb: `True, and a missed chance to teach Dee why.` }
            ] },
          endgood: { end: true, outcome: 'good', title: 'Rule held, crew on board',
            text: `The box is in by 7:40. Ray tells Dee about the clay that "never moves" on a job in '09. "Never had one" is a record. It isn't a protective system.`, cite: '1926.652(a)(1)' },
          endok: { end: true, outcome: 'ok', title: 'Rule held',
            text: `The box went in, and that's what matters most. How you said it decides whether Ray tells you the next time something looks wrong.` },
          endbad: { end: true, outcome: 'bad', title: 'The record becomes the rule',
            text: `Dee goes into five and a half feet of unprotected trench. Every crew that had a cave-in had never had one, right up until they did. At 5 ft or more, protection is required unless it's stable rock.`, cite: '1926.652(a)(1)' }
        } },

      { type: 'callout', variant: 'tip', title: 'What worked in both talks',
        body: `Respect first. Then the rule, said plainly. Then a fix that keeps the job moving, and a job for the person pushing back.`,
        narration: `What worked in both talks? Respect first. Then the rule, plainly. Then a fix that keeps the work moving, and if you can, a role in the fix for the person pushing back.` },

      { type: 'toolbox', id: 'm8-toolbox', title: 'Toolbox talk builder: five minutes before anyone goes in',
        stories: [
          { id: 'wes', label: `Wes and the good clay`, text: `Fifteen years ago Wes watched a seven-foot trench in "good clay" let go with a man in it. He lived because the fire department dug for a long time. Wes says nobody saw a crack first.` },
          { id: 'andre', label: `Andre at the open end`, text: `On tie-in weekend Andre stepped past the open end of the box for a fitting. The wall came in to his waist. He went home because nobody else went in after him.` },
          { id: 'ray', label: `Ray's minute`, text: `Ray stepped out of the box to grab a fitting, "just for a minute". Seconds after he climbed back in, the wall he'd been standing against slid. Nobody got hurt. That was luck.` }
        ],
        hazards: [
          { id: 'outside', label: 'Outside the protection', text: `The box or shoring only protects you inside it. Past the open end, above the box or in the gap behind it, you're in an unprotected trench.` },
          { id: 'edge', label: 'What sits at the edge', text: `Spoil, pipe and machines stay at least 2 feet back from the edge, or behind a retainer. Weight at the lip pushes the wall in.` },
          { id: 'signs', label: 'Signs the ground is moving', text: `Cracks, bulging, sloughing, water seeping, soil falling off the face. If you see it, you come out and call me. No discussion.` },
          { id: 'rescue', label: 'If it caves', text: `Nobody goes in after anybody. Machines off, everybody out, call 911 and say "trench cave-in". The rescue team does the digging.` }
        ],
        commitments: [
          { id: 'c1', label: 'Stay inside the protection', text: `Starting today: nobody works past the end of the box or above it. If the work is out there, we move the box or extend the protection first.` },
          { id: 'c2', label: 'Out on the first sign', text: `Starting today: anyone who sees a crack, a bulge or water coming through the wall says "out" and everybody climbs out. I'll back you every time.` },
          { id: 'c3', label: 'Freeze, don\'t dig', text: `Starting today: if anything caves, machines off, everybody out, 911. Nobody jumps in.` },
          { id: 'c4', label: 'Edge clear', text: `Starting today: spoil, pipe and machines stay 2 feet back from every edge. If you see something closer, move it or call me.` }
        ],
        narration: `Build your own five-minute talk. Pick a story, a hazard and a commitment, and the builder writes it. Read it out loud once before you give it at the huddle.`,
        sb: { visual: 'Three columns of choice chips; script appears on a clipboard with copy button.', search: 'toolbox talk construction crew trench', build: 'Storyline: three pick-one sets → text variables Story, Hazard, Commitment; script layer concatenates. Rise alt: download template.' } },

      { type: 'continue', label: 'Ray\'s near miss' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm8-l3', title: 'Ray\'s near miss and stop work', minutes: 10, blocks: [
      { type: 'text', heading: 'Ray asked to tell this one',
        body: `All course you've watched Ray push: "clay stands", pipe outside the box, no box at five and a half feet. Here's the Wednesday after the rain, in his words.`,
        narration: `Since Module 1 you've watched Ray push. The clay stands. Pipe outside the box. No box at five and a half feet. This is the Wednesday after the rain. Ray asked to tell it himself.` },

      { type: 'story', id: 'm8-ray-story', speaker: 'ray',
        chapters: [
          { title: 'Wednesday, 9:15 a.m.', icon: 'hardhat',
            text: `Storm lateral, the box is in. Nina's laying pipe inside it. I need a coupling, and the bucket of fittings is sitting just past the open end of the box.` },
          { title: 'Just for a minute', icon: 'clock',
            text: `I step out past the end. I've done it a thousand times. Grab the coupling, turn around, step back into the box.`,
            choice: { question: `Where should this have stopped?`,
              options: [
                { text: `Before the shift: fittings staged inside the box, and nobody works past its ends.`, best: true, fb: `Yes. Stage the material where the protection is, and the "just for a minute" never happens.` },
                { text: `When Ray stepped out, somebody should have said "out of there".`, fb: `Also yes. Anyone on the crew can say it, and the CP backs them.` },
                { text: `It didn't need stopping. He was quick.`, fb: `Quick is a bet that the wall picks a different minute.` }
              ] } },
          { title: 'The wall', icon: 'alert',
            text: `I'm maybe two seconds back inside the box when the face I was standing against just lets go. Slides right where my boots were. Nina saw it. Nobody got hurt. I want to be clear: that was luck, nothing else.` },
          { title: 'Never had one', icon: 'count',
            text: `Twenty-eight years, never had a cave-in. I said it like it was a skill. It wasn't. I'd never had one land on me. That's different.` },
          { title: 'What I do now', icon: 'check',
            text: `Fittings go in the box. Nobody steps past the ends, me first. And when Tasha says "out", we're out, and I'm the first one up the ladder.` }
        ],
        narration: `Listen to Ray tell it. When you get the question, decide where you would have stopped it.`,
        sb: { visual: 'Chapter cards with icons; chapter 3 illustration: soil slumped at the open end of the box, Ray inside the box, Nina watching, nobody hurt.', search: 'trench box open end pipe laying', build: 'Rise: Process block narrated in Ray\'s voice; chapter 2 choice as Storyline pick-one layer.' } },

      { type: 'quote', speaker: 'ray', mood: 'serious',
        text: `When Tasha says "out", we're out. I'm the first one up the ladder.`,
        narration: `When Tasha says out, we're out. And I'm the first one up the ladder.` },

      { type: 'text', heading: 'Your authority to stop it',
        body: [`A competent person spots existing and predictable hazards, and has the authority to take prompt corrective measures to eliminate them. <cite>1926.650(b)</cite>`,
               `When you see signs of a possible cave-in, failing protection or bad air, the crew comes out until it's fixed. <cite>1926.651(k)(2)</cite>`],
        narration: `Here's where your authority comes from. The standard defines a competent person as someone who can spot existing and predictable hazards and who has the authority to take prompt corrective measures. And when you see signs of a cave-in, a failing protective system or bad air, the crew comes out until it's fixed. That's not a suggestion. It's your job.` },

      { type: 'sort', id: 'm8-stopwork', title: 'Stop now or fix and continue?',
        prompt: `Tap each situation, then tap what you do.`,
        buckets: [
          { id: 'stop', label: 'Everyone out now', hint: 'Signs of a cave-in, failing protection, bad air' },
          { id: 'fix', label: 'Fix it, work continues', hint: 'Real issue, nobody exposed to a cave-in yet' }
        ],
        items: [
          { text: `A crack opens parallel to the edge, 3 ft back, after the dump truck passed`, bucket: 'stop', fb: `A tension crack is a sign the wall may be moving. Everyone out, then figure it out.` },
          { text: `Water is seeping through the face and the bottom is getting soft`, bucket: 'stop', fb: `Seeping water changes the soil and the risk. Out until it's controlled and reclassified.` },
          { text: `The box has shifted and there's a new gap behind it`, bucket: 'stop', fb: `The protective system is showing signs of failure. Out until it's reset and the gap is dealt with.` },
          { text: `The gas monitor alarms low oxygen at the manhole end`, bucket: 'stop', fb: `Hazardous atmosphere: out, ventilate, retest before anyone goes back.` },
          { text: `The spoil pile is creeping toward the edge, but it's still 3 ft back`, bucket: 'fix', fb: `Have Wes pull it back now. Keep it at least 2 ft from the edge.` },
          { text: `The ladder in the box only sticks up 2 ft above grade`, bucket: 'fix', fb: `Swap for a ladder that extends 3 ft above the landing. Nobody climbs until it's done.` }
        ],
        narration: `Not everything is an everybody-out moment. Some things you fix while the work continues. Sort these.`,
        sb: { visual: 'Six situation cards with small trench icons; two buckets (red OUT NOW, amber FIX IT).', search: 'trench crack; gas detector', build: 'Storyline: drag-and-drop, 2 drop targets, feedback layer per item. Rise alt: Sorting activity.' } },

      { type: 'reflect', id: 'm8-gut-stop',
        prompt: `Gut check: who on your crew would be hardest to say "out" to, and what would you say?`,
        placeholder: `Name the person (just for you) and write the first sentence you'd say.`,
        narration: `Gut check. Private, nobody grades it. Who on your crew would be the hardest person to say "out" to? Write the first sentence you'd actually say.` },

      { type: 'commitment', id: 'm8-commit', title: 'Your commitment card',
        prompt: `What will you say or do differently the next time someone says "we've never had a cave-in"?`,
        examples: [
          `Nobody works past the end of the box. Fittings and pipe get staged inside it.`,
          `Before the first bucket, I'll confirm which trench rescue team covers our address.`,
          `When I say "out", I go up the ladder last and nobody argues until everyone's up.`,
          `I'll answer "never had one" with respect, the rule, and a fix that keeps us moving.`
        ],
        narration: `Write one commitment. Make it something you'll actually do, on a real trench, this week.`,
        sb: { visual: 'Commitment card canvas with Upchurch logo, learner text, date; download PNG.', search: 'n/a (generated card)', build: 'Storyline: text entry → variable Commitment shown on card layer; LMS build offers PNG download.' } },

      { type: 'download', title: 'Cave-in emergency plan',
        desc: `One page per excavation: who calls, what they say, who meets responders, the trench rescue team, the shutdown list. Riverside tie-in filled in.`,
        file: 'jobaids/cave-in-emergency-plan.html', pdf: 'jobaids/pdf/cave-in-emergency-plan.pdf',
        narration: `Here's the plan I fill out for every excavation. One page. The second page is the Riverside tie-in, filled in, so you can see what good looks like.` },
      { type: 'download', title: 'Stop-work scripts',
        desc: `Word-for-word answers to the schedule push, "we've never had a cave-in" and "it's only for a minute".`,
        file: 'jobaids/stop-work-scripts.html', pdf: 'jobaids/pdf/stop-work-scripts.pdf',
        narration: `And the scripts. Word for word, for the three pushes you'll hear the most.` },

      { type: 'callout', variant: 'monday', title: 'Monday',
        body: `Fill in the cave-in emergency plan for one open excavation, including which trench rescue team covers that address. Read the first five minutes out loud at the huddle.`,
        narration: `Here's your Monday. Pick one open excavation. Fill in the emergency plan, and find out which trench rescue team actually covers that address. Then read the first five minutes out loud at the huddle. Everyone should know them before they need them.` }
    ] }
  ],

  kc: { title: 'Knowledge check: rescue, pressure and stop work', questions: [
    { question: `A wall slides in and buries a pipe layer to the waist. Two laborers grab shovels. What do you do first?`,
      options: [
        { text: `Stop them, get everyone out, shut down equipment and vibration, and call 911 for a trench cave-in.`, correct: true, fb: `Yes. Keep it to one victim and get trained rescuers rolling.` },
        { text: `Let them dig carefully while someone calls 911.`, correct: false, fb: `Untrained diggers are standing in the same unstable hole.` },
        { text: `Have the excavator lift the soil off him.`, correct: false, fb: `Machines stay off. A bucket can't see a buried person and adds load to a failed wall.` }
      ],
      explain: `Freeze the scene, keep everyone out, call 911 and say "trench cave-in".`, cite: '1926.651(k)(2)' },
    { question: `Which TWO things belong in an excavation's emergency plan before work starts? (Select all that apply.)`, multi: true,
      options: [
        { text: `Which trench rescue team covers the address, and how responders get to the excavation.`, correct: true, fb: `Yes.` },
        { text: `Rescue equipment ready and attended where a hazardous atmosphere could develop.`, correct: true, fb: `Yes. That one is in the standard.` },
        { text: `A list of crew members trained to dig out a buried coworker by hand.`, correct: false, fb: `Untrained hand-digging creates second victims. That's not a plan.` }
      ],
      explain: `Plan the call, the responders, the access and the rescue equipment before anyone enters.`, cite: '1926.651(g)(2)(i)' },
    { question: `Marco: "We lose the city permit if we don't finish Sunday. Skip the box for the last 20 feet." You're the competent person. What's the best answer?`,
      options: [
        { text: `"No one goes past the box. Here's how we keep moving: I'll get shoring or a second box rated for this depth and soil."`, correct: true, fb: `Hold the rule and offer a fix that protects the schedule.` },
        { text: `"OK, but only the experienced guys go past the box."`, correct: false, fb: `Experience doesn't hold up a wall.` },
        { text: `"That's above my pay grade."`, correct: false, fb: `The authority to take prompt corrective measures is exactly your grade.` }
      ],
      explain: `A competent person has authorization to take prompt corrective measures. Use it, and bring a fix.`, cite: '1926.650(b)' },
    { question: `During the shift you see a new tension crack along the edge and the box has shifted. What does the standard require?`,
      options: [
        { text: `Remove exposed employees from the hazardous area until precautions make it safe.`, correct: true, fb: `Yes. Out first, then fix.` },
        { text: `Note it on the log and recheck at lunch.`, correct: false, fb: `Evidence of a possible cave-in means out now, not at lunch.` },
        { text: `Tell the crew to work faster and finish the section.`, correct: false, fb: `That puts people in a hole that's telling you it's moving.` }
      ],
      explain: `On evidence of a possible cave-in or protective-system failure, exposed employees are removed until it's safe.`, cite: '1926.651(k)(2)' }
  ] }
});
