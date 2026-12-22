// Localization helpers and Spanish (es) translations for Elbow Coach.
// Loaded as a classic <script> in index.html and via require() in test.js.

const SUPPORTED_LOCALES = ['en', 'es'];

function detectLocale(langs, saved, queryLang) {
  if (SUPPORTED_LOCALES.includes(queryLang)) return queryLang;
  if (SUPPORTED_LOCALES.includes(saved)) return saved;
  const list = Array.isArray(langs) ? langs : langs ? [langs] : [];
  for (const tag of list) {
    const base = String(tag || '')
      .toLowerCase()
      .split(/[-_]/)[0];
    if (SUPPORTED_LOCALES.includes(base)) return base;
  }
  return 'en';
}

const I18N = {
  en: {
    ui: {
      boardAria: 'Progress',
      planNavAria: 'Plan',
      langAria: 'Language',
      goodDaysThisStage: 'Good days this stage',
      goodDaysWithBreaks: 'Good days · {n} break{s} today',
      goodDaysAria: '{g} of {total} good days',
      morningCheck: 'Morning check',
      scaleNone: '0 · none',
      scaleModerate: '5 · moderate',
      scaleWorst: '10 · worst',
      weeklyGripLabel: 'Weekly grip check',
      weeklyGripNote: 'Arm straight, palm down. Squeeze a rolled towel until it starts to hurt. How strong was that compared with your good hand? 10 = just as strong.',
      gripLast: 'Last time: {n}/10.',
      skipWeek: 'Skip this week',
      whichArm: 'Which arm?',
      rightArm: 'Right arm',
      leftArm: 'Left arm',
      whichLeg: 'Which leg?',
      rightLeg: 'Right leg',
      leftLeg: 'Left leg',
      sideLabel: 'Where does it hurt?',
      sideLateral: 'Outer elbow (tennis elbow)',
      sideMedial: "Inner elbow (golfer's elbow)",
      calibrateBtn: "Set today's load",
      startSession: 'Start session',
      close: 'Close',
      zoomImage: 'Enlarge {name}',
      resumeSession: 'Resume (exercise {idx} of {total})',
      redoCheck: 'Redo morning check',
      exKindMeta: '{kind} · {idx} of {total}',
      howToDoIt: 'How to do it',
      findVideos: 'Find demo videos on YouTube ↗',
      weightLabel: 'Weight / Resistance (optional)',
      weightPlaceholder: 'e.g. 1.5 kg, red band, 1 L bottle',
      noteLabel: 'Session note (optional)',
      notePlaceholder: 'e.g. felt tight after cycling yesterday',
      imDone: "I'm done",
      backToPlan: 'Back to plan (to redo the morning check)',
      todayLabel: 'Today',
      nextMorningNote: 'The next morning check opens tomorrow.',
      redoDayBtn: 'Redo today from scratch',
      redoDayYes: "Yes, delete today's session",
      redoDayNo: 'Keep it',
      stageCompleteTitle: 'Stage complete! On to {stage}.',
      flareLoggedTitle: 'Flare-up logged.',
      goodDayTitle: 'Good day.',
      heldSteadyTitle: 'Held steady.',
      flareLoggedText: 'You lose one good day, and the most you can do tomorrow is amber. Reduce the load and let the {part} settle.',
      goodDayText: '{g} of {total} good days in this stage.',
      soreGreenText: "Something was sore above 3/10, so this one doesn't count as a good day. You lose no progress.",
      lighterDayText: "Lighter days don't count as good days, but you lose no progress.",
      scoringSummary: 'How the scoring works',
      scoringIntro: 'Each finished session counts as one of these:',
      scoringBullets: [
        '<strong>Good day:</strong> a green day where every exercise was fine (pain 3/10 or less).',
        '<strong>Held steady:</strong> an amber or red day, or one exercise was sore, above 3/10. Counts neither way.',
        '<strong>Flare-up:</strong> any exercise was much worse (sharp pain). You lose one good day, and the most you can do tomorrow is amber.',
      ],
      historySummary: 'History ({n} session{s})',
      historyEmpty: 'No sessions yet. Your first morning check starts the plan.',
      historyAria: 'History',
      sourcesAria: 'Evidence and sources',
      sourcesSummary: 'Evidence & Clinical Sources ({n})',
      sourcesEmpty: 'No sources listed for this plan yet.',
      sparkLast: '{title} (last {n})',
      weeklyGripMetric: 'Weekly Grip',
      gripInline: 'Grip {n}/10',
      dayTitle: '{light} day',
      variantAria: '{name} option',
      creditBy: '“{title}” by {by}',
      creditResized: 'resized',
      reportBtn: 'Printable Physio Report ↗',
      calendarLink: 'Add daily reminders to calendar (8:00 session, 13:00 and 18:00 stretch)',
      resetBtn: 'Reset all progress',
      resetYes: 'Yes, delete everything',
      resetNo: 'Keep my data',
      notMedicalAdvice: 'Not medical advice.',
      disclaimerIntro: 'This is an educational self-management tool. It does not replace a doctor or physiotherapist.',
      dataStaysLocal: 'Data stays in this browser.',
      sourceOnGithub: 'Source on GitHub',
    },
    plans: {
      elbow: {
        navLabel: 'Elbow',
        title: 'Elbow Coach',
        part: 'elbow',
        breakLabel: 'Stretch break',
        checkQ: 'How stiff is your elbow right now?',
        checkAria: 'Stiffness from 0 to 10',
        painQ: 'How does the elbow feel after this?',
        metricLabel: 'Morning Stiffness',
        historyMetric: 'Stiffness',
        ytQuery: 'elbow pain',
        redCopy: [
          'Red: rest day',
          'Only a gentle stretch today. Avoid painful gripping. Ice, an elbow strap or rigid tape can ease pain short term. Put ice on the elbow for 15–20 minutes, 3–4 times a day, wrapped in a thin towel.',
        ],
        scoringNote:
          'Collect 6 good days to go to the next stage. There are 5 stages, from calming the tendon to full activity. Held-steady days are fine. You add load only when your elbow handles the current load well.',
        scoringExtra:
          "That's at least 30 sessions. Tendons adapt slowly. Some people recover in a few months. For many people, recovery takes more than a year, and the pain often returns. Keep doing strength work after you finish. The weekly grip check shows progress before the pain stops fully.",
        protectTitle: 'Protecting the elbow day to day',
        protectItems: [
          "Lift with the palm up, or with both hands, instead of palm down at arm's length.",
          'Use thicker handles and a looser grip on tools, rackets, mice and bags.',
          'Make short pauses during long gripping or typing.',
          'A forearm strap worn during the activities that hurt can ease pain at the time.',
          "Keep moving: complete rest weakens the tendon. Reduce what hurts, don't stop everything.",
          'When you return to your sport, first practice its movements at low effort (for example, easy climbs). A coach can help you correct the technique that strains your elbow.',
        ],
        disclaimer:
          'See a clinician if the pain is sharp, comes at night or gets worse over weeks. Also see a clinician if you have numbness, tingling or neck pain. If you see no progress after some months, ask a clinician about other treatments, such as shockwave therapy. Cortisone shots do not help long term and can weaken the tendon. Surgery is rarely necessary. Clinicians consider it only after 6–12 months of other treatment with no improvement.',
      },
      thumb: {
        navLabel: 'Thumb',
        title: 'Thumb Coach',
        part: 'thumb',
        breakLabel: 'Glide break',
        checkQ: 'How stiff or sore is your thumb side right now?',
        checkAria: 'Stiffness or soreness from 0 to 10',
        painQ: 'How does the thumb side feel after this?',
        metricLabel: 'Morning Stiffness',
        historyMetric: 'Stiff / sore',
        ytQuery: 'de Quervain thumb',
        redCopy: [
          'Red: rest day',
          'Only gentle thumb glides today. Avoid pinching and lifting with the wrist tilted toward the pinky. A thumb spica splint or an ice pack wrapped in a thin towel (10–15 minutes) can ease pain short term.',
        ],
        scoringNote:
          "Collect 6 good days to go to the next stage. There are 5 stages, from calming the tendons at the base of the thumb (de Quervain's tenosynovitis) to rebuilding strength for daily lifting and gripping. Held-steady days are fine. You add load only when your thumb handles the current load well. That's at least 30 sessions, because tendons adapt slowly. Continue the strength work 2–3 times a week after you finish.",
        protectTitle: 'Protecting the thumb day to day',
        protectItems: [
          "<strong>After a corticosteroid shot:</strong> pain often fades within days, but the tendons stay vulnerable for 2–4 weeks. Stick to unloaded <em>Glide break</em> only for the first 2 weeks before starting resistance exercises, and don't jump back into full repetitive work shifts or heavy lifting just because it doesn't hurt.",
          '<strong>Thumb spica splint &amp; stiffness:</strong> a splint rests the tendons during flares or right after a shot, but wearing it 24/7 makes the joint stiff. Once your clinician clears you, take it off for gentle glides and wean off it gradually over 1–2 weeks (keep it for heavy or risky tasks first).',
          '<strong>Dough &amp; repetitive kitchen work:</strong> press and stretch dough with flat palms, the heel of your hand or your knuckles instead of pinching and pushing the crust with your thumb. Keep your wrists straight when handling a peel, lift dough trays with both hands (palms up), and take brief shake-out pauses between batches.',
          '<strong>At the gym:</strong> avoid hammer curls, pinch-carrying weight plates, kettlebell swings and heavy unstrapped pulls while recovering. Use lifting straps or cable wrist cuffs for rows, pulldowns and RDLs, switch flat-palm planks to forearm planks, and train upper-back and shoulder strength (stronger shoulders take load off the wrists).',
          'Avoid pinching with the thumb while bending the wrist toward the pinky (such as lifting a heavy mug, kettle, pan or child with one hand).',
          'Scoop with both hands, palms up and wrists straight, instead of hooking your thumbs under what you lift.',
          'Use two hands or voice typing on your phone instead of one-handed thumb scrolling.',
          'Don\'t force a "Finkelstein" stretch (tucking the thumb into your palm and pulling the wrist down). That pinches the irritated tendons in their tunnel.',
          'Keep moving gently: prolonged full-time rest causes stiffness and weakens the tendons. Cut back the moves that cause sharp pain, and rebuild load gradually.',
        ],
        disclaimer:
          'See a clinician if the pain is sharp, swollen or warm, wakes you at night, or does not improve after 4–6 weeks of splinting and gradual exercise. Also see a clinician if you have numbness, tingling, or a thumb that catches or locks, or if the pain started after a fall. If symptoms persist, ask a clinician about a custom thumb spica splint or other treatments (a corticosteroid injection can help stubborn cases, and minor release surgery is an option only if conservative care fails).',
      },
      shoulder: {
        navLabel: 'Shoulder',
        title: 'Shoulder Coach',
        part: 'shoulder',
        breakLabel: 'Control break',
        checkQ: 'How sore or unstable does your shoulder feel right now?',
        checkAria: 'Soreness or instability from 0 to 10',
        painQ: 'How does your shoulder feel after this?',
        metricLabel: 'Shoulder Soreness',
        historyMetric: 'Sore / unstable',
        ytQuery: 'shoulder instability rotator cuff',
        redCopy: ['Red: calm & center', 'Only gentle scapular setting today. Avoid capsule stretching and heavy overhead loads.'],
        scoringNote:
          'Collect 6 good days to go to the next stage. There are 4 stages, from scapular control and humeral head centration to overhead proofing (at least 24 sessions). Held-steady days are fine. Progress load only when the shoulder stays centered and symptom-free. Keep doing rotator cuff and scapular strength work 2–3 times a week long-term.',
        protectTitle: 'Protecting the shoulder day to day',
        protectItems: [
          '<strong>Avoid passive capsule stretching:</strong> skip doorway stretches, aggressive cross-body pulls, and relaxed dead hangs — lax ligaments need active stability, not extra slack.',
          '<strong>Don\'t test or "pop" the joint:</strong> avoid voluntarily subluxing the shoulder or letting it click into loose end ranges.',
          '<strong>Set before you reach:</strong> gently glide the shoulder blade slightly up and back before reaching overhead, pulling doors, or carrying groceries.',
          '<strong>Protect your carry &amp; sleep:</strong> avoid letting heavy bags dangle from a relaxed arm, and rest your top arm on a pillow when sleeping on your side if the shoulder feels sore.',
          '<strong>Keep up maintenance:</strong> lax ligaments rely on dynamic muscle support, so keep doing rotator cuff and scapular strength work 2–3 times a week long-term.',
        ],
        disclaimer:
          'See a clinician if the shoulder dislocated after a fall or injury, has numbness or tingling down the arm, sudden severe weakness, or keeps slipping or catching despite steady rehab.',
      },
      knee: {
        navLabel: 'Knee',
        title: 'Knee Coach',
        part: 'knee',
        breakLabel: 'Mobility break',
        checkQ: 'How stiff, swollen, or sore does your knee feel right now?',
        checkAria: 'Stiffness, swelling, or soreness from 0 to 10',
        painQ: 'How does your knee feel after this?',
        metricLabel: 'Knee Stiffness',
        historyMetric: 'Stiff / sore',
        ytQuery: 'knee meniscus ligament physical therapy',
        redCopy: [
          'Red: calm & glide',
          'Only gentle heel slides today. Avoid deep squats, kneeling, and twisting on a planted foot. Elevate the leg or use an ice pack wrapped in a thin towel for 15 minutes if swollen.',
        ],
        scoringNote:
          'Collect 6 good days to go to the next stage. There are 4 stages, from settling joint irritation and waking up the quadriceps to single-leg alignment and stair proofing (at least 24 sessions). Held-steady days are fine. Add load only when your knee handles the current work without extra stiffness or swelling the next morning. Keep doing thigh and hip strength work 2–3 times a week long-term.',
        protectTitle: 'Protecting the knee day to day',
        protectItems: [
          '<strong>Step-turn instead of pivoting:</strong> turn your whole body with small steps rather than planting your foot and twisting on a bent knee, which shears an irritated meniscus or ligament.',
          '<strong>Respect deep bend early on:</strong> skip deep squats, sitting back on your heels, and kneeling on hard floors while the joint is sensitive; add a firm cushion to low chairs if standing up pinches.',
          "<strong>Watch next-morning swelling:</strong> mild effort up to 3/10 during exercise is fine, as long as swelling and morning stiffness don't jump the next day. Elevate the leg or apply an ice pack wrapped in a thin towel (15 minutes) after flare-ups.",
          '<strong>Stairs &amp; alignment:</strong> keep your kneecap tracking toward your second toe (not collapsing inward), use the handrail when sore, and step up with the stronger leg / down with the recovering leg during irritable days.',
          '<strong>Keep moving gently:</strong> total rest rapidly weakens the quadriceps that cushion the joint. Favor flat walks or easy stationary cycling (with a comfortable higher saddle) and maintain strength 2–3 times a week long-term.',
        ],
        disclaimer:
          'See a clinician urgently if the knee locks and cannot fully straighten, gives way repeatedly, swells rapidly or feels hot and red, cannot bear weight after an injury, or is accompanied by calf swelling, fever, or numbness.',
      },
    },
    kinds: {
      Stretch: 'Stretch',
      Strength: 'Strength',
      Activity: 'Activity',
      Shoulder: 'Shoulder',
      Mobility: 'Mobility',
      Stability: 'Stability',
      Control: 'Control',
      'Warm-up': 'Warm-up',
    },
    pain: ['Fine (pain 3/10 or less)', 'Sore, above 3/10', 'Much worse (sharp pain)'],
    lights: {
      green: ['Green: full session', 'Your {part} is ready for the full dose.'],
      amber: ['Amber: hold steady', 'One set less today. It keeps your progress but doesn’t count as a good day.'],
      labels: { green: 'Green', amber: 'Amber', red: 'Red' },
    },
    outcomes: {
      nextStage: 'Next stage',
      stageUp: 'Stage up',
      flare: 'Flare-up',
      goodDay: 'Good day',
      heldSteady: 'Held steady',
    },
    timer: {
      optional: 'Timer is optional',
      start: 'Start timer',
      pause: 'Pause',
      resume: 'Resume',
      skip: 'Skip',
      finished: 'Finished. Tap "I\'m done".',
      set: 'Set',
      rep: 'Rep',
      up: 'Up',
      down: 'Down',
      hold: 'Hold',
      move: 'Move',
      activity: 'Activity',
      rest: 'Rest',
      holdUnit: 'hold',
      minUnit: 'min',
      tempoWord: 'tempo',
      upWord: 'up',
      downWord: 'down',
    },
    report: {
      titleFmt: '{plan} Rehab Progress Report',
      printBtn: 'Print / Save PDF',
      generated: 'Generated',
      sideLabel: 'Side',
      sides: { lateral: 'lateral', medial: 'medial' },
      currentStage: 'Current Stage',
      totalSessions: 'Total Sessions',
      goodDays: 'Good Days',
      flareUps: 'Flare-ups',
      stageProgress: 'Stage Progress',
      latestGrip: 'Latest Grip',
      sessionHistory: 'Session History',
      cols: {
        date: 'Date',
        light: 'Light',
        score: 'Score',
        stiffness: 'Stiffness',
        grip: 'Grip',
        stage: 'Stage',
        outcome: 'Outcome',
        weights: 'Weights / Load',
        notes: 'Notes',
      },
      noSessions: 'No sessions logged yet.',
      notEnoughData: 'Not enough data points yet for {label} chart.',
      evidenceSources: 'Evidence Sources',
      disclaimer: 'Educational self-management log — not medical advice.',
      stiffLabels: {
        shoulder: 'Shoulder Soreness / Instability',
        knee: 'Knee Stiffness / Swelling',
        default: 'Morning Stiffness',
      },
      gripChartLabel: 'Weekly Pain-Free Grip',
    },
  },

  es: {
    ui: {
      boardAria: 'Progreso',
      planNavAria: 'Plan',
      langAria: 'Idioma',
      goodDaysThisStage: 'Días buenos en esta etapa',
      goodDaysWithBreaks: 'Días buenos · {n} pausa{s} hoy',
      goodDaysAria: '{g} de {total} días buenos',
      morningCheck: 'Control matutino',
      scaleNone: '0 · nada',
      scaleModerate: '5 · moderada',
      scaleWorst: '10 · máxima',
      weeklyGripLabel: 'Control semanal de agarre',
      weeklyGripNote: 'Brazo estirado, palma hacia abajo. Aprieta una toalla enrollada hasta que empiece a doler. ¿Qué tan fuerte fue en comparación con tu mano sana? 10 = igual de fuerte.',
      gripLast: 'Última vez: {n}/10.',
      skipWeek: 'Omitir esta semana',
      whichArm: '¿Qué brazo?',
      rightArm: 'Brazo derecho',
      leftArm: 'Brazo izquierdo',
      whichLeg: '¿Qué pierna?',
      rightLeg: 'Pierna derecha',
      leftLeg: 'Pierna izquierda',
      sideLabel: '¿Dónde te duele?',
      sideLateral: 'Codo externo (codo de tenista)',
      sideMedial: 'Codo interno (codo de golfista)',
      calibrateBtn: 'Ajustar la carga de hoy',
      startSession: 'Empezar sesión',
      close: 'Cerrar',
      zoomImage: 'Ampliar {name}',
      resumeSession: 'Reanudar (ejercicio {idx} de {total})',
      redoCheck: 'Repetir control matutino',
      exKindMeta: '{kind} · {idx} de {total}',
      howToDoIt: 'Cómo hacerlo',
      findVideos: 'Buscar videos de demostración en YouTube ↗',
      weightLabel: 'Peso / Resistencia (opcional)',
      weightPlaceholder: 'ej. 1,5 kg, banda roja, botella de 1 L',
      noteLabel: 'Nota de la sesión (opcional)',
      notePlaceholder: 'ej. algo tirante después de montar en bici ayer',
      imDone: 'Listo',
      backToPlan: 'Volver al plan (para repetir el control matutino)',
      todayLabel: 'Hoy',
      nextMorningNote: 'El próximo control matutino se abre mañana.',
      redoDayBtn: 'Repetir el día desde cero',
      redoDayYes: 'Sí, borrar la sesión de hoy',
      redoDayNo: 'Conservarla',
      stageCompleteTitle: '¡Etapa completada! Pasamos a {stage}.',
      flareLoggedTitle: 'Brote registrado.',
      goodDayTitle: 'Buen día.',
      heldSteadyTitle: 'Día estable.',
      flareLoggedText: 'Pierdes un día bueno y mañana el máximo será ámbar. Reduce la carga y deja que {part} se calme.',
      goodDayText: '{g} de {total} días buenos en esta etapa.',
      soreGreenText: 'Algo molestó por encima de 3/10, así que hoy no cuenta como día bueno. No pierdes progreso.',
      lighterDayText: 'Los días más suaves no cuentan como días buenos, pero no pierdes progreso.',
      scoringSummary: 'Cómo funciona la puntuación',
      scoringIntro: 'Cada sesión completada cuenta como una de estas opciones:',
      scoringBullets: [
        '<strong>Buen día:</strong> un día verde en el que todos los ejercicios fueron bien (dolor de 3/10 o menos).',
        '<strong>Día estable:</strong> un día ámbar o rojo, o un ejercicio con molestia superior a 3/10. No suma ni resta.',
        '<strong>Brote:</strong> algún ejercicio empeoró mucho (dolor agudo). Pierdes un día bueno y mañana el máximo será ámbar.',
      ],
      historySummary: 'Historial ({n} {ses})',
      historyEmpty: 'Aún no hay sesiones. Tu primer control matutino inicia el plan.',
      historyAria: 'Historial',
      sourcesAria: 'Evidencia y fuentes',
      sourcesSummary: 'Evidencia y fuentes clínicas ({n})',
      sourcesEmpty: 'Aún no hay fuentes registradas para este plan.',
      sparkLast: '{title} (últimas {n})',
      weeklyGripMetric: 'Agarre semanal',
      gripInline: 'Agarre {n}/10',
      dayTitle: 'Día {light}',
      variantAria: 'Opción para {name}',
      creditBy: '“{title}” por {by}',
      creditResized: 'redimensionada',
      reportBtn: 'Informe imprimible para fisio ↗',
      calendarLink: 'Añadir recordatorios diarios al calendario (8:00 sesión, 13:00 y 18:00 estiramiento)',
      resetBtn: 'Reiniciar todo el progreso',
      resetYes: 'Sí, borrar todo',
      resetNo: 'Conservar mis datos',
      notMedicalAdvice: 'No es consejo médico.',
      disclaimerIntro: 'Esta es una herramienta educativa de autocuidado. No sustituye a un médico ni a un fisioterapeuta.',
      dataStaysLocal: 'Los datos permanecen en este navegador.',
      sourceOnGithub: 'Código fuente en GitHub',
    },
    plans: {
      elbow: {
        navLabel: 'Codo',
        title: 'Entrenador de Codo',
        part: 'el codo',
        breakLabel: 'Pausa de estiramiento',
        checkQ: '¿Qué tan rígido sientes el codo ahora?',
        checkAria: 'Rigidez de 0 a 10',
        painQ: '¿Cómo se siente el codo después de esto?',
        metricLabel: 'Rigidez matutina',
        historyMetric: 'Rigidez',
        ytQuery: 'epicondilitis codo ejercicio',
        redCopy: [
          'Rojo: día de descanso',
          'Hoy solo un estiramiento suave. Evita agarres dolorosos. El hielo, una cincha de antebrazo o vendaje rígido pueden aliviar el dolor a corto plazo. Aplica hielo en el codo 15–20 minutos, 3–4 veces al día, envuelto en un paño fino.',
        ],
        scoringNote:
          'Reúne 6 días buenos para pasar a la siguiente etapa. Hay 5 etapas, desde calmar el tendón hasta volver a la actividad completa. Los días estables están bien. Solo subes carga cuando el codo tolera bien la carga actual.',
        scoringExtra:
          'Son al menos 30 sesiones. Los tendones se adaptan despacio. Algunas personas se recuperan en pocos meses; en muchas otras lleva más de un año y el dolor suele reaparecer. Mantén el trabajo de fuerza al terminar. El control semanal de agarre muestra progreso antes de que desaparezca el dolor.',
        protectTitle: 'Cuidar el codo en el día a día',
        protectItems: [
          'Levanta objetos con la palma hacia arriba o con ambas manos, en lugar de palma hacia abajo con el brazo estirado.',
          'Usa mangos más gruesos y un agarre más suelto en herramientas, raquetas, ratones y bolsas.',
          'Haz pausas breves durante agarres prolongados o al teclear.',
          'Una cincha de antebrazo durante las actividades que molestan puede aliviar el dolor en el momento.',
          'Sigue moviéndote: el reposo total debilita el tendón. Reduce lo que duele, no pares todo.',
          'Al volver a tu deporte, practica primero los gestos a baja intensidad (por ejemplo, escalada fácil). Un entrenador puede ayudarte a corregir la técnica que sobrecarga el codo.',
        ],
        disclaimer:
          'Consulta a un profesional si el dolor es agudo, aparece de noche o empeora con las semanas, o si tienes entumecimiento, hormigueo o dolor cervical. Si tras unos meses no ves mejoría, pregunta por otros tratamientos como las ondas de choque. Las infiltraciones de cortisona no ayudan a largo plazo y pueden debilitar el tendón. La cirugía rara vez es necesaria y solo se valora tras 6–12 meses sin mejora.',
      },
      thumb: {
        navLabel: 'Pulgar',
        title: 'Entrenador de Pulgar',
        part: 'el pulgar',
        breakLabel: 'Pausa de deslizamiento',
        checkQ: '¿Qué tan rígida o dolorida sientes la zona del pulgar ahora?',
        checkAria: 'Rigidez o molestia de 0 a 10',
        painQ: '¿Cómo se siente la zona del pulgar después de esto?',
        metricLabel: 'Rigidez matutina',
        historyMetric: 'Rigidez / dolor',
        ytQuery: 'tenosinovitis de Quervain pulgar ejercicio',
        redCopy: [
          'Rojo: día de descanso',
          'Hoy solo deslizamientos suaves del pulgar. Evita hacer pinza o levantar peso inclinando la muñeca hacia el meñique. Una férula de pulgar o hielo envuelto en un paño fino (10–15 minutos) puede aliviar a corto plazo.',
        ],
        scoringNote:
          'Reúne 6 días buenos para pasar a la siguiente etapa. Hay 5 etapas, desde calmar los tendones de la base del pulgar (tenosinovitis de De Quervain) hasta recuperar fuerza para levantar y agarrar en el día a día. Los días estables están bien. Solo subes carga cuando el pulgar la tolera bien. Son al menos 30 sesiones; sigue haciendo fuerza 2–3 veces por semana al terminar.',
        protectTitle: 'Cuidar el pulgar en el día a día',
        protectItems: [
          '<strong>Tras una infiltración de corticoide:</strong> el dolor suele bajar en días, pero los tendones siguen vulnerables 2–4 semanas. Limítate a la <em>Pausa de deslizamiento</em> sin carga las primeras 2 semanas antes de empezar con resistencia, y no vuelvas de golpe a turnos repetitivos ni cargas pesadas solo porque no duela.',
          '<strong>Férula de pulgar y rigidez:</strong> la férula protege los tendones en brotes o justo tras una infiltración, pero llevarla 24/7 vuelve rígida la articulación. Cuando tu especialista te autorice, quítatela para deslizamientos suaves y retírala gradualmente en 1–2 semanas (déjala primero para tareas pesadas o de riesgo).',
          '<strong>Masas y trabajo repetitivo en cocina:</strong> presiona y estira la masa con palmas planas, el talón de la mano o los nudillos en lugar de pellizcar con el pulgar. Mantén las muñecas rectas al usar la pala, levanta bandejas con ambas manos (palmas arriba) y haz pausas breves para soltar las manos.',
          '<strong>En el gimnasio:</strong> evita curl martillo, llevar discos en pinza, kettlebell swings y tirones pesados sin correas mientras te recuperas. Usa correas o muñequeras de polea en remos, jalones y peso muerto rumano, cambia planchas de palma a planchas de antebrazos y fortalece espalda alta y hombros.',
          'Evita hacer pinza con el pulgar mientras inclinas la muñeca hacia el meñique (como levantar una taza pesada, tetera, sartén o a un niño con una mano).',
          'Recoge objetos con ambas manos, palmas arriba y muñecas rectas, en vez de enganchar los pulgares por debajo.',
          'Usa las dos manos o el dictado por voz en el móvil en lugar de deslizar con un solo pulgar.',
          'No fuerces el estiramiento de "Finkelstein" (meter el pulgar en la palma y doblar la muñeca hacia abajo); comprime los tendones irritados en su vaina.',
          'Sigue moviendo con suavidad: el reposo absoluto prolongado genera rigidez y debilita los tendones. Recorta los gestos con dolor agudo y reconstruye la carga poco a poco.',
        ],
        disclaimer:
          'Consulta a un profesional si el dolor es agudo, está inflamado o caliente, te despierta por la noche o no mejora tras 4–6 semanas de férula y ejercicio gradual. Consulta también si hay entumecimiento, hormigueo, si el pulgar se queda enganchado o si empezó tras una caída.',
      },
      shoulder: {
        navLabel: 'Hombro',
        title: 'Entrenador de Hombro',
        part: 'el hombro',
        breakLabel: 'Pausa de control',
        checkQ: '¿Qué tan dolorido o inestable sientes el hombro ahora?',
        checkAria: 'Molestia o inestabilidad de 0 a 10',
        painQ: '¿Cómo se siente el hombro después de esto?',
        metricLabel: 'Molestia del hombro',
        historyMetric: 'Molestia / inest.',
        ytQuery: 'inestabilidad hombro manguito rotador ejercicio',
        redCopy: ['Rojo: calmar y centrar', 'Hoy solo activación escapular suave. Evita estirar la cápsula y cargar peso por encima de la cabeza.'],
        scoringNote:
          'Reúne 6 días buenos para pasar a la siguiente etapa. Hay 4 etapas, desde el control escapular y centrado humeral hasta las pruebas por encima de la cabeza (al menos 24 sesiones). Los días estables están bien. Progresa la carga solo cuando el hombro siga centrado y sin síntomas. Mantén fuerza de manguito y escápula 2–3 veces por semana a largo plazo.',
        protectTitle: 'Cuidar el hombro en el día a día',
        protectItems: [
          '<strong>Evita estirar la cápsula pasivamente:</strong> evita estiramientos en el marco de la puerta, tirones cruzados agresivos y colgarte relajado; los ligamentos laxos necesitan estabilidad activa, no más holgura.',
          '<strong>No pruebes ni "saques" la articulación:</strong> evita subluxar voluntariamente el hombro o dejar que chasquee en rangos extremos.',
          '<strong>Coloca antes de alcanzar:</strong> desliza suavemente el omóplato ligeramente hacia arriba y atrás antes de levantar el brazo, tirar de puertas o cargar bolsas.',
          '<strong>Protege la carga y el descanso:</strong> evita que bolsas pesadas cuelguen de un brazo relajado y apoya el brazo superior sobre una almohada si duermes de lado y molesta.',
          '<strong>Mantén el mantenimiento:</strong> los ligamentos laxos dependen del soporte muscular dinámico, así que mantén trabajo de manguito rotador y escápula 2–3 veces por semana a largo plazo.',
        ],
        disclaimer:
          'Consulta a un profesional si el hombro se luxó tras una caída o lesión, si tienes entumecimiento u hormigueo por el brazo, debilidad brusca o sigue saliéndose o enganchándose pese a la rehabilitación.',
      },
      knee: {
        navLabel: 'Rodilla',
        title: 'Entrenador de Rodilla',
        part: 'la rodilla',
        breakLabel: 'Pausa de movilidad',
        checkQ: '¿Qué tan rígida, hinchada o dolorida sientes la rodilla ahora?',
        checkAria: 'Rigidez, hinchazón o molestia de 0 a 10',
        painQ: '¿Cómo se siente la rodilla después de esto?',
        metricLabel: 'Rigidez de rodilla',
        historyMetric: 'Rigidez / dolor',
        ytQuery: 'menisco ligamento rodilla fisioterapia ejercicios',
        redCopy: [
          'Rojo: calmar y deslizar',
          'Hoy solo deslizamientos suaves de talón. Evita sentadillas profundas, arrodillarte y girar con el pie apoyado. Eleva la pierna o aplica hielo envuelto en un paño fino 15 minutos si está hinchada.',
        ],
        scoringNote:
          'Reúne 6 días buenos para pasar a la siguiente etapa. Hay 4 etapas, desde calmar la irritación articular y despertar el cuádriceps hasta el control monopodal y las escaleras (al menos 24 sesiones). Los días estables están bien. Sube la carga solo si la rodilla tolera el trabajo actual sin más rigidez ni hinchazón a la mañana siguiente. Mantén fuerza de muslo y cadera 2–3 veces por semana a largo plazo.',
        protectTitle: 'Cuidar la rodilla en el día a día',
        protectItems: [
          '<strong>Gira dando pasos cortos en lugar de pivotar:</strong> gira todo el cuerpo con pasos pequeños en vez de dejar el pie clavado y torcer la rodilla doblada, lo que cizalla un menisco o ligamento irritado.',
          '<strong>Respeta la flexión profunda al principio:</strong> evita sentadillas profundas, sentarte sobre los talones y arrodillarte en suelos duros mientras la articulación esté sensible; usa un cojín firme en sillas bajas si al levantarte pinza.',
          '<strong>Vigila la hinchazón a la mañana siguiente:</strong> un esfuerzo leve de hasta 3/10 durante el ejercicio está bien siempre que la hinchazón y la rigidez matutina no aumenten al día siguiente. Eleva la pierna o aplica hielo envuelto en un paño fino (15 minutos) tras un brote.',
          '<strong>Escaleras y alineación:</strong> mantén la rótula alineada hacia el segundo dedo del pie (sin que caiga hacia dentro), usa el pasamanos cuando moleste y sube con la pierna más fuerte / baja con la pierna en recuperación en días irritables.',
          '<strong>Sigue moviéndote con suavidad:</strong> el reposo total debilita rápido el cuádriceps que protege la articulación. Prioriza paseos en llano o bicicleta estática suave (con el sillín cómodo y alto) y mantén la fuerza 2–3 veces por semana a largo plazo.',
        ],
        disclaimer:
          'Consulta a un profesional con urgencia si la rodilla se bloquea y no logra estirarse del todo, falla de forma repetida, se hincha rápido o se siente caliente y roja, no soporta peso tras una lesión o aparece hinchazón en la pantorrilla, fiebre o entumecimiento.',
      },
    },
    kinds: {
      Stretch: 'Estiramiento',
      Strength: 'Fuerza',
      Activity: 'Actividad',
      Shoulder: 'Hombro',
      Mobility: 'Movilidad',
      Stability: 'Estabilidad',
      Control: 'Control',
      'Warm-up': 'Calentamiento',
    },
    pain: ['Bien (dolor 3/10 o menos)', 'Molesto, más de 3/10', 'Mucho peor (dolor agudo)'],
    lights: {
      green: ['Verde: sesión completa', 'Todo listo para la dosis completa.'],
      amber: ['Ámbar: mantener ritmo', 'Una serie menos hoy. Mantiene tu progreso pero no cuenta como buen día.'],
      labels: { green: 'Verde', amber: 'Ámbar', red: 'Rojo' },
    },
    outcomes: {
      nextStage: 'Siguiente etapa',
      stageUp: 'Sube de etapa',
      flare: 'Brote',
      goodDay: 'Buen día',
      heldSteady: 'Estable',
    },
    timer: {
      optional: 'El temporizador es opcional',
      start: 'Iniciar temporizador',
      pause: 'Pausar',
      resume: 'Reanudar',
      skip: 'Saltar',
      finished: 'Terminado. Pulsa «Listo».',
      set: 'Serie',
      rep: 'Rep',
      up: 'Subir',
      down: 'Bajar',
      hold: 'Mantener',
      move: 'Mover',
      activity: 'Actividad',
      rest: 'Descanso',
      holdUnit: 'mantener',
      minUnit: 'min',
      tempoWord: 'ritmo',
      upWord: 'subir',
      downWord: 'bajar',
    },
    report: {
      titleFmt: 'Informe de progreso de rehabilitación — {plan}',
      printBtn: 'Imprimir / Guardar PDF',
      generated: 'Generado',
      sideLabel: 'Lado',
      sides: { lateral: 'lateral (externo)', medial: 'medial (interno)' },
      currentStage: 'Etapa actual',
      totalSessions: 'Sesiones totales',
      goodDays: 'Días buenos',
      flareUps: 'Brotes',
      stageProgress: 'Progreso de etapa',
      latestGrip: 'Último agarre',
      sessionHistory: 'Historial de sesiones',
      cols: {
        date: 'Fecha',
        light: 'Luz',
        score: 'Puntuación',
        stiffness: 'Rigidez',
        grip: 'Agarre',
        stage: 'Etapa',
        outcome: 'Resultado',
        weights: 'Pesos / Carga',
        notes: 'Notas',
      },
      noSessions: 'Aún no hay sesiones registradas.',
      notEnoughData: 'Aún no hay suficientes datos para el gráfico de {label}.',
      evidenceSources: 'Fuentes de evidencia',
      disclaimer: 'Registro educativo de autocuidado — no es consejo médico.',
      stiffLabels: {
        shoulder: 'Molestia / Inestabilidad del hombro',
        knee: 'Rigidez / Hinchazón de rodilla',
        default: 'Rigidez matutina',
      },
      gripChartLabel: 'Agarre semanal sin dolor',
    },
    phases: {
      elbow: [
        { name: 'Fase aguda', short: 'Aguda', goal: 'Calmar el tendón. Los isométricos lo cargan suavemente sin movimiento. El beneficio se construye con las semanas.' },
        { name: 'Rehabilitación inicial', short: 'Inicial', goal: 'Empezar a cargar el tendón con excéntricos lentos.' },
        { name: 'Acondicionamiento', short: 'Base', goal: 'Añadir el giro Tyler, trabajo de hombro y actividad suave.' },
        { name: 'Fuerza', short: 'Fuerza', goal: 'La resistencia lenta y pesada desarrolla la capacidad del tendón.' },
        { name: 'Vuelta al deporte', short: 'Deporte', goal: 'Volver a la actividad completa y mantener el tendón fuerte.' },
      ],
      thumb: [
        {
          name: 'Calma y deslizamiento',
          short: 'Calma',
          goal: 'Aliviar la rigidez y calmar los tendones en la base del pulgar. Los deslizamientos suaves mantienen el movimiento; los isométricos ligeros cargan sin fricción. Tras una infiltración, haz solo Pausa de deslizamiento las primeras 2 semanas.',
        },
        { name: 'Isométricos y control', short: 'Sostén', goal: 'Ganar tolerancia a la carga con isométricos más firmes y trabajo suave con goma.' },
        { name: 'Carga excéntrica', short: 'Carga', goal: 'Cargar los tendones del lado del pulgar mientras se alargan despacio. Bajar lento aumenta la capacidad del tendón.' },
        { name: 'Fuerza', short: 'Fuerza', goal: 'Construir fuerza completa de pulgar, muñeca y pinza con resistencia lenta y controlada.' },
        { name: 'Prueba diaria', short: 'Diario', goal: 'Recuperar resistencia para levantar, agarrar y hacer pinza en el día a día, y mantener los tendones fuertes.' },
      ],
      shoulder: [
        { name: 'Control e isométricos', short: 'Control', goal: 'Recuperar la rotación superior escapular y el centrado de la cabeza humeral en elevación baja sin estirar la cápsula laxa.' },
        { name: 'Fuerza en rango medio', short: 'Medio', goal: 'Desarrollar fuerza del manguito rotador y estabilizadores escapulares en posición neutra y rango medio.' },
        { name: 'Cadena cerrada y estabilidad', short: 'Estab.', goal: 'Entrenar la propiocepción, protracción en cadena cerrada y co-contracción reactiva del manguito rotador.' },
        { name: 'Prueba por encima de la cabeza', short: 'Altura', goal: 'Desarrollar rigidez dinámica con carga (8–10RM) y estabilidad al cargar por encima de la cabeza.' },
      ],
      knee: [
        {
          name: 'Calma y cuádriceps',
          short: 'Calma',
          goal: 'Calmar la irritación articular, recuperar la flexión suave y la extensión completa, y activar el cuádriceps sin giros ni compresión profunda.',
        },
        {
          name: 'Alineación y soporte',
          short: 'Soporte',
          goal: 'Construir fuerza protectora de cuádriceps, isquiotibiales y cadera externa en rangos poco profundos seguros para menisco y ligamentos (0–60°).',
        },
        { name: 'Control monopodal', short: 'Control', goal: 'Entrenar la alineación neuromuscular rodilla-sobre-pie, equilibrio a una pierna y mecánica controlada de sentadilla y escalón.' },
        { name: 'Prueba diaria y escaleras', short: 'Diario', goal: 'Consolidar el descenso excéntrico en escaleras, la fuerza en zancada y la resistencia de bajo impacto para el día a día.' },
      ],
    },
    exercises: {
      elbow: {
        'wrist-stretch@0': {
          name: 'Estiramiento de extensores de muñeca',
          cues: ['Brazo estirado, palma hacia abajo', 'Dobla suavemente la muñeca hacia abajo con la otra mano', 'Solo tirantez suave, nunca dolor agudo'],
          medial: {
            name: 'Estiramiento de flexores de muñeca',
            cues: ['Brazo estirado al frente, dedos hacia arriba, palma hacia fuera', 'Tira suavemente de los dedos hacia ti con la otra mano', 'Solo tirantez suave, nunca dolor agudo'],
          },
        },
        'wrist-stretch@1': {
          name: 'Estiramiento de extensores de muñeca',
          cues: ['Brazo estirado, palma hacia abajo', 'Dobla suavemente la muñeca hacia abajo', 'Solo tirantez suave'],
          medial: {
            name: 'Estiramiento de flexores de muñeca',
            cues: ['Brazo estirado al frente, dedos hacia arriba, palma hacia fuera', 'Tira suavemente de los dedos hacia ti con la otra mano', 'Solo tirantez suave'],
          },
        },
        'isometric-wrist': {
          name: 'Extensión isométrica de muñeca',
          cues: [
            'Antebrazo sobre una mesa, palma hacia abajo, muñeca fuera del borde',
            'Empuja el dorso de la mano hacia arriba contra tu otra mano',
            'Empieza suave, ~30–40% de esfuerzo, sin movimiento',
            'Dolor de hasta 3/10 es aceptable',
          ],
          medial: {
            name: 'Flexión isométrica de muñeca',
            cues: [
              'Antebrazo sobre una mesa, palma hacia arriba, muñeca fuera del borde',
              'Empuja la palma hacia arriba contra tu otra mano',
              'Empieza suave, ~30–40% de esfuerzo, sin movimiento',
              'Dolor de hasta 3/10 es aceptable',
            ],
          },
        },
        'gentle-grip': {
          name: 'Agarre suave, codo doblado',
          variants: {
            ball: { label: 'Pelota blanda', cues: ['Aprieta una pelota blanda, codo doblado a 90°', 'Esfuerzo suave, ~30%', 'Dolor de hasta 3/10 es aceptable'] },
            towel: { label: 'Toalla enrollada', cues: ['Aprieta una toalla enrollada, codo doblado a 90°', 'Esfuerzo suave, ~30%', 'Dolor de hasta 3/10 es aceptable'] },
          },
        },
        'eccentric-wrist': {
          name: 'Extensión excéntrica de muñeca (1–2 kg)',
          cues: ['Antebrazo apoyado, palma hacia abajo', 'Usa la otra mano para subir el peso', 'Baja despacio durante 4 segundos', 'Dolor de hasta 3/10 es aceptable'],
          medial: {
            name: 'Flexión excéntrica de muñeca (1–2 kg)',
            cues: ['Antebrazo apoyado, palma hacia arriba', 'Usa la otra mano para subir el peso', 'Baja despacio durante 4 segundos', 'Dolor de hasta 3/10 es aceptable'],
          },
        },
        'finger-extension': {
          name: 'Extensión de dedos con goma elástica',
          cues: ['Coloca una goma alrededor de las puntas de los dedos y el pulgar', 'Abre los dedos y deja que se cierren despacio', 'Movimiento lento y controlado'],
        },
        'wrist-stretch-straight@2': {
          name: 'Estiramiento de extensores, codo estirado',
          cues: ['Cierra el puño, palma hacia abajo, brazo estirado', 'Dobla la muñeca hacia abajo y hacia el meñique', 'Solo tirantez suave'],
          medial: {
            name: 'Estiramiento de flexores, codo estirado',
            cues: ['Brazo estirado al frente, dedos hacia arriba, palma hacia fuera', 'Tira suavemente de los dedos hacia ti con la otra mano', 'Solo tirantez suave'],
          },
        },
        'wrist-stretch-straight@3': {
          name: 'Estiramiento de extensores, codo estirado',
          cues: ['Puño cerrado, palma hacia abajo, brazo estirado', 'Dobla la muñeca hacia abajo', 'Solo tirantez suave'],
          medial: {
            name: 'Estiramiento de flexores, codo estirado',
            cues: ['Brazo estirado al frente, dedos hacia arriba, palma hacia fuera', 'Tira suavemente de los dedos hacia ti con la otra mano', 'Solo tirantez suave'],
          },
        },
        'wrist-stretch-straight@4': {
          name: 'Estiramiento de extensores, codo estirado',
          cues: ['Puño cerrado, palma hacia abajo, brazo estirado', 'Dobla la muñeca hacia abajo', 'Solo tirantez suave'],
          medial: {
            name: 'Estiramiento de flexores, codo estirado',
            cues: ['Brazo estirado al frente, dedos hacia arriba, palma hacia fuera', 'Tira suavemente de los dedos hacia ti con la otra mano', 'Solo tirantez suave'],
          },
        },
        'tyler-twist': {
          name: 'Giro Tyler (barra de resistencia)',
          cues: [
            'Sostén la barra vertical con la mano afectada, muñeca extendida atrás del todo',
            'Agarra el extremo superior con la mano sana, palma hacia fuera',
            'Gira la parte superior con la mano sana mientras la muñeca afectada sigue extendida',
            'Mantén el giro y lleva ambos brazos al frente, codos estirados',
            'Deja que la muñeca afectada se desenrosque despacio durante 4 segundos',
            'Suelta y reinicia con la mano sana',
          ],
          medial: {
            name: 'Giro Tyler inverso (barra de resistencia)',
            cues: [
              'Sostén un extremo de la barra con la mano afectada, muñeca flexionada del todo',
              'Agarra el otro extremo con la mano sana',
              'Flexiona la muñeca sana para girar la barra mientras la afectada sigue flexionada',
              'Mantén el giro y lleva ambos brazos al frente, codos estirados',
              'Deja que la muñeca afectada se desenrosque despacio durante 4 segundos',
              'Suelta y reinicia con la mano sana',
            ],
          },
        },
        'band-row': {
          name: 'Remo con banda',
          cues: ['Banda ligera anclada a la altura del pecho', 'Agarre suelto, o pasa la banda por la muñeca', 'Tira del codo hacia atrás junto al costado y junta los omóplatos', 'Vuelve despacio'],
        },
        'sport-50': {
          name: 'Tu deporte o tarea al 50%',
          cues: [
            'Solo versión fácil: presas grandes, herramientas ligeras, peloteos cortos',
            'Escalada: bloques fáciles en cantos grandes, sin regletas, bidedos ni dinámicos',
            'Agarre suelto, relaja entre esfuerzos',
            'Para al primer pinchazo',
          ],
        },
        'hsr-wrist@3': {
          name: 'Extensión lenta y pesada de muñeca',
          cues: ['Elige un peso con el que 8 repeticiones cuesten', '3 segundos subir, 3 segundos bajar', 'Sube el peso cuando 8 se sientan fáciles'],
          medial: {
            name: 'Flexión lenta y pesada de muñeca',
            cues: ['Antebrazo apoyado, palma hacia arriba', 'Elige un peso con el que 8 repeticiones cuesten', '3 segundos subir, 3 segundos bajar', 'Sube el peso cuando 8 se sientan fáciles'],
          },
        },
        'hsr-wrist@4': {
          name: 'Extensión lenta y pesada de muñeca',
          cues: ['Elige un peso con el que 8 repeticiones cuesten', '3 segundos subir, 3 segundos bajar', 'Continúa 2–3 veces por semana tras terminar la rehabilitación'],
          medial: {
            name: 'Flexión lenta y pesada de muñeca',
            cues: [
              'Antebrazo apoyado, palma hacia arriba',
              'Elige un peso con el que 8 repeticiones cuesten',
              '3 segundos subir, 3 segundos bajar',
              'Continúa 2–3 veces por semana tras terminar la rehabilitación',
            ],
          },
        },
        'firm-grip': {
          name: 'Agarre firme, codo doblado',
          variants: {
            gripper: { label: 'Pinza de mano', cues: ['Aprieta una pinza de mano, codo doblado a 90°', 'Esfuerzo medio, ~60%', 'Dolor de hasta 3/10 es aceptable'] },
            ball: { label: 'Pelota firme', cues: ['Aprieta una pelota firme, codo doblado a 90°', 'Esfuerzo medio, ~60%', 'Dolor de hasta 3/10 es aceptable'] },
          },
        },
        'sport-70': {
          name: 'Tu deporte o tarea al 70%',
          cues: [
            'Evita por ahora tus gestos más duros (regletas pequeñas, cargas máximas, cortados)',
            'Escalada: bloques moderados, cantos pequeños en extensión, aún sin regletas ni campus',
            'Revisa la presión de tu agarre cada pocos minutos',
            'Para ante el primer dolor agudo',
          ],
        },
        'forearm-rotation': {
          name: 'Rotación de antebrazo',
          variants: {
            dumbbell: {
              label: 'Mancuerna',
              name: 'Rotación de antebrazo (mancuerna)',
              cues: [
                'Antebrazo sobre una mesa o codo a 90° junto al costado. Sostén una mancuerna de 1–3 kg por un extremo',
                'Gira palma arriba y luego palma abajo despacio',
                'Para hacerlo más fácil, agárrala más cerca del centro',
              ],
            },
            pan: {
              label: 'Sartén de hierro',
              name: 'Rotación de antebrazo (sartén de hierro)',
              cues: [
                'Antebrazo sobre una mesa o codo a 90° junto al costado. Sostén una sartén de hierro por el mango',
                'Gira palma arriba y luego palma abajo despacio',
                'Acerca la mano a la sartén para hacerlo más fácil, o hacia el extremo del mango para más dificultad',
              ],
            },
          },
        },
        'firm-grip-straight': {
          name: 'Agarre firme, codo estirado',
          variants: {
            ball: { label: 'Pelota firme', cues: ['Brazo estirado al frente, palma hacia abajo', 'Aprieta una pelota firme al 60–70% de esfuerzo', 'Dolor de hasta 3/10 es aceptable'] },
            gripper: { label: 'Pinza de mano', cues: ['Brazo estirado al frente, palma hacia abajo', 'Aprieta una pinza de mano al 60–70% de esfuerzo', 'Dolor de hasta 3/10 es aceptable'] },
            'jug-hang': {
              label: 'Suspensión en cantos',
              cues: ['Cuélgate de cantos grandes con los brazos estirados', 'Deja los pies en el suelo soportando parte del peso (~60–70% de esfuerzo)', 'Dolor de hasta 3/10 es aceptable'],
            },
          },
        },
        'sport-full': {
          name: 'Sesión completa de deporte o trabajo',
          cues: ['Empieza con 5–10 minutos suaves', 'Sube hasta intensidad completa durante la sesión', 'Sigue haciendo fuerza 2–3 veces por semana'],
        },
      },
      thumb: {
        'thumb-glides': {
          name: 'Deslizamientos suaves del pulgar',
          cues: [
            'Apoya el antebrazo en una mesa, palma plana, muñeca recta',
            'Levanta el pulgar despacio hacia arriba, haz una pausa de un segundo y bájalo',
            'Después gira la palma hacia arriba y toca suavemente con la punta del pulgar cada yema de los dedos',
            'Mantén la muñeca recta y sin dolor. Nunca metas el pulgar en la palma doblando la muñeca hacia el meñique',
          ],
        },
        'iso-thumb-ext-light': {
          name: 'Extensión isométrica de pulgar (suave)',
          cues: [
            'Apoya el antebrazo en una mesa, pulgar apuntando arriba, muñeca recta',
            'Coloca dos dedos de la otra mano contra el dorso del pulgar',
            'Empuja suavemente el pulgar hacia atrás contra tus dedos, sin movimiento',
            'Empieza suave, ~25% de esfuerzo. Mantén la muñeca recta',
            'Dolor de hasta 3/10 es aceptable',
          ],
        },
        'iso-radial-lift-light': {
          name: 'Elevación radial isométrica de muñeca (suave)',
          cues: [
            'Antebrazo en una mesa, pulgar apuntando arriba, mano fuera del borde, muñeca recta',
            'Coloca la otra mano sobre el lado del pulgar de la mano',
            'Empuja suavemente hacia el techo contra tu otra mano, sin movimiento',
            'Esfuerzo suave, ~25–30%. Mantén el pulgar relajado',
            'Dolor de hasta 3/10 es aceptable',
          ],
        },
        'iso-thumb-ext-firm': {
          name: 'Extensión isométrica de pulgar (firme)',
          cues: [
            'Antebrazo en una mesa, pulgar apuntando arriba, muñeca recta',
            'Empuja el dorso del pulgar contra dos dedos de tu otra mano, sin movimiento',
            'Sube a un esfuerzo firme (~50–60%) mientras el dolor sea 3/10 o menos',
            'Mantén la muñeca recta y el hombro relajado',
          ],
        },
        'iso-thumb-abduction': {
          name: 'Abducción isométrica de pulgar',
          cues: [
            'Apoya la mano palma arriba en una mesa, muñeca recta',
            'Coloca la otra mano sobre el lado externo del pulgar',
            'Empuja el pulgar recto hacia el techo contra tu otra mano, sin movimiento',
            'Esfuerzo moderado, ~40–50%',
            'Dolor de hasta 3/10 es aceptable',
          ],
        },
        'thumb-band-spread': {
          name: 'Apertura de dedos y pulgar (goma)',
          cues: ['Coloca una goma ligera alrededor de dedos y pulgar, muñeca recta', 'Abre dedos y pulgar y cierra despacio en 3 segundos', 'Movimiento suave', 'Dolor de hasta 3/10 es aceptable'],
        },
        'eccentric-radial-lift': {
          name: 'Elevación radial excéntrica (0,5–1 kg)',
          variants: {
            dumbbell: {
              label: 'Mancuerna',
              cues: [
                'Antebrazo en una mesa, pulgar arriba, mano fuera del borde',
                'Sostén una mancuerna ligera (0,5–1 kg) por el centro',
                'Usa la otra mano para subir el lado del pulgar hacia el techo',
                'Suelta y baja despacio en 4 segundos, parando en línea recta (no caigas hacia el meñique)',
                'Dolor de hasta 3/10 es aceptable',
              ],
            },
            bottle: {
              label: 'Botella de agua',
              cues: [
                'Antebrazo en una mesa, pulgar arriba, mano fuera del borde',
                'Sostén una botella pequeña (0,5–1 L) por el centro',
                'Usa la otra mano para subir el lado del pulgar hacia el techo',
                'Suelta y baja despacio en 4 segundos, parando en línea recta (no caigas hacia el meñique)',
                'Dolor de hasta 3/10 es aceptable',
              ],
            },
          },
        },
        'eccentric-thumb-band': {
          name: 'Elevación excéntrica de pulgar con banda',
          cues: [
            'Antebrazo en mesa, palma arriba, muñeca recta. Rodea el pulgar con una banda ligera y sujeta el otro extremo en la mesa',
            'Sube el pulgar alejándolo de la palma (o sujeta la banda bajo un libro y ayúdate con la otra mano)',
            'Resiste la banda mientras el pulgar vuelve despacio en 4 segundos',
            'Dolor de hasta 3/10 es aceptable',
          ],
        },
        'gentle-grip': {
          name: 'Agarre suave, codo doblado',
          variants: {
            ball: {
              label: 'Pelota blanda',
              cues: ['Aprieta una pelota blanda, codo a 90°, muñeca recta', 'Esfuerzo suave, ~30%. Evita inclinar la muñeca hacia el meñique', 'Dolor de hasta 3/10 es aceptable'],
            },
            towel: {
              label: 'Toalla enrollada',
              cues: ['Aprieta una toalla enrollada, codo a 90°, muñeca recta', 'Esfuerzo suave, ~30%. Evita inclinar la muñeca hacia el meñique', 'Dolor de hasta 3/10 es aceptable'],
            },
          },
        },
        'slow-radial-lift': {
          name: 'Elevación radial lenta (1–2 kg)',
          cues: [
            'Antebrazo en mesa, pulgar arriba, mano fuera del borde',
            'Con mancuerna ligera (1–2 kg), sube el lado del pulgar en 3 segundos y baja en 3 segundos',
            'Controla abajo — no dejes caer hacia el meñique',
            'Sube un poco el peso cuando 10 repeticiones sean fáciles',
          ],
        },
        'slow-thumb-spread': {
          name: 'Apertura lenta de pulgar (goma)',
          cues: ['Coloca una goma más gruesa (o dos gomas) en dedos y pulgar', 'Abre amplio en 2 segundos y cierra despacio en 3 segundos', 'Mantén la muñeca recta'],
        },
        'pinch-book': {
          name: 'Pinza sostenida con un libro',
          cues: [
            'De pie, brazo al costado. Pellizca un libro ligero-medio entre la yema plana del pulgar y los dedos',
            'Mantén la punta del pulgar ligeramente doblada (no aplastada) y la muñeca recta',
            'Empieza con un libro ligero; usa uno más pesado cuando 15 segundos sean fáciles',
          ],
        },
        'slow-wrist-ext': {
          name: 'Extensión lenta de muñeca (1–2 kg)',
          cues: ['Antebrazo en mesa, palma abajo, muñeca fuera del borde', 'Sube el dorso de la mano en 3 segundos y baja en 3 segundos', 'Mantén el agarre relajado, sin apretar'],
        },
        'radial-lift-long': {
          name: 'Elevación radial lenta, palanca larga',
          cues: [
            'Antebrazo en mesa, pulgar arriba, mano fuera del borde',
            'Usa una mancuerna algo más pesada agarrada por el centro, o una más ligera cerca de un extremo',
            '3 segundos subir, 3 segundos bajar. Continúa 2–3 veces por semana al terminar el plan',
          ],
        },
        'forearm-rotation': {
          name: 'Rotación de antebrazo',
          variants: {
            dumbbell: {
              label: 'Mancuerna',
              name: 'Rotación de antebrazo (mancuerna)',
              cues: [
                'Antebrazo en mesa o codo a 90° al costado. Sostén una mancuerna ligera (0,5–2 kg) por un extremo',
                'Gira palma arriba y palma abajo despacio',
                'Para hacerlo más fácil, agárrala más cerca del centro',
              ],
            },
            pan: {
              label: 'Sartén de hierro',
              name: 'Rotación de antebrazo (sartén de hierro)',
              cues: [
                'Antebrazo en mesa o codo a 90° al costado. Sostén una sartén ligera por el mango',
                'Gira palma arriba y palma abajo despacio',
                'Acerca la mano a la sartén para hacerlo más fácil, o hacia el extremo del mango para más dificultad',
              ],
            },
          },
        },
        'firm-grip': {
          name: 'Agarre firme, codo doblado',
          variants: {
            gripper: {
              label: 'Pinza de mano',
              cues: ['Aprieta una pinza de mano, codo a 90°, muñeca recta', 'Esfuerzo medio (~60%). Mantén la muñeca recta, sin inclinar al meñique', 'Dolor de hasta 3/10 es aceptable'],
            },
            ball: {
              label: 'Pelota firme',
              cues: ['Aprieta una pelota firme, codo a 90°, muñeca recta', 'Esfuerzo medio (~60%). Mantén la muñeca recta, sin inclinar al meñique', 'Dolor de hasta 3/10 es aceptable'],
            },
          },
        },
        'daily-task-practice': {
          name: 'Práctica de tareas cotidianas',
          cues: [
            'Practica las tareas que dolían — amasar, servir de una tetera, levantar peso o cocinar — con muñecas rectas',
            'Presiona la masa con palmas planas o nudillos en lugar de pellizcar con el pulgar, y levanta bandejas o palas con ambas manos y palmas arriba',
            'Vuelve a turnos completos por pasos, haz pausas cortas y detente si hay dolor agudo en la base del pulgar',
          ],
        },
      },
      shoulder: {
        'scapular-setting': {
          name: 'Colocación escapular y elevación suave',
          cues: [
            'De pie erguido, brazos 20–30° por delante de los costados (plano escapular), manos vacías o con 1 kg',
            'Desliza suavemente los omóplatos ligeramente arriba y atrás para centrar la articulación — nunca dejes caer el hombro',
            'Mantén 3 segundos, baja despacio y repite 30 segundos. Sin estirar la cápsula',
          ],
        },
        'isometric-shoulder-er': {
          name: 'Rotación externa isométrica en pared',
          cues: [
            'De lado junto a una pared o marco, codo a 90° con toalla enrollada entre codo y costillas',
            'Coloca primero el omóplato atrás y arriba suavemente, luego presiona el dorso de la muñeca hacia fuera contra la pared',
            'Usa 30–40% de esfuerzo sin mover la articulación; para si notas deslizamiento o enganche',
            'Dolor de hasta 3/10 es aceptable',
          ],
        },
        'band-wall-slide': {
          name: 'Deslizamientos en pared con banda corta (rango bajo)',
          cues: [
            'Coloca una banda corta en ambas muñecas y apoya los antebrazos verticales en la pared',
            'Presiona suavemente hacia fuera contra la banda y desliza los antebrazos hasta ~60–80° (sin dolor ni inestabilidad)',
            '3 segundos subir, 3 segundos bajar manteniendo costillas abajo y omóplatos deslizándose con fluidez',
          ],
        },
        'shoulder-er': {
          name: 'Rotación externa (neutra)',
          variants: {
            band: {
              label: 'Banda larga',
              name: 'Rotación externa con banda',
              cues: [
                'Ancla una banda larga a altura del codo y coloca una toalla enrollada entre codo y costillas',
                'Coloca primero el omóplato, luego gira el antebrazo hacia fuera en 3 segundos y vuelve en 3 segundos',
                'Mantén la muñeca recta sin inclinarte; aléjate un paso para subir carga',
              ],
            },
            dumbbell: {
              label: 'Mancuerna (de lado)',
              name: 'Rotación externa tumbado de lado',
              cues: [
                'Túmbate sobre el lado sano con toalla enrollada bajo el codo superior (a 90°), sosteniendo 1 kg (o 2–4 kg al progresar)',
                'Gira el antebrazo hacia el techo en 3 segundos y baja en 3 segundos',
                'Para antes de que el hombro rote hacia atrás',
              ],
            },
          },
        },
        'supine-serratus-punch': {
          name: 'Empuje de serrato tumbado (1 kg → 6–8 kg KB)',
          cues: [
            'Túmbate boca arriba con rodillas dobladas, brazo recto hacia el techo sosteniendo 1 kg o pesa rusa de 6–8 kg',
            'Con el codo bloqueado recto, empuja el omóplato suavemente hacia el techo (3 s subir, 3 s bajar)',
            'Controla el regreso para que el hombro asiente firme sin chasquidos',
          ],
        },
        'shoulder-band-row': {
          name: 'Remo con banda (plano escapular)',
          cues: [
            'Ancla una banda larga a altura del pecho y lleva los codos hasta la línea del torso (sin tirar más atrás de las costillas)',
            'Inicia con los omóplatos, hombros lejos de las orejas, 3 segundos tirar / 3 segundos volver',
            'Da un paso atrás o usa una banda más fuerte cuando 10 repeticiones sean fáciles',
          ],
        },
        'prone-horiz-abduction': {
          name: 'Abducción horizontal boca abajo (1 kg / banda)',
          cues: [
            'Túmbate boca abajo en un banco o cama (o inclínate adelante con banda ligera), pulgar apuntando arriba',
            'Sube el brazo recto hacia el lado hasta altura del hombro en 3 segundos y baja en 3 segundos',
            'Movimiento fluido — sin encoger ni dejar caer el hombro adelante abajo',
          ],
        },
        'closed-chain-stability': {
          name: 'Flexión plus en pared',
          variants: {
            wall: {
              label: 'Flexión plus en pared',
              name: 'Flexión plus en pared / inclinada',
              cues: [
                'Manos en una pared (o encimera/mesa firme para progresar) a altura de hombros, codos rectos',
                'Deja que los omóplatos se junten suavemente y luego empuja la parte alta de la espalda lejos de la pared',
                'Mantén el cuello largo y codos suaves — nunca dejes hundirse el hombro',
              ],
            },
            ball: {
              label: 'Círculos con pelota en pared',
              name: 'Círculos con pelota en pared (mini pelota)',
              cues: [
                'Presiona una pelota de Pilates de 20–25 cm suavemente contra la pared con el brazo recto a altura del hombro',
                'Dibuja círculos o letras pequeñas y controladas durante 30 segundos manteniendo el omóplato firme',
                'Cambia de dirección a la mitad; mantén presión constante y fluida',
              ],
            },
          },
        },
        'seated-scaption': {
          name: 'Elevación en plano escapular sentado a 90° (1 kg / banda)',
          cues: [
            'Siéntate erguido con mancuernas de 1 kg (o pisando una banda larga), pulgares arriba',
            'Sube los brazos a 90° en ángulo de 30° hacia delante (plano escapular) en 3 segundos y baja en 3 segundos',
            'Coloca el omóplato arriba y atrás antes de subir; para en 90° si por encima aún se siente inestable',
          ],
        },
        'bottoms-up-kb-hold': {
          name: 'Sostén invertido de pesa rusa (6–8 kg KB)',
          cues: [
            'Sostén una pesa rusa de 6 kg (luego 8 kg) boca arriba con agarre firme, codo a 90° ligeramente por delante de las costillas',
            'Mantén muñeca neutra, costillas alineadas y hombro centrado mientras equilibras la pesa',
            'Cuando 30 s sean sólidos, marcha despacio en el sitio para añadir perturbación',
          ],
        },
        'elevated-band-er': {
          name: 'Rotación externa elevada con banda (45–90°)',
          cues: [
            'Ancla una banda larga a altura del pecho y sube el codo a 45° (progresando hacia 90°) en el plano escapular',
            'Gira el antebrazo hacia la vertical en 3 segundos y baja despacio en 3 segundos',
            'Para de inmediato si notas aprensión anterior o deslizamiento — baja el ángulo del codo y recupera control',
          ],
        },
        'prone-er-90': {
          name: 'Rotación externa a 90° boca abajo o con banda',
          cues: [
            'Boca abajo con el brazo apoyado a 90° de abducción (o con banda larga), usando 1–4 kg o tensión exigente',
            'Gira el antebrazo hacia la horizontal en 3 segundos y baja en 3 segundos (esfuerzo 8–10RM)',
            'Mantén el hombro centrado en la cavidad — sin inclinarse hacia delante',
          ],
        },
        'bottoms-up-kb-carry': {
          name: 'Caminata / press invertido con KB (6–8 kg → 12 kg)',
          cues: [
            'Camina despacio 30 segundos sosteniendo una pesa rusa de 6–8 kg boca arriba a 90° (o empuja despacio arriba si no hay dolor)',
            'Pasa a caminata en rack o por encima de 12 kg solo cuando 8 kg invertido sea fácil',
            'Mantén el tronco firme y el omóplato rotado activamente hacia arriba',
          ],
        },
        'full-scaption': {
          name: 'Elevación escapular progresiva (pesada 8–10RM)',
          cues: [
            'Sube en el plano escapular (30° adelante) por encima de 90° según tolerancia con mancuerna o banda larga',
            '3 segundos subir, 3 segundos bajar. Mantén 2–3 veces/semana al terminar el plan para conservar estabilidad',
          ],
        },
        'shoulder-daily-proofing': {
          name: 'Prueba de movimientos cotidianos',
          cues: [
            'Practica alcanzar arriba, llevar bolsas y tirar de puertas activando antes el omóplato',
            'Evita subluxar o hacer "chasquear" voluntariamente el hombro',
            'Mantén 2–3 sesiones de fuerza por semana a largo plazo — los ligamentos laxos dependen del soporte muscular activo',
          ],
        },
      },
      knee: {
        'knee-heel-slides': {
          name: 'Deslizamientos suaves de talón y extensión',
          cues: [
            'Túmbate boca arriba (o siéntate erguido) con un calcetín o toalla pequeña bajo el talón sobre una superficie lisa',
            'Desliza el talón suavemente hacia la cadera solo hasta donde sea cómodo y luego estira del todo para extender la rodilla',
            'Muévete de forma continua 45 segundos — nunca fuerces ante dolor agudo, pinzamiento o tirantez por hinchazón',
          ],
        },
        'knee-quad-set': {
          name: 'Activación de cuádriceps (presión de rodilla)',
          cues: [
            'Siéntate con la pierna estirada sobre una esterilla o cama (coloca una toalla fina enrollada bajo la rodilla como guía)',
            'Contrae el muslo para presionar suavemente la parte trasera de la rodilla hacia abajo mientras tiras de los dedos del pie hacia ti',
            'Mantén al 40–60% de esfuerzo para recuperar la extensión completa y activar el cuádriceps interno',
            'Dolor de hasta 3/10 es aceptable',
          ],
        },
        'knee-slr': {
          name: 'Elevación de pierna estirada',
          cues: [
            'Túmbate boca arriba (dobla la otra rodilla con pie apoyado para proteger la lumbar) y contrae primero el muslo que trabaja',
            'Mantén la rodilla bloqueada recta sin doblarse, sube a ~40° en 2 segundos y baja despacio en 3 segundos',
            'Añade tobillera ligera (0,5–1,5 kg) más adelante solo si la rodilla se mantiene totalmente recta',
          ],
        },
        'knee-glute-bridge': {
          name: 'Puente de glúteos a dos piernas',
          cues: [
            'Túmbate boca arriba con rodillas dobladas ~90°, pies al ancho de caderas y talones apoyados',
            'Aprieta glúteos para subir caderas hasta alinear hombros, caderas y rodillas (2 s subir, 3 s bajar)',
            'Mantén las rodillas alineadas sobre los dedos medios — añade una minibanda sobre las rodillas cuando sea fácil',
          ],
        },
        'knee-quad-extension': {
          name: 'Extensión terminal de rodilla',
          variants: {
            bolster: {
              label: 'Rodillo / toalla enrollada',
              name: 'Arco corto de cuádriceps (sobre rodillo)',
              cues: [
                'Túmbate boca arriba con un rodillo, cojín firme o toalla grande bajo la rodilla a ~30° de flexión',
                'Mantén la parte trasera del muslo apoyada y sube el talón hasta estirar la rodilla del todo en 2 segundos',
                'Haz una breve pausa arriba y baja despacio en 3 segundos',
              ],
            },
            'wall-sit': {
              label: 'Sentadilla en pared poco profunda',
              name: 'Sentadilla en pared poco profunda (30–45°)',
              cues: [
                'Apoya la espalda plana contra una pared lisa con pies al ancho de hombros y un paso adelante',
                'Deslízate a una flexión suave de 30–45° (muy por encima de 90° para no pinzar el menisco), rodillas sobre dedos medios',
                'Empuja por igual con ambos pies 30 segundos; sube un poco si el dolor pasa de 3/10',
              ],
            },
          },
        },
        'knee-side-hip': {
          name: 'Almeja tumbado de lado (banda opcional)',
          cues: [
            'Túmbate sobre el lado sano con caderas y rodillas dobladas ~45°, talones juntos (minibanda opcional sobre rodillas)',
            'Mantén la pelvis vertical sin rodar atrás; sube la rodilla superior en 2 segundos y baja en 3 segundos',
            'Una cadera externa fuerte evita que la rodilla caiga hacia dentro en escaleras y paseos',
          ],
        },
        'knee-hamstring-curl': {
          name: 'Curl femoral de pie',
          variants: {
            bodyweight: {
              label: 'Peso corporal',
              name: 'Curl femoral de pie',
              cues: [
                'De pie erguido sujetándote a una pared o silla, muslos alineados lado a lado',
                'Dobla el talón hacia ~80–90° (para antes de cualquier pinzamiento al final) en 2 segundos y baja en 3 segundos',
                'Pasa a la opción con minibanda cuando 12 repeticiones lentas sean fáciles; los isquiotibiales estabilizan los ligamentos',
              ],
            },
            band: {
              label: 'Minibanda',
              name: 'Curl femoral de pie con banda',
              cues: [
                'Coloca una minibanda ligera en ambos tobillos y sujétate a una pared o silla, muslos alineados',
                'Lleva el talón hacia ~80–90° contra la banda en 2 segundos y baja controlado en 3 segundos',
                'Mantén las caderas quietas y para antes de cualquier pinzamiento; usa banda más fuerte cuando 12 sean fáciles',
              ],
            },
          },
        },
        'knee-chair-squat': {
          name: 'Sentadilla controlada a silla (0–75°)',
          cues: [
            'Colócate ante una silla (pon un cojín al principio si bajar pinza), pies al ancho de hombros',
            'Lleva caderas atrás y baja despacio en 3 segundos hasta tocar suave el asiento con rodillas sobre dedos medios; sube en 2 segundos',
            'Sostén una mancuerna o pesa rusa ligera al pecho cuando el peso corporal sea muy estable',
          ],
        },
        'knee-single-leg-balance': {
          name: 'Apoyo a una pierna (rodilla suave)',
          cues: [
            'Ponte sobre la pierna que trabaja cerca de una pared o encimera, rodilla suave (~15–20°) y alineada sobre los dedos medios',
            'Mantén caderas niveladas y equilibra 30 segundos sin tambaleo hacia dentro ni giros',
            'Cuando 30 s sean fáciles, toca suavemente delante y al lado con el pie libre manteniendo la rodilla firme',
          ],
        },
        'knee-step-up': {
          name: 'Subida baja a escalón (10–20 cm)',
          cues: [
            'Apoya todo el pie que trabaja en un escalón o cajón bajo (10–15 cm al inicio, luego 20 cm)',
            'Mantén la rótula alineada hacia el segundo dedo (cero caída interna), empuja desde el talón para subir en 2 segundos',
            'Baja el pie trasero despacio en 3 segundos sin dejarte caer',
          ],
        },
        'knee-calf-raise': {
          name: 'Elevación de talones de pie',
          cues: [
            'De pie erguido con dedos apoyados suavemente en pared o respaldo, rodillas rectas pero sin bloquear',
            'Sube a puntillas en 2 segundos y baja con control en 3 segundos',
            'Unos gemelos fuertes absorben el impacto al caminar y protegen la rodilla',
          ],
        },
        'knee-step-down': {
          name: 'Bajada lateral controlada',
          cues: [
            'De lado sobre un escalón bajo de 10–15 cm en la pierna que trabaja, pie libre colgando por el borde',
            'Lleva caderas ligeramente atrás y dobla la rodilla en 3 segundos hasta rozar el suelo con el talón libre; sube en 2 segundos',
            'Mantén la rodilla sobre los dedos medios — esto entrena bajar escaleras sin dolor',
          ],
        },
        'knee-split-squat': {
          name: 'Zancada estática asistida (rango controlado)',
          cues: [
            'Adopta una postura escalonada cómoda con la pierna que trabaja delante y manos cerca de silla o pared si hace falta',
            'Baja recto en 3 segundos hasta ~60–75° (evita bajar profundo si pinza) y sube en 3 segundos',
            'Torso erguido y rodilla delantera firme sobre dedos medios; añade mancuernas ligeras cuando sea fácil',
          ],
        },
        'knee-hamstring-bridge': {
          name: 'Puente isquiotibial de palanca larga',
          cues: [
            'Túmbate boca arriba y adelanta ambos talones medio paso más (~110–120° de ángulo de rodilla) para cargar más los isquiotibiales',
            'Clava talones y despega ligeramente las caderas de la esterilla, sosteniendo 20 segundos sin arquear la lumbar',
            'Mantén 2–3 sesiones semanales de fuerza de tren inferior al terminar el plan para proteger la articulación',
          ],
        },
        'knee-daily-activity': {
          name: 'Caminata de bajo impacto o bici suave',
          cues: [
            'Camina en terreno llano con calzado estable, o pedalea con el sillín cómodo y algo alto para evitar pinzamiento arriba',
            'Gira con pasos cortos en lugar de clavar el pie y torcer la rodilla doblada',
            'Revisa la rodilla a la mañana siguiente: si la rigidez sigue en 0–2/10 sin hinchazón nueva, alarga los paseos poco a poco',
          ],
        },
      },
    },
    sources: {
      26381484: 'Progresión individualizada de carga, dosificación guiada por dolor y acondicionamiento de la cadena cinética.',
      27823901: 'Combinar isométricos con carga excéntrica-concéntrica lenta supera a los excéntricos solos.',
      20579907: 'La carga excéntrica aislada de extensores de muñeca mejora significativamente el dolor, la fuerza y la función.',
      24700135: 'Atención conservadora multidisciplinar combinando modificación de actividad, férula y terapia de mano graduada.',
      26705671: 'La terapia de mano estructurada ofrece un manejo conservador eficaz sin los riesgos de las infiltraciones.',
      37904860: 'Respalda deslizamientos tendinosos, isométricos y carga radial/pulgar progresiva en lugar de estiramientos pasivos.',
      29048942: 'El protocolo Watson MDI centrado en el control escapular superó al fortalecimiento tradicional en WOSI, dolor y abducción.',
      27660660: 'Protocolo por etapas que prioriza rotación superior escapular y control humeral bajo antes de cargar por encima de la cabeza.',
      35650117: 'La carga pesada progresiva supera al cuidado de baja carga en hombros hipermóviles.',
      27582928: 'Propiocepción en cadena cerrada por hitos y control neuromuscular dinámico.',
      15330158: 'La rotación externa tumbado de lado con toalla maximiza infraespinoso/redondo menor con mínimo deltoides.',
      10569366: 'La flexión plus y los empujes de serrato logran la máxima activación del serrato anterior.',
      38432822: 'El agarre invertido con pesa rusa fuerza alta co-contracción de serrato anterior y manguito con cargas menores.',
      27440192: 'El ejercicio neuromuscular y de fuerza progresivo iguala a la meniscectomía artroscópica en dolor y función, logrando mayor fuerza del muslo.',
      22960783: 'El entrenamiento neuromuscular de alineación rodilla-sobre-pie junto con fuerza de cuádriceps, isquios y cadera mejora la estabilidad dinámica.',
      29385940: 'Recomienda deslizamientos tempranos de movilidad, activación de cuádriceps, carga progresiva en cadena abierta/cerrada y equilibrio según tolerancia.',
      31431274: 'Rehabilitación ligamentosa no quirúrgica por fases priorizando extensión completa, carga vigilando dolor/hinchazón y control monopodal.',
    },
  },
};

