/* ==========================================================================
   Course-local block types for Rigging Competent Person
     slingcalc   — sling angle / tension calculator with a live diagram
     hitchselect — pick the hitch, see the rated-load math, compare with the load
     signals     — standard crane hand signals (29 CFR 1926 Subpart CC, Appendix A): identify / perform
   Also: COURSE.signals (the hand-signal library) and COURSE.blockTypes[type] describers used by
   tools/validate.js (required fields), tools/build-storyboard.js (storyboard) and tools/build-pptx.js (deck).
   Loads in the browser (after js/blocks-interactions.js), and in the Node vm sandbox of tools/load-content.js:
   nothing here touches the DOM at load time. ES5, no build step. Schema: docs/rigging-signal-person/BUILD-SPEC.md §4.
   ========================================================================== */
(function (root) {
  'use strict';
  var COURSE = root.COURSE, FP = root.FP;
  if (!COURSE) return;

  /* ------------------------------------------------------------ constants (one place to change numbers) */
  var CHOKER = { wire: 0.75, chain: 0.80, web: 0.80, round: 0.80 };        // choker ÷ vertical, choke angle ≥ 120°
  /* Wire rope D/d efficiency (approximate, manufacturer chart; catalog basket ratings already assume D/d ≥ 25 → 1.00) */
  var DD_EFF = [[1, 0.50], [2, 0.65], [4, 0.75], [6, 0.80], [8, 0.84], [10, 0.86], [15, 0.88], [20, 0.92], [25, 1.00]];
  /* Angle-of-choke reduction, fraction of the CHOKER rating (OSHA sling guidance, Fig. 2): [min angle, factor] */
  var CHOKE_ANGLE = [[0, 0.49], [30, 0.62], [60, 0.74], [90, 0.87], [121, 1.00]];
  var MIN_ANGLE = 30;                                                         // don't rig legs flatter than 30° from horizontal
  var KIND = { wire: 'eslinga de cable de acero', chain: 'eslinga de cadena de aleación', web: 'eslinga sintética de banda (reata)', round: 'eslinga redonda sintética' };
  var HITCH = {
    vertical: { name: 'Vertical', short: 'Un solo ramal, recto hacia arriba' },
    choker: { name: 'De ahorque (choker)', short: 'Rodea la carga y se estrangula sobre sí misma' },
    basket: { name: 'Canasta, ramales verticales', short: 'La carga en cuna, ambos ramales rectos hacia arriba' },
    'basket-angle': { name: 'Canasta en ángulo', short: 'La carga en cuna, ramales en ángulo' },
    bridle: { name: 'Brida de 2 ramales', short: 'Dos eslingas, ramales en ángulo' }
  };
  var HITCH_ORDER = ['vertical', 'choker', 'basket', 'basket-angle', 'bridle'];

  /* The 19 standard hand signals of Appendix A to Subpart CC of Part 1926 (the "Standard Method", required by 1926.1419(c);
     chart posted per 1926.1422). Descriptions paraphrase the Appendix A captions (docs/rigging-signal-person/facts-subpart-cc.md). */
  var SIG = {
    'stop': ['Parar', 'Brazo extendido horizontalmente hacia el lado, palma hacia abajo; mueve el brazo hacia adelante y hacia atrás.'],
    'emergency-stop': ['Parada de emergencia', 'Ambos brazos extendidos horizontalmente hacia los lados, palmas hacia abajo; mueve los brazos hacia adelante y hacia atrás.'],
    'hoist': ['Izar (subir la carga)', 'Brazo hacia el lado, antebrazo y dedo índice apuntando recto hacia arriba; la mano y el dedo hacen pequeños círculos.'],
    'raise-boom': ['Subir la pluma', 'Brazo extendido horizontalmente hacia el lado, pulgar hacia arriba, los demás dedos cerrados.'],
    'swing': ['Girar', 'Brazo extendido horizontalmente; el dedo índice apunta hacia donde debe girar la pluma.'],
    'retract-boom': ['Retraer la pluma telescópica', 'Ambas manos al frente a la altura de la cintura, pulgares apuntando uno hacia el otro, los demás dedos cerrados.'],
    'raise-boom-lower-load': ['Subir la pluma y bajar la carga', 'Brazo extendido hacia el lado, pulgar hacia arriba; los dedos se abren y se cierran mientras se quiera mover la carga.'],
    'dog-everything': ['Asegurar todo', 'Manos juntas a la altura de la cintura.'],
    'lower': ['Bajar (la carga)', 'Brazo y dedo índice apuntando hacia abajo; la mano y el dedo hacen pequeños círculos.'],
    'lower-boom': ['Bajar la pluma', 'Brazo extendido horizontalmente hacia el lado, pulgar hacia abajo, los demás dedos cerrados.'],
    'extend-boom': ['Extender la pluma telescópica', 'Ambas manos al frente a la altura de la cintura, pulgares apuntando hacia afuera, los demás dedos cerrados.'],
    'travel': ['Desplazar / desplazar la torre', 'Todos los dedos hacia arriba; el brazo se extiende horizontalmente y regresa con un movimiento de empuje en la dirección del desplazamiento.'],
    'lower-boom-raise-load': ['Bajar la pluma y subir la carga', 'Brazo extendido hacia el lado, pulgar hacia abajo; los dedos se abren y se cierran mientras se quiera mover la carga.'],
    'move-slowly': ['Mover despacio', 'Una mano colocada frente a la mano que da la señal de acción.'],
    'whipline': ['Usar el malacate auxiliar (whipline)', 'Brazo doblado en el codo, antebrazo vertical; toca el codo con la otra mano y luego da la señal normal.'],
    'travel-both-tracks': ['Desplazar con orugas, ambas orugas', 'Gira los puños uno alrededor del otro frente al cuerpo: alejándolos del cuerpo para avanzar, hacia el cuerpo para retroceder.'],
    'main-hoist': ['Usar el malacate principal', 'Tócate la parte de arriba de la cabeza con la mano y luego da la señal normal.'],
    'travel-one-track': ['Desplazar con orugas, una oruga', 'Levanta un puño para indicar la oruga que se bloquea; gira el otro puño frente al cuerpo en la dirección en que debe avanzar la otra oruga.'],
    'trolley-travel': ['Desplazar el carro', 'Palma hacia arriba, dedos cerrados, pulgar apuntando en la dirección del movimiento; mueve la mano horizontalmente hacia ese lado con un tirón corto.']
  };
  COURSE.signals = COURSE.signals || {};
  Object.keys(SIG).forEach(function (id) {
    COURSE.signals[id] = COURSE.signals[id] || { id: id, name: SIG[id][0], how: SIG[id][1], art: 'assets/art/sig-' + id + '.svg' };
  });
  COURSE.signals['emergency-stop'].note = 'Cualquier persona que note un problema de seguridad puede darla, y el operador la obedece (1926.1419(j), 1926.1417(y)).';
  COURSE.signals['stop'].note = 'El operador obedece la señal de parar, venga de quien venga.';

  /* ------------------------------------------------------------ pure math (shared by player, storyboard, deck) */
  function rad(d) { return d * Math.PI / 180; }
  function r0(n) { return Math.round(n); }
  function comma(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function slingMath(W, legs, angle, carryLegs) {
    var n = Math.max(1, Math.min(legs || 2, carryLegs || 2));
    var f = 1 / Math.sin(rad(angle));
    var t = W / n * f;
    return { n: n, factor: f, tension: t, horizontal: t * Math.cos(rad(angle)) };
  }
  function ddEff(D, d) {
    if (!D || !d) return 1;
    var ratio = D / d, e = DD_EFF[0][1];
    DD_EFF.forEach(function (p) { if (ratio >= p[0]) e = p[1]; });   // round down to the next lower ratio
    return e;
  }
  function chokeFactor(a) { if (a == null || a > 120) return 1; var f = CHOKE_ANGLE[0][1]; CHOKE_ANGLE.forEach(function (p) { if (a >= p[0]) f = p[1]; }); return f; }
  function hitchCap(hitch, sling, task) {
    var V = sling.vertical || 0, kind = sling.kind || 'wire', a = (task && task.angle) || 60;
    var dd = (kind === 'wire' && task && task.D && task.d) ? ddEff(task.D, task.d) : 1;
    var out = { cap: V, formula: 'V', dd: dd };
    switch (hitch) {
      case 'choker': {
        var base = sling.choker || V * CHOKER[kind], ca = task && task.chokeAngle, cf = chokeFactor(ca);
        out.cap = base * cf;
        out.formula = (sling.choker ? 'capacidad de ahorque de la etiqueta ' + comma(sling.choker) : 'V × ' + CHOKER[kind].toFixed(2) + ' (ahorque)') + (ca != null ? ' × ' + cf.toFixed(2) + ' (ángulo de ahorque ' + ca + '°)' : '');
        break;
      }
      case 'basket': out.cap = 2 * V * dd; out.formula = '2 × V' + (dd < 1 ? ' × ' + dd.toFixed(2) + ' (D/d)' : ''); break;
      case 'basket-angle': out.cap = 2 * V * Math.sin(rad(a)) * dd; out.formula = '2 × V × sin ' + a + '° (' + Math.sin(rad(a)).toFixed(3) + ')' + (dd < 1 ? ' × ' + dd.toFixed(2) + ' (D/d)' : ''); break;
      case 'bridle': out.cap = 2 * V * Math.sin(rad(a)); out.formula = '2 × V × sin ' + a + '° (' + Math.sin(rad(a)).toFixed(3) + ')'; break;
      default: out.cap = V; out.formula = 'V (capacidad nominal vertical)';
    }
    return out;
  }
  COURSE.rigMath = { sling: slingMath, hitch: hitchCap, ddEff: ddEff, chokeFactor: chokeFactor, CHOKER: CHOKER, CHOKE_ANGLE: CHOKE_ANGLE, DD_EFF: DD_EFF, MIN_ANGLE: MIN_ANGLE };

  /* ------------------------------------------------------------ describers for validate / storyboard / deck */
  var BT = COURSE.blockTypes = COURSE.blockTypes || {};
  function sigName(id) { return (COURSE.signals[id] || { name: id }).name; }
  function roundIds(r) { return r.signals || [r.signal]; }
  BT.slingcalc = {
    label: 'Calculadora del ángulo de eslinga', required: ['id', 'load'], interactive: true,
    storyboard: function (b) {
      var on = [], logic = [], legs = b.legs || 2;
      if (b.title) on.push('<b>' + b.title + '</b>');
      if (b.intro) on.push(b.intro);
      on.push('Carga ' + comma(b.load) + ' lb · ' + legs + ' ramales' + (b.slingLabel ? ' · ' + b.slingLabel : '') + (b.wll ? ' · capacidad nominal por ramal (vertical) ' + comma(b.wll) + ' lb' : ''));
      logic.push('Variables: W (carga) = ' + b.load + ', Ramales = ' + legs + ', Cargan = ' + Math.min(legs, b.carryLegs || 2) + ', Ángulo (control deslizante 15–90°, inicia en ' + (b.angle || 60) + '°), WLL = ' + (b.wll || '—') + '.');
      logic.push('Factor = 1 / sen(Ángulo). Tensión por ramal = W / Cargan × Factor. Fuerza horizontal por ramal = Tensión × cos(Ángulo). Los ramales y la lectura se ponen en rojo cuando Tensión > WLL o Ángulo < 30°.');
      [90, 60, 45, 30].forEach(function (a) { var m = slingMath(b.load, legs, a, b.carryLegs); logic.push(a + '° → factor ' + m.factor.toFixed(3) + ' → ' + comma(m.tension) + ' lb por ramal'); });
      if (b.predict) { var p = Object.assign({ load: b.load, legs: legs, angle: b.angle || 60 }, b.predict), pm = slingMath(p.load, p.legs, p.angle, b.carryLegs); logic.push('Primero predice: el participante escribe la tensión por ramal a ' + p.angle + '° (respuesta ' + comma(pm.tension) + ' lb, ±3 %). El control deslizante se desbloquea después de Revisar.'); }
      (b.presets || []).forEach(function (p) { logic.push('Botón predefinido "' + p.label + '" → Ángulo = ' + p.angle + '°.'); });
      logic.push('Se completa cuando se revisa la predicción' + ((b.presets || []).length ? ', o cuando se han probado todos los botones predefinidos' : ', o al primer movimiento del control deslizante') + '.');
      if (b.explain) logic.push('Explicación: ' + b.explain);
      if (b.cite) logic.push('Cita: <cite>' + b.cite + '</cite>');
      return { on: on, logic: logic };
    },
    deck: function (b) {
      var legs = b.legs || 2, rows = [90, 60, 45, 30].map(function (a) { var m = slingMath(b.load, legs, a, b.carryLegs); return a + '° desde la horizontal → factor ' + m.factor.toFixed(3) + ' → ' + comma(m.tension) + ' lb por ramal' + (b.wll && m.tension > b.wll ? '  (excede la eslinga de ' + comma(b.wll) + ' lb)' : ''); });
      return [{ title: b.title || 'Ángulo de eslinga y tensión', bullets: ['Carga de ' + comma(b.load) + ' lb en una brida de ' + legs + ' ramales' + (b.wll ? '; cada ramal con capacidad nominal de ' + comma(b.wll) + ' lb en vertical' : '')].concat(rows).concat(['Tensión por ramal = carga ÷ ramales que cargan × (1 ÷ sen del ángulo). Nunca aparejes por debajo de 30°.']),
        notes: 'FACILITAR: pide al grupo que prediga la tensión a 30° antes de mostrar la tabla. ' + (b.explain ? 'POR QUÉ: ' + FP_strip(b.explain) : '') + (b.cite ? '\nCITA: ' + b.cite : '') }];
    }
  };
  BT.hitchselect = {
    label: 'Selector de enganche y capacidad', required: ['id', 'sling', 'tasks'], interactive: true,
    storyboard: function (b) {
      var on = [], logic = [], s = b.sling || {};
      if (b.title) on.push('<b>' + b.title + '</b>');
      if (b.intro) on.push(b.intro);
      on.push('Eslinga: ' + (s.label || KIND[s.kind] || '') + ' · capacidad nominal vertical V = ' + comma(s.vertical) + ' lb');
      logic.push('Botones de enganche (cada uno con un pequeño diagrama): ' + HITCH_ORDER.map(function (k) { return HITCH[k].name; }).join(' · ') + '.');
      logic.push('Capacidad: vertical = V; de ahorque = capacidad de ahorque de la etiqueta (o V × ' + CHOKER[s.kind || 'wire'] + ') × factor del ángulo de ahorque (>120° 1.00, 90–120° 0.87, 60–89° 0.74, 30–59° 0.62, <30° 0.49); canasta (ramales verticales) = 2V; canasta o brida en ángulo = 2V × sen(ángulo); canasta de cable de acero × eficiencia D/d cuando se dan D y d.');
      (b.tasks || []).forEach(function (t, i) {
        on.push('<b>Tarea ' + (i + 1) + ':</b> ' + t.prompt + ' (carga ' + comma(t.load) + ' lb' + (t.angle ? ', ' + t.angle + '°' : '') + (t.D ? ', D/d ' + t.D + '/' + t.d : '') + (t.chokeAngle != null ? ', ángulo de ahorque ' + t.chokeAngle + '°' : '') + ')');
        logic.push('Tarea ' + (i + 1) + ' → la mejor: ' + HITCH[t.best].name + (t.ok && t.ok.length ? ' (también se acepta: ' + t.ok.map(function (k) { return HITCH[k].name; }).join(', ') + ')' : '') + '; capacidad ' + comma(hitchCap(t.best, s, t).cap) + ' lb contra carga de ' + comma(t.load) + ' lb. Retroalimentación: ' + (t.fb || ''));
      });
      logic.push('Cada elección muestra el cálculo y un veredicto bueno/deficiente; Siguiente tarea; se completa después de la última tarea. Puntaje = tareas correctas.');
      if (b.cite) logic.push('Cita: <cite>' + b.cite + '</cite>');
      return { on: on, logic: logic };
    },
    deck: function (b) {
      var s = b.sling || {};
      return (b.tasks || []).map(function (t, i) {
        var c = hitchCap(t.best, s, t);
        return { title: (b.title || 'Elige el enganche') + ' · ' + (i + 1) + '/' + b.tasks.length,
          bullets: [t.prompt, 'Carga: ' + comma(t.load) + ' lb' + (t.angle ? ' · ángulo de eslinga ' + t.angle + '°' : '') + (t.D ? ' · D/d ' + t.D + ' pulg. / ' + t.d + ' pulg.' : ''), 'Eslinga: ' + (s.label || KIND[s.kind]) + ', capacidad nominal vertical ' + comma(s.vertical) + ' lb', '¿Qué enganche? Vertical · De ahorque · Canasta · Canasta en ángulo · Brida de 2 ramales'],
          notes: 'RESPUESTA: ' + HITCH[t.best].name + ' — capacidad ' + c.formula + ' = ' + comma(c.cap) + ' lb contra ' + comma(t.load) + ' lb. ' + FP_strip(t.fb || '') + (b.cite ? '\nCITA: ' + b.cite : '') };
      });
    }
  };
  BT.signals = {
    label: 'Señales manuales', required: ['id', 'rounds'], interactive: true,
    storyboard: function (b) {
      var on = [], logic = [];
      if (b.title) on.push('<b>' + b.title + '</b>');
      if (b.intro) on.push(b.intro);
      logic.push(b.mode === 'perform' ? 'Modo dar la señal: se plantea una situación → el participante toca la(s) figura(s) en orden (4–6 figuras). En las rondas de varias señales hay que tocarlas en secuencia.' : 'Modo identificar: se muestra la figura en grande → el participante elige el nombre de la señal entre 4 opciones.');
      (b.rounds || []).forEach(function (r, i) {
        var ids = roundIds(r);
        on.push('<b>Ronda ' + (i + 1) + ':</b> ' + (r.prompt || (b.mode === 'perform' ? 'Da la señal: ' + ids.map(sigName).join(' + ') : 'Figura: assets/art/sig-' + ids[0] + '.svg')));
        logic.push('Respuesta de la ronda ' + (i + 1) + ': ' + ids.map(sigName).join(' y luego ') + ' — ' + ids.map(function (id) { return (COURSE.signals[id] || {}).how || ''; }).join(' / ') + (r.options ? ' · opciones: ' + r.options.map(sigName).join(', ') : ''));
      });
      logic.push('El puntaje se muestra al final; Intentar otra vez vuelve a barajar. Se completa después de la última ronda.');
      return { on: on, logic: logic };
    },
    deck: function (b) {
      return (b.rounds || []).map(function (r, i) {
        var ids = roundIds(r);
        return { title: (b.title || 'Señales manuales') + ' · ' + (i + 1) + '/' + b.rounds.length,
          bullets: b.mode === 'perform' ? [r.prompt || 'Da la señal', 'Ponte de pie y dala. Tu compañero la revisa contra la tabla.'] : ['El facilitador da la señal (o muestra la figura sig-' + ids[0] + '). El grupo dice su nombre.'],
          notes: 'RESPUESTA: ' + ids.map(function (id) { return sigName(id) + ' — ' + ((COURSE.signals[id] || {}).how || ''); }).join(' Y LUEGO ') + (b.explain ? '\n' + FP_strip(b.explain) : '') + '\nCITA: 29 CFR 1926.1419(c), Apéndice A de la Subparte CC; tabla colocada según 1926.1422' };
      });
    }
  };
  function FP_strip(s) { return String(s || '').replace(/<[^>]+>/g, ''); }

  /* ================================================================ browser renderers */
  if (!FP || !FP.register) return;
  var h = FP.h;

  var CSS = [
    '.rsp-grid{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:var(--s-4);align-items:start}',
    '@media (max-width:820px){.rsp-grid{grid-template-columns:1fr}}',
    '.rsp-fig{border:1px solid var(--line);border-radius:var(--radius);background:var(--blueprint-soft);overflow:hidden}',
    '.rsp-fig svg{display:block;width:100%;height:auto}',
    '.rsp-side{display:grid;gap:var(--s-4);min-width:0}',
    '.rsp-svg-ink{stroke:var(--fg);fill:none}', '.rsp-svg-text{fill:var(--fg);font:600 15px var(--font-mono)}',
    '.rsp-svg-sub{fill:var(--fg-muted);font:500 13px var(--font-body)}',
    '.rsp-leg{stroke:var(--blueprint);stroke-width:5;stroke-linecap:round;transition:stroke .2s}', '.rsp-leg.is-bad{stroke:var(--bad)}',
    '.rsp-load{fill:var(--surface-sunk);stroke:var(--fg);stroke-width:2.5}', '.rsp-hook{fill:var(--caution);stroke:var(--fg);stroke-width:2}',
    '.rsp-tag{fill:var(--surface);stroke:var(--line-strong);stroke-width:1}', '.rsp-tag.is-bad{stroke:var(--bad);stroke-width:2}',
    '.rsp-arc{stroke:var(--accent-ink);stroke-width:2;fill:none}', '.rsp-ang{fill:var(--accent-ink);font:700 15px var(--font-mono)}',
    '.rsp-presets{display:flex;flex-wrap:wrap;gap:var(--s-2)}', '.rsp-presets .ix-btn.is-tried{border-color:var(--good)}',
    '.rsp-hitches{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:var(--s-2)}',
    '.rsp-hitch{appearance:none;display:grid;gap:4px;justify-items:center;text-align:center;padding:8px;min-height:44px;border:1.5px solid var(--line-strong);border-radius:var(--radius);background:var(--surface);color:var(--fg);font:600 var(--step--1)/1.25 var(--font-body);cursor:pointer}',
    '.rsp-hitch:hover:not(:disabled){border-color:var(--accent)}', '.rsp-hitch:disabled{cursor:default;opacity:.6}',
    '.rsp-hitch.is-picked{opacity:1;box-shadow:0 0 0 3px var(--accent-soft)}', '.rsp-hitch.is-good{border-color:var(--good);background:var(--good-soft);opacity:1}', '.rsp-hitch.is-bad{border-color:var(--bad);background:var(--bad-soft)}',
    '.rsp-hitch svg{width:100%;max-width:120px;height:auto}', '.rsp-hitch small{font-weight:400;color:var(--fg-muted)}',
    '.rsp-task{display:grid;gap:var(--s-2);padding:var(--s-3) var(--s-4);border-left:4px solid var(--accent);background:var(--surface-2);border-radius:var(--radius-s)}',
    '.rsp-task p{margin:0}', '.rsp-count{font:700 var(--step--1)/1 var(--font-display);letter-spacing:.12em;text-transform:uppercase;color:var(--accent-ink)}',
    '.rsp-math{font:500 var(--step--1)/1.5 var(--font-mono);color:var(--fg)}',
    '.rsp-sigfig{display:grid;place-items:center;background:var(--surface-2);border:1px solid var(--line);border-radius:var(--radius);padding:var(--s-3)}',
    '.rsp-sigfig img,.rsp-sigfig svg{width:100%;max-width:300px;height:auto;aspect-ratio:1/1;object-fit:contain}',
    '.rsp-tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:var(--s-2)}',
    '.rsp-tile{appearance:none;position:relative;padding:6px;border:1.5px solid var(--line-strong);border-radius:var(--radius);background:var(--surface);cursor:pointer;min-height:44px;display:grid;gap:4px;justify-items:center;color:var(--fg);font:600 12px/1.2 var(--font-body)}',
    '.rsp-tile img,.rsp-tile svg{width:100%;height:auto;aspect-ratio:1/1;object-fit:contain;background:var(--surface-2);border-radius:var(--radius-s)}',
    '.rsp-tile:hover:not(:disabled){border-color:var(--accent)}', '.rsp-tile:disabled{cursor:default}',
    '.rsp-tile.is-good{border-color:var(--good);background:var(--good-soft)}', '.rsp-tile.is-bad{border-color:var(--bad);background:var(--bad-soft)}',
    '.rsp-tile-n{position:absolute;top:4px;left:4px;width:24px;height:24px;border-radius:50%;background:var(--accent);color:var(--accent-fg);display:grid;place-items:center;font:700 12px/1 var(--font-mono)}',
    '.rsp-names{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:var(--s-2)}',
    '.rsp-name{appearance:none;text-align:left;padding:10px 14px;min-height:44px;border:1.5px solid var(--line-strong);border-radius:var(--radius);background:var(--surface);color:var(--fg);font:600 var(--step-0)/1.3 var(--font-body);cursor:pointer}',
    '.rsp-name:hover:not(:disabled){border-color:var(--accent)}', '.rsp-name.is-good{border-color:var(--good);background:var(--good-soft)}', '.rsp-name.is-bad{border-color:var(--bad);background:var(--bad-soft)}',
    '.ix--slingcalc .ix-readout td{white-space:nowrap}',
    '.rsp-score{font:700 var(--step-3)/1 var(--font-display);color:var(--fg)}'
  ].join('\n');
  function ensureCss() {
    if (!root.document || document.getElementById('rsp-blocks-css')) return;
    var st = document.createElement('style'); st.id = 'rsp-blocks-css'; st.textContent = CSS; document.head.appendChild(st);
  }

  /* -------- shell & helpers (mirror js/blocks-interactions.js so the markup and look are native) */
  function shell(b, ctx, type, kicker) {
    ensureCss();
    ctx = ctx || {};
    var done = false; try { done = ctx.isComplete ? !!ctx.isComplete() : false; } catch (e) { /* */ }
    var titleId = FP.uid('ix-t');
    var doneChip = h('span', { class: 'ix-done-chip', hidden: !done }, 'Completado');
    var body = h('div', { class: 'ix-body' }), live = h('div', { class: 'ix-sr', 'aria-live': 'polite' });
    var el = h('section', { class: 'ix ix--' + type, 'aria-labelledby': titleId, 'data-block': b.id || '' },
      h('header', { class: 'ix-head' },
        h('div', { class: 'ix-head-row' }, h('p', { class: 'ix-kicker' }, h('span', { class: 'ix-kicker-mark', 'aria-hidden': 'true' }), b.kicker || kicker), doneChip),
        b.title ? h('h3', { class: 'ix-title', id: titleId, html: b.title }) : h('span', { id: titleId, class: 'ix-sr', text: kicker }),
        b.intro ? h('div', { class: 'ix-intro', html: FP.paras(b.intro) }) : null),
      body, live);
    return { root: el, body: body,
      say: function (m) { live.textContent = ''; setTimeout(function () { live.textContent = FP.strip(m); }, 30); },
      done: function (r) { doneChip.hidden = false; try { if (ctx.complete) ctx.complete(r || {}); } catch (e) { if (root.console) console.error(e); } } };
  }
  function btn(label, cls, fn, attrs) { return h('button', Object.assign({ type: 'button', class: 'ix-btn ' + (cls || ''), html: label, on: fn ? { click: fn } : null }, attrs || {})); }
  function cite(c) { if (!c) return null; return h('span', { class: 'ix-cites' }, (Array.isArray(c) ? c : [c]).map(function (x) { return h('cite', { html: x }); })); }
  function feedback(tone, label, body, c) {
    return h('div', { class: 'ix-fb is-' + (tone || 'note'), role: 'status' }, label ? h('p', { class: 'ix-fb-label', text: label }) : null,
      body ? h('div', { class: 'ix-fb-body', html: FP.paras(body) }) : null, cite(c));
  }
  function svgEl(vb, inner, label) {
    var w = h('div', { html: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + vb + '" role="img" aria-label="' + FP.esc(label || '') + '">' + inner + '</svg>' });
    return w.firstChild;
  }
  /* Signal figure: the drawn SVG, or a neutral placeholder if it isn't there yet */
  var PLACEHOLDER = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="Figura de la señal (ilustración pendiente)"><rect width="400" height="400" fill="#DCE8F2"/><circle cx="200" cy="110" r="38" fill="#C69472" stroke="#22303C" stroke-width="3"/><path d="M158 100 Q200 50 242 100 Z" fill="#F4F6F7" stroke="#22303C" stroke-width="3"/><path d="M150 160 h100 l10 120 h-120 z" fill="#C6E23A" stroke="#22303C" stroke-width="3"/><path d="M160 280 v90 M240 280 v90" stroke="#4A5B6C" stroke-width="22"/><text x="200" y="390" text-anchor="middle" font-family="Arial" font-size="16" fill="#4A5B6C">figura pendiente</text></svg>';
  function sigImg(id, alt) {
    var s = COURSE.signals[id] || {};
    var img = h('img', { src: s.art || '', alt: alt == null ? (s.name || '') : alt, loading: 'lazy' });
    img.addEventListener('error', function () { var ph = h('span', { html: PLACEHOLDER }).firstChild; if (img.parentNode) img.parentNode.replaceChild(ph, img); });
    return img;
  }
  function shuffle(a) { return FP.shuffle ? FP.shuffle(a.slice()) : a.slice().sort(function () { return Math.random() - 0.5; }); }

  /* ================================================================ SLINGCALC */
  FP.register('slingcalc', function (b, ctx) {
    var S = shell(b, ctx, 'slingcalc', 'Cálculo del ángulo de eslinga');
    var legs = b.legs || 2, W = b.load || 0, wll = b.wll || 0, carry = b.carryLegs || 2;
    var cur = { angle: b.angle || 60 };
    var fig = h('div', { class: 'rsp-fig' }), readout = h('div'), panel = h('div', { class: 'rsp-side' }), out = h('div', { 'aria-live': 'polite' });
    S.body.appendChild(h('div', { class: 'ix-clear-chips' },
      h('span', { class: 'ix-pill', text: 'Carga ' + comma(W) + ' lb' }), h('span', { class: 'ix-pill', text: legs + ' ramales' + (legs > 2 ? ' (calcula con ' + Math.min(legs, carry) + ' ramales)' : '') }),
      b.slingLabel ? h('span', { class: 'ix-pill', text: b.slingLabel }) : null, wll ? h('span', { class: 'ix-pill', text: 'Capacidad nominal ' + comma(wll) + ' lb por ramal (vertical)' }) : null));
    S.body.appendChild(h('div', { class: 'rsp-grid' }, fig, h('div', { class: 'rsp-side' }, panel, readout)));
    S.body.appendChild(out);

    function draw(a, hide) {
      var m = slingMath(W, legs, a, carry), L = 150, cx = 200, top = 215;
      var dx = Math.max(7, L * Math.cos(rad(a))), hy = top - L * Math.sin(rad(a));
      var bad = (wll && m.tension > wll) || a < MIN_ANGLE, cls = 'rsp-leg' + (bad ? ' is-bad' : '');
      var lx = cx - dx, rx = cx + dx, t = hide ? '? lb' : comma(m.tension) + ' lb';
      var s = '';
      s += '<line x1="20" y1="268" x2="380" y2="268" class="rsp-svg-ink" stroke-width="2" stroke-dasharray="6 6"/>';
      s += '<rect x="35" y="' + top + '" width="330" height="48" rx="4" class="rsp-load"/>';
      s += '<text x="200" y="' + (top + 30) + '" text-anchor="middle" class="rsp-svg-sub">' + comma(W) + ' lb</text>';
      s += '<line x1="' + cx + '" y1="' + (hy - 34) + '" x2="' + cx + '" y2="' + (hy - 12) + '" class="rsp-svg-ink" stroke-width="3"/>';
      s += '<line x1="' + cx + '" y1="' + hy + '" x2="' + lx + '" y2="' + top + '" class="' + cls + '"/><line x1="' + cx + '" y1="' + hy + '" x2="' + rx + '" y2="' + top + '" class="' + cls + '"/>';
      s += '<path d="M' + (cx - 9) + ' ' + (hy - 14) + ' Q' + (cx - 9) + ' ' + (hy + 8) + ' ' + cx + ' ' + (hy + 6) + ' Q' + (cx + 10) + ' ' + (hy + 4) + ' ' + (cx + 8) + ' ' + (hy - 6) + '" class="rsp-hook" fill="none" stroke-width="5"/>';
      s += '<circle cx="' + lx + '" cy="' + top + '" r="5" class="rsp-hook"/><circle cx="' + rx + '" cy="' + top + '" r="5" class="rsp-hook"/>';
      if (a < 88) { // angle arc at the right attachment, measured from horizontal
        var R = 34, ex = rx - R, ax = rx - R * Math.cos(rad(a)), ay = top - R * Math.sin(rad(a));
        s += '<line x1="' + (rx - 48) + '" y1="' + top + '" x2="' + rx + '" y2="' + top + '" class="rsp-arc" stroke-dasharray="3 3"/>';
        s += '<path d="M' + ex + ' ' + top + ' A' + R + ' ' + R + ' 0 0 1 ' + ax + ' ' + ay + '" class="rsp-arc"/>';
        s += '<text x="' + Math.min(372, rx + 6) + '" y="' + (top - 10) + '" class="rsp-ang" text-anchor="' + (rx + 6 > 340 ? 'end' : 'start') + '">' + a + '°</text>';
      } else s += '<text x="' + (cx + 16) + '" y="' + (top - 10) + '" class="rsp-ang">' + a + '°</text>';
      // tension tags at leg midpoints
      [[(cx + lx) / 2, (hy + top) / 2], [(cx + rx) / 2, (hy + top) / 2]].forEach(function (p, i) {
        var tw = t.length * 9 + 12, x = Math.max(4, Math.min(396 - tw, p[0] - tw / 2 + (i ? 26 : -26)));
        s += '<rect x="' + x + '" y="' + (p[1] - 13) + '" width="' + tw + '" height="24" rx="5" class="rsp-tag' + (bad && !hide ? ' is-bad' : '') + '"/><text x="' + (x + tw / 2) + '" y="' + (p[1] + 4) + '" text-anchor="middle" class="rsp-svg-text">' + t + '</text>';
      });
      fig.innerHTML = '';
      fig.appendChild(svgEl('0 0 400 275', s, 'Dos ramales de eslinga del gancho a la carga a ' + a + ' grados desde la horizontal' + (hide ? '' : '; ' + comma(m.tension) + ' libras por ramal')));
      if (hide) { readout.innerHTML = ''; return m; }
      var rows = [['Factor de ángulo de carga (1 ÷ sen ' + a + '°)', m.factor.toFixed(3), ''], ['Ramales que cargan', String(m.n), ''],
        ['Tensión por ramal', comma(m.tension) + ' lb', bad ? 'bad' : 'good'], ['Jalón horizontal por ramal', comma(m.horizontal) + ' lb', '']];
      if (wll) rows.push(['Capacidad nominal de la eslinga (vertical)', comma(wll) + ' lb', '']);
      readout.innerHTML = '';
      readout.appendChild(h('table', { class: 'ix-readout' }, h('tbody', null, rows.map(function (x) { return h('tr', { class: x[2] ? 'is-' + x[2] : '' }, h('th', { scope: 'row', text: x[0] }), h('td', null, h('b', { text: x[1] }))); }))));
      var verdict = a < MIN_ANGLE ? ['bad', 'Menos de 30°. No lo aparejes así.'] : (wll && m.tension > wll ? ['bad', 'Excede la capacidad nominal de la eslinga.'] : (a < 45 ? ['ok', 'En papel funciona. La tensión sube rápido.'] : ['good', 'Dentro de la capacidad nominal.']));
      readout.appendChild(h('p', { class: 'ix-verdict is-' + verdict[0], text: verdict[1] }));
      return m;
    }

    var tried = {}, presets = b.presets || [], slider, sliderVal;
    function sliderBlock() {
      var id = FP.uid('rsp-ang');
      sliderVal = h('b', { text: cur.angle + '°' });
      slider = h('input', { type: 'range', id: id, min: 15, max: 90, step: 1, value: cur.angle, class: 'ix-range', 'aria-valuetext': cur.angle + ' grados desde la horizontal',
        on: { input: function () { setAngle(+slider.value); } } });
      return h('div', { class: 'ix-slider' }, h('label', { for: id }, 'Ángulo de eslinga desde la horizontal ', sliderVal), slider);
    }
    function setAngle(a, fromPreset) {
      cur.angle = a; slider.value = a; sliderVal.textContent = a + '°'; slider.setAttribute('aria-valuetext', a + ' grados desde la horizontal');
      var m = draw(a);
      S.say(a + ' grados: factor ' + m.factor.toFixed(3) + ', ' + comma(m.tension) + ' libras por ramal');
      if (!b.predict) {
        if (!presets.length) S.done({ explored: true });
        else if (fromPreset) { tried[fromPreset] = 1; if (Object.keys(tried).length >= presets.length) S.done({ explored: true }); }
      }
    }
    function explore() {
      panel.innerHTML = '';
      panel.appendChild(sliderBlock());
      if (presets.length) {
        var row = h('div', { class: 'rsp-presets' });
        presets.forEach(function (p, i) {
          var el = btn(p.label || (p.angle + '°'), 'is-small' + (tried[i] ? ' is-tried' : ''), function () { el.classList.add('is-tried'); setAngle(p.angle, String(i)); });
          row.appendChild(el);
        });
        panel.appendChild(h('div', { class: 'ix-step' }, h('p', { class: 'ix-step-n', text: 'Prueba cada uno' }), row));
      }
      draw(cur.angle);
    }
    function predict() {
      var p = Object.assign({ angle: cur.angle }, b.predict);
      cur.angle = p.angle;
      var m = draw(p.angle, true);
      var num = h('input', { type: 'number', inputmode: 'numeric', min: 0, step: 1, id: FP.uid('rsp-pred'), class: 'ix-input', style: 'width:11ch' });
      var check = btn('Revisar', 'is-primary', run, { disabled: true });
      num.addEventListener('input', function () { check.disabled = num.value === ''; });
      num.addEventListener('keydown', function (e) { if (e.key === 'Enter' && num.value !== '') run(); });
      panel.innerHTML = '';
      panel.appendChild(h('div', { class: 'ix-step' }, h('p', { class: 'ix-step-n', text: 'Primero predice' }),
        h('label', { for: num.id, text: 'Tensión en cada ramal a ' + p.angle + '° (lb)' }), h('div', { class: 'ix-input-row' }, num, h('span', { text: 'lb' })),
        h('p', { class: 'ix-formula', html: 'carga ÷ ramales que cargan × (1 ÷ sen del ángulo)' }), h('div', { class: 'ix-actions' }, check)));
      function run() {
        var g = parseFloat(num.value), ok = Math.abs(g - m.tension) <= m.tension * 0.03;
        check.disabled = true; num.disabled = true;
        explore();
        out.innerHTML = '';
        out.appendChild(feedback(ok ? 'good' : 'bad', ok ? 'Correcto: ' + comma(m.tension) + ' lb por ramal' : 'No exactamente: son ' + comma(m.tension) + ' lb por ramal',
          (ok ? '' : comma(W) + ' ÷ ' + m.n + ' × ' + m.factor.toFixed(3) + ' = ' + comma(m.tension) + ' lb. ') + (b.explain || 'Ahora arrastra el control deslizante y fíjate cómo se aplanan los ramales.'), b.cite));
        S.say(ok ? 'Correcto.' : 'No exactamente. ' + comma(m.tension) + ' libras por ramal.');
        S.done({ predicted: g, answer: r0(m.tension), correct: ok });
      }
    }
    if (b.predict) predict(); else { explore(); if (b.explain) out.appendChild(feedback('note', 'Por qué importa', b.explain, b.cite)); }
    return S.root;
  });

  /* ================================================================ HITCHSELECT */
  function hitchSvg(k) {
    var ink = 'stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round"', load = '<rect x="20" y="58" width="80" height="26" rx="3" fill="currentColor" opacity=".18" stroke="currentColor" stroke-width="2"/>';
    var hook = '<path d="M57 6 v8 M53 14 q0 10 7 10 q7 0 7-7" ' + ink + '/>';
    var p = {
      vertical: '<path d="M60 22 V58" ' + ink + '/>',
      choker: '<path d="M60 22 L52 56" ' + ink + '/><ellipse cx="52" cy="71" rx="14" ry="15" ' + ink + '/>',
      basket: '<path d="M42 22 H78 M42 22 V84 Q60 92 78 84 V22" ' + ink + '/>',
      'basket-angle': '<path d="M60 22 L26 84 Q60 94 94 84 Z" ' + ink + '/>',
      bridle: '<path d="M60 22 L28 58 M60 22 L92 58" ' + ink + '/>'
    }[k];
    return svgEl('0 0 120 96', hook + load + p, '');
  }
  FP.register('hitchselect', function (b, ctx) {
    var S = shell(b, ctx, 'hitchselect', 'Elige el enganche');
    var sl = b.sling || { kind: 'wire', vertical: 0 }, tasks = b.tasks || [];
    var stage = h('div', { class: 'ix-body' });
    S.body.appendChild(h('div', { class: 'ix-clear-chips' }, h('span', { class: 'ix-pill', text: sl.label || ('1 ' + KIND[sl.kind]) }), h('span', { class: 'ix-pill', text: 'Capacidad nominal vertical ' + comma(sl.vertical) + ' lb' })));
    S.body.appendChild(stage);
    var i, score;
    function start() { i = 0; score = 0; show(); }
    function show() {
      var t = tasks[i]; stage.innerHTML = '';
      var good = [t.best].concat(t.ok || []), out = h('div', { 'aria-live': 'polite' });
      stage.appendChild(h('div', { class: 'rsp-task' }, h('p', { class: 'rsp-count', text: 'Tarea ' + (i + 1) + ' de ' + tasks.length }), h('p', { html: t.prompt }),
        h('p', { class: 'rsp-math', text: 'Carga ' + comma(t.load) + ' lb' + (t.angle ? ' · ángulo de eslinga ' + t.angle + '°' : '') + (t.D ? ' · se dobla sobre D = ' + t.D + ' pulg., eslinga d = ' + t.d + ' pulg.' : '') + (t.chokeAngle != null ? ' · ángulo de ahorque ' + t.chokeAngle + '°' : '') })));
      var grid = h('div', { class: 'rsp-hitches', role: 'group', 'aria-label': 'Enganches' });
      (t.hitches || HITCH_ORDER).forEach(function (k) {
        var el = h('button', { type: 'button', class: 'rsp-hitch', on: { click: function () { pick(k, el); } } }, hitchSvg(k), h('span', { text: HITCH[k].name }), h('small', { text: HITCH[k].short }));
        grid.appendChild(el);
      });
      stage.appendChild(grid); stage.appendChild(out);
      function pick(k, el) {
        Array.prototype.forEach.call(grid.children, function (x) { x.disabled = true; });
        var c = hitchCap(k, sl, t), enough = c.cap >= t.load, right = good.indexOf(k) > -1 && enough;   // the right hitch must also hold the load
        el.classList.add('is-picked', right ? 'is-good' : 'is-bad');
        if (right) score++;
        else { var bi = (t.hitches || HITCH_ORDER).indexOf(t.best); if (bi > -1) grid.children[bi].classList.add('is-good'); }
        var bc = hitchCap(t.best, sl, t);
        out.appendChild(feedback(right ? 'good' : (enough ? 'ok' : 'bad'),
          HITCH[k].name + ': ' + comma(c.cap) + ' lb ' + (enough ? '≥' : '<') + ' carga de ' + comma(t.load) + ' lb',
          [c.formula + ' = ' + comma(c.cap) + ' lb.' + (c.dd < 1 && /basket/.test(k) ? ' D/d ' + (t.D / t.d).toFixed(1) + ':1 → ' + Math.round(c.dd * 100) + ' % (aproximado, según la tabla de un fabricante; usa la tabla del fabricante de tu eslinga).' : ''),
            (right ? '' : 'La mejor: ' + HITCH[t.best].name + ' (' + comma(bc.cap) + ' lb). ') + (t.fb || '')], b.cite));
        S.say((right ? 'Buena elección. ' : 'No es la mejor elección. ') + HITCH[k].name + ' aguanta ' + comma(c.cap) + ' libras.');
        out.appendChild(h('div', { class: 'ix-actions' }, i < tasks.length - 1 ? btn('Siguiente tarea', 'is-primary', function () { i++; show(); }) : btn('Ver resultados', 'is-primary', finish)));
      }
    }
    function finish() {
      stage.innerHTML = '';
      stage.appendChild(feedback(score === tasks.length ? 'good' : (score >= tasks.length / 2 ? 'ok' : 'bad'), score + ' de ' + tasks.length + ' enganches correctos', b.explain || '', b.cite));
      stage.appendChild(h('div', { class: 'ix-actions' }, btn('Intentar otra vez', 'is-ghost', start)));
      S.say('Acertaste ' + score + ' de ' + tasks.length + '.');
      S.done({ score: score, of: tasks.length });
    }
    if (tasks.length) start();
    return S.root;
  });

  /* ================================================================ SIGNALS */
  FP.register('signals', function (b, ctx) {
    var S = shell(b, ctx, 'signals', b.mode === 'perform' ? 'Da la señal' : 'Nombra la señal');
    var rounds = b.rounds || [], all = Object.keys(COURSE.signals), stage = h('div', { class: 'ix-body' });
    S.body.appendChild(stage);
    var i, score, order;
    function start() { i = 0; score = 0; order = b.shuffle === false ? rounds.slice() : shuffle(rounds); show(); }
    function distractors(ids, n) { return shuffle(all.filter(function (x) { return ids.indexOf(x) < 0; })).slice(0, Math.max(0, n)); }
    function next(out) { out.appendChild(h('div', { class: 'ix-actions' }, i < order.length - 1 ? btn('Siguiente', 'is-primary', function () { i++; show(); }) : btn('Ver puntaje', 'is-primary', finish))); }
    function show() {
      var r = order[i], ids = roundIds(r), out = h('div', { 'aria-live': 'polite' });
      stage.innerHTML = '';
      stage.appendChild(h('p', { class: 'rsp-count', text: 'Ronda ' + (i + 1) + ' de ' + order.length }));
      var howFb = ids.map(function (id) { var s = COURSE.signals[id] || {}; return '<b>' + s.name + ':</b> ' + (s.how || '') + (s.note ? ' ' + s.note : ''); });
      if (b.mode === 'perform') {
        stage.appendChild(h('div', { class: 'rsp-task' }, h('p', { html: r.prompt || ('Da la señal: ' + ids.map(sigName).join(', y luego ')) }),
          ids.length > 1 ? h('p', { class: 'rsp-math', text: 'Toca ' + ids.length + ' señales, en orden.' }) : null));
        var opts = r.options ? r.options.slice() : ids.concat(distractors(ids, Math.max(4, Math.min(6, ids.length + 4)) - ids.length));
        opts.forEach(function (x) { if (opts.indexOf(x) !== opts.lastIndexOf(x)) opts.splice(opts.lastIndexOf(x), 1); });
        ids.forEach(function (x) { if (opts.indexOf(x) < 0) opts.push(x); });
        opts = shuffle(opts);
        var seq = [], tiles = h('div', { class: 'rsp-tiles', role: 'group', 'aria-label': 'Figuras de señales' });
        opts.forEach(function (id) {
          var el = h('button', { type: 'button', class: 'rsp-tile', 'aria-label': 'Figura de señal ' + (opts.indexOf(id) + 1), on: { click: function () { tap(id, el); } } }, sigImg(id, ''));
          tiles.appendChild(el);
        });
        var clear = btn('Borrar', 'is-ghost is-small', function () { seq = []; Array.prototype.forEach.call(tiles.children, function (t) { var n = t.querySelector('.rsp-tile-n'); if (n) n.parentNode.removeChild(n); t.disabled = false; }); });
        stage.appendChild(tiles);
        if (ids.length > 1) stage.appendChild(h('div', { class: 'ix-actions' }, clear));
        stage.appendChild(out);
        var tap = function (id, el) {
          if (el.disabled) return;
          seq.push(id); el.disabled = true; el.appendChild(h('span', { class: 'rsp-tile-n', text: String(seq.length) }));
          if (seq.length < ids.length) return;
          var ok = seq.join() === ids.join();
          if (ok) score++;
          clear.disabled = true;
          Array.prototype.forEach.call(tiles.children, function (t, k) {
            t.disabled = true; var id2 = opts[k];
            t.appendChild(h('span', { text: sigName(id2) }));
            if (ids.indexOf(id2) > -1) t.classList.add('is-good'); else if (seq.indexOf(id2) > -1) t.classList.add('is-bad');
          });
          out.appendChild(feedback(ok ? 'good' : 'bad', ok ? 'Esa es la señal' : 'Esa no. Es ' + ids.map(sigName).join(', y luego '), howFb.concat(r.fb ? [r.fb] : []), r.cite || '1926.1419(c) · Appendix A'));
          S.say(ok ? 'Correcto.' : 'No exactamente. ' + ids.map(sigName).join(' y luego '));
          next(out);
        };
      } else {
        var id = ids[0];
        stage.appendChild(h('div', { class: 'rsp-grid' }, h('div', { class: 'rsp-sigfig' }, sigImg(id, 'Figura de la señal que debes identificar')),
          h('div', { class: 'rsp-side' }, r.prompt ? h('p', { html: r.prompt }) : h('p', { text: '¿Qué le está indicando esta señal al operador?' }), names = h('div', { class: 'rsp-names', role: 'group', 'aria-label': 'Nombres de señales' }))));
        var names, choices = shuffle(r.options ? r.options.slice() : [id].concat(distractors([id], 3)));
        if (choices.indexOf(id) < 0) choices[0] = id, choices = shuffle(choices);
        choices.forEach(function (c) {
          var el = h('button', { type: 'button', class: 'rsp-name', text: sigName(c), on: { click: function () { pickName(c, el); } } });
          names.appendChild(el);
        });
        stage.appendChild(out);
        var pickName = function (c, el) {
          var ok = c === id; if (ok) score++;
          Array.prototype.forEach.call(names.children, function (x, k) { x.disabled = true; if (choices[k] === id) x.classList.add('is-good'); });
          if (!ok) el.classList.add('is-bad');
          out.appendChild(feedback(ok ? 'good' : 'bad', ok ? 'Correcto: ' + sigName(id) : 'Es ' + sigName(id), howFb.concat(r.fb ? [r.fb] : []), r.cite || '1926.1419(c) · Appendix A'));
          S.say(ok ? 'Correcto.' : 'Es ' + sigName(id));
          next(out);
        };
      }
    }
    function finish() {
      stage.innerHTML = '';
      var n = order.length;
      stage.appendChild(h('p', { class: 'rsp-score', text: score + ' / ' + n }));
      stage.appendChild(feedback(score === n ? 'good' : (score >= n * 0.7 ? 'ok' : 'bad'), score === n ? 'Sin un solo error' : 'Repítelo hasta que te salga en automático', b.explain || 'Trae la tabla de señales manuales en el bolsillo y tenla en la grúa.', b.cite));
      stage.appendChild(h('div', { class: 'ix-actions' }, btn('Intentar otra vez', 'is-ghost', start)));
      S.done({ score: score, of: n });
    }
    if (rounds.length) start();
    return S.root;
  });
})(typeof window !== 'undefined' ? window : globalThis);
