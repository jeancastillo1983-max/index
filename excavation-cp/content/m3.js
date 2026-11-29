/* ==========================================================================
   Module 3 — Before the bucket: utilities, traffic and the street (35 min)
   Voice: Tasha (newly designated excavation competent person), first person.
   Facts: docs/excavation-cp/BUILD-SPEC.md §7 (1926.651(a), (b), (d), (i)).
   ========================================================================== */
COURSE.addModule({
  id: 'm3', num: 3, title: 'Before the bucket: utilities, traffic and the street', minutes: 35,
  build: 'Rise + Storyline',
  tagline: 'The marks on the pavement are a guess. Your job is to turn them into a fact.',
  hero: 'img_m3_hero',
  objectives: [
    'Confirm utility locates before opening an excavation: ticket called in, every utility responded, marks current and readable.',
    'Determine the exact location of a line by safe and acceptable means (hand digging, vacuum excavation) before machine digging nearby, and protect or support it once exposed.',
    'Plan street work: high-visibility garments in traffic, no undermined pavement or structures without support, surface encumbrances removed or supported.'
  ],
  citations: ['1926.651(a)', '1926.651(b)(1)–(4)', '1926.651(d)', '1926.651(i)(1)–(3)', 'APWA uniform color code', 'State one-call (811) law'],
  jobAids: [{ title: 'Utility locate checklist', file: 'jobaids/utility-locate-checklist.html', pdf: 'jobaids/pdf/utility-locate-checklist.pdf',
              desc: 'Ticket, responses, marks, tolerance zone, exposing and supporting lines, and what to do if you hit one.' }],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: 'm3-l1', title: '811 and the locate ticket', minutes: 12, blocks: [
      { type: 'hero', kicker: 'Module 3 · Before the bucket', title: 'Utilities, traffic and the street',
        text: `Saturday is the tie-in under Riverside Avenue. Eleven feet down, a city main, one weekend of lane closure. Everything that goes wrong out there starts before the first bucket.`,
        media: 'img_m3_hero',
        narration: `Module three. Saturday is the tie-in under Riverside Avenue. Eleven feet down to a city main, and one weekend of lane closure. Almost everything that goes wrong out there starts before the first bucket of dirt comes out.`,
        sb: { visual: 'Street work photo: excavator in a lane closure, cones, crew in hi-vis.', search: 'street excavation lane closure excavator workers hi-vis', build: 'Rise banner block.' } },

      { type: 'poll', id: 'm3-poll-ticket',
        question: `Be honest. On your last three digs, did you personally look at the locate ticket and check every utility had responded?`,
        options: [
          { label: 'Every time', pct: 22 },
          { label: 'Sometimes', pct: 34 },
          { label: 'I trusted the paint', pct: 31 },
          { label: 'Somebody else handles that', pct: 13 }
        ],
        note: `Scripted peer results for this course. Paint on the ground tells you somebody came out. It doesn't tell you everybody did.`,
        narration: `Pick the answer that's true, not the one that sounds good. Nobody sees it but you.`,
        sb: { visual: 'Four large tap targets; bars animate after choice.', search: 'utility locate paint marks', build: 'Storyline freeform pick-one, no scoring; results layer with static bars (22/34/31/13).' } },

      { type: 'quote', speaker: 'tasha', mood: 'serious',
        text: `My first week as competent person, I walked up to a trench where the yellow marks stopped at the curb. Gas company had marked their service. The main in the street? Nobody had looked at the ticket.`,
        narration: `My first week as competent person, I walked up to a trench where the yellow marks stopped at the curb. The gas company had marked their service. The main out in the street? Nobody had looked at the ticket.` },

      { type: 'process', title: 'The locate, step by step',
        steps: [
          { title: 'Call or click 811 first', body: `Before you open the ground, the estimated location of every underground line has to be known. That starts with a ticket. Mark the dig area in white so locators know where you mean.` },
          { title: 'Wait your state\'s wait time', body: `Your state's one-call law sets how long utilities get to respond. Federal OSHA says contact them within the established local response times.` },
          { title: 'Check every response', body: `Look at the ticket status, not just the paint. Every utility listed should show marked, clear, or a note. A missing response means you don't know yet.` },
          { title: 'Read the marks', body: `Color tells you what, paint and flags tell you where-ish, and offsets or notes tell you what's odd. Faded or washed out? Ask for a remark.` },
          { title: 'Plan the tolerance zone', body: `Your state sets a tolerance zone on each side of the marks, often 18 to 24 inches. Inside it, no machine digging until the line is exposed.` }
        ],
        narration: `Here's the locate, step by step. Ticket first, with the dig area marked in white. Wait your state's wait time. Then check that every utility on the ticket actually responded. Read the marks, and plan your tolerance zone before the machine shows up.`,
        sb: { visual: 'Five step cards with icons: phone, clock, checklist, paint can, ruler.', search: 'call before you dig 811 utility marking', build: 'Rise Process block, 5 steps.' } },

      { type: 'callout', variant: 'receipt', title: 'The receipt', cite: '1926.651(b)(1)–(2)',
        body: `Before you open an excavation, find the estimated location of underground installations. Contact the utilities within established local response times. If they can't respond within 24 hours (unless your state allows longer), or can't find the exact location, you may proceed only with caution, using detection equipment or other acceptable means.`,
        narration: `Here's the receipt. Before you open an excavation, find the estimated location of every underground line, and contact the utilities within the local response times. If they can't respond in twenty-four hours, or can't find the exact location, you can proceed only with caution and with detection equipment or other acceptable means.` },

      { type: 'table', title: 'Paint colors: what the marks mean',
        headers: ['Color', 'What\'s under there'],
        rows: [
          ['Red', 'Electric power lines, cables, conduit'],
          ['Yellow', 'Gas, oil, steam, petroleum'],
          ['Orange', 'Communications, alarm, signal lines, cable TV'],
          ['Blue', 'Potable water'],
          ['Green', 'Sewers and drain lines'],
          ['Purple', 'Reclaimed water, irrigation, slurry'],
          ['Pink', 'Temporary survey markings'],
          ['White', 'Proposed excavation (you mark this)']
        ],
        note: 'APWA uniform color code, used by 811 centers nationwide.',
        narration: `The colors are the same everywhere. Red is electric. Yellow is gas, oil and steam. Orange is communications. Blue is drinking water. Green is sewer and drain. Purple is reclaimed water. Pink is survey. And white is you: the proposed dig.`,
        sb: { visual: 'Table with a color swatch in each row.', search: 'utility marking color code paint flags', build: 'Rise table or labeled graphic with colored swatches.' } },

      { type: 'image', media: 'img_utility_marks', size: 'wide', caption: 'Paint and flags are an estimate. The line can be off the mark, deeper or shallower than you think.' },

      { type: 'labeled', src: 'assets/art/m3-street-section.svg',
        alt: 'Cross-section under Riverside Avenue: orange communications and red electric conduits near the surface, a yellow gas line with a hatched tolerance zone, a blue water main, a green sanitary main 11 feet down, groundwater about 9 feet, and the proposed trench outlined in white.',
        markers: [
          { x: 35.6, y: 41, title: 'Gas main and its tolerance zone', body: `The hatched box is the tolerance zone. Inside it the bucket stops. The line gets found by hand or by vacuum.` },
          { x: 21.6, y: 33.3, title: 'Communications', body: `Shallow, cheap to replace, expensive to explain. Fiber cuts shut down whole blocks.` },
          { x: 72.8, y: 36.9, title: 'Electric duct bank', body: `Contact can kill through the bucket and the ground around the machine. Treat it like live wire, because it is.` },
          { x: 65, y: 50, title: 'Water main', body: `A break floods the trench and washes out the walls you're counting on.` },
          { x: 50, y: 82, title: 'Sanitary main, 11 ft', body: `Where we tie in. A live sewer: think about the air before anyone goes down (Module 4).` },
          { x: 92, y: 72, title: 'Groundwater, about 9 ft', body: `Water in the bottom changes the soil and the plan. Module 5 covers why.` },
          { x: 50, y: 45, title: 'Our trench', body: `Eleven feet deep, in old fill and sand, under traffic. Every line it crosses has to be exposed, protected and supported.` }
        ],
        caption: 'Tap each marker. This is what the paint on Riverside Avenue is pointing at.',
        narration: `Tap through the street. The gas main and its tolerance zone. The communications and electric lines up shallow. The water main. The sanitary main eleven feet down, where we tie in. Groundwater at about nine feet. And our trench, crossing all of it.`,
        sb: { visual: 'Custom SVG cross-section assets/art/m3-street-section.svg with 7 markers.', search: 'underground utilities cross section street', build: 'Rise Labeled Graphic, 7 markers.' } },

      { type: 'callout', variant: 'field-check', title: 'Field check', input: true,
        body: `Pull up the ticket for the next dig you've got. Which utilities are listed? Has every one responded? Write down any that haven't.`,
        narration: `Pull up the ticket for your next dig. Which utilities are listed, and has every one of them responded? Write down any that haven't.` },

      { type: 'continue', label: 'Continue to lesson 2' }
    ]},

    /* ------------------------------------------------------------------ */
    { id: 'm3-l2', title: 'Exposing a line safely', minutes: 12, blocks: [
      { type: 'text', heading: 'Decide first: Saturday, 7:20 a.m.',
        body: `Wes has the lane closed and the saw cut done. Rain overnight washed half the yellow paint off the asphalt. The gas main runs right across our trench line. Make the call.`,
        narration: `Saturday, seven twenty. Wes has the lane closed and the saw cut done. Overnight rain washed half the yellow paint off the asphalt, and the gas main runs right across our trench. Make the call.` },

      { type: 'scenario', id: 'm3-gasline', title: 'The faded yellow line',
        intro: `Riverside Avenue tie-in. The gas main crosses the trench line about 3 ft down, according to the ticket. The marks are faded.`,
        start: 'wes',
        nodes: {
          wes: { speaker: 'wes', text: `"Paint's mostly gone but I know right where that gas is. Saw it on the ticket. I'll feather the bucket and take it slow."`,
            choices: [
              { text: 'Stop machine digging inside the tolerance zone. Find the line by hand or vacuum first.', next: 'marco', tone: 'good', fb: 'The exact location gets found by safe means before the bucket gets close.', cite: '1926.651(b)(3)' },
              { text: 'Let him dig slowly with a spotter watching for the line.', next: 'end_spotter', tone: 'ok', fb: 'A spotter sees the line after the bucket finds it.' },
              { text: 'The ticket shows where it is. Go ahead and dig.', next: 'end_strike', tone: 'bad', fb: 'The ticket is an estimate, and the marks you were relying on are gone.' }
            ] },
          marco: { speaker: 'marco', text: `"If you call for a remark we lose half the morning. The city gives us this lane for one weekend, Tasha."`,
            choices: [
              { text: 'Request the remark, and meanwhile pothole the gas main with the vac truck so we know exactly where it is.', next: 'end_good', tone: 'good', fb: 'Both at once: the remark covers you, the pothole gets you digging.', cite: '1926.651(b)(2)–(3)' },
              { text: 'Start digging the end of the trench that\'s nowhere near the marks while we wait.', next: 'end_partial', tone: 'ok', fb: 'Reasonable, but it only buys time. The line still has to be found.' },
              { text: 'Okay. Wes, take it slow and watch for yellow.', next: 'end_strike', tone: 'bad', fb: 'You had the right call and handed it back to the bucket.' }
            ] },
          end_good: { end: true, outcome: 'good', title: 'Found it, 14 inches off the mark',
            text: `The vac truck finds the main 14 inches east of where the old paint was, and shallower than the ticket said. Nina's crew supports it with a strap to a beam across the trench. The bucket never touches it. You lose 40 minutes, not the weekend.`,
            cite: '1926.651(b)(3)–(4)' },
          end_partial: { end: true, outcome: 'ok', title: 'Time bought, problem kept',
            text: `The crew gets 20 feet of trench open at the far end. Then they hit the zone and stop anyway. You still need the exact location. You've just moved the decision to 10 a.m., when everyone's more tired and more behind.`,
            cite: '1926.651(b)(3)' },
          end_spotter: { end: true, outcome: 'bad', title: 'The spotter saw it second',
            text: `The bucket teeth catch the coating and dent the pipe. No leak, but the gas company shuts the block down for inspection. Three hours gone, and the lane permit clock kept running. A spotter isn't a way to find a line. Hand tools and vacuum are.`,
            cite: '1926.651(b)(3)' },
          end_strike: { end: true, outcome: 'bad', title: 'Gas in the street',
            text: `The main was 14 inches off the old mark. The bucket hooks it. Gas blowing, everybody out and upwind, engines off, 911 and the gas company called. Nobody's hurt. The street's closed till evening and the permit window is gone.`,
            cite: '1926.651(b)(3)–(4)' }
        },
        narration: `The gas main crosses our trench, and the marks are faded. Wes says he knows where it is. Make the call.`,
        sb: { visual: 'Riverside Ave lane closure; Wes in the cab, faded yellow paint on asphalt; Marco on the curb.', search: 'excavator street utility marking gas line', build: 'Storyline branching: 2 decision slides, 4 end slides; outcome banner color by tone; replay resets to first node.' } },

      { type: 'sequence', id: 'm3-expose', title: 'Exposing the gas main',
        prompt: `Put the steps in order, from the moment the machine reaches the tolerance zone.`,
        items: [
          `Stop machine digging at the edge of the tolerance zone`,
          `Confirm the marks against the ticket; request a remark if they're unclear`,
          `Expose the line by hand digging or vacuum excavation until you can see it`,
          `Mark the exposed line's real position and depth so the operator can see it`,
          `Support or protect the exposed line so it can't sag, get hit or get stepped on`,
          `Resume machine digging, keeping the bucket clear of the exposed line`
        ],
        fb: `Stop, confirm, expose by safe means, mark, support, then dig. The bucket is the last tool that gets near a line, not the first. <cite>1926.651(b)(3)–(4)</cite>`,
        narration: `Put the steps in order, starting from the moment the machine reaches the tolerance zone.`,
        sb: { visual: 'Six step cards with drag handles over a faded street section.', search: 'vacuum excavation utility potholing', build: 'Storyline sequence drag-and-drop (6 items), 2 attempts, feedback layer shows correct order.' } },

      { type: 'image', media: 'img_vacuum_excavation', size: 'inline', caption: 'Vacuum excavation: the safest way to find a line without hitting it.' },

      { type: 'cards', title: 'Myth or field truth?', mode: 'myth',
        cards: [
          { front: `"The locator's mark is right on top of the line."`, back: `The mark is an estimate. Lines drift, bend and sit deeper or shallower than you think. That's why the tolerance zone exists.`, verdict: 'myth', cite: '1926.651(b)(3)' },
          { front: `"Once it's exposed, the line is safe."`, back: `An exposed line can sag, crack under its own weight, or get hit by the next swing. Support it, protect it, and keep it visible.`, verdict: 'myth', cite: '1926.651(b)(4)' },
          { front: `"If I hit a gas line, evacuate first, then call."`, back: `Field truth. People out and upwind, no ignition sources, then 911 and the gas company. Never try to crimp or patch it yourself.`, verdict: 'truth' }
        ],
        narration: `Three things crews say about utilities. Flip each card and decide: myth, or field truth?`,
        sb: { visual: 'Three flip cards, myth/truth badge on the back.', build: 'Rise Flashcards block, 3 cards.' } },

      { type: 'callout', variant: 'warning', title: 'If you hit a line',
        body: `Gas: stop, everyone out and upwind, engines off, no sparks, call 911 and the utility. Electric: operator stays in the cab unless there's fire; everyone else keeps clear of the machine. Report every nick, even a scraped coating.`,
        narration: `If you hit a line. Gas: stop, everyone out and upwind, engines off, call nine one one and the utility. Electric: the operator stays in the cab unless there's a fire, and everyone else stays clear of the machine. Report every nick, even a scraped coating.` },

      { type: 'continue' }
    ]},

    /* ------------------------------------------------------------------ */
    { id: 'm3-l3', title: 'The street: traffic, pavement, neighbors', minutes: 11, blocks: [
      { type: 'dialogue', title: 'At the curb, 6:45 a.m.',
        lines: [
          { speaker: 'nina', text: `Saw cut's at 12 feet wide. We're going 11 deep. The asphalt's going to hang over the edge once we're down.` },
          { speaker: 'tasha', text: `Then we cut it back or support it. Nobody works under an asphalt shelf.` },
          { speaker: 'nina', text: `And Dee's flagging in a gray hoodie.` },
          { speaker: 'tasha', text: `Not in that lane she isn't. Vest on before she steps off the curb.` }
        ],
        narration: `Saw cut's at twelve feet wide. We're going eleven deep. The asphalt's going to hang over the edge once we're down. Then we cut it back or support it. Nobody works under an asphalt shelf. And Dee's flagging in a gray hoodie. Not in that lane she isn't. Vest on before she steps off the curb.`,
        sb: { visual: 'Nina and Tasha at the curb, saw-cut lines on asphalt, cones.', search: 'construction workers street pavement saw cut', build: 'Storyline dialogue slide, click to advance.' } },

      { type: 'sort', id: 'm3-street', title: 'Street work: what fixes it?',
        prompt: `Each of these is on Riverside Avenue Saturday morning. Tap an item, then tap the fix that fits.`,
        buckets: [
          { id: 'traffic', label: 'Traffic control and hi-vis', hint: 'People exposed to cars' },
          { id: 'support', label: 'Support or remove it', hint: 'Pavement, structures, encumbrances' },
          { id: 'utility', label: 'Expose, support, protect', hint: 'Underground lines' }
        ],
        items: [
          { text: 'Dee flagging the lane closure in a gray hoodie', bucket: 'traffic', fb: 'Anyone exposed to public traffic wears a warning vest or other high-visibility garment. <cite>1926.651(d)</cite>' },
          { text: 'Asphalt slab overhanging the trench edge after the walls ravel', bucket: 'support', fb: 'Pavement can\'t be undermined unless it\'s supported. Cut it back or support it. <cite>1926.651(i)(3)</cite>' },
          { text: 'Utility pole guy wire anchored 4 ft from the trench line', bucket: 'support', fb: 'A surface encumbrance that creates a hazard gets removed or supported before you dig. <cite>1926.651(a)</cite>' },
          { text: 'Storefront wall footing 6 ft from the cut, trench going deeper than the footing', bucket: 'support', fb: 'Shoring, bracing or underpinning, or an engineer\'s OK, before you dig below the footing. <cite>1926.651(i)(1)–(2)</cite>' },
          { text: 'Water service crossing the trench, now hanging in the air', bucket: 'utility', fb: 'Exposed lines are protected, supported or removed while the trench is open. <cite>1926.651(b)(4)</cite>' },
          { text: 'Pipe layer stepping into the live lane to grab a fitting off the truck', bucket: 'traffic', fb: 'Keep the work inside the closure, with a vest on. Move the truck, not the person. <cite>1926.651(d)</cite>' },
          { text: 'Fiber duct found 10 inches off its mark', bucket: 'utility', fb: 'Mark its real position, protect it, and tell the operator. <cite>1926.651(b)(3)–(4)</cite>' }
        ],
        narration: `Each of these is on Riverside Avenue Saturday morning. Tap an item, then tap the fix that fits.`,
        sb: { visual: 'Seven text cards, three bucket targets with icons: cone, shoring post, pipe.', build: 'Storyline drag-and-drop; per-item feedback; Rise alt: Sorting activity.' } },

      { type: 'image', media: 'img_street_work', size: 'wide', caption: 'In the street, the hazards come from above, beside and below the trench.' },

      { type: 'accordion', title: 'Before the saw cut: the street checklist',
        items: [
          { title: 'Traffic', body: `Lane closure set up to the permit. Everyone in the road in a vest. Trucks loaded inside the closure. <cite>1926.651(d)</cite>` },
          { title: 'Pavement and sidewalks', body: `Cut wider than the trench will open, or plan to support the edges. Nobody under an overhang. <cite>1926.651(i)(3)</cite>` },
          { title: 'Buildings, walls, poles', body: `Anything close enough to lean in gets supported, or an engineer says it's far enough. <cite>1926.651(a); (i)</cite>` },
          { title: 'Utilities', body: `Ticket current, every response in, marks readable, vac truck lined up for the crossings. <cite>1926.651(b)</cite>` }
        ],
        narration: `Before the saw cut, walk four things. Traffic. Pavement and sidewalks. Anything nearby that could lean in: buildings, walls, poles. And the utilities.`,
        sb: { build: 'Rise accordion, 4 items.' } },

      { type: 'video', media: 'vid_m3', caption: 'Locating utilities before you dig.',
        watchFor: `Watch for the step crews skip most: checking that every utility on the ticket actually responded.`,
        narration: `Watch for the step crews skip most: checking that every utility on the ticket actually responded.`,
        sb: { visual: 'Embedded YouTube video with poster.', search: 'n/a (web video)', build: 'Rise Multimedia > Embed; Storyline Web Object.' } },

      { type: 'download', title: 'Utility locate checklist', file: 'jobaids/utility-locate-checklist.html', pdf: 'jobaids/pdf/utility-locate-checklist.pdf',
        desc: 'Ticket and responses, marks and colors, tolerance zone, exposing and supporting lines, and the line-strike response. One page.',
        sb: { build: 'Rise attachment / button linking to the PDF.' } },

      { type: 'callout', variant: 'monday', title: 'Monday',
        body: `Before your next dig, open the ticket yourself. Check every utility's response, walk the marks, and line up how you'll expose each crossing. If anything's missing, the bucket waits.`,
        narration: `Monday. Before your next dig, open the ticket yourself. Check every utility's response, walk the marks, and plan how you'll expose each crossing. If anything is missing, the bucket waits.` }
    ]}
  ],

  kc: { title: 'Knowledge check: before the bucket', questions: [
    { id: 'm3-kc1', question: `The ticket shows the water and electric utilities marked, but the gas utility hasn't responded. Wes is ready to dig. What do you do?`, options: [
      { text: 'Hold the dig in that area until gas responds, or follow up and use detection equipment and safe exposure if they can\'t', correct: true, fb: 'Right. Missing response = unknown location.' },
      { text: 'Dig: no gas marks means no gas', correct: false, fb: 'No marks can mean nobody came out. Check the response, not the paint.' },
      { text: 'Dig carefully with a spotter', correct: false, fb: 'A spotter doesn\'t locate a line.' }],
      explain: 'Utilities are contacted and asked to locate before excavation; if they can\'t respond within 24 hours or can\'t locate, proceed only with caution and detection equipment.', cite: '1926.651(b)(2)' },
    { id: 'm3-kc2', question: `As the excavation approaches a marked line, how must its exact location be found?`, options: [
      { text: 'By safe and acceptable means, such as hand digging or vacuum excavation', correct: true, fb: 'Right.' },
      { text: 'By the operator feeling for it with the bucket', correct: false, fb: 'The bucket is how lines get hit.' },
      { text: 'By measuring from the paint mark', correct: false, fb: 'The mark is an estimate.' }],
      explain: 'Exact location is determined by safe and acceptable means as the excavation approaches the estimated location.', cite: '1926.651(b)(3)' },
    { id: 'm3-kc3', question: `What color marks a gas line?`, options: [
      { text: 'Yellow', correct: true, fb: 'Right: gas, oil, steam, petroleum.' },
      { text: 'Orange', correct: false, fb: 'Orange is communications.' },
      { text: 'Red', correct: false, fb: 'Red is electric.' }],
      explain: 'APWA uniform color code: yellow is gas, oil, steam and petroleum.', cite: 'APWA color code' },
    { id: 'm3-kc4', question: `Dee will flag the lane closure next to the trench. What does she need?`, options: [
      { text: 'A warning vest or other high-visibility garment', correct: true, fb: 'Right.' },
      { text: 'Nothing extra if cones are out', correct: false, fb: 'Cones don\'t make a person visible.' },
      { text: 'Only a hard hat', correct: false, fb: 'Anyone exposed to public traffic wears hi-vis.' }],
      explain: 'Employees exposed to public vehicular traffic wear warning vests or other high-visibility garments.', cite: '1926.651(d)' }
  ]}
});
