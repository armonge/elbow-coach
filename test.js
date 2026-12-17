// Run: node test.js
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {
  PHASES,
  PLANS,
  PLAN_SOURCES,
  IMAGES,
  exercises,
  trafficLight,
  todaysPlan,
  finishSession,
  replay,
  gripDue,
  latestWeights,
  steps,
  dose,
  escapeHtml,
  buildReportHtml,
  GAMES_TO_WIN_SET,
} = require('./logic.js');
const { SUPPORTED_LOCALES, detectLocale, I18N, localizePhase, localizeExercise, localizeSource, getReportLocale } = require('./i18n.js');

describe('trafficLight', () => {
  it('maps morning stiffness to green, amber, and red', () => {
    assert.equal(trafficLight(0), 'green');
    assert.equal(trafficLight(2), 'green');
    assert.equal(trafficLight(3), 'amber');
    assert.equal(trafficLight(5), 'amber');
    assert.equal(trafficLight(6), 'red');
    assert.equal(trafficLight(10), 'red');
  });

  it('caps green at amber after a flare-up yesterday', () => {
    assert.equal(trafficLight(1, { results: [0, 2, 0] }), 'amber');
    assert.equal(trafficLight(4, { results: [2] }), 'amber');
    assert.equal(trafficLight(7, { results: [2] }), 'red');
  });

  it('keeps green when yesterday had no flare-up', () => {
    assert.equal(trafficLight(1, { results: [0, 1, 0] }), 'green');
  });
});

