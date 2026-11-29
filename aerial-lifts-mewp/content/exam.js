/* ==========================================================================
   Final exam — Aerial Lifts & MEWPs: Operator and Occupant Safety
   35 slots × 3 interchangeable questions (105 items). docs/aerial-lifts-mewp/BUILD-SPEC.md §5.
   Blueprint: M1 3 · M2 4 · M3 5 · M4 5 · M5 5 · M6 5 · M7 4 · M8 4 = 35
   Critical slots (7): x08 pre-start / remove from service · x13 ground and slope ·
   x18 tie to the platform · x19 rated capacity · x23 entrapment / overhead crush ·
   x28 power-line clearance · x32 rescue plan.
   Option shorthand: a leading "+" marks a correct option (stripped at load).
   Machine data (fictional, course-wide): 60-ft telescopic boom 500 lb unrestricted / 1,000 lb restricted;
   32-ft electric scissor 700 lb total, extension deck 250 lb.
   Power lines: at least 10 ft up to 50 kV; over 50 kV add 0.4 in per kV over 50 (1926.600(a)(6), related rule).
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
    if (options.every(function (o) { return /^(\d|Group|Type)/.test(o.text); })) return options;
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
       MODULE 1 — How MEWPs hurt people (3 slots)
       ===================================================================== */
    { id: 'x01', area: 'm1', critical: false, scenario: true, tag: 'four hazards', pool: [
      mc('x01a', 'm1',
        'Nina\'s boom lift is set up on the north lot. The left front tire sits on fresh fill behind the new curb, and the boom is reaching out over the slope. Which way of getting hurt is this setup most likely to produce?',
        ['Electrocution', '+Tip-over', 'Crushing against an overhead structure', 'A fall through the platform gate'],
        'Soft ground under one wheel plus a long reach out over a slope is a tip-over setup. Fix it before going up: move off the fill, or set the machine on firm ground or mats, level within the manufacturer\'s slope rating.',
        '1926.453(b)(2)(vii); ANSI/SAIA A92.22'),
      mc('x01b', 'm1',
        'Vic is raising a scissor lift in the atrium while looking down at his conduit. The sprinkler main is 18 inches above his head. Which hazard is he walking into?',
        ['Tip-over from raising on an uneven floor', 'Electrocution from the energized conduit he is running', '+Crushing between platform and the main above', 'Ejection from the platform as it stops'],
        'Raising toward an overhead structure while looking away is how people get pinned against it. Look up before you go up, stop well short, and feather the last few inches.',
        'ANSI/SAIA A92.22; 1926.21(b)(2)'),
      mc('x01c', 'm1',
        'Ray swings the 60-ft boom toward the north face to set a mullion. The jib passes about 6 feet from the 13.2 kV line on River Road. Which hazard is closest to killing him right now?',
        ['Tip-over from the slope', 'A fall from the basket', 'Crushing against the canopy', '+Electrocution from the line']
        , 'Six feet from a 13.2 kV line is inside the 10-ft minimum. Stop, back the boom away, and re-plan the setup so no part of the machine can reach within 10 feet.',
        '1926.416(a)(1); OSHA Aerial Lifts fact sheet')
    ] },

    { id: 'x02', area: 'm1', critical: false, scenario: true, tag: 'catapult', pool: [
      mc('x02a', 'm1',
        'Dee is in the basket of a boom lift with the boom extended. The operator drives the chassis over the new curb and the basket whips. What protects Dee from being thrown out?',
        ['Both hands gripping the top rail of the basket the whole time', '+Her harness and lanyard attached to the platform anchor', 'Standing low with her knees bent and feet wide', 'Keeping the gate latched and the chain clipped'],
        'A whip at the end of a long boom (catapult) can throw an occupant over the rail. Hands on the rail help, but only a harness and lanyard attached to the platform anchor keep her in the basket. Also: don\'t drive over curbs with the boom out.',
        '1926.453(b)(2)(v); 1926.502(d)'),
      mc('x02b', 'm1',
        'What usually causes the "catapult" effect that ejects people from a boom lift basket?',
        ['A gust of wind hitting the side of a scissor lift at full height', '+A jolt at the chassis, like a wheel dropping in a hole, magnified by the boom', 'Raising the platform too slowly, so the hydraulics surge when it reaches the top', 'A battery that dies at height and drops the platform to the ground'],
        'A small jolt at the chassis becomes a big whip at the end of a long boom. Drive slowly on smooth ground, avoid holes and curbs, and stay tied to the platform anchor.',
        'ANSI/SAIA A92.22; 1926.453(b)(2)(v)'),
      mc('x02c', 'm1',
        'Marco asks why the glaziers have to clip in at all when the basket has rails. Which answer is right?',
        ['They don\'t: rails are the fall protection on every MEWP, boom or scissor', '+A boom can whip and throw them over the rails, so they wear a harness clipped to the platform', 'Only when the platform is above 25 feet, where a fall could be fatal', 'Only when the decal on that particular boom says tie-off is required, since each brand is different'],
        'Boom lifts move and whip. Rails don\'t stop an ejection. Federal OSHA requires a lanyard attached to the boom or basket on aerial lifts; for fall arrest that means a full-body harness.',
        '1926.453(b)(2)(v); 1926.502(d)')
    ] },

    { id: 'x03', area: 'm1', critical: false, scenario: false, tag: 'how people die', pool: [
      mc('x03a', 'm1',
        'NIOSH counted 87 workers killed using aerial and scissor lifts from 2011 to 2014. What caused the largest share of those deaths?',
        ['Electrocution', 'Tip-overs', '+Falls', 'Being struck by vehicles'],
        'Falls: 48 of the 87 deaths. That\'s why tie-off on booms and intact guardrails on scissors are non-negotiable.',
        'NIOSH, Aerial lifts (BLS data, 2011–2014)'),
      multi('x03b', 'm1',
        'OSHA names the main causes of aerial lift deaths and injuries. Select all that OSHA lists.',
        ['+Falls', '+Electrocutions', '+Collapses and tip-overs', 'Noise exposure', 'Hydraulic fluid burns'],
        'Falls, electrocutions, and collapses or tip-overs. Each one has a control you can do before you go up: tie-off and guardrails, distance from lines, ground and slope checks.',
        'OSHA Aerial Lifts fact sheet; OSHA Hazard Alert 3842'),
      mc('x03c', 'm1',
        'OSHA\'s scissor-lift hazard alert says most scissor-lift injuries and deaths came from employers not addressing three things. Which three?',
        ['Noise, dust and heat stress on the platform', '+Fall protection, stabilization and positioning', 'Training records, paperwork and posted signage', 'Battery charging, tire wear and hydraulic leaks'],
        'Fall protection (guardrails), stabilization (firm level ground, good weather, no elevated driving unless designed for it) and positioning (away from power lines and overhead crush points).',
        'OSHA Hazard Alert 3842')
    ] },

    /* =====================================================================
       MODULE 2 — Know your machine: groups, types and the rules (4 slots)
       ===================================================================== */
    { id: 'x04', area: 'm2', critical: false, scenario: true, tag: 'group/type', pool: [
      mc('x04a', 'm2',
        'Owen delivers a self-propelled 60-ft telescopic boom. The platform can reach out past the wheels, and the operator drives it from the basket while elevated. What is its ANSI group and type?',
        ['Group A, Type 1', 'Group A, Type 3', 'Group B, Type 1', '+Group B, Type 3'],
        'Group B: the platform can go beyond the tipping lines. Type 3: it travels elevated, controlled from the platform. A self-propelled boom is typically 3B.',
        'ANSI/SAIA A92.20'),
      mc('x04b', 'm2',
        'The atrium scissor lifts go straight up, and Vic drives them from the platform with the deck raised. What is their ANSI group and type?',
        ['Group A, Type 1', '+Group A, Type 3', 'Group B, Type 2', 'Group B, Type 3'],
        'Group A: the platform stays inside the tipping lines. Type 3: travel elevated, controlled from the platform. A typical self-propelled scissor is 3A.',
        'ANSI/SAIA A92.20'),
      mc('x04c', 'm2',
        'A push-around vertical mast lift can only be moved when fully lowered. What is its ANSI group and type?',
        ['+Group A, Type 1', 'Group A, Type 2', 'Group B, Type 1', 'Group B, Type 3'],
        'Group A (platform stays within the tipping lines) and Type 1 (travel only in the stowed position). Never push it with anyone on it raised.',
        'ANSI/SAIA A92.20')
    ] },

    { id: 'x05', area: 'm2', critical: false, scenario: true, tag: 'which rule', pool: [
      mc('x05a', 'm2',
        'Under federal OSHA construction rules, which set of rules covers the atrium scissor lifts?',
        ['1926.453, the aerial lift rules for all MEWPs', '+The scaffold rules: 1926.451, 1926.452(w) and 1926.454', 'Subpart CC, cranes, because a scissor lifts people like a crane does', 'Only the manufacturer\'s manual; OSHA has no rule'],
        'OSHA treats scissor lifts as mobile scaffolds, not aerial lifts. Guardrails are the fall protection, and scaffold training rules apply. Boom lifts are covered by 1926.453.',
        '1926.451(g); 1926.452(w); 1926.454'),
      mc('x05b', 'm2',
        'Nina\'s crew runs articulating and telescopic boom lifts on the curtain wall. Which OSHA section has the specific rules for these machines?',
        ['1926.451, scaffolds', '+1926.453, aerial lifts', '1926.1400, cranes', '1926.1053, ladders'],
        'Boom lifts (extensible and articulating boom platforms) are aerial lifts under 1926.453. Scissor lifts are the ones handled as mobile scaffolds.',
        '1926.453(a)(1)'),
      mc('x05c', 'm2',
        'Dee asks if she has to tie off in the scissor lift. The guardrails are complete and the gate closes. What does federal OSHA require?',
        ['+Complete guardrails are the required fall protection; tie off too if the manufacturer or Upchurch requires it', 'She must also wear a body belt with a short lanyard clipped to the top rail at all times', 'She must tie off to the ceiling joists above her, since they are stronger than the rails', 'Nothing at all: scissor lifts have no fall protection rule because they move slowly'],
        'Scissor lifts are scaffolds: guardrails are the fall protection above 10 feet. A harness is not federally required when the guardrails are intact, but follow the manufacturer or employer rule if one requires it, and never tie to the building.',
        '1926.451(g)(1); OSHA Hazard Alert 3842')
    ] },

    { id: 'x06', area: 'm2', critical: false, scenario: true, tag: 'modification', pool: [
      mc('x06a', 'm2',
        'Nina wants to bolt a glass-rack bracket to the boom platform rail so the crew can carry bigger units. When is that allowed?',
        ['When a certified welder installs it and signs off on the welds', 'When the platform plus the bracket stays under its rated load', '+Only with written certification from the manufacturer or an equivalent entity', 'Never: no change to a MEWP is ever allowed, even with approval'],
        'A field modification needs written certification that the lift still meets the standard and is at least as safe as before. The certifier is the manufacturer or an equivalent entity such as an NRTL. Use the manufacturer\'s approved accessory if one exists.',
        '1926.453(a)(2)'),
      mc('x06b', 'm2',
        'Ray drilled holes in the platform floor so rain drains out. What is the right call?',
        ['Fine, as long as the holes are small and away from the anchor', '+Tag it out and call Owen; a modification needs written manufacturer approval', 'Fine on scissor lifts, but not on booms, which are aerial lifts', 'Cover the holes with tape, note it on the pre-start, keep working'],
        'Modifications change how the machine was designed and tested. Take it out of service until the manufacturer or an equivalent entity approves it in writing, or the platform is replaced.',
        '1926.453(a)(2)'),
      mc('x06c', 'm2',
        'The electrical sub\'s insulated bucket has a cracked liner, and someone wants to patch it with fiberglass. What does 1926.453 say?',
        ['Patch it: any fiberglass repair restores the insulation', '+Don\'t alter the insulated portion in any way that could reduce its insulation', 'Insulation rules only matter when the crew works near lines above 50 kV', 'It\'s fine, as long as the crew isn\'t doing electrical work'],
        'Don\'t alter the insulated portion. Take the unit out of service and send it to a qualified repair shop for repair and dielectric testing.',
        '1926.453(b)(2)(xi)')
    ] },

    { id: 'x07', area: 'm2', critical: false, scenario: true, tag: 'authorized / training path', pool: [
      mc('x07a', 'm2',
        'A new glazier finished this online course this morning. Can he run Nina\'s boom lift this afternoon?',
        ['Yes: the course certificate authorizes him to operate', '+Not yet: he needs hands-on training, a practical evaluation and familiarization', 'Yes, as long as Nina watches him from the ground the whole afternoon', 'Yes, if he only drives it stowed and stays below 20 ft'],
        'Only authorized persons operate. This course is the theory part. Authorization also takes hands-on training, a practical evaluation by a qualified evaluator, and familiarization on each make and model.',
        '1926.453(b)(2)(ii); ANSI/SAIA A92.24'),
      mc('x07b', 'm2',
        'Dee is a trained scissor-lift operator. Owen drops off a different make of scissor. What does she need before she runs it?',
        ['A brand-new full operator course and a new written test', '+Familiarization on that model: manuals, controls, emergency lowering, limits', 'Nothing: her operator training already covers every scissor on the market', 'A waiver signed by Vic accepting the risk for that machine'],
        'Familiarization comes before operating any make or model you haven\'t used: where the manuals are, what each control does, emergency lowering, safety devices and that machine\'s limits.',
        'ANSI/SAIA A92.24; ANSI/SAIA A92.22'),
      mc('x07c', 'm2',
        'Who needs MEWP training under the ANSI A92 standards?',
        ['Operators only; occupants and supervisors just need a briefing', 'Operators and the safety manager who signs the evaluations', '+Operators, occupants (instructed) and the supervisors who direct them', 'Everyone on site, including people who never go near a lift'],
        'Operators get theory, practical training and evaluation; occupants are instructed on safe use, fall protection and emergency controls; supervisors who direct MEWP operators are trained too.',
        'ANSI/SAIA A92.24; 1926.21(b)(2)')
    ] },

    /* =====================================================================
       MODULE 3 — Pre-start inspection and familiarization (5 slots, 1 critical)
       ===================================================================== */
    { id: 'x08', area: 'm3', critical: true, scenario: true, tag: 'pre-start / remove from service', pool: [
      mc('x08a', 'm3',
        '6:55 a.m. During the walkaround of the 45-ft boom, Tasha finds hydraulic fluid dripping from a hose at the turntable. Ray says it\'s been "weeping like that all week." What does she do?',
        ['Wipe it down, run it today, and write it up for Owen when he comes by at lunch', 'Run it low and slow with a spotter until Owen can look at it', '+Tag it out, take the key, and call Owen before anyone uses it', 'Let Ray decide, since he runs it most and knows the machine'],
        'A defect found on the pre-start means the machine does not run until a qualified person repairs it. Tag it, take the key, report it. A leak can mean a failing hose under load.',
        '1926.453(b)(2)(i); ANSI/SAIA A92.22'),
      mc('x08b', 'm3',
        'The scissor\'s ground-control test is fine, but the platform emergency stop doesn\'t stop the lift. Marco needs the duct hung by 10. What\'s the call?',
        ['Use it: the ground controls still work as a backup', 'Use it, with a spotter standing at the ground controls all morning', '+Tag it out until it\'s repaired and get a different lift', 'Use it, but keep the platform below 10 feet today'],
        'Controls must be tested each day before use and be in safe working condition. A failed e-stop takes the machine out of service. A spare lift is the schedule fix, not a workaround.',
        '1926.453(b)(2)(i); OSHA Hazard Alert 3842'),
      mc('x08c', 'm3',
        'When must the pre-start inspection and function test be done?',
        ['Once a week, by the rental company\'s technician on delivery day', 'Every 3 months or 150 hours of use, whichever comes first', '+Before use on each shift, including ground and platform control tests', 'Only after the machine is moved to a new area of the site'],
        'Before each shift, before use. The frequent (3 months / 150 hours) and annual inspections are done by a qualified mechanic, and they don\'t replace the daily check.',
        '1926.453(b)(2)(i); ANSI/SAIA A92.22')
    ] },

    { id: 'x09', area: 'm3', critical: false, scenario: true, tag: 'hotspot boom-inspect', pool: [
      hot('x09a', 'm3', 'boom-inspect',
        'Pre-start walkaround on the 45-ft boom. Select every defect that should take this lift out of service.',
        ['boom-tire-damage', 'boom-hyd-leak', 'boom-pin-retainer'],
        'The chunked tire, the hydraulic leak and the missing pin retainer. Each one can fail under load. The current annual-inspection decal and the fuel cap are fine.',
        '1926.453(b)(2)(i); ANSI/SAIA A92.22'),
      hot('x09b', 'm3', 'boom-inspect',
        'Pre-start walkaround on the 45-ft boom, platform end. Select every defect at the platform.',
        ['boom-gate-tied', 'boom-anchor-damaged', 'boom-estop-broken', 'boom-decal-missing'],
        'Gate tied open, bent lanyard anchor, broken e-stop and missing capacity decal. Fix or tag out before anyone goes up: you can\'t tie off to a bent anchor or stay under a capacity you can\'t read.',
        '1926.453(b)(2)(v); 1926.453(b)(2)(vi)'),
      hot('x09c', 'm3', 'boom-inspect',
        'Before running this boom, Tasha checks the paperwork and decals. Select every problem.',
        ['boom-manual-missing', 'boom-decal-missing'],
        'The manual box is empty and the capacity decal is missing. The manual must be on the machine, and the operator has to know the rated load. The annual decal is current.',
        '1926.453(b)(2)(vi); ANSI/SAIA A92.22')
    ] },

    { id: 'x10', area: 'm3', critical: false, scenario: true, tag: 'hotspot scissor-inspect', pool: [
      hot('x10a', 'm3', 'scissor-inspect',
        'Pre-start on the atrium scissor. Select every defect in the guardrails and gate.',
        ['sc-rail-pin-missing', 'sc-gate-broken'],
        'The missing rail pin and the gate that won\'t latch. On a scissor, the guardrails are the fall protection, so a rail problem means the lift doesn\'t go up.',
        '1926.451(g)(4); OSHA Hazard Alert 3842'),
      hot('x10b', 'm3', 'scissor-inspect',
        'Pre-start on the atrium scissor. Select every defect in the chassis and structure.',
        ['sc-pothole-guard', 'sc-arm-crack', 'sc-charger-cord'],
        'Bent pothole guard, cracked scissor-arm weld and frayed charger cord. The safety arm is stowed correctly and the manual is present.',
        'ANSI/SAIA A92.22; 1926.453(b)(2)(i)'),
      hot('x10c', 'm3', 'scissor-inspect',
        'Pre-start on the atrium scissor. Select every defect on the platform.',
        ['sc-controls-loose', 'sc-deck-pin', 'sc-rail-pin-missing'],
        'Control box hanging by its cable, extension-deck pin missing, rail pin missing. A loose control box can be bumped into motion, and an unpinned deck can slide out.',
        'ANSI/SAIA A92.22; 1926.451(g)(4)')
    ] },

    { id: 'x11', area: 'm3', critical: false, scenario: true, tag: 'function test / order', pool: [
      seq('x11a', 'm3',
        'Put Tasha\'s pre-start on the 45-ft boom in order.',
        ['Check the manual, decals and annual-inspection record',
         'Walk around: tires, leaks, structure, pins, platform, gate and anchor',
         'Function-test the ground controls, including emergency stop and emergency lowering',
         'Function-test the platform controls, including e-stop and alarms',
         'Record the results and tag out anything that failed'],
        'Paperwork, walkaround, ground controls, platform controls, record. Testing ground controls first proves you can get someone down before anyone goes up.',
        '1926.453(b)(2)(i); ANSI/SAIA A92.22'),
      mc('x11b', 'm3',
        'Why does Tasha test the ground (lower) controls during every pre-start?',
        ['They are the only controls the OSHA aerial-lift standard requires an operator to test', '+Lower controls override the upper controls: they bring the platform down in an emergency', 'The platform controls get tested by the mechanic, not the operator', 'Running them each morning keeps the battery and pump charged'],
        'Lower controls override the upper controls. If they don\'t work, you have no way down when the operator can\'t run the machine.',
        '1926.453(b)(2)(ix); 1926.453(b)(2)(i)'),
      mc('x11c', 'm3',
        'Ray says the controls "were fine yesterday" and skips the function test. What does the rule say?',
        ['Testing once per week is enough if nothing has changed', '+Lift controls must be tested each day before use', 'Only new operators need to test the controls each day', 'Testing is the rental company\'s job, not the operator\'s'],
        'Controls get tested each day before use, every day. Yesterday is not today.',
        '1926.453(b)(2)(i)')
    ] },

    { id: 'x12', area: 'm3', critical: false, scenario: true, tag: 'frequent / annual / familiarization', pool: [
      mc('x12a', 'm3',
        'Owen checks the hour meter on a scissor that\'s been on site 10 weeks: 162 hours since its last frequent inspection. What\'s due?',
        ['Nothing until the 3-month mark is reached', '+A frequent inspection now, because 150 hours came first', 'Only the annual inspection, which is due at 13 months', 'Just a careful pre-start inspection today'],
        'Frequent inspection is due at 3 months or 150 hours, whichever comes first, done by a qualified mechanic.',
        'ANSI/SAIA A92.22'),
      mc('x12b', 'm3',
        'How often is the annual inspection on a MEWP due?',
        ['Every 24 months, at the rental yard', 'Every 12 months exactly, to the day', '+No later than 13 months after the last one', 'Only after a major repair to the boom or chassis'],
        'No later than 13 months from the last annual, by a qualified person. Check the decal and the records during the pre-start.',
        'ANSI/SAIA A92.22'),
      multi('x12c', 'm3',
        'Owen is familiarizing Dee on a new scissor. Select everything familiarization covers.',
        ['+Where the manuals are stored and that they are on the machine', '+What each platform and ground control does', '+Emergency controls and emergency lowering', '+Safety devices and limits specific to that model', 'Rewriting the site\'s rescue plan'],
        'Familiarization covers manuals, controls and indicators, emergency controls and procedures, operating limits, and safety devices specific to that make and model.',
        'ANSI/SAIA A92.24')
    ] },

    /* =====================================================================
       MODULE 4 — Plan the lift: workplace risk assessment (5 slots, 1 critical)
       ===================================================================== */
    { id: 'x13', area: 'm4', critical: true, scenario: true, tag: 'ground conditions / slope', pool: [
      mc('x13a', 'm4',
        'After two days of rain, Nina wants to set the 60-ft boom on the fill behind the new north curb. A boot sinks an inch into the ground. What\'s the right call?',
        ['Set up there, but keep the boom short and low all day', '+Don\'t: move to firm ground or use rated mats, and check the slope limit', 'Set up there, as long as the tilt alarm stays quiet once the boom is out', 'Let some air out of the tires to spread the wheel load'],
        'Soft ground gives way under wheel loads, especially as the boom swings out. Firm, level support first: relocate or use rated mats, and stay within the slope rating.',
        '1926.453(b)(2)(vii); ANSI/SAIA A92.22'),
      mc('x13b', 'm4',
        'The north lot slopes about 4° toward River Road. The boom\'s decal allows 5° for driving stowed but requires a level chassis for raising. Nina wants to raise it where it sits. What do you do?',
        ['Raise it: 4° is under the 5° rating on the decal', '+Don\'t raise it: a driving slope rating isn\'t a raising rating', 'Raise it slowly, with the tilt alarm muted so it doesn\'t cut out', 'Chock the downhill wheels and then raise it there'],
        'Slope limits for travel and for working at height are different. If the manual says level for elevation, find or build a level, firm position before raising.',
        '1926.453(b)(2)(vii); ANSI/SAIA A92.20'),
      mc('x13c', 'm4',
        'Ray parks the boom on an incline and plans to work from it. What does 1926.453 require before he goes up?',
        ['Nothing extra, as long as the parking brake holds on the slope', '+Brakes set, and wheel chocks if they can be safely installed', 'Turn the front wheels toward the building face', 'A spotter on the downhill side, nothing more'],
        'Brakes set, and wheel chocks on an incline when they can be safely installed. Outriggers, where used, go on pads or a solid surface.',
        '1926.453(b)(2)(vii)')
    ] },

    { id: 'x14', area: 'm4', critical: false, scenario: true, tag: 'hotspot northlot', pool: [
      hot('x14a', 'm4', 'northlot',
        'North lot, curtain-wall setup. Select every hazard that could tip the machine over.',
        ['nl-slope', 'nl-soft-ground', 'nl-overload', 'nl-wind'],
        'Out of level on the slope, a wheel on soft fill, an overloaded platform and high wind on a glass unit. Any one can tip a boom; together they stack up.',
        '1926.453(b)(2)(vi); 1926.453(b)(2)(vii); ANSI/SAIA A92.22'),
      hot('x14b', 'm4', 'northlot',
        'North lot, curtain-wall setup. Select every hazard involving how people are protected or positioned at height.',
        ['nl-tie-beam', 'nl-overhead-crush', 'nl-power-line'],
        'Tied to the building steel, raising under the canopy steel, and the boom near the 13.2 kV line. The worker clipped to the platform anchor in the other basket is right.',
        '1926.453(b)(2)(iii); 1926.416(a)(1); ANSI/SAIA A92.22'),
      hot('x14c', 'm4', 'northlot',
        'North lot. Select every hazard your workplace risk assessment should have caught before anyone went up.',
        ['nl-power-line', 'nl-soft-ground', 'nl-traffic', 'nl-wind'],
        'The power line, the soft fill, the truck route under the boom and the wind. The barricaded lift is set up right.',
        'ANSI/SAIA A92.22; 1926.416(a)(3)')
    ] },

    { id: 'x15', area: 'm4', critical: false, scenario: true, tag: 'wind', pool: [
      mc('x15a', 'm4',
        'The site anemometer reads gusts to 31 mph. Nina\'s boom is rated for 28 mph and she\'s about to lift a glass unit. What do you do?',
        ['Go ahead: the average wind is under 28 mph, gusts don\'t count', 'Go ahead, but keep the glass flat and low on the platform deck', '+Stay down until the wind, gusts included, is within the rating', 'Go up without the glass and set it once the gusts pass'],
        'Follow the manufacturer\'s rated wind speed, and gusts count. Large flat loads such as glass add wind load the rating may not cover.',
        'ANSI/SAIA A92.22; OSHA Hazard Alert 3842'),
      mc('x15b', 'm4',
        'Vic wants to use one of the atrium scissors outside on the north face. Its decal says "INDOOR USE ONLY." What does that mean?',
        ['It\'s fine outside if it\'s calm', '+It is rated for zero wind; it does not go outside', 'It can go outside, but with only one person aboard', 'It can go outside below 10 feet'],
        'An indoor-only MEWP has a zero wind rating. Use an outdoor-rated machine and follow its wind and occupant limits.',
        'ANSI/SAIA A92.20'),
      mc('x15c', 'm4',
        'An outdoor-rated scissor\'s decal says 2 persons indoors, 1 person outdoors. Why?',
        ['A printing error; the indoor number applies everywhere', '+Wind on people and gear outdoors cuts the stability margin', 'Outdoor work needs the second person on the ground as a spotter', 'Batteries drain faster outdoors in the cold and wind'],
        'Wind pushes on everyone and everything on the platform. Follow the decal for the place you\'re working, indoors or out.',
        'ANSI/SAIA A92.20; OSHA Hazard Alert 3842')
    ] },

    { id: 'x16', area: 'm4', critical: false, scenario: true, tag: 'risk assessment content', pool: [
      multi('x16a', 'm4',
        'Tasha is filling out the workplace risk assessment for Nina\'s curtain-wall lift. Select everything it should cover.',
        ['+Ground conditions and slope', '+Overhead structures and power lines', '+Wind and weather', '+Traffic and people below', '+How we rescue someone from the platform', 'The glazier\'s union local'],
        'Ground, slope, overhead hazards, power lines, wind, traffic and the rescue plan. The point is to choose the right machine and setup before anyone goes up.',
        'ANSI/SAIA A92.22; 1926.416(a)(3)'),
      mc('x16b', 'm4',
        'When is the workplace risk assessment done?',
        ['After the first incident or near miss on that lift, while it\'s fresh', '+Before use on the task, and again when conditions change', 'Once per project, at mobilization, and filed', 'Only for boom lifts working over 40 feet high'],
        'Before use, and revisit it when things change: rain, a new task, a new location, new overhead work.',
        'ANSI/SAIA A92.22'),
      mc('x16c', 'm4',
        'Marco asks what the risk assessment is really for. Best answer?',
        ['Paperwork the owner needs for the insurance file', '+To pick the machine, setup, controls and rescue plan first', 'To decide which crew gets the lift and the overtime', 'To replace the operator\'s pre-start inspection'],
        'The risk assessment drives the safe use plan: machine selection, position, controls and rescue. The pre-start inspection checks the machine; the risk assessment checks the job.',
        'ANSI/SAIA A92.22')
    ] },

    { id: 'x17', area: 'm4', critical: false, scenario: true, tag: 'traffic / exclusion zone', pool: [
      mc('x17a', 'm4',
        'The delivery route to the loading dock runs right under Nina\'s boom. What should the plan include?',
        ['A sign at the gate that says "Look up: lift overhead"', '+Barricades and an exclusion zone, plus a flagger for trucks', 'Nothing: drivers can see a lift that size from the gate', 'Working only during lunch, when deliveries stop'],
        'Isolate the work area. Traffic control and barricades keep vehicles from striking the machine and keep people out from under the platform.',
        'OSHA Hazard Alert 3842; ANSI/SAIA A92.22'),
      mc('x17b', 'm4',
        'Why keep people out from under a working boom platform?',
        ['So they don\'t distract the operator during setting', '+Tools can fall from the platform and the boom swings there', 'Because OSHA bans anyone from walking within 50 ft of a working lift', 'So the motion alarm doesn\'t drain the battery'],
        'Falling objects and the swinging boom. Barricade the area below and tie off tools where you can.',
        '1926.21(b)(2); ANSI/SAIA A92.22'),
      mc('x17c', 'm4',
        'A forklift needs to pass the scissor lift in the atrium corridor. What\'s the safe setup?',
        ['The forklift sounds its horn and passes slowly', '+Cones around the lift and a spotter to stop traffic', 'The scissor operator waves the forklift through', 'The forklift passes on the far side of the column, out of the swing'],
        'Isolate the lift with cones or barricades and control traffic. A struck scissor can tip.',
        'OSHA Hazard Alert 3842')
    ] },

    /* =====================================================================
       MODULE 5 — On the platform: fall protection and capacity (5 slots, 2 critical)
       ===================================================================== */
    { id: 'x18', area: 'm5', critical: true, scenario: true, tag: 'tie to the platform', pool: [
      mc('x18a', 'm5',
        'At the curtain wall, Ray clips his lanyard to the building steel "because it\'s stronger than that little ring." What\'s the right call?',
        ['Fine: the beam is far stronger than the 5,000 lb rule requires', 'Fine, as long as he keeps the basket close to the beam', '+Clip to the platform anchor; tying off to the building is prohibited', 'Use a twin-leg lanyard: one leg to the beam, one to the platform'],
        'If the boom moves or drops while he\'s tied to the building, he gets pulled out of the basket or left hanging from the steel. Tie only to the anchor the manufacturer provides on the platform.',
        '1926.453(b)(2)(iii); 1926.453(b)(2)(v)'),
      mc('x18b', 'm5',
        'Where does a boom-lift occupant attach the lanyard?',
        ['To the top guardrail, right at the corner post', 'To the nearest building column or embed', '+To the manufacturer\'s anchor on the platform', 'To the other occupant\'s back D-ring'],
        'To the boom or basket, at the manufacturer\'s anchor point. Never to a guardrail, a building or other equipment.',
        '1926.453(b)(2)(v); 1926.453(b)(2)(iii)'),
      mc('x18c', 'm5',
        'Nina\'s glazier needs to reach a mullion 3 feet past the rail. He wants to clip to the mullion embed and lean out. What do you do?',
        ['Let him: the embed is rated, and he stays clipped', 'Let him, if he keeps at least one foot on the platform floor', '+Stop him and reposition the platform so it\'s in reach', 'Give him a longer lanyard clipped to the platform'],
        'No tying to the building and no leaning out. Move the machine, keep both feet on the floor and stay clipped to the platform.',
        '1926.453(b)(2)(iii); 1926.453(b)(2)(iv)')
    ] },

    { id: 'x19', area: 'm5', critical: true, scenario: true, tag: 'rated capacity', pool: [
      num('x19a', 'm5',
        'The 60-ft boom is rated 500 lb unrestricted. Nina (165 lb) and Ray (215 lb) are in the basket with 45 lb of tools and 30 lb of caulk and setting blocks. How many more pounds can they add and stay at or under the unrestricted rating?',
        45, 0, 'lb',
        '165 + 215 + 45 + 30 = 455 lb. 500 − 455 = 45 lb. Everything counts: people, tools and material. Never exceed the manufacturer\'s load limit.',
        '1926.453(b)(2)(vi)'),
      mc('x19b', 'm5',
        'The 32-ft scissor is rated 700 lb. Vic (230 lb) and Dee (150 lb) load 180 lb of pipe and 60 lb of tools, then want to add a 120 lb box of fittings. What\'s the call?',
        ['Add it: the rating has a safety factor built in', '+Don\'t: the total is 740 lb, so make two trips', 'Add it, but have Dee stand on the extension deck', 'Add it, as long as the overload alarm stays quiet'],
        '740 lb is over 700. Never exceed the rated load. Make two trips, and don\'t lean on the overload alarm as your scale.',
        '1926.453(b)(2)(vi); 1926.454(a)(4)'),
      mc('x19c', 'm5',
        'The boom is rated 500 lb unrestricted and 1,000 lb restricted. Nina\'s crew loads 820 lb (two people, a glass unit and the vacuum lifter). What does that mean?',
        ['They can still work anywhere in the full envelope', '+They may work only inside the restricted range', 'They must add a third person to balance the load', 'The restricted rating applies only to indoor work'],
        'Over 500 lb, the boom is in its restricted range: limited reach set by the manufacturer\'s chart. If the setup needs full reach, cut the load.',
        '1926.453(b)(2)(vi); ANSI/SAIA A92.20')
    ] },

    { id: 'x20', area: 'm5', critical: false, scenario: true, tag: 'harness vs body belt', pool: [
      mc('x20a', 'm5',
        'A visiting inspector shows up in a body belt with a 6 ft lanyard and wants to ride the boom. What does he need?',
        ['Nothing more: a belt is fine with any shock-absorbing lanyard', '+A full-body harness: body belts aren\'t allowed for fall arrest', 'A second lanyard so he is double-tied to the basket', 'Nothing: visitors riding along are exempt from the rule'],
        'A 6 ft lanyard can arrest a fall, so it\'s fall arrest, and body belts have been prohibited for fall arrest since 1998. Course and Upchurch rule: full-body harness, lanyard to the platform anchor.',
        '1926.502(d); 1926.453(b)(2)(v)'),
      mc('x20b', 'm5',
        'When is a body belt still acceptable on an aerial lift under OSHA?',
        ['Whenever the lanyard is 2 feet long or shorter', '+Only in restraint, where it keeps you from reaching the edge', 'Only on scissor lifts, never on boom lifts', 'Never, for any purpose, on any kind of lift, since January 1998'],
        'A body belt is allowed only in restraint, where the tether keeps you from falling at all. Anything that could arrest a fall needs a full-body harness.',
        '1926.453(b)(2)(v); 1926.502(e)'),
      mc('x20c', 'm5',
        'Dee asks why the boom lift needs a harness when the scissor doesn\'t. Best answer?',
        ['Booms are taller, and the harness rule starts at 25 feet', '+Booms can eject people; scissors are scaffolds with guardrails', 'Scissor lifts never move while people are on them', 'Harnesses are optional on both; it\'s the crew\'s choice'],
        'Booms are aerial lifts: always tied off to the boom or basket. Scissors are scaffolds: intact guardrails are the fall protection, unless the manufacturer or employer requires more.',
        '1926.453(b)(2)(v); 1926.451(g)(1)')
    ] },

    { id: 'x21', area: 'm5', critical: false, scenario: true, tag: 'feet on the floor', pool: [
      mc('x21a', 'm5',
        'Vic is 2 feet short of the sprinkler hanger. He wants to stand on the midrail. What should he do?',
        ['Stand on the midrail, as long as he holds the top rail', 'Set an upturned bucket on the deck and stand on that', '+Lower, reposition and raise so the work is within reach', 'Ask Dee to hold his belt and steady him while he reaches'],
        'Stand firmly on the floor. No climbing or sitting on the rails, and no planks, ladders or buckets to gain height.',
        '1926.453(b)(2)(iv); OSHA Hazard Alert 3842'),
      mc('x21b', 'm5',
        'Someone sets a 4-ft stepladder on the scissor deck to reach the duct. Why is that wrong?',
        ['It isn\'t, as long as the ladder is fiberglass', '+It puts him above the guardrails, so they no longer work', 'It\'s only a problem with the deck above 20 feet', 'The ladder feet can damage the platform deck'],
        'The guardrails protect only someone standing on the platform. A ladder or bucket puts you over the top. Use a taller lift.',
        '1926.453(b)(2)(iv); 1926.451(g)(4)'),
      mc('x21c', 'm5',
        'Ray sits on the top rail of the boom basket to reach a sill. What does 1926.453 say?',
        ['It\'s fine, as long as he stays tied off to the platform', '+Stand on the basket floor; never sit or climb on its edge', 'It\'s fine, as long as the boom is retracted', 'It\'s only a problem when it\'s windy'],
        'Stand on the floor. Sitting or climbing on the edge is prohibited, tied off or not. Reposition the machine instead.',
        '1926.453(b)(2)(iv)')
    ] },

    { id: 'x22', area: 'm5', critical: false, scenario: true, tag: 'scissor guardrails', pool: [
      mc('x22a', 'm5',
        'At what height does the scaffold rule require fall protection on a scissor lift platform?',
        ['4 feet or more', '6 feet or more', '+More than 10 feet', '25 feet or more'],
        'More than 10 feet above a lower level. Scissor lifts come with guardrails: keep them complete and the gate closed at every height.',
        '1926.451(g)(1)'),
      mc('x22b', 'm5',
        'Dee props the scissor gate open with a bucket so she can pass pipe in. What\'s the fix?',
        ['Fine, as long as she stays well away from the open gate side', '+Close and latch the gate; load material at ground level', 'Clip a spare lanyard across the opening as a rail', 'Fine, as long as the platform stays below 20 feet'],
        'An open gate is an open side. Guardrails on all open sides is the protection. Load at the ground, then close the gate.',
        '1926.451(g)(4); OSHA Hazard Alert 3842'),
      mc('x22c', 'm5',
        'The extension deck on a scissor is rated 250 lb. Dee (150 lb) stands on it with a 40 lb tool bag and a 70 lb box of fittings. Is that OK?',
        ['Yes: the whole platform is rated 700 lb', '+No: that\'s 260 lb, over the deck\'s 250 lb limit', 'Yes, as long as Vic stays back on the main deck', 'Yes, as long as the deck is fully extended'],
        'The extension deck has its own limit. 260 lb is over 250. Move the box to the main deck or make two trips.',
        '1926.453(b)(2)(vi); 1926.454(a)(4)')
    ] },

    /* =====================================================================
       MODULE 6 — Driving and positioning (5 slots, 1 critical)
       ===================================================================== */
    { id: 'x23', area: 'm6', critical: true, scenario: true, tag: 'entrapment / overhead crush', pool: [
      mc('x23a', 'm6',
        'Dee is driving the scissor elevated under the atrium duct with her hands on the controls. The guardrail is 2 feet below the duct and closing. What should she have done?',
        ['Driven faster to get past the duct before it closed in', 'Raised the platform higher to clear the bottom of the duct', '+Stopped short, checked clearance, and lowered before going under', 'Ducked below the top rail and kept driving under it'],
        'Look up before you move up or under. Stop short of overhead structures, check clearance and approach slowly. Secondary guarding helps, but it\'s the backup, not the plan.',
        'ANSI/SAIA A92.22; OSHA Hazard Alert 3842'),
      mc('x23b', 'm6',
        'The scissor has a secondary guarding bar that stops functions when pressed. What is the right way to think about it?',
        ['It means the operator no longer needs to watch overhead', '+It\'s a backup: you still plan the approach and look up', 'Tape it down: it causes nuisance stops near ducts', 'It only matters outdoors, under canopies and steel'],
        'Secondary guarding reduces the chance of being crushed against an overhead structure. Never defeat it, and never rely on it instead of a careful approach.',
        'ANSI/SAIA A92.22'),
      mc('x23c', 'm6',
        'Nina is raising the boom basket under the entry-canopy steel. She\'s facing the wall, leaning over the controls. What is the most immediate danger?',
        ['Tip-over from the long reach toward the wall', '+Being crushed between controls and canopy steel', 'Electrocution from the canopy lighting', 'A dead battery stranding her at height'],
        'Leaning over the controls while raising under steel is the classic entrapment setup: the operator gets pinned against the controls, which can keep the machine moving. Look up, stand upright, approach slowly.',
        'ANSI/SAIA A92.22; 1926.21(b)(2)')
    ] },

    { id: 'x24', area: 'm6', critical: false, scenario: true, tag: 'hotspot atrium', pool: [
      hot('x24a', 'm6', 'atrium',
        'Atrium MEP rough-in. Select every hazard that puts a worker above or outside the guardrails.',
        ['at-climb-rails', 'at-ladder-on-platform', 'at-gate-open'],
        'Standing on the midrail, a stepladder on the deck and the gate propped open. The lift with its gate closed and occupants inside the rails is right.',
        '1926.453(b)(2)(iv); 1926.451(g)(4)'),
      hot('x24b', 'm6', 'atrium',
        'Atrium MEP rough-in. Select every hazard involving movement or travel of a scissor.',
        ['at-floor-opening', 'at-drive-debris', 'at-overhead-duct'],
        'Driving toward an uncovered floor opening, driving elevated over cords and debris, and raising into the duct. The lift with a spotter and cones is set up right.',
        '1926.452(w)(6); ANSI/SAIA A92.22'),
      hot('x24c', 'm6', 'atrium',
        'Atrium MEP rough-in. Select every crush or pinch hazard.',
        ['at-overhead-duct', 'at-ground-pinch'],
        'The occupant near the duct while raising and the worker on the ground reaching into the scissor stack. Keep everyone clear of the scissor arms when the lift moves.',
        'ANSI/SAIA A92.22')
    ] },

    { id: 'x25', area: 'm6', critical: false, scenario: true, tag: 'elevated travel', pool: [
      mc('x25a', 'm6',
        'Ray wants to drive the 45-ft boom along the north face with Nina in the basket and the boom up. When is that allowed?',
        ['Never: no aerial lift may travel with anyone elevated', 'Any time, as long as he drives at the slowest speed', '+Only if the machine is specifically designed for elevated travel', 'Only with a spotter walking beside the chassis'],
        'An aerial lift is not moved with workers elevated unless it\'s specifically designed for that. Self-propelled Type 3 booms are; follow the manual\'s limits for ground, slope and speed.',
        '1926.453(b)(2)(viii)'),
      mc('x25b', 'm6',
        'Under the mobile-scaffold rule, what must the floor be like before workers ride a scissor that\'s being moved?',
        ['Within 10° of level and swept clean', '+Within 3° of level, free of pits, holes and obstructions', 'Any surface the tires can climb at low speed', 'Paved or concrete, any slope the machine allows'],
        'Within 3 degrees of level and free of pits, holes and obstructions. Clear the travel path before you drive elevated.',
        '1926.452(w)(6)(i)'),
      mc('x25c', 'm6',
        'Before a boom lift is moved for travel between work areas, what does 1926.453 require?',
        ['A new workplace risk assessment for the next area', '+Check that the boom is cradled and outriggers are stowed', 'A full frequent inspection by a qualified mechanic first', 'Disconnecting the platform controls for the move'],
        'Boom cradled, outriggers stowed, then travel. Elevated travel only on machines designed for it.',
        '1926.453(b)(2)(xii)')
    ] },

    { id: 'x26', area: 'm6', critical: false, scenario: true, tag: 'travel path', pool: [
      mc('x26a', 'm6',
        'The travel path across the atrium crosses a slab step-down and an uncovered floor opening near the stair. What does Vic do?',
        ['Drive elevated and steer carefully around both of them', '+Lower it, get the opening covered, and use a spotter', 'Drive fast across them so the wheels bridge the gap', 'Raise it higher so the pothole guards deploy first'],
        'Drop-offs and holes tip scissors. Lower before you move near them, protect the opening, and get a spotter.',
        '1926.452(w)(6)(i); OSHA Hazard Alert 3842'),
      mc('x26b', 'm6',
        'The scissor\'s pothole guards are bent and won\'t deploy. Why does that matter when driving elevated?',
        ['It doesn\'t: they are bumpers that protect the chassis paint', '+They keep it from tipping if a wheel drops; tag it out', 'They only matter outdoors on gravel and broken pavement', 'They protect the battery tray from curbs and ramps'],
        'Pothole protection is a stability device. A failed device is a defect: tag it out.',
        'ANSI/SAIA A92.20; ANSI/SAIA A92.22'),
      mc('x26c', 'm6',
        'Nina must drive the boom stowed across the north lot, which has a new curb and a soft patch. What\'s the safe approach?',
        ['Drive straight across at top speed to get it done', '+Plan a route around them, drive slow and stowed, use a spotter', 'Raise the boom a little to see over the curb', 'Let some air out of the tires to cross the soft patch without sinking'],
        'Plan the travel route as part of the risk assessment. Stowed, slow, around obstacles, with a spotter.',
        'ANSI/SAIA A92.22; 1926.453(b)(2)(xii)')
    ] },

    { id: 'x27', area: 'm6', critical: false, scenario: true, tag: 'overhead approach', pool: [
      seq('x27a', 'm6',
        'Put the approach to the atrium duct in order.',
        ['Stop short and look up: identify the duct, main and joists',
         'Make sure everyone on the platform is inside the rails, upright and clear of the controls\' path',
         'Raise or drive slowly, one function at a time',
         'Stop with clearance between heads, hands and the overhead structure',
         'Do the work with feet on the floor; reposition if it\'s out of reach'],
        'Look, brief, feather, stop, work. Slow single functions near overhead structures leave time to react.',
        'ANSI/SAIA A92.22'),
      seq('x27b', 'm6',
        'Put the steps for moving a scissor across the atrium in order.',
        ['Walk the route: openings, slopes, debris, cords, overhead',
         'Fix or barricade what you find and post a spotter',
         'Lower the platform as far as the work allows',
         'Tell everyone on the platform the lift is about to move',
         'Drive slowly, watching the path and overhead'],
        'Walk it, fix it, lower, warn, drive. Every person on the platform must know before the lift moves.',
        '1926.452(w)(10); 1926.452(w)(6)'),
      mc('x27c', 'm6',
        'When operating near overhead structures, why use one function at a time?',
        ['It saves battery and hydraulic fluid on long shifts', '+Combined functions are harder to predict and stop near steel', 'The controls physically won\'t allow two functions at once', 'It is required only on booms, never on scissor lifts'],
        'Single, slow functions near structures keep the motion predictable and give you room to stop.',
        'ANSI/SAIA A92.22')
    ] },

    /* =====================================================================
       MODULE 7 — Power lines (4 slots, 1 critical)
       ===================================================================== */
    { id: 'x28', area: 'm7', critical: true, scenario: true, tag: 'power-line clearance', pool: [
      mc('x28a', 'm7',
        'The line on River Road is 13.2 kV and energized. What is the minimum distance any part of Nina\'s boom lift, load or crew must keep from it?',
        ['3 feet', '6 feet', '+10 feet', '20 feet'],
        'At least 10 feet for lines up to 50 kV. Plan the setup so the machine can\'t reach that close, and treat the line as energized unless the utility confirms otherwise.',
        '1926.416(a)(1); OSHA Aerial Lifts fact sheet'),
      mc('x28b', 'm7',
        'Marco says the utility can\'t de-energize the River Road line until Thursday. Nina\'s only setup puts the boom tip 8 ft from it. What\'s the call?',
        ['Go ahead with a dedicated spotter watching the line the whole time', 'Go ahead, as long as the boom is insulated', '+Don\'t: keep 10 ft, or wait for the utility to de-energize it', 'Go ahead, if the crew wears rubber gloves and boots'],
        'Under 10 ft is not allowed for unqualified workers. The options are distance, or de-energize and ground, or guard by the utility. A spotter helps you keep distance; it doesn\'t replace it.',
        '1926.416(a)(1); OSHA Aerial Lifts fact sheet'),
      mc('x28c', 'm7',
        'Ray says, "I\'ve got 11 feet from the basket to the line, we\'re good." What did he forget?',
        ['Nothing: 11 feet is more than the 10 feet required', '+It counts from any part of the machine or load, and lines sway', 'The line is probably dead this far from a substation', 'The distance rule only matters on lines above 50 kV'],
        'Measure from the closest part: boom, jib, glass unit, tools. Allow for sway, sag and boom movement. Ten feet is the floor, not the target.',
        '1926.416(a)(1); OSHA Aerial Lifts fact sheet')
    ] },

    { id: 'x29', area: 'm7', critical: false, scenario: true, tag: 'over 50 kV', pool: [
      num('x29a', 'm7',
        'A 115 kV transmission line crosses the far end of the lot. Using the related equipment rule (10 ft plus 0.4 in for every kV over 50 kV), what is the minimum clearance in inches?',
        146, 1, 'in',
        '115 − 50 = 65 kV over. 65 × 0.4 in = 26 in. 120 in (10 ft) + 26 in = 146 in, about 12 ft 2 in. Get the voltage in writing from the utility.',
        '1926.600(a)(6); 1926.416(a)(1)'),
      num('x29b', 'm7',
        'A 69 kV line runs near a future parking deck. Using 10 ft plus 0.4 in per kV over 50 kV, what is the minimum clearance in inches? (Round to the nearest inch.)',
        128, 1, 'in',
        '69 − 50 = 19 kV over. 19 × 0.4 = 7.6 in. 120 + 7.6 = 127.6, about 128 in (10 ft 8 in).',
        '1926.600(a)(6); 1926.416(a)(1)'),
      num('x29c', 'm7',
        'A 138 kV line is near the hospital campus. Using 10 ft plus 0.4 in per kV over 50 kV, what is the minimum clearance in inches? (Round to the nearest inch.)',
        155, 1, 'in',
        '138 − 50 = 88 kV over. 88 × 0.4 = 35.2 in. 120 + 35.2 = 155.2, about 155 in (12 ft 11 in).',
        '1926.600(a)(6); 1926.416(a)(1)')
    ] },

    { id: 'x30', area: 'm7', critical: false, scenario: true, tag: 'contact response', pool: [
      mc('x30a', 'm7',
        'The jib touches the line. The machine is energized and Nina is in the basket. What should she do first?',
        ['Climb down the boom as fast as she safely can', 'Jump clear of the basket onto the ground below and run', '+Stay in the basket and move the boom away if the controls work', 'Call someone on the ground to help pull her out'],
        'Stay put and keep others away. If the controls work, move away from the line. Climbing out makes you the path to ground.',
        '1926.416(a)(1); OSHA Aerial Lifts fact sheet'),
      mc('x30b', 'm7',
        'The boom is in contact with the line. Dee runs toward the ground controls to help. What should the crew do?',
        ['Let her lower the boom quickly from the ground controls to free Nina', '+Stop her, keep everyone clear, call the utility and 911', 'Have her put on rubber boots and gloves first', 'Hand her a dry wooden pole to push the boom clear'],
        'The ground around an energized machine can be live. Nobody touches the machine or goes near it until the utility says the line is dead.',
        '1926.416(a)(1)'),
      mc('x30c', 'm7',
        'If a fire forces the operator to leave an energized machine, how should they get off?',
        ['Step down normally, holding the rail, one foot at a time', '+Jump clear, land feet together, then shuffle away', 'Slide down the boom, staying on the insulated section', 'Run away quickly with long strides once on the ground'],
        'Jump clear, land feet together, shuffle away. Only if staying is more dangerous than leaving.',
        'OSHA Aerial Lifts fact sheet; 1926.21(b)(2)')
    ] },

    { id: 'x31', area: 'm7', critical: false, scenario: true, tag: 'before work near lines', pool: [
      mc('x31a', 'm7',
        'Before the north-face work starts, what does 1926.416(a)(3) require of the employer?',
        ['Nothing, until a boom actually gets close to a line', '+Locate energized circuits, post signs, and tell the crew', 'Ask the utility to insulate every line near the site before work', 'Rent an insulated boom for any work near the lines'],
        'Find the lines, mark them, tell the crew. That\'s a pre-task duty, not a reaction.',
        '1926.416(a)(3)'),
      mc('x31b', 'm7',
        'Vic says the River Road line is "probably just phone cable." How should the crew treat it?',
        ['As phone cable, since Vic is a licensed electrician', '+As energized until the utility confirms otherwise', 'As dead, because it isn\'t humming or sparking', 'As safe to touch if it has a covering on it'],
        'Treat every overhead line as energized until the utility confirms otherwise. Covers on lines are weather protection, not insulation you can touch.',
        'OSHA Aerial Lifts fact sheet; 1926.416(a)(1)'),
      mc('x31c', 'm7',
        'Which of these protects a non-electrical crew working near an energized line?',
        ['Using a wooden ladder on the platform near the line', 'Wearing rubber-soled boots and leather gloves', '+Keeping the distance, or de-energized and grounded lines', 'Putting an insulated bucket on whatever lift the crew happens to use'],
        'Distance, or de-energize and ground, or utility guarding. Those are the options under 1926.416(a)(1).',
        '1926.416(a)(1)')
    ] },

    /* =====================================================================
       MODULE 8 — Rescue (4 slots, 1 critical)
       ===================================================================== */
    { id: 'x32', area: 'm8', critical: true, scenario: true, tag: 'rescue plan', pool: [
      mc('x32a', 'm8',
        'Nina\'s crew is about to go up at the curtain wall. Nobody on the ground knows where the emergency lowering is. What\'s missing?',
        ['Nothing: 911 and the fire department\'s ladder truck can get them down', '+A rescue plan with a trained person at the ground controls', 'A second harness and lanyard stored on the platform', 'A taller boom so they can reach the roof as an exit'],
        'Before anyone goes up: a documented rescue plan, a trained person on the ground who knows that machine\'s ground controls and emergency lowering, and a backup. 911 is not a plan.',
        'ANSI/SAIA A92.22; 1926.453(b)(2)(ix)'),
      multi('x32b', 'm8',
        'Jordan is reviewing the site MEWP rescue plan. Select everything it should include.',
        ['+Who on the ground is trained on each machine\'s ground controls and emergency lowering', '+How to bring down a suspended worker quickly', '+Equipment on hand and how to call for help', '+A backup method if the machine itself has failed', 'The superintendent\'s cell number only'],
        'Who, how, with what and the backup. Train the ground person on each machine, and rehearse it.',
        'ANSI/SAIA A92.22; 1926.502(d)(20)'),
      mc('x32c', 'm8',
        'When should the rescue plan be in place?',
        ['After the first emergency, so it reflects what happened', '+Before anyone goes up, as part of the risk assessment', 'Only for lifts working over 40 feet above the ground', 'Only if the rental company or the owner asks for one'],
        'Before use. Know how you get down before you go up.',
        'ANSI/SAIA A92.22')
    ] },

    { id: 'x33', area: 'm8', critical: false, scenario: true, tag: 'ground controls / emergency lowering', pool: [
      mc('x33a', 'm8',
        'Ray is at about 40 ft at the curtain wall. He says he feels dizzy and can\'t run the controls. What does Tasha do first?',
        ['Climb up the boom to reach him and run the controls', 'Call 911 and wait for the fire department\'s ladder', '+Tell Ray she\'s taking over and lower him from the ground controls', 'Send another lift up beside him so someone can pull him across'],
        'Lower controls override the upper controls; that\'s what they\'re for. Bring him down, call for help, and keep the path clear.',
        '1926.453(b)(2)(ix)'),
      mc('x33b', 'm8',
        'When may someone operate the lower controls while a worker is in the basket?',
        ['Any time the ground person thinks it\'s needed', '+With permission from the platform occupant, or in an emergency', 'Only when the platform is below 10 feet and in plain sight', 'Never: the ground controls are for the mechanic'],
        'Lower controls are not used without permission from the employee in the lift, except in an emergency.',
        '1926.453(b)(2)(ix)'),
      mc('x33c', 'm8',
        'The boom has lost all power at height. The ground controls do nothing. What\'s the next step in the plan?',
        ['Wait for the battery to recover and try the controls again', '+Use the manual emergency lowering system and call the backup', 'Jump-start the machine from a pickup truck\'s battery', 'Have the occupant climb down the boom to the ground'],
        'Most MEWPs have an auxiliary or manual lowering system for exactly this. Know where it is on each machine; familiarization covers it.',
        'ANSI/SAIA A92.24; ANSI/SAIA A92.22')
    ] },

    { id: 'x34', area: 'm8', critical: false, scenario: true, tag: 'suspended worker', pool: [
      seq('x34a', 'm8',
        'A glazier was thrown from the basket and is hanging from his lanyard below the platform. Put the response in order.',
        ['Call for help and start the rescue plan',
         'Talk to him and keep him calm; have him use relief straps or move his legs if he can',
         'Lower the platform carefully with the ground controls, watching his position',
         'Get him to the ground and supported, and have him checked medically',
         'Tag the gear and the machine out and report the incident'],
        'Alarm, reassure, lower, care, report. Suspension can become dangerous within minutes, so the plan has to move fast.',
        '1926.502(d)(20); ANSI/SAIA A92.22'),
      mc('x34b', 'm8',
        'Why is speed so important when someone is suspended in a harness?',
        ['They will panic and may unclip themselves', '+Hanging still in a harness can turn deadly within minutes', 'The lanyard keeps stretching and may let them reach the ground', 'OSHA fines are higher after 30 minutes of hanging'],
        'Suspension intolerance can develop within minutes. Plan for prompt rescue and get the worker down fast.',
        '1926.502(d)(20)'),
      mc('x34c', 'm8',
        'After a fall arrest, the lanyard\'s energy absorber has deployed. What happens to it?',
        ['Repack the absorber pouch and keep using it', '+Remove it from service; a deployed absorber is not reused', 'Move it to scissor-lift use only, where falls are short', 'Keep using it until the next annual inspection'],
        'Components that arrested a fall are removed from service. A deployed absorber is done.',
        '1926.502(d)(19)')
    ] },

    { id: 'x35', area: 'm8', critical: false, scenario: true, tag: 'rescue roles', pool: [
      mc('x35a', 'm8',
        'Who should be at the ground controls position when Nina\'s crew works at height?',
        ['Whoever happens to be closest to the lift when something goes wrong', '+Someone trained on that machine\'s ground controls, close by', 'Only the safety manager, who owns the rescue plan', 'Nobody: the operator can always lower themselves'],
        'The rescue plan names a trained ground person for each machine. Untrained people at the ground controls can make things worse.',
        'ANSI/SAIA A92.22; ANSI/SAIA A92.24'),
      mc('x35b', 'm8',
        'The occupant (not the operator) is in the basket when the operator collapses. What should the occupant know how to do?',
        ['Nothing: occupants just ride along and follow the operator\'s lead', '+Use the platform controls to bring it down, as briefed', 'Climb down the boom to get help from the ground', 'Step off onto the roof or the nearest floor slab'],
        'Occupants are instructed on emergency controls and procedures for the machine they ride. That\'s why the briefing happens before going up.',
        'ANSI/SAIA A92.24'),
      mc('x35c', 'm8',
        'Jordan wants to test the rescue plan. What\'s the best practice?',
        ['File it with the site documents and wait', '+Run a timed drill using ground controls and manual lowering', 'Ask the rental company to test it at delivery of each machine', 'Read it aloud once at the morning huddle'],
        'Practice it. A drill shows whether the trained person, the equipment and the timing are real.',
        'ANSI/SAIA A92.22')
    ] }
  ];

  C.setExam({
    title: 'Final assessment',
    minutes: 20,
    rules: { pass: 0.8, attempts: 3, criticalRequired: true, count: 35 },
    blueprint: { count: 35, critical: 7, pool: 3, areas: { m1: 3, m2: 4, m3: 5, m4: 5, m5: 5, m6: 5, m7: 4, m8: 4 } },
    intro: [
      '35 questions drawn at random from the pools, mostly Riverside scenarios. Take your time; there is no clock.',
      'To pass you need 80% (28 of 35) and every critical item correct. Critical items cover the pre-start inspection, ground and slope, tying off to the platform, rated capacity, overhead crushing, power-line distance and the rescue plan.',
      'You have 3 attempts. If you miss, the course reopens the modules tied to what you missed. Review them before your next try.'
    ],
    certificate: C.meta ? C.meta.certificate : '',
    slots: slots
  });
})(COURSE);
