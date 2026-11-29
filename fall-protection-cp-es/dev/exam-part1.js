/* ==========================================================================
   Final exam — 40 slots × 3 interchangeable questions (≈120 items).
   Blueprint (BUILD-SPEC §5): M2 4 · M3 6 · M4 7 · M5 7 · M6 6 · M7 4 · M8 6 = 40
   Critical slots (8): x01 stop work · x11, x12 system selection · x18 anchor strength ·
   x19 clearance · x25 removal from service · x31 rescue plan · x35 stop work under pressure.
   Scenario/judgment slots: 28 (flagged scenario: true).
   Option shorthand: a leading "+" marks a correct option (stripped at load).
   Numeric clearance answers computed with FP.clearance (spec §7); swing with FP.swingDrop.
   ========================================================================== */
(function (C) {
  'use strict';

  function opts(list) {
    return list.map(function (t) { var ok = t.charAt(0) === '+'; return { text: ok ? t.slice(1) : t, correct: ok }; });
  }
  /* Deterministically spread the correct answer across positions (stable for the storyboard). */
  function balance(id, options) {
    var h = 0;
    for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 9973;
    var target = h % options.length;
    var cur = options.findIndex(function (o) { return o.correct; });
    if (cur < 0 || cur === target) return options;
    // keep naturally ordered lists (numbers, subparts) in their order
    if (options.every(function (o) { return /^(\d|Subpart)/.test(o.text); })) return options;
    var out = options.slice();
    var t = out[target]; out[target] = out[cur]; out[cur] = t;
    return out;
  }
  function mc(id, module, stem, list, explain, cite) {
    return { id: id, type: 'mc', module: module, stem: stem, options: balance(id, opts(list)), explain: explain, cite: cite };
  }
  function multi(id, module, stem, list, explain, cite) {
    return { id: id, type: 'multi', module: module, stem: stem, options: opts(list), explain: explain, cite: cite };
  }
  function num(id, module, stem, answer, tolerance, unit, explain, cite) {
    return { id: id, type: 'numeric', module: module, stem: stem, answer: answer, tolerance: tolerance, unit: unit, explain: explain, cite: cite };
  }
  function seq(id, module, stem, items, explain, cite) {
    return { id: id, type: 'sequence', module: module, stem: stem, items: items, explain: explain, cite: cite };
  }
  function hot(id, module, scene, stem, correct, explain, cite) {
    return { id: id, type: 'hotspot', module: module, scene: scene, stem: stem, correct: correct, explain: explain, cite: cite };
  }

  var CLEAR = 'Use the course formula: lanyard length + deceleration distance + harness stretch + D-ring height above feet − anchor height above the deck + safety margin.';

  var slots = [

    /* =====================================================================
       MODULE 2 — The competent person: authority and duty (4 slots, 2 scenario, 1 critical)
       ===================================================================== */
    { id: 'x01', area: 'm2', critical: true, scenario: true, tag: 'stop work', pool: [
      mc('x01a', 'm2',
        'Level 3, 7:40 a.m. Two sections of cable rail were pulled to run the pump hose. Three laborers are working 4 ft from the open edge, 14 ft above Level 2. Tasha radios Marco and he answers: "Not your call. The pour is on the clock. Leave it till break." What does Tasha do?',
        ['Wait for break like Marco said, then put the rail back before the afternoon pour',
         '+Stop the work near the gap now, get the rail back up or the laborers tied off to rated anchors, then tell Marco what she did and why',
         'Write it up for the safety manager to deal with at Monday\'s meeting',
         'Tell the laborers to stay alert near the gap and keep pouring'],
        'Stop it now and fix it, then tell Marco. A competent person has authority to take prompt corrective measures. Prompt means while people are exposed, not at break. Marco owns the schedule; you own the exposure. Offer him the fastest compliant fix so the pour keeps moving.',
        '1926.32(f)'),
      mc('x01b', 'm2',
        'Dee is stripping forms next to a 30 in floor hole on Level 2. The plumber moved the cover to pull a pipe and walked off. When Tasha starts to stop the work, the plumbing foreman says: "That\'s our hole. Not your call." What does Tasha do?',
        ['Leave it alone because the hole belongs to the plumbing contractor',
         'Have Dee keep working but stay on the far side of the hole',
         '+Stop the work at the hole and get the cover back on and secured now, then sort out with the plumbing foreman and Marco who keeps it covered',
         'Take a photo and send it to the plumbing contractor\'s office'],
        'Cover it now, then talk. Whose hole it is decides who fixes it long-term. It does not decide whether Dee stays exposed. As the competent person, Tasha has authority to take prompt corrective measures on any hazard her crew is exposed to.',
        '1926.32(f); 1926.501(b)(4)'),
      mc('x01c', 'm2',
        'On the roof, two of Ray\'s crew are setting edge flashing outside the warning line with no fall protection, about 3 ft from the edge. Marco says: "Let them finish the row. Twenty minutes." What does Tasha do?',
        ['Let them finish the row since it is only twenty minutes',
         'Move the warning line closer to the edge so they are technically inside it',
         'Tell them to work facing the edge so they can see it',
         '+Stop them now, get them tied off or protected before they go back out, then explain to Marco why it could not wait'],
        'Stop them now. Twenty minutes of exposure is twenty minutes in which a fall can happen. The competent person\'s authority is to take prompt corrective measures. Roofers outside the warning line need guardrail, a net, PFAS or a safety monitor where allowed. Get them protected and the row still gets done.',
        '1926.32(f); 1926.502(f)(3)')
    ] },

    { id: 'x02', area: 'm2', critical: false, scenario: false, tag: 'definition', pool: [
      mc('x02a', 'm2',
        'Under 29 CFR 1926.32(f), what two things make someone a competent person?',
        ['A fall protection card and at least five years in the trade',
         'A recognized degree or professional standing, and the ability to solve design problems',
         '+Able to identify existing and predictable hazards, and authorized to take prompt corrective measures to eliminate them',
         'Able to identify hazards, and responsible for reporting them to the superintendent'],
        'The test has two halves: you can spot existing and predictable hazards, and your employer has given you authority to fix them promptly. Knowledge without authority is not enough. Reporting up the chain is not the same as authority. The degree option describes a qualified person.',
        '1926.32(f)'),
      mc('x02b', 'm2',
        'Ray has 28 years in and can spot every hazard on the deck. The company has never given him authority to stop work or order a fix. Is Ray a competent person under OSHA\'s definition?',
        ['Yes, 28 years of experience is enough by itself',
         '+No, he meets the hazard-recognition half but not the authority half',
         'Yes, as long as he has completed a fall protection course',
         'No, only an engineer can be a competent person'],
        'No. The definition requires both: recognizing existing and predictable hazards, and authorization to take prompt corrective measures. Until the employer grants that authority, Ray is an experienced hand, not the competent person.',
        '1926.32(f)'),
      mc('x02c', 'm2',
        'Which word in the competent person definition makes you responsible for hazards that are coming tomorrow, not just the ones in front of you today?',
        ['Existing', 'Recognized', '+Predictable', 'Obvious'],
        'Predictable. The definition says existing and predictable hazards. Tomorrow\'s openings when the forms strip, the edge that appears when the next bay of deck goes down: you are expected to see them coming and plan for them.',
        '1926.32(f)')
    ] },

    { id: 'x03', area: 'm2', critical: false, scenario: true, tag: 'roles', pool: [
      mc('x03a', 'm2',
        'Marco wants a horizontal lifeline strung between two columns on Level 4 for the decking crew. Who has to design it?',
        ['Tasha, because she is the competent person on site',
         'The decking foreman, because his crew will use it',
         '+A qualified person, and it must keep a safety factor of at least two',
         'Any worker who has rigged one before on another job'],
        'A qualified person. Horizontal lifelines are designed, installed and used under the supervision of a qualified person with a safety factor of at least two. The competent person inspects and supervises use; the qualified person does the engineering.',
        '1926.502(d)(8); 1926.32(m)'),
      mc('x03b', 'm2',
        'Dee wears her own harness every day and inspects it before each use. Under ANSI/ASSP Z359.2, what is Dee\'s role in the fall protection program?',
        ['Competent person', 'Qualified person', '+Authorized person', 'Program administrator'],
        'Authorized person. Z359.2 calls the worker who uses the equipment the authorized person. The competent person supervises, inspects and removes equipment from service. The qualified person designs and engineers.',
        'ANSI/ASSP Z359.2'),
      mc('x03c', 'm2',
        'On Riverside, someone has to walk the decks every morning, check the cable rail and covers, and tag out a damaged lanyard. Which role does that job belong to?',
        ['The qualified person who designed the anchors',
         '+The competent person, Tasha',
         'Each authorized user, only for their own gear',
         'The owner\'s representative'],
        'The competent person. Daily hazard identification, inspection and removing defective equipment from service are competent-person duties. Users still inspect their own gear before each use, but the site-wide check is yours.',
        '1926.32(f); ANSI/ASSP Z359.2')
    ] },

    { id: 'x04', area: 'm2', critical: false, scenario: false, tag: 'duties', pool: [
      multi('x04a', 'm2',
        'Select every duty that belongs to the fall protection competent person on Riverside.',
        ['+Inspect fall protection systems and equipment at the required intervals',
         '+Remove defective or impact-loaded equipment from service',
         '+Train workers on fall hazards and the systems they will use',
         'Design and stamp engineered anchorages',
         'Write the site\'s fall protection plan under 1926.502(k)'],
        'Inspection, removal from service and training are competent-person duties. Designing engineered anchorages and writing a 1926.502(k) fall protection plan are qualified-person work.',
        '1926.503(a)(2); 1926.502(d)(19); 1926.502(k); ANSI/ASSP Z359.2'),
      multi('x04b', 'm2',
        'Which of these can a competent person do on their own authority? Select all that apply.',
        ['+Stop a task where workers are exposed to a fall',
         '+Tag a damaged harness out of service',
         '+Deliver the fall protection training required by 1926.503',
         'Approve the design of a horizontal lifeline',
         'Certify an anchor at less than 5,000 lb without a qualified person'],
        'Stopping exposed work, removing equipment and training are all yours. Approving a horizontal lifeline design and certifying an engineered anchor below 5,000 lb belong to a qualified person.',
        '1926.32(f); 1926.503(a)(2); 1926.502(d)(8); 1926.502(d)(15)'),
      multi('x04c', 'm2',
        'Select every task that Subpart M specifically assigns to a competent person.',
        ['+Serve as the safety monitor in a safety monitoring system',
         '+Train employees who might be exposed to fall hazards',
         '+Decide whether impact-loaded components are undamaged and fit for reuse',
         'Prepare the written fall protection plan',
         'Design a horizontal lifeline'],
        'Subpart M names the competent person for safety monitoring, training, and judging impact-loaded components. The written plan and horizontal lifeline design go to a qualified person.',
        '1926.502(h)(1); 1926.503(a)(2); 1926.502(d)(19); 1926.502(k)(1)')
    ] },

    /* =====================================================================
       MODULE 3 — Reading the site (6 slots, 5 scenario, 0 critical)
       ===================================================================== */
    { id: 'x05', area: 'm3', critical: false, scenario: true, tag: 'hotspot deck', pool: [
      hot('x05a', 'm3', 'deck',
        'Level 3 deck pour. Select every hole or hole cover that fails the cover rules.',
        ['floor-hole-open', 'cover-unmarked'],
        'The open floor hole and the unmarked cover both fail. A cover has to hold twice the load on it, be secured so it cannot shift, and be marked HOLE or COVER. The marked, cleated cover is fine.',
        '1926.501(b)(4); 1926.502(i)'),
      hot('x05b', 'm3', 'deck',
        'Level 3 deck pour. Select every place along the finished perimeter (not the leading edge) where the guardrail is missing, removed or being bypassed.',
        ['deck-edge-open', 'pump-hose-rail-removed', 'ray-outside-rail'],
        'The open edge, the rail pulled for the pump hose, and Ray standing outside the rail. A rail only protects people who stay behind it. The intact rail section is fine.',
        '1926.501(b)(1); 1926.502(b)'),
      hot('x05c', 'm3', 'deck',
        'Level 3 deck pour. Select every worker who is exposed to a fall right now without effective protection.',
        ['ray-outside-rail', 'rebar-foot-tieoff', 'leading-edge-unprotected'],
        'Ray outside the rail, the worker tied to rebar at his feet, and the crew at the unprotected leading edge. Rebar is not a rated anchor and a foot-level tie-off with a 6 ft lanyard means about 11 ft of free fall. Being "tied off" is not the same as being protected.',
        '1926.501(b)(1); 1926.501(b)(2); 1926.502(d)(15); 1926.502(d)(16)')
    ] },

    { id: 'x06', area: 'm3', critical: false, scenario: true, tag: 'hotspot roof', pool: [
      hot('x06a', 'm3', 'roof',
        'Riverside roof. Select every hole on this roof that is not protected.',
        ['skylight-open', 'roof-hatch-open'],
        'The open skylight and the open roof hatch. Skylights count as holes. They need a cover or screen that holds twice the load, a guardrail, or PFAS. The screened skylight is protected.',
        '1926.501(b)(4)(i); 1926.502(i)'),
      hot('x06b', 'm3', 'roof',
        'Riverside roof. Select every problem with the warning line system and the people around it.',
        ['warning-line-close', 'worker-outside-line'],
        'The warning line set too close to the edge (it must be at least 6 ft back) and the worker between the line and the edge without protection. Workers inside a properly set line are fine.',
        '1926.502(f); 1926.501(b)(10)'),
      hot('x06c', 'm3', 'roof',
        'Riverside roof. Select every edge location where the perimeter protection is too low or has been removed.',
        ['parapet-low', 'hoist-gap'],
        'The 24 in parapet on the east side and the gap at the hoist landing. A parapet under 39 in does not count as a guardrail, and a removed rail at a hoist area needs another system before anyone works there.',
        '1926.502(b)(1); 1926.501(b)(3)')
    ] },

    { id: 'x07', area: 'm3', critical: false, scenario: true, tag: 'hotspot shaft', pool: [
      hot('x07a', 'm3', 'shaft',
        'Level 2 interior. Select every stair or shaft opening that is not protected by a compliant guardrail or cover.',
        ['elevator-shaft-open', 'stair-caution-tape', 'stair-open'],
        'The open elevator shaft, the stair opening "protected" with caution tape, and the open stair. Caution tape is a reminder, not a guardrail. The railed stair is compliant.',
        '1926.501(b)(4); 1926.502(b)'),
      hot('x07b', 'm3', 'shaft',
        'Level 2 interior. Select every hole cover or wall opening that fails Subpart M.',
        ['cover-displaced', 'wall-opening-low'],
        'The shifted cover and the window opening with a sill under 39 in above a 14 ft drop. Covers must be secured against displacement. Wall openings with a low sill need a guardrail, net or PFAS. The cleated, marked cover passes.',
        '1926.502(i)(3); 1926.501(b)(14)'),
      hot('x07c', 'm3', 'shaft',
        'Level 2 interior. Select every place where someone put up something that looks like protection but does not meet the rules.',
        ['stair-caution-tape', 'cover-displaced'],
        'The caution tape at the stair and the cover that has slid off its hole. Both look handled from across the floor, which is exactly why they get people hurt. The proper stair rail and the secured cover are fine.',
        '1926.502(b); 1926.502(i)(3)')
    ] },

    { id: 'x08', area: 'm3', critical: false, scenario: true, tag: 'definitions', pool: [
      mc('x08a', 'm3',
        'On Level 2 a plumber leaves an uncovered slab penetration 3 in × 10 in, 14 ft above the level below. Does Subpart M treat it as a hole?',
        ['No, a person cannot fall through a 3 in gap',
         'No, only gaps 12 in or larger count as holes',
         '+Yes, a hole is any gap or void 2 in or more in its least dimension',
         'Only if it is on the roof'],
        'Yes. A hole is a gap or void 2 in or more in its least dimension. Small holes still need covers to keep people from tripping or stepping into them and to stop things falling through.',
        '1926.500(b); 1926.501(b)(4)(ii)'),
      mc('x08b', 'm3',
        'A Level 2 window opening is 5 ft wide and 6 ft tall. The sill is 30 in above the floor and the ground outside is 14 ft below. Does Subpart M require protection?',
        ['No, the sill acts as a guardrail',
         'Only if the sill is lower than 21 in',
         '+Yes, it is a wall opening with the bottom edge under 39 in and a drop of 6 ft or more outside',
         'Only on the third floor and above'],
        'Yes. A wall opening whose bottom edge is less than 39 in above the floor, with the outside bottom edge 6 ft or more above the lower level, needs a guardrail, safety net or PFAS.',
        '1926.501(b)(14); 1926.500(b)'),
      mc('x08c', 'm3',
        'Ray\'s crew is forming a footing next to an open edge of the loading dock. The dock drops 4 ft to the slab and there is no equipment or anything dangerous below. Does Subpart M require fall protection at that edge?',
        ['Yes, any edge needs a guardrail',
         '+No, the construction trigger height is 6 ft, but it changes if dangerous equipment is below',
         'Yes, because it is next to a loading area',
         'No, edges never need protection under 10 ft'],
        'No. The Subpart M trigger is 6 ft. The exception to know: if workers are above dangerous equipment, they need protection at any height. Keep watching for that change.',
        '1926.501(b)(1); 1926.501(b)(8)')
    ] },

    { id: 'x09', area: 'm3', critical: false, scenario: true, tag: 'predictable hazards', pool: [
      mc('x09a', 'm3',
        'Today the Level 3 deck is solid slab behind cable rail. Tomorrow the shoring crew strips forms in the east bay and the MEP crew starts core drilling. What belongs in Tasha\'s plan today?',
        ['Nothing yet. Inspect the new hazards once they appear',
         'Remind both crews at the huddle to watch for new holes',
         '+Line up covers and rail for the openings that will appear, and set who installs them before those crews start',
         'Wait for the safety manager\'s weekly walk'],
        'Plan for the openings before they exist. Predictable hazards are part of the competent person definition. Covers cut, marked and staged, and someone named to install them, means the hole is protected the minute it appears.',
        '1926.32(f); 1926.502(i)'),
      mc('x09b', 'm3',
        'Tomorrow the roofers move the warning line to reach the east side of the roof, where the parapet is only 24 in high. What predictable hazard should Tasha plan for today?',
        ['None. A parapet counts as edge protection',
         '+Workers near a parapet too low to count as a guardrail, so they need guardrail, a net or PFAS on that side',
         'The warning line rope may fade in the sun',
         'Roofers might track debris onto the skylights'],
        'The east parapet is 24 in, below the 39 in minimum for a top rail, so it is an unprotected edge. Plan the protection now so the crew does not work beside it tomorrow on the assumption that the parapet will stop them.',
        '1926.502(b)(1); 1926.501(b)(10)'),
      mc('x09c', 'm3',
        'Next Tuesday a steel delivery will need a section of Level 4 perimeter cable pulled for the landing zone. What does Tasha plan this week?',
        ['Nothing until Tuesday morning',
         'Tell the crane operator to land the steel slowly',
         '+How workers at the open section will be protected (rated anchors and PFAS), and who puts the rail back before the crew leaves',
         'Pull the rail Monday so the delivery goes faster'],
        'Plan the open-edge protection and the rail reinstallation now. A landing zone is a predictable, temporary unprotected edge. The plan names the anchors, the gear and the person who closes the gap.',
        '1926.32(f); 1926.501(b)(1)')
    ] },

    { id: 'x10', area: 'm3', critical: false, scenario: false, tag: 'scope', pool: [
      mc('x10a', 'm3',
        'The masons are working from a frame scaffold along the north wall. Which OSHA subpart sets the fall protection rules for the scaffold?',
        ['Subpart M', '+Subpart L', 'Subpart R', 'Subpart X'],
        'Subpart L covers scaffolds, including scaffold fall protection. Subpart M points you there. Bring in the scaffold competent person.',
        '1926.500(a)(2); Subpart L'),
      mc('x10b', 'm3',
        'A worker is on a portable extension ladder to reach the Level 2 ceiling. Which OSHA subpart covers the ladder?',
        ['Subpart M', 'Subpart L', 'Subpart R', '+Subpart X'],
        'Subpart X covers stairways and ladders. Subpart M does not set ladder rules, but you still notice when a ladder puts someone at an unprotected edge.',
        '1926.500(a)(2); Subpart X'),
      mc('x10c', 'm3',
        'The ironworkers are connecting beams on Level 4. Which OSHA subpart sets their fall protection rules?',
        ['Subpart M', 'Subpart L', '+Subpart R', 'Subpart X'],
        'Subpart R covers steel erection, including connector and decking fall protection. Once the steel is up and your crew is working on the deck, you are back under Subpart M.',
        '1926.500(a)(2); Subpart R')
    ] },

    /* =====================================================================
       MODULE 4 — Picking the right system (7 slots, 6 scenario, 2 critical)
       ===================================================================== */
    { id: 'x11', area: 'm4', critical: true, scenario: true, tag: 'system selection', pool: [
      mc('x11a', 'm4',
        'Ray: "Pull the cable rail on the east side of Level 3 for the pour and I\'ll put Dee on as safety monitor. It\'s quicker." Is a safety monitor alone allowed for this deck pour?',
        ['Yes, if the monitor is a competent person',
         'Yes, if the monitor has no other duties',
         '+No, monitoring alone is only allowed for roofing on low-slope roofs 50 ft wide or less, or as part of a written fall protection plan',
         'Yes, if the pour takes less than an hour'],
        'No. A deck pour is not roofing work, and there is no 1926.502(k) plan here. The rail stays up, or workers at the edge go on PFAS or behind a net. Monitoring alone is only allowed for low-slope roofing on roofs 50 ft wide or less, or within a written plan.',
        '1926.501(b)(1); 1926.501(b)(10); 1926.502(h); 1926.502(k)'),
      mc('x11b', 'm4',
        'The Riverside roof is 96 ft wide. Roofers are installing TPO 30 ft from the edge. Marco says: "Just put Ray on as safety monitor, skip the warning line." What does Tasha say?',
        ['That works if Ray stays on the same roof surface',
         '+Not allowed. The roof is wider than 50 ft, so a monitor needs a warning line, or use guardrail, nets or PFAS',
         'That works as long as Ray can see the whole crew',
         'Not allowed, because safety monitors can never be used on roofs'],
        'Monitoring alone is only allowed on low-slope roofs 50 ft wide or less. At 96 ft wide, Riverside needs a warning line plus a monitor, guardrail, a net or PFAS.',
        '1926.501(b)(10); 1926.502(h)'),
      mc('x11c', 'm4',
        'The entrance canopy at Riverside is a low-slope roof 40 ft wide by 60 ft long. The roofing foreman wants to protect his crew with a safety monitor alone while they install membrane. Is that allowed?',
        ['+Yes. It is low-slope roofing on a roof 50 ft wide or less, so a competent-person monitor with no other duties is allowed',
         'No. A safety monitor always needs a warning line',
         'No. Only guardrails are allowed on roofs',
         'Yes, but only if every roofer also wears a harness clipped to nothing'],
        'Yes. Low-slope roofing on a roof 50 ft wide or less may use a safety monitoring system alone. The monitor must be a competent person on the same surface, within sight and voice, with no other duties.',
        '1926.501(b)(10); 1926.502(h)')
    ] },

    { id: 'x12', area: 'm4', critical: true, scenario: true, tag: 'system selection', pool: [
      mc('x12a', 'm4',
        'The HVAC crew will work within 10 ft of the two atrium skylights on the Riverside roof all week. Which protection meets Subpart M?',
        ['Caution tape around each skylight at 42 in',
         'Tell the crew to stay 6 ft away. Skylight domes will hold a person',
         '+A secured, marked cover or screen that holds at least twice the load, or a guardrail around each skylight',
         'A warning line 2 ft from each skylight'],
        'Skylights are holes. Protect them with a cover or screen rated for twice the load, secured and marked, or with a guardrail. PFAS is also allowed. Domes are not designed to hold a falling worker, and tape is not protection.',
        '1926.501(b)(4)(i); 1926.502(i)'),
      mc('x12b', 'm4',
        'Laborers will pour and finish along the completed Level 2 deck perimeter for two weeks, 14 ft above grade. Which choice is compliant and sits highest on the hierarchy?',
        ['Each worker ties off to the rebar at their feet',
         '+A perimeter guardrail: top rail at 42 in ± 3 in that holds 200 lb, with a midrail',
         'A safety monitor watching the edge',
         'A warning line 6 ft back from the edge'],
        'A guardrail is passive protection. It protects everyone without anyone having to clip in, and it is compliant here. Rebar is not a rated anchor. A monitor alone is not allowed on a deck. Warning lines are a roofing system.',
        '1926.501(b)(1); 1926.502(b)'),
      mc('x12c', 'm4',
        'The Level 2 elevator shaft is open for a week while the elevator contractor is off site. Laborers walk past it all day. Which protection meets Subpart M?',
        ['Caution tape across the opening at 42 in',
         'One 2x4 at 42 in with no midrail',
         'An orange plastic snow fence zip-tied across the opening',
         '+A guardrail across the opening: top rail at 42 in ± 3 in that holds 200 lb, plus a midrail'],
        'A real guardrail system (or a secured, marked cover rated for twice the load). Tape and plastic fencing will not hold 200 lb. A single 2x4 is missing the midrail.',
        '1926.501(b)(4); 1926.502(b)')
    ] },

    { id: 'x13', area: 'm4', critical: false, scenario: true, tag: 'guardrail specs', pool: [
      mc('x13a', 'm4',
        'Tasha measures the Level 3 cable rail at mid-span with no load on it: the top cable is 37 in above the deck. What is her call?',
        ['Fine. Anything over 36 in passes',
         'Fine. Cable rails get an extra 6 in allowance',
         '+Out of spec. The top rail must be 39 to 45 in, so tension or raise it before work continues',
         'Out of spec only if it is under 30 in'],
        'Out of spec. The top rail is 42 in ± 3 in, so 39 to 45 in. Sagging cable is a common miss. Tension it, add stanchions or raise it.',
        '1926.502(b)(1)'),
      mc('x13b', 'm4',
        'A crew built a 2x4 guardrail around the Level 2 stair opening. The top rail is at 43 in. There is no midrail and no wall below. What is Tasha\'s call?',
        ['Compliant, because the top rail height is right',
         '+Not compliant. It needs a midrail midway, since there is no wall or parapet at least 21 in high',
         'Compliant, because stair openings do not need midrails',
         'Not compliant, because the top rail must be exactly 42 in'],
        'It needs a midrail (or screens or mesh) halfway between the top rail and the floor when there is no wall or parapet at least 21 in high. 43 in is within 42 ± 3.',
        '1926.502(b)(2)'),
      mc('x13c', 'm4',
        'Checking new perimeter rail, Tasha applies a 200 lb load outward and downward at mid-span. The top rail drops to 38 in above the deck. What is her call?',
        ['Pass. It held the load',
         'Pass. The 39 in limit only applies with no load on the rail',
         '+Fail. Under a 200 lb load the top edge cannot deflect below 39 in',
         'Pass, because 38 in is within the ± 3 in tolerance'],
        'Fail. The top rail has to take 200 lb and stay at 39 in or higher while loaded. 38 in is below the minimum.',
        '1926.502(b)(3); 1926.502(b)(4)')
    ] },

    { id: 'x14', area: 'm4', critical: false, scenario: true, tag: 'covers', pool: [
      multi('x14a', 'm4',
        'A plumber covered a 24 in floor hole on Level 2 with a scrap of plywood. Select everything the cover needs to be compliant.',
        ['+Holds at least twice the weight of the workers, equipment and materials that could be on it',
         '+Secured so it cannot be kicked or blown off',
         '+Marked HOLE or COVER, or color-coded',
         'Painted the same color as the deck so it does not draw attention',
         'Signed off by a qualified person'],
        'Twice the load, secured against displacement, and marked or color-coded. A cover that blends in is the opposite of what you want, and a qualified person does not need to sign it off.',
        '1926.502(i)(2)-(4)'),
      multi('x14b', 'm4',
        'A cover over a utility pit at the loading area will have scissor lifts and delivery trucks driving across it. Select everything this cover must meet.',
        ['+Holds at least twice the maximum axle load of the largest vehicle expected to cross it',
         '+Secured against displacement',
         '+Marked HOLE or COVER, or color-coded',
         'Holds at least twice the weight of one worker',
         'Removed each night so trucks can see the pit'],
        'Covers in roadways and vehicle aisles must hold twice the maximum axle load. Every cover is also secured and marked. Twice one worker is the wrong load for a driveway.',
        '1926.502(i)(1); 1926.502(i)(3)-(4)'),
      multi('x14c', 'm4',
        'On her Level 3 walk, Tasha checks the hole covers. Select every condition that means a cover must be fixed or replaced before work continues.',
        ['+No HOLE or COVER marking and no color code',
         '+It slides when kicked; no cleats or fasteners',
         '+The plywood is cracked and delaminating, so its load rating is in doubt',
         'Marked COVER and held in place with cleats',
         'Painted with high-visibility orange and marked HOLE'],
        'Unmarked, unsecured and damaged covers all fail. A cover that is marked and cleated in place is doing its job.',
        '1926.502(i)(2)-(4)')
    ] },

    { id: 'x15', area: 'm4', critical: false, scenario: true, tag: 'hierarchy', pool: [
      mc('x15a', 'm4',
        'Ray\'s crew needs to fasten a steel sign bracket to the Level 2 slab edge. Which option sits highest on the hierarchy of fall protection?',
        ['+Attach the bracket to the panel on the ground and lift it into place, so nobody works at the edge',
         'Work behind a guardrail at the edge',
         'Use a restraint lanyard to keep workers back from the edge',
         'Use PFAS with an overhead SRL'],
        'Elimination wins. If the work can be done on the ground, no one is exposed. After that comes passive protection (guardrail), then restraint, then fall arrest, then administrative controls.',
        'ANSI/ASSP Z359.2 (hierarchy of fall protection); ANSI/ASSP A10.32'),
      mc('x15b', 'm4',
        'The roofers need to work near the 24 in east parapet for two days. Which option sits highest on the hierarchy?',
        ['A safety monitor watching the crew',
         '+Add a guardrail system on the parapet so the edge is protected to 42 in',
         'Travel-restraint lanyards for each roofer',
         'PFAS with SRLs on a roof anchor'],
        'Passive protection (the guardrail) protects everyone without relying on each person clipping in right. It ranks above restraint and arrest. A monitor is administrative and ranks lowest.',
        'ANSI/ASSP Z359.2; 1926.502(b)'),
      mc('x15c', 'm4',
        'Tasha can protect Dee at the roof edge two ways, both rated and rigged right: a restraint setup that keeps Dee 3 ft from the edge, or an SRL that would catch her after she goes over. Which ranks higher, and why?',
        ['The SRL, because it lets Dee reach the edge',
         '+Restraint, because it prevents the fall instead of stopping one already happening',
         'They rank the same because both use a harness',
         'The SRL, because fall arrest always beats restraint'],
        'Restraint. It keeps Dee from reaching the edge, so there is no fall, no arrest forces and no rescue. Fall arrest is the backup when you cannot prevent the fall.',
        'ANSI/ASSP Z359.2; ANSI/ASSP Z359.6')
    ] },

    { id: 'x16', area: 'm4', critical: false, scenario: true, tag: 'warning lines', pool: [
      mc('x16a', 'm4',
        'The roofers set the Riverside warning line 4 ft from the roof edge, with no mechanical equipment in use. What is Tasha\'s call?',
        ['Fine. Warning lines can be 3 ft from the edge',
         'Fine, as long as it is flagged',
         '+Move it. A warning line must be at least 6 ft from the edge',
         'Move it to at least 15 ft'],
        'At least 6 ft from the edge. With mechanical equipment the line goes 6 ft back parallel to the direction the equipment runs and 10 ft back perpendicular to it.',
        '1926.502(f)(1)'),
      mc('x16b', 'm4',
        'The warning line rope sags to 28 in above the roof between stanchions. What is Tasha\'s call?',
        ['Fine. Sag does not count',
         '+Fix it. The rope has to stay between 34 and 39 in high, including sag',
         'Fine, as long as it is flagged every 6 ft',
         'Fix it. The rope has to be exactly 42 in'],
        'The lowest point, sag included, cannot be below 34 in, and the highest point cannot be above 39 in. Tighten it or add stanchions.',
        '1926.502(f)(2)(iii)'),
      mc('x16c', 'm4',
        'A roofer needs to go outside the warning line to install edge flashing on the 96 ft wide Riverside roof. What has to be true?',
        ['Anyone can go outside the line for a quick task',
         'No protection is needed. The line already warned him',
         '+Only workers doing roofing work go outside the line, and they need guardrail, a net, PFAS or a safety monitor while they are there',
         'He can clip a 6 ft lanyard to a warning line stanchion'],
        'Only roofing work happens between the line and the edge, and those roofers need protection there. Warning line stanchions are not anchors.',
        '1926.502(f)(3); 1926.501(b)(10)')
    ] },

    { id: 'x17', area: 'm4', critical: false, scenario: false, tag: 'fall protection plan', pool: [
      mc('x17a', 'm4',
        'When can a written fall protection plan replace conventional fall protection?',
        ['Any time guardrails slow the job down',
         'For any task shorter than two hours',
         '+Only for leading edge work, precast concrete erection or residential construction, when conventional protection is infeasible or creates a greater hazard',
         'For roofing on roofs wider than 50 ft'],
        'Only those three kinds of work, and only when the employer can show conventional protection is infeasible or creates a greater hazard. It is not a schedule tool.',
        '1926.502(k); 1926.501(b)(2), (b)(12), (b)(13)'),
      mc('x17b', 'm4',
        'Who must prepare a written fall protection plan under 1926.502(k)?',
        ['The competent person on site',
         'The superintendent',
         '+A qualified person, and the plan must be specific to the site',
         'Any foreman with an OSHA 30 card'],
        'A qualified person prepares it for that site. The competent person supervises its implementation.',
        '1926.502(k)(1); 1926.502(k)(4)'),
      mc('x17c', 'm4',
        'Which statement about a 1926.502(k) fall protection plan is true?',
        ['It can be copied from another job if the work is similar',
         'It allows any task to skip conventional protection',
         'Once written, it does not need updating during the job',
         '+It must be site-specific, prepared by a qualified person, kept at the job site, and implemented under a competent person\'s supervision'],
        'Site-specific, written by a qualified person, kept current and on site, and carried out under a competent person. A copied plan from another job does not meet the standard.',
        '1926.502(k)(1)-(4)')
    ] },

    /* =====================================================================
       MODULE 5 — Anchors, connectors and clearance (7 slots, 5 scenario, 2 critical)
       ===================================================================== */
    { id: 'x18', area: 'm5', critical: true, scenario: true, tag: 'anchor strength', pool: [
      mc('x18a', 'm5',
        'On Level 2, Dee wants to clip her lanyard to a ¾ in electrical conduit strapped to the underside of the Level 3 deck. Does Tasha approve it as an anchorage?',
        ['Approve it. It is strapped every 8 ft',
         'Approve it, but only for an SRL',
         '+Reject it. It is not rated for 5,000 lb per worker and was not designed by a qualified person with a safety factor of 2',
         'Approve it if Dee keeps her lanyard short'],
        'Reject. An anchorage must hold 5,000 lb per worker attached, or be designed, installed and used under a qualified person with a safety factor of at least two. Conduit is neither.',
        '1926.502(d)(15)'),
      mc('x18b', 'm5',
        'Two workers want to clip into one beam clamp on a W-beam. The clamp is rated 5,000 lb for one person. What is Tasha\'s call?',
        ['Fine. 5,000 lb is plenty for two people',
         '+Not for two. Each worker needs their own 5,000 lb anchorage unless a qualified person designs it for two with a safety factor of 2',
         'Fine, as long as both use SRLs',
         'Fine, as long as they do not fall at the same time'],
        'Not for two. The requirement is 5,000 lb per employee attached, or a qualified-person design with a safety factor of at least two. Give the second worker a second rated anchor.',
        '1926.502(d)(15)'),
      mc('x18c', 'm5',
        'Tasha has to pick the anchorage for Dee\'s PFAS on Level 4. Which one is acceptable as installed?',
        ['The top cable of the perimeter guardrail',
         'A roof drain pipe at the slab edge',
         'A ½ in rebar dowel sticking up out of the slab',
         '+A beam clamp on a W14 steel beam, rated 5,000 lb and installed per the manufacturer\'s instructions'],
        'The rated beam clamp. Guardrails cannot be used as anchors, and pipe and rebar are not rated or engineered for a fall arrest load.',
        '1926.502(d)(15); 1926.502(d)(23)')
    ] },

    { id: 'x19', area: 'm5', critical: true, scenario: true, tag: 'clearance', pool: [
      num('x19a', 'm5',
        'Dee clips a 6 ft shock-absorbing lanyard to an embedded anchor at her feet (anchor height 0 ft) on the Level 3 deck edge. Deceleration distance 3.5 ft, harness stretch 1 ft, D-ring 5 ft above her feet, safety margin 2 ft. ' + CLEAR + ' How many feet of clearance does she need below the deck?',
        17.5, 0.25, 'ft',
        '17.5 ft: 6 + 3.5 + 1 + 5 − 0 + 2. The slab below is only 14 ft down, so Dee hits it. Her free fall would also be 11 ft, well over the 6 ft limit. Fix it with an overhead anchor or an overhead SRL.',
        '1926.502(d)(16)(iii)-(iv)'),
      num('x19b', 'm5',
        'Dee moves her 6 ft shock-absorbing lanyard to a beam clamp on the steel 7 ft above the Level 3 deck (anchor height 7 ft). Deceleration distance 3.5 ft, harness stretch 1 ft, D-ring 5 ft above her feet, safety margin 2 ft. ' + CLEAR + ' How many feet of clearance does she need below the deck?',
        10.5, 0.25, 'ft',
        '10.5 ft: 6 + 3.5 + 1 + 5 − 7 + 2. With 14 ft to the slab below, she clears it with 3.5 ft to spare. Free fall drops to 4 ft. Raising the anchor is the fastest clearance fix.',
        '1926.502(d)(16)(iii)-(iv)'),
      num('x19c', 'm5',
        'Ray ties a 6 ft shock-absorbing lanyard to a rated column anchor at his D-ring height, 5 ft above the deck. Deceleration distance 3.5 ft, harness stretch 1 ft, D-ring 5 ft above his feet, safety margin 2 ft. ' + CLEAR + ' How many feet of clearance does he need below the deck?',
        12.5, 0.25, 'ft',
        '12.5 ft: 6 + 3.5 + 1 + 5 − 5 + 2. With 14 ft available he clears by 1.5 ft. Drop that anchor to his feet and he would need 17.5 ft.',
        '1926.502(d)(16)(iii)-(iv)')
    ] },

    { id: 'x20', area: 'm5', critical: false, scenario: false, tag: 'PFAS performance', pool: [
      mc('x20a', 'm5',
        'A personal fall arrest system must be rigged so the worker can free fall no more than how far?',
        ['2 ft',
         '+6 ft, and not contact any lower level',
         '8 ft, if the lanyard has an energy absorber',
         'Any distance, if the anchor holds 5,000 lb'],
        '6 ft, and never far enough to contact a lower level. Both conditions apply at the same time.',
        '1926.502(d)(16)(iii)'),
      mc('x20b', 'm5',
        'What is the maximum deceleration distance a personal fall arrest system may allow?',
        ['2 ft', '+3.5 ft', '4.5 ft', '6 ft'],
        '3.5 ft. That is why the clearance formula uses 3.5 ft for deceleration.',
        '1926.502(d)(16)(iv)'),
      mc('x20c', 'm5',
        'With a full body harness, what is the maximum arresting force a personal fall arrest system may put on the worker?',
        ['900 lb', '+1,800 lb', '3,600 lb', '5,000 lb'],
        '1,800 lb with a body harness. 5,000 lb is the anchorage and connector strength, and 3,600 lb is the proof test for snaphooks and D-rings.',
        '1926.502(d)(16)(ii)')
    ] },

