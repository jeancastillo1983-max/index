/* ==========================================================================
   Module 4 — Your daily inspection: in service or tagged out (35 min)
   Told from the competent person's chair: Tasha is the competent person designated by the employer
   for the daily before-use inspection (1926.251(a)(6)); she removes and tags out on the spot and keeps the records.
   Build: Storyline (illustrated in-service / remove sort, log review) + Rise.
   Facts: docs/rigging-signal-person/facts-rigging.md. 1926.251 = primary; ASME B30.9/.10/.26 via OSHA sling guidance
   or manufacturer summaries = taught as "ASME" / "manufacturer", never as OSHA rules.
   ========================================================================== */
COURSE.addModule({
  id: 'm4', num: 4, title: 'Your daily inspection: in service or tagged out', minutes: 35,
  build: 'Storyline',
  tagline: '"We used it yesterday" is not an inspection. Yours is.',
  hero: 'img_m4_hero',
  objectives: [
    'Perform the daily before-use inspection of slings, fastenings and attachments as the competent person designated by the employer.',
    'Apply removal criteria for wire rope, alloy chain, synthetic slings, shackles, hooks and eyebolts, and make the in-service or tagged-out call yourself.',
    'Remove and tag out damaged or unmarked rigging on the spot, keep the records (chain periodic at least every 12 months), and coach the crew to bring you suspect gear.'
  ],
  citations: ['1926.32(f) (competent person)', '1926.251(a)(1)', '1926.251(a)(2)', '1926.251(a)(3)', '1926.251(a)(6)', '1926.251(b)(5)–(6)', '1926.251(c)(4)(iv)', '1926.251(e)(8)', '1926.1433(d)(4)', '1926.1425(c)(2)', 'ASME B30.9', 'ASME B30.10', 'ASME B30.26'],
  jobAids: [{
    title: 'Rigging inspection checklist', file: 'jobaids/rigging-inspection-checklist.html', pdf: 'jobaids/pdf/rigging-inspection-checklist.pdf',
    desc: 'Page 1: pre-shift check with remove-if criteria for every sling type and hardware. Page 2: tag-out steps and the daily / periodic log.'
  }],

  lessons: [
    /* ------------------------------------------------------------------ */
    {
      id: 'm4-l1', title: '"We used it yesterday"', minutes: 10,
      blocks: [
        { type: 'hero', kicker: 'Module 4 · Your daily inspection', title: 'In service or tagged out: your call',
          text: 'I\'m the designated competent person, so the daily inspection is mine. Every sling looks fine from the gang box. The damage lives in one lay, one link, one inch of webbing.',
          media: 'img_m4_hero',
          narration: 'I\'m the competent person the company designated, so the daily rigging inspection is mine. Every sling on the rack looks fine from the gang box. The damage lives in one lay, one link, one inch of webbing.',
          sb: { visual: 'Close-up photo of slings and shackles on a rigging rack.', search: 'rigging inspection slings shackles', build: 'Rise banner block.' } },

        { type: 'dialogue', title: '6:40 a.m. — the rigging rack', lines: [
          { speaker: 'dee', text: 'Which slings for the first steel pick?' },
          { speaker: 'ray', text: 'The two long wire ropes on the left. That sling\'s fine, we used it yesterday.' },
          { speaker: 'dee', text: 'Okay. I\'ll hang them on the hook.' },
          { speaker: 'tasha', text: 'Not until I\'ve inspected them. Both of them, end to end. Dee, come watch.' }
        ],
          narration: 'Six forty at the rigging rack. Ray says the long wire ropes are fine. They used them yesterday. I haven\'t inspected them today.',
          sb: { visual: 'Rigging rack with wire rope slings, chain, web slings; Dee reaching; Ray with coffee; Tasha walking up.', search: 'rigging rack construction site', build: 'Storyline dialogue slide, 4 lines.' } },

        { type: 'mcq', id: 'm4-decide-yesterday',
          question: 'Yesterday afternoon those slings choked a bundle of torch-cut rebar. You\'re the designated competent person. What happens before they go on the hook today?',
          options: [
            { text: 'Nothing new. They were fine on yesterday\'s pick.', correct: false,
              fb: 'Yesterday\'s pick is exactly how they could have been damaged: sharp ends, heat, a hard landing. Rigging is checked before use on each shift.' },
            { text: 'I inspect them today, before use, and anything damaged comes out right now.', correct: true,
              fb: 'Right. Each day before use, slings and all fastenings and attachments are inspected, and damaged ones are removed immediately. <cite>1926.251(a)(6)</cite>' },
            { text: 'The annual inspection covers them, so a quick look is enough.', correct: false,
              fb: 'Periodic inspection is on top of the daily check, not instead of it.' }
          ],
          explain: 'Rigging is inspected prior to use on each shift and as needed during use; each day before use, slings and attachments are inspected by a competent person designated by the employer.',
          cite: '1926.251(a)(1), (a)(6)',
          narration: 'Decide first. Those slings choked torch-cut rebar yesterday, and the daily inspection is yours. What happens before they go on the hook?' },

        { type: 'table', title: 'Who inspects what, and when',
          headers: ['Inspection', 'Who', 'When', 'Record?'],
          rows: [
            ['Pre-shift / daily (ASME: frequent)', 'A competent person designated by the employer', 'Each day before use; again during use when conditions warrant', 'Not required by OSHA; a log or tag is good practice'],
            ['Periodic, alloy chain slings', 'A competent person, thorough', 'At least every 12 months, more often for hard service', 'Yes: the most recent month each chain was inspected'],
            ['Periodic, other slings (ASME)', 'A qualified person, per ASME B30.9', 'Yearly in normal service; monthly to quarterly in severe service', 'ASME provisions; Upchurch keeps a log'],
            ['During the pick', 'Everyone on the lift', 'Any time something looks wrong', 'Stop, land it, bring it to the CP']
          ],
          note: 'Receipts: daily <cite>1926.251(a)(6)</cite> · chain periodic and record <cite>1926.251(b)(6)</cite> · intervals for other slings <cite>OSHA sling guidance (ASME B30.9)</cite>.',
          narration: 'Who inspects, and when. Every day before use, a competent person designated by the employer. Alloy chain gets a thorough periodic inspection at least every twelve months, with a record. ASME adds yearly periodic checks for other slings, more often in hard service.' },

        { type: 'callout', variant: 'receipt', cite: '1926.251(a)(6)',
          body: 'Each day before use, the sling and all fastenings and attachments are inspected for damage or defects by a competent person designated by the employer. Damaged or defective slings are removed from service immediately.',
          narration: 'The receipt. Each day before use, slings and attachments are inspected by a designated competent person. Damaged slings come out immediately.' },

        { type: 'callout', variant: 'note', title: 'Your authority: on the spot',
          body: 'A competent person is authorized to take prompt corrective measures. At the rack that means you pull a sling the moment you find the defect. You don\'t need the foreman\'s OK or the super\'s. Tag it, red bin, log it, then help find a replacement.',
          cite: '1926.32(f)',
          narration: 'Here\'s the authority that comes with the job. A competent person is authorized to take prompt corrective measures. At the rack, that means I pull a sling the moment I find the defect. I don\'t need Ray\'s OK or Marco\'s. Tag it, red bin, log it, then help find a replacement.' },

        { type: 'callout', variant: 'field-check', title: 'Field check',
          body: 'Ask two people on your crew who the designated competent person for rigging inspection is. If they have to think about it, tell them, and tell them to bring you anything that looks wrong.',
          input: true,
          narration: 'Field check. Ask two people on your crew who the designated competent person for rigging inspection is. If they have to think, tell them, and tell them to bring you anything that looks wrong.' }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm4-l2', title: 'In service or remove: the call', minutes: 15,
      blocks: [
        { type: 'process', title: 'Run it through your hands', steps: [
          { title: '1. Tag first', body: 'Legible ID with rated load for the hitch. No tag or can\'t read it: out. <cite>1926.251(a)(2)(iii)</cite>' },
          { title: '2. Wire rope, end to end', body: 'Broken wires, kinks, crushed or birdcaged sections, heat discoloration, corrosion, damaged end fittings.' },
          { title: '3. Chain, link by link', body: 'Stretched or bent links, nicks and gouges, wear past the limit, heat damage, cracked hooks.' },
          { title: '4. Synthetics, every inch', body: 'Cuts, snags, holes, burns, melted or charred spots, broken stitching, knots, red core yarns or exposed core.' },
          { title: '5. Hardware', body: 'Shackles: maker\'s pin, no bends. Hooks: latch works, throat not opened, no twist. Eyebolts: straight, threads clean.' }
        ],
          narration: 'Run it through your hands. Tag first. Wire rope end to end. Chain link by link. Synthetics every inch. Then the hardware.',
          sb: { visual: 'Gloved hands sliding along each sling type; inset close-ups of each defect.', search: 'sling inspection gloved hands', build: 'Rise Process block (5 steps).' } },

        { type: 'sort', id: 'm4-inspection-sort', title: 'The 6:45 rack check',
          prompt: 'Your 6:45 daily inspection: twenty-four pieces of rigging from the Riverside rack. As the designated competent person, make the call on each one: keep it in service, or remove it and tag it out.',
          buckets: [
            { id: 'in', label: 'In service', hint: 'Passes the pre-shift check' },
            { id: 'out', label: 'Remove from service', hint: 'Tag it, red bin, log it' }
          ],
          items: [
            /* wire rope */
            { text: 'Wire rope sling: tag legible, no broken wires, eyes and sleeves clean', art: 'assets/art/eq-wr-good.svg', bucket: 'in',
              fb: 'In service. Clean body, sound fittings, readable tag. This is what good looks like.' },
            { text: 'Wire rope sling: a cluster of broken wires sticking out of one lay', art: 'assets/art/eq-wr-broken-wires.svg', bucket: 'out',
              fb: 'Remove. OSHA pulls wire rope at broken wires over 10 % of the wires in 8 diameters; ASME is stricter (10 in one lay, or 5 in one strand in one lay). Wires sticking out is not a judgment call. <cite>1926.251(c)(4)(iv)</cite> <cite>ASME B30.9</cite>' },
            { text: 'Wire rope sling: a sharp permanent bend where it was kinked', art: 'assets/art/eq-wr-kink.svg', bucket: 'out',
              fb: 'Remove. A kink permanently deforms the strands. Straightening it doesn\'t fix it. <cite>1926.251(c)(7)</cite> <cite>ASME B30.9</cite>' },
            { text: 'Wire rope sling: strands opened up like a cage', art: 'assets/art/eq-wr-birdcage.svg', bucket: 'out',
              fb: 'Remove. Birdcaging means the rope structure has failed; the strands are no longer sharing the load. <cite>ASME B30.9</cite>' },
            { text: 'Wire rope sling: a flattened section where something landed on it', art: 'assets/art/eq-wr-crushed.svg', bucket: 'out',
              fb: 'Remove. Crushing distorts the rope structure. Land loads on dunnage, not on slings. <cite>ASME B30.9</cite>' },
            { text: 'Wire rope sling: blue and brown discoloration bands near the eye', art: 'assets/art/eq-wr-heat.svg', bucket: 'out',
              fb: 'Remove. Heat discoloration means the wire\'s strength may be gone, and a fiber core may be burned out inside. <cite>1926.251(c)(14)</cite> <cite>ASME B30.9</cite>' },
            /* chain */
            { text: 'Alloy chain sling: tag shows size, grade, rated load and maker; links even', art: 'assets/art/eq-ch-good.svg', bucket: 'in',
              fb: 'In service. Tag complete, links uniform. Check its periodic date too. <cite>1926.251(b)(1)</cite>' },
            { text: 'Alloy chain sling: a few links visibly longer and narrower than the rest', art: 'assets/art/eq-ch-stretched.svg', bucket: 'out',
              fb: 'Remove. Stretched links mean the chain was overloaded. It won\'t hinge or share load the way it should. <cite>OSHA sling guidance (ASME B30.9)</cite>' },
            { text: 'Alloy chain sling: a deep gouge cut into one link', art: 'assets/art/eq-ch-gouge.svg', bucket: 'out',
              fb: 'Remove. Nicks and gouges are removal criteria, and wear past Table H-1 takes the whole assembly out. <cite>1926.251(b)(5)</cite> <cite>ASME B30.9</cite>' },
            { text: 'Alloy chain sling: links look fine, but the ID tag is gone', art: 'assets/art/eq-ch-no-tag.svg', bucket: 'out',
              fb: 'Remove. Chain slings carry durable ID with size, grade, rated capacity and maker. No tag, no lift. <cite>1926.251(b)(1)</cite> <cite>1926.251(a)(2)(iii)</cite>' },
            /* synthetics */
            { text: 'Web sling: tag legible, webbing clean, edges intact', art: 'assets/art/eq-web-good.svg', bucket: 'in',
              fb: 'In service. Readable tag, no cuts or burns.' },
            { text: 'Web sling: a cut across the edge of the webbing', art: 'assets/art/eq-web-cut.svg', bucket: 'out',
              fb: 'Remove. Snags, punctures, tears or cuts take a web sling out immediately. Edges are where they start. <cite>1926.251(e)(8)(iii)</cite>' },
            { text: 'Web sling: a hard, glossy, melted patch', art: 'assets/art/eq-web-burn.svg', bucket: 'out',
              fb: 'Remove. Melting or charring of any part of the surface. Usually weld spatter or a hot load. <cite>1926.251(e)(8)(ii)</cite>' },
            { text: 'Web sling: looks good, but only a torn stub where the tag was', art: 'assets/art/eq-web-no-tag.svg', bucket: 'out',
              fb: 'Remove. A web sling is marked with maker, rated loads per hitch and material. Without it, you can\'t rate it. <cite>1926.251(e)(1)</cite> <cite>1926.251(a)(2)(iii)</cite>' },
            { text: 'Web sling: red warning yarns showing through a worn spot', art: 'assets/art/eq-web-red-core.svg', bucket: 'out',
              fb: 'Remove. Red core yarns are the maker\'s built-in damage warning. Don\'t wait for red to show, though: a sling without red can still be done. <cite>Manufacturer guidance (Lift-All)</cite>' },
            { text: 'Roundsling: cover intact, no core yarns visible, tag legible', art: 'assets/art/eq-round-good.svg', bucket: 'in',
              fb: 'In service. Cover whole, tag readable. If core yarns ever show, it\'s done. <cite>OSHA sling guidance (ASME B30.9)</cite>' },
            /* hardware */
            { text: 'Screw-pin shackle: maker\'s pin fully seated, rating legible, body straight', art: 'assets/art/eq-shackle-good.svg', bucket: 'in',
              fb: 'In service. Right pin, fully engaged, readable rating. <cite>1926.251(f)(1)</cite>' },
            { text: 'Shackle: the bow is visibly bent', art: 'assets/art/eq-shackle-bent.svg', bucket: 'out',
              fb: 'Remove. Bent, twisted or stretched means it was overloaded or side-loaded past its limit. <cite>ASME B30.26</cite>' },
            { text: 'Shackle: a hex bolt and nut where the pin should be', art: 'assets/art/eq-shackle-bolt-pin.svg', bucket: 'out',
              fb: 'Remove. Only the manufacturer\'s pin. A hardware-store bolt has no rating here. <cite>ASME B30.26</cite>' },
            { text: 'Crane hook: spring latch closes across the throat; no wear or twist', art: 'assets/art/eq-hook-good.svg', bucket: 'in',
              fb: 'In service. The latch closes the throat and keeps slack slings in the hook. <cite>1926.1433(d)(4)(iii)</cite>' },
            { text: 'Crane hook: latch missing', art: 'assets/art/eq-hook-no-latch.svg', bucket: 'out',
              fb: 'Remove from use until fixed. Crane hooks need latches, and workers in the fall zone need self-closing latches. <cite>1926.1433(d)(4)</cite> <cite>1926.1425(c)(2)</cite>' },
            { text: 'Hook: throat spread open compared with the original outline', art: 'assets/art/eq-hook-throat-open.svg', bucket: 'out',
              fb: 'Remove. ASME pulls a hook when the throat opening grows more than 5 % (no more than 1/4 in.). An opened throat means overload. <cite>ASME B30.10</cite>' },
            { text: 'Hook: tip twisted out of line with the shank', art: 'assets/art/eq-hook-twisted.svg', bucket: 'out',
              fb: 'Remove. Any visible twist from the plane of the hook is a removal criterion. <cite>ASME B30.10</cite>' },
            { text: 'Shouldered eyebolt: seated flush, threads clean, shank straight', art: 'assets/art/eq-eyebolt-shoulder.svg', bucket: 'in',
              fb: 'In service. Shoulder down flush, straight shank. Load it in the plane of the eye. <cite>Manufacturer guidance (Crosby)</cite>' }
          ],
          narration: 'My six forty-five daily inspection. Twenty-four pieces of rigging. You make the call on each: keep it in service, or remove it and tag it out.',
          sb: { visual: 'Illustrated equipment close-ups (eq-*.svg) as drag cards; two bins: green In service, red Remove from service.', search: 'damaged wire rope sling; damaged web sling; bent shackle',
                build: 'Storyline drag-and-drop: 24 drag items in 4 rounds of 6 (wire rope, chain, synthetics, hardware), 2 drop targets, item-level feedback layers; variable M4_SortScore. Swap in real photos if Upchurch provides them.' } },

        { type: 'callout', variant: 'tip', title: 'OSHA or ASME? Use the stricter one',
          body: 'OSHA\'s construction rule pulls wire rope at broken wires over 10 % of the wires in 8 diameters. ASME B30.9 is tighter: 10 in one lay or 5 in one strand. Upchurch rigs to the stricter number.',
          cite: '1926.251(c)(4)(iv); ASME B30.9',
          narration: 'OSHA or ASME? The construction rule pulls wire rope at broken wires over ten percent in eight diameters. ASME is tighter. We rig to the stricter number.' },

        { type: 'checkreview', id: 'm4-log-review', title: 'Audit the log: my first week as CP',
          intro: 'Tuesday\'s Riverside rigging log, my first week as the competent person. Four entries should never have been marked "Pass." Tap each row you would not sign.',
          columns: ['Date', 'Item / ID', 'Inspected by', 'Result', 'Notes'],
          rows: [
            { cells: ['11/17/2026', 'Wire rope sling S-14', 'Tasha (designated CP)', 'Pass', 'Tag legible, no broken wires, eyes OK'] },
            { cells: ['11/17/2026', 'Web sling W-03', 'Tasha (designated CP)', 'Pass', 'Tag faded, can\'t read rating; webbing OK'],
              error: { text: 'A sling with an illegible marking can\'t be used, no matter how good the webbing looks. Remove it.', cite: '1926.251(a)(2)(iii)' } },
            { cells: ['11/17/2026', 'Chain sling C-02', 'Tasha (designated CP)', 'Pass', 'Daily OK. Last periodic: 08/2025'],
              error: { text: 'Last periodic inspection was over 12 months ago. Chain slings get a thorough periodic inspection at least every 12 months, on record.', cite: '1926.251(b)(6)' } },
            { cells: ['11/17/2026', 'Shackle SH-7 (3/4 in.)', 'Tasha (designated CP)', 'Pass', 'Pin lost; replaced with 3/4 in. bolt'],
              error: { text: 'A bolt is not a shackle pin. Tag the shackle out until it has its maker\'s pin.', cite: 'ASME B30.26' } },
            { cells: ['11/17/2026', 'Web sling W-06', 'Tasha (designated CP)', 'Pass', 'Small cut at edge, taped over'],
              error: { text: 'Cuts take a web sling out immediately. Tape hides the damage; it doesn\'t fix it.', cite: '1926.251(e)(8)(iii)' } },
            { cells: ['11/17/2026', 'Hook block, crane 1', 'Tasha (designated CP)', 'Pass', 'Latch closes, throat measured, no twist'] },
            { cells: ['11/17/2026', 'Wire rope sling S-09', 'Tasha (designated CP)', 'Removed', 'Kinked leg; tagged DO NOT USE, red bin'] }
          ],
          findCount: 4,
          narration: 'Here is Tuesday\'s rigging log from my first week as the competent person. I got four of these wrong. Tap each row you would not sign.',
          sb: { visual: 'Clipboard-style log; flagged rows get a red margin mark.', build: 'Storyline: each row a button with Selected state; Submit compares with the 4 error rows; feedback layer lists each miss with reason and cite. Rise alt: Labeled graphic on a log image.' } }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm4-l3', title: 'Tag it out the same shift', minutes: 10,
      blocks: [
        { type: 'quote', speaker: 'ray', mood: 'pushback',
          text: 'Pull that sling and we\'re short one for the RTU pick. Put it on the bottom of the pile and use it last.',
          narration: 'Ray has a point about the schedule. He does not have a point about the sling.' },

        { type: 'mcq', id: 'm4-decide-pile',
          question: 'Ray wants the cut web sling at the bottom of the pile to "use last." Your call as the competent person?',
          options: [
            { text: 'Agree. Bottom of the pile, light picks only.', correct: false,
              fb: 'Bottom of the pile is how it ends up on the hook next week, under a load nobody planned for it. Damaged slings come out immediately.' },
            { text: 'Remove it now: tag it DO NOT USE, red bin, log it, and get a replacement sling before the RTU pick.', correct: true,
              fb: 'Right. Removed immediately, out of the work area, and the schedule problem gets solved with a sling that\'s good. That call is yours; it doesn\'t wait on Ray. <cite>1926.251(a)(6)</cite> <cite>1926.251(a)(3)</cite> <cite>1926.32(f)</cite>' },
            { text: 'Cut it up right now so nobody uses it.', correct: false,
              fb: 'Destroying it is fine eventually, but first tag and log it so the inspection record shows what happened and why.' }
          ],
          explain: 'Damaged or defective slings are removed from service immediately, and rigging not in use is removed from the immediate work area.',
          cite: '1926.251(a)(6)',
          narration: 'Ray wants to put the cut sling at the bottom of the pile. He\'s the foreman. It\'s still your call. What do you do?' },

        { type: 'sequence', id: 'm4-tagout', title: 'Tag-out, in order',
          prompt: 'Put the tag-out steps in the order you\'d do them at the rack.',
          items: [
            'Stop: don\'t hang it, even for a "light one"',
            'Tag it DO NOT USE with date, defect and your name',
            'Move it to the red bin or locked box, out of the work area',
            'Log it on the inspection record and tell the foreman',
            'Get a good replacement before the pick',
            'Destroy it or return it to the maker per Upchurch policy'
          ],
          fb: 'Stop, tag, isolate, log, replace, then dispose. Tagging before you walk away is what keeps it from drifting back onto the rack.',
          narration: 'Put the tag-out steps in order.',
          sb: { visual: 'Six step cards with icons: hand, tag, red bin, clipboard, new sling, scissors.', build: 'Storyline sequence drag (6 items) or Rise Sorting activity.' } },

        { type: 'callout', variant: 'warning', title: 'Unused rigging is a hazard too',
          body: 'Slings left lying in the lift zone get stepped on, driven over and crushed, then hung tomorrow. Put rigging away when it\'s not in use.',
          cite: '1926.251(a)(3)',
          narration: 'Unused rigging is a hazard too. Slings lying in the lift zone get crushed, then hung tomorrow. Put them away.' },

        { type: 'callout', variant: 'note', title: 'Your records',
          body: 'Alloy chain slings: a thorough periodic inspection at least every 12 months, and a record of the most recent month each one was inspected. Daily checks: OSHA doesn\'t require a record, but a log or dated tag shows what you pulled and why. Check every chain\'s periodic date on Mondays.',
          cite: '1926.251(b)(6)',
          narration: 'Records. Alloy chain gets a thorough periodic inspection at least every twelve months, and you keep a record of the most recent month for each sling. The daily check doesn\'t need a record by OSHA, but a log or dated tag shows what you pulled and why. I check every chain\'s date on Mondays.' },

        { type: 'callout', variant: 'tip', title: 'Make it easy to bring you bad gear',
          body: 'Thank whoever brings you a damaged sling, even if it\'s their mistake. Pull it in front of the crew and say the defect out loud. Once Dee sees a tag-out costs her nothing, she starts finding them before you do.',
          narration: 'Make it easy to bring you bad gear. Thank whoever brings it, even if it was their mistake. Pull it in front of the crew and say the defect out loud. Once Dee sees a tag-out costs her nothing, she starts finding them before I do.' },

        { type: 'reflect', id: 'm4-reflect', prompt: 'Think of the last sling you saw that should have come out of service. What made it easy for everyone to keep using it?',
          placeholder: 'Private. Not graded.',
          narration: 'Gut check. Think of the last sling that should have come out of service. What made it easy to keep using it?' },

        { type: 'callout', variant: 'monday', title: 'Monday',
          body: 'Print the rigging inspection checklist. As the designated competent person, run your whole rack with it before the first pick, red-bin anything that fails, check every chain\'s periodic date, and post the log where the crew can see it.',
          narration: 'Monday. Print the rigging inspection checklist. Run your whole rack before the first pick, check every chain\'s periodic date, and post the log.' },

        { type: 'download', title: 'Rigging inspection checklist', desc: 'Pre-shift checks with remove-if criteria for every sling type and hardware, tag-out steps, and the daily / periodic log.',
          file: 'jobaids/rigging-inspection-checklist.html', pdf: 'jobaids/pdf/rigging-inspection-checklist.pdf' }
      ]
    }
  ],

  kc: {
    title: 'Module 4 knowledge check',
    questions: [
      { id: 'm4-kc1', question: 'Under 1926.251, when are slings and all fastenings and attachments inspected?',
        options: [
          { text: 'Each day before being used, by a competent person designated by the employer', correct: true, fb: 'Right. Plus more often during use when service conditions warrant.' },
          { text: 'Once a week by the crane operator', correct: false, fb: 'The operator inspects the crane. Rigging is inspected each day before use.' },
          { text: 'Once a year by the manufacturer', correct: false, fb: 'Yearly periodic checks are in addition to the daily inspection.' }
        ],
        explain: 'Each day before use, the sling and all fastenings and attachments are inspected by a competent person designated by the employer; damaged slings come out immediately.',
        cite: '1926.251(a)(6)' },
      { id: 'm4-kc2', question: 'Which web sling condition is NOT on its own a reason to remove the sling?',
        options: [
          { text: 'Melted or charred spot on the surface', correct: false, fb: 'Melting or charring is a removal criterion.' },
          { text: 'Dusty and dirty, with the tag legible and no damage', correct: true, fb: 'Right. Dirt alone isn\'t damage. Clean it and inspect it properly.' },
          { text: 'Broken or worn stitches', correct: false, fb: 'Broken or worn stitching is a removal criterion.' }
        ],
        explain: 'Synthetic web slings are removed for acid or caustic burns, melting or charring, snags, punctures, tears or cuts, broken or worn stitches, and distorted fittings.',
        cite: '1926.251(e)(8)' },
      { id: 'm4-kc3', question: 'During your daily inspection, chain sling C-02 looks fine, but its record shows the last thorough periodic inspection was 15 months ago. Your call?',
        options: [
          { text: 'Take it out of service until it gets its periodic inspection, and record the month', correct: true, fb: 'Right. At least every 12 months, with a record; more often for severe service.' },
          { text: 'Keep it in service. It passed today\'s check, and no record is needed', correct: false, fb: 'The daily check doesn\'t replace the periodic one, and chain is the one sling type OSHA requires a record for.' },
          { text: 'Keep it in service until the next overload', correct: false, fb: 'After an overload it comes out right away; periodic inspection is scheduled, at least yearly.' }
        ],
        explain: 'Alloy steel chain slings get a thorough periodic inspection at intervals not exceeding 12 months, and the employer keeps a record of the most recent month each sling was inspected.',
        cite: '1926.251(b)(6)' },
      { id: 'm4-kc4', question: 'A crane hook\'s throat has opened noticeably. What does ASME B30.10 say?',
        options: [
          { text: 'Fine until it opens 15 %', correct: false, fb: '15 % is an older OSHA general-industry figure for overhead cranes. ASME B30.10 is tighter.' },
          { text: 'Remove it: a throat opening increase over 5 % (max 1/4 in.) is a removal criterion', correct: true, fb: 'Right. An opened throat is evidence of overload.' },
          { text: 'Bend it back and keep using it', correct: false, fb: 'Never heat or bend a hook back. It goes out of service.' }
        ],
        explain: 'ASME B30.10 removes hooks for throat opening increases over 5 % (not to exceed 1/4 in.), any visible twist, wear over 10 %, cracks, or missing ID.',
        cite: 'ASME B30.10' }
    ]
  }
});
