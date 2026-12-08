/* ==========================================================================
   Exam engine (BUILD-SPEC §5), certificate and field verification views.
   FP.exam.renderExam(host) · renderCertificate(host) · renderVerification(host)
   ========================================================================== */
(function (root) {
  'use strict';
  var FP = root.FP, h = FP.h, P = FP.paras;
  var CFG = root.FP_CONFIG || {};
  var LETTERS = 'ABCDEFGHIJ';
  function FIELD_DEFAULT() {
    var T = FP.t;
    return [
      [T('exam.field1'), T('exam.mod', { n: 3 })],
      [T('exam.field2'), T('exam.mod', { n: 4 })],
      [T('exam.field3'), T('exam.mods', { a: 5, b: 6 })],
      [T('exam.field4'), T('exam.mod', { n: 5 })],
      [T('exam.field5'), T('exam.mods', { a: 4, b: 6 })],
      [T('exam.field6'), T('exam.mod', { n: 7 })],
      [T('exam.field7'), T('exam.mod', { n: 8 })],
      [T('exam.field8'), T('exam.mod', { n: 8 })]
    ];
  }

  function C() { return root.COURSE || {}; }
  /* Field verification items come from COURSE.meta.fieldVerification ([[item, module ref], ...]) */
  function FIELD() { var m = C().meta || {}; return (m.fieldVerification && m.fieldVerification.length) ? m.fieldVerification : FIELD_DEFAULT(); }
  function E() { return FP.engine; }
  function ES() { return E().state.e; }
  function rules() { var r = (C().exam && C().exam.rules) || {}; return { pass: r.pass || 0.8, attempts: r.attempts || 3, count: r.count || 40, critical: r.criticalRequired !== false }; }
  function areaTitle(id) {
    var o = (C().outline || []).find(function (x) { return x.id === id; }) || (C().getModule && C().getModule(id));
    return o ? FP.t('mod.numTitle', { n: o.num, title: o.title }) : id;
  }
  function cite(c) { if (!c) return null; var l = Array.isArray(c) ? c : [c]; return h('p', { class: 'cite-row' }, h('span', { class: 'cite-label' }, FP.t('receipt')), l.map(function (x) { return h('cite', { html: x }); })); }
  function band(kicker, title, sub, media) {
    var md = FP.media(media);
    return h('div', { class: 'band band--compact' },
      md && md.type === 'image' ? h('img', { class: 'band-img', src: md.src, alt: '' }) : h('div', { class: 'band-art' }, FP.art.frame()),
      h('div', { class: 'band-shade' }),
      h('div', { class: 'band-inner' }, h('p', { class: 'kicker kicker--band' }, kicker), h('h1', { class: 'band-title band-title--small' }, title), sub ? h('p', { class: 'band-meta' }, sub) : null),
      h('div', { class: 'band-stripe', 'aria-hidden': 'true' }));
  }
  function card(icon, heading, body, actions, tone) {
    return h('div', { class: 'exam-card' + (tone ? ' tone-' + tone : '') }, h('span', { class: 'exam-card-ico' }, FP.icon(icon, 26)),
      h('div', null, h('h2', { class: 'h3' }, heading), body ? h('div', { class: 'prose' }, body) : null, actions ? h('div', { class: 'exam-actions' }, actions) : null));
  }

  /* ---------------- answer helpers ---------------- */
  function isCorrect(q, a) {
    if (a == null) return false;
    switch (q.type) {
      case 'mc': return q.options[a] && !!q.options[a].correct;
      case 'multi': return q.options.every(function (o, i) { return !!o.correct === !!(a && a[i]); });
      case 'numeric': {
        var v = parseFloat(String(a).replace(/[^0-9.\-]/g, ''));
        return !isNaN(v) && Math.abs(v - q.answer) <= (q.tolerance || 0) + 1e-9;
      }
      case 'sequence': return Array.isArray(a) && a.every(function (x, i) { return x === i; });
      case 'hotspot': {
        var want = q.correct || [];
        var got = Object.keys(a || {}).filter(function (k) { return a[k]; });
        return got.length === want.length && want.every(function (w) { return got.indexOf(w) > -1; });
      }
    }
    return false;
  }
  function correctText(q) {
    switch (q.type) {
      case 'mc': case 'multi': return q.options.filter(function (o) { return o.correct; }).map(function (o) { return FP.strip(o.text); }).join(' + ');
      case 'numeric': return q.answer + (q.unit ? ' ' + q.unit : '');
      case 'sequence': return q.items.map(function (x, i) { return (i + 1) + '. ' + FP.strip(x); }).join('  ');
      case 'hotspot': { var sc = FP.scene(q.scene); return (q.correct || []).map(function (id) { var z = sc && sc.hazards.find(function (x) { return x.id === id; }); return z ? FP.strip(z.label) : id; }).join(', ') || FP.t('exam.noneOfThem'); }
    }
    return '';
  }
  function answerText(q, a) {
    if (a == null) return FP.t('exam.noAnswer');
    switch (q.type) {
      case 'mc': return q.options[a] ? FP.strip(q.options[a].text) : FP.t('exam.noAnswer');
      case 'multi': { var l = q.options.filter(function (o, i) { return a[i]; }).map(function (o) { return FP.strip(o.text); }); return l.length ? l.join(' + ') : FP.t('exam.noAnswer'); }
      case 'numeric': return String(a) + (q.unit ? ' ' + q.unit : '');
      case 'sequence': return a.map(function (x, i) { return (i + 1) + '. ' + FP.strip(q.items[x]); }).join('  ');
      case 'hotspot': { var sc = FP.scene(q.scene); var ids = Object.keys(a).filter(function (k) { return a[k]; }); return ids.map(function (id) { var z = sc && (sc.hazards.concat(sc.decoys || [])).find(function (x) { return x.id === id; }); return z ? FP.strip(z.label) : id; }).join(', ') || FP.t('exam.nothingSelected'); }
    }
    return '';
  }
  function isAnswered(q, a) {
    if (a == null) return false;
    if (q.type === 'multi' || q.type === 'hotspot') return Object.keys(a).some(function (k) { return a[k]; });
    if (q.type === 'numeric') return String(a).trim() !== '';
    return true;
  }

  /* ---------------- draw a paper ---------------- */
  function drawPaper() {
    var ex = C().exam; var last = String(ES().q || '');
    var picks = [];
    var qs = ex.slots.map(function (slot, si) {
      var n = (slot.pool || []).length;
      var prev = last.charAt(si) === '' ? -1 : parseInt(last.charAt(si), 36);
      var choices = []; for (var i = 0; i < n; i++) if (i !== prev || n === 1) choices.push(i);
      var idx = choices[Math.floor(Math.random() * choices.length)] || 0;
      picks.push(idx.toString(36));
      var q = slot.pool[idx];
      return { slot: slot, si: si, idx: idx, q: q, seqOrder: q.type === 'sequence' ? shuffledOrder(q.items.length) : null };
    });
    return { qs: FP.shuffle(qs), picks: picks.join(''), answers: {}, at: 0 };
  }
  function shuffledOrder(n) {
    var o = []; for (var i = 0; i < n; i++) o.push(i);
    var s = FP.shuffle(o);
    if (n > 1 && s.every(function (x, i) { return x === i; })) s.reverse();
    return s;
  }

  /* ---------------- main exam view ---------------- */
  var paper = null;
  function renderExam(host) {
    host.innerHTML = '';
    var ex = C().exam, R = rules(), st = ES(), eng = E();
    host.appendChild(band(FP.t('exam.kicker'), FP.t('exam.title'), FP.t('exam.bandSub', { n: R.count, pct: Math.round(R.pass * 100), a: R.attempts }), 'img_exam_hero'));
    var col = h('div', { class: 'col' });
    host.appendChild(col);
    if (!ex || !ex.slots || !ex.slots.length) { col.appendChild(card('wrench', FP.t('exam.notLoaded'), FP.t('exam.notLoadedText'))); return; }
    if (paper) return takeView(col);
    if (st.p) {
      col.appendChild(card('award', FP.t('exam.passedTitle'), h('p', null, FP.t('exam.bestScore'), h('b', null, st.s + '%'), (C().meta || {}).passNote ? FP.t('exam.passedReady') + ' ' + C().meta.passNote : FP.t('exam.passedText')),
        [h('a', { class: 'btn btn-primary', href: '#certificate' }, FP.icon('award', 18), FP.t('exam.viewCert')), h('a', { class: 'btn btn-quiet', href: '#verification' }, (C().meta || {}).fieldNav || FP.t('rail.verification'), FP.icon('arrow-right', 16))], 'good'));
      return;
    }
    if (st.a >= R.attempts) {
      col.appendChild(card('lock', FP.t('exam.attemptsUsed', { n: R.attempts }), h('p', null, FP.t('exam.attemptsUsedText', { s: st.s })), null, 'bad'));
      return;
    }
    if (!eng.examUnlocked()) {
      var left = eng.modules().filter(function (m) { return !eng.moduleDone(m); });
      col.appendChild(card('lock', FP.t('exam.finishFirst'), h('div', null, h('p', null, FP.t('exam.finishFirstText')),
        h('ul', { class: 'plain-list' }, left.map(function (m) { return h('li', null, h('a', { href: '#' + m.id }, FP.t('mod.numTitle', { n: m.num, title: m.title }))); })))));
      return;
    }
    var rv = eng.reviewList();
    if (rv.length) {
      col.appendChild(card('refresh', FP.t('exam.reviewTitle'), h('div', null,
        h('p', null, FP.t('exam.reviewText')),
        h('ul', { class: 'plain-list' }, rv.map(function (id) { var m = eng.getModule(id); return h('li', null, h('a', { href: '#' + id }, m ? FP.t('mod.numTitle', { n: m.num, title: m.title }) : id)); }))), null, 'ok'));
      return;
    }
    var nCrit = ex.slots.filter(function (s) { return s.critical; }).length;
    col.appendChild(h('div', { class: 'exam-intro' },
      h('p', { class: 'kicker' }, FP.t('exam.attemptOf', { i: st.a + 1, n: R.attempts })),
      h('h2', { class: 'h2' }, FP.t('exam.introTitle')),
      h('p', { class: 'lead' }, FP.t('exam.introLead')),
      h('div', { class: 'rule-grid' },
        rule(R.count, FP.t('exam.ruleQ')),
        rule(Math.ceil(R.count * R.pass) + '/' + R.count, FP.t('exam.rulePass', { pct: Math.round(R.pass * 100) })),
        rule(FP.t('exam.ruleCritBig', { n: nCrit }), FP.t('exam.ruleCrit')),
        rule(FP.t('exam.ruleTimeBig', { n: (C().meta || {}).examMinutes || 25 }), FP.t('exam.ruleTime'))),
      h('div', { class: 'exam-formats' }, h('p', { class: 'kicker' }, FP.t('exam.youllSee')),
        h('p', null, (C().meta || {}).examFormats || ex.formats || (function () {   /* only the formats this exam's pools use */
          var T = {}; ex.slots.forEach(function (sl) { (sl.pool || []).forEach(function (q) { T[q.type] = 1; }); });
          return ['mc', 'multi', 'hotspot', 'numeric', 'sequence'].filter(function (k) { return T[k]; }).map(function (k) { return FP.t('exam.fmt.' + k); }).join(' · ');
        })())),
      h('p', { class: 'muted' }, FP.t('exam.afterSubmit')),
      h('div', { class: 'exam-actions' }, h('button', { class: 'btn btn-primary btn-lg', on: { click: function () { paper = drawPaper(); renderExam(host); } } }, FP.t('exam.startAttempt', { n: st.a + 1 }), FP.icon('arrow-right', 18)))));
    if (st.h && st.h.length) {
      col.appendChild(h('div', { class: 'attempt-hist' }, h('p', { class: 'kicker' }, FP.t('exam.prevAttempts')),
        h('ul', { class: 'plain-list' }, st.h.map(function (x, i) { return h('li', null, FP.t('exam.histItem', { i: i + 1, s: x.s }) + (x.c ? '' : FP.t('exam.histMissedCrit'))); }))));
    }
    function rule(big, small) { return h('div', { class: 'rule' }, h('b', null, String(big)), h('span', null, small)); }

    function takeView(col2) {
      var total = paper.qs.length;
      var item = paper.qs[paper.at];
      var q = item.q;
      var bar = h('div', { class: 'exam-top' },
        h('p', { class: 'exam-count' }, FP.t('exam.qWord'), h('b', null, String(paper.at + 1)), FP.t('exam.ofTotal', { n: total })),
        h('div', { class: 'exam-prog' }, h('span', { style: { width: ((paper.at + 1) / total * 100) + '%' } })),
        h('button', { class: 'btn btn-quiet btn-sm', on: { click: function () { pal.hidden = !pal.hidden; } } }, FP.icon('list', 16), FP.t('exam.allQuestions')));
      var pal = h('div', { class: 'exam-palette', hidden: true }, paper.qs.map(function (it, i) {
        var ans = isAnswered(it.q, paper.answers[i]);
        return h('button', { class: 'pal' + (ans ? ' is-ans' : '') + (i === paper.at ? ' is-cur' : '') + (it.slot.critical ? ' is-crit' : ''), 'aria-label': FP.t('q.n', { n: i + 1 }) + (ans ? FP.t('exam.answeredSuffix') : ''), on: { click: function () { paper.at = i; renderExam(host); } } }, String(i + 1));
      }));
      var qcard = h('section', { class: 'exam-q' + (item.slot.critical ? ' is-critical' : '') });
      if (item.slot.critical) qcard.appendChild(h('p', { class: 'crit-badge' }, h('span', { class: 'crit-stripe', 'aria-hidden': 'true' }), FP.t('exam.criticalItem')));
      qcard.appendChild(h('div', { class: 'exam-stem', html: P(q.stem) }));
      qcard.appendChild(answerUI(q, paper.at, item));
      var isLast = paper.at === total - 1;
      var nav = h('div', { class: 'exam-nav' },
        h('button', { class: 'btn btn-quiet', disabled: paper.at === 0, on: { click: function () { paper.at--; renderExam(host); } } }, FP.icon('arrow-left', 18), FP.t('previous')),
        isLast ? h('button', { class: 'btn btn-primary', on: { click: function () { submitView(col2); } } }, FP.t('exam.reviewSubmit'), FP.icon('flag', 16))
          : h('button', { class: 'btn btn-primary', on: { click: function () { paper.at++; renderExam(host); } } }, FP.t('next'), FP.icon('arrow-right', 18)));
      col2.appendChild(bar); col2.appendChild(pal); col2.appendChild(qcard); col2.appendChild(nav);
      col2.appendChild(h('p', { class: 'exam-leave muted' }, FP.t('exam.leave')));
    }

    function submitView(col2) {
      var total = paper.qs.length;
      var n = paper.qs.filter(function (it, i) { return isAnswered(it.q, paper.answers[i]); }).length;
      col2.innerHTML = '';
      col2.appendChild(card('flag', FP.t('exam.readyTitle'), h('p', null, FP.t('exam.answeredNofM', { n: n, m: total }) + (n < total ? FP.t('exam.unanswered') : FP.t('exam.allAnswered'))),
        [h('button', { class: 'btn btn-quiet', on: { click: function () { renderExam(host); } } }, FP.icon('arrow-left', 16), FP.t('exam.backToQuestions')),
          h('button', { class: 'btn btn-primary', on: { click: function () { grade(col2); } } }, FP.t('exam.submit'), FP.icon('check', 16))]));
    }

    function grade(col2) {
      var R2 = rules();
      var res = paper.qs.map(function (it, i) {
        var a = paper.answers[i];
        if (it.q.type === 'sequence' && a == null) a = paper.answers[i + '_o'] || it.seqOrder;
        return { it: it, a: a, ok: isCorrect(it.q, a) };
      });
      var nRight = res.filter(function (r) { return r.ok; }).length;
      var score = Math.round(nRight / res.length * 100);
      var crit = res.filter(function (r) { return r.it.slot.critical; });
      var critOk = crit.every(function (r) { return r.ok; });
      var passed = nRight >= Math.ceil(res.length * R2.pass) && (!R2.critical || critOk);
      var s = ES();
      s.a = (s.a || 0) + 1; s.s = Math.max(s.s || 0, score); s.q = paper.picks;
      s.h = (s.h || []).concat([{ s: score, c: critOk ? 1 : 0 }]).slice(-3);
      var missedAreas = [];
      res.forEach(function (r) { if (!r.ok) { var a = r.it.q.module || r.it.slot.area; if (a && missedAreas.indexOf(a) < 0) missedAreas.push(a); } });
      if (passed) {
        s.p = 1; s.t = new Date().toISOString().slice(0, 10);
        s.id = ((C().meta || {}).certPrefix || 'FPCP') + '-' + s.t.replace(/-/g, '') + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();
        FP.scorm.setScore(score); FP.scorm.setStatus('passed');
      } else {
        FP.scorm.setScore(score);
        if (s.a >= R2.attempts) FP.scorm.setStatus('failed');
        if (s.a < R2.attempts) E().flagReview(missedAreas);
      }
      E().save(); E().refresh();
      var p = paper; paper = null;
      col2.innerHTML = '';
      resultsView(col2, { res: res, nRight: nRight, score: score, crit: crit, critOk: critOk, passed: passed, missedAreas: missedAreas, attempts: s.a, R: R2, p: p });
      root.scrollTo(0, 0);
    }
  }

  /* ---------------- answer UIs ---------------- */
  function answerUI(q, qi, item) {
    var A = paper.answers;
    var box = h('div', { class: 'exam-answer' });
    if (q.type === 'mc' || q.type === 'multi') {
      var multi = q.type === 'multi';
      if (multi) box.appendChild(h('p', { class: 'hint' }, FP.t('selectAll')));
      var group = h('div', { class: 'mcq-opts', role: multi ? 'group' : 'radiogroup' });
      q.options.forEach(function (o, i) {
        var on = multi ? !!(A[qi] && A[qi][i]) : A[qi] === i;
        var bt = h('button', { class: 'opt' + (on ? ' is-picked' : ''), role: multi ? 'checkbox' : 'radio', 'aria-checked': String(on) }, h('span', { class: 'opt-key' }, LETTERS[i]), h('span', { class: 'opt-text', html: o.text }));
        bt.addEventListener('click', function () {
          if (multi) { A[qi] = A[qi] || {}; if (A[qi][i]) delete A[qi][i]; else A[qi][i] = 1; }
          else A[qi] = i;
          Array.prototype.forEach.call(group.children, function (x, j) { var p = multi ? !!(A[qi] && A[qi][j]) : A[qi] === j; x.classList.toggle('is-picked', p); x.setAttribute('aria-checked', String(p)); });
        });
        group.appendChild(bt);
      });
      box.appendChild(group);
    } else if (q.type === 'numeric') {
      var id = 'num-' + qi;
      var inp = h('input', { id: id, class: 'field field-num', type: 'text', inputmode: 'decimal', autocomplete: 'off', placeholder: '0' });
      inp.value = A[qi] != null ? A[qi] : '';
      inp.addEventListener('input', function () { A[qi] = inp.value; });
      box.appendChild(h('div', { class: 'num-row' }, h('label', { for: id }, FP.t('yourAnswer')), inp, q.unit ? h('span', { class: 'num-unit' }, q.unit) : null));
      if (q.hint) box.appendChild(h('p', { class: 'hint', html: q.hint }));
    } else if (q.type === 'sequence') {
      if (!A[qi]) A[qi + '_o'] = A[qi + '_o'] || item.seqOrder.slice();
      var order = A[qi] || A[qi + '_o'];
      var list = h('ol', { class: 'seq-list' });
      var draw = function () {
        list.innerHTML = '';
        order.forEach(function (itemIdx, pos) {
          list.appendChild(h('li', { class: 'seq-item' },
            h('span', { class: 'seq-n' }, String(pos + 1)), h('span', { class: 'seq-t', html: q.items[itemIdx] }),
            h('span', { class: 'seq-btns' },
              h('button', { class: 'icon-btn', 'aria-label': FP.t('moveUp'), disabled: pos === 0, on: { click: function () { move(pos, -1); } } }, FP.icon('arrow-left', 16, 'rot90')),
              h('button', { class: 'icon-btn', 'aria-label': FP.t('moveDown'), disabled: pos === order.length - 1, on: { click: function () { move(pos, 1); } } }, FP.icon('arrow-right', 16, 'rot90')))));
        });
      };
      var move = function (pos, d) { var t = order[pos]; order[pos] = order[pos + d]; order[pos + d] = t; A[qi] = order; draw(); };
      box.appendChild(h('p', { class: 'hint' }, FP.t('exam.seqHint')));
      box.appendChild(list);
      box.appendChild(h('button', { class: 'btn-link', on: { click: function () { A[qi] = order; FP.toast(FP.t('exam.orderSaved')); } } }, FP.t('exam.keepOrder')));
      draw();
    } else if (q.type === 'hotspot') {
      var sc = FP.scene(q.scene);
      if (!sc) { box.appendChild(h('p', { class: 'muted' }, FP.t('exam.noScene'))); return box; }
      A[qi] = A[qi] || {};
      var regions = (q.regions ? sc.hazards.concat(sc.decoys || []).filter(function (r) { return q.regions.indexOf(r.id) > -1; }) : sc.hazards.concat(sc.decoys || []));
      regions = regions.slice().sort(function (a, b) { return (a.y + a.h / 2) - (b.y + b.h / 2) || (a.x - b.x); });
      var stage = h('div', { class: 'hs-stage exam-hs' }, h('img', { src: sc.src, alt: sc.title || FP.t('exam.jobsiteScene') }));
      // Numbers sit just off the spot's upper-left corner (not on top of the hazard). They flip to the other
      // side near the picture's edges and nudge apart when two would overlap. A dashed outline shows a picked spot.
      var placed = [];
      regions.forEach(function (r, i) {
        var on = !!A[qi][r.id];
        var right = r.x < 4, below = r.y < 6;
        var px = right ? r.x + r.w : r.x, py = below ? r.y + r.h : r.y;
        var tx = right ? '-30%' : '-70%', ty = below ? '-30%' : '-70%';
        for (var k = 0; k < placed.length; k++) {
          if (Math.abs(placed[k][0] - px) < 3.2 && Math.abs(placed[k][1] - py) < 5.5) { px += right ? 3.4 : -3.4; k = -1; }
        }
        placed.push([px, py]);
        var zone = h('span', { class: 'hs-pick-zone' + (on ? ' is-active' : ''), 'aria-hidden': 'true', style: { left: r.x + '%', top: r.y + '%', width: r.w + '%', height: r.h + '%' } });
        var mk = h('button', { class: 'lg-marker hs-pick' + (on ? ' is-active' : ''), style: { left: px + '%', top: py + '%', '--mk-t': 'translate(' + tx + ', ' + ty + ')' }, 'aria-pressed': String(on), 'aria-label': FP.t('exam.spot', { n: i + 1 }) }, String(i + 1));
        mk.addEventListener('click', function () { A[qi][r.id] = !A[qi][r.id]; var v = !!A[qi][r.id]; mk.classList.toggle('is-active', v); zone.classList.toggle('is-active', v); mk.setAttribute('aria-pressed', String(v)); });
        stage.appendChild(zone);
        stage.appendChild(mk);
      });
      box.appendChild(h('p', { class: 'hint' }, FP.t('exam.hsHint')));
      box.appendChild(stage);
    }
    return box;
  }

  /* ---------------- results ---------------- */
  function resultsView(col, r) {
    var eng = E();
    col.appendChild(h('div', { class: 'result-hero ' + (r.passed ? 'is-pass' : 'is-fail') },
      h('div', { class: 'result-score' }, h('b', null, r.score + '%'), h('span', null, FP.t('nOfM', { n: r.nRight, m: r.res.length }))),
      h('div', null,
        h('p', { class: 'kicker' }, FP.t('exam.attemptOf', { i: r.attempts, n: r.R.attempts })),
        h('h2', { class: 'h2' }, r.passed ? FP.t('exam.passed') : FP.t('exam.failed')),
        h('p', null, FP.t(r.critOk ? 'exam.critAll' : 'exam.crit', { k: r.crit.filter(function (x) { return x.ok; }).length, c: r.crit.length }) +
          (!r.critOk ? FP.t('exam.critFail') : '') + (r.score < r.R.pass * 100 ? FP.t('exam.needPct', { pct: Math.round(r.R.pass * 100) }) : '')),
        r.passed ? h('div', { class: 'exam-actions' }, h('a', { class: 'btn btn-primary', href: '#certificate' }, FP.icon('award', 18), FP.t('exam.getCert')), h('a', { class: 'btn btn-quiet', href: '#verification' }, (C().meta || {}).fieldNav ? FP.t('cert.nextLabel', { label: C().meta.fieldNav }) : FP.t('exam.fvNext'), FP.icon('arrow-right', 16)))
          : r.attempts < r.R.attempts ? h('div', null, h('p', null, FP.t('exam.beforeAttempt', { n: r.attempts + 1 })), h('ul', { class: 'plain-list' }, r.missedAreas.map(function (a) { var m = eng.getModule(a); return h('li', null, m ? h('a', { href: '#' + a }, FP.t('mod.numTitle', { n: m.num, title: m.title })) : areaTitle(a)); })))
            : h('p', null, FP.t('exam.lastAttempt')))));

    // area breakdown
    var areas = {};
    r.res.forEach(function (x) { var a = x.it.slot.area; areas[a] = areas[a] || { n: 0, ok: 0 }; areas[a].n++; if (x.ok) areas[a].ok++; });
    col.appendChild(h('div', { class: 'b-table' }, h('h3', { class: 'h3' }, FP.t('exam.byArea')), h('div', { class: 'table-wrap' }, h('table', null,
      h('thead', null, h('tr', null, h('th', null, FP.t('exam.area')), h('th', null, FP.t('exam.correct')))),
      h('tbody', null, Object.keys(areas).sort().map(function (a) { return h('tr', null, h('th', { scope: 'row' }, areaTitle(a)), h('td', { class: areas[a].ok === areas[a].n ? 'is-good' : 'is-bad' }, areas[a].ok + ' / ' + areas[a].n)); }))))));

    // per-question review
    col.appendChild(h('h3', { class: 'h3' }, FP.t('exam.everyQuestion')));
    var list = h('ol', { class: 'review-list' });
    r.res.forEach(function (x, i) {
      var q = x.it.q;
      var pid = FP.uid('rv');
      var panel = h('div', { class: 'rv-panel', id: pid, hidden: x.ok },
        h('p', null, h('b', null, FP.t('exam.yourAnswer')), answerText(q, x.a)),
        h('p', null, h('b', null, FP.t('exam.rightAnswer')), correctText(q)),
        h('div', { class: 'prose', html: P(q.explain) }), cite(q.cite));
      var head = h('button', { class: 'rv-head', 'aria-expanded': String(!x.ok), 'aria-controls': pid },
        h('span', { class: 'rv-ico ' + (x.ok ? 'is-ok' : 'is-bad') }, FP.icon(x.ok ? 'check' : 'x', 16)),
        h('span', { class: 'rv-n' }, String(i + 1)),
        h('span', { class: 'rv-stem' }, FP.strip(q.stem).slice(0, 140) + (FP.strip(q.stem).length > 140 ? '…' : '')),
        x.it.slot.critical ? h('span', { class: 'badge badge-crit' }, FP.t('exam.critical')) : null);
      head.addEventListener('click', function () { var o = head.getAttribute('aria-expanded') !== 'true'; head.setAttribute('aria-expanded', String(o)); panel.hidden = !o; });
      list.appendChild(h('li', { class: 'rv-item' + (x.ok ? '' : ' is-missed') }, head, panel));
    });
    col.appendChild(list);
  }

  /* ---------------- certificate ---------------- */
  function renderCertificate(host) {
    host.innerHTML = '';
    var st = ES(), eng = E(), meta = C().meta || {};
    host.appendChild(band(FP.t('cert.kicker'), FP.t('cert.title'), null, null));
    var col = h('div', { class: 'col' });
    host.appendChild(col);
    var sample = !st.p;
    if (sample && !CFG.reviewMode) {
      col.appendChild(card('award', FP.t('cert.notYet'), h('p', null, FP.t('cert.notYetText', { pct: Math.round(rules().pass * 100) })), [h('a', { class: 'btn btn-primary', href: '#exam' }, FP.t('cert.goExam'), FP.icon('arrow-right', 16))]));
      return;
    }
    var name = eng.learnerName();
    if (!name && !sample) {
      var id = 'cert-name';
      var inp = h('input', { id: id, class: 'field', type: 'text', autocomplete: 'name', placeholder: FP.t('cert.namePh') });
      col.appendChild(h('form', { class: 'name-form', on: { submit: function (e) { e.preventDefault(); if (inp.value.trim()) { eng.setLearnerName(inp.value.trim()); renderCertificate(host); } } } },
        h('label', { for: id }, FP.t('cert.nameLabel')), h('div', { class: 'name-row' }, inp, h('button', { class: 'btn btn-primary', type: 'submit' }, FP.t('save')))));
    }
    var brand = CFG.brand || {};
    var date = st.t ? new Date(st.t + 'T12:00:00') : new Date();
    var dateStr = FP.longDate(date, 'en-US');
    col.appendChild(h('div', { class: 'cert' + (sample ? ' is-sample' : '') },
      sample ? h('p', { class: 'cert-sample', 'aria-hidden': 'true' }, FP.t('cert.sample')) : null,
      h('div', { class: 'cert-top' }, brand.logo && FP.brandLogo ? FP.brandLogo('cert-logo') : [h('span', { class: 'tb-mark' }), h('b', { class: 'cert-brand' }, brand.name || 'UPCHURCH')], h('span', { class: 'cert-tag' }, brand.tagline || FP.t('brand.tagline'))),
      h('div', { class: 'cert-stripe', 'aria-hidden': 'true' }),
      h('p', { class: 'kicker' }, FP.t('cert.of')),
      h('p', { class: 'cert-name' }, sample ? FP.t('cert.learner') : (name || '—')),
      h('p', { class: 'cert-course' }, meta.title || 'Fall Protection Competent Person'),
      h('p', { class: 'cert-words' }, meta.certificate || ''),
      h('div', { class: 'cert-meta' },
        h('div', null, h('span', null, FP.t('cert.date')), h('b', null, dateStr)),
        h('div', null, h('span', null, FP.t('cert.score')), h('b', null, sample ? '—' : st.s + '%')),
        h('div', null, h('span', null, FP.t('cert.id')), h('b', { class: 'mono' }, sample ? ((C().meta || {}).certPrefix || 'FPCP') + '-SAMPLE' : st.id)),
        h('div', null, h('span', null, FP.t('cert.standards')), h('b', null, (C().meta || {}).certStandards || FP.t('cert.standardsList'))))));
    var acts = [h('a', { class: 'btn btn-primary', href: '#verification' }, FP.icon('shield', 18), (C().meta || {}).fieldNav ? FP.t('cert.nextLabel', { label: C().meta.fieldNav }) : FP.t('cert.nextFv'))];
    if (CFG.allowPrint !== false && typeof root.print === 'function') acts.push(h('button', { class: 'btn btn-quiet', on: { click: function () { root.print(); } } }, FP.icon('file', 16), FP.t('cert.print')));
    col.appendChild(h('div', { class: 'exam-actions' }, acts));
  }

  /* ---------------- field verification ---------------- */
  function renderVerification(host) {
    host.innerHTML = '';
    var fm = C().meta || {};
    host.appendChild(band(fm.fieldKicker || FP.t('fv.kicker'), fm.fieldTitle || FP.t('fv.title'), fm.fieldSub || FP.t('fv.sub'), fm.fieldHero || 'img_m9_hero'));
    var col = h('div', { class: 'col' });
    host.appendChild(col);
    var st = FP.store.get('fieldprep', {}) || {};
    col.appendChild(h('p', { class: 'lead' }, fm.fieldLead || FP.t('fv.lead', { n: FP.t('num.words').split(',')[FIELD().length] || FIELD().length })));
    var tbl = h('table', { class: 'fv-table' },
      h('thead', null, h('tr', null, h('th', { scope: 'col' }, '#'), h('th', { scope: 'col' }, FP.t('fv.task')), h('th', { scope: 'col' }, FP.t('fv.practiced')), h('th', { scope: 'col' }, FP.t('fv.ready')))),
      h('tbody', null, FIELD().map(function (it, i) {
        var id = 'fv-' + i;
        var cb = h('input', { type: 'checkbox', id: id });
        cb.checked = !!st[i];
        cb.addEventListener('change', function () { st[i] = cb.checked ? 1 : 0; FP.store.set('fieldprep', st); });
        return h('tr', null, h('td', { class: 'fv-n' }, String(i + 1)), h('th', { scope: 'row' }, h('label', { for: id }, it[0])), h('td', { class: 'fv-mod' }, it[1]), h('td', { class: 'fv-cb' }, cb));
      })));
    col.appendChild(h('div', { class: 'b-table' }, h('div', { class: 'table-wrap' }, tbl),
      h('p', { class: 'table-note' }, FP.t('fv.note'))));
    col.appendChild(h('div', { class: 'fv-sign' },
      h('div', null, h('span', null, FP.t('fv.sigManager'))), h('div', null, h('span', null, FP.t('fv.date'))),
      h('div', null, h('span', null, FP.t('fv.sigCandidate'))), h('div', null, h('span', null, FP.t('fv.site')))));
    FP.renderBlock(Object.assign({ type: 'download', title: FP.t('fv.dlTitle'), desc: FP.t('fv.dlDesc'), file: 'jobaids/field-verification-signoff.html', pdf: 'jobaids/pdf/field-verification-signoff.pdf' }, fm.fieldForm || {}), col, null, null, 'fv-dl');
  }

  FP.exam = { renderExam: renderExam, renderCertificate: renderCertificate, renderVerification: renderVerification, isCorrect: isCorrect };
  /* resolved when read (course.js and the language are known by then) */
  Object.defineProperty(FP.exam, 'fieldItems', { enumerable: true, get: FIELD });
})(window);
