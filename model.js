/* A simple 3D body drawn on a canvas, with no outside libraries.
   The body is made of stretched balls. Each ball is cut into small flat faces,
   the faces are rotated, and the ones at the back are drawn first. */
const Body3D = (() => {
  const balls = []; // [centre, radii, tilt, muscle]
  const ball = (x, y, z, rx, ry, rz, muscle, tilt = 0) => balls.push([[x, y, z], [rx, ry, rz], tilt, muscle]);

  // A ball stretched along a limb, from point a to point b (t0 to t1 is the part used)
  function limb(a, b, t0, t1, rx, rz, muscle, dx = 0, dz = 0) {
    const at = (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    const p = at(t0), q = at(t1);
    ball((p[0] + q[0]) / 2 + dx, (p[1] + q[1]) / 2, dz, rx, Math.hypot(q[0] - p[0], q[1] - p[1]) / 2 * 1.08, rz, muscle,
      Math.atan2(q[0] - p[0], p[1] - q[1]));
  }

  // Grey parts (not clickable)
  ball(0, 173, 0, 9.5, 12, 10);
  limb([0, 166], [0, 152], 0, 1, 5.5, 5.5);
  ball(0, 137, 0, 22, 20, 11.5);
  ball(0, 114, 0, 15, 20, 9);
  ball(0, 94, 0, 18, 12, 10);

  for (const s of [-1, 1]) { // left side, then right side
    const shoulder = [s * 25, 146], elbow = [s * 33, 116], wrist = [s * 39, 86];
    const hip = [s * 10, 93], knee = [s * 13, 49], ankle = [s * 14, 9];
    limb(shoulder, elbow, 0, 1, 6, 6);
    limb(elbow, wrist, 0, 1, 4, 4);
    ball(s * 40, 79, 0, 3.5, 7, 3);
    limb(hip, knee, 0, 1, 8.5, 8.5);
    limb(knee, ankle, 0, 1, 4.8, 4.8);
    ball(s * 14, 5, 4, 5, 4, 10);

    // Muscles (clickable)
    ball(s * 11, 139, 8.6, 12.5, 10, 6, 'chest'); balls[balls.length - 1].push(0.55); // squared-off, like a pec
    ball(s * 24, 145, 1, 8.5, 9.5, 9, 'shoulders');
    ball(s * 23, 145, -6, 6.5, 6.5, 6, 'upperback');
    ball(s * 8, 140, -8, 10, 14, 5.5, 'upperback');
    ball(s * 12, 122, -6.5, 8.5, 17, 5.5, 'lats');
    ball(s * 4.5, 105, -7, 4.5, 13, 4.5, 'lowerback');
    [124, 115.5, 107].forEach((y, i) => ball(s * 4.4, y, 9.4 - i * 0.5, 4.1, 4.4, 3, 'abs'));
    ball(s * 13, 112, 3, 5, 14, 7.5, 'obliques');
    limb(shoulder, elbow, 0.3, 0.95, 5.2, 4.6, 'biceps', 0, 3.6);
    limb(shoulder, elbow, 0.2, 0.95, 5.6, 4.6, 'triceps', 0, -3.6);
    limb(elbow, wrist, 0, 0.75, 5.6, 5.6, 'forearms');
    ball(s * 8.5, 90, -6.5, 9.5, 10.5, 7, 'glutes');
    ball(s * 16.5, 92, -1, 5, 10, 8, 'abductors');
    limb(hip, knee, 0.15, 0.97, 7.5, 6, 'quads', s * 1.5, 5);
    limb(hip, knee, 0.2, 0.97, 7, 5.5, 'hamstrings', 0, -5);
    limb(hip, knee, 0.1, 0.7, 4.5, 6.5, 'adductors', -s * 5.5, 0);
    limb(knee, ankle, 0.04, 0.62, 5.6, 5, 'calves', 0, -3);
  }

  // Cut every ball into flat faces (done once)
  const faces = [];
  for (const [c, r, tilt, muscle, power = 1] of balls) {
    const square = (v) => Math.sign(v) * Math.abs(v) ** power; // below 1 makes a boxier shape
    const ACROSS = 12, DOWN = 8;
    const point = (i, j) => {
      const lat = (j / DOWN) * Math.PI, lon = (i / ACROSS) * Math.PI * 2;
      const n = [Math.sin(lat) * Math.cos(lon), Math.cos(lat), Math.sin(lat) * Math.sin(lon)];
      const x = square(n[0]) * r[0], y = square(n[1]) * r[1];
      return [c[0] + x * Math.cos(tilt) - y * Math.sin(tilt), c[1] + x * Math.sin(tilt) + y * Math.cos(tilt), c[2] + n[2] * r[2]];
    };
    for (let i = 0; i < ACROSS; i++) for (let j = 0; j < DOWN; j++) {
      const points = [point(i, j), point(i + 1, j), point(i + 1, j + 1), point(i, j + 1)];
      const centre = [0, 1, 2].map((k) => points.reduce((sum, p) => sum + p[k], 0) / 4);
      const normal = [0, 1, 2].map((k) => (centre[k] - c[k]) / (r[k] * r[k]));
      const length = Math.hypot(...normal);
      faces.push({ points, centre, normal: normal.map((v) => v / length), muscle });
    }
  }

  let canvas, angle = 0.45, lit = [], drawn = [];

  function draw() {
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w) return;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const g = canvas.getContext('2d');
    g.scale(dpr, dpr);
    const cos = Math.cos(angle), sin = Math.sin(angle);
    const scale = Math.min(w / 105, h / 196);
    const turn = (p) => [p[0] * cos + p[2] * sin, p[1], p[2] * cos - p[0] * sin];

    drawn = faces.map((f) => {
      const n = turn(f.normal);
      if (n[2] < -0.1) return null; // faces pointing away are skipped
      const shade = 0.45 + 0.55 * Math.max(0, n[2] * 0.85 + n[1] * 0.4 - n[0] * 0.25);
      const points = f.points.map((p) => { const t = turn(p); return [w / 2 + t[0] * scale, h - 6 - t[1] * scale]; });
      return { points, shade, muscle: f.muscle, depth: turn(f.centre)[2] + (f.muscle ? 1 : 0) };
    }).filter(Boolean).sort((a, b) => a.depth - b.depth);

    for (const f of drawn) {
      const base = !f.muscle ? [132, 134, 138] : lit.includes(f.muscle) ? [110, 235, 160] : [70, 130, 97];
      const colour = `rgb(${base.map((v) => Math.round(v * f.shade)).join(',')})`;
      g.beginPath();
      f.points.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
      g.closePath();
      g.fillStyle = g.strokeStyle = colour;
      g.lineWidth = 0.6;
      g.fill();
      g.stroke();
    }
  }

  // Which muscle is at this spot on the screen? Check the front faces first.
  function muscleAt(x, y) {
    for (let i = drawn.length - 1; i >= 0; i--) {
      const p = drawn[i].points;
      let inside = false;
      for (let a = 0, b = p.length - 1; a < p.length; b = a++) {
        if ((p[a][1] > y) !== (p[b][1] > y) && x < ((p[b][0] - p[a][0]) * (y - p[a][1])) / (p[b][1] - p[a][1]) + p[a][0]) inside = !inside;
      }
      if (inside) return drawn[i].muscle;
    }
  }

  function start(element, onPick) {
    canvas = element;
    let down = null;
    const spot = (e) => { const box = canvas.getBoundingClientRect(); return [e.clientX - box.left, e.clientY - box.top]; };
    canvas.addEventListener('pointerdown', (e) => { down = { x: e.clientX, angle, moved: false }; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', (e) => {
      if (!down) { canvas.style.cursor = muscleAt(...spot(e)) ? 'pointer' : 'grab'; return; }
      if (Math.abs(e.clientX - down.x) > 4) down.moved = true;
      if (down.moved) { angle = down.angle + (e.clientX - down.x) * 0.012; draw(); }
    });
    canvas.addEventListener('pointerup', (e) => {
      const muscle = down && !down.moved && muscleAt(...spot(e));
      down = null;
      if (muscle) onPick(muscle);
    });
    canvas.addEventListener('pointercancel', () => (down = null));
    new ResizeObserver(draw).observe(canvas);
  }

  return {
    start,
    highlight(muscles) { lit = muscles; draw(); },
    face(a) { angle = a; draw(); }
  };
})();
