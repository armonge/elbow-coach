// Rehab rules: phases, daily load, progression. No DOM here so test.js can run it in Node.

const GAMES_TO_WIN_SET = 6;

// Credits for img/ files (title, author, source, license). All are resized images of the originals.
// AI pictures have no source page or license, so the caption shows them without links.
const BRUCE_BLAUS = { by: 'BruceBlaus', byUrl: 'https://commons.wikimedia.org/wiki/User:BruceBlaus', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };
const IMAGES = {
  'extensor-stretch.jpg': { ...BRUCE_BLAUS, title: 'Exercise Wrist Extensor Stretch', src: 'https://commons.wikimedia.org/wiki/File:Exercise_Wrist_Extensor_Stretch.png', arm: 'left' },
  'flexor-stretch.jpg': { ...BRUCE_BLAUS, title: 'Exercise Wrist Flexor Stretch', src: 'https://commons.wikimedia.org/wiki/File:Exercise_Wrist_Flexor_Stretch.png', arm: 'right' },
  'wrist-curls.jpg': { ...BRUCE_BLAUS, title: 'Exercise Wrist Curls', src: 'https://commons.wikimedia.org/wiki/File:Exercise_Wrist_Curls.png', arm: 'right' },
  'forearm-rotation-db.jpg': { title: 'Forearm Rotation', by: 'Google Gemini (AI-generated)', arm: 'right' },
  'forearm-rotation-pan.jpg': { title: 'Forearm Rotation (Cast-Iron Pan)', by: 'Google Gemini (AI-generated)', arm: 'right' },
  'finger-extensions.jpg': { ...BRUCE_BLAUS, title: 'Exercise Finger Extensions', src: 'https://commons.wikimedia.org/wiki/File:Exercise_Finger_Extensions.png', arm: 'right' },
  'wrist-extension.jpg': { title: 'Wrist Extension', by: 'Google Gemini (AI-generated)', arm: 'left' },
  'firm-grip-straight.jpg': { title: 'Firm Grip, Elbow Straight', by: 'Google Gemini (AI-generated)', arm: 'left' },
  'firm-grip-straight-gripper.jpg': { title: 'Firm Grip, Elbow Straight (Hand Gripper)', by: 'Google Gemini (AI-generated)', arm: 'right' },
  'firm-grip-straight-hang.jpg': { title: 'Firm Grip, Elbow Straight (Jug Hang)', by: 'Google Gemini (AI-generated)', arm: 'both' },
  'isometric-extension.jpg': { title: 'Isometric Wrist Extension', by: 'Google Gemini (AI-generated)', arm: 'right' },
  'isometric-flexion.jpg': { title: 'Isometric Wrist Flexion', by: 'Google Gemini (AI-generated)', arm: 'right' },
  'firm-grip.jpg': { title: 'Firm Grip', by: 'Google Gemini (AI-generated)', arm: 'left' },
  'firm-grip-ball.jpg': { title: 'Firm Grip (Firm Ball)', by: 'Google Gemini (AI-generated)', arm: 'left' },
  'gentle-grip.jpg': { title: 'Gentle Grip', by: 'Google Gemini (AI-generated)', arm: 'left' },
  'gentle-grip-towel.jpg': { title: 'Gentle Grip (Rolled Towel)', by: 'Google Gemini (AI-generated)', arm: 'left' },
  'pinch-book.jpg': { title: 'Pinch Hold', by: 'Google Gemini (AI-generated)', arm: 'left' },
  'band-row.jpg': { title: 'Band Row', by: 'Google Gemini (AI-generated)', arm: 'both' },
  'thumb-glides.jpg': { title: 'Gentle Thumb Glides', by: 'Google Gemini (AI-generated)', arm: 'right' },
  'isometric-thumb-extension.jpg': { title: 'Isometric Thumb Extension', by: 'Google Gemini (AI-generated)', arm: 'right' },
  'isometric-radial-lift.jpg': { title: 'Isometric Wrist Radial Lift', by: 'Google Gemini (AI-generated)', arm: 'right' },
  'isometric-thumb-abduction.jpg': { title: 'Isometric Thumb Abduction', by: 'Google Gemini (AI-generated)', arm: 'left' },
  'radial-lift.jpg': { title: 'Wrist Radial Lift', by: 'Google Gemini (AI-generated)', arm: 'left' },
  'radial-lift-bottle.jpg': { title: 'Wrist Radial Lift (Water Bottle)', by: 'Google Gemini (AI-generated)', arm: 'left' },
  'banded-thumb-lift.jpg': { title: 'Banded Thumb Lift', by: 'Google Gemini (AI-generated)', arm: 'left' },
  'shoulder-scapular-set.mp4': { title: 'Scapular Setting', by: 'Google Gemini (AI-generated)', arm: 'both' },
  'shoulder-iso-er.jpg': { title: 'Wall Isometric External Rotation', by: 'Google Gemini (AI-generated)', arm: 'left' },
  'shoulder-wall-slide.jpg': { title: 'Short-Band Wall Slides', by: 'Google Gemini (AI-generated)', arm: 'both' },
  'shoulder-band-er.jpg': { title: 'Banded External Rotation', by: 'Google Gemini (AI-generated)', arm: 'left' },
  'shoulder-sidelying-er.jpg': { title: 'Side-Lying External Rotation', by: 'Google Gemini (AI-generated)', arm: 'left' },
  'shoulder-serratus-punch.mp4': { title: 'Supine Serratus Punch', by: 'Google Gemini (AI-generated)', arm: 'left' },
  'shoulder-prone-abduction.jpg': { title: 'Prone Horizontal Abduction', by: 'Google Gemini (AI-generated)', arm: 'right' },
  'shoulder-pushup-plus.mp4': { title: 'Wall Push-Up Plus', by: 'Google Gemini (AI-generated)', arm: 'both' },
  'shoulder-wall-ball.jpg': { title: 'Wall Ball Circles', by: 'Google Gemini (AI-generated)', arm: 'right' },
  'shoulder-scaption.jpg': { title: 'Seated Scaption Raise', by: 'Google Gemini (AI-generated)', arm: 'both' },
  'shoulder-bottoms-up-kb.jpg': { title: 'Bottoms-Up Kettlebell Hold', by: 'Google Gemini (AI-generated)', arm: 'right' },
  'shoulder-prone-er-90.jpg': { title: 'Prone 90° External Rotation', by: 'Google Gemini (AI-generated)', arm: 'right' },
  'shoulder-elevated-band-er.jpg': { title: 'Elevated Banded External Rotation', by: 'Google Gemini (AI-generated)', arm: 'right' },
  'knee-heel-slides.jpg': { title: 'Gentle Heel Slides', by: 'Google Gemini (AI-generated)', arm: 'right' },
  'knee-glute-bridge.jpg': { title: 'Double-Leg Glute Bridge', by: 'Google Gemini (AI-generated)', arm: 'both' },
  'knee-wall-sit.jpg': { title: 'Shallow Wall Sit', by: 'Google Gemini (AI-generated)', arm: 'both' },
  'knee-clamshell.jpg': { title: 'Side-Lying Clamshell', by: 'Google Gemini (AI-generated)', arm: 'left' },
  'knee-hamstring-curl.jpg': { title: 'Standing Hamstring Curl', by: 'Google Gemini (AI-generated)', arm: 'right' },
  'knee-hamstring-curl-band.jpg': { title: 'Banded Standing Hamstring Curl', by: 'Google Gemini (AI-generated)', arm: 'right' },
  'knee-step-up.jpg': { title: 'Controlled Low Step-Up', by: 'Google Gemini (AI-generated)', arm: 'right' },
  'knee-step-down.jpg': { title: 'Controlled Lateral Step-Down', by: 'Google Gemini (AI-generated)', arm: 'right' },
  'knee-split-squat.jpg': { title: 'Controlled Split Squat', by: 'Google Gemini (AI-generated)', arm: 'right' },
  'knee-hamstring-bridge.jpg': { title: 'Long-Lever Hamstring Bridge', by: 'Google Gemini (AI-generated)', arm: 'both' },
  'knee-quad-set.jpg': { ...BRUCE_BLAUS, title: 'Exercise Quad Set', src: 'https://commons.wikimedia.org/wiki/File:Exercise_Quad_Set.png', arm: 'both' },
  'knee-slr.jpg': { ...BRUCE_BLAUS, title: 'Exercise Straight Leg Raises', src: 'https://commons.wikimedia.org/wiki/File:Exercise_Straight_Leg_Raises.png', arm: 'right' },
  'knee-tke-bolster.jpg': { ...BRUCE_BLAUS, title: 'Exercise Terminal Knee Extension', src: 'https://commons.wikimedia.org/wiki/File:Exercise_Terminal_Knee_Extension.png', arm: 'right' },
  'knee-single-leg-balance.jpg': { ...BRUCE_BLAUS, title: 'Exercise Stork Stand', src: 'https://commons.wikimedia.org/wiki/File:Exercise_Stork_Stand.png', arm: 'left' },
  'knee-chair-squat.jpg': { ...BRUCE_BLAUS, title: 'Exercise Chair Squat', src: 'https://commons.wikimedia.org/wiki/File:Exercise_Chair_Squat.png', arm: 'both' },
  'knee-calf-raise.jpg': { ...BRUCE_BLAUS, title: 'Exercise Heel Raise Two Legs', src: 'https://commons.wikimedia.org/wiki/File:Exercise_Heel_Raise_Two_Legs.png', arm: 'both' },
};

const PAIN_OK = 'Pain up to 3/10 is OK';

