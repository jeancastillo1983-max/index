/* ==========================================================================
   Module 7 — Daily inspection and changing conditions (35 min)
   Build: Storyline (after-the-storm hotspot, log review, remove-the-crew call) + Rise.
   Facts: docs/excavation-cp/BUILD-SPEC.md §7 (1926.651(k), (h); App. A).
   ========================================================================== */
COURSE.addModule({
  id: 'm7', num: 7, title: 'Daily inspection and changing conditions', minutes: 35,
  build: 'Storyline + Rise',
  tagline: 'The trench you checked yesterday is not the trench in front of you.',
  hero: 'img_m7_hero',
  objectives: [
    'Inspect the excavation, the adjacent areas and the protective system before work starts, as needed during the shift, and after every rainstorm or other hazard-increasing event.',
    'Recognize the warning signs of a possible cave-in or protective-system failure.',
    'Remove exposed workers on evidence of a possible cave-in and keep them out until it is fixed.',
    'Complete the Upchurch daily excavation inspection record so it proves what you checked.'
  ],
  citations: ['1926.651(k)(1)', '1926.651(k)(2)', '1926.651(h)', '1926.651(j)(2)', '1926.652(g)', '1926 Subpart P App. A'],
  jobAids: [{
    title: 'Daily excavation inspection checklist', file: 'jobaids/daily-excavation-inspection.html', pdf: 'jobaids/pdf/daily-excavation-inspection.pdf',
    desc: 'The before-work, during-shift and after-rain inspection on one page, with the "get them out" triggers and a sign-off line.'
  }],

  lessons: [
    /* ------------------------------------------------------------------ */
    {
      id: 'm7-l1', title: 'When and what you inspect', minutes: 10,
      blocks: [
        { type: 'hero', kicker: 'Module 7 · Daily inspection', title: 'Yesterday\'s trench is gone',
          text: 'Dirt dries, cracks, soaks, shakes and slides overnight. The trench in front of you this morning is a new trench until you\'ve looked.',
          media: 'img_m7_hero',
          narration: 'Dirt dries, cracks, soaks, shakes and slides overnight. The trench in front of you this morning is a new trench until you have looked at it.',
          sb: { visual: 'Photo: competent person at the lip of a shored trench at first light, clipboard in hand, full PPE.', search: 'construction worker inspecting trench morning', build: 'Rise banner block.' } },

        { type: 'dialogue', title: '6:40 a.m. — storm lateral, north lot', lines: [
          { speaker: 'nina', text: 'Box is where we left it. I\'m going down to finish the joint.' },
          { speaker: 'tasha', text: 'Give me five minutes first.' },
          { speaker: 'ray', text: 'You walked it at three yesterday. Nothing happened overnight.' }
        ],
          narration: 'Six forty at the storm lateral. Nina wants to go down and finish a joint. Ray says Tasha walked it at three yesterday, and nothing happened overnight.',
          sb: { visual: 'Nina at the ladder top, Ray with coffee, Tasha with clipboard; trench box in a clay trench.', search: 'trench box pipe crew morning', build: 'Storyline dialogue slide, 3 bubble states.' } },

        { type: 'mcq', id: 'm7-decide-morning',
          question: 'Nina is at the top of the ladder. Tasha inspected the trench yesterday afternoon. What has to happen before Nina climbs down?',
          options: [
            { text: 'Nothing new. Yesterday\'s inspection covers the shift.', correct: false,
              fb: 'Inspections are daily and before work starts. Yesterday afternoon tells you nothing about the six hours of dark since.' },
            { text: 'Tasha inspects the trench, the area around it and the box before anyone goes in.', correct: true,
              fb: 'Right. Before the start of work, every day, by the competent person. Then again as needed through the shift.' },
            { text: 'Nina takes a look from the ladder and decides.', correct: false,
              fb: 'Nina\'s eyes help, but the daily inspection is the competent person\'s job. You can\'t hand it to whoever is first down.' }
          ],
          explain: 'A competent person inspects the excavation, adjacent areas and protective systems daily, before the start of work and as needed throughout the shift.',
          cite: '1926.651(k)(1)',
          narration: 'Nina is at the top of the ladder. What has to happen before she climbs down?' },

        { type: 'timeline', items: [
          { label: 'Before work', title: 'Every day, before anyone enters', body: 'The first look of the day. Nobody goes in until you have walked it.' },
          { label: 'During the shift', title: 'As needed', body: 'When the trench gets deeper, the box moves, a truck parks close, the weather turns or the dirt looks different.' },
          { label: 'After rain', title: 'After every rainstorm', body: 'Water changes soil fast. Re-inspect before re-entry, even if the crew is waiting in the truck.' },
          { label: 'After an event', title: 'Any hazard-increasing occurrence', body: 'A thaw, a vibration source nearby, a water line leak, a slough, a near miss, a heavy load set near the edge.' }
        ],
          narration: 'Four times you inspect. Before work, every day. As needed during the shift. After every rainstorm. And after anything that makes the hazard worse: a thaw, vibration, a leak, a slough, a near miss.',
          sb: { visual: 'Horizontal timeline, clock icons, rain cloud for after-rain.', search: 'n/a', build: 'Rise Timeline block (4 items).' } },

        { type: 'callout', variant: 'receipt', cite: '1926.651(k)(1)',
          body: 'Daily, before the start of work, as needed through the shift, and after every rainstorm or other hazard-increasing occurrence. Required whenever employee exposure can reasonably be anticipated.',
          narration: 'The receipt: daily, before work, as needed, and after every rainstorm or other hazard-increasing event. It applies whenever you can reasonably expect someone to be exposed.' },

        { type: 'accordion', items: [
          { title: 'The excavation', body: 'Walls and faces: cracks, bulges, sloughing, spalling, water seeping, soil that looks different than yesterday. The bottom: water, soft spots, heaving or boiling.' },
          { title: 'The adjacent areas', body: 'Two to three trench-depths back from the edge: tension cracks, spoil and material at least 2 ft back, equipment and traffic, sidewalks, footings, utilities.' },
          { title: 'The protective system', body: 'Box or shoring where it should be, rated for this depth and soil, no damage, no shifting, gaps backfilled, ladder inside. Slopes still at the angle you cut.' },
          { title: 'The air and the water', body: 'Atmosphere tested where it could go bad. Pumps running and watched. Runoff diverted away from the edge.' }
        ],
          narration: 'Inspect three places, plus air and water. The excavation itself. The adjacent areas, well back from the edge. And the protective system. Then check the air and the water.',
          sb: { visual: 'Each panel with a small cut-away icon: wall, surface, box, gas meter.', search: 'trench inspection', build: 'Rise Accordion (4 panels).' } },

        { type: 'callout', variant: 'field-check', title: 'Field check',
          body: 'On your last trench, did the first person in go before or after a competent person had looked at it that morning? Be honest.',
          input: true,
          narration: 'Field check. On your last trench, did the first person in go before or after a competent person looked at it that morning? Be honest with yourself.' }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm7-l2', title: 'After the storm', minutes: 12,
      blocks: [
        { type: 'text', heading: 'An inch of rain overnight',
          body: ['The storm lateral is 7 ft deep in clay with the box in. It rained hard from midnight to five.',
                 'Water softens clay, opens cracks, adds weight to spoil and pushes on walls. A face that stood all week can let go on the first warm morning.'],
          narration: 'The storm lateral is seven feet deep in clay with the box in. It rained hard from midnight to five. Water softens clay, opens cracks, adds weight to the spoil and pushes on the walls. A face that stood all week can let go on the first warm morning.' },

        { type: 'quote', speaker: 'ray', mood: 'pushback',
          text: 'It rained. It\'s clay. It\'ll be fine. Pump it out and get them in, we\'re burning daylight.',
          narration: 'It rained. It is clay. It will be fine. Pump it out and get them in, we are burning daylight.' },

        { type: 'hotspot', id: 'm7-rain', scene: 'lateral-rain', title: 'Spot the hazard: the lateral after the storm',
          intro: 'Same trench as Module 4, the morning after the storm. Tap every sign that this trench is not ready for people. Some things are fine. Then rank the three you\'d act on first.',
          timeLimit: 90, minFind: 4, rank: true,
          hazards: ['sloughing-face', 'crack-widened', 'water-in-box', 'bulging-wall', 'spoil-slid', 'box-shifted'],
          narration: 'Same trench, the morning after the storm. Tap every sign that this trench is not ready for people. Some things are fine. Then rank the three you would act on first.',
          sb: { visual: 'Illustrated scene assets/art/scene-lateral-rain.svg (1600×900). Regions from content/scenes.js "lateral-rain". Decoys ladder-ok, pump-running-ok.', search: 'n/a (custom illustration)',
                build: 'Storyline: one slide, 6 hotspot shapes + 2 decoys. Variable M7_RainFound (number). 90 s soft timer. Found state + why/fix/cite layer per hazard. When M7_RainFound ≥ 4 or timer ends: Rank layer (drag top 3).' } },

        { type: 'accordion', items: [
          { title: 'Tension cracks', body: 'Cracks parallel to the edge, usually back from the lip. A widening crack means the wall is pulling away. Get people out, then cut back or support.' },
          { title: 'Bulging or bellying', body: 'A face pushing toward the trench. The soil behind it is moving. Out now.' },
          { title: 'Sloughing and spalling', body: 'Chunks or sheets falling off the face. Small pieces first, big pieces next.' },
          { title: 'Boiling or heaving at the bottom', body: 'Water and soil pushing up from below, or the floor rising. The ground is losing support under the box or shoring.' },
          { title: 'Seeping water', body: 'Water freely seeping from a face makes that soil Type C. Reclassify before you trust yesterday\'s slope or box rating.' },
          { title: 'Settling spoil, shifting box', body: 'Spoil sinking or sliding toward the edge; a box that has tilted or opened a gap. The loads changed. So does your plan.' }
        ],
          narration: 'Know the warning signs. Tension cracks. Bulging. Sloughing and spalling. Boiling or heaving at the bottom. Water seeping from a face, which makes that soil Type C. Spoil settling and a box that has shifted.',
          sb: { visual: 'Small cut-away illustration per sign.', search: 'trench wall tension crack', build: 'Rise Accordion (6 panels); Storyline alt: labeled graphic on a trench section.' } },

        { type: 'scenario', id: 'm7-remove', title: 'Get them out',
          intro: '8:10 a.m. You passed the trench after pumping. Nina and Dee are in the box setting pipe. You walk the lip again.',
          start: 'n1',
          narration: 'Eight ten. You passed the trench after it was pumped. Nina and Dee are in the box setting pipe. You walk the lip again.',
          sb: { visual: 'scene-lateral-rain.svg crop: fresh hairline crack 3 ft back from the north edge, beside the box end.', search: 'trench crack edge', build: 'Storyline branching: 2 decisions, 3 endings. Variable M7_Remove.' },
          nodes: {
            n1: { speaker: 'tasha', art: 'assets/art/scene-lateral-rain.svg',
              text: 'A fresh crack has opened about 3 ft back from the north edge, running alongside the open end of the box. It wasn\'t there at 7:30. Nina: "We\'re inside the box. We\'re fine."',
              choices: [
                { text: 'Get both of them out now, up the ladder inside the box. Nobody goes back in until it\'s fixed.', next: 'n2', tone: 'good',
                  fb: 'Right. Evidence of a possible cave-in means exposed workers come out. The box helps, but the crack is at its open end and you don\'t know how big it\'ll get.', cite: '1926.651(k)(2)' },
                { text: 'Leave them in the box and tell them to stay away from the open end.', next: 'endok', tone: 'ok',
                  fb: 'The box protects people inside it, if it\'s rated and placed right. But the crack says the ground is moving next to it. Out first, then decide.', cite: '1926.651(k)(2)' },
                { text: 'Mark the crack with paint and check it again at lunch.', next: 'endbad', tone: 'bad',
                  fb: 'Watching a crack grow with two people below it is not a control. Get them out.', cite: '1926.651(k)(2)' }
              ] },
            n2: { speaker: 'marco',
              text: 'Marco on the radio: "How long? The inspector is coming at ten for the bedding."',
              choices: [
                { text: '"Thirty minutes. Wes cuts the north side back and moves the spoil, I re-inspect, then they go back in. You\'ll make ten."', next: 'endgood', tone: 'good',
                  fb: 'Specific fix, specific time, re-inspection before re-entry. That\'s an answer a superintendent can work with.', cite: '1926.651(k)(1); 1926.651(k)(2)' },
                { text: '"I don\'t know. Maybe the rest of the day."', next: 'endok', tone: 'ok',
                  fb: 'Safe, but vague. Give him the fix and the time and you\'ll get his help instead of his pushback.', cite: '1926.651(k)(2)' }
              ] },
            endgood: { end: true, outcome: 'good', title: 'Out, fixed, back in',
              text: 'The north side was cut back, spoil moved 4 ft from the edge, the crack re-checked and logged. Nina was back on the joint at 8:45. The inspector found nothing to write.', cite: '1926.651(k)(2)' },
            endok: { end: true, outcome: 'ok', title: 'Nobody hurt. This time.',
              text: 'The crack held. But when the competent person sees evidence of a possible cave-in, the people exposed come out until it\'s fixed. "Stay away from that end" is a hope, not a precaution.', cite: '1926.651(k)(2)' },
            endbad: { end: true, outcome: 'bad', title: 'The crack didn\'t wait for lunch',
              text: 'At 10:20 the north lip slid into the open end of the box. Nina was inside the box and got out. The pipe got buried and the day was lost. Out first, every time.', cite: '1926.651(k)(2)' }
          } },

        { type: 'callout', variant: 'receipt', cite: '1926.651(k)(2)',
          body: 'When the competent person finds evidence of a possible cave-in, protective-system failure, hazardous atmosphere or other hazardous condition, exposed employees are removed until the precautions are taken.',
          narration: 'The receipt. When you find evidence of a possible cave-in, a failing system, bad air or another hazard, the people exposed come out until it is fixed. That is not a suggestion. It is your duty.' },

        { type: 'callout', variant: 'tip', title: 'Water you can act on',
          body: ['Divert runoff with a berm or ditch before the rain, not after.',
                 'Pumps running means someone is watching them. A competent person monitors water removal.',
                 'No one works in accumulating water without the right precautions.'],
          cite: '1926.651(h)',
          narration: 'Water you can act on. Divert runoff with a berm or ditch before it rains. If pumps are running, someone is watching them. And nobody works in water that is building up without the right precautions.' }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm7-l3', title: 'Find the errors in the log', minutes: 13,
      blocks: [
        { type: 'poll', id: 'm7-poll-paper',
          question: 'Does OSHA require you to write down your daily excavation inspection?',
          options: [
            { label: 'Yes, on an OSHA form', pct: 41 },
            { label: 'Yes, any form', pct: 33 },
            { label: 'No', pct: 26 }
          ],
          note: 'Answer: no. Subpart P requires the inspection, not the paperwork. Upchurch requires a written record on every excavation, every day, because an inspection you can\'t prove is one nobody believes you did.',
          narration: 'Quick poll. Does OSHA require you to write down your daily excavation inspection?' },

        { type: 'text', heading: 'Why Upchurch wants it on paper',
          body: ['OSHA requires the inspection. Upchurch requires the record. It shows who looked, when, what they found and what they did about it.',
                 'If the log can\'t answer those four questions, it\'s not protecting anyone, including you.'],
          narration: 'OSHA requires the inspection. Upchurch requires the record. It shows who looked, when, what they found and what they did about it. If the log cannot answer those four questions, it is not protecting anyone, including you.' },

        { type: 'checkreview', id: 'm7-log', title: 'Find what\'s wrong with this week\'s log',
          intro: 'Here is the Riverside daily excavation log for the storm lateral and the street tie-in. Five entries have a problem. Tap each row you would not sign.',
          columns: ['Date / time', 'Excavation', 'Depth', 'Soil', 'Protective system', 'Notes', 'Inspector'],
          rows: [
            { cells: ['Mon 6:35', 'Storm lateral', '6 ft', 'B (fissured clay)', 'Shield, rated 10 ft, Type B', 'Spoil 3 ft back, ladder in box', 'Tasha (CP)'] },
            { cells: ['Tue 7:20', 'Storm lateral', '7 ft', 'B', 'Shield, rated 10 ft, Type B', 'Crew in since 6:45', 'Tasha (CP)'],
              error: { text: 'Inspected 35 minutes after the crew went in. The inspection comes before the start of work, not after.', cite: '1926.651(k)(1)' } },
            { cells: ['Tue 1:15', 'Street tie-in', '9 ft', 'A', 'Shield, rated 12 ft', 'Old fill under asphalt, traffic lane open', 'Tasha (CP)'],
              error: { text: 'Previously disturbed fill with traffic vibration is never Type A. This is Type C until a proper classification says otherwise.', cite: '1926 Subpart P App. A (b)' } },
            { cells: ['Wed 6:30', 'Storm lateral', '7 ft', 'B', 'Shield, rated 10 ft, Type B', 'Spoil about 1 ft from edge, OK', 'Tasha (CP)'],
              error: { text: 'Spoil 1 ft from the edge is not OK. Materials stay at least 2 ft back, or you use retaining devices.', cite: '1926.651(j)(2)' } },
            { cells: ['Thu 6:30', 'Storm lateral', '7 ft', 'B', 'Shield, rated 10 ft, Type B', 'Dry, no change. 1 in. of rain 12–5 a.m.', 'Dee'],
              error: { text: 'Two problems: an apprentice signed the competent person\'s inspection, and after an inch of rain "no change" with no notes on water, cracks or soil is not an inspection.', cite: '1926.651(k)(1)' } },
            { cells: ['Fri 6:40', 'Street tie-in', '11 ft', 'C', 'Shield, rated 8 ft, Type C', 'Ladder in box, atmosphere tested OK', 'Tasha (CP)'],
              error: { text: 'An 8-ft rated shield in an 11-ft trench. The manufacturer\'s tabulated data sets the depth. Get a box rated for this depth and soil.', cite: '1926.652(c)(2); 1926.652(g)(1)(i)' } },
            { cells: ['Fri 6:50', 'Storm lateral', '7 ft', 'C (seeping north face)', 'Shield, rated 10 ft, Type C', 'Reclassified, pump running and watched', 'Tasha (CP)'] },
            { cells: ['Fri 11:30', 'Storm lateral', '7 ft', 'C', 'Shield, rated 10 ft, Type C', 'Re-inspected after box move; crew out during move', 'Tasha (CP)'] }
          ],
          findCount: 5,
          narration: 'Here is the Riverside daily excavation log for the storm lateral and the street tie-in. Five entries have a problem. Tap each row you would not sign.',
          sb: { visual: 'Clipboard-style log on the Upchurch daily excavation form; flagged rows get a red margin mark.', search: 'inspection log clipboard construction', build: 'Storyline: each row a button with Selected state; Submit compares to 5 error rows (T/F variables R2, R3, R4, R5, R6). Feedback layer lists each miss with reason and cite. Rise alt: Labeled graphic on a log image.' } },

        { type: 'callout', variant: 'note', title: 'What a good entry looks like',
          body: 'Time before work started. Depth. Soil type and why. The system and its rating. What changed. What you did about it. Your name as the competent person.',
          narration: 'A good entry has the time, before work started. The depth. The soil type and why. The system and its rating. What changed, and what you did about it. And your name as the competent person.' },

        { type: 'callout', variant: 'monday', title: 'Monday',
          body: 'Print the daily inspection checklist and keep it on the clipboard in your truck. Fill it out before anyone climbs in, every morning and after every rain. Sign it yourself.',
          narration: 'Monday. Print the daily inspection checklist and keep it on the clipboard in your truck. Fill it out before anyone climbs in, every morning and after every rain. Sign it yourself.' },

        { type: 'download', title: 'Daily excavation inspection checklist',
          desc: 'Before-work, during-shift and after-rain checks, the get-them-out triggers, and a sign-off line.',
          file: 'jobaids/daily-excavation-inspection.html', pdf: 'jobaids/pdf/daily-excavation-inspection.pdf' }
      ]
    }
  ],

  kc: {
    title: 'Module 7 knowledge check',
    questions: [
      { id: 'm7-kc1', question: 'When must the competent person inspect an excavation where people will work?',
        options: [
          { text: 'Daily before work starts, as needed during the shift, and after every rainstorm or other hazard-increasing event', correct: true, fb: 'Right. All of those.' },
          { text: 'Once, when the trench is first opened', correct: false, fb: 'Conditions change daily. So does the inspection.' },
          { text: 'Weekly, and after rain', correct: false, fb: 'Weekly is far too seldom. It\'s daily, before work.' }
        ],
        explain: 'Daily inspections before the start of work, as needed throughout the shift, and after every rainstorm or other hazard-increasing occurrence.',
        cite: '1926.651(k)(1)' },
      { id: 'm7-kc2', question: 'At 9 a.m. you see a new tension crack 3 ft from the edge next to where two workers are laying pipe. What do you do first?',
        options: [
          { text: 'Remove the workers from the hazardous area', correct: true, fb: 'Right. Out first, then fix it.' },
          { text: 'Mark it and watch it', correct: false, fb: 'Watching doesn\'t protect anyone below it.' },
          { text: 'Call the safety manager and wait for instructions', correct: false, fb: 'Call, yes, but after they\'re out. The removal is your call.' }
        ],
        explain: 'Where the competent person finds evidence of a possible cave-in, exposed employees are removed until precautions are taken.',
        cite: '1926.651(k)(2)' },
      { id: 'm7-kc3', question: 'Overnight, water started freely seeping from the face of a trench you classified as Type B. What changes?',
        options: [
          { text: 'Nothing. Classification is done once.', correct: false, fb: 'Classification follows the conditions. Re-check when they change.' },
          { text: 'That soil is now Type C, so re-check the slope or the box rating before anyone goes in', correct: true, fb: 'Right. Freely seeping soil is Type C.' },
          { text: 'Only the pump plan changes', correct: false, fb: 'Pumping helps, but the soil type and the protection must match too.' }
        ],
        explain: 'Soil from which water is freely seeping is Type C. Reclassify when conditions change.',
        cite: '1926 Subpart P App. A (b)' },
      { id: 'm7-kc4', question: 'Which statement about the written inspection record is true?',
        options: [
          { text: 'OSHA requires it on a specific federal form', correct: false, fb: 'There is no federal form.' },
          { text: 'OSHA requires the inspection; Upchurch requires the written record', correct: true, fb: 'Right. The record is company policy, and it proves the inspection happened.' },
          { text: 'Nobody needs a record if the trench is under 5 ft', correct: false, fb: 'Upchurch logs every excavation people work in.' }
        ],
        explain: 'Subpart P requires daily inspections by a competent person; it does not prescribe a written record. Upchurch policy requires one.',
        cite: '1926.651(k)(1)' }
    ]
  }
});
