/* Original exercise drawings, made from lines and shapes (no photos, no licence issues).
   A pose is a list of points on a 100 x 100 square:
   head shoulder elbow hand hip knee foot, then (optional) other elbow, hand, knee, foot.
   To change a drawing, change its numbers. */
const Art = (() => {
  const G = '#5cc98a', E = '#6d7178';
  const line = (x1, y1, x2, y2, c = E, w = 4) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
  const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;

  // Equipment. p is the list of pose points: p[1] shoulder, p[3] hand, p[4] hip, p[6] foot, p[8] other hand
  const floor = () => line(6, 93, 94, 93, '#4a4d52', 2);
  const bench = (x1, y1, x2, y2) => () => line(x1, y1, x2, y2, E, 6) + line((x1 + x2) / 2, (y1 + y2) / 2 + 3, (x1 + x2) / 2, 92);
  const rail = (x1, y1, x2, y2, w) => () => line(x1, y1, x2, y2, E, w || 4);
  const seat = [bench(36, 70, 58, 70), rail(36, 36, 40, 68)];
  const incline = [bench(54, 72, 66, 72), rail(26, 48, 54, 72, 6)];
  const curlBench = [bench(46, 72, 60, 72), rail(24, 44, 46, 72, 6)];
  const plate = (i) => (p) => dot(p[i][0], p[i][1], 8, G) + dot(p[i][0], p[i][1], 2.5, '#111');
  const disc = (p) => dot(p[3][0], p[3][1], 6.5, G);
  const bellAt = ([x, y]) => line(x - 5, y, x + 5, y, G, 3) + line(x - 5, y - 4, x - 5, y + 4, G, 4) + line(x + 5, y - 4, x + 5, y + 4, G, 4);
  const bell = (p) => bellAt(p[3]) + (p[8] ? bellAt(p[8]) : '');
  const bar = (p) => line(p[8][0] - 9, p[8][1], p[3][0] + 9, p[3][1], '#8b9097', 2.5) + dot(p[8][0] - 9, p[8][1], 4.5, G) + dot(p[3][0] + 9, p[3][1], 4.5, G);
  const cableTo = (x, y, i) => (p) => line(x, y, p[i][0], p[i][1], '#8b9097', 1.2) + dot(x, y, 3, '#8b9097') + dot(p[i][0], p[i][1], 3.5, G);
  const cable = (x, y) => cableTo(x, y, 3);
  const cables = (x, y) => (p) => cableTo(x, y, 3)(p) + cableTo(100 - x, y, 8)(p);
  const pads = (i, j) => (p) => dot(p[i][0], p[i][1], 4.5, G) + (j ? dot(p[j][0], p[j][1], 4.5, G) : '');
  const rails = [rail(20, 6, 20, 92, 2), rail(80, 6, 80, 92, 2)]; // Smith machine
  const dipBars = [rail(30, 52, 70, 52, 3), rail(34, 52, 34, 92), rail(66, 52, 66, 92), floor];

  function figure(text) {
    const p = text.trim().split(' ').map((s) => s.split(',').map(Number));
    const [head, sh, el, hand, hip, knee, foot, el2, hand2, knee2, foot2] = p;
    const path = (list, c, w) => `<polyline points="${list.join(' ')}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
    const back = (el2 ? path([sh, el2, hand2], '#9a9ea5', 4.5) : '') + (knee2 ? path([hip, knee2, foot2], '#9a9ea5', 5.5) : '');
    return { p, svg: back + path([sh, hip], '#eceef0', 9) + path([hip, knee, foot], '#eceef0', 6) + path([sh, el, hand], '#eceef0', 5) + dot(head[0], head[1], 6.5, '#eceef0') };
  }

  // Poses that several exercises share: [start, finish]
  const FLAT = ['22,61 32,62 40,75 34,56 58,64 74,60 76,92', '22,61 32,62 33,46 34,30 58,64 74,60 76,92'];
  const INCLINE = ['27,36 34,46 45,56 40,38 56,68 74,64 76,92', '27,36 34,46 37,30 40,15 56,68 74,64 76,92'];
  const DECLINE = ['22,70 32,66 40,78 36,60 58,56 74,48 80,66', '22,70 32,66 33,50 34,34 58,56 74,48 80,66'];
  const SEATPRESS = ['48,24 46,36 58,48 56,30 46,66 66,66 66,92', '48,24 46,36 52,20 56,6 46,66 66,66 66,92'];
  const STAND = '50,18 50,30 ';
  const CURL = ['48,16 48,28 49,44 52,59 48,58 50,75 50,91', '48,16 48,28 49,44 63,34 48,58 50,75 50,91'];
  const INCURL = ['30,30 35,42 38,60 41,77 48,69 68,66 70,92', '30,30 35,42 38,60 50,46 48,69 68,66 70,92'];
  const FRONTRAISE = ['48,16 48,28 50,43 52,57 48,57 50,74 50,91', '48,16 48,28 63,30 78,30 48,57 50,74 50,91'];
  const SIDERAISE = [STAND + '60,43 62,57 50,58 56,75 58,91 40,43 38,57 44,75 42,91', STAND + '66,31 82,30 50,58 56,75 58,91 34,31 18,30 44,75 42,91'];
  const SQUAT = ['52,14 49,25 56,36 51,26 49,55 52,73 50,91', '64,40 56,48 58,60 57,49 36,71 60,70 50,91'];
  const HINGE = ['50,14 48,26 50,42 52,56 46,55 50,73 48,91', '70,40 60,44 60,58 58,72 34,56 46,72 48,91'];
  const DEADLIFT = ['66,38 56,45 58,60 58,76 36,63 58,70 48,91', '50,14 48,26 50,42 52,56 46,55 50,73 48,91'];
  const WRIST = ['30,32 32,44 42,62 70,62 30,68 54,70 54,92', '30,32 32,44 42,62 68,50 30,68 54,70 54,92'];
  const SEATLEG = ['34,26 34,38 38,52 44,62 36,62 60,62 56,86', '34,26 34,38 38,52 44,62 36,62 60,62 86,58'];
  const PRESS = ['24,42 28,54 34,68 44,74 40,76 56,54 68,66', '24,42 28,54 34,68 44,74 40,76 62,59 82,46'];
  const FLY = ['50,20 50,32 68,38 82,34 50,60 56,76 58,91 32,38 18,34 44,76 42,91', '50,20 50,32 66,46 52,48 50,60 56,76 58,91 34,46 48,48 44,76 42,91'];
  const DIP = ['50,14 50,26 58,40 60,52 48,56 58,72 44,80 42,40 40,52', '50,30 50,42 64,42 60,52 48,70 58,84 44,90 36,42 40,52'];
  const PUSHUP = ['20,52 30,58 30,75 30,91 56,70 72,80 88,90', '20,76 30,80 44,70 30,91 56,84 72,87 88,90'];
  const PULLDOWN = ['45,30 44,42 52,26 56,10 44,69 64,68 64,92', '45,30 44,42 38,58 55,42 44,69 64,68 64,92'];
  const PECFLY = ['50,24 50,36 68,42 76,28 50,68 62,70 62,92 32,42 24,28 38,70 38,92', '50,24 50,36 62,50 53,34 50,68 62,70 62,92 38,50 47,34 38,70 38,92'];
  const HIPS_IN = '50,20 50,32 60,48 62,64 50,62 57,75 58,91 40,48 38,64 43,75 42,91';
  const HIPS_OUT = '50,20 50,32 60,48 62,64 50,62 80,70 82,91 40,48 38,64 20,70 18,91';
  const ONELEG = '50,18 50,30 60,42 70,46 50,56 ';

  // exercise id: [equipment list, [start, finish]]
  const POSES = {
    'incline-dumbbell-press': [[...incline, bell], INCLINE],
    'flat-dumbbell-press': [[bench(16, 68, 66, 68), bell], FLAT],
    'decline-dumbbell-press': [[rail(18, 76, 66, 58, 6), rail(42, 70, 42, 92), bell], DECLINE],
    'bench-press': [[bench(16, 68, 66, 68), plate(3)], FLAT],
    'pec-deck': [[bench(40, 70, 60, 70), pads(3, 8)], PECFLY],
    'cable-flys': [[floor, cables(3, 26)], FLY],
    'low-to-high-cable-flys': [[floor, cables(3, 88)], [STAND + '66,46 78,58 50,58 56,75 58,91 34,46 22,58 44,75 42,91', STAND + '64,32 52,20 50,58 56,75 58,91 36,32 48,20 44,75 42,91']],
    'high-to-low-cable-flys': [[floor, cables(3, 4)], [STAND + '68,30 80,18 50,58 56,75 58,91 32,30 20,18 44,75 42,91', STAND + '64,46 52,56 50,58 56,75 58,91 36,46 48,56 44,75 42,91']],
    'chest-dips': [dipBars, ['54,18 50,28 56,40 58,52 44,54 56,70 40,76', '62,36 56,46 42,44 58,52 44,70 56,84 40,88']],
    'seated-chest-press': [[...seat, pads(3)], ['48,24 46,36 36,50 54,46 46,66 66,66 66,92', '48,24 46,36 62,44 78,40 46,66 66,66 66,92']],
    'push-ups': [[floor], PUSHUP],
    'incline-smith-machine-press': [[...incline, rail(40, 4, 40, 92, 2), plate(3)], INCLINE],

    'lat-pulldown': [[bench(36, 72, 56, 72), rail(30, 63, 70, 63, 3), cable(56, 2)], PULLDOWN],
    'cable-row': [[bench(22, 74, 44, 74), rail(78, 58, 82, 92), cable(90, 62)], ['45,32 41,44 54,54 68,58 34,70 54,60 76,74', '32,29 33,41 20,58 39,56 34,70 54,60 76,74']],
    'dumbbell-shrugs': [[floor, bell], ['52,18 50,30 51,45 52,60 48,58 50,75 50,91', '52,19 50,23 51,39 52,54 48,58 50,75 50,91']],
    'rear-delt-flies': [[bench(40, 70, 60, 70), pads(3, 8)], [PECFLY[1], '50,24 50,36 66,38 82,36 50,68 62,70 62,92 34,38 18,36 38,70 38,92']],
    'wide-grip-row': [[bench(22, 74, 44, 74), rail(78, 58, 82, 92), cable(90, 60), rail(66, 56, 70, 64, 3)], ['45,32 41,44 54,52 68,56 34,70 54,60 76,74', '32,29 33,41 24,52 40,60 34,70 54,60 76,74']],
    'lat-pullover': [[floor, cable(90, 6)], ['40,24 40,35 55,26 70,20 40,61 46,76 46,91', '40,24 40,35 46,50 50,62 40,61 46,76 46,91']],
    'pull-ups': [[rail(24, 10, 76, 10, 3), rail(24, 10, 24, 92), rail(76, 10, 76, 92), floor], ['50,34 50,44 60,28 62,10 50,70 54,80 46,88 40,28 38,10', '50,7 50,22 68,28 62,10 50,48 58,62 48,70 32,28 38,10']],
    'barbell-rows': [[floor, plate(3)], ['72,36 62,41 62,55 62,70 37,55 47,72 46,91', '72,36 62,41 45,42 55,55 37,55 47,72 46,91']],
    'chest-supported-t-bar-row': [[rail(36, 44, 62, 66, 7), rail(54, 66, 50, 92), floor, plate(3)], ['66,36 58,44 60,58 62,72 36,62 34,77 28,91', '66,36 58,44 44,44 56,54 36,62 34,77 28,91']],
    'kelso-shrugs': [[rail(36, 48, 62, 70, 7), rail(54, 70, 54, 92), floor, bell], ['68,38 58,48 58,62 58,76 34,66 26,80 16,91', '66,34 55,43 55,57 55,71 34,66 26,80 16,91']],
    'face-pulls': [[floor, cable(92, 16)], ['40,19 39,31 54,28 70,24 42,59 48,75 48,91', '38,21 39,33 24,26 42,20 42,59 48,75 48,91']],
    'single-arm-lat-pulldown': [[bench(36, 72, 56, 72), rail(30, 63, 70, 63, 3), cable(58, 2)], PULLDOWN],

    'shoulder-press': [[...seat, bell], SEATPRESS],
    'lateral-raises': [[floor, bell], SIDERAISE],
    'front-raises': [[floor, bell], FRONTRAISE],
    'barbell-overhead-press': [[floor, plate(3)], ['50,18 48,30 55,42 55,28 48,58 50,75 48,91', '47,18 48,30 52,17 54,4 48,58 50,75 48,91']],
    'seated-arnold-press': [[...seat, bell], ['48,24 46,36 56,50 58,36 46,66 66,66 66,92', SEATPRESS[1]]],
    'incline-dumbbell-front-raises': [[...curlBench, bell], [INCURL[0], '30,30 35,42 52,42 68,42 48,69 68,66 70,92']],
    'seated-dumbbell-lateral-raises': [[bench(38, 66, 62, 66), bell], ['50,24 50,36 60,50 62,64 50,64 60,76 60,91 40,50 38,64 40,76 40,91', '50,24 50,36 66,37 82,36 50,64 60,76 60,91 34,37 18,36 40,76 40,91']],
    'upright-rows': [[floor, bar], [STAND + '58,44 56,58 50,58 56,75 56,91 42,44 44,58 44,75 44,91', STAND + '68,30 56,38 50,58 56,75 56,91 32,30 44,38 44,75 44,91']],
    'smith-machine-overhead-press': [[...seat, rail(58, 4, 58, 92, 2), plate(3)], SEATPRESS],
    'plate-front-raises': [[floor, plate(3)], FRONTRAISE],

    'incline-curl': [[...curlBench, bell], INCURL],
    'hammer-curl': [[floor, bell], CURL],
    'ez-bar-curl': [[floor, disc], CURL],
    'cable-curl': [[floor, cable(84, 88)], CURL],
    'bayesian-bicep-curl': [[floor, cable(6, 82)], ['54,17 52,29 44,44 38,58 50,58 62,74 66,91 0,0 0,0 42,76 32,91', '54,17 52,29 44,44 58,36 50,58 62,74 66,91 0,0 0,0 42,76 32,91']],
    'cable-hammer-curl': [[floor, cable(84, 88)], CURL],
    'preacher-curl': [[bench(30, 70, 50, 70), rail(48, 46, 66, 64, 7), rail(58, 60, 58, 92), bell], ['36,28 40,40 56,52 70,64 36,68 56,70 56,92', '36,28 40,40 56,52 60,34 36,68 56,70 56,92']],
    'reverse-curls': [[floor, disc], CURL],

    'tricep-pushdowns': [[floor, cable(76, 4)], ['48,17 46,29 48,46 62,40 44,58 48,75 46,91', '48,17 46,29 48,46 56,62 44,58 48,75 46,91']],
    'overhead-extension': [[floor, cable(8, 84)], ['52,24 48,35 54,19 38,27 44,62 54,76 46,91', '52,24 48,35 54,19 66,6 44,62 54,76 46,91']],
    'tricep-push-ups': [[floor], ['20,52 30,58 30,75 32,91 56,70 72,80 88,90', '20,76 30,80 48,76 34,91 56,84 72,87 88,90']],
    'jm-press': [[bench(16, 68, 66, 68), rail(36, 4, 36, 92, 2), plate(3)], ['22,61 32,62 46,50 34,48 58,64 74,60 76,92', FLAT[1]]],
    'tricep-dips': [dipBars, DIP],
    'skull-crushers': [[bench(16, 68, 66, 68), disc], ['22,61 32,62 33,46 18,50 58,64 74,60 76,92', FLAT[1]]],
    'close-grip-bench-press': [[bench(16, 68, 66, 68), plate(3)], FLAT],

    'barbell-wrist-curls': [[bench(48, 66, 76, 66), floor, plate(3)], WRIST],
    'reverse-barbell-wrist-curls': [[bench(48, 66, 76, 66), floor, disc], WRIST],
    'farmers-carry': [[floor, bell], ['50,16 50,28 51,43 52,58 50,56 60,72 66,91 49,43 48,58 40,73 32,89', '50,16 50,28 51,43 52,58 50,56 46,73 34,89 49,43 48,58 58,71 66,91']],
    'static-hold': [[floor, bell], [STAND + '60,45 62,60 50,58 56,75 58,91 40,45 38,60 44,75 42,91', STAND + '60,45 62,60 50,58 56,75 58,91 40,45 38,60 44,75 42,91']],
    'reverse-cable-wrist-curls': [[bench(20, 72, 40, 72), floor, cable(94, 88)], WRIST],

    'cable-crunches': [[floor, cable(82, 4)], ['50,28 48,40 60,42 56,28 42,66 56,89 30,89', '62,56 54,54 66,66 68,52 42,66 56,89 30,89']],
    'plank': [[floor], ['20,66 30,70 30,88 44,88 56,77 72,83 86,89', '20,66 30,70 30,88 44,88 56,77 72,83 86,89']],
    'russian-twists': [[floor, plate(3)], ['30,42 34,54 38,70 26,70 46,82 62,62 78,74', '30,42 34,54 50,66 62,62 46,82 62,62 78,74']],
    'leg-raises': [[floor], ['14,82 26,86 40,88 52,88 52,86 70,87 90,87', '14,82 26,86 40,88 52,88 52,86 58,66 62,46']],
    'side-plank': [[floor], ['18,72 30,72 30,90 46,90 56,88 72,89 88,90', '18,54 28,60 30,90 46,90 54,70 72,80 90,90']],
    'bicycle-crunches': [[floor], ['18,70 30,76 24,62 20,70 52,86 60,62 76,66 0,0 0,0 70,76 90,74', '18,70 30,76 38,62 22,70 52,86 70,76 90,74 0,0 0,0 60,62 76,66']],
    'ab-rollouts': [[floor, plate(3)], ['54,44 50,54 52,68 54,84 32,66 36,89 18,89', '70,70 60,72 74,78 86,84 40,70 34,89 16,89']],
    'crunches': [[floor], ['14,83 26,86 20,76 16,83 54,87 68,66 80,90', '24,66 32,74 26,62 24,68 54,87 68,66 80,90']],

    'leg-extension': [[bench(24, 66, 52, 66), rail(24, 34, 28, 64), pads(6)], SEATLEG],
    'barbell-squats': [[floor, plate(1)], SQUAT],
    'leg-press-quad-focus': [[rail(20, 40, 44, 82, 7), rail(62, 36, 92, 76, 3), floor, pads(6)], PRESS],
    'bulgarian-split-squats': [[floor, bench(8, 70, 26, 70), bell], ['54,14 52,26 53,41 54,56 50,55 62,72 62,91 0,0 0,0 36,74 20,66', '58,30 54,42 55,57 56,72 46,70 66,70 62,91 0,0 0,0 40,87 20,66']],
    'hack-squat': [[rail(22, 12, 62, 88, 6), rail(46, 93, 76, 82, 5), plate(1)], ['40,18 40,30 50,40 44,30 52,56 64,70 68,86', '44,40 46,52 56,62 50,52 46,74 70,68 68,86']],
    'sissy-squats': [[floor, rail(80, 30, 80, 92)], ['54,16 52,28 66,38 80,44 52,58 54,75 54,88', '32,36 38,46 60,46 80,44 52,68 70,80 54,88']],
    'zercher-squats': [[floor, plate(2)], ['52,14 49,26 54,44 62,34 49,55 52,73 50,91', '58,36 52,46 58,62 66,54 36,71 60,70 50,91']],
    'walking-lunges': [[floor, bell], ['50,16 50,28 51,43 52,58 50,56 52,74 52,91 49,43 48,58 48,74 46,91', '50,32 50,44 51,59 52,74 50,72 70,70 70,91 49,59 48,74 38,88 20,88']],
    'pendulum-squats': [[rail(56, 4, 30, 36, 3), rail(44, 93, 74, 86, 5), plate(1)], ['46,16 44,28 52,40 46,28 50,56 58,72 62,88', '40,44 40,56 50,66 44,56 46,76 70,70 62,88']],
    'wall-sit': [[floor, rail(28, 8, 28, 92, 5)], ['36,24 36,36 40,50 42,62 36,62 42,77 44,91', '36,40 36,52 46,64 58,68 36,74 62,74 62,91']],

    'seated-leg-curl': [[bench(24, 62, 52, 62), rail(24, 30, 28, 60), pads(6)], ['34,22 34,34 40,48 50,54 36,58 60,58 86,56', '34,22 34,34 40,48 50,54 36,58 60,58 54,84']],
    'lying-leg-curl': [[bench(14, 68, 62, 68), pads(6)], ['16,56 26,61 30,74 20,74 52,61 68,62 90,62', '16,56 26,61 30,74 20,74 52,61 68,62 60,40']],
    'standing-single-leg-cable-curl': [[floor, rail(72, 30, 72, 92), cableTo(90, 88, 6)], [ONELEG + '52,74 52,91 0,0 0,0 48,74 46,91', ONELEG + '52,74 32,62 0,0 0,0 48,74 46,91']],
    'stiff-leg-deadlift-sldl': [[floor, plate(3)], ['72,48 62,49 62,64 62,80 36,53 45,72 48,91', HINGE[0]]],
    'romanian-deadlift-rdl': [[floor, plate(3)], HINGE],
    'good-mornings': [[floor, plate(1)], [SQUAT[0], '74,46 63,46 70,56 64,47 36,55 48,72 46,91']],
    'trap-bar-deadlift': [[floor, plate(3)], ['62,36 54,45 54,60 52,76 36,66 60,70 50,91', DEADLIFT[1]]],

    'conventional-deadlift': [[floor, plate(3)], DEADLIFT],
    'back-extensions': [[floor, rail(46, 62, 58, 66, 7), rail(54, 68, 62, 92), rail(20, 82, 30, 92)], ['74,82 68,73 60,82 68,84 50,57 36,70 24,82', '80,24 70,33 62,44 72,42 50,57 36,70 24,82']],
    'hip-thrusts': [[floor, bench(8, 62, 28, 62), plate(4)], ['18,44 26,55 38,68 48,76 44,80 62,66 68,91', '14,54 26,56 38,62 49,56 48,60 68,62 68,91']],
    'cable-glute-kickbacks': [[floor, rail(72, 30, 72, 92), cableTo(90, 88, 6)], ['56,22 54,34 64,44 72,46 46,57 52,74 52,91 0,0 0,0 48,74 46,91', '62,28 58,39 66,46 72,48 46,58 28,66 12,72 0,0 0,0 50,75 48,91']],
    'leg-press-glute-focus': [[rail(20, 40, 44, 82, 7), rail(62, 24, 92, 66, 3), floor, pads(6)], ['24,42 28,54 34,68 44,74 40,76 54,48 70,52', '24,42 28,54 34,68 44,74 40,76 64,56 80,36']],
    'sumo-deadlift': [[floor, bar], ['50,30 50,42 56,58 56,78 50,64 76,70 82,91 44,58 44,78 24,70 18,91', '50,16 50,28 56,44 56,60 50,56 62,74 74,91 44,44 44,60 38,74 26,91']],

    'standing-calf-raise': [[floor, rail(46, 89, 70, 89, 7), plate(1)], ['50,18 48,30 56,40 50,31 48,58 48,75 45,91', '50,9 48,21 56,31 50,22 48,49 48,66 46,80']],
    'sitting-calf-raise': [[bench(24, 64, 46, 64), rail(52, 90, 74, 90, 7), pads(5)], ['34,26 34,38 42,50 56,56 36,60 62,60 60,90', '34,26 34,38 42,48 56,50 36,60 62,52 60,82']],
    'leg-press-calf-raises': [[rail(20, 40, 44, 82, 7), floor, pads(6)], ['24,42 28,54 34,68 44,74 40,76 60,62 80,50', '24,42 28,54 34,68 44,74 40,76 63,58 86,44']],

    'adductor-machine': [[bench(40, 66, 60, 66), pads(5, 9)], [HIPS_OUT, HIPS_IN]],
    'abductor-machine': [[bench(40, 66, 60, 66), pads(5, 9)], [HIPS_IN, HIPS_OUT]],
    'cable-hip-adductions': [[floor, cableTo(94, 88, 6)], [STAND + '60,42 70,48 50,58 66,73 80,86 40,44 38,58 46,75 44,91', STAND + '60,42 70,48 50,58 42,75 32,90 40,44 38,58 52,75 54,91']],
    'cable-hip-abductions': [[floor, cableTo(6, 88, 6)], [STAND + '60,42 68,48 50,58 46,75 40,90 40,44 38,58 52,75 54,91', STAND + '60,42 68,48 50,58 68,72 84,82 40,44 38,58 48,75 46,91']]
  };

  // which: 0 = start, 1 = finish
  function draw(id, which, label) {
    const pose = POSES[id];
    if (!pose) return '';
    const body = figure(pose[1][which]);
    // "0,0" means "no second arm": hide it
    const p = body.p.map((point) => (point[0] || point[1] ? point : null));
    const svg = body.svg.replace(/<polyline points="[^"]*\b0,0 0,0\b[^"]*"[^>]*\/>/g, '');
    return `<svg viewBox="0 0 100 100" role="img" aria-label="${label}">${pose[0].map((gear) => gear(p)).join('')}${svg}</svg>`;
  }
  return { draw };
})();
