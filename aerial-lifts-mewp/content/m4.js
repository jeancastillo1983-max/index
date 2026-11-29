/* ==========================================================================
   Module 4 — Plan the lift: the workplace risk assessment (35 min · Storyline)
   Voice: Tasha (lead hand, site MEWP supervisor), first person, peer to peer.
   Story: Nina's glazing crew sets up on the north lot after two days of rain,
   with the 13.2 kV line on River Road and glass on the critical path.
   ========================================================================== */
COURSE.addModule({
  id: 'm4', num: 4, title: 'Plan the lift: the workplace risk assessment', minutes: 35,
  build: 'Storyline',
  tagline: 'Ten minutes on the ground buys the whole day in the air.',
  hero: 'img_m4_hero',
  objectives: [
    'Complete a workplace risk assessment before a MEWP is used: ground and slope, overhead structures, power lines, wind and weather, traffic, other trades and rescue.',
    'Judge ground conditions and slope against the manufacturer\'s ratings, and choose mats, cribbing or another location when the ground won\'t hold.',
    'Check wind at platform height against the rated wind speed, and account for materials that act as a sail.',
    'Set an exclusion zone under every working boom and confirm the rescue plan before anyone goes up.'
  ],
  citations: ['ANSI/SAIA A92.22 (workplace risk assessment, rescue plan)', '1926.453(b)(2)(vi)', '1926.453(b)(2)(vii)', '1926.453(b)(2)(iii)',
              '1926.416(a)(1), (a)(3)', 'OSHA Aerial Lifts fact sheet', 'OSHA Hazard Alert 3842 (scissor lifts)', '1926.21(b)(2)'],
  jobAids: [{ title: 'Workplace risk assessment form', file: 'jobaids/workplace-risk-assessment.html', pdf: 'jobaids/pdf/workplace-risk-assessment.pdf',
              desc: 'One page, filled in at the spot before the lift goes up: ground, slope, overhead, power lines, wind, traffic, rescue. Page two is the filled-in Riverside north-lot example.' }],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: 'm4-l1', title: 'Decide first: the north lot after rain', minutes: 7, blocks: [
      { type: 'hero', kicker: 'Module 4 · Plan the lift', title: 'The workplace risk assessment',
        text: 'Two days of rain, a slope, a power line and glass on the critical path. Where does the boom go?',
        media: 'img_m4_hero',
        narration: 'Module four. Two days of rain, a lot that slopes toward the road, a power line, and glass on the critical path. Before anybody goes up, somebody has to decide where the boom goes. Today that\'s you.',
        sb: { visual: 'Full-bleed photo: boom lift at a building facade or curtain wall, crew in full PPE.', search: 'boom lift curtain wall glazing construction', build: 'Rise: Banner block with image overlay.' } },

      { type: 'quote', speaker: 'nina', mood: 'calm',
        text: 'Corner unit goes in first. If I set the boom on that strip by the new curb, I\'m right under the corner. Ten minutes, we\'re moving glass.',
        narration: 'Corner unit goes in first. If I set the boom on that strip by the new curb, I\'m right under the corner. Ten minutes, we\'re moving glass.' },

      { type: 'mcq', id: 'm4-decide-setup',
        question: 'You\'re the MEWP supervisor on site. Nina\'s 60-ft telescopic boom has to reach the north corner, third floor. The strip by the new curb is fresh fill, soaked. The paved lot is firm but slopes about 4° toward River Road. What\'s your call?',
        options: [
          { text: 'Let her set up on the fill strip. It\'s closest, so the boom is shortest and most stable.', correct: false,
            fb: 'Short boom, soft ground. Fresh fill after rain can give way under one wheel as the boom swings out. Closest is not the same as safest.' },
          { text: 'Walk it with her first: ground, slope, overhead, the line, wind, traffic, rescue. Then pick the spot.', correct: true,
            fb: 'Right. That walk is the workplace risk assessment, and it takes about ten minutes. You\'ll likely end up on the paved lot, within the slope rating, with more boom out.' },
          { text: 'Put her on the paved lot. The tilt alarm will tell her if the slope is too much.', correct: false,
            fb: 'The tilt alarm is a last warning, not a plan. Check the slope against the decal before you set up, not when the platform is already out.' }
        ],
        explain: 'Before a MEWP is used, a qualified person assesses the workplace: ground, slope, overhead, power lines, weather, traffic and rescue.',
        cite: 'ANSI/SAIA A92.22 (workplace risk assessment)',
        narration: 'Make the call before I tell you anything. Fill strip, the paved lot, or something else?',
        sb: { visual: 'Plan view sketch of the north lot: building, fill strip, curb, sloped lot, River Road, power line.', search: 'parking lot slope boom lift setup', build: 'Storyline: pick-one question, feedback layer per choice. Variable M4_FirstCall (text).' } },

      { type: 'dialogue', title: 'Ten minutes on the ground',
        lines: [
          { speaker: 'tasha', text: 'Before you set it anywhere, walk it with me. Ground, slope, the line, wind, trucks.' },
          { speaker: 'nina', text: 'Marco wants glass moving by eight.' },
          { speaker: 'marco', text: 'I do. What does ten minutes buy me?' },
          { speaker: 'tasha', text: 'A boom that\'s still standing at noon. If that wheel sinks with a unit on the platform, we lose the glass, the lift and the week.' },
          { speaker: 'marco', text: 'Ten minutes. Go.' }
        ],
        narration: 'Before you set it anywhere, walk it with me. Ground, slope, the line, wind, trucks. Marco wants glass moving by eight. I do. What does ten minutes buy me? A boom that\'s still standing at noon. If that wheel sinks with a unit on the platform, we lose the glass, the lift and the week. Ten minutes. Go.',
        sb: { visual: 'Dialogue: Tasha, Nina, Marco avatars on the north lot.', search: 'construction crew discussion jobsite', build: 'Storyline dialogue slide, click to advance each line.' } },

      { type: 'callout', variant: 'receipt', title: 'The receipt', cite: 'ANSI/SAIA A92.22; 1926.21(b)(2)',
        body: 'Before a MEWP goes to work, a qualified person assesses the spot and picks controls for what they find. OSHA requires that workers be trained to recognize and avoid the unsafe conditions where they work. The risk assessment is where that happens, on paper.',
        narration: 'Before a MEWP goes to work, a qualified person assesses the spot and picks controls for what they find. OSHA requires that workers be trained to recognize and avoid the unsafe conditions where they work. The risk assessment is where that happens, on paper.' },

      { type: 'poll', id: 'm4-poll-wra',
        question: 'On your last job, how often did anyone write down a risk assessment before a lift went up?',
        options: [
          { label: 'Every setup', pct: 14 },
          { label: 'Once at the start of the job', pct: 37 },
          { label: 'Only when the safety manager asked', pct: 31 },
          { label: 'Never seen one', pct: 18 }
        ],
        note: 'Scripted peer results for this course. Most crews do one at the start and never look at it again. But ground, weather and the work change every day.',
        narration: 'Be honest. Nobody sees your answer but you.',
        sb: { visual: 'Four tap targets; bars animate in after choice.', search: 'construction worker clipboard', build: 'Storyline freeform pick-one, no score. Results layer with static bars 14/37/31/18.' } }
    ]},

    /* ------------------------------------------------------------------ */
    { id: 'm4-l2', title: 'Spot the hazard: the north lot', minutes: 10, blocks: [
      { type: 'text', heading: 'Your walk, my lot', media: 'img_parking_lot',
        body: 'Here\'s the north lot at 9:20 with four booms working. I walked it at seven and it looked nothing like this. Find what changed.',
        narration: 'Here\'s the north lot at nine twenty with four booms working. I walked it at seven and it looked nothing like this. Find what changed.' },

      { type: 'hotspot', id: 'm4-hs-northlot', scene: 'northlot', title: 'Spot the hazard: the north lot',
        intro: 'Tap every hazard you see. Some setups are done right, so don\'t tap everything. When you\'ve found six, or time runs out, rank the three you\'d fix first.',
        timeLimit: 120, minFind: 6, rank: true,
        hazards: ['nl-power-line', 'nl-soft-ground', 'nl-slope', 'nl-tie-beam', 'nl-overload', 'nl-wind', 'nl-overhead-crush', 'nl-traffic'],
        narration: 'Tap every hazard you see. Some setups are done right, so don\'t tap everything. When you\'ve found six, or time runs out, rank the three you\'d fix first.',
        sb: { visual: 'Illustrated scene assets/art/scene-northlot.svg (1600×900). Regions from content/scenes.js \'northlot\'.', search: 'n/a (custom illustration)',
              build: 'Storyline: one slide, 8 hotspot shapes (opacity 0) + 2 decoys (nl-barricade-ok, nl-harness-ok). Variable M4_HazFound (number). 120 s timer (soft). Each hotspot: Found state + layer with label/why/fix/cite. HazFound ≥ 6 or timer ends → Rank layer (drag top 3 into slots), feedback compares with severity (power line, soft ground, slope, tie-off, overload, crush = 3).' } },

      { type: 'callout', variant: 'note', title: 'What the lot is really testing',
        body: 'Most of these weren\'t there at seven. The wind picked up, a truck showed up, a crew loaded one more unit. A risk assessment isn\'t a form you file. It\'s a picture you keep checking against what\'s in front of you.',
        narration: 'Most of these weren\'t there at seven. The wind picked up, a truck showed up, a crew loaded one more unit. A risk assessment isn\'t a form you file. It\'s a picture you keep checking against what\'s in front of you.' },

      { type: 'callout', variant: 'field-check', title: 'Field check', input: true,
        body: 'Think of the last lift you set up outside. What on that ground would you check now that you didn\'t then? Jot it down. Nobody sees this but you.',
        narration: 'Think of the last lift you set up outside. What on that ground would you check now that you didn\'t then? Jot it down. Nobody sees this but you.' },

      { type: 'testout', id: 'm4-testout-ground', title: 'You probably already know this',
        text: 'Next lesson covers ground, slope and wind. Get all three right and you can skip it.',
        skips: ['m4-l3'],
        questions: [
          { question: 'Where do you find the slope a boom lift may be set up on?', options: [
            { text: 'The manufacturer\'s decal and operator\'s manual for that machine', correct: true, fb: 'Right. Every model is different, and the decal is the limit.' },
            { text: 'OSHA sets 5 degrees for every MEWP', correct: false, fb: 'No single OSHA number. The manufacturer rates each machine.' },
            { text: 'Whatever the tilt alarm allows', correct: false, fb: 'The alarm is the last warning, not the plan.' }] },
          { question: 'A scissor lift is labeled for indoor use only. What wind can it be used in outdoors?', options: [
            { text: 'None. Its rated wind speed is zero.', correct: true, fb: 'Right. Indoor-only units are rated for no wind at all.' },
            { text: 'Up to 28 mph', correct: false, fb: '28 mph is a typical rating for outdoor-rated units, not indoor-only ones.' },
            { text: 'Anything under 15 mph', correct: false, fb: 'Indoor-only means zero wind. Keep it inside.' }] },
          { question: 'The ground looks firm but there\'s fresh backfill along a new curb. What do you do before driving onto it?', options: [
            { text: 'Treat it as soft: stay off it, or use mats rated for the wheel load after it\'s checked', correct: true, fb: 'Right. Fresh fill, especially wet, can give way under one wheel.' },
            { text: 'Drive on slowly and watch the tires', correct: false, fb: 'By the time you see the tire sink, the boom may already be out.' },
            { text: 'Lay one sheet of plywood under the front wheels', correct: false, fb: 'Plywood isn\'t rated cribbing, and the wheel that sinks may be the one you didn\'t cover.' }] }
        ],
        narration: 'Next lesson covers ground, slope and wind. Get all three right and you can skip it.',
        sb: { build: 'Storyline: 3-question quiz on one slide or Rise Knowledge Check; all correct → set M4_L3_Skipped = true and mark lesson 3 complete.' } }
    ]},

    /* ------------------------------------------------------------------ */
    { id: 'm4-l3', title: 'Ground, slope, wind and weather', minutes: 8, blocks: [
      { type: 'text', heading: 'The machine is only as steady as what\'s under it',
        body: [
          'When a boom swings out, most of the weight shifts onto one or two wheels. Ground that held the machine stowed can fail under that one wheel.',
          'That\'s why ground, slope and wind come before anything else on the form.'
        ],
        narration: 'When a boom swings out, most of the weight shifts onto one or two wheels. Ground that held the machine stowed can fail under that one wheel. That\'s why ground, slope and wind come before anything else on the form.' },

      { type: 'tabs', items: [
        { title: 'Ground', media: 'img_ground_mats',
          body: 'Look for fresh fill, curb edges, trenches, utility vaults, covered holes and soft spots under puddles. If you\'re not sure it will hold a wheel, put down mats or cribbing rated for the load, or move.' },
        { title: 'Slope', media: 'img_parking_lot',
          body: 'Every machine has a slope rating on its decal, often just a few degrees. Measure it, don\'t eyeball it. Set the brakes, and chock the wheels on any incline when it\'s safe to place them.' },
        { title: 'Wind', media: 'img_wind_flag',
          body: 'Outdoor-rated MEWPs are typically rated for 28 mph; indoor-only units for zero. Wind at platform height beats wind at the truck. Glass, plywood and signs are sails. Check with an anemometer, and come down before gusts reach the rating.' },
        { title: 'Weather and light',
          body: 'Rain softens ground and makes decks slick. Lightning means everybody down. Ice and frost change traction. Low sun hides wires. Re-check the assessment when the weather turns.' }
      ],
        narration: 'Four things on the ground decide your day in the air. Ground, slope, wind, weather. Tap through each one.',
        sb: { visual: 'Tabs with photos: ground mats under a wheel, sloped lot, flag in wind, rain on a jobsite.', search: 'crane mats outrigger pads; wind flag; anemometer construction', build: 'Rise: Tabs block (4 tabs) with images.' } },

      { type: 'cards', mode: 'myth', title: 'Myth or field truth: ground and wind',
        cards: [
          { front: '"It\'s calm down here, so it\'s calm up there."', verdict: 'myth',
            back: 'Wind is usually stronger at 40 feet than at the tailgate, and buildings funnel gusts around corners. Measure at platform height.', cite: 'Manufacturer rated wind speed' },
          { front: '"No tilt alarm means I\'m level enough."', verdict: 'myth',
            back: 'The alarm is the last warning. Check the slope against the decal before you set up, and never bypass or silence it.' },
          { front: '"A glass unit on the platform changes how wind acts on the lift."', verdict: 'truth',
            back: 'A big flat panel catches wind like a sail and pushes the platform sideways. Follow the manual on materials and wind; come down sooner when you\'re carrying glass.' },
          { front: '"An indoor-only scissor is fine outside on a still day."', verdict: 'myth',
            back: 'Indoor-only units are rated for zero wind. A breeze you barely feel can push one past its limit. Keep it inside.' },
          { front: '"Mats spread the load so soft ground can carry it."', verdict: 'truth',
            back: 'Rated mats or cribbing spread a wheel\'s load over more ground. Size them for the load, and still stay off fill edges, trenches and covered voids.' }
        ],
        narration: 'Myth or field truth. Flip each card after you\'ve decided.',
        sb: { visual: 'Five flip cards, front = statement, back = verdict badge + explanation.', search: 'n/a', build: 'Rise: Flashcard grid; or Storyline flip states with Myth/Truth badge.' } },

      { type: 'stats',
        items: [
          { value: '28 mph', label: 'typical rated wind speed for outdoor-rated MEWPs (indoor-only units: 0)', source: 'ANSI/SAIA A92.20 summaries; OSHA Hazard Alert 3842' },
          { value: '50+ mph', label: 'gusts that blew over a scissor lift raised about 40 ft, in a case OSHA describes', source: 'OSHA Hazard Alert 3842 (Feb 2016)' }
        ],
        note: 'The lift in that case was raised in weather nobody should have gone up in. The control is simple: check the forecast and the gusts, and come down before the rating.',
        narration: 'Twenty-eight miles an hour is the typical rated wind for an outdoor machine. Indoor-only units are rated for none. OSHA describes a scissor lift raised about forty feet in gusts over fifty that blew over. The fix is simple: check the forecast and the gusts, and come down before the rating.',
        sb: { visual: 'Two stat tiles.', search: 'anemometer construction wind', build: 'Rise: Statement block or two-column text.' } },

      { type: 'sequence', id: 'm4-seq-setup', title: 'Setting up on the lot',
        prompt: 'Put Nina\'s setup in the order it should happen.',
        items: [
          'Walk the travel path and the setup spot: ground, fill, holes, curbs',
          'Check the slope against the decal rating',
          'Place mats or cribbing where the ground needs it',
          'Look up: power lines, canopy steel, brackets in the swing',
          'Set cones and tape for the exclusion zone',
          'Park, set the brakes and chock the wheels on the incline',
          'Function-test ground and platform controls, then go up'
        ],
        fb: 'Ground and slope first, because they decide whether you set up there at all. Overhead before the boom moves. The exclusion zone before anyone\'s up. Controls tested before every use.',
        narration: 'Put Nina\'s setup in order. Then check it.',
        sb: { visual: 'Seven step cards, shuffled.', search: 'n/a', build: 'Storyline: drag-and-drop sequence (7 items), Submit; correct/incorrect layers with fb text.' } },

      { type: 'video', media: 'vid_m4', caption: 'Ground conditions, slopes and wind for MEWPs.',
        watchFor: 'Watch for how the operator checks the ground and the wind before the platform leaves the ground.',
        narration: 'Watch for how the operator checks the ground and the wind before the platform leaves the ground.' }
    ]},

    /* ------------------------------------------------------------------ */
    { id: 'm4-l4', title: 'Run the assessment with Nina', minutes: 10, blocks: [
      { type: 'text', heading: 'You run this one',
        body: 'Seven calls, ground to rescue. Each one is a line on the risk assessment form. Marco wants glass moving by eight.',
        narration: 'You run this one. Seven calls, from the ground to the rescue plan. Each one is a line on the risk assessment form. And Marco wants glass moving by eight.' },

      { type: 'scenario', id: 'm4-wra', title: 'Workplace risk assessment: the north corner',
        intro: 'North lot, 7:10 a.m. Nina\'s 60-ft telescopic boom, a 280-lb glass unit, the third-floor corner.',
        start: 'n1',
        narration: 'North lot, seven ten. Nina\'s sixty-foot telescopic boom, a two hundred eighty pound glass unit, and the third-floor corner.',
        sb: { visual: 'Storyline scene: north lot backdrop (scene-northlot.svg, cropped); character avatars per node; form icon fills in one line per decision.', search: 'boom lift glazing curtain wall; anemometer; traffic cones', build: 'Storyline: branching, one slide per node, choice buttons → feedback layer → next. True/false variables per form line (M4_Ground, M4_Slope, M4_Line, M4_Overhead, M4_Load, M4_Wind, M4_Zone, M4_Rescue); ending chosen by the last choice, with a summary layer showing which lines were filled. Replay button.' },
        nodes: {
          n1: { speaker: 'nina',
            text: 'The fill strip by the new curb is closest to the corner. Your heel sinks two inches in it. The paved lot is firm and slopes about 4° toward River Road. Nina\'s boom decal says 5° maximum.',
            choices: [
              { text: 'Paved lot. Check the slope indicator reads inside 5° where she parks, brakes set, chocks in.', next: 'n2', tone: 'good',
                fb: 'Firm ground, within the rating, brakes and chocks. That\'s line one and two on the form.', cite: '1926.453(b)(2)(vii)' },
              { text: 'Fill strip, with plywood under the tires.', next: 'n1b', tone: 'bad',
                fb: 'Plywood isn\'t rated cribbing, and wet fill at a curb edge can slump under one wheel.', cite: 'ANSI/SAIA A92.22' },
              { text: 'Paved lot, set across the slope so she\'s closer. The tilt alarm will tell her if it\'s too much.', next: 'n1c', tone: 'bad',
                fb: 'You\'d be using the alarm as a level. It sounds when you\'re already past the limit.' }
            ] },
          n1b: { speaker: 'owen',
            text: 'Owen, dropping off a second lift, looks at the plywood and shakes his head. "That fill\'s still moving. With the boom out over that wheel, you\'re one soft spot from a rollover."',
            choices: [
              { text: 'Move to the paved lot, inside the slope rating, brakes set, chocks in.', next: 'n2', tone: 'ok',
                fb: 'Good recovery. Owen knows these machines. Ask before you guess.', cite: '1926.453(b)(2)(vii)' }
            ] },
          n1c: { speaker: 'nina',
            text: 'The first swing toward the corner and the amber beacon starts flashing. Nina stops everything. "That\'s the tilt alarm. We\'re out of level."',
            choices: [
              { text: 'Bring it in, stow, and reset on the paved lot within the rating. Then chock it.', next: 'n2', tone: 'ok',
                fb: 'Right fix, late. Measure before you set up, not when the platform\'s out.', cite: 'Manufacturer slope rating' }
            ] },
          n2: { speaker: 'vic',
            text: 'Vic walks over. "That\'s 13.2 kV on River Road. From where you\'re parked, a full swing west puts the tip about six feet from it."',
            choices: [
              { text: 'Mark a no-swing limit on that side, put a spotter on the line whose only job is the line, and plan every position at 10 ft or more. If the corner needs closer, call the utility.', next: 'n3', tone: 'good',
                fb: 'Every part of the machine and the load stays at least 10 feet from a line up to 50 kV. The spotter has one job.', cite: '1926.416(a)(1); OSHA Aerial Lifts fact sheet' },
              { text: 'Put a spotter on it. He can watch the line and the glass.', next: 'n3', tone: 'ok',
                fb: 'A spotter helps, but not one splitting his eyes between the glass and the line. Set the limit too.', cite: '1926.416(a)(1)' },
              { text: 'Tell Nina\'s operator to be careful on the west side.', next: 'n2b', tone: 'bad',
                fb: '"Be careful" isn\'t a control. Nobody can judge six feet from forty feet away.' }
            ] },
          n2b: { speaker: 'vic',
            text: 'Vic doesn\'t smile. "Thirteen thousand volts doesn\'t care how careful he is. It can arc before he touches it."',
            choices: [
              { text: 'Mark the limit, dedicated spotter, 10 ft or more at every position, utility if closer.', next: 'n3', tone: 'ok',
                fb: 'Now it\'s a control. Write it on the form: voltage, distance, spotter\'s name.', cite: '1926.416(a)(1), (a)(3)' }
            ] },
          n3: { speaker: 'nina',
            text: 'Above the third-floor corner, curtain-wall brackets stick out from the slab edge, and the roof steel is right over that.',
            choices: [
              { text: 'Come up beside the opening, not under the brackets. Look up before every function, go slow near steel, hands inside the rails.', next: 'n4', tone: 'good',
                fb: 'You just planned out a crush point. That\'s the overhead line on the form.', cite: 'ANSI/SAIA A92.22 (entrapment)' },
              { text: 'Raise straight up and stop when you get close.', next: 'n4', tone: 'bad',
                fb: '"Close" is where people get pinned between the rail and the steel. Plan the approach so you never come up under it.' }
            ] },
          n4: { speaker: 'nina',
            text: 'Two glaziers with gear, about 400 lb, plus the 280-lb unit and the cup lifter. The decal says 500 lb unrestricted.',
            choices: [
              { text: 'That\'s well over 500. Send the unit up on the glass handler, or one glazier and the unit, after you weigh it out.', next: 'n5', tone: 'good',
                fb: 'People plus tools plus materials, checked against the decal before anyone goes up.', cite: '1926.453(b)(2)(vi)' },
              { text: 'Go. The overload sensor will stop it if it\'s too heavy.', next: 'n5', tone: 'bad',
                fb: 'The sensor is a backstop, and older machines don\'t have one. You don\'t plan to exceed the rating.', cite: '1926.453(b)(2)(vi)' }
            ] },
          n5: { speaker: 'marco',
            text: 'Forecast: 15 mph this morning, gusts near 30 this afternoon. The decal: rated wind 28 mph. Marco: "We\'re fine till lunch, right?"',
            choices: [
              { text: 'Anemometer on the platform. Glass comes down well before gusts reach 28 or the unit gets hard to hold. Recheck at 11.', next: 'n6', tone: 'good',
                fb: 'A stop trigger everyone knows ahead of time beats an argument at 40 feet.', cite: 'Manufacturer rated wind speed' },
              { text: 'Feels calm at the truck. Go until it feels windy.', next: 'n6', tone: 'bad',
                fb: 'Wind at 40 feet is stronger than at the truck, and the glass is a sail.' }
            ] },
          n6: { speaker: 'tasha',
            text: 'Last two lines. Glass deliveries come through the north gate at ten. And if the platform quits with two people at the third floor, who gets them down?',
            choices: [
              { text: 'Cones and tape around the swing, trucks routed east with a spotter. Ray on the ground controls; he knows emergency lowering on this model; the plan is in the cab.', next: 'endGood', tone: 'good',
                fb: 'Exclusion zone plus a named, trained ground person and a plan on the machine.', cite: 'ANSI/SAIA A92.22 (rescue plan)' },
              { text: 'Cones around the base. Rescue? We\'ll call 911.', next: 'endOk', tone: 'ok',
                fb: 'The zone is right. 911 is a phone call, not a rescue plan.', cite: 'ANSI/SAIA A92.22 (rescue plan)' },
              { text: 'Trucks can roll under if they\'re quick. We\'ll figure out rescue if we need it.', next: 'endBad', tone: 'bad',
                fb: 'Nobody under a working boom, and the rescue plan is set before anyone goes up.' }
            ] },
          endGood: { end: true, outcome: 'good', title: 'Glass moving at 8:15',
            text: 'Fifteen minutes on the ground, one form, signed. Nina\'s first unit is in by nine. When the gusts came at 1:30, everyone already knew to come down.',
            cite: 'ANSI/SAIA A92.22' },
          endOk: { end: true, outcome: 'ok', title: 'Moving, with a hole in the plan',
            text: 'The setup is solid and the zone is up. But nobody named who runs the ground controls. If the platform stalls at 40 feet, you\'ll be making the rescue plan while two people wait.',
            cite: 'ANSI/SAIA A92.22 (rescue plan)' },
          endBad: { end: true, outcome: 'bad', title: 'A delivery truck under the boom',
            text: 'At 10:05 a flatbed clips the cone you didn\'t set and stops under the platform. Nobody\'s hurt. The glass is cracked, Marco\'s lost a day, and you still don\'t have a rescue plan.',
            cite: 'ANSI/SAIA A92.22' }
        } },

      { type: 'dialogue', title: 'The right argument',
        lines: [
          { speaker: 'marco', text: 'Fifteen minutes for a form. Every morning?' },
          { speaker: 'tasha', text: 'Every setup, and again when the weather turns. It\'s the cheapest fifteen minutes on the job.' },
          { speaker: 'marco', text: 'Cheaper than a boom on its side in the lot, I\'ll give you that.' }
        ],
        narration: 'Fifteen minutes for a form. Every morning? Every setup, and again when the weather turns. It\'s the cheapest fifteen minutes on the job. Cheaper than a boom on its side in the lot, I\'ll give you that.',
        sb: { visual: 'Dialogue: Marco and Tasha avatars.', search: 'superintendent construction', build: 'Storyline dialogue slide, click to advance.' } },

      { type: 'download', title: 'Workplace risk assessment form', file: 'jobaids/workplace-risk-assessment.html', pdf: 'jobaids/pdf/workplace-risk-assessment.pdf',
        desc: 'Fill it in at the spot, before the lift goes up: ground, slope, overhead, power lines, wind, traffic, other trades, fall protection and rescue. Page two is Nina\'s filled-in north-lot example.',
        sb: { build: 'Rise: attachment in a text block or Button linking to the PDF in the LMS package.' } },

      { type: 'reflect', id: 'm4-reflect', prompt: 'Which line on that form gets skipped most on your jobs, and what would it take to make it stick?',
        placeholder: 'For me it\'s…',
        narration: 'Which line on that form gets skipped most on your jobs? And what would it take to make it stick?' },

      { type: 'callout', variant: 'monday', title: 'Monday',
        body: 'Before the first lift goes up, walk the spot with the operator and fill in the risk assessment form together. Name the ground-control person out loud. Keep the form on the machine.',
        narration: 'Monday. Before the first lift goes up, walk the spot with the operator and fill in the risk assessment form together. Name the ground-control person out loud. Keep the form on the machine.' }
    ]}
  ],

  kc: { title: 'Knowledge check: planning the lift', questions: [
    { id: 'm4-kc1', question: 'When is the workplace risk assessment done?', options: [
      { text: 'Before the MEWP is used, and again when conditions change', correct: true, fb: 'Right. Ground, weather and the work change during the day.' },
      { text: 'Once at the start of the project', correct: false, fb: 'The site changes every day. One assessment can\'t cover rain, wind and new trades.' },
      { text: 'After an incident', correct: false, fb: 'Then it\'s an investigation. The assessment comes first.' }],
      explain: 'A qualified person assesses the workplace before the MEWP is used and the controls follow from it. Re-check when conditions change.', cite: 'ANSI/SAIA A92.22' },
    { id: 'm4-kc2', question: 'A boom lift has to work near a 13.2 kV distribution line. What is the minimum distance to keep every part of the machine and load from the line?', options: [
      { text: '10 feet', correct: true, fb: 'Right. At least 10 feet for lines up to 50 kV, more above that.' },
      { text: '6 feet', correct: false, fb: 'Too close. 10 feet is the minimum for lines up to 50 kV.' },
      { text: '3 feet, if a spotter is watching', correct: false, fb: 'A spotter doesn\'t shrink the distance.' }],
      explain: 'Treat lines as energized. Stay at least 10 ft from lines up to 50 kV unless the utility de-energizes and grounds them or they are effectively guarded.', cite: '1926.416(a)(1); OSHA Aerial Lifts fact sheet' },
    { id: 'm4-kc3', question: 'Nina\'s boom is parked on a slight incline. What does the aerial lift rule require before she goes up?', options: [
      { text: 'Brakes set, and wheel chocks installed if they can be safely placed', correct: true, fb: 'Right. Brakes always; chocks on an incline.' },
      { text: 'Nothing, if the tilt alarm is quiet', correct: false, fb: 'The alarm doesn\'t replace brakes and chocks.' },
      { text: 'A spotter at each wheel', correct: false, fb: 'Spotters help with traffic and lines; the rule calls for brakes and chocks.' }],
      explain: 'Brakes set; outriggers (when used) on pads or a solid surface; wheel chocks on an incline when they can be safely installed.', cite: '1926.453(b)(2)(vii)' },
    { id: 'm4-kc4', question: 'The wind at the truck is light, but the flag on the roof stands straight out. Nina has a glass unit on the platform. What\'s the right move?', options: [
      { text: 'Measure wind at platform height and come down before gusts reach the rated wind speed; sooner with glass', correct: true, fb: 'Right. Measure where the platform is, and remember the glass is a sail.' },
      { text: 'Keep working; it\'s calm at ground level', correct: false, fb: 'Wind at roof height is usually stronger than at the truck.' },
      { text: 'Lower the platform halfway and keep setting glass', correct: false, fb: 'Halfway doesn\'t fix a gust over the rating, and the glass still catches it.' }],
      explain: 'Follow the manufacturer\'s rated wind speed (outdoor-rated MEWPs are typically 28 mph; indoor-only units 0) and account for materials that catch wind.', cite: 'Manufacturer rated wind speed; OSHA Hazard Alert 3842' }
  ]}
});