// img: file in img/, credited from IMAGES. Medial overrides it (the BruceBlaus curl picture is palm up, so it's medial only).
// move: true = a 'hold' exercise where you keep moving (timer says Move, dose has no 'hold').
// mode: 'hold' = isometric seconds, 'tempo' = reps at [up, down] seconds, 'time' = minutes of activity
const PHASES = [
  {
    name: 'Acute Phase',
    short: 'Acute',
    goal: 'Calm the tendon. Isometrics load it gently without movement. The benefit builds over weeks.',
    exercises: [
      {
        id: 'wrist-stretch',
        kind: 'Stretch',
        name: 'Wrist extensor stretch',
        img: 'extensor-stretch.jpg',
        mode: 'hold',
        sets: 3,
        secs: 30,
        cues: ['Arm straight, palm down', 'Gently bend the wrist down with the other hand', 'Mild pull only, never sharp pain'],
        medial: {
          name: 'Wrist flexor stretch',
          img: 'flexor-stretch.jpg',
          cues: ['Arm straight in front, fingers up, palm facing away', 'Gently pull the fingers back toward you with the other hand', 'Mild pull only, never sharp pain'],
        },
      },
      {
        id: 'isometric-wrist',
        kind: 'Strength',
        name: 'Isometric wrist extension',
        img: 'isometric-extension.jpg',
        mode: 'hold',
        sets: 5,
        secs: 45,
        cues: ['Forearm on a table, palm down, wrist off the edge', 'Push the back of the hand up into your other hand', 'Start light, about 30–40% effort, no movement', PAIN_OK],
        medial: {
          name: 'Isometric wrist flexion',
          img: 'isometric-flexion.jpg',
          cues: ['Forearm on a table, palm up, wrist off the edge', 'Push the palm up into your other hand', 'Start light, about 30–40% effort, no movement', PAIN_OK],
        },
      },
      {
        id: 'gentle-grip',
        kind: 'Activity',
        name: 'Gentle grip, elbow bent',
        mode: 'hold',
        sets: 3,
        secs: 20,
        variants: [
          { id: 'ball', label: 'Soft ball', img: 'gentle-grip.jpg', cues: ['Squeeze a soft ball, elbow bent at 90°', 'Light effort, about 30%', PAIN_OK] },
          { id: 'towel', label: 'Rolled towel', img: 'gentle-grip-towel.jpg', cues: ['Squeeze a rolled towel, elbow bent at 90°', 'Light effort, about 30%', PAIN_OK] },
        ],
      },
    ],
  },
  {
    name: 'Early Rehab',
    short: 'Early',
    goal: 'Start loading the tendon with slow eccentrics.',
    exercises: [
      {
        id: 'wrist-stretch',
        kind: 'Stretch',
        name: 'Wrist extensor stretch',
        img: 'extensor-stretch.jpg',
        mode: 'hold',
        sets: 3,
        secs: 30,
        cues: ['Arm straight, palm down', 'Gently bend the wrist down', 'Mild pull only'],
        medial: {
          name: 'Wrist flexor stretch',
          img: 'flexor-stretch.jpg',
          cues: ['Arm straight in front, fingers up, palm facing away', 'Gently pull the fingers back toward you with the other hand', 'Mild pull only'],
        },
      },
      {
        id: 'eccentric-wrist',
        kind: 'Strength',
        name: 'Eccentric wrist extension (1–2 kg)',
        img: 'wrist-extension.jpg',
        mode: 'tempo',
        sets: 3,
        reps: 15,
        tempo: [1, 4],
        trackLoad: true,
        cues: ['Forearm supported, palm down', 'Use the other hand to lift the weight up', 'Lower slowly over 4 seconds', PAIN_OK],
        medial: {
          name: 'Eccentric wrist flexion (1–2 kg)',
          img: 'wrist-curls.jpg',
          cues: ['Forearm supported, palm up', 'Use the other hand to curl the weight up', 'Lower slowly over 4 seconds', PAIN_OK],
        },
      },
      {
        id: 'finger-extension',
        kind: 'Activity',
        name: 'Finger extension with a rubber band',
        img: 'finger-extensions.jpg',
        mode: 'tempo',
        sets: 2,
        reps: 15,
        tempo: [1, 2],
        cues: ['Loop a rubber band around the fingertips and thumb', 'Spread the fingers open, then let them close slowly', 'Slow and controlled'],
      },
    ],
  },
  {
    name: 'Conditioning',
    short: 'Build',
    goal: 'Add the Tyler twist, shoulder work and easy activity.',
    exercises: [
      {
        id: 'wrist-stretch-straight',
        kind: 'Stretch',
        name: 'Extensor stretch, elbow straight',
        img: 'extensor-stretch.jpg',
        mode: 'hold',
        sets: 3,
        secs: 30,
        cues: ['Make a fist, palm down, arm straight', 'Bend the wrist down and toward the pinky', 'Mild pull only'],
        medial: {
          name: 'Flexor stretch, elbow straight',
          img: 'flexor-stretch.jpg',
          cues: ['Arm straight in front, fingers up, palm facing away', 'Gently pull the fingers back toward you with the other hand', 'Mild pull only'],
        },
      },
      {
        id: 'tyler-twist',
        kind: 'Strength',
        name: 'Tyler twist (resistance bar)',
        mode: 'tempo',
        sets: 3,
        reps: 15,
        tempo: [1, 4],
        trackLoad: true,
        cues: [
          'Hold the bar upright in the sore hand, wrist bent fully back',
          'Grab the top end with the good hand, palm facing away',
          'Twist the top with the good hand while the sore wrist stays bent back',
          'Hold the twist and bring both arms out in front, elbows straight',
          'Let the sore wrist slowly untwist over 4 seconds',
          'Release and reset with the good hand',
        ],
        medial: {
          name: 'Reverse Tyler twist (resistance bar)',
          cues: [
            'Hold one end of the bar in the sore hand, wrist curled in fully',
            'Grab the other end with the good hand',
            'Curl the good wrist to twist the bar while the sore wrist stays curled',
            'Keep the twist and bring both arms out in front, elbows straight',
            'Let the sore wrist slowly uncurl over 4 seconds',
            'Release and reset with the good hand',
          ],
        },
      },
      {
        id: 'band-row',
        kind: 'Shoulder',
        name: 'Band row',
        img: 'band-row.jpg',
        mode: 'tempo',
        sets: 2,
        reps: 15,
        tempo: [2, 2],
        trackLoad: true,
        cues: ['Light band anchored at chest height', 'Loose grip, or loop the band around the wrist', 'Pull the elbow back past your side and squeeze the shoulder blades', 'Return slowly'],
      },
      {
        id: 'sport-50',
        kind: 'Activity',
        name: 'Your sport or task at 50%',
        mode: 'time',
        sets: 1,
        mins: 10,
        cues: [
          'Easy version only, e.g. big holds, light tools, short rallies',
          'Climbing: easy problems on jugs only, no crimps, pockets or dynos',
          'Loose grip, relax between efforts',
          'Stop at the first twinge',
        ],
      },
    ],
  },
  {
    name: 'Strength',
    short: 'Strength',
    goal: 'Heavy slow resistance builds tendon capacity.',
    exercises: [
      {
        id: 'wrist-stretch-straight',
        kind: 'Stretch',
        name: 'Extensor stretch, elbow straight',
        img: 'extensor-stretch.jpg',
        mode: 'hold',
        sets: 3,
        secs: 30,
        cues: ['Fist, palm down, arm straight', 'Bend the wrist down', 'Mild pull only'],
        medial: {
          name: 'Flexor stretch, elbow straight',
          img: 'flexor-stretch.jpg',
          cues: ['Arm straight in front, fingers up, palm facing away', 'Gently pull the fingers back toward you with the other hand', 'Mild pull only'],
        },
      },
      {
        id: 'hsr-wrist',
        kind: 'Strength',
        name: 'Heavy slow wrist extension',
        img: 'wrist-extension.jpg',
        mode: 'tempo',
        sets: 3,
        reps: 8,
        tempo: [3, 3],
        trackLoad: true,
        cues: ['Pick a weight where 8 reps is hard', '3 seconds up, 3 seconds down', 'Raise the weight when 8 feels easy'],
        medial: {
          name: 'Heavy slow wrist flexion',
          img: 'wrist-curls.jpg',
          cues: ['Forearm supported, palm up', 'Pick a weight where 8 reps is hard', '3 seconds up, 3 seconds down', 'Raise the weight when 8 feels easy'],
        },
      },
      {
        id: 'firm-grip',
        kind: 'Strength',
        name: 'Firm grip, elbow bent',
        mode: 'hold',
        sets: 3,
        secs: 10,
        trackLoad: true,
        variants: [
          { id: 'gripper', label: 'Hand gripper', img: 'firm-grip.jpg', cues: ['Squeeze a hand gripper, elbow bent at 90°', 'Medium effort, about 60%', PAIN_OK] },
          { id: 'ball', label: 'Firm ball', img: 'firm-grip-ball.jpg', cues: ['Squeeze a firm ball, elbow bent at 90°', 'Medium effort, about 60%', PAIN_OK] },
        ],
      },
      {
        id: 'band-row',
        kind: 'Shoulder',
        name: 'Band row',
        img: 'band-row.jpg',
        mode: 'tempo',
        sets: 3,
        reps: 12,
        tempo: [2, 2],
        trackLoad: true,
        cues: ['Light band anchored at chest height', 'Loose grip, or loop the band around the wrist', 'Pull the elbow back past your side and squeeze the shoulder blades', 'Return slowly'],
      },
      {
        id: 'sport-70',
        kind: 'Activity',
        name: 'Your sport or task at 70%',
        mode: 'time',
        sets: 1,
        mins: 20,
        cues: [
          'Skip your hardest moves for now (small crimps, heavy lifts, slices)',
          'Climbing: moderate problems, small holds open-handed, still no full crimps or campusing',
          'Check your grip pressure every few minutes',
          'Stop at the first sharp pain',
        ],
      },
    ],
  },
  {
    name: 'Sport-Proofing',
    short: 'Sport',
    goal: 'Return to full activity and keep the tendon strong.',
    exercises: [
      {
        id: 'wrist-stretch-straight',
        kind: 'Stretch',
        name: 'Extensor stretch, elbow straight',
        img: 'extensor-stretch.jpg',
        mode: 'hold',
        sets: 2,
        secs: 30,
        cues: ['Fist, palm down, arm straight', 'Bend the wrist down', 'Mild pull only'],
        medial: {
          name: 'Flexor stretch, elbow straight',
          img: 'flexor-stretch.jpg',
          cues: ['Arm straight in front, fingers up, palm facing away', 'Gently pull the fingers back toward you with the other hand', 'Mild pull only'],
        },
      },
      {
        id: 'forearm-rotation',
        kind: 'Strength',
        name: 'Forearm rotation',
        mode: 'tempo',
        sets: 3,
        reps: 10,
        tempo: [3, 3],
        trackLoad: true,
        variants: [
          {
            id: 'dumbbell',
            label: 'Dumbbell',
            name: 'Forearm rotation (dumbbell)',
            img: 'forearm-rotation-db.jpg',
            cues: [
              'Forearm on a table or elbow at 90° by your side. Hold a 1–3 kg dumbbell at one end',
              'Rotate palm up, then palm down slowly',
              'To make it easier, hold the dumbbell closer to the middle',
            ],
          },
          {
            id: 'pan',
            label: 'Cast-iron pan',
            name: 'Forearm rotation (cast-iron pan)',
            img: 'forearm-rotation-pan.jpg',
            cues: [
              'Forearm on a table or elbow at 90° by your side. Hold a cast-iron pan by the handle',
              'Rotate palm up, then palm down slowly',
              'Slide your hand closer to the pan to make it easier, or toward the end of the handle to make it harder',
            ],
          },
        ],
      },
      {
        id: 'hsr-wrist',
        kind: 'Strength',
        name: 'Heavy slow wrist extension',
        img: 'wrist-extension.jpg',
        mode: 'tempo',
        sets: 2,
        reps: 8,
        tempo: [3, 3],
        trackLoad: true,
        cues: ['Pick a weight where 8 reps is hard', '3 seconds up, 3 seconds down', 'Continue this 2–3 times a week after rehab'],
        medial: {
          name: 'Heavy slow wrist flexion',
          img: 'wrist-curls.jpg',
          cues: ['Forearm supported, palm up', 'Pick a weight where 8 reps is hard', '3 seconds up, 3 seconds down', 'Continue this 2–3 times a week after rehab'],
        },
      },
      {
        id: 'firm-grip-straight',
        kind: 'Strength',
        name: 'Firm grip, elbow straight',
        mode: 'hold',
        sets: 3,
        secs: 10,
        trackLoad: true,
        variants: [
          { id: 'ball', label: 'Firm ball', img: 'firm-grip-straight.jpg', cues: ['Arm straight out in front, palm down', 'Squeeze a firm ball, about 60–70% effort', PAIN_OK] },
          {
            id: 'gripper',
            label: 'Hand gripper',
            img: 'firm-grip-straight-gripper.jpg',
            cues: ['Arm straight out in front, palm down', 'Squeeze a hand gripper, about 60–70% effort', PAIN_OK],
          },
          {
            id: 'jug-hang',
            label: 'Jug hang',
            img: 'firm-grip-straight-hang.jpg',
            cues: ['Hang from big climbing jugs, arms straight', 'Keep feet on the floor taking some weight (about 60–70% effort)', PAIN_OK],
          },
        ],
      },
      {
        id: 'band-row',
        kind: 'Shoulder',
        name: 'Band row',
        img: 'band-row.jpg',
        mode: 'tempo',
        sets: 3,
        reps: 12,
        tempo: [2, 2],
        trackLoad: true,
        cues: ['Light band anchored at chest height', 'Loose grip, or loop the band around the wrist', 'Pull the elbow back past your side and squeeze the shoulder blades', 'Return slowly'],
      },
      {
        id: 'sport-full',
        kind: 'Activity',
        name: 'Full sport or work session',
        mode: 'time',
        sets: 1,
        mins: 30,
        cues: ['Start with 5–10 minutes at an easy level', 'Build to full intensity over the session', 'Keep doing strength work 2–3 times a week'],
      },
    ],
  },
];

