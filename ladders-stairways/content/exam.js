/* ==========================================================================
   Final exam — Ladders & Stairways. 15 slots × 3 interchangeable questions (45 items).
   Blueprint (docs/ladders-stairways/BUILD-SPEC.md §4): M1 3 · M2 4 · M3 5 · M4 3 = 15.
   Critical slots (3): x05 stair rail / handrail at 4+ risers or > 30 in ·
   x09 extension ladder to a landing (3 ft above or secured + grab device, at 1:4) ·
   x14 defective ladder: tag "Do Not Use" and withdraw.
   Scenario/judgment slots: 14 (flagged scenario: true).
   Option shorthand: a leading "+" marks a correct option (stripped at load).
   Numeric base distances = working length ÷ 4 (1926.1053(b)(5)(i)).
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
    if (options.every(function (o) { return /^(\d|Type)/.test(o.text); })) return options;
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

  var slots = [

    /* =====================================================================
       MODULE 1 — Access and the right ladder (3 slots)
       ===================================================================== */
    { id: 'x01', area: 'm1', critical: false, scenario: true, tag: '19-inch rule', pool: [
      mc('x01a', 'm1',
        'The Riverside loading dock sits 24 in above the drive. Crews step up and down it all day carrying material. There is no ramp or hoist. What does the job need there?',
        ['Nothing: 24 in is under the 6 ft fall protection trigger',
         '+A stairway or ladder, because the break in elevation is 19 in or more',
         'A guardrail along the dock edge, and that is all',
         'A warning sign telling people to watch their step'],
        'A break in elevation of 19 in or more at a personnel point of access needs a stairway or ladder, unless there is a ramp, runway, sloped embankment or personnel hoist. The 6 ft number is the fall protection trigger, not the access rule.',
        '1926.1051(a)'),
      mc('x01b', 'm1',
        'Nate\'s crew steps over a 16 in concrete curb to get into the Level 1 electrical room. Does Subpart X require a stairway or ladder at that curb?',
        ['Yes: any change in level needs a stair or ladder',
         'Yes: any change in level over 12 in needs one',
         '+No: the rule starts at a break in elevation of 19 in or more',
         'Only if more than 25 people use it'],
        'A stairway or ladder is required where the break in elevation is 19 in or more. A 16 in curb is under that. Keep it clear and visible so nobody trips over it.',
        '1926.1051(a)'),
      mc('x01c', 'm1',
        'The Level 2 mechanical mezzanine is 8 ft up. Marco asks whether the crew really needs a ladder there, since the sprinkler fitters "just climb the duct rack." What do you tell him?',
        ['The duct rack is fine if the fitters wear gloves',
         'A ladder is only required above 10 ft',
         '+A stairway or ladder is required: 8 ft is well over the 19 in break in elevation, and a duct rack is not a ladder',
         'Only the competent person may use the mezzanine'],
        'Any personnel point of access with a break of 19 in or more needs a stairway or ladder (or a ramp, runway, embankment or personnel hoist). Climbing a rack is not an access method.',
        '1926.1051(a)')
    ] },

    { id: 'x02', area: 'm1', critical: false, scenario: true, tag: 'access points', pool: [
      mc('x02a', 'm1',
        'At 7:05 a.m., 14 drywallers and 6 electricians need to go up and down to the Level 2 mezzanine at the same time, carrying material both ways. There is one single extension ladder. Nate says, "They\'ll take turns." What does the job need?',
        ['Nothing more: there are fewer than 25 people',
         '+A double-cleated ladder or two or more separate ladders, because the ladder serves simultaneous two-way traffic',
         'A second single ladder only once the crew reaches 25',
         'A spotter at the base of the single ladder'],
        'Two triggers, either one is enough: 25 or more employees using ladders as the only access, or a ladder serving simultaneous two-way traffic. Twenty people going up and down at once is two-way traffic.',
        '1926.1051(a)(2)'),
      mc('x02b', 'm1',
        'A job-made ladder is the only way in and out of a pit where 28 workers are setting forms. Traffic is mostly one way at shift start and end. What does the standard require?',
        ['+A double-cleated ladder or two or more separate ladders, because 25 or more employees depend on it',
         'One single-cleat ladder is fine if traffic is one way',
         'A ladder is not required in a pit',
         'A stairway, because ladders are not allowed for more than 10 workers'],
        'When ladders are the only means of access or exit for 25 or more employees, provide a double-cleated ladder or two or more separate ladders.',
        '1926.1051(a)(2)'),
      mc('x02c', 'm1',
        'Stair 1 is the only point of access to Level 3. The plumbers have staged a pallet of pipe on the Level 3 landing that blocks half the opening. What is the right move?',
        ['Leave it: half the opening is still open',
         'Post a sign asking people to squeeze past carefully',
         '+Clear it now. If the work truly must restrict passage, provide and use a second point of access',
         'Close Stair 1 until the plumbers finish'],
        'A single point of access between levels must be kept clear. If work or equipment restricts free passage, a second point of access has to be provided and used.',
        '1926.1051(a)(3)')
    ] },

    { id: 'x03', area: 'm1', critical: false, scenario: true, tag: 'ladder selection', pool: [
      mc('x03a', 'm1',
        'Rosa needs a stepladder to pull wire above an open, energized panel on Level 4. The gang box has an aluminum stepladder and a fiberglass one, both Type IA. Which one, and why?',
        ['Aluminum: it is lighter and easier to set up',
         'Either one, as long as she wears rubber gloves',
         '+Fiberglass: where she or the ladder could contact exposed energized parts, the ladder needs nonconductive side rails',
         'Neither: no ladder may be used within 10 ft of a panel'],
        'Ladders need nonconductive side rails if the worker or the ladder could contact exposed energized electrical equipment. Gloves do not make a metal ladder safe.',
        '1926.1053(b)(12)'),
      mc('x03b', 'm1',
        'Dee weighs 190 lb. With boots, tool belt and PPE that is 215 lb, and she will have a 30 lb box of fittings with her on the ladder. Which duty rating is the minimum that covers her?',
        ['Type III (200 lb)',
         'Type II (225 lb)',
         '+Type I (250 lb)',
         'Any type, as long as she is careful'],
        'Duty rating covers the person plus clothing, PPE, tools and materials: 215 + 30 = 245 lb. Type II (225) and Type III (200) are too light; Type I (250 lb) is the minimum. Better still: haul the box on a hand line.',
        '1926.1053(b)(3); ANSI A14 duty ratings'),
      mc('x03c', 'm1',
        'A new hire shows up with a household stepladder labeled "Type III, 200 lb." He weighs 230 lb before tools. What do you do?',
        ['Let him use it for light work only',
         '+Keep it off the job: the load is over its rated capacity. Issue a Type I or IA ladder',
         'Let him use it if a second worker holds the base',
         'Tape the label over so nobody notices'],
        'A ladder may not be loaded beyond its maximum intended load or the manufacturer\'s rated capacity. Type III is light-duty household equipment; our jobs use Type I or better.',
        '1926.1053(b)(3); ANSI A14 duty ratings')
    ] },

    /* =====================================================================
       MODULE 2 — Stairways (4 slots, 1 critical)
       ===================================================================== */
    { id: 'x04', area: 'm2', critical: false, scenario: true, tag: 'hotspot stair', pool: [
      hot('x04a', 'm2', 'stair',
        'Stair 2, 6:40 a.m. Select every missing rail or guardrail on this stairway and its landing.',
        ['stairrail-missing', 'handrail-missing', 'landing-edge-open'],
        'The open side with no stairrail, the flight with no handrail, and the landing side with no guardrail. Stairways with 4 or more risers or rising more than 30 in need a handrail and a stairrail on each unprotected side; landings need guardrails. The railed flight is fine.',
        '1926.1052(c)(1); 1926.1052(c)(12)'),
      hot('x04b', 'm2', 'stair',
        'Stair 2, 6:40 a.m. Select every condition that should stop foot traffic or be fixed before anyone uses this stair.',
        ['pan-unfilled-in-use', 'door-swing-landing', 'stair-materials'],
        'Empty pans in use, a door that swings over the stair with no platform, and material stored on the treads. Pans need wood or solid fill to the top edge before foot traffic; the door swing must leave at least 20 in of platform; the stair must stay clear. Wood-filled pans are fine.',
        '1926.1052(b)(1); 1926.1052(a)(4); 1926.1051(a)(3)'),
      hot('x04c', 'm2', 'stair',
        'Stair 2, 6:40 a.m. Select every hazard that could drop a worker over a side or edge of this stair.',
        ['stairrail-missing', 'landing-edge-open'],
        'The stair side with no stairrail and the landing edge with no guardrail. A stairway side needs a stairrail (or a wall) at least 36 in high; a landing edge needs a guardrail.',
        '1926.1052(c)(1)(ii); 1926.1052(c)(12)')
    ] },

    { id: 'x05', area: 'm2', critical: true, scenario: true, tag: 'stair rails required', pool: [
      mc('x05a', 'm2',
        'A temporary wood stair from the loading dock to the Level 1 slab has 3 risers and rises 33 in. One side is open. Does it need rails?',
        ['No: it has fewer than 4 risers',
         '+Yes: it rises more than 30 in, so it needs at least one handrail and a stairrail on the open side',
         'Only a handrail; stairrails start at 4 risers',
         'No: temporary stairs are exempt'],
        'The trigger is 4 or more risers OR a rise of more than 30 in, whichever is less. 33 in is over 30, so the stair needs at least one handrail and one stairrail system along each unprotected side.',
        '1926.1052(c)(1)'),
      mc('x05b', 'm2',
        'Stair 2 has 9 risers between Level 2 and the landing. The ironworkers pulled the stairrail on the open side to land a beam and left. Dee is about to carry studs up. What is the call?',
        ['Let Dee go up, keeping to the wall side',
         'Tape off the open side with caution tape and let traffic continue',
         '+Stop traffic on that flight until the stairrail is back, or route the crew to Stair 1',
         'Have Dee carry fewer studs'],
        'Nine risers is well over the trigger. Every unprotected side needs a stairrail system, plus at least one handrail. Caution tape is not a rail. Close the flight or reroute until the rail is back.',
        '1926.1052(c)(1)'),
      mc('x05c', 'm2',
        'Which stairway on Riverside needs at least one handrail and a stairrail along each unprotected side?',
        ['A 2-riser step up into the trailer, 14 in total rise',
         '+A 5-riser stair from the mezzanine to Level 2, open on one side',
         'A 3-riser stair rising 21 in, walls on both sides',
         'None: rails are only required on permanent stairs'],
        'Four or more risers or more than 30 in of rise, whichever is less, triggers at least one handrail and a stairrail on every unprotected side. Five risers with an open side qualifies.',
        '1926.1052(c)(1)')
    ] },

    { id: 'x06', area: 'm2', critical: false, scenario: true, tag: 'pan stairs', pool: [
      mc('x06a', 'm2',
        'Stair 2 is steel pan stairs; concrete fill is scheduled next week. Nate wants his crew to use it now to carry board up. What has to happen first?',
        ['Nothing: pans are steel and strong enough to walk on',
         'Post a "use at your own risk" sign',
         '+Fit the pans with wood or other solid material at least to the top edge of each pan, or keep foot traffic off',
         'Only allow traffic going up, not down'],
        'Foot traffic is prohibited on pan stairs waiting for fill, except for stair construction, unless the pans are temporarily filled with wood or other solid material at least to the top edge of each pan.',
        '1926.1052(b)(1)'),
      mc('x06b', 'm2',
        'The stair crew is still setting pan treads on Stair 2. Who may walk the empty pans?',
        ['Anyone carrying light loads',
         '+Only the workers building the stair, as part of stair construction',
         'Nobody, ever, including the stair crew',
         'Anyone wearing slip-resistant boots'],
        'The prohibition on foot traffic over unfilled pans has one exception: during stair construction. Everyone else waits for wood or solid fill to the top of each pan.',
        '1926.1052(b)(1)'),
      mc('x06c', 'm2',
        'A skeleton metal stair has stringers and landings framed but no treads. Ray says, "Throw a couple of planks on and we\'re good." What does the standard require before anyone uses it?',
        ['Two planks per tread are enough',
         '+Secured temporary treads and landings that cover the full width and depth of the stair and landing area',
         'A rope handrail on each side',
         'Nothing, as long as only the foreman uses it'],
        'Skeleton metal stairs cannot be used until treads and landings are secured in place, or secured temporary treads of wood or solid material cover the full width and depth.',
        '1926.1052(b)(2); 1926.1052(b)(3)')
    ] },

    { id: 'x07', area: 'm2', critical: false, scenario: true, tag: 'rails, landings, doors', pool: [
      multi('x07a', 'm2',
        'You are checking a new temporary handrail on Stair 2. Select every measurement that meets the standard.',
        ['+Handrail top 34 in above the tread at the nosing line',
         'Handrail top 40 in above the tread',
         '+3 in clear between the handrail and the wall',
         'Handrail 1½ in from the wall so it does not stick out',
         '+Withstands 200 lb pushed down or out within 2 in of the top'],
        'Handrails are 30 to 37 in high, need at least 3 in clearance from walls and other objects, and must hold 200 lb in any downward or outward direction within 2 in of the top edge.',
        '1926.1052(c)(5); 1926.1052(c)(6); 1926.1052(c)(11)'),
      multi('x07b', 'm2',
        'Select every statement about stairway landings that is correct.',
        ['+Temporary stairs need a landing at every 12 ft or less of vertical rise',
         '+A landing is at least 30 in in the direction of travel and 22 in wide',
         'Landings only need guardrails above 6 ft',
         '+Unprotected sides and edges of stairway landings need guardrail systems',
         'A door may swing across the landing as long as it opens slowly'],
        'Landings every 12 ft of rise or less, at least 30 in deep and 22 in wide, with guardrails on unprotected sides. A door opening onto a stair needs a platform, and its swing cannot reduce the platform to less than 20 in.',
        '1926.1052(a)(1); 1926.1052(a)(4); 1926.1052(c)(12)'),
      mc('x07c', 'm2',
        'The Level 2 corridor door opens directly onto the top step of Stair 2, with no platform. What is the fix?',
        ['Prop the door open with a wedge',
         'Put a "push slowly" sign on the door',
         '+Provide a platform so the door swing leaves at least 20 in of effective platform width',
         'Nothing: doors are not covered by the stairway rules'],
        'Where doors or gates open directly on a stairway, a platform is required, and the swing of the door shall not reduce its effective width to less than 20 in.',
        '1926.1052(a)(4)')
    ] },

    /* =====================================================================
       MODULE 3 — Setup and climbing (5 slots, 1 critical)
       ===================================================================== */
    { id: 'x08', area: 'm3', critical: false, scenario: true, tag: 'hotspot ladders', pool: [
      hot('x08a', 'm3', 'ladders',
        'Level 2, 9:15 a.m. Select every stepladder being used the wrong way.',
        ['step-top-cap', 'step-folded-leaning'],
        'Standing on the top cap and climbing a folded stepladder leaned against a wall. The top or top step is never a step, and a stepladder is only used the way it was designed: fully open with the spreaders locked. The open, locked stepladder is fine.',
        '1926.1053(b)(13); 1926.1053(b)(4)'),
      hot('x08b', 'm3', 'ladders',
        'Level 2, 9:15 a.m. Select every ladder whose placement or footing is wrong.',
        ['ext-short-landing', 'ladder-doorway', 'base-unstable', 'metal-near-panel'],
        'The extension ladder that stops short of the mezzanine and is not tied, the ladder in front of the door with no barricade, the ladder standing on scraps, and the aluminum ladder at the open panel. The tied fiberglass ladder at 1:4 is fine.',
        '1926.1053(b)(1); 1926.1053(b)(6); 1926.1053(b)(8); 1926.1053(b)(12)'),
      hot('x08c', 'm3', 'ladders',
        'Level 2, 9:15 a.m. Select every person or ladder that should be stopped because of how it is being climbed or its condition.',
        ['carry-load', 'broken-rung', 'step-top-cap'],
        'Dee climbing with a box in one hand, the ladder with a cracked rung, and the worker on the top cap. Keep one hand on the ladder, no loads that throw off balance, and tag defective ladders out of service.',
        '1926.1053(b)(21)–(22); 1926.1053(b)(16); 1926.1053(b)(13)')
    ] },

    { id: 'x09', area: 'm3', critical: true, scenario: true, tag: 'ladder to a landing', pool: [
      mc('x09a', 'm3',
        'Dee sets a 16 ft extension ladder to the Level 2 mezzanine. The side rails stop 1 ft below the platform edge and the top is not tied. What makes it right?',
        ['Have someone foot the ladder while she climbs',
         '+Use a ladder long enough for the rails to extend at least 3 ft above the landing, set at about 1:4, and secure it',
         'Lean it steeper so it reaches higher',
         'Nothing: she only needs it for one trip'],
        'A portable ladder used to reach an upper landing needs side rails at least 3 ft above the landing surface (or, if that is impossible, a top secured to a rigid support plus a grab device). Non-self-supporting ladders go at about 1:4.',
        '1926.1053(b)(1); 1926.1053(b)(5)(i)'),
      mc('x09b', 'm3',
        'The roof edge parapet above a work platform makes it impossible for the extension ladder to run 3 ft past the landing. What does the standard allow instead?',
        ['A taller worker may step over the top',
         'A spotter at the bottom',
         '+Secure the top of the ladder to a rigid support that will not deflect, and provide a grasping device such as a grabrail',
         'Nothing: the platform cannot be accessed by ladder'],
        'When 3 ft of extension is not possible, the ladder is secured at its top to a rigid support that will not deflect, and a grasping device such as a grabrail is provided to help workers mount and dismount.',
        '1926.1053(b)(1)'),
      mc('x09c', 'm3',
        'You check Nate\'s extension ladder to the mezzanine: rails 3 ft above the platform, top tied, but the feet are 1 ft out from a 16 ft working length. What is wrong, and what is the fix?',
        ['Nothing: steeper is safer',
         '+It is too steep. Reset the base to about 4 ft out (1:4), then re-tie it',
         'It is too flat. Move the feet in further',
         'Tie the base too, and leave the angle'],
        'Non-self-supporting ladders go at about one-quarter of the working length out from the top support: 16 ft ÷ 4 = 4 ft. Too steep and the ladder can tip back when you lean out.',
        '1926.1053(b)(5)(i); 1926.1053(b)(1)')
    ] },

    { id: 'x10', area: 'm3', critical: false, scenario: true, tag: '1:4 math', pool: [
      num('x10a', 'm3',
        'Dee\'s extension ladder rests on the mezzanine edge. Along the ladder, from its feet to the top support, is 16 ft. How far out from the wall should the feet be?',
        4, 0.25, 'ft',
        'One-quarter of the working length: 16 ÷ 4 = 4 ft out.',
        '1926.1053(b)(5)(i)'),
      num('x10b', 'm3',
        'An extension ladder to the Level 2 slab edge has a working length (feet to top support) of 20 ft. How far out should the base be?',
        5, 0.25, 'ft',
        'One-quarter of the working length: 20 ÷ 4 = 5 ft.',
        '1926.1053(b)(5)(i)'),
      num('x10c', 'm3',
        'Rosa leans an extension ladder against a beam. Feet to top support measures 12 ft along the ladder. How far out should the feet be?',
        3, 0.25, 'ft',
        'One-quarter of the working length: 12 ÷ 4 = 3 ft.',
        '1926.1053(b)(5)(i)')
    ] },

    { id: 'x11', area: 'm3', critical: false, scenario: true, tag: 'stepladders and placement', pool: [
      multi('x11a', 'm3',
        'Select every stepladder practice that the standard does NOT allow.',
        ['+Standing on the top cap to reach a ceiling grid',
         '+Climbing the rear cross-bracing that is not designed for climbing',
         '+Leaning a folded stepladder against the wall and climbing it',
         'Working from the third step down on a fully open, locked stepladder',
         'Using a stepladder with its metal spreaders locked'],
        'The top and top step are not steps, rear cross-bracing is not climbed unless designed for it, and ladders are used only for their designed purpose. A fully open, locked stepladder used below the top step is correct.',
        '1926.1053(b)(13); 1926.1053(b)(14); 1926.1053(b)(4)'),
      mc('x11b', 'm3',
        'Nate\'s guy sets a stepladder in front of the Level 2 corridor door to hang a header. Traffic runs through that door all morning. What is required?',
        ['Nothing, as long as he works fast',
         '+Lock or block the door, or barricade the area so traffic cannot hit the ladder',
         'A sign on the ladder only',
         'Turn the ladder sideways'],
        'Ladders in passageways, doorways or driveways, or anywhere traffic can displace them, must be secured or protected by a barricade that keeps activity away.',
        '1926.1053(b)(8)'),
      multi('x11c', 'm3',
        'A sprinkler fitter has an extension ladder up on Level 4. Select every condition you would make him correct before climbing.',
        ['+The feet sit on a sheet of plastic over wet slab, not secured',
         '+Hose and boxes are piled at the base of the ladder',
         '+He plans to extend the fly section while standing on it',
         'The ladder is fiberglass, Type IA',
         'Both rails rest evenly on the beam at the top'],
        'Ladders go on stable, level, non-slippery footing or are secured; the area at the top and bottom stays clear; ladders are never moved, shifted or extended while occupied. Fiberglass Type IA with both rails supported is correct.',
        '1926.1053(b)(6)–(7); 1926.1053(b)(9); 1926.1053(b)(11)')
    ] },

    { id: 'x12', area: 'm3', critical: false, scenario: true, tag: 'setup and climbing sequence', pool: [
      seq('x12a', 'm3',
        'Dee is setting an extension ladder to the Level 2 mezzanine. Put the steps in order.',
        ['Inspect the ladder for defects before you carry it in',
         'Check the footing: firm, level, clear, and out of the doorway',
         'Raise it and set the base about ¼ of the working length out',
         'Confirm the rails extend at least 3 ft above the landing',
         'Secure the top (and base if needed), then climb facing the ladder'],
        'Inspect, check footing, set at 1:4, confirm 3 ft above, secure, then climb facing the ladder with a hand always on it.',
        '1926.1053(b)(1); 1926.1053(b)(5)(i); 1926.1053(b)(6); 1926.1053(b)(20)'),
      seq('x12b', 'm3',
        'Dee needs to get a 40 lb box of fittings up to the mezzanine. Put the safe way in order.',
        ['Set the ladder at 1:4, 3 ft above the landing, and secure it',
         'Clip the end of a hand line to her belt; the box stays tied to the other end at the base',
         'Climb facing the ladder, at least one hand on it the whole way',
         'Step off onto the platform using the extended rails',
         'Haul the box up with the hand line'],
        'Set up first, climb with hands free for the ladder, then haul the load. Carrying a load that can throw off your balance is not allowed.',
        '1926.1053(b)(20)–(22); 1926.1053(b)(1)'),
      seq('x12c', 'm3',
        'Rosa is coming down a stepladder after pulling wire. Put her moves in order.',
        ['Put tools in her pouch so both hands are free',
         'Turn to face the ladder',
         'Grip the side rails',
         'Step down one rung at a time, keeping a hand on the ladder',
         'Step off at the bottom onto clear floor'],
        'Hands free, face the ladder, grip, step down keeping at least one hand on it, step off onto a clear area.',
        '1926.1053(b)(20)–(22); 1926.1053(b)(9)')
    ] },

    /* =====================================================================
       MODULE 4 — Inspect, tag out and train (3 slots, 1 critical)
       ===================================================================== */
    { id: 'x13', area: 'm4', critical: false, scenario: true, tag: 'inspection and fixed ladders', pool: [
      mc('x13a', 'm4',
        'A scissor lift backed into the Level 3 extension ladder last night. It looks fine from across the room. What does the standard require?',
        ['Nothing until the next weekly inspection',
         '+A competent person inspects it for visible defects before anyone uses it again',
         'Only the owner of the ladder may decide',
         'Use it for light work only'],
        'Ladders are inspected by a competent person for visible defects periodically and after any occurrence that could affect their safe use. Getting hit by a lift is that occurrence.',
        '1926.1053(b)(15)'),
      mc('x13b', 'm4',
        'Inside the building, the fixed ladder from the Level 4 floor to the roof hatch is a 12 ft climb. Ray says, "Under 24 feet, so we\'re done here." What is the complete answer?',
        ['He is right: nothing else to check',
         '+The 12 ft climb doesn\'t trigger the 24 ft fixed-ladder rule, but the open hatch is a hole on the roof and must be guarded or covered',
         'Every fixed ladder needs a cage, whatever the length',
         'A ladder safety device is required on any fixed ladder that reaches a roof'],
        'Fixed ladders need a ladder safety device, SRL with rest platforms, or cage/well when the climb is 24 ft or more. This one is 12 ft. The hatch is still a roof hole when it is open: rail it or close it.',
        '1926.1053(a)(19); 1926.501(b)(4)'),
      mc('x13c', 'm4',
        'A fixed ladder in the parking structure has a 30 ft climb. Which setup meets the standard?',
        ['A fixed ladder with no device, because workers are trained',
         '+A ladder safety device on the ladder',
         'A rope tied to the top rung',
         'Rest platforms every 75 ft with no other device'],
        'A climb of 24 ft or more needs a ladder safety device; or self-retracting lifelines with rest platforms at intervals of 150 ft or less; or a cage or well with multiple sections no longer than 50 ft each.',
        '1926.1053(a)(19)')
    ] },

    { id: 'x14', area: 'm4', critical: true, scenario: true, tag: 'defective ladder', pool: [
      mc('x14a', 'm4',
        'During your rack check you find a 6 ft stepladder with a split side rail. Ray says, "Wrap it in tape, it\'ll get us through Friday." What do you do?',
        ['Tape it and limit it to light work',
         'Leave it on the rack and tell the crew to grab another one',
         '+Tag it "Do Not Use" (or mark it defective) right away and take it out of service until it is repaired or replaced',
         'Write it up for next week\'s safety meeting'],
        'Portable ladders with structural defects, including broken or split rails, are immediately marked defective or tagged "Do Not Use" and withdrawn from service until repaired. Tape is not a repair.',
        '1926.1053(b)(16)'),
      mc('x14b', 'm4',
        'Dee finds a missing rung on the Level 2 extension ladder. Nobody is on it. What is the right move?',
        ['Skip that rung when climbing',
         '+Tag it "Do Not Use," get it off the floor so nobody grabs it, and tell the competent person',
         'Lay it on its side so people know',
         'Bolt a piece of 2×4 across the gap'],
        'Broken or missing rungs are structural defects. Tag it "Do Not Use" or mark it defective and withdraw it from service immediately. Any repair has to restore the original design criteria.',
        '1926.1053(b)(16); 1926.1053(b)(18)'),
      mc('x14c', 'm4',
        'Which ladder must be tagged "Do Not Use" and withdrawn from service right now?',
        ['A fiberglass extension ladder with dried drywall mud on two rungs, cleaned off this morning',
         '+An aluminum stepladder with corroded rivets at the spreader and a loose step',
         'A fiberglass stepladder with a scuffed but legible duty label',
         'A wood ladder with a warning label on one side rail'],
        'Corroded components and loose steps are structural defects: mark it or tag it "Do Not Use" and withdraw it until repaired. Mud that has been cleaned off, a scuffed but legible label, and a label on one rail are not defects.',
        '1926.1053(b)(16); 1926.1053(a)(12)')
    ] },

    { id: 'x15', area: 'm4', critical: false, scenario: true, tag: 'training', pool: [
      multi('x15a', 'm4',
        'Tasha is training Nate\'s two new hires on ladders. Select every topic the standard says the training must cover, as applicable.',
        ['+The nature of fall hazards in the work area',
         '+Proper construction, use, placement and care in handling of stairways and ladders',
         '+The maximum intended load-carrying capacity of the ladders used',
         '+The Subpart X standards',
         'How to file a workers\' compensation claim'],
        'Training by a competent person covers fall hazards in the work area, erecting/maintaining/disassembling the fall protection used, construction, use, placement and care of stairways and ladders, maximum intended loads, and the Subpart X standards.',
        '1926.1060(a)(1)'),
      mc('x15b', 'm4',
        'Who may deliver the ladder and stairway training on Riverside?',
        ['Anyone who has used ladders for at least 5 years',
         'Only an OSHA-authorized outreach trainer',
         '+A competent person',
         'The ladder manufacturer only'],
        'Each employee who uses ladders and stairways is trained by a competent person in the required topics.',
        '1926.1060(a)(1); 1926.32(f)'),
      mc('x15c', 'm4',
        'Two weeks after training, you see Dee climbing a stepladder with a box in one hand and standing on the top step. What does the standard call for?',
        ['A written warning only',
         '+Retrain her as necessary so she keeps the understanding and knowledge she needs',
         'Nothing: she was already trained once',
         'Ban her from ladders permanently'],
        'Retraining is provided as necessary so employees maintain the understanding and knowledge they need. What you see on the floor tells you when.',
        '1926.1060(b)')
    ] }
  ];

  C.setExam({
    title: 'Final assessment',
    minutes: 10,
    rules: { pass: 0.8, attempts: 3, criticalRequired: true, count: 15 },
    blueprint: { count: 15, critical: 3, pool: 3, areas: { m1: 3, m2: 4, m3: 5, m4: 3 } },
    intro: [
      '15 questions drawn at random from the pools, mostly Riverside scenarios. About 10 minutes; there is no clock.',
      'To pass you need 80% (12 of 15) and every critical item correct. Critical items cover stair rails, setting a ladder to a landing, and pulling a defective ladder.',
      'You have 3 attempts. If you miss, the course reopens the modules tied to what you missed. Review them before your next try.'
    ],
    certificate: C.meta ? C.meta.certificate : '',
    slots: slots
  });
})(COURSE);
