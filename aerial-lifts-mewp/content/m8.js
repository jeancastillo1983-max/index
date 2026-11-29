/* ==========================================================================
   Module 8 — Rescue: getting them down (25 min · Rise + Storyline)
   Voice: Tasha (site MEWP supervisor), first person, peer to peer.
   Facts (docs/aerial-lifts-mewp/FACTS-VERIFIED.md): 1926.453(b)(2)(ix) boom platforms have upper
   and lower controls; lower controls override the upper; lower controls are not operated without
   permission from the person in the lift, except in an emergency. ANSI/SAIA A92.22: documented
   rescue plan required [secondary source]. 1926.502(d)(20): prompt rescue (PFAS). OSHA SHIB
   03-24-2004: suspension (orthostatic) intolerance. Emergency lowering is generic here: always
   "per the manual and decals" of the machine.
   ========================================================================== */
COURSE.addModule({
  id: 'm8', num: 8, title: 'Rescue: getting them down', minutes: 25,
  build: 'Rise + Storyline',
  tagline: 'Know how you get down before you go up.',
  hero: 'img_m8_hero',
  objectives: [
    'Use the ground controls and emergency lowering to bring down a platform when the operator can\'t.',
    'Respond to a worker suspended in a harness below the platform: lower, reach, and get medical help fast.',
    'Build and check a MEWP rescue plan before work starts: people, controls, communication and backup.'
  ],
  citations: ['29 CFR 1926.453(b)(2)(ix)', 'ANSI/SAIA A92.22 (rescue plan)', '29 CFR 1926.502(d)(20)', 'OSHA SHIB 03-24-2004 (suspension/orthostatic intolerance)', 'ANSI/SAIA A92.24 (occupant training)'],
  jobAids: [{ title: 'MEWP rescue plan', file: 'jobaids/mewp-rescue-plan.html', pdf: 'jobaids/pdf/mewp-rescue-plan.pdf',
              desc: 'One-page rescue plan for each lift location, plus the Riverside north-lot plan filled in as an example.' }],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: 'm8-l1', title: 'Decide first: the platform won\'t come down', minutes: 6, blocks: [
      { type: 'hero', kicker: 'Module 8 · Rescue', title: 'Getting them down',
        text: `The lift is fine. The person running it isn't. Now what?`,
        media: 'img_m8_hero',
        narration: `Module eight. Rescue. Most of the time the lift is fine. It's the person on it who isn't. Before I say anything else, make a call.`,
        sb: { visual: 'Full-bleed photo: boom lift raised beside a building face.', search: 'boom lift raised building facade', build: 'Rise: Banner block with image overlay.' } },

      { type: 'quote', speaker: 'ray', mood: 'worried',
        text: `Tasha… I don't feel right. Dizzy. I can't… I'm going to sit down a second.`,
        narration: `Tasha. I don't feel right. Dizzy. I can't. I'm going to sit down a second.` },

      { type: 'mcq', id: 'm8-decide',
        question: `10:05 a.m. Ray is alone in the boom platform at about 40 ft on the north face. He's slumped against the rail and isn't answering the radio. What do you do first?`,
        options: [
          { text: `Call it out, send someone to call 911 and meet them at the gate, and go straight to the ground controls to bring him down.`, correct: true, fb: `Yes. The fastest way to Ray is the machine he's standing in. 911 runs at the same time.` },
          { text: `Call 911 and keep everyone back until the fire department arrives.`, correct: false, fb: `Call 911, always. But waiting leaves Ray up there for the whole response time. Your crew can bring him down now.` },
          { text: `Climb up the boom to reach him.`, correct: false, fb: `Now you have two people at height and no one on the ground controls.` },
          { text: `Get a second lift and go up beside him.`, correct: false, fb: `That's a backup if the machine won't lower. The ground controls are faster.` }
        ],
        explain: `The lower (ground) controls can override the platform controls, so the crew on the ground can bring the platform down.`, cite: '1926.453(b)(2)(ix)',
        narration: `It's five after ten. Ray is alone in the boom platform, about forty feet up on the north face. He's slumped against the rail and he isn't answering the radio. What's your first move?`,
        sb: { visual: 'Illustration: boom raised at curtain wall, Ray slumped in platform; Tasha on radio at ground.', search: 'boom lift building facade', build: 'Storyline: pick-one with feedback layers; variable M8_FirstMove.' } },

      { type: 'callout', variant: 'receipt', title: 'The receipt', cite: '1926.453(b)(2)(ix)',
        body: `Boom lifts have platform and ground controls, and the ground controls override the platform. You don't run them without the operator's OK, except in an emergency. This is the emergency.`,
        narration: `Here's the receipt. Boom lifts have platform controls and ground controls, and the ground controls override the platform. You don't run them without the operator's say-so, except in an emergency. This is the emergency.` },

      { type: 'reflect', id: 'm8-gut-ground',
        prompt: `Honest answer: on the lift you used last, could you find the ground controls and the emergency lowering in under a minute?`,
        placeholder: 'Yes, no, or "I think so"…',
        narration: `Honest answer. On the last lift you used, could you find the ground controls and the emergency lowering in under a minute? Nobody sees this but you.` },

      { type: 'continue', label: 'The ground controls' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm8-l2', title: 'Ground controls, emergency lowering, suspended worker', minutes: 8, blocks: [
      { type: 'labeled', src: 'assets/art/m8-ground-controls.svg',
        alt: 'Generic boom-lift ground control panel with a key switch, function enable button, boom, telescope and swing toggles, an auxiliary power button for emergency lowering, an emergency stop, an hour meter and a tilt/overload light.',
        markers: [
          { x: 17, y: 38, title: 'Key switch', body: `Selects platform or ground control. Turn it to GROUND to take over from the platform.` },
          { x: 39, y: 37, title: 'Function enable', body: `Most machines need it held while you run a function. Let go and it stops.` },
          { x: 62, y: 72, title: 'Boom, telescope, swing', body: `Lower the platform with the same functions the operator uses. Watch the platform the whole time.` },
          { x: 24, y: 70, title: 'Auxiliary power', body: `Emergency lowering when the engine or main power is out. Use it exactly as the decal and manual say.` },
          { x: 80, y: 38, title: 'Emergency stop', body: `Stops everything. On many machines, ground and platform e-stops must both be pulled out to run.` },
          { x: 80, y: 78, title: 'Alarm lights', body: `Tilt or overload light on? Read the manual before you move anything else.` }
        ],
        narration: `Tap each marker. This is a generic panel. Yours will look different, which is exactly why familiarization matters. Key switch to ground. Hold function enable. Lower with the boom functions while you watch the platform. And if the power's out, the auxiliary power or manual lowering, exactly as the decal says.`,
        sb: { visual: 'Custom SVG assets/art/m8-ground-controls.svg with 6 markers.', search: 'boom lift ground control panel', build: 'Rise: Labeled graphic, 6 markers. Note: generic panel; trainer shows the site machine during familiarization.' } },

      { type: 'process', title: 'Bringing down a platform from the ground',
        steps: [
          { title: 'Call it, then go', body: `Shout it and radio it. One person calls 911 and meets them at the gate. You go to the ground controls.` },
          { title: 'Look before you move', body: `Where is the platform? Against the wall, under a canopy, near a line? Plan the path down so it doesn't snag or crush.` },
          { title: 'Take control', body: `Key to ground, pull out the e-stops, hold function enable. Retract and lower slowly, with a spotter watching the platform.` },
          { title: 'No power? Emergency lowering', body: `Use the auxiliary power or manual lowering exactly as the decal and manual say. Know where it is before today.` },
          { title: 'Down and handed off', body: `Help them out, keep them still, EMS takes over. The machine is tagged out until it's checked.` }
        ],
        narration: `Five steps. Call it, then go. Look before you move anything. Take control at the ground station and lower slowly with a spotter. If there's no power, use the emergency lowering exactly as the decal says. Then hand off to EMS and tag the machine.`,
        sb: { visual: 'Five steps with icons: radio, eye, key, battery, ambulance.', search: 'boom lift ground controls emergency', build: 'Rise: Process block, 5 steps.' } },

      { type: 'text', heading: 'When the harness catches someone outside the platform',
        body: [`If a boom bucks or someone gets thrown, the lanyard to the platform anchor keeps them with the machine. Now they're hanging below the platform.`,
               `Lowering the platform brings them down with it. Do it now, and slowly, watching what's under them. <cite>1926.502(d)(20)</cite>`],
        narration: `Here's the other rescue. If a boom bucks, or somebody gets thrown, the lanyard to the platform anchor keeps them with the machine. That's the system working. Now they're hanging below the platform. Lowering the platform brings them down with it. Do it now, and slowly, watching what's underneath them.` },

      { type: 'accordion',
        items: [
          { title: 'Why minutes matter', body: `Hanging still in a harness can cause suspension (orthostatic) intolerance: blood pools in the legs and the worker can pass out within minutes. <cite>OSHA SHIB 03-24-2004</cite>` },
          { title: 'What the hanging worker does', body: `Stay calm, use relief straps if the harness has them, keep the legs moving, and keep talking.` },
          { title: 'What you never do', body: `Climb the boom, lean out of another platform without being tied off, or unclip them before they're secured.` },
          { title: 'After they\'re down', body: `EMS evaluation even if they say they're fine. The harness and lanyard that caught them come out of service.` }
        ],
        narration: `Open each one. Why minutes matter. What the person hanging should do. What you never do. And what happens after they're down.`,
        sb: { visual: 'Accordion with icons: clock, person, stop hand, ambulance.', search: 'first aid icon', build: 'Rise: Accordion block, 4 tabs.' } },

      { type: 'callout', variant: 'field-check', title: 'Field check', input: true,
        body: `Name the person on the ground who could run the ground controls on your lift today. If you can't name them, that's the gap.`,
        narration: `Name the person on the ground who could run the ground controls on your lift today. If you can't name anyone, you just found the gap.` },

      { type: 'continue', label: 'Run the rescue' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm8-l3', title: 'Rescue clock: Ray at 40 feet', minutes: 11, blocks: [
      { type: 'text', heading: 'You run this one',
        body: [`It starts at 6:40, before anybody goes up. Then the day happens.`,
               `Every choice costs time. The clock doesn't stop while you think.`],
        narration: `You're Tasha. It starts at six forty, before anyone goes up. Then the day happens. Every choice costs time, and the clock doesn't stop while you think.` },

      { type: 'scenario', id: 'm8-clock', title: 'Rescue clock: Ray at 40 feet',
        intro: `Riverside north face, 60-ft boom lift. Every choice costs time. Watch the clock.`,
        clock: { label: 'Time Ray has been stuck up there', unit: 'min', limit: 15, warnAt: 6 },
        start: 'n0',
        narration: `Six forty in the morning. Ray's boom is going up on the north face. You get one chance to check the rescue plan before the day starts.`,
        sb: { visual: 'Storyline scene: north face, boom raised at curtain wall, canopy steel above the entry. Clock graphic top right. Avatars Ray, Dee, Nina, Marco.', search: 'boom lift building facade; construction ground controls', build: 'Storyline: number variable Clock (min) +time on each choice; Clock>=6 amber, >=15 red. Boolean PlanChecked set at n0 changes later nodes. Ends on separate layers with Replay.' },
        nodes: {
          n0: { speaker: 'ray',
            text: `6:40 a.m. Ray's running boom #2 alone on the north face today. The rescue plan says "ground controls, crew on the ground." He's keen to go: "Plan's fine. Everybody knows how a boom works."`,
            choices: [
              { text: `Two minutes: walk Dee to the ground station. Key switch, function enable, emergency lowering, where the manual is. Radio check with Ray.`, next: 'fall_c', tone: 'good', time: 0,
                fb: `Two minutes now. Dee now knows the one panel that matters if Ray can't drive.` },
              { text: `Trust it. Ray's run booms for 28 years.`, next: 'fall_u', tone: 'bad', time: 0,
                fb: `Ray knows the platform controls. The question is who on the ground knows the ground controls.` }
            ] },
          fall_c: { speaker: 'ray',
            text: `10:05 a.m. Ray's at about 40 ft, platform tucked against the curtain wall under the entry canopy steel. He radios: “Dizzy. Chest's tight.” Then he slumps against the rail. The clock starts.`,
            choices: [
              { text: `Shout it, radio it: "Ray's down, north face." Marco calls 911 and sends Nina to the gate. You and Dee go to the ground controls.`, next: 'g1', tone: 'good', time: 1,
                fb: `Rescue and 911 at the same time. Someone meets EMS so they don't wander the site.` },
              { text: `Call 911 and wait for the fire department.`, next: 'wait911', tone: 'bad', time: 1,
                fb: `Call 911, yes. But Ray's machine is right there, and you know how to bring it down.` },
              { text: `Climb the boom to get to him.`, next: 'climb', tone: 'bad', time: 1,
                fb: `Now there are two people at height and nobody at the controls.` }
            ] },
          fall_u: { speaker: 'ray',
            text: `10:05 a.m. Ray's at about 40 ft, platform tucked against the curtain wall under the entry canopy steel. He radios: “Dizzy. Chest's tight.” Then he slumps against the rail. The clock starts.`,
            choices: [
              { text: `Shout it, radio it. Marco calls 911 and sends Nina to the gate. You and Dee go to the ground controls.`, next: 'g1u', tone: 'good', time: 1,
                fb: `Right roles. Now find out if anyone on the ground knows this panel.` },
              { text: `Call 911 and wait for the fire department.`, next: 'wait911', tone: 'bad', time: 1,
                fb: `911 is a phone call, not a rescue plan.` }
            ] },
          g1u: { speaker: 'dee',
            text: `Minute 1. You're at the ground station. Dee's never seen it. Neither panel looks like the scissor she's used to. The key's in, set to PLATFORM. Nothing moves when you push the boom toggle.`,
            choices: [
              { text: `Find the manual and the decals: key to GROUND, pull out the e-stop, hold function enable.`, next: 'nopower', tone: 'ok', time: 4,
                fb: `You got there by reading decals under pressure. Four minutes a two-minute walkthrough would have saved.` },
              { text: `Wait for Owen from the rental company. He knows these machines.`, next: 'wait_owen', tone: 'bad', time: 1,
                fb: `Owen is 40 minutes away.` }
            ] },
          wait_owen: { speaker: 'marco',
            text: `Owen picks up on the third ring. “I'm on the interstate. Forty minutes. Key to ground, hold the green button.” Marco looks at you.`,
            choices: [
              { text: `Do what Owen says, right now: key to GROUND, e-stop out, hold function enable.`, next: 'nopower', tone: 'ok', time: 3,
                fb: `Good recovery. The phone call bought you the steps that the walkthrough would have.` }
            ] },
          nopower: { speaker: 'tasha',
            text: `Minute 6. The panel's live, but the engine coughs and dies. Fuel gauge on empty. Ray still isn't answering.`,
            choices: [
              { text: `Emergency lowering: auxiliary power, exactly as the decal says. Dee spots the platform from the side.`, next: 'path', tone: 'ok', time: 3,
                fb: `That's what the auxiliary power is for. You found it on the decal, not from memory.` },
              { text: `Send someone for fuel and wait.`, next: 'endslow', tone: 'bad', time: 9,
                fb: `Nine more minutes with Ray slumped against the rail.` }
            ] },
          g1: { speaker: 'dee',
            text: `Minute 1. You're at the ground station. Dee already has the key at GROUND and the e-stop out, like you showed her at 6:40. Ray's platform is tucked under the canopy steel.`,
            choices: [
              { text: `Look first. Swing and retract the platform out from under the canopy, slowly, Dee spotting. Then lower.`, next: 'down_c', tone: 'good', time: 3,
                fb: `Look before you move. The way down isn't always straight down.` },
              { text: `Hold "boom down" full speed. Every second counts.`, next: 'snag', tone: 'bad', time: 1,
                fb: `Straight down from under a canopy is how a platform snags, or pins the person in it.` }
            ] },
          path: { speaker: 'dee',
            text: `Minute 9. Auxiliary power is slow but it works. The platform is still under the canopy steel. Which way first?`,
            choices: [
              { text: `Swing and retract out from under the canopy, then lower. Dee watches the gap.`, next: 'down_u', tone: 'good', time: 3,
                fb: `Same rule on emergency power: clear the structure, then come down.` },
              { text: `Straight down.`, next: 'snag', tone: 'bad', time: 1,
                fb: `The platform rail catches the canopy steel.` }
            ] },
          snag: { speaker: 'nina',
            text: `Nina, from the gate: “Stop! His rail's hung on the canopy!” The platform tilts against the steel. You stop.`,
            choices: [
              { text: `Raise slightly to free it, then swing out and lower with Nina spotting.`, next: 'down_late', tone: 'ok', time: 3,
                fb: `Recovered. A spotter and a look would have avoided it.` }
            ] },
          down_c: { speaker: 'ray',
            text: `Minute 5. The platform touches down. Ray's pale and sweating but answering now. “I'm fine. Give me ten minutes, I'll finish the panel.”`,
            choices: [
              { text: `Keep him seated and still. EMS is at the gate; they take over. Tag the machine until it's checked, and call Jordan.`, next: 'endgood', tone: 'good', time: 1,
                fb: `Chest tightness and dizziness are EMS's call, not Ray's.` },
              { text: `If he says he's fine, he's fine. Water and a break.`, next: 'endfine', tone: 'bad', time: 1,
                fb: `"I'm fine" is adrenaline talking.` }
            ] },
          down_u: { speaker: 'ray',
            text: `Minute 12. The platform touches down. Ray's pale and sweating but answering. EMS pulls in behind Nina.`,
            choices: [
              { text: `EMS takes over. Tag the machine. Fix the plan today: name who runs the ground controls on every lift, and check the fuel at 6:40.`, next: 'endlate', tone: 'ok', time: 1,
                fb: `Right aftercare. The plan failed on the two things nobody checked.` }
            ] },
          down_late: { speaker: 'ray',
            text: `The platform touches down. Ray's pale but answering. EMS takes over.`,
            choices: [
              { text: `Tag the machine and the canopy for inspection, report it, fix the plan.`, next: 'endlate', tone: 'ok', time: 1,
                fb: `Good finish. The snag cost minutes and could have cost more.` }
            ] },
          wait911: { speaker: 'marco',
            text: `Marco's on with dispatch. The engine company has to find the gate, then figure out the machine. Ray hasn't moved.`,
            choices: [
              { text: `Keep waiting.`, next: 'end911', tone: 'bad', time: 12,
                fb: `Twelve minutes of waiting with the ground controls ten steps away.` }
            ] },
          climb: { end: true, outcome: 'bad', title: 'Two people at height',
            text: `Marco pulls you back before you're three feet up the boom. Climbing a boom is never the plan. The ground controls are. Replay it.`, cite: '1926.453(b)(2)(iv)' },
          endgood: { end: true, outcome: 'good', title: 'Down in five minutes',
            text: `Voice and radio in a minute, the platform out from under the steel and on the ground by minute 5, EMS at the gate. It worked because Dee saw the ground station at 6:40.`, cite: 'ANSI/SAIA A92.22' },
          endfine: { end: true, outcome: 'ok', title: 'Fast rescue, bad finish',
            text: `The rescue was fast. Then you let a man with chest tightness talk his way back onto a platform. EMS decides that, every time.`, cite: 'ANSI/SAIA A92.22' },
          endlate: { end: true, outcome: 'ok', title: 'He\'s down. Too slow.',
            text: `Ray's down and in good hands, but it took twice as long as it should have. The plan said "crew on the ground" and never named who, or checked the fuel.`, cite: 'ANSI/SAIA A92.22' },
          endslow: { end: true, outcome: 'bad', title: 'Waiting on a gas can',
            text: `The auxiliary power was on the panel the whole time. Fifteen minutes in, Ray's still up there. Know your emergency lowering before you need it.`, cite: 'ANSI/SAIA A92.24' },
          end911: { end: true, outcome: 'bad', title: '911 is not a plan',
            text: `The engine company arrives at minute 13 and still has to learn the machine. Call 911, always. But your crew is the rescue.`, cite: 'ANSI/SAIA A92.22' }
        } },

      { type: 'callout', variant: 'tip', title: 'What the best run had in common',
        body: [`Someone on the ground who had seen this panel. A radio. A runner at the gate.`,
               `And a look up before lowering: the way down isn't always straight down.`],
        narration: `Look at the run that went well. Somebody on the ground had seen that panel. There was a radio, and a runner at the gate. And someone looked up before lowering, because the way down isn't always straight down.` },

      { type: 'sequence', id: 'm8-plan-order', title: 'Build the rescue plan',
        prompt: `Glazing starts Monday on the north face. Put the rescue plan steps in the order they have to happen.`,
        items: [
          `Name each lift location and how a stuck or hurt worker would be brought down there`,
          `Confirm each machine's ground controls and emergency lowering, and where the manual is`,
          `Name a trained person on the ground for every lift that's up, every shift`,
          `Set communication: radio channel, who calls 911, who meets EMS at the gate`,
          `Pick a backup: a second MEWP that can reach, staged and charged`,
          `Practice: lower a platform from the ground before work starts`,
          `After any rescue: medical evaluation, tag the machine, report, fix the plan`
        ],
        fb: `Locations, machines, people, communication, backup, practice, then review. Plans fail on the boring middle: who's on the ground, and has anyone actually run the panel.`,
        narration: `Your turn. Put the rescue plan steps in order. Think about what has to be true before anyone goes up.`,
        sb: { visual: 'Seven step cards with drag handles over a faded site plan of the north lot.', search: 'site plan drawing', build: 'Storyline: sequence drag-and-drop, 7 items, 2 attempts, feedback layer with correct order.' } },

      { type: 'video', media: 'vid_m8',
        caption: `MEWP emergency lowering and rescue.`,
        watchFor: `Watch where the emergency lowering is on the machine, and how long it takes to bring a platform down on it.`,
        narration: `Watch this one. Notice where the emergency lowering lives on the machine, and how long it really takes to bring a platform down with it.`,
        sb: { visual: 'Embedded YouTube video with poster.', search: 'n/a (web video)', build: 'Rise: Multimedia > Embed. Storyline alt: Web Object.' } },

      { type: 'download', title: 'MEWP rescue plan',
        desc: `One page per lift location: the machine, the ground-control person, communication, emergency lowering, backup and drills. Page 2 is the Riverside north-lot plan filled in.`,
        file: 'jobaids/mewp-rescue-plan.html', pdf: 'jobaids/pdf/mewp-rescue-plan.pdf',
        narration: `Here's the rescue plan template. Page two is our north-lot plan filled in, so you can see what good looks like.` },

      { type: 'callout', variant: 'monday', title: 'Monday',
        body: `Before the first lift goes up, put the person who'll be on the ground at the ground station. Have them find the key switch, the e-stop and the emergency lowering, out loud.`,
        narration: `Here's your Monday. Before the first lift goes up, put the person who'll stay on the ground at the ground station, and have them find the key switch, the e-stop and the emergency lowering, out loud.` }
    ] }
  ],

  kc: { title: 'Knowledge check: rescue', questions: [
    { question: `The operator of a boom lift is unresponsive in the raised platform. What's the fastest way to get them down?`,
      options: [
        { text: `Use the ground controls to override the platform and lower it, with 911 called at the same time`, correct: true, fb: `Yes. Ground controls override the platform controls.` },
        { text: `Wait for the fire department to bring a ladder truck`, correct: false, fb: `Call them, but don't wait. Your crew is the rescue.` },
        { text: `Have someone climb the boom to reach the controls`, correct: false, fb: `That puts a second person at height.` }
      ],
      explain: `Boom lifts have upper and lower controls; the lower controls can override the upper.`, cite: '1926.453(b)(2)(ix)' },
    { question: `The engine won't run and the platform is still up. What do you use?`,
      options: [
        { text: `The machine's emergency lowering or auxiliary power, exactly as the decal and manual say`, correct: true, fb: `Right. Know where it is before you need it.` },
        { text: `Wait for fuel`, correct: false, fb: `The emergency lowering exists for exactly this.` },
        { text: `A forklift to push the platform down`, correct: false, fb: `Never. Use the machine's own systems.` }
      ],
      explain: `Every MEWP has an emergency lowering method; familiarization shows you where it is on that model.`, cite: 'ANSI/SAIA A92.24' },
    { question: `A worker was thrown from a boom platform and is hanging from the lanyard below it. Why is speed so important?`,
      options: [
        { text: `Hanging still in a harness can cause the worker to pass out within minutes`, correct: true, fb: `Right. Suspension (orthostatic) intolerance.` },
        { text: `The lanyard will stretch until it fails`, correct: false, fb: `The lanyard holds. The danger is circulation.` },
        { text: `It isn't urgent if the worker is talking`, correct: false, fb: `Talking now doesn't mean talking in ten minutes.` }
      ],
      explain: `Prompt rescue matters because suspension can quickly lead to loss of consciousness.`, cite: 'OSHA SHIB 03-24-2004; 1926.502(d)(20)' },
    { question: `Which of these shows a MEWP rescue plan is real, not just paper? (Select all that apply.)`, multi: true,
      options: [
        { text: `A named person on the ground knows this machine's ground controls and emergency lowering`, correct: true, fb: `Yes.` },
        { text: `The plan has been in the site binder since the job started`, correct: false, fb: `Age in a binder proves nothing.` },
        { text: `The crew lowered a platform from the ground in a drill before work began`, correct: true, fb: `Yes. A drill finds the gaps.` },
        { text: `Radio channel and gate runner are assigned`, correct: true, fb: `Yes.` }
      ],
      explain: `Real plans name people, check the machine and get practiced.`, cite: 'ANSI/SAIA A92.22' }
  ] }
});