// De Quervain's tenosynovitis: irritation of the first dorsal compartment tendons (APL and EPB) on the thumb side of the wrist.
// Order: calm and glide (gentle glides + light isometrics), firmer isometrics and control, eccentric loading, strength and pinch, daily proofing.
// Evidence: multimodal care with splinting, activity modification and progressive tendon loading (Cavaleri et al. 2016, J Hand Ther;
// Challoumas et al. 2023, JAMA Netw Open). Isometric thumb extension dose (5x20 s daily, building from ~25% to ~60% effort) follows
// the randomized feasibility trial (McBain et al. 2023, Hand Therapy). Eccentric radial deviation and thumb loading rebuild tendon
// capacity once acute irritation settles (Rabin et al. 2015, JOSPT; Papa 2012).
// No passive Finkelstein stretching (tucking the thumb and bending toward the pinky compresses the irritated tendons in their tunnel).
// The first exercise is gentle active thumb glides, because red days and the glide break (/#stretch) use it.
const GLIDES = {
  id: 'thumb-glides',
  kind: 'Warm-up',
  name: 'Gentle thumb glides',
  img: 'thumb-glides.jpg',
  mode: 'hold',
  move: true,
  sets: 2,
  secs: 30,
  cues: [
    'Rest the forearm on a table, palm flat, wrist straight',
    'Slowly lift the thumb straight up off the table, pause a second, then lower it',
    'Next, turn the palm up and gently touch the thumb tip to each fingertip in turn',
    'Keep the wrist straight and stay in the pain-free range. Never pull the thumb into the palm while bending the wrist toward the pinky',
  ],
};
const THUMB_PHASES = [
  {
    name: 'Calm & Glide',
    short: 'Calm',
    goal: 'Ease stiffness and calm the tendons at the base of the thumb. Gentle glides keep them moving; light isometrics load them without friction. After a steroid shot, stick to Glide break only for the first 2 weeks.',
    exercises: [
      GLIDES,
      {
        id: 'iso-thumb-ext-light',
        kind: 'Strength',
        name: 'Isometric thumb extension (light)',
        img: 'isometric-thumb-extension.jpg',
        mode: 'hold',
        sets: 5,
        secs: 20,
        cues: [
          'Rest the forearm on a table, thumb pointing up, wrist straight',
          'Place two fingers of your other hand against the back of the thumb',
          'Gently push the thumb back into your fingers, with no movement',
          'Start light, about 25% effort. Keep the wrist straight',
          PAIN_OK,
        ],
      },
      {
        id: 'iso-radial-lift-light',
        kind: 'Strength',
        name: 'Isometric wrist radial lift (light)',
        img: 'isometric-radial-lift.jpg',
        mode: 'hold',
        sets: 3,
        secs: 20,
        cues: [
          'Forearm on a table, thumb pointing up, hand off the edge, wrist straight',
          'Place your other hand over the thumb side of the hand',
          'Gently push upward toward the ceiling into your other hand, no movement',
          'Light effort, about 25–30%. Keep the thumb relaxed',
          PAIN_OK,
        ],
      },
    ],
  },
  {
    name: 'Isometrics & Control',
    short: 'Hold',
    goal: 'Build steady load tolerance with firmer isometric holds and gentle band work.',
    exercises: [
      GLIDES,
      {
        id: 'iso-thumb-ext-firm',
        kind: 'Strength',
        name: 'Isometric thumb extension (firm)',
        img: 'isometric-thumb-extension.jpg',
        mode: 'hold',
        sets: 5,
        secs: 20,
        cues: [
          'Forearm on a table, thumb pointing up, wrist straight',
          'Push the back of the thumb into two fingers of your other hand, no movement',
          'Build to a firm effort, about 50–60%, as long as pain stays 3/10 or less',
          'Keep the wrist straight and the shoulder relaxed',
        ],
      },
      {
        id: 'iso-thumb-abduction',
        kind: 'Strength',
        name: 'Isometric thumb abduction',
        img: 'isometric-thumb-abduction.jpg',
        mode: 'hold',
        sets: 4,
        secs: 20,
        cues: [
          'Rest the hand palm up on a table, wrist straight',
          'Place your other hand over the thumb side of the thumb',
          'Push the thumb straight up toward the ceiling into your other hand, no movement',
          'Moderate effort, about 40–50%',
          PAIN_OK,
        ],
      },
      {
        id: 'thumb-band-spread',
        kind: 'Strength',
        name: 'Finger and thumb spread (rubber band)',
        img: 'finger-extensions.jpg',
        mode: 'tempo',
        sets: 2,
        reps: 12,
        tempo: [1, 3],
        trackLoad: true,
        cues: ['Loop a light rubber band around the fingertips and thumb, wrist straight', 'Spread the fingers and thumb open, then close slowly over 3 seconds', 'Keep the movement smooth', PAIN_OK],
      },
    ],
  },
  {
    name: 'Eccentric Loading',
    short: 'Load',
    goal: 'Load the thumb-side tendons as they lengthen slowly. Slow lowering builds tendon capacity.',
    exercises: [
      GLIDES,
      {
        id: 'eccentric-radial-lift',
        kind: 'Strength',
        name: 'Eccentric radial lift (0.5–1 kg)',
        mode: 'tempo',
        sets: 3,
        reps: 12,
        tempo: [1, 4],
        trackLoad: true,
        variants: [
          {
            id: 'dumbbell',
            label: 'Dumbbell',
            img: 'radial-lift.jpg',
            cues: [
              'Forearm on a table, thumb pointing up, hand off the edge',
              'Hold a light dumbbell (0.5–1 kg) in the middle',
              'Use your other hand to lift the thumb side up toward the ceiling',
              "Let go and lower slowly over 4 seconds, stopping at straight (don't drop all the way toward the pinky)",
              PAIN_OK,
            ],
          },
          {
            id: 'bottle',
            label: 'Water bottle',
            img: 'radial-lift-bottle.jpg',
            cues: [
              'Forearm on a table, thumb pointing up, hand off the edge',
              'Hold a small water bottle (0.5–1 L) in the middle',
              'Use your other hand to lift the thumb side up toward the ceiling',
              "Let go and lower slowly over 4 seconds, stopping at straight (don't drop all the way toward the pinky)",
              PAIN_OK,
            ],
          },
        ],
      },
      {
        id: 'eccentric-thumb-band',
        kind: 'Strength',
        name: 'Eccentric thumb lift with a band',
        img: 'banded-thumb-lift.jpg',
        mode: 'tempo',
        sets: 3,
        reps: 12,
        tempo: [1, 4],
        trackLoad: true,
        cues: [
          'Forearm on a table, palm up, wrist straight. Loop a light band around the thumb and hold the other end down on the table',
          'Lift the thumb up and away from the palm (or anchor the band under a book and help with your other hand)',
          'Resist the band as the thumb returns slowly over 4 seconds',
          PAIN_OK,
        ],
      },
      {
        id: 'gentle-grip',
        kind: 'Strength',
        name: 'Gentle grip, elbow bent',
        mode: 'hold',
        sets: 3,
        secs: 15,
        variants: [
          {
            id: 'ball',
            label: 'Soft ball',
            img: 'gentle-grip.jpg',
            cues: ['Squeeze a soft ball, elbow bent at 90°, wrist straight', 'Light effort, about 30%. Keep the wrist from tilting toward the pinky', PAIN_OK],
          },
          {
            id: 'towel',
            label: 'Rolled towel',
            img: 'gentle-grip-towel.jpg',
            cues: ['Squeeze a rolled towel, elbow bent at 90°, wrist straight', 'Light effort, about 30%. Keep the wrist from tilting toward the pinky', PAIN_OK],
          },
        ],
      },
    ],
  },
  {
    name: 'Strength',
    short: 'Strength',
    goal: 'Build full thumb, wrist and pinch strength with slow, controlled resistance.',
    exercises: [
      GLIDES,
      {
        id: 'slow-radial-lift',
        kind: 'Strength',
        name: 'Slow radial lift (1–2 kg)',
        img: 'radial-lift.jpg',
        mode: 'tempo',
        sets: 3,
        reps: 10,
        tempo: [3, 3],
        trackLoad: true,
        cues: [
          'Forearm on a table, thumb pointing up, hand off the edge',
          'Hold a light dumbbell (1–2 kg). Lift the thumb side up over 3 seconds, lower over 3 seconds',
          "Stay controlled near the bottom — don't drop sharply toward the pinky",
          'Raise the weight slightly when 10 reps feel easy',
        ],
      },
      {
        id: 'slow-thumb-spread',
        kind: 'Strength',
        name: 'Slow thumb spread (rubber band)',
        img: 'finger-extensions.jpg',
        mode: 'tempo',
        sets: 3,
        reps: 12,
        tempo: [2, 3],
        trackLoad: true,
        cues: ['Loop a thicker rubber band (or two bands) around the fingers and thumb', 'Open wide over 2 seconds, close slowly over 3 seconds', 'Keep the wrist straight'],
      },
      {
        id: 'pinch-book',
        kind: 'Strength',
        name: 'Pinch hold with a book',
        img: 'pinch-book.jpg',
        mode: 'hold',
        sets: 3,
        secs: 15,
        trackLoad: true,
        cues: [
          'Stand with the arm at your side. Pinch a light-to-medium book between the flat pad of the thumb and the fingers',
          'Keep the thumb tip slightly bent (not collapsed flat) and the wrist straight',
          'Start with a light book; use a heavier one as 15 seconds gets easy',
        ],
      },
      {
        id: 'slow-wrist-ext',
        kind: 'Strength',
        name: 'Slow wrist extension (1–2 kg)',
        img: 'wrist-extension.jpg',
        mode: 'tempo',
        sets: 3,
        reps: 10,
        tempo: [3, 3],
        trackLoad: true,
        cues: ['Forearm on a table, palm down, wrist off the edge', 'Lift the back of the hand over 3 seconds, lower over 3 seconds', 'Keep the grip relaxed, not clamped tight'],
      },
    ],
  },
  {
    name: 'Daily Proofing',
    short: 'Daily',
    goal: 'Rebuild endurance for everyday lifting, gripping and pinching, and keep the tendons strong.',
    exercises: [
      GLIDES,
      {
        id: 'radial-lift-long',
        kind: 'Strength',
        name: 'Slow radial lift, longer lever',
        img: 'radial-lift.jpg',
        mode: 'tempo',
        sets: 3,
        reps: 10,
        tempo: [3, 3],
        trackLoad: true,
        cues: [
          'Forearm on a table, thumb pointing up, hand off the edge',
          'Use a slightly heavier dumbbell held in the middle, or hold a lighter one closer to one end',
          '3 seconds up, 3 seconds down. Continue 2–3 times a week after you finish the plan',
        ],
      },
      {
        id: 'forearm-rotation',
        kind: 'Strength',
        name: 'Forearm rotation',
        mode: 'tempo',
        sets: 3,
        reps: 10,
        tempo: [3, 3],
        trackLoad: true,
        variants: [
          {
            id: 'dumbbell',
            label: 'Dumbbell',
            name: 'Forearm rotation (dumbbell)',
            img: 'forearm-rotation-db.jpg',
            cues: [
              'Forearm on a table or elbow at 90° by your side. Hold a light dumbbell (0.5–2 kg) at one end',
              'Rotate palm up, then palm down slowly',
              'To make it easier, hold the dumbbell closer to the middle',
            ],
          },
          {
            id: 'pan',
            label: 'Cast-iron pan',
            name: 'Forearm rotation (cast-iron pan)',
            img: 'forearm-rotation-pan.jpg',
            cues: [
              'Forearm on a table or elbow at 90° by your side. Hold a light frying or cast-iron pan by the handle',
              'Rotate palm up, then palm down slowly',
              'Slide your hand closer to the pan to make it easier, or toward the end of the handle to make it harder',
            ],
          },
        ],
      },
      {
        id: 'firm-grip',
        kind: 'Strength',
        name: 'Firm grip, elbow bent',
        mode: 'hold',
        sets: 3,
        secs: 10,
        trackLoad: true,
        variants: [
          {
            id: 'gripper',
            label: 'Hand gripper',
            img: 'firm-grip.jpg',
            cues: ['Squeeze a hand gripper, elbow bent at 90°, wrist straight', 'Medium effort, about 60%. Keep the wrist straight, not bent toward the pinky', PAIN_OK],
          },
          {
            id: 'ball',
            label: 'Firm ball',
            img: 'firm-grip-ball.jpg',
            cues: ['Squeeze a firm ball, elbow bent at 90°, wrist straight', 'Medium effort, about 60%. Keep the wrist straight, not bent toward the pinky', PAIN_OK],
          },
        ],
      },
      {
        id: 'daily-task-practice',
        kind: 'Activity',
        name: 'Everyday task practice',
        mode: 'time',
        sets: 1,
        mins: 15,
        cues: [
          'Practice the tasks that used to hurt — shaping dough, pouring a kettle, lifting or cooking — with straight wrists',
          'Press dough with flat palms or knuckles instead of pinching with the thumb, and lift heavy trays or peels with both hands, palms up',
          'Build back to full shifts in steps, take short shake-out breaks, and stop if you feel sharp pain at the base of the thumb',
        ],
      },
    ],
  },
];

