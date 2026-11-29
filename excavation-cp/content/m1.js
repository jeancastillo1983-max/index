/* ==========================================================================
   Module 1 — The wall that gave no warning (30 min · Rise + Storyline)
   Objectives: recognize why a trench wall can fail without warning and why
   "it's held all morning" proves nothing; name the mindsets that keep crews in
   unprotected trenches; practice the first words to a foreman who says
   "we've never had a cave-in."
   ========================================================================== */
COURSE.addModule({
  id: 'm1', num: 1, title: 'The wall that gave no warning', minutes: 30,
  build: 'Rise + Storyline',
  tagline: 'Good clay stands. Until the minute it doesn\'t.',
  hero: 'img_m1_hero',
  objectives: [
    'Explain why a trench wall can fail without warning and why a wall that has stood all morning proves nothing.',
    'Name the mindsets ("we\'ve never had a cave-in", "short job", schedule, crew pride) that keep people in unprotected trenches.',
    'Use a short, respectful script to stop entry into an unprotected trench.'
  ],
  citations: ['1926.652(a)(1)', '1926.651(c)(2)', '1926.651(j)(2)', '1926.651(k)(2)', '1926.650(b)', 'NIOSH Preventing Trenching Fatalities (2019)'],
  jobAids: [{ title: 'Stop-work scripts', file: 'jobaids/stop-work-scripts.html',
              pdf: 'jobaids/pdf/stop-work-scripts.pdf', desc: 'Short, respectful words for stopping entry and work in an unsafe excavation.' }],
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm1-l1', title: 'Monday on the storm lateral', minutes: 10, blocks: [
      { type: 'hero', kicker: 'Module 1', title: 'The wall that gave no warning',
        text: `Monday, 7:10 a.m., the storm lateral in the north lot. Six feet of stiff clay, straight walls, and Dee is at the edge with a level.`,
        media: 'img_m1_hero',
        narration: `Monday morning, ten after seven. My first week as the excavation competent person. Wes dug the storm lateral across the north lot first thing. Six feet deep, straight walls, stiff clay. And Dee is standing at the edge with a pipe level, about to climb down.`,
        sb: { visual: 'Calm, early-morning trench in clay, excavator parked, no one inside. No injury imagery anywhere in this module.', search: 'trench excavation clay morning', build: 'Rise: Banner block with image.' } },

      { type: 'art', src: 'assets/art/scene-lateral.svg',
        alt: 'The Riverside storm lateral: a 6-ft trench with vertical clay walls in the north lot, an excavator at the far end, a spoil pile along one edge, and crew members at the edge.',
        caption: `The storm lateral at 7:10. You'll walk this trench hazard by hazard in Module 4.`,
        narration: `Take a look. Straight walls, a spoil pile, the excavator at the far end. We'll come back and walk this trench properly in Module 4. For now, it's the people I'm watching.`,
        sb: { visual: 'Scene art assets/art/scene-lateral.svg (no hotspots in this module).', search: 'trench excavation spoil pile excavator', build: 'Rise: Image block. Storyline: base slide image for the scenario.' } },

      { type: 'dialogue', title: 'At the edge',
        lines: [
          { speaker: 'dee', text: `Ray, want me to drop in and check grade on that first stick?` },
          { speaker: 'ray', text: `Go ahead. This clay stands all day. You could hang a picture on that wall.` },
          { speaker: 'wes', text: `Dug it myself. Didn't lose a crumb.` },
          { speaker: 'tasha', text: `(to myself) No box. No slope. Six feet. And Dee's already got one boot on the spoil.` },
          { speaker: 'ray', text: `Twenty-eight years, Tasha. We've never had a cave-in.` }
        ],
        narration: `Listen to the reasons stacking up. The clay stands. Wes didn't lose a crumb. Twenty-eight years, never a cave-in. Every one of those is true. None of them is a protective system.`,
        sb: { visual: 'Chat bubbles with avatars, one line per tap.', search: 'n/a', build: 'Storyline dialogue: Next advances; character states (Ray confident, Dee eager, Tasha concerned).' } },

      { type: 'scenario', id: 'm1-monday', title: 'Your call: Dee is about to climb in',
        intro: `Dee is stepping onto the spoil pile to climb down. You have a few seconds.`,
        start: 'n1',
        nodes: {
          n1: { speaker: 'tasha', art: 'assets/art/scene-lateral.svg',
            text: `Dee's halfway onto the spoil. Ray's watching me. What do I do?`,
            choices: [
              { text: `Let Dee check grade. It's one quick shot and the wall looks solid.`, next: 'end_quick', tone: 'bad', fb: `"One quick shot" is how most people end up in an unprotected trench. The wall doesn't know it's quick.`, cite: '1926.652(a)(1)' },
              { text: `"Dee, hold up. Nobody goes in until we've got protection in this trench."`, next: 'n2', tone: 'good', fb: `Stop the entry first. You can explain once nobody's at risk.`, cite: '1926.652(a)(1)' },
              { text: `Tell Dee to stay close to the ladder end and be quick.`, next: 'end_ladder', tone: 'bad', fb: `A ladder gets you out of a trench. It doesn't hold a wall up. And there isn't a ladder in yet.`, cite: '1926.651(c)(2)' }
            ] },
          n2: { speaker: 'ray',
            text: `Ray laughs. "Tasha. It's clay. I've been in deeper than this with nothing a hundred times. You want to lose an hour on a box for one shot of grade?"`,
            choices: [
              { text: `"Your call, Ray. You've got the years."`, next: 'end_backdown', tone: 'bad', fb: `It isn't his call. It's yours. That's what the designation means.`, cite: '1926.650(b)' },
              { text: `"Six feet in clay still needs protection, Ray. Wes can set the box now and Dee shoots grade from inside it. Or Dee shoots it from up top with the rod."`, next: 'n3', tone: 'good', fb: `You gave the rule and two ways to keep working. That's how you win this one.`, cite: '1926.652(a)(1)' },
              { text: `"I'm writing you up if anyone goes in there."`, next: 'n3b', tone: 'ok', fb: `It may stop the entry, but threats make Ray dig in. Lead with the fix.` }
            ] },
          n3: { speaker: 'wes',
            text: `Wes leans out of the cab. "Box is on the lowboy. Fifteen minutes to set it." Ray shrugs. "Fine. Your clock."`,
            choices: [
              { text: `"Thanks, Wes. Before you swing it in: let's pull that spoil back off the edge and get a ladder in the box."`, next: 'end_good', tone: 'good', fb: `You fixed the next two hazards before they became the next argument.`, cite: '1926.651(j)(2); 1926.651(c)(2)' },
              { text: `"Good. Set it and we're done."`, next: 'end_ok', tone: 'ok', fb: `The box is the big one. But the spoil's still at the edge and there's no way out.` }
            ] },
          n3b: { speaker: 'ray',
            text: `Ray goes quiet and walks off to call Marco. Dee stays up top, looking at the ground.`,
            choices: [
              { text: `Catch Ray: "I'm not trying to show you up. Help me get the box in and we're both covered."`, next: 'n3', tone: 'good', fb: `Repairing it fast matters. You'll need Ray on your side every day of this job.` },
              { text: `Let him cool off. He'll get over it.`, next: 'end_ok', tone: 'ok', fb: `Entry's stopped, but Ray's going to Marco with his version of it.` }
            ] },
          end_good: { end: true, outcome: 'good', title: 'Fifteen minutes and a lesson Dee keeps',
            text: `The box went in, spoil came back off the edge, and Dee climbed down a ladder inside the box. Ray called it "babysitting." At lunch Dee asked you how you knew. That's the real win.`,
            cite: '1926.652(a)(1)' },
          end_ok: { end: true, outcome: 'ok', title: 'Protected, mostly',
            text: `Nobody went in unprotected. But the spoil is still at the lip and there's no ladder, so you'll be having a second conversation by nine.` },
          end_backdown: { end: true, outcome: 'bad', title: 'Nothing happened',
            text: `Dee shot grade and climbed out. Nothing happened. Now Dee knows the competent person backs down when Ray pushes. That lesson lasts longer than this trench.` },
          end_quick: { end: true, outcome: 'bad', title: 'The quick shot',
            text: `Nothing happened. This time. Dee learned that six feet of clay is fine for "a quick one." The next quick one is in Riverside Avenue, in sand, next to traffic.` },
          end_ladder: { end: true, outcome: 'bad', title: 'Close to a ladder that isn\'t there',
            text: `Dee went in without protection and without a ladder. A wall that lets go doesn't give you time to reach a ladder, even one that's in the hole.` }
        },
        narration: `Your call. Dee is already stepping onto the spoil. What do I do?`,
        sb: { visual: 'Storm lateral scene; avatars per node; outcome banners.', search: 'trench excavation worker ladder', build: 'Storyline branching: 4 decision slides, 5 endings. Variable Ray_Thread (good/ok/bad) is read again in M8.' } },

      { type: 'callout', variant: 'receipt', title: 'The receipt',
        body: `Everyone in an excavation 5 feet or deeper needs a protective system, unless it's entirely in stable rock. Under 5 feet, the competent person still examines the ground and decides.`,
        cite: '1926.652(a)(1)',
        narration: `Here's the rule behind that call. Five feet or deeper, protection, unless it's all stable rock. Clay isn't rock. Under five feet, you still look, and if you see any sign of a cave-in, you protect it.` },

      { type: 'continue', label: 'Next: what a cave-in really is' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm1-l2', title: 'What a cave-in really is', minutes: 10, blocks: [
      { type: 'text', heading: 'Wes saw one',
        body: `At lunch I asked Wes why he didn't argue about the box. He set his sandwich down. Then he told me this.`,
        narration: `At lunch I asked Wes why he didn't push back about the box. He set his sandwich down and told me this.` },

      { type: 'story', id: 'm1-story', speaker: 'wes',
        chapters: [
          { title: '1 · Good clay', icon: 'layers',
            text: `Fifteen years ago. Water line on a subdivision job. Seven feet, the best clay I ever dug. Walls like a knife cut. We had a box on site. Nobody wanted to wait for it.`,
            choice: { question: 'Where would you have stopped this?',
              options: [
                { text: `Nowhere yet. Good clay, sharp walls, experienced crew.`, fb: `That's what everyone there thought. Seven feet needs protection no matter how the walls look.` },
                { text: `Right here: the box is on site and the trench is seven feet. Box goes in before anyone does.`, best: true, fb: `Yes. The fix was sitting on the trailer. The only thing missing was somebody saying "not yet."` },
                { text: `Tell the crew to watch the walls closely.`, fb: `Watching doesn't help. A wall can let go faster than anyone can react.` }
              ] } },
          { title: '2 · The afternoon', icon: 'sun',
            text: `It got hot. The face dried out and you could see little cracks along the top, maybe two feet back from the edge. I was setting spoil right there because the swing was short.`,
            choice: { question: 'What changed?',
              options: [
                { text: `Nothing important. Clay always cracks a little when it dries.`, fb: `Cracks parallel to the edge are the wall telling you it's separating. Add spoil on top of that and you've added weight right where it's weakest.` },
                { text: `Tension cracks plus spoil load at the edge. Get people out, move the spoil back at least 2 feet, and protect it.`, best: true, fb: `Exactly. Cracks are evidence of a possible cave-in. People come out until it's fixed.` },
                { text: `The heat. Give the crew a water break.`, fb: `Good for the crew, but the wall is the problem, and nobody is looking at it.` }
              ] } },
          { title: '3 · The wall', icon: 'alert',
            text: `No sound. No warning. A slab of that wall just leaned in. Mikey was bent over the pipe. It took him to the chest in about a second.`,
            choice: { question: 'Why couldn\'t he get out?',
              options: [
                { text: `He wasn't paying attention.`, fb: `He was doing his job. Nobody outruns a wall that comes in that fast, paying attention or not.` },
                { text: `A cave-in moves in about a second, and the soil weighs more than anyone can push against. There's nothing to react to.`, best: true, fb: `Right. That's why protection has to be in place before anyone's in the hole. There's no reacting afterward.` },
                { text: `There wasn't a ladder close enough.`, fb: `A ladder matters for getting out. It does nothing when the wall comes in first.` }
              ] } },
          { title: '4 · Digging him out', icon: 'clock',
            text: `Everybody jumped in with shovels. I almost swung the bucket in. The foreman screamed at me to stop. Fire department came, shored the hole, and took a long time getting him out. He couldn't take a full breath the whole time.`,
            choice: { question: 'What was the right move for the crew?',
              options: [
                { text: `Jump in and dig with your hands. Every second counts.`, fb: `Every second counts, which is why you don't add more people to an unprotected hole. The same wall can come in again on all of them.` },
                { text: `Swing the bucket in and lift the soil off fast.`, fb: `The bucket can hit him, and the machine's weight at the edge can bring in more wall. That foreman was right.` },
                { text: `Stop the machine, keep everyone out of the hole, call 911 and say "trench rescue," and get the crew ready to help the rescuers.`, best: true, fb: `Yes. You'll practice this minute by minute in Module 8.` }
              ] } },
          { title: '5 · After', icon: 'user',
            text: `Mikey lived. Long recovery. Never came back to underground work. What gets me is we had the box on the trailer the whole time. Now I set it, and I don't argue with whoever says "not yet."`,
            choice: { question: 'Who could have stopped it?',
              options: [
                { text: `Mikey. He went in.`, fb: `He went into the hole his crew handed him. Blaming him teaches nobody anything.` },
                { text: `Whoever was there every day with the eyes to see it and the authority to say "not yet." That's the competent person.`, best: true, fb: `That's the job you're taking on.` },
                { text: `Nobody. Sometimes the ground just goes.`, fb: `It went for reasons you could see: depth, no box, cracks, spoil on the edge.` }
              ] } }
        ],
        narration: `Wes tells it in his own words. After each chapter, pick where you'd have stepped in.`,
        sb: { visual: 'Five chapter cards with simple icons. Wes avatar. No injury imagery; the burial is described, never shown.', search: 'excavator operator portrait', build: 'Storyline: 5 slides, each a pick-one with 3 feedback layers. Variable Wes_Best counts best answers. Rise alternative: Scenario block.' } },

      { type: 'quote', speaker: 'wes', mood: 'serious',
        text: `The box was on the trailer the whole time.`,
        narration: `The box was on the trailer the whole time. That's the line I keep from Wes.` },

      { type: 'stats',
        items: [
          { value: '3,000+ lb', label: 'one cubic yard of dirt: about a compact car', source: 'NIOSH, Preventing Trenching Fatalities (2019)' },
          { value: '1 second', label: 'about how long Wes says it took. A cave-in moves suddenly; there is nothing to react to', source: 'Story is a composite. Definition of cave-in: 1926.650(b)' },
          { value: '0', label: 'ways to outrun it. Protection goes in before people do', source: '1926.652(a)(1)' }
        ],
        note: `A person buried to the chest can't expand their lungs against that weight. That's why there's no "we'll dig him out fast."`,
        narration: `Here's the physics. A cubic yard of dirt weighs as much as a small car. A wall moves in about a second. And a person buried to the chest can't push against that weight to breathe. There's no outrunning it and no fast dig-out. The only fix is protection in the hole before anybody is.`,
        sb: { visual: 'Stat tiles; cube of soil next to a compact car silhouette.', search: 'soil weight car comparison', build: 'Rise: Statement block or three-column layout.' } },

      { type: 'cards', mode: 'myth', title: 'Myth or field truth?',
        cards: [
          { front: `"I'll see it coming."`, verdict: 'myth',
            back: `Walls often give no warning you can react to. Wes's didn't make a sound. The cracks you can see are warnings for the competent person, before anyone's inside.`, cite: '1926.651(k)(2)' },
          { front: `"Good clay stands."`, verdict: 'myth',
            back: `Clay stands until it dries, cracks, gets wet, gets loaded with spoil or shaken by traffic. Only stable rock is exempt from protection.`, cite: '1926.652(a)(1)' },
          { front: `"It's a short job. In and out."`, verdict: 'myth',
            back: `A wall that fails takes a second. Short jobs get skipped protection because they feel too short to bother.` },
          { front: `"If someone gets buried, we can dig them out."`, verdict: 'myth',
            back: `More people in an unprotected hole means more people under the next slough. Stop, keep everyone out, call 911 and say "trench rescue."` },
          { front: `"Spoil goes at least 2 feet back from the edge."`, verdict: 'truth',
            back: `Spoil, pipe and equipment stay 2 feet back or behind a retaining device, so they can't roll in or load the wall.`, cite: '1926.651(j)(2)' },
          { front: `"A trench 4 feet or deeper needs a way out within 25 feet."`, verdict: 'truth',
            back: `Ladder, stairs or ramp, so nobody travels more than 25 feet sideways to get out.`, cite: '1926.651(c)(2)' }
        ],
        narration: `You've heard all of these on a job. Call each one before you flip it. Notice which ones you got wrong. Your crew believes those too.`,
        sb: { visual: 'Six flip cards: quote on front; verdict stamp (MYTH red / FIELD TRUTH green) on back.', search: 'construction workers talking trench', build: 'Rise: Flashcards block (6 cards). Storyline: card states Normal/Flipped with verdict stamp.' } },

      { type: 'video', media: 'vid_m1',
        caption: `Real stories from trench safety outreach. Riverside's crew is fictional; these people are not.`,
        watchFor: `Listen for what was already on site, or already known, before the wall moved.`,
        narration: `Wes is a composite of a lot of real stories. The people in this video are real. Listen for what they had, or knew, before the wall moved.`,
        sb: { visual: 'Embedded YouTube video: trench collapse prevention story.', search: 'n/a (web video)', build: 'Rise: Multimedia > Embed block. Storyline: Web Object.' } },

      { type: 'callout', variant: 'field-check', title: 'Field check',
        body: `Is there a trench box, shoring or a slope plan for every open excavation on your site today? If one is "on the trailer," who decides when it goes in?`,
        input: true,
        narration: `Think about your site today. Is there protection in every excavation people go into? If the box is on the trailer, who's deciding when it goes in?` },

      { type: 'continue', label: 'Next: what you\'d say to Ray' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm1-l3', title: 'What you\'d say to Ray', minutes: 10, blocks: [
      { type: 'text', heading: 'Same trench, four excuses',
        body: `Every unprotected trench comes with a sentence that makes it sound fine. Sort what you hear at Riverside by the mindset behind it.`,
        narration: `Every unprotected trench comes with a sentence that makes it sound fine. Let's sort what the Riverside crew says by the mindset behind it.` },

      { type: 'sort', id: 'm1-mindsets', title: 'Name the mindset',
        prompt: `Tap a line, then tap the mindset behind it.`,
        buckets: [
          { id: 'norm', label: 'Normalization', hint: `"We've never had a cave-in."` },
          { id: 'opt', label: 'Won\'t happen to me', hint: `"I'll see it coming."` },
          { id: 'prod', label: 'Production pressure', hint: `"We're behind."` },
          { id: 'cult', label: 'Crew culture & pride', hint: `"Boxes are for rookies."` }
        ],
        items: [
          { text: `"Twenty-eight years and we've never had a cave-in."`, bucket: 'norm', fb: `A long run of luck turns into proof. The dirt doesn't know your record.` },
          { text: `"We always lay the first stick before the box shows up."`, bucket: 'norm', fb: `"Always" is the giveaway.` },
          { text: `"I'll hear it crack before it goes."`, bucket: 'opt', fb: `Wes's wall made no sound. There's nothing to react to.` },
          { text: `"I'm only down there two minutes to set grade."`, bucket: 'opt', fb: `A wall fails in about a second. Two minutes is plenty.` },
          { text: `"The city closes the street Monday. Skip the box on this stretch."`, bucket: 'prod', fb: `The permit window is real. So is the wall.` },
          { text: `"Set the spoil right there, the swing's shorter and we're behind."`, bucket: 'prod', fb: `Faster swing, heavier edge. Spoil goes at least 2 feet back.` },
          { text: `"Real pipe layers don't need a box for six feet of clay."`, bucket: 'cult', fb: `Pride makes protection look like weakness.` },
          { text: `"Dee, don't be the one holding us up asking about the box."`, bucket: 'cult', fb: `This one teaches the apprentice to stay quiet. That's the dangerous part.` }
        ],
        sb: { visual: 'Eight speech-bubble cards; four labeled bins.', search: 'construction crew talking', build: 'Storyline drag-and-drop: 8 drag items, 4 drop targets, per-item feedback, Submit enables when all placed.' } },

      { type: 'tabs',
        items: [
          { title: 'Normalization', body: [`<b>Sounds like:</b> "We've never had a cave-in."`, `<b>What you say:</b> "I believe you. What's different today?" Fill, water, traffic, a deeper cut, a new hand. Then fix the hole, not the person.`] },
          { title: 'Won\'t happen to me', body: [`<b>Sounds like:</b> "I'll see it coming."`, `<b>What you say:</b> Skip the argument about skill. Talk physics: "A yard of dirt is a car. Nobody outruns a car falling on them."`] },
          { title: 'Production pressure', body: [`<b>Sounds like:</b> "Just get the pipe in, we're behind."`, `<b>What you say:</b> Bring the fix with the problem: "Fifteen minutes for the box, or the street's shut for a month if somebody gets buried."`] },
          { title: 'Crew culture', body: [`<b>Sounds like:</b> "Boxes are for rookies."`, `<b>What you say:</b> Make it the pro move: "Dee copies you. Show her how a pro sets up a hole."`] }
        ],
        narration: `Naming the mindset is half of it. The other half is what you say back. Open each tab. You'll practice these for real in Module 8, with Marco and Ray pushing back.`,
        sb: { build: 'Rise: Tabs block (4 tabs). Each tab: "Sounds like" + "What you say".' } },

      { type: 'dialogue', title: 'Practice: the next morning',
        lines: [
          { speaker: 'ray', text: `You made us look slow yesterday, Tasha. Twenty-eight years, never had a cave-in.` },
          { speaker: 'tasha', text: `I know, Ray. That record's a big part of why the crew listens to you.` },
          { speaker: 'tasha', text: `So help me keep it. The street's in old fill next to traffic. That's not your north-lot clay.` },
          { speaker: 'ray', text: `...The street's different. I'll give you that.` },
          { speaker: 'tasha', text: `Then let's set the rule together: nobody in past five feet without the box. You say it at the huddle.` },
          { speaker: 'ray', text: `Fine. But you're buying coffee.` }
        ],
        narration: `Here's what that sounds like when it goes well. Notice I didn't argue with his record. I asked him to help protect it, and I gave him the job of saying it at the huddle.`,
        sb: { visual: 'Chat bubbles; Ray softens across the exchange.', search: 'n/a', build: 'Storyline dialogue with character states (Ray pushback → calm).' } },

      { type: 'reflect', id: 'm1-gut-never',
        prompt: `Gut check: Who on your crew says "we've never had a cave-in"? What would you say back, in your own words?`,
        placeholder: `Only you see this. Write the actual sentence you'd use.`,
        narration: `Gut check. Only you will see this. Who on your crew says "we've never had a cave-in"? Write the sentence you'd actually say back.`,
        sb: { build: 'Storyline text entry (variable GutCheck_M1) or Rise open-ended Knowledge Check, ungraded.' } },

      { type: 'download', title: 'Stop-work scripts',
        desc: `Short, respectful words for stopping entry into an unprotected trench and getting the fix moving.`,
        file: 'jobaids/stop-work-scripts.html', pdf: 'jobaids/pdf/stop-work-scripts.pdf',
        narration: `Here's a pocket set of scripts. You'll add to it in Module 8.` },

      { type: 'callout', variant: 'monday', title: 'Monday',
        body: `Find one excavation on your site where people go in. Check three things before anyone climbs down: depth, protection in place, and a ladder within 25 feet. If one is missing, nobody goes in until it's fixed.`,
        cite: '1926.652(a)(1); 1926.651(c)(2)',
        narration: `Here's your Monday job. Pick one excavation people go into. Check three things before anyone climbs down: how deep it is, whether protection is in, and whether there's a ladder within twenty-five feet. If one's missing, nobody goes in until it's fixed.` }
    ] }
  ],

  kc: { title: 'Knowledge check: Module 1', questions: [
    { question: `Wes's trench was 7 feet deep in stiff clay with sharp, straight walls. What protection did it need?`,
      options: [
        { text: `None. Stiff clay with sharp walls is stable.`, correct: false, fb: `Only stable rock is exempt. Clay is soil.` },
        { text: `A protective system (sloping, shoring or a shield), because it's 5 feet or deeper and not stable rock.`, correct: true, fb: `Right. Depth sets the requirement, not how good the walls look.` },
        { text: `Only a ladder, since the walls weren't cracked yet.`, correct: false, fb: `A ladder is required too, but it's egress, not protection.` }
      ],
      explain: `Each employee in an excavation 5 feet or deeper must be protected from cave-ins unless the excavation is entirely in stable rock.`, cite: '1926.652(a)(1)' },
    { question: `Ray says, "Twenty-eight years and we've never had a cave-in." Which mindset is that?`,
      options: [
        { text: `Normalization: a long run of luck feels like proof that the risk is gone.`, correct: true, fb: `Yes. The record is real; the conclusion isn't.` },
        { text: `Production pressure`, correct: false, fb: `Nobody mentioned the schedule. It's the history doing the talking.` },
        { text: `It's not a mindset. It's evidence the crew is safe.`, correct: false, fb: `Past outcomes don't change the soil in today's trench.` }
      ],
      explain: `Normalization of risk: each time a shortcut works, the crew gets more confident even though the exposure hasn't changed.`, cite: '1926.652(a)(1)' },
    { question: `A coworker is buried to the chest in an unprotected trench. What should the crew do first?`,
      options: [
        { text: `Jump in with shovels and dig fast.`, correct: false, fb: `That puts more people under the next slough.` },
        { text: `Stop nearby equipment, keep everyone out of the trench, call 911 and say "trench rescue."`, correct: true, fb: `Right. Don't create more victims. Get trained rescuers moving now.` },
        { text: `Use the excavator bucket to lift the soil off.`, correct: false, fb: `The bucket can strike the victim, and the machine at the edge can collapse more wall.` }
      ],
      explain: `Untrained rescuers entering an unprotected trench often become victims. Stop equipment and vibration, keep people out, call for trench rescue, and prepare information for responders.`, cite: '1926.651(k)(2)' },
    { question: `Wes saw cracks running parallel to the edge, about 2 feet back, with spoil piled on top. What does the competent person do?`,
      options: [
        { text: `Keep working and watch the cracks.`, correct: false, fb: `Cracks are evidence of a possible cave-in. Watching isn't a precaution.` },
        { text: `Remove the crew from the trench until the hazard is fixed: spoil moved back at least 2 feet and the trench protected.`, correct: true, fb: `Yes. Out first, then fix, then back in.` },
        { text: `Note it on tomorrow's inspection.`, correct: false, fb: `Tomorrow is too late. Prompt means now.` }
      ],
      explain: `When the competent person finds evidence of a possible cave-in, exposed employees are removed until precautions are taken. Spoil stays at least 2 feet from the edge.`, cite: '1926.651(k)(2); 1926.651(j)(2)' }
  ] }
});
