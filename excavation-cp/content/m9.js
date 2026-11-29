/* ==========================================================================
   Module 9 — Capstone: tie-in weekend on Riverside Avenue (20 min · Storyline)
   One scored branching shift, 10 decisions from the 6:30 huddle to the last pipe.
   A bad call opens a consequence node that makes the next call harder.
   Every choice carries score, area (m3–m8) and cite for the debrief scorecard.
   Max score: 100 (10 decisions × 10). Facts: docs/excavation-cp/BUILD-SPEC.md §7.
   ========================================================================== */
COURSE.addModule({
  id: 'm9', num: 9, title: 'Capstone: tie-in weekend on Riverside Avenue', minutes: 20,
  build: 'Storyline',
  tagline: 'One lane closure. One weekend. Ten calls.',
  hero: 'img_m9_hero',
  kc: false,
  objectives: [
    'Apply utility, soil, protective-system, egress, spoil, atmosphere, inspection, struck-by and stop-work decisions in one continuous scenario under schedule pressure.'
  ],
  citations: ['29 CFR 1926.650(b)', '29 CFR 1926.651(b), (c)(2), (d), (e), (f), (g)(1), (j)(2), (k)', '29 CFR 1926.652(a), (c)(2), (g)', '29 CFR 1926 Subpart P App. A, B, F'],
  jobAids: [{
    title: 'Field verification sign-off', file: 'jobaids/field-verification-signoff.html', pdf: 'jobaids/pdf/field-verification-signoff.pdf',
    desc: 'The eight tasks your safety manager watches you do on a live excavation before you are designated.'
  }],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: 'm9-l1', title: 'The shift', minutes: 14, blocks: [
      { type: 'hero', kicker: 'Module 9 · Capstone', title: 'Tie-in weekend on Riverside Avenue',
        text: 'Saturday. The city gave us one lane closure, this weekend only, to connect the sanitary lateral to the main 11 ft down. You\'re the competent person.',
        media: 'img_m9_hero',
        narration: 'This is it. Saturday on Riverside Avenue. The city gave us one lane closure, this weekend only, to tie the sanitary lateral into the main eleven feet down. Miss the window and the next one is six weeks out. You are the competent person. Nobody is going to tell you which module a question comes from.',
        sb: { visual: 'Wide photo: street utility work with a lane closure, trench box, excavator, crew in full PPE and hi-vis.', search: 'street sewer trench box lane closure', build: 'Rise: Banner; Storyline capstone block embedded below.' } },

      { type: 'text', heading: 'How this works',
        body: ['Ten calls. Each one is scored. A bad call doesn\'t end the shift; it makes the next call harder, just like a real day.',
               'At the end you get a scorecard with every decision, the reason, and the receipt.'],
        narration: 'Ten calls. Each one is scored. A bad call does not end the shift. It makes the next call harder, just like a real day. At the end you get a scorecard with every decision, the reason, and the citation behind it.' },

      { type: 'charintro', characters: ['tasha', 'ray', 'wes', 'nina', 'marco'] },

      { type: 'scenario', id: 'm9-capstone', title: 'Capstone: tie-in weekend', scored: true,
        intro: 'Saturday on Riverside Avenue. You are the competent person. Make the calls.',
        start: 'd1',
        narration: 'Six thirty Saturday. Cones are out, the lane is closed, Wes is warming up the excavator, and the crew is looking at you. Go.',
        sb: { visual: 'Reuses scenes: scene-street.svg (tie-in), scene-lateral-rain.svg (after the storm). Time-of-day chip on each decision; score hidden until debrief.', search: 'street utility trench; trench box; excavator loading dump truck', build: 'Storyline: one scene, ~14 slides. Number variable CapScore (+choice score). Text variables Area_m3..m8 for debrief. Consequence slides (d1x, d4x, d8x) reached only from ok/bad choices. Debrief slide lists each decision with score, area and citation.' },
        nodes: {
          d1: { speaker: 'wes', art: 'assets/art/scene-street.svg',
            text: '6:35 a.m. The 811 ticket is current, but the gas company hasn\'t posted a response, and the yellow paint across the lane is faded from a week of traffic. Wes: "Gas is right about there. I\'ll feel for it."',
            choices: [
              { text: 'Hold the machine. Call in for the gas locate, then pothole by hand or vacuum to find the exact line before Wes digs near it.', next: 'd2', tone: 'good', score: 10, area: 'm3', cite: '1926.651(b)(2); 1926.651(b)(3)',
                fb: 'Every utility responded, and the exact location found by safe means before the bucket gets close. Half an hour now saves the weekend.' },
              { text: 'Let Wes dig, but keep a spotter watching for the line.', next: 'd1x', tone: 'ok', score: 3, area: 'm3', cite: '1926.651(b)(3)',
                fb: 'A spotter can\'t see through dirt. Exact location comes from hand digging or vacuum excavation, not from watching the bucket.' },
              { text: 'Trust Wes. Twenty-two years, he can feel a gas line.', next: 'd1x', tone: 'bad', score: 0, area: 'm3', cite: '1926.651(b)(3)',
                fb: 'By the time a bucket "feels" a gas line, it has hit it.' }
            ] },
          d1x: { speaker: 'tasha', art: 'assets/art/scene-street.svg',
            text: '7:05 a.m. Wes\'s teeth catch a yellow coating 2 ft shallower than the paint showed. The line held. Everybody is staring at you.',
            choices: [
              { text: 'Stop digging, clear people back, call the gas company to check the coating, then expose the rest by hand.', next: 'd2', tone: 'ok', score: 5, area: 'm3', cite: '1926.651(b)(3); 1926.651(b)(4)',
                fb: 'Good recovery. Even a scraped coating gets checked by the owner. Pot-holing first would have avoided it.' },
              { text: 'It didn\'t leak. Keep going, just slower.', next: 'd2', tone: 'bad', score: 0, area: 'm3', cite: '1926.651(b)(4)',
                fb: 'Damaged coating corrodes and fails later. The owner checks it, and exposed lines are protected or supported.' }
            ] },

          d2: { speaker: 'ray', art: 'assets/art/scene-street.svg',
            text: '7:40 a.m. The cut shows 2 ft of asphalt and base, then dark old fill with brick bits, then wet sand near 9 ft. Buses run in the next lane. Ray: "Clay underneath. Call it Type A."',
            choices: [
              { text: 'Type C. Previously disturbed fill, traffic vibration, granular sand and water near the bottom. The weakest layer controls.', next: 'd3', tone: 'good', score: 10, area: 'm5', cite: '1926 Subpart P App. A (b), (c)',
                fb: 'Right. Disturbed and vibrated soil is never Type A, and wet sand is Type C. You\'d back it with a thumb test on a fresh clump.' },
              { text: 'Type B. The fill is old and packed hard.', next: 'd3', tone: 'ok', score: 3, area: 'm5', cite: '1926 Subpart P App. A (b)',
                fb: 'Packed hard isn\'t the test. Granular sand and seeping water near the bottom make this Type C.' },
              { text: 'Type A, like Ray says.', next: 'd3', tone: 'bad', score: 0, area: 'm5', cite: '1926 Subpart P App. A (b)',
                fb: 'No soil is Type A if it\'s previously disturbed or subject to vibration from heavy traffic.' }
            ] },

          d3: { speaker: 'marco', art: 'assets/art/scene-street.svg',
            text: '8:10 a.m. It\'s 11 ft to the main, Type C, a 4-ft-wide bottom. Marco: "What\'s fastest? Can we just lay it back?"',
            choices: [
              { text: 'Laying it back at 1½:1 needs about 37 ft at the top. The lane is 12 ft. We use the trench box, set per the maker\'s tabulated data as we dig.', next: 'd4', tone: 'good', score: 10, area: 'm6', cite: '1926.652(b)(1); 1926.652(c)(2)',
                fb: 'Right math, right system. 4 + 2 × 11 × 1.5 = 37 ft. A shield is the only option that fits the street.' },
              { text: 'Slope it at 1:1. That fits better.', next: 'd4', tone: 'bad', score: 0, area: 'm6', cite: 'App. B Table B-1',
                fb: '1:1 is Type B. Type C is 1½:1 maximum, and even 1:1 needs 26 ft at the top.' },
              { text: 'Dig first, set the box when we hit the main.', next: 'd4', tone: 'bad', score: 0, area: 'm6', cite: '1926.652(a)(1)',
                fb: 'At 5 ft and deeper the protection goes in as you dig. Nobody waits in an open hole for the box.' }
            ] },

          d4: { speaker: 'nina', art: 'assets/art/scene-street.svg',
            text: '8:45 a.m. Nina reads the data plate on the box the rental yard dropped: "Max depth 8 ft, Type C." The trench will be 11 ft. A 14-ft rated box is in the Upchurch yard, 40 minutes away.',
            choices: [
              { text: 'Send for the 14-ft box. Wes keeps the cut shallow and nobody goes in until it\'s set.', next: 'd5', tone: 'good', score: 10, area: 'm6', cite: '1926.652(c)(2); 1926.652(g)(1)(i)',
                fb: 'The tabulated data is the limit. A box rated for 8 ft can\'t take 11-ft loads.' },
              { text: 'Use it. Three feet over won\'t matter for a few hours.', next: 'd4x', tone: 'bad', score: 0, area: 'm6', cite: '1926.652(c)(2)',
                fb: 'Deviating from the maker\'s data takes their specific written approval. You don\'t have it.' },
              { text: 'Stack the soil higher around it to stiffen it.', next: 'd4x', tone: 'bad', score: 0, area: 'm6', cite: '1926.652(g)(1)(i)',
                fb: 'More soil load near the edge makes it worse, not better.' }
            ] },
          d4x: { speaker: 'tasha', art: 'assets/art/scene-street.svg',
            text: '10:15 a.m. Jordan stops by, reads the data plate, and looks at you. Nina is in the box.',
            choices: [
              { text: 'Get Nina out now, bring the right box, and own the mistake with Jordan.', next: 'd5', tone: 'ok', score: 5, area: 'm6', cite: '1926.651(k)(2)',
                fb: 'Right recovery. Owning it is part of the job. Read the plate before anyone goes in next time.' },
              { text: 'Tell Jordan it\'s close enough.', next: 'd5', tone: 'bad', score: 0, area: 'm6', cite: '1926.652(c)(2)',
                fb: 'Close enough isn\'t in the tabulated data.' }
            ] },

          d5: { speaker: 'nina', art: 'assets/art/scene-street.svg',
            text: '11:00 a.m. Two boxes in a line now, about 48 ft of trench. One ladder, at the street end. Nina is working the far end of the second box.',
            choices: [
              { text: 'Add a second ladder inside the far box so nobody is more than 25 ft from a way out, side rails 3 ft above the top.', next: 'd6', tone: 'good', score: 10, area: 'm4', cite: '1926.651(c)(2); 1926.1053(b)(1)',
                fb: 'Right. At 4 ft and deeper, no more than 25 ft of lateral travel to egress.' },
              { text: 'One ladder is fine. She can walk to it.', next: 'd6', tone: 'bad', score: 0, area: 'm4', cite: '1926.651(c)(2)',
                fb: 'From the far end she\'d walk over 40 ft. The limit is 25.' },
              { text: 'Lean the second ladder against the trench wall outside the box.', next: 'd6', tone: 'ok', score: 3, area: 'm4', cite: '1926.652(g)(1)(iii)',
                fb: 'Right count, wrong place. Climbing outside the box puts her against an unprotected wall. Ladders go inside the box.' }
            ] },

          d6: { speaker: 'wes', art: 'assets/art/scene-street.svg',
            text: '11:40 a.m. Wes is casting spoil right on the lip to keep his swing short, and the bucket is passing over the box while Nina sets bedding.',
            choices: [
              { text: 'Stop him. Spoil goes at least 2 ft back or into the truck, and he swings away from the box, never over people.', next: 'd7', tone: 'good', score: 10, area: 'm4', cite: '1926.651(j)(2); 1926.651(e)',
                fb: 'Spoil at the lip is extra load and a rolling hazard. Nobody stays under a load handled by digging equipment.' },
              { text: 'Tell Nina to keep an eye on the bucket.', next: 'd7', tone: 'bad', score: 0, area: 'm4', cite: '1926.651(e)',
                fb: 'She\'s looking at grade, not the bucket. Fix the swing, not her attention.' },
              { text: 'Ask Wes to keep the spoil 1 ft back.', next: 'd7', tone: 'ok', score: 3, area: 'm4', cite: '1926.651(j)(2)',
                fb: 'Better, still short. The minimum is 2 ft, and the swing over people is still there.' }
            ] },

          d7: { speaker: 'nina', art: 'assets/art/scene-street.svg',
            text: '12:30 p.m. Time to break into the live sanitary manhole for the connection. The crew will be 11 ft down beside an open sewer.',
            choices: [
              { text: 'Test the air at the bottom before anyone enters: oxygen, flammables, H2S and CO. Keep the meter running and retest while the sewer is open.', next: 'd8', tone: 'good', score: 10, area: 'm4', cite: '1926.651(g)(1)(i); 1926.651(g)(1)(iv)',
                fb: 'Right. Over 4 ft deep with a hazardous atmosphere reasonably expected: test first, below 19.5 % oxygen or over 20 % LFL is a no-go.' },
              { text: 'It\'s open to the sky. Air is fine.', next: 'd8', tone: 'bad', score: 0, area: 'm4', cite: '1926.651(g)(1)(i)',
                fb: 'Sewer gas is heavier than air and pools in the bottom. An open top doesn\'t clear it.' },
              { text: 'Test once at the top of the trench.', next: 'd8', tone: 'ok', score: 3, area: 'm4', cite: '1926.651(g)(1)(i)',
                fb: 'Test where people breathe: at the bottom, and keep testing while the sewer is open.' }
            ] },

          d8: { speaker: 'ray', art: 'assets/art/scene-lateral-rain.svg',
            text: '1:50 p.m. A thunderstorm drops half an inch in 30 minutes. The crew waited it out in the trucks. Ray: "It\'s over. Pump it and get back in."',
            choices: [
              { text: 'Pump it, then I inspect the walls, the edges and the boxes before anyone goes back in.', next: 'd9', tone: 'good', score: 10, area: 'm7', cite: '1926.651(k)(1); 1926.651(h)',
                fb: 'After every rainstorm, the competent person inspects before re-entry. Water changes everything.' },
              { text: 'Send them in. I\'ll look around while they work.', next: 'd8x', tone: 'bad', score: 0, area: 'm7', cite: '1926.651(k)(1)',
                fb: 'The inspection is before exposure, not during it.' }
            ] },
          d8x: { speaker: 'nina', art: 'assets/art/scene-lateral-rain.svg',
            text: '2:20 p.m. Nina calls up: sand is running in under the far box and the street-side wall above it is sagging.',
            choices: [
              { text: 'Everybody out now. Nobody back in until it\'s re-inspected and fixed.', next: 'd9', tone: 'ok', score: 5, area: 'm7', cite: '1926.651(k)(2)',
                fb: 'Right call, late. Soil loss from under a shield is a cave-in sign. The post-rain inspection would have caught it.' },
              { text: 'Finish the joint fast, then come up.', next: 'd9', tone: 'bad', score: 0, area: 'm7', cite: '1926.651(k)(2)',
                fb: 'Evidence of a possible cave-in means out, now.' }
            ] },

          d9: { speaker: 'tasha', art: 'assets/art/scene-street.svg',
            text: '3:10 p.m. A dump truck is backing toward the trench edge to load spoil. The driver can\'t see the edge. Dee is flagging traffic at the lane without a vest.',
            choices: [
              { text: 'Stop the truck. Set a stop log and put a spotter on the edge, and get Dee in a hi-vis vest before she goes back to the lane.', next: 'd10', tone: 'good', score: 10, area: 'm4', cite: '1926.651(f); 1926.651(d)',
                fb: 'A warning system when the driver can\'t see the edge, and hi-vis for anyone exposed to traffic.' },
              { text: 'Wave the truck back yourself and fix the vest later.', next: 'd10', tone: 'ok', score: 4, area: 'm4', cite: '1926.651(d)',
                fb: 'Signals are a start. But Dee is standing in traffic without a vest right now.' },
              { text: 'Wes can see the truck; it\'s fine.', next: 'd10', tone: 'bad', score: 0, area: 'm4', cite: '1926.651(f)',
                fb: 'It\'s the driver who can\'t see the edge. That\'s who needs the warning system.' }
            ] },

          d10: { speaker: 'marco', art: 'assets/art/scene-street.svg',
            text: '4:30 p.m. Last pipe. Nina steps out the open end of the box to set it faster. Marco: "Let her finish. The permit ends tomorrow at six." Ray is standing next to you.',
            choices: [
              { text: '"Nina, back in the box." Then: "Marco, we move the box forward 8 ft. Twenty minutes. We still make tomorrow."', next: 'endgood', tone: 'good', score: 10, area: 'm8', cite: '1926.652(g)(1)(iii); 1926.650(b)',
                fb: 'Stop the exposure, then give the boss a fix and a time. Ray backs you: "She\'s right. I saw a wall come in like that once."' },
              { text: 'Let her finish. It\'s one pipe.', next: 'endbad', tone: 'bad', score: 0, area: 'm8', cite: '1926.652(g)(1)(iii)',
                fb: 'One pipe, beside an 11-ft wall of Type C. That\'s the exact spot cave-ins happen.' },
              { text: 'Tell Nina to hurry.', next: 'endok', tone: 'ok', score: 2, area: 'm8', cite: '1926.652(g)(1)(iii)',
                fb: 'Hurrying outside the box is still outside the box.' }
            ] },

          endgood: { end: true, outcome: 'good', title: 'Tie-in done. Everybody went home.',
            text: 'The box moved, the last pipe went in at 5:05, and the street opened Sunday at noon. Ray told Marco, "She was right." Check your scorecard: every call, the reason, and the receipt.', cite: '1926.650(b)' },
          endok: { end: true, outcome: 'ok', title: 'Done. Lucky.',
            text: 'Nina got the pipe in and stepped back inside. Nothing moved this time. "Hurry" is not a protective system. Check your scorecard for the calls that cost points.', cite: '1926.652(a)(1)' },
          endbad: { end: true, outcome: 'bad', title: 'Done. This time.',
            text: 'Nina finished and climbed out. A few minutes later a slab of sand slid off the street-side wall into the spot where she\'d been kneeling. Nobody was hurt. Check your scorecard, then replay the shift.', cite: '1926.651(k)(2)' }
        } },

      { type: 'callout', variant: 'note', title: 'Reading your scorecard',
        body: '90 or more: you\'re thinking like an excavation competent person. 70–89: solid, with a gap or two. Under 70: replay it, then revisit the modules your scorecard flags.',
        narration: 'Here is how to read your scorecard. Ninety or better, you are thinking like an excavation competent person. Seventy to eighty-nine, solid with a gap or two. Under seventy, replay it and go back to the modules it flags. That is what it is for.' },

      { type: 'continue', label: 'Before you go' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm9-l2', title: 'Before you go', minutes: 6, blocks: [
      { type: 'quote', speaker: 'ray', mood: 'proud',
        text: 'Twenty-eight years, never had a cave-in. Turns out that\'s not the same as never been close.',
        narration: 'Ray wanted the last word. Of course he did.' },

      { type: 'reflect', id: 'm9-reflect',
        prompt: 'Which call in the capstone was hardest for you, and why? What would you say out loud next time?',
        placeholder: 'The hardest call was…',
        narration: 'Gut check. Which call was hardest for you, and why? What would you say out loud next time? This stays private.' },

      { type: 'commitment', id: 'm9-commitment', title: 'Your commitment card',
        prompt: 'What is the one thing you will do differently on Monday?',
        examples: [
          'Nobody goes in a trench before I\'ve inspected it that morning.',
          'Pothole every utility in the tolerance zone before the bucket gets close.',
          'Read the box\'s data plate before it goes in the ground.',
          'Re-inspect after every rain, even when the crew is waiting.',
          'Say "out of the hole" the second I see a crack.'
        ],
        narration: 'One thing. Not ten. What is the one thing you will do differently Monday? Write it in your own words, save the card and put it where you will see it.',
        sb: { visual: 'Card preview in brand colors with learner text, name and date; download as PNG.', search: 'n/a', build: 'Storyline: text entry → variable Commitment; card layer shows variable; Rise alt: text entry block + downloadable template.' } },

      { type: 'text', heading: 'What\'s next: the final exam',
        body: ['40 questions drawn from randomized pools, mostly Riverside scenarios. Pass with 80% and every one of the 8 critical items right. You get 3 attempts.',
               'Miss a critical item and the course reopens the module behind it before your next try.'],
        narration: 'Next is the final exam. Forty questions, mostly scenarios like these. You need eighty percent and all eight critical items correct: utilities, egress, air testing, spoil, protection at five feet, engineer design over twenty feet, daily inspection, and stop work. Three attempts. If you miss, the course sends you back to the module you need before the next try.' },

      { type: 'callout', variant: 'warning', title: 'The exam is not the finish line',
        body: 'Passing earns a knowledge certificate. You are not a designated competent person until your safety manager signs the field verification on a live excavation and your employer grants you authority. <cite>1926.650(b)</cite>',
        narration: 'Important. Passing the exam gets you a certificate for the knowledge part. You are not the competent person until your safety manager watches you do it on a real excavation, signs the field verification, and your employer gives you the authority to fix what you find.' },

      { type: 'checklist', id: 'm9-fieldprep', title: 'Get ready for your field verification',
        items: [
          'Confirm locates are current and expose a line by hand or vacuum before machine digging nearby',
          'Walk an open excavation and name existing and predictable hazards: spoil, equipment, water, air',
          'Classify soil with at least one visual and one manual test, and record it',
          'Select a protective system and show where the slope, shoring or shield data comes from',
          'Check a trench box against its tabulated data: depth, soil type, placement, gaps',
          'Complete a daily inspection before work and after a rain; say when workers come out',
          'Walk through the cave-in emergency plan and confirm contacts and equipment',
          'Hold a stop-work conversation (role-play with the safety manager is fine)'
        ],
        narration: 'These are the eight things your safety manager will watch you do. Tick off the ones you could do tomorrow. The ones you cannot tick are the ones to practice this week.',
        sb: { visual: 'Checklist styled like the field verification form.', search: 'safety manager clipboard trench', build: 'Rise: Checklist; mirrors the field verification sign-off job aid.' } },

      { type: 'callout', variant: 'monday', title: 'Monday',
        body: 'Do your commitment once before 10 a.m. Then book your field verification walk with Jordan, on a live excavation.',
        narration: 'Monday. Do the thing on your commitment card once before ten in the morning. Then book your field verification walk with Jordan, on a live excavation. See you at the exam.' },

      { type: 'download', title: 'Field verification sign-off',
        desc: 'The eight tasks your safety manager signs before you are designated.',
        file: 'jobaids/field-verification-signoff.html', pdf: 'jobaids/pdf/field-verification-signoff.pdf' }
    ] }
  ]
});