// Glenohumeral multidirectional instability / shoulder laxity: prioritize scapular upward rotation and humeral head centration
// before mid-range cuff loading, closed-chain proprioception, and overhead proofing (Watson MDI protocol, Warby et al. 2018;
// Shoulder-MOBILEX RCT, Liaghat et al. 2022; Derby Programme, Bateman et al. 2015). Avoid passive capsule stretching.
// The first exercise is gentle scapular setting (used by red days and the control break /#stretch).
const SCAPULAR_SETTING = {
  id: 'scapular-setting',
  kind: 'Control',
  name: 'Scapular setting & upward shrug',
  img: 'shoulder-scapular-set.mp4',
  mode: 'hold',
  move: true,
  sets: 2,
  secs: 30,
  cues: [
    'Stand tall, arms resting 20–30° forward of your sides (scapular plane), empty hands or 1 kg dumbbells',
    'Gently glide the shoulder blades slightly up and back to center the joint — never let the shoulder droop or pop out',
    'Hold 3 seconds, lower slowly, repeat for 30 seconds. No capsule stretching',
  ],
};

const SHOULDER_PHASES = [
  {
    name: 'Control & Isometrics',
    short: 'Control',
    goal: 'Restore scapular upward rotation and humeral head centration in low elevation without stretching the lax capsule.',
    exercises: [
      SCAPULAR_SETTING,
      {
        id: 'isometric-shoulder-er',
        kind: 'Strength',
        name: 'Wall isometric external rotation',
        img: 'shoulder-iso-er.jpg',
        mode: 'hold',
        sets: 5,
        secs: 30,
        cues: [
          'Stand sideways next to a wall or doorframe, elbow bent 90° with a rolled towel tucked between elbow and ribs',
          'Set your shoulder blade gently back and slightly up first, then press the back of the wrist outward into the wall',
          'Use 30–40% effort with zero joint movement; stop if you feel slipping or catching',
          PAIN_OK,
        ],
      },
      {
        id: 'band-wall-slide',
        kind: 'Control',
        name: 'Short-band wall slides (low range)',
        img: 'shoulder-wall-slide.jpg',
        mode: 'tempo',
        sets: 3,
        reps: 10,
        tempo: [3, 3],
        trackLoad: true,
        cues: [
          'Loop a short resistance band around both wrists and place forearms vertically on a wall',
          'Press gently outward into the band, then slide forearms up to ~60–80° (stay below shoulder pain or slipping)',
          '3 seconds up, 3 seconds down while keeping the ribs down and shoulder blades gliding smoothly',
        ],
      },
    ],
  },
  {
    name: 'Mid-Range Strength',
    short: 'Mid-Range',
    goal: 'Build rotator cuff and scapular stabilizer strength in neutral and mid-range positions.',
    exercises: [
      SCAPULAR_SETTING,
      {
        id: 'shoulder-er',
        kind: 'Strength',
        name: 'External rotation (neutral)',
        mode: 'tempo',
        sets: 3,
        reps: 10,
        tempo: [3, 3],
        trackLoad: true,
        variants: [
          {
            id: 'band',
            label: 'Long band',
            name: 'Banded external rotation',
            img: 'shoulder-band-er.jpg',
            cues: [
              'Anchor a long resistance band at elbow height and tuck a rolled towel between elbow and ribs',
              'Set your shoulder blade first, then rotate the forearm outward over 3 seconds and return over 3 seconds',
              'Keep the wrist straight and avoid leaning away; step further out to progress load',
            ],
          },
          {
            id: 'dumbbell',
            label: 'Dumbbell (side-lying)',
            name: 'Side-lying external rotation',
            img: 'shoulder-sidelying-er.jpg',
            cues: [
              'Lie on your non-working side with a rolled towel under the top elbow (bent 90°), holding 1 kg (or 2–4 kg as you progress)',
              'Rotate the forearm smoothly toward the ceiling over 3 seconds and lower over 3 seconds',
              'Stop before the top of the shoulder rolls backward',
            ],
          },
        ],
      },
      {
        id: 'supine-serratus-punch',
        kind: 'Strength',
        name: 'Supine serratus punch (1 kg → 6–8 kg KB)',
        img: 'shoulder-serratus-punch.mp4',
        mode: 'tempo',
        sets: 3,
        reps: 10,
        tempo: [3, 3],
        trackLoad: true,
        cues: [
          'Lie on your back with knees bent, arm straight up toward the ceiling holding a 1 kg dumbbell or 6–8 kg kettlebell',
          'Keep the elbow locked straight and push the shoulder blade gently off the floor toward the ceiling (3 s up, 3 s down)',
          'Control the return so the shoulder settles back solidly without clunking',
        ],
      },
      {
        id: 'shoulder-band-row',
        kind: 'Strength',
        name: 'Band row (scapular plane)',
        img: 'band-row.jpg',
        mode: 'tempo',
        sets: 3,
        reps: 10,
        tempo: [3, 3],
        trackLoad: true,
        cues: [
          "Anchor a long resistance band at chest height and pull elbows back to torso level (don't yank past your ribs)",
          'Lead with the shoulder blades, keep shoulders away from your ears, 3 seconds pull / 3 seconds return',
          'Step back or use a heavier band as 10 reps feel easy',
        ],
      },
      {
        id: 'prone-horiz-abduction',
        kind: 'Strength',
        name: 'Prone horizontal abduction (1 kg / band)',
        img: 'shoulder-prone-abduction.jpg',
        mode: 'tempo',
        sets: 3,
        reps: 10,
        tempo: [3, 3],
        trackLoad: true,
        cues: [
          'Lie face-down on a bench or bed edge (or hinge forward with a light band), thumb pointing up',
          'Lift the straight arm out to the side to shoulder height over 3 seconds, lower over 3 seconds',
          'Keep the movement smooth — no shrugging or letting the shoulder drop forward at the bottom',
        ],
      },
    ],
  },
  {
    name: 'Closed-Chain & Stability',
    short: 'Stability',
    goal: 'Train joint position sense, closed-chain protraction, and reactive rotator cuff co-contraction.',
    exercises: [
      SCAPULAR_SETTING,
      {
        id: 'closed-chain-stability',
        kind: 'Stability',
        name: 'Wall push-up plus',
        mode: 'tempo',
        sets: 3,
        reps: 10,
        tempo: [3, 3],
        trackLoad: true,
        variants: [
          {
            id: 'wall',
            label: 'Wall push-up plus',
            name: 'Wall / incline push-up plus',
            img: 'shoulder-pushup-plus.mp4',
            cues: [
              'Hands on a wall (or sturdy counter/table to progress) at shoulder height, elbows straight',
              'Let shoulder blades glide gently together, then push the upper back away from the wall for a full protraction',
              'Keep the neck long and elbows softly unlocked — never let the shoulder sag',
            ],
          },
          {
            id: 'ball',
            label: 'Wall ball circles',
            name: 'Wall ball circles (mini ball)',
            img: 'shoulder-wall-ball.jpg',
            mode: 'hold',
            move: true,
            sets: 3,
            secs: 30,
            cues: [
              'Press a small 20–25 cm Pilates/stability ball gently against a wall with a straight arm at shoulder height',
              'Draw small, controlled circles or letters for 30 seconds while keeping the shoulder blade set',
              'Switch directions halfway through; keep pressure steady and smooth',
            ],
          },
        ],
      },
      {
        id: 'seated-scaption',
        kind: 'Strength',
        name: 'Seated scaption to 90° (1 kg / band)',
        img: 'shoulder-scaption.jpg',
        mode: 'tempo',
        sets: 3,
        reps: 10,
        tempo: [3, 3],
        trackLoad: true,
        cues: [
          'Sit tall holding 1 kg dumbbells (or standing on a long band), thumbs pointing up',
          'Raise arms to 90° angled 30° forward of your sides (scapular plane) over 3 seconds, lower over 3 seconds',
          'Set the shoulder blade slightly up and back before lifting; stop at 90° if overhead still feels unstable',
        ],
      },
      {
        id: 'bottoms-up-kb-hold',
        kind: 'Stability',
        name: 'Bottoms-up kettlebell hold (6–8 kg KB)',
        img: 'shoulder-bottoms-up-kb.jpg',
        mode: 'hold',
        sets: 3,
        secs: 30,
        trackLoad: true,
        cues: [
          'Hold a 6 kg (then 8 kg) kettlebell upside-down with a firm crush grip, elbow bent 90° slightly forward of your ribs',
          'Keep wrist neutral, ribs stacked, and shoulder packed down-and-centered while balancing the bell',
          'Once 30 s feels rock-solid, march slowly in place to add perturbation',
        ],
      },
      {
        id: 'elevated-band-er',
        kind: 'Strength',
        name: 'Elevated banded external rotation (45–90°)',
        img: 'shoulder-elevated-band-er.jpg',
        mode: 'tempo',
        sets: 3,
        reps: 10,
        tempo: [3, 3],
        trackLoad: true,
        cues: [
          'Anchor a long band at chest height and raise the elbow to 45° (progressing toward 90°) in the scapular plane',
          'Rotate the forearm up toward vertical over 3 seconds, lower slowly over 3 seconds',
          'Stop immediately if you feel anterior apprehension or slipping — lower the elbow angle and rebuild control',
        ],
      },
    ],
  },
  {
    name: 'Overhead Proofing',
    short: 'Overhead',
    goal: 'Build heavy-load dynamic stiffness (8–10RM) and carry stability through full overhead range.',
    exercises: [
      SCAPULAR_SETTING,
      {
        id: 'prone-er-90',
        kind: 'Strength',
        name: 'Prone or banded 90° external rotation',
        img: 'shoulder-prone-er-90.jpg',
        mode: 'tempo',
        sets: 3,
        reps: 8,
        tempo: [3, 3],
        trackLoad: true,
        cues: [
          'Lie face-down with upper arm supported at 90° abduction (or use a long band), holding 1–4 kg or challenging band tension',
          'Rotate forearm up toward horizontal over 3 seconds, lower over 3 seconds (target 8–10RM effort)',
          'Keep the shoulder centered in the socket — no forward tipping',
        ],
      },
      {
        id: 'bottoms-up-kb-carry',
        kind: 'Stability',
        name: 'Bottoms-up KB carry / press (6–8 kg → 12 kg)',
        img: 'shoulder-bottoms-up-kb.jpg',
        mode: 'hold',
        move: true,
        sets: 3,
        secs: 30,
        trackLoad: true,
        cues: [
          'Walk slowly for 30 seconds holding a 6–8 kg kettlebell bottoms-up at 90° (or press slowly overhead if completely pain-free)',
          'Progress to a 12 kg racked or overhead carry only once 8 kg bottoms-up feels effortless',
          'Keep the trunk braced and shoulder blade actively upwardly rotated',
        ],
      },
      {
        id: 'full-scaption',
        kind: 'Strength',
        name: 'Progressive scaption raise (heavy 8–10RM)',
        img: 'shoulder-scaption.jpg',
        mode: 'tempo',
        sets: 3,
        reps: 8,
        tempo: [3, 3],
        trackLoad: true,
        cues: [
          'Raise in the scapular plane (30° forward) above 90° as tolerated with dumbbell or long band',
          '3 seconds up, 3 seconds down. Maintain 2–3×/week after completing the plan to keep dynamic stability',
        ],
      },
      {
        id: 'shoulder-daily-proofing',
        kind: 'Activity',
        name: 'Everyday movement proofing',
        mode: 'time',
        sets: 1,
        mins: 10,
        cues: [
          'Practice reaching overhead, carrying groceries, and pulling doors while actively setting the shoulder blade first',
          "Avoid voluntarily subluxing or 'popping' the shoulder in and out of position",
          'Keep 2–3 strength sessions per week long-term — lax ligaments rely on active muscle support',
        ],
      },
    ],
  },
];