describe('exercises and todaysPlan', () => {
  it('uses lateral by default and swaps medial overrides without leaking them', () => {
    assert.equal(todaysPlan(0, 'green')[0].name, 'Wrist extensor stretch');
    assert.equal(todaysPlan(0, 'red', 'medial')[0].name, 'Wrist flexor stretch');
    assert.equal(todaysPlan(0, 'amber', 'medial')[1].sets, 4);

    for (let i = 0; i < PHASES.length; i++) {
      const m = exercises(i, 'medial');
      assert.equal(m[0].kind, 'Stretch');
      assert.ok(
        m.every(e => !e.medial),
        'medial override should not leak',
      );
    }
  });

  it('adjusts daily load by traffic light', () => {
    assert.equal(todaysPlan(0, 'red').length, 1);
    assert.equal(todaysPlan(0, 'amber')[1].sets, 4);
    // Single-set exercises never drop below 1 set on amber days.
    assert.equal(todaysPlan(2, 'amber').find(e => e.kind === 'Activity').sets, 1);
  });

  it('keeps stretch first in every elbow stage for red days and #stretch', () => {
    for (const p of PHASES) assert.equal(p.exercises[0].kind, 'Stretch');
  });

  it('carries wrist strength into stage 5 and progresses grip to elbow straight', () => {
    const last = exercises(PHASES.length - 1).map(e => e.name);
    assert.ok(last.includes('Heavy slow wrist extension'));
    assert.ok(last.includes('Firm grip, elbow straight'));
    assert.ok(exercises(PHASES.length - 1, 'medial').some(e => e.name === 'Heavy slow wrist flexion'));
  });

  it('resolves exercise variants from choices and defaults to the first variant', () => {
    const def = todaysPlan(4, 'green');
    const rotDef = def.find(e => e.id === 'forearm-rotation');
    assert.equal(rotDef.variant, 'dumbbell');
    assert.equal(rotDef.img, 'forearm-rotation-db.jpg');
    assert.deepEqual(
      rotDef.variants.map(v => v.id),
      ['dumbbell', 'pan'],
    );

    const chosen = todaysPlan(4, 'green', 'lateral', 'elbow', { 'forearm-rotation': 'pan', 'firm-grip-straight': 'jug-hang' });
    const rotPan = chosen.find(e => e.id === 'forearm-rotation');
    assert.equal(rotPan.variant, 'pan');
    assert.equal(rotPan.img, 'forearm-rotation-pan.jpg');
    assert.match(rotPan.cues[0], /cast-iron pan/i);

    const hang = chosen.find(e => e.id === 'firm-grip-straight');
    assert.equal(hang.variant, 'jug-hang');
    assert.equal(hang.img, 'firm-grip-straight-hang.jpg');

    const fallback = todaysPlan(4, 'green', 'lateral', 'elbow', { 'forearm-rotation': 'unknown' });
    assert.equal(fallback.find(e => e.id === 'forearm-rotation').variant, 'dumbbell');
  });

  it('follows thumb plan rules (gentle glides first, no passive stretch, isometric & eccentric progression)', () => {
    const T = PLANS.thumb;
    assert.equal(T.length, 5);
    for (let i = 0; i < T.length; i++) {
      assert.equal(todaysPlan(i, 'red', undefined, 'thumb')[0].name, 'Gentle thumb glides');
      assert.ok(
        exercises(i, 'lateral', 'thumb').every(e => e.kind !== 'Stretch'),
        'thumb plan avoids passive Finkelstein stretching',
      );
    }
    assert.ok(exercises(0, 'lateral', 'thumb').some(e => e.name === 'Isometric thumb extension (light)'));
    assert.ok(exercises(1, 'lateral', 'thumb').some(e => e.name === 'Isometric thumb abduction'));
    assert.ok(exercises(2, 'lateral', 'thumb').some(e => e.name.startsWith('Eccentric radial lift')));
    assert.ok(exercises(2, 'lateral', 'thumb').some(e => e.name.startsWith('Eccentric thumb lift')));
    assert.ok(exercises(3, 'lateral', 'thumb').some(e => e.name === 'Pinch hold with a book'));
    assert.ok(exercises(4, 'lateral', 'thumb').some(e => e.kind === 'Activity'));
  });

  it('follows shoulder plan rules (scapular setting first, no passive stretch, variant mode override)', () => {
    const S = PLANS.shoulder;
    assert.equal(S.length, 4);
    for (let i = 0; i < S.length; i++) {
      assert.equal(todaysPlan(i, 'red', undefined, 'shoulder')[0].name, 'Scapular setting & upward shrug');
      assert.ok(
        exercises(i, 'lateral', 'shoulder').every(e => e.kind !== 'Stretch'),
        'shoulder plan avoids passive capsule stretching',
      );
    }

    const dbEr = todaysPlan(1, 'green', 'lateral', 'shoulder', { 'shoulder-er': 'dumbbell' }).find(e => e.id === 'shoulder-er');
    assert.equal(dbEr.variant, 'dumbbell');
    assert.equal(dbEr.img, 'shoulder-sidelying-er.jpg');

    const wallPush = todaysPlan(2, 'green', 'lateral', 'shoulder', { 'closed-chain-stability': 'wall' }).find(e => e.id === 'closed-chain-stability');
    assert.equal(wallPush.variant, 'wall');
    assert.equal(wallPush.mode, 'tempo');
    assert.equal(wallPush.img, 'shoulder-pushup-plus.mp4');

    const wallBall = todaysPlan(2, 'green', 'lateral', 'shoulder', { 'closed-chain-stability': 'ball' }).find(e => e.id === 'closed-chain-stability');
    assert.equal(wallBall.variant, 'ball');
    assert.equal(wallBall.mode, 'hold');
    assert.equal(wallBall.move, true);
    assert.equal(wallBall.img, 'shoulder-wall-ball.jpg');
    assert.equal(dose(wallBall), '3 × 30 s');
    assert.equal(steps(wallBall)[0].label, 'Set 1/3 · Move');
  });

  it('follows knee plan rules (gentle heel slides first, no passive stretch, variant mode override)', () => {
    const K = PLANS.knee;
    assert.equal(K.length, 4);
    for (let i = 0; i < K.length; i++) {
      const redFirst = todaysPlan(i, 'red', undefined, 'knee')[0];
      assert.equal(redFirst.name, 'Gentle heel slides & extension');
      assert.equal(redFirst.move, true);
      assert.ok(
        exercises(i, 'lateral', 'knee').every(e => e.kind !== 'Stretch'),
        'knee plan uses active mobility glides rather than forced passive stretching',
      );
    }

    const bolster = todaysPlan(1, 'green', 'lateral', 'knee', { 'knee-quad-extension': 'bolster' }).find(e => e.id === 'knee-quad-extension');
    assert.equal(bolster.variant, 'bolster');
    assert.equal(bolster.mode, 'tempo');
    assert.equal(bolster.img, 'knee-tke-bolster.jpg');

    const wallSit = todaysPlan(1, 'green', 'lateral', 'knee', { 'knee-quad-extension': 'wall-sit' }).find(e => e.id === 'knee-quad-extension');
    assert.equal(wallSit.variant, 'wall-sit');
    assert.equal(wallSit.mode, 'hold');
    assert.equal(wallSit.img, 'knee-wall-sit.jpg');
    assert.equal(dose(wallSit), '4 × 30 s hold');
  });

  it('has short stage names and exercise ids on every plan', () => {
    for (const [plan, phases] of Object.entries(PLANS)) {
      for (const stage of phases) {
        assert.ok(typeof stage.short === 'string' && stage.short.length > 0, `${plan}:${stage.name} missing short`);
        for (const ex of stage.exercises) {
          assert.ok(typeof ex.id === 'string' && ex.id.length > 0, `${plan}:${stage.name}:${ex.name} missing id`);
        }
      }
    }
  });
});