function t(lang, key, vars) {
  const dict = I18N[lang]?.ui || I18N.en.ui;
  let str = dict[key] ?? I18N.en.ui[key] ?? key;
  if (vars && typeof str === 'string') {
    for (const [k, v] of Object.entries(vars)) {
      str = str.replaceAll(`{${k}}`, String(v));
    }
  }
  return str;
}

function localizePhase(phaseObj, plan, phaseIdx, lang) {
  if (lang === 'en') return phaseObj;
  const tr = I18N[lang]?.phases?.[plan]?.[phaseIdx];
  return tr ? { ...phaseObj, ...tr } : phaseObj;
}

function localizeExercise(ex, plan, phaseIdx, side, lang) {
  const kindLabel = I18N[lang]?.kinds?.[ex.kind] || I18N.en.kinds[ex.kind] || ex.kind;
  if (lang === 'en') return { ...ex, kindLabel };
  const exMap = I18N[lang]?.exercises?.[plan];
  const tr = exMap?.[`${ex.id}@${phaseIdx}`] || exMap?.[ex.id];
  if (!tr) return { ...ex, kindLabel };
  const base = side === 'medial' && tr.medial ? { ...tr, ...tr.medial } : tr;
  let name = base.name || ex.name;
  let cues = base.cues || ex.cues;
  let variants = ex.variants;
  if (ex.variants && tr.variants) {
    variants = ex.variants.map(v => {
      const vTr = tr.variants[v.id];
      return vTr ? { ...v, label: vTr.label || v.label } : v;
    });
    const chosenTr = tr.variants[ex.variant];
    if (chosenTr) {
      if (chosenTr.name) name = chosenTr.name;
      if (chosenTr.cues) cues = chosenTr.cues;
    }
  }
  return { ...ex, kindLabel, name, cues, variants };
}

function localizeSource(source, lang) {
  if (lang === 'en') return source;
  const summary = I18N[lang]?.sources?.[source.pmid];
  return summary ? { ...source, summary } : source;
}

function getReportLocale(lang, plan) {
  const L = I18N[lang] || I18N.en;
  const pUi = L.plans[plan] || L.plans.elbow;
  return {
    lang: SUPPORTED_LOCALES.includes(lang) ? lang : 'en',
    planTitle: pUi.navLabel,
    report: L.report,
    lights: L.lights.labels,
    outcomes: L.outcomes,
    phases: L.phases?.[plan] || null,
    sources: L.sources || null,
  };
}

if (typeof module !== 'undefined') {
  module.exports = {
    SUPPORTED_LOCALES,
    detectLocale,
    I18N,
    t,
    localizePhase,
    localizeExercise,
    localizeSource,
    getReportLocale,
  };
}