// Non-surgical meniscus / ligament irritation and post-injury knee recovery.
// Sources: Kise et al. 2016 BMJ RCT (PMID 27440192), Stensrud et al. 2012 JOSPT NEMEX-TJR/meniscus protocol (PMID 22960783),
// Logerstedt et al. 2018 JOSPT Meniscal & Articular Cartilage CPG (PMID 29385940), Filbay & Grindem 2019 ACL rehab guide (PMID 31431274).
const KNEE_HEEL_SLIDES = {
  id: 'knee-heel-slides',
  kind: 'Mobility',
  name: 'Gentle heel slides & extension',
  img: 'knee-heel-slides.jpg',
  mode: 'hold',
  move: true,
  sets: 2,
  secs: 45,
  cues: [
    'Lie on your back (or sit tall) with a sock or small towel under your heel on a smooth surface',
    'Slide the heel smoothly toward your hips only as far as comfortable, then glide all the way out to gently straighten the knee',
    'Move continuously for 45 seconds — never force past sharp pain, pinching, or tightness from swelling',
  ],
};

const KNEE_PHASES = [
  {
    name: 'Calm & Quads',
    short: 'Calm',
    goal: 'Settle joint irritation, restore smooth bending and full straightening, and wake up quadriceps support without twisting or deep compression.',
    exercises: [
      KNEE_HEEL_SLIDES,
      {
        id: 'knee-quad-set',
        kind: 'Strength',
        name: 'Quad set (knee press)',
        img: 'knee-quad-set.jpg',
        mode: 'hold',
        sets: 5,
        secs: 15,
        cues: [
          'Sit with the working leg extended straight on a mat or bed (tuck a thin rolled towel under the knee for feedback)',
          'Tighten the front of your thigh to press the back of the knee gently downward while pulling your toes up',
          'Hold at 40–60% effort to restore full straightening and wake up the inner quad',
          PAIN_OK,
        ],
      },
      {
        id: 'knee-slr',
        kind: 'Strength',
        name: 'Straight-leg raise',
        img: 'knee-slr.jpg',
        mode: 'tempo',
        sets: 3,
        reps: 10,
        tempo: [2, 3],
        trackLoad: true,
        cues: [
          'Lie on your back (bend the non-working knee with foot flat to protect your lower back) and tighten the working thigh first',
          'Keep the knee locked straight without sagging and lift to ~40° over 2 seconds, lower slowly over 3 seconds',
          'Add a light ankle weight (0.5–1.5 kg) later only when the knee stays completely straight',
        ],
      },
      {
        id: 'knee-glute-bridge',
        kind: 'Strength',
        name: 'Double-leg glute bridge',
        img: 'knee-glute-bridge.jpg',
        mode: 'tempo',
        sets: 3,
        reps: 10,
        tempo: [2, 3],
        trackLoad: true,
        cues: [
          'Lie on your back with knees bent ~90°, feet hip-width apart and heels planted',
          'Squeeze your glutes to lift hips until shoulders, hips, and knees form a straight line (2 s up, 3 s down)',
          'Keep knees tracking straight over middle toes — add a light mini-band above the knees once easy',
        ],
      },
    ],
  },
  {
    name: 'Alignment & Support',
    short: 'Support',
    goal: 'Build protective quadriceps, hamstring, and outer-hip strength in meniscus- and ligament-friendly shallow ranges (0–60°).',
    exercises: [
      KNEE_HEEL_SLIDES,
      {
        id: 'knee-quad-extension',
        kind: 'Strength',
        name: 'Terminal knee extension',
        mode: 'tempo',
        sets: 3,
        reps: 12,
        tempo: [2, 3],
        trackLoad: true,
        variants: [
          {
            id: 'bolster',
            label: 'Bolster / rolled towel',
            name: 'Short-arc quad (over bolster)',
            img: 'knee-tke-bolster.jpg',
            cues: [
              'Lie on your back with a foam roller, firm cushion, or large rolled towel supporting the working knee at ~30° bend',
              'Keep the back of your thigh resting on the bolster and lift your heel to straighten the knee completely over 2 seconds',
              'Pause briefly at the top, then lower slowly over 3 seconds',
            ],
          },
          {
            id: 'wall-sit',
            label: 'Shallow wall sit',
            name: 'Shallow wall sit (30–45°)',
            img: 'knee-wall-sit.jpg',
            mode: 'hold',
            sets: 4,
            secs: 30,
            cues: [
              'Lean your back flat against a smooth wall with feet shoulder-width apart and a step forward',
              'Slide down to a shallow 30–45° knee bend (stay well above 90° to avoid pinching the meniscus), knees over middle toes',
              'Press evenly through both feet for 30 seconds; slide slightly higher if pain exceeds 3/10',
            ],
          },
        ],
      },
      {
        id: 'knee-side-hip',
        kind: 'Strength',
        name: 'Side-lying clamshell (band optional)',
        img: 'knee-clamshell.jpg',
        mode: 'tempo',
        sets: 3,
        reps: 12,
        tempo: [2, 3],
        trackLoad: true,
        cues: [
          'Lie on your non-working side with hips and knees bent ~45°, heels together (optional mini-band above knees)',
          'Keep your pelvis stacked vertically without rolling backward; lift the top knee over 2 seconds, lower over 3 seconds',
          'Strong outer-hip muscles stop the knee from caving inward on stairs and walks',
        ],
      },
      {
        id: 'knee-hamstring-curl',
        kind: 'Strength',
        name: 'Standing hamstring curl',
        mode: 'tempo',
        sets: 3,
        reps: 12,
        tempo: [2, 3],
        trackLoad: true,
        variants: [
          {
            id: 'bodyweight',
            label: 'Bodyweight',
            name: 'Standing hamstring curl',
            img: 'knee-hamstring-curl.jpg',
            cues: [
              'Stand tall holding a wall or chair for balance, thighs lined up side by side',
              'Curl the working heel smoothly up toward ~80–90° (stop before any deep end-range pinch) over 2 seconds, lower over 3 seconds',
              'Switch to the mini-band option once 12 slow bodyweight reps feel easy; hamstrings co-stabilize knee ligaments',
            ],
          },
          {
            id: 'band',
            label: 'Mini-band',
            name: 'Banded standing hamstring curl',
            img: 'knee-hamstring-curl-band.jpg',
            cues: [
              'Loop a light mini-band around both ankles and stand tall holding a wall or chair for balance, thighs lined up side by side',
              'Curl the working heel smoothly up toward ~80–90° against the band over 2 seconds, lower with control over 3 seconds',
              'Keep the hips still and stop before any deep end-range pinch; use a heavier band as 12 reps feel easy',
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Single-Leg Control',
    short: 'Control',
    goal: 'Train neuromuscular knee-over-foot alignment, single-leg balance, and controlled squat/step mechanics.',
    exercises: [
      KNEE_HEEL_SLIDES,
      {
        id: 'knee-chair-squat',
        kind: 'Strength',
        name: 'Controlled chair squat (0–75°)',
        img: 'knee-chair-squat.jpg',
        mode: 'tempo',
        sets: 3,
        reps: 10,
        tempo: [2, 3],
        trackLoad: true,
        cues: [
          'Stand in front of a chair (place a cushion on the seat early on if deeper bending pinches), feet shoulder-width apart',
          'Hinge hips back and lower slowly over 3 seconds to lightly tap the seat while keeping knees aligned over middle toes, then stand over 2 seconds',
          'Hold a light dumbbell or kettlebell at chest height once bodyweight feels rock-steady',
        ],
      },
      {
        id: 'knee-single-leg-balance',
        kind: 'Stability',
        name: 'Single-leg stance (soft knee)',
        img: 'knee-single-leg-balance.jpg',
        mode: 'hold',
        sets: 3,
        secs: 30,
        cues: [
          'Stand on the working leg near a wall or counter for safety, knee softly unlocked (~15–20° bend) and centered over middle toes',
          'Keep hips level and balance steadily for 30 seconds without inward wobble or twisting',
          'Once 30 s feels easy, gently tap the free foot forward and out to the side while keeping the standing knee rock-solid',
        ],
      },
      {
        id: 'knee-step-up',
        kind: 'Control',
        name: 'Low step-up (10–20 cm)',
        img: 'knee-step-up.jpg',
        mode: 'tempo',
        sets: 3,
        reps: 10,
        tempo: [2, 3],
        trackLoad: true,
        cues: [
          'Place the working foot flat on a low step or sturdy box (10–15 cm first, progressing to 20 cm)',
          'Keep your kneecap tracking straight over your second toe (zero inward cave), press through the heel to stand tall over 2 seconds',
          'Lower the trailing foot slowly over 3 seconds without dropping onto it',
        ],
      },
      {
        id: 'knee-calf-raise',
        kind: 'Strength',
        name: 'Standing calf raise',
        img: 'knee-calf-raise.jpg',
        mode: 'tempo',
        sets: 3,
        reps: 12,
        tempo: [2, 3],
        trackLoad: true,
        cues: [
          'Stand tall with fingertips lightly touching a wall or chair back, knees straight but softly unlocked',
          'Rise smoothly onto the balls of your feet over 2 seconds, lower with control over 3 seconds',
          'Strong calf muscles absorb walking impact and help protect the knee joint',
        ],
      },
    ],
  },
  {
    name: 'Daily & Stair Proofing',
    short: 'Proofing',
    goal: 'Proof eccentric stair descent, split-stance strength, and low-impact endurance so the knee handles daily life confidently.',
    exercises: [
      KNEE_HEEL_SLIDES,
      {
        id: 'knee-step-down',
        kind: 'Control',
        name: 'Controlled lateral step-down',
        img: 'knee-step-down.jpg',
        mode: 'tempo',
        sets: 3,
        reps: 10,
        tempo: [2, 3],
        trackLoad: true,
        cues: [
          'Stand sideways on a low 10–15 cm step on the working leg, non-working foot hovering off the side',
          'Hinge hips slightly back and bend the working knee slowly over 3 seconds to lightly brush the free heel on the floor, then stand over 2 seconds',
          'Keep the knee tracking over middle toes — this builds smooth, pain-free stair descent',
        ],
      },
      {
        id: 'knee-split-squat',
        kind: 'Strength',
        name: 'Supported split squat (controlled range)',
        img: 'knee-split-squat.jpg',
        mode: 'tempo',
        sets: 3,
        reps: 8,
        tempo: [3, 3],
        trackLoad: true,
        cues: [
          'Take a comfortable staggered stance with the working leg in front and fingertips near a chair or wall if needed',
          'Lower straight down over 3 seconds to a comfortable ~60–75° bend (avoid deep loaded kneeling that pinches), press up over 3 seconds',
          'Keep torso tall and front knee steady over middle toes; hold light dumbbells once bodyweight feels effortless',
        ],
      },
      {
        id: 'knee-hamstring-bridge',
        kind: 'Strength',
        name: 'Long-lever hamstring bridge hold',
        img: 'knee-hamstring-bridge.jpg',
        mode: 'hold',
        sets: 3,
        secs: 20,
        trackLoad: true,
        cues: [
          'Lie on your back and walk both heels a half-step further forward (~110–120° knee angle) so the hamstrings work harder',
          'Dig heels down and lift hips slightly off the mat, holding steady for 20 seconds without lower-back arching',
          'Keep 2–3 lower-body strength sessions per week after finishing the plan to maintain joint support',
        ],
      },
      {
        id: 'knee-daily-activity',
        kind: 'Activity',
        name: 'Low-impact walk or easy cycling',
        mode: 'time',
        sets: 1,
        mins: 15,
        cues: [
          'Walk on even ground in supportive shoes, or ride a bike with a comfortable higher saddle height that avoids deep top-of-stroke knee pinch',
          'Turn with small steps rather than planting your foot and twisting sharply on a bent knee',
          'Check the knee tomorrow morning: if stiffness stays 0–2/10 without new swelling, gradually extend your outings',
        ],
      },
    ],
  },
];

const PLANS = { elbow: PHASES, thumb: THUMB_PHASES, shoulder: SHOULDER_PHASES, knee: KNEE_PHASES };

const PLAN_SOURCES = {
  elbow: [
    {
      citation: 'Coombes BK, Bisset L, Vicenzino B (2015). Management of Lateral Elbow Tendinopathy: One Size Does Not Fit All. JOSPT.',
      pmid: '26381484',
      url: 'https://pubmed.ncbi.nlm.nih.gov/26381484/',
      summary: 'Individualized load progression, pain-monitored dosing, and kinetic-chain conditioning.',
    },
    {
      citation: 'Stasinopoulos D, Stasinopoulos I (2017). Eccentric-concentric training combined with isometric contraction in lateral elbow tendinopathy. J Hand Ther.',
      pmid: '27823901',
      url: 'https://pubmed.ncbi.nlm.nih.gov/27823901/',
      summary: 'Combining isometric holds with slow eccentric-concentric loading outperforms eccentrics alone.',
    },
    {
      citation: 'Tyler TF et al. (2010). Addition of isolated wrist extensor eccentric exercise to standard treatment for chronic lateral epicondylosis. J Shoulder Elbow Surg.',
      pmid: '20579907',
      url: 'https://pubmed.ncbi.nlm.nih.gov/20579907/',
      summary: 'Isolated eccentric wrist loading significantly improves pain, strength, and DASH scores.',
    },
  ],
  thumb: [
    {
      citation: 'Huisstede BM et al. (2014). Consensus on a multidisciplinary treatment guideline for de Quervain disease (European HANDGUIDE study). Phys Ther.',
      pmid: '24700135',
      url: 'https://pubmed.ncbi.nlm.nih.gov/24700135/',
      summary: 'Multidisciplinary conservative care combining activity modification, splinting, and graded hand therapy.',
    },
    {
      citation: "Cavaleri R et al. (2016). Hand therapy versus corticosteroid injections in de Quervain's disease: systematic review and meta-analysis. J Hand Ther.",
      pmid: '26705671',
      url: 'https://pubmed.ncbi.nlm.nih.gov/26705671/',
      summary: 'Structured hand therapy provides effective conservative management without injection risks.',
    },
    {
      citation: "McBain B et al. (2023). Progressive tendon loading and self-management in de Quervain's tendinopathy. Hand Ther.",
      pmid: '37904860',
      url: 'https://pubmed.ncbi.nlm.nih.gov/37904860/',
      summary: 'Supports tendon gliding, isometric holds, and progressive radial/thumb loading instead of passive stretching.',
    },
  ],
  shoulder: [
    {
      citation: 'Warby SA et al. (2018). Comparison of 2 Exercise Rehabilitation Programs for Multidirectional Instability of the Glenohumeral Joint: An RCT. AJSM.',
      pmid: '29048942',
      url: 'https://pubmed.ncbi.nlm.nih.gov/29048942/',
      summary: 'Watson MDI scapular-control-first protocol beat traditional strengthening on WOSI, pain, and abduction range.',
    },
    {
      citation: 'Watson L et al. (2016–2017). The treatment of multidirectional instability of the shoulder with a rehabilitation program: Parts 1 & 2. Shoulder & Elbow.',
      pmid: '27660660',
      url: 'https://pubmed.ncbi.nlm.nih.gov/27660660/',
      summary: 'Staged protocol prioritizing scapular upward rotation and low-range humeral head control before overhead loading.',
    },
    {
      citation: 'Liaghat B et al. (2022). High-load compared with low-load strengthening exercise in patients with hypermobile shoulders (Shoulder-MOBILEX RCT). BJSM.',
      pmid: '35650117',
      url: 'https://pubmed.ncbi.nlm.nih.gov/35650117/',
      summary: 'Progressive heavy loading (side-lying ER, prone abduction, prone 90° ER, supine protraction, scaption) outperforms low-load care.',
    },
    {
      citation: 'Bateman M et al. (2015). Physiotherapy treatment for atraumatic recurrent shoulder instability (Derby Programme). Shoulder & Elbow.',
      pmid: '27582928',
      url: 'https://pubmed.ncbi.nlm.nih.gov/27582928/',
      summary: 'Milestone-based closed-chain proprioception and dynamic neuromuscular control.',
    },
    {
      citation: 'Reinold MM et al. (2004). EMG analysis of the rotator cuff and deltoid musculature during shoulder external rotation exercises. JOSPT.',
      pmid: '15330158',
      url: 'https://pubmed.ncbi.nlm.nih.gov/15330158/',
      summary: 'Towel-supported side-lying external rotation maximizes infraspinatus/teres minor activity with minimal deltoid.',
    },
    {
      citation: 'Decker MJ et al. (1999). Serratus anterior muscle activity during selected rehabilitation exercises. AJSM.',
      pmid: '10569366',
      url: 'https://pubmed.ncbi.nlm.nih.gov/10569366/',
      summary: 'Push-up plus and serratus punches produce peak serratus anterior recruitment for scapular stability.',
    },
    {
      citation: 'Busch A, Sarver X, Comstock K (2024). EMG analysis of shoulder-complex muscles performing overhead presses with dumbbell, kettlebell, and bottom-up kettlebell. J Bodyw Mov Ther.',
      pmid: '38432822',
      url: 'https://pubmed.ncbi.nlm.nih.gov/38432822/',
      summary: 'Bottoms-up kettlebell grips force high serratus anterior and rotator cuff co-contraction at lighter loads.',
    },
  ],
  knee: [
    {
      citation:
        'Kise NJ, Risberg MA, Stensrud S, Ranstam J, Engebretsen L, Roos EM (2016). Exercise therapy versus arthroscopic partial meniscectomy for degenerative meniscal tear in middle aged patients: RCT with two year follow-up. BMJ.',
      pmid: '27440192',
      url: 'https://pubmed.ncbi.nlm.nih.gov/27440192/',
      summary: 'Supervised progressive neuromuscular and strength exercise matches arthroscopic meniscus surgery for pain and function while building superior thigh strength.',
    },
    {
      citation: 'Stensrud S, Roos EM, Risberg MA (2012). A 12-week exercise therapy program in middle-aged patients with degenerative meniscus tears: a case series with 1-year follow-up. JOSPT.',
      pmid: '22960783',
      url: 'https://pubmed.ncbi.nlm.nih.gov/22960783/',
      summary: 'Neuromuscular knee-over-foot alignment training paired with progressive quad, hamstring, and hip strengthening improves dynamic knee stability.',
    },
    {
      citation: 'Logerstedt DS et al. (2018). Knee Pain and Mobility Impairments: Meniscal and Articular Cartilage Lesions Revision 2018: Clinical Practice Guidelines. JOSPT.',
      pmid: '29385940',
      url: 'https://pubmed.ncbi.nlm.nih.gov/29385940/',
      summary: 'Recommends early range-of-motion glides, quadriceps activation, progressive closed- and open-chain loading, and balance training within symptom tolerance.',
    },
    {
      citation: 'Filbay SR, Grindem H (2019). Evidence-based recommendations for the management of anterior cruciate ligament (ACL) rupture. Best Pract Res Clin Rheumatol.',
      pmid: '31431274',
      url: 'https://pubmed.ncbi.nlm.nih.gov/31431274/',
      summary: 'Phase-based non-surgical ligament rehabilitation prioritizing full knee extension, swelling/pain-monitored loading, single-leg control, and ongoing maintenance.',
    },
  ],
};

// Pain right after an exercise, judged on the spot against the 3/10 limit in the cues: 0 = fine, 1 = sore, 2 = much worse.
const PAIN = ['Fine (pain 3/10 or less)', 'Sore, above 3/10', 'Much worse (sharp pain)'];

// Morning stiffness 0–10 plus yesterday's result gives today's light.
function trafficLight(stiffness, lastEntry) {
  let light = stiffness <= 2 ? 'green' : stiffness <= 5 ? 'amber' : 'red';
  const flared = lastEntry?.results?.includes(2);
  if (flared && light === 'green') light = 'amber';
  return light;
}

// side: 'lateral' (outer elbow, wrist extensors) or 'medial' (inner elbow, wrist flexors).
// Medial swaps in an exercise's `medial` name and cues; exercises without one suit both sides.
// plan: key of PLANS. Only the elbow plan has medial overrides.
// choices: optional map of exercise id -> chosen variant id (defaults to the first variant).
function exercises(phase, side = 'lateral', plan = 'elbow', choices = {}) {
  return PLANS[plan][phase].exercises.map(({ medial, variants, ...e }) => {
    const base = side === 'medial' && medial ? { ...e, ...medial } : { ...e };
    if (!variants) return base;
    const chosen = variants.find(v => v.id === choices?.[e.id]) || variants[0];
    const { id: variant, label: _, ...fields } = chosen;
    const merged = { ...base, ...fields, variant, variants: variants.map(({ id, label }) => ({ id, label })) };
    if (!chosen.img) delete merged.img;
    return merged;
  });
}

// green = full dose, amber = one set less, red = only the first exercise
function todaysPlan(phase, light, side, plan, choices) {
  const ex = exercises(phase, side, plan, choices);
  if (light === 'red') return [ex[0]];
  if (light === 'amber') return ex.map(e => ({ ...e, sets: Math.max(1, e.sets - 1) }));
  return ex;
}

// Returns a new state after a finished session.
function finishSession(state, entry) {
  const e = { ...entry };
  delete e.setWon;
  const s = { ...state, log: [...state.log, e] };
  e.phase = s.phase;
  const flare = e.results.includes(2);
  const clean = e.light === 'green' && e.results.every(r => r === 0);
  const lastPhase = PLANS[s.plan || 'elbow'].length - 1;
  if (flare) s.games = Math.max(0, s.games - 1);
  else if (clean) s.games = Math.min(GAMES_TO_WIN_SET, s.games + 1);
  if (s.games >= GAMES_TO_WIN_SET && s.phase < lastPhase) {
    s.phase += 1;
    s.games = 0;
    e.setWon = true;
  }
  return s;
}

// Rebuilds stage and good days from a log, e.g. to redo today without its entry.
function replay(state, log) {
  return log.reduce(finishSession, { ...state, phase: 0, games: 0, log: [] });
}

// Pain-free grip (0–10, 10 = as strong as the good hand) is asked once a week in the morning check.
function gripDue(log, date) {
  const last = log.findLast(e => e.grip != null);
  return !last || (Date.parse(date) - Date.parse(last.date)) / 864e5 >= 7;
}

// Most recent non-empty logged weight/resistance per exercise id.
function latestWeights(log) {
  const weights = {};
  for (const entry of log || []) {
    for (const [exId, val] of Object.entries(entry.weights || {})) {
      if (val) weights[exId] = String(val);
    }
  }
  return weights;
}

// Timer steps for one exercise.
function steps(ex, tr = {}) {
  const setWord = tr.set || 'Set';
  const repWord = tr.rep || 'Rep';
  const upWord = tr.up || 'Up';
  const downWord = tr.down || 'Down';
  const holdWord = tr.hold || 'Hold';
  const moveWord = tr.move || 'Move';
  const actWord = tr.activity || 'Activity';
  const restWord = tr.rest || 'Rest';
  const out = [];
  for (let set = 1; set <= ex.sets; set++) {
    const tag = ex.sets > 1 ? `${setWord} ${set}/${ex.sets} · ` : '';
    if (ex.mode === 'hold') out.push({ label: `${tag}${ex.move ? moveWord : holdWord}`, secs: ex.secs });
    if (ex.mode === 'time') out.push({ label: actWord, secs: ex.mins * 60 });
    if (ex.mode === 'tempo') {
      for (let r = 1; r <= ex.reps; r++) {
        out.push({ label: `${tag}${repWord} ${r}/${ex.reps} · ${upWord}`, secs: ex.tempo[0] });
        out.push({ label: `${tag}${repWord} ${r}/${ex.reps} · ${downWord}`, secs: ex.tempo[1], down: true });
      }
    }
    if (set < ex.sets) out.push({ label: restWord, secs: ex.mode === 'tempo' ? 90 : 30, rest: true });
  }
  return out;
}

function dose(ex, tr = {}) {
  const holdUnit = tr.holdUnit || 'hold';
  const minUnit = tr.minUnit || 'min';
  const tempoWord = tr.tempoWord || 'tempo';
  const upWord = tr.upWord || 'up';
  const downWord = tr.downWord || 'down';
  if (ex.mode === 'hold') return `${ex.sets} × ${ex.secs} s${ex.move ? '' : ` ${holdUnit}`}`;
  if (ex.mode === 'time') return `${ex.mins} ${minUnit}`;
  return `${ex.sets} × ${ex.reps} · ${tempoWord} ${ex.tempo[0]} s ${upWord} / ${ex.tempo[1]} s ${downWord}`;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function reportChartSvg(points, maxVal, color, label, notEnoughFmt = 'Not enough data points yet for {label} chart.') {
  if (points.length < 2) return `<p class="muted">${escapeHtml(notEnoughFmt.replaceAll('{label}', label))}</p>`;
  const w = 560;
  const h = 140;
  const pad = 24;
  const innerW = w - 2 * pad;
  const innerH = h - 2 * pad;
  const coords = points.map(([, val], i) => {
    const x = pad + (i / (points.length - 1)) * innerW;
    const y = h - pad - (Math.max(0, Math.min(maxVal, val)) / maxVal) * innerH;
    return [x.toFixed(1), y.toFixed(1)];
  });
  const poly = coords.map(([x, y]) => `${x},${y}`).join(' ');
  const dots = coords.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="${color}"/>`).join('');
  const escLabel = escapeHtml(label);
  const startLbl = escapeHtml(points[0][0]);
  const endLbl = escapeHtml(points[points.length - 1][0]);
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${w}px;height:auto" role="img" aria-label="${escLabel}"><line x1="${pad}" y1="${h - pad}" x2="${w - pad}" y2="${h - pad}" stroke="#cbd5e1" stroke-width="1"/><line x1="${pad}" y1="${pad}" x2="${w - pad}" y2="${pad}" stroke="#e2e8f0" stroke-dasharray="3,3" stroke-width="1"/><polyline fill="none" stroke="${color}" stroke-width="2.5" points="${poly}"/>${dots}<text x="${pad}" y="14" font-size="11" fill="#475569">${escLabel} (0–${maxVal})</text><text x="${pad}" y="${h - 6}" font-size="10" fill="#64748b">${startLbl}</text><text x="${w - pad}" y="${h - 6}" font-size="10" text-anchor="end" fill="#64748b">${endLbl}</text></svg>`;
}

function buildReportHtml(state, plan = 'elbow', todayIso = '', locale = null) {
  const phases = PLANS[plan] || PHASES;
  const log = state.log || [];
  const phase = state.phase || 0;
  const games = state.games || 0;
  const lang = locale?.lang || 'en';
  const r = locale?.report || {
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
    cols: { date: 'Date', light: 'Light', score: 'Score', stiffness: 'Stiffness', grip: 'Grip', stage: 'Stage', outcome: 'Outcome', weights: 'Weights / Load', notes: 'Notes' },
    noSessions: 'No sessions logged yet.',
    notEnoughData: 'Not enough data points yet for {label} chart.',
    evidenceSources: 'Evidence Sources',
    disclaimer: 'Educational self-management log — not medical advice.',
    stiffLabels: { shoulder: 'Shoulder Soreness / Instability', knee: 'Knee Stiffness / Swelling', default: 'Morning Stiffness' },
    gripChartLabel: 'Weekly Pain-Free Grip',
  };
  const lightLabels = locale?.lights || { green: 'Green', amber: 'Amber', red: 'Red' };
  const outcomes = locale?.outcomes || { stageUp: 'Stage up', flare: 'Flare-up', goodDay: 'Good day', heldSteady: 'Held steady' };
  const planTitle = locale?.planTitle || plan[0].toUpperCase() + plan.slice(1);
  const reportTitle = r.titleFmt.replaceAll('{plan}', planTitle);
  const stiffPts = log.map(e => [e.date, Number(e.stiffness)]);
  const gripPts = log.filter(e => e.grip != null).map(e => [e.date, Number(e.grip)]);
  const greenDays = log.filter(e => e.light === 'green' && Math.max(...e.results) === 0).length;
  const flares = log.filter(e => e.results.includes(2)).length;
  const lastGripEntry = log.findLast(e => e.grip != null);
  const lastGripDisplay = lastGripEntry ? `${lastGripEntry.grip}/10` : '—';

  const stageAt = idx => locale?.phases?.[idx]?.name || phases[idx]?.name || '';

  const rowsHtml = [...log]
    .reverse()
    .map(e => {
      const worst = Math.max(...e.results);
      const outcome = e.setWon ? outcomes.stageUp : worst === 2 ? outcomes.flare : e.light === 'green' && worst === 0 ? outcomes.goodDay : outcomes.heldSteady;
      const weightsStr = Object.entries(e.weights || {})
        .filter(([, v]) => v)
        .map(([k, v]) => `${k}: ${v}`)
        .join(', ');
      const gripCell = e.grip != null ? String(e.grip) : '—';
      const lightLabel = lightLabels[e.light] || e.light[0].toUpperCase() + e.light.slice(1);
      const stageName = stageAt(e.phase);
      return `<tr><td>${escapeHtml(e.date)}</td><td>${escapeHtml(lightLabel)}</td><td>${escapeHtml(e.stiffness)}/10</td><td>${escapeHtml(gripCell)}</td><td>${escapeHtml(stageName)}</td><td>${escapeHtml(outcome)}</td><td>${escapeHtml(weightsStr || '—')}</td><td>${escapeHtml(e.notes || '—')}</td></tr>`;
    })
    .join('');

  const tableBody = rowsHtml || `<tr><td colspan="8" class="muted">${escapeHtml(r.noSessions)}</td></tr>`;
  const stiffLabel = plan === 'shoulder' ? r.stiffLabels.shoulder : plan === 'knee' ? r.stiffLabels.knee : r.stiffLabels.default;
  const gripChart = plan === 'elbow' ? reportChartSvg(gripPts, 10, '#2e8b4e', r.gripChartLabel, r.notEnoughData) : '';
  const gripCard = plan === 'elbow' ? `<div><span class="muted">${escapeHtml(r.latestGrip)}</span><strong>${escapeHtml(lastGripDisplay)}</strong></div>` : '';
  const sideKey = state.side || 'lateral';
  const sideMeta = plan === 'elbow' ? ` · ${escapeHtml(r.sideLabel)}: ${escapeHtml(r.sides?.[sideKey] || sideKey)}` : '';
  const sourcesHtml = (PLAN_SOURCES[plan] || [])
    .map(s => {
      const summary = locale?.sources?.[s.pmid] || s.summary;
      return `<li><a href="${escapeHtml(s.url)}" target="_blank" rel="noopener">${escapeHtml(s.citation)}</a> (PMID ${escapeHtml(s.pmid)}) — ${escapeHtml(summary)}</li>`;
    })
    .join('');
  const sourcesSection = sourcesHtml ? `<h2>${escapeHtml(r.evidenceSources)}</h2><ul>${sourcesHtml}</ul>` : '';

  return `<!doctype html>
<html lang="${escapeHtml(lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(reportTitle)}</title>
<style>
body { font-family: system-ui, -apple-system, sans-serif; color: #172430; max-width: 900px; margin: 24px auto; padding: 0 16px; line-height: 1.5; }
h1, h2 { color: #1d4f7a; margin-bottom: 6px; }
.meta { display: flex; flex-wrap: wrap; gap: 16px; padding: 12px 16px; background: #f1f5f9; border-radius: 10px; margin: 16px 0; }
.meta div strong { display: block; font-size: 1.2rem; }
.charts { display: grid; gap: 16px; margin: 20px 0; }
table { width: 100%; border-collapse: collapse; font-size: 0.9rem; margin-top: 12px; }
th, td { border-bottom: 1px solid #cbd5e1; padding: 8px 6px; text-align: left; vertical-align: top; }
th { background: #f8fafc; }
.muted { color: #64748b; }
.actions { display: flex; gap: 10px; margin-bottom: 16px; }
.actions button { padding: 8px 14px; border-radius: 8px; border: 1px solid #1d4f7a; background: #1d4f7a; color: #fff; cursor: pointer; font-weight: 600; }
@media print { .actions { display: none; } body { margin: 0; } }
</style>
</head>
<body>
<div class="actions"><button type="button" onclick="window.print()">${escapeHtml(r.printBtn)}</button></div>
<h1>${escapeHtml(reportTitle)}</h1>
<p class="muted">${escapeHtml(r.generated)} ${escapeHtml(todayIso)}${sideMeta} · ${escapeHtml(r.currentStage)}: ${phase + 1}/${phases.length} (${escapeHtml(stageAt(phase))})</p>
<div class="meta">
  <div><span class="muted">${escapeHtml(r.totalSessions)}</span><strong>${log.length}</strong></div>
  <div><span class="muted">${escapeHtml(r.goodDays)}</span><strong>${greenDays}</strong></div>
  <div><span class="muted">${escapeHtml(r.flareUps)}</span><strong>${flares}</strong></div>
  <div><span class="muted">${escapeHtml(r.stageProgress)}</span><strong>${games}/${GAMES_TO_WIN_SET}</strong></div>
  ${gripCard}
</div>
<div class="charts">
  ${reportChartSvg(stiffPts, 10, '#1d4f7a', stiffLabel, r.notEnoughData)}
  ${gripChart}
</div>
<h2>${escapeHtml(r.sessionHistory)}</h2>
<table>
  <thead>
    <tr>
      <th>${escapeHtml(r.cols.date)}</th><th>${escapeHtml(r.cols.light)}</th><th>${escapeHtml(plan === 'shoulder' || plan === 'knee' ? r.cols.score : r.cols.stiffness)}</th><th>${escapeHtml(r.cols.grip)}</th><th>${escapeHtml(r.cols.stage)}</th><th>${escapeHtml(r.cols.outcome)}</th><th>${escapeHtml(r.cols.weights)}</th><th>${escapeHtml(r.cols.notes)}</th>
    </tr>
  </thead>
  <tbody>${tableBody}</tbody>
</table>
${sourcesSection}
<p class="muted" style="margin-top:24px;font-size:0.8rem">${escapeHtml(r.disclaimer)}</p>
</body>
</html>`;
}

if (typeof module !== 'undefined') {
  module.exports = {
    PHASES,
    THUMB_PHASES,
    SHOULDER_PHASES,
    KNEE_PHASES,
    PLANS,
    PLAN_SOURCES,
    IMAGES,
    PAIN,
    GAMES_TO_WIN_SET,
    trafficLight,
    exercises,
    todaysPlan,
    finishSession,
    replay,
    gripDue,
    latestWeights,
    steps,
    dose,
    escapeHtml,
    buildReportHtml,
  };
}