describe('PLAN_SOURCES', () => {
  it('provides at least 3 PubMed-linked sources per plan', () => {
    for (const plan of Object.keys(PLANS)) {
      const sources = PLAN_SOURCES[plan];
      assert.ok(Array.isArray(sources) && sources.length >= 3, `${plan} should have >= 3 sources`);
      for (const s of sources) {
        assert.match(s.url, /^https:\/\/pubmed\.ncbi\.nlm\.nih\.gov\//);
        assert.match(s.pmid, /^\d+$/);
        assert.ok(s.citation && s.summary);
      }
    }
  });
});

describe('finishSession and replay', () => {
  it('advances stage after 6 clean green days without mutating the entry', () => {
    let s = { phase: 0, games: 0, log: [] };
    const entries = [];
    for (let i = 0; i < GAMES_TO_WIN_SET; i++) {
      const entry = { light: 'green', results: [0, 0, 0] };
      entries.push(entry);
      s = finishSession(s, entry);
    }
    assert.deepEqual([s.phase, s.games], [1, 0]);
    assert.equal(s.log.at(-1).setWon, true);
    assert.equal(s.log.at(-1).phase, 0);
    assert.equal(entries.at(-1).setWon, undefined, 'caller entry should not be mutated');
  });

  it('holds steady on amber, red, or green with sore exercises', () => {
    let s = { phase: 1, games: 2, log: [] };
    s = finishSession(s, { light: 'amber', results: [0, 0, 0] });
    s = finishSession(s, { light: 'red', results: [0] });
    s = finishSession(s, { light: 'green', results: [0, 1, 0] });
    assert.equal(s.games, 2);
  });

  it('loses one good day on a flare-up, floored at 0', () => {
    let s = { phase: 1, games: 1, log: [] };
    s = finishSession(s, { light: 'green', results: [0, 2, 0] });
    assert.equal(s.games, 0);
    s = finishSession(s, { light: 'amber', results: [2] });
    assert.equal(s.games, 0);
  });

  it('caps good days at GAMES_TO_WIN_SET on the final stage', () => {
    const T = PLANS.thumb;
    let t = { plan: 'thumb', phase: T.length - 2, games: 0, log: [] };
    for (let i = 0; i < GAMES_TO_WIN_SET * 2 + 3; i++) t = finishSession(t, { light: 'green', results: [0] });
    assert.equal(t.phase, T.length - 1);
    assert.equal(t.games, GAMES_TO_WIN_SET);
    assert.equal(t.log.at(-1).setWon, undefined);
  });

  it('rebuilds stage and good days when redoing today and preserves weights/notes', () => {
    let s = { phase: 0, games: 0, log: [] };
    for (let i = 0; i < GAMES_TO_WIN_SET; i++) s = finishSession(s, { light: 'green', results: [0, 0, 0] });
    assert.deepEqual([s.phase, s.games], [1, 0]);

    const undoneStageUp = replay(s, s.log.slice(0, -1));
    assert.deepEqual([undoneStageUp.phase, undoneStageUp.games, undoneStageUp.log.length], [0, GAMES_TO_WIN_SET - 1, GAMES_TO_WIN_SET - 1]);

    s = finishSession(s, { light: 'green', results: [0, 0, 0], weights: { 'eccentric-wrist': '1.5 kg' }, notes: 'Felt smooth' });
    s = finishSession(s, { light: 'green', results: [0, 2, 0] });
    const undoneFlare = replay(s, s.log.slice(0, -1));
    assert.deepEqual([undoneFlare.phase, undoneFlare.games, undoneFlare.log.length], [1, 1, s.log.length - 1]);
    assert.equal(undoneFlare.log.at(-1).phase, 1);
    assert.deepEqual(undoneFlare.log.at(-1).weights, { 'eccentric-wrist': '1.5 kg' });
    assert.equal(undoneFlare.log.at(-1).notes, 'Felt smooth');
  });
});

describe('gripDue and latestWeights', () => {
  it('asks on the first session and then every 7 days', () => {
    assert.equal(gripDue([], '2026-01-01'), true);
    const gripLog = [{ date: '2026-01-01', grip: 4 }, { date: '2026-01-03' }];
    assert.equal(gripDue(gripLog, '2026-01-07'), false);
    assert.equal(gripDue(gripLog, '2026-01-08'), true);
  });

  it('returns the latest non-empty weight per exercise id', () => {
    const log = [{ weights: { 'eccentric-wrist': '1 kg', 'band-row': 'yellow' } }, { weights: { 'eccentric-wrist': '', 'band-row': 'red' } }, { weights: { 'eccentric-wrist': '1.5 kg' } }];
    assert.deepEqual(latestWeights(log), { 'eccentric-wrist': '1.5 kg', 'band-row': 'red' });
  });
});

describe('steps and dose', () => {
  it('formats dose and generates steps for hold, moving hold, tempo, and time exercises', () => {
    const moving = PLANS.thumb[0].exercises[0];
    assert.equal(dose(moving), '2 × 30 s');
    assert.equal(steps(moving)[0].label, 'Set 1/2 · Move');

    const hold = PHASES[0].exercises[0];
    assert.equal(dose(hold), '3 × 30 s hold');
    assert.equal(steps(hold)[0].label, 'Set 1/3 · Hold');
    assert.equal(steps(hold)[1].rest, true);
    assert.equal(steps(hold)[1].secs, 30);

    const tempo = { mode: 'tempo', sets: 2, reps: 3, tempo: [1, 4] };
    assert.equal(dose(tempo), '2 × 3 · tempo 1 s up / 4 s down');
    assert.equal(steps(tempo).length, 2 * 3 * 2 + 1);
    assert.equal(steps(tempo)[6].secs, 90);

    const activity = { mode: 'time', sets: 1, mins: 10 };
    assert.equal(dose(activity), '10 min');
    assert.deepEqual(steps(activity), [{ label: 'Activity', secs: 600 }]);
  });
});

describe('buildReportHtml and escapeHtml', () => {
  it('escapes HTML special characters', () => {
    assert.equal(escapeHtml('<script>alert("x")</script> & \'y\''), '&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt; &amp; &#39;y&#39;');
  });

  it('builds a printable physio report with charts, sources, and escaped user input', () => {
    const elbowState = {
      phase: 1,
      games: 2,
      side: 'lateral',
      log: [
        { date: '2026-11-20', light: 'green', stiffness: 2, grip: 6, phase: 0, results: [0, 0, 0], weights: { 'eccentric-wrist': '1 kg' }, notes: 'OK' },
        { date: '2026-11-27', light: 'green', stiffness: 1, grip: 7, phase: 1, results: [0, 0, 0], weights: { 'eccentric-wrist': '<1.5 kg>' }, notes: '<script>xss</script>' },
      ],
    };
    const elbowHtml = buildReportHtml(elbowState, 'elbow', '2026-11-27');
    assert.match(elbowHtml, /Elbow Rehab Progress Report/);
    assert.match(elbowHtml, /Weekly Pain-Free Grip/);
    assert.match(elbowHtml, /<svg/);
    assert.match(elbowHtml, /PMID 26381484/);
    assert.match(elbowHtml, /&lt;script&gt;xss&lt;\/script&gt;/);
    assert.match(elbowHtml, /&lt;1\.5 kg&gt;/);
    assert.doesNotMatch(elbowHtml, /<script>xss<\/script>/);
    assert.match(elbowHtml, /not medical advice/i);

    const shoulderHtml = buildReportHtml({ phase: 0, games: 1, log: [{ date: '2026-11-27', light: 'green', stiffness: 2, phase: 0, results: [0, 0, 0] }] }, 'shoulder', '2026-11-27');
    assert.match(shoulderHtml, /Shoulder Rehab Progress Report/);
    assert.doesNotMatch(shoulderHtml, /Weekly Pain-Free Grip/);
    assert.match(shoulderHtml, /PMID 29048942/);

    const kneeHtml = buildReportHtml({ phase: 0, games: 1, log: [{ date: '2026-12-15', light: 'green', stiffness: 2, phase: 0, results: [0, 0, 0, 0] }] }, 'knee', '2026-12-15');
    assert.match(kneeHtml, /Knee Rehab Progress Report/);
    assert.doesNotMatch(kneeHtml, /Weekly Pain-Free Grip/);
    assert.match(kneeHtml, /PMID 27440192/);
  });
});

describe('assets and index.html', () => {
  it('has a strict 1-to-1 match between img/ files, IMAGES credits, and plan references', () => {
    const used = new Set();
    const check = img => {
      if (!img) return;
      used.add(img);
      assert.ok(fs.existsSync(`${__dirname}/img/${img}`), `missing file: img/${img}`);
      assert.ok(IMAGES[img], `missing IMAGES credit: ${img}`);
      assert.ok(['left', 'right', 'both'].includes(IMAGES[img].arm), `missing/invalid arm tag: ${img}`);
    };
    for (const [plan, phases] of Object.entries(PLANS)) {
      const sides = plan === 'elbow' ? ['lateral', 'medial'] : ['lateral'];
      for (let i = 0; i < phases.length; i++) {
        for (const side of sides) {
          for (const e of exercises(i, side, plan)) {
            check(e.img);
            for (const v of e.variants || []) {
              const resolved = exercises(i, side, plan, { [e.id]: v.id }).find(x => x.id === e.id);
              check(resolved.img);
            }
          }
        }
      }
    }
    for (const img of Object.keys(IMAGES)) assert.ok(used.has(img), `unused IMAGES credit: ${img}`);
    const files = fs.readdirSync(`${__dirname}/img`).filter(f => /\.(jpg|jpeg|png|webp|mp4|webm)$/i.test(f));
    for (const f of files) assert.ok(IMAGES[f], `uncredited image file in img/: ${f}`);
  });

  it('parses the inline script and keeps the medical disclaimer', () => {
    const html = fs.readFileSync(`${__dirname}/index.html`, 'utf8');
    for (const [, js] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) new Function(js);
    assert.match(html, /not medical advice/i);
  });
});

describe('i18n (en + es)', () => {
  it('detects browser locale with query and saved overrides and falls back to en', () => {
    assert.deepEqual(SUPPORTED_LOCALES, ['en', 'es']);
    assert.equal(detectLocale(['es-CO', 'en-US']), 'es');
    assert.equal(detectLocale(['fr-FR', 'es-ES']), 'es');
    assert.equal(detectLocale(['fr-FR', 'de-DE']), 'en');
    assert.equal(detectLocale(['en-US'], 'es'), 'es');
    assert.equal(detectLocale(['es-ES'], 'en', 'en'), 'en');
    assert.equal(detectLocale(['en-US'], 'en', 'es'), 'es');
  });

  it('has complete Spanish translations for all UI keys, plans, phases, exercises, variants, kinds, and sources', () => {
    for (const k of Object.keys(I18N.en.ui)) {
      assert.ok(k in I18N.es.ui, `missing es ui key: ${k}`);
    }
    for (const k of Object.keys(I18N.en.kinds)) {
      assert.ok(k in I18N.es.kinds, `missing es kind: ${k}`);
    }
    assert.equal(I18N.es.pain.length, 3);

    for (const [plan, phases] of Object.entries(PLANS)) {
      assert.ok(I18N.es.plans[plan], `missing es plan UI: ${plan}`);
      assert.equal(I18N.es.phases[plan].length, phases.length, `phase count mismatch for ${plan}`);

      for (const s of PLAN_SOURCES[plan]) {
        const ls = localizeSource(s, 'es');
        assert.notEqual(ls.summary, s.summary, `missing es summary for PMID ${s.pmid}`);
      }

      phases.forEach((ph, pi) => {
        const lph = localizePhase(ph, plan, pi, 'es');
        assert.ok(lph.name && lph.short && lph.goal, `incomplete es phase ${plan}[${pi}]`);

        for (const rawEx of ph.exercises) {
          const ex = exercises(pi, 'lateral', plan).find(x => x.id === rawEx.id);
          const lex = localizeExercise(ex, plan, pi, 'lateral', 'es');
          assert.notEqual(lex.name, ex.name, `missing es exercise name for ${plan}:${ex.id}@${pi}`);
          assert.equal(lex.cues.length, ex.cues.length, `cue count mismatch for ${plan}:${ex.id}@${pi}`);
          assert.equal(lex.kind, ex.kind, 'canonical kind must be preserved');

          if (rawEx.medial) {
            const mex = exercises(pi, 'medial', plan).find(x => x.id === rawEx.id);
            const lmex = localizeExercise(mex, plan, pi, 'medial', 'es');
            assert.notEqual(lmex.name, mex.name, `missing es medial name for ${plan}:${ex.id}@${pi}`);
            assert.equal(lmex.cues.length, mex.cues.length, `medial cue count mismatch for ${plan}:${ex.id}@${pi}`);
          }

          for (const v of rawEx.variants || []) {
            const vex = exercises(pi, 'lateral', plan, { [rawEx.id]: v.id }).find(x => x.id === rawEx.id);
            const lvex = localizeExercise(vex, plan, pi, 'lateral', 'es');
            const lvar = lvex.variants.find(x => x.id === v.id);
            assert.notEqual(lvar.label, v.label, `missing es variant label for ${plan}:${rawEx.id}.${v.id}`);
            assert.equal(lvex.cues.length, vex.cues.length, `variant cue count mismatch for ${plan}:${rawEx.id}.${v.id}`);
          }
        }
      });
    }
  });

  it('formats Spanish dose, timer steps (with down flag), and printable report', () => {
    const tr = I18N.es.timer;
    const tempo = { mode: 'tempo', sets: 2, reps: 2, tempo: [1, 4] };
    assert.equal(dose(tempo, tr), '2 × 2 · ritmo 1 s subir / 4 s bajar');
    const st = steps(tempo, tr);
    assert.equal(st[0].label, 'Serie 1/2 · Rep 1/2 · Subir');
    assert.equal(st[1].label, 'Serie 1/2 · Rep 1/2 · Bajar');
    assert.equal(st[1].down, true);
    assert.equal(st[4].label, 'Descanso');

    const repHtml = buildReportHtml(
      { phase: 0, games: 2, log: [{ date: '2026-12-15', light: 'green', stiffness: 2, phase: 0, results: [0, 0, 0, 0] }] },
      'knee',
      '2026-12-15',
      getReportLocale('es', 'knee'),
    );
    assert.match(repHtml, /<html lang="es">/);
    assert.match(repHtml, /Informe de progreso de rehabilitación — Rodilla/);
    assert.match(repHtml, /Calma y cuádriceps/);
    assert.match(repHtml, /Buen día/);
    assert.match(repHtml, /no es consejo médico/i);
  });
});
