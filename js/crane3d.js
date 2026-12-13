/* ĐÔI CHIM (UYÊN ƯƠNG / PHƯỢNG) 3D BẰNG HẠT SÁNG cho màn mở 'hac' (Three.js), cùng cách dựng với cảnh uyên ương cũ (js/intro3d.js):
   hình con chim (dáng theo ảnh chim vàng đồng của Canva: thân thon, cổ chữ S, mào một sợi dài, cánh ba lớp lông,
   đuôi phượng rủ dài) được rải thành hàng vạn hạt vàng đồng trên bề mặt và theo các nét khắc.
   Lúc đầu hạt tản thành mây bụi, vừa bay vào vừa tụ dần thành hình; cánh vẫn vỗ hai khớp vì mỗi phần
   (thân, cổ, đầu, đuôi, cánh tay, bàn cánh) là một đám hạt riêng gắn vào bộ xương. Sau lưng mỗi con kéo
   một vệt bụi sáng. Cuối cùng hai con đối mặt trên chữ lồng, cánh giơ cao thành hình trái tim.
   App.crane3d(canvas, { speed }) → { start, pause, dispose } hoặc null nếu máy không có WebGL.
   Chỉ cần THREE, nên dùng chung cho thiệp và bản dựng trên Claude Design. */
(function () {
  const App = (window.App = window.App || {});
  const V = (x, y, z = 0) => new THREE.Vector3(x, y, z);
  const C = (h) => new THREE.Color(h);
  const UP = V(0, 1, 0), FWD = V(0, 0, 1);
  // màu hạt trên nền kem: kem → vàng đồng → nâu đồng; nét khắc đậm hơn
  const LIGHT = C(0xf3e3c8), MID = C(0xe6cba3), DEEP = C(0xd6b285), LINE = C(0xc39a6b), CROWN = C(0xc0392b), EYE = C(0x2a1a0e);
  const mixc = (k) => LIGHT.clone().lerp(MID, k);
  const lowCPU = (navigator.hardwareConcurrency || 8) <= 4;
  const DENS = lowCPU ? 0.6 : 1; // máy yếu: bớt hạt

  /* ---------- Gom hình rồi rải hạt ---------- */
  function Bag() {
    const tris = [], segs = [];
    // wave = { ph, amp }: lông đang vẽ được "sống" (gợn theo thời gian); t = vị trí dọc lông 0 gốc → 1 ngọn
    const bag = {
      wave: null,
      tri(a, b, c, ca, cb, cc, ta = 0, tb = 0, tc = 0) { tris.push([a, b, c, ca, cb, cc, bag.wave && [ta, tb, tc, bag.wave.ph, bag.wave.amp]]); },
      line(pts, col = LINE, wavy = false) { const m = pts.length - 1; for (let i = 0; i < m; i++) segs.push([pts[i], pts[i + 1], col, bag.wave && wavy && [i / m, (i + 1) / m, bag.wave.ph, bag.wave.amp]]); },
      solid(geo, col, m) { // khối đặc (thân, cổ, đầu...): lấy các mặt tam giác của nó
        const g = geo.index ? geo.toNonIndexed() : geo.clone();
        if (m) g.applyMatrix4(m);
        const p = g.attributes.position;
        for (let i = 0; i < p.count; i += 3) tris.push([V(p.getX(i), p.getY(i), p.getZ(i)), V(p.getX(i + 1), p.getY(i + 1), p.getZ(i + 1)), V(p.getX(i + 2), p.getY(i + 2), p.getZ(i + 2)), col, col, col, null]);
        g.dispose(); geo.dispose();
      },
      build(mat, dTri = 1600, dLine = 40) {
        const pos = [], from = [], col = [], seed = [], size = [], wav = [];
        const push = (p, c, s, w) => {
          wav.push(w ? w[0] : 0, w ? w[1] : 0, w ? w[2] : 0);
          const r = 1.2 + Math.random() * 2.6, u = Math.random() * 2 - 1, a = Math.random() * Math.PI * 2, q = Math.sqrt(1 - u * u);
          pos.push(p.x, p.y, p.z);
          from.push(p.x * 0.3 + Math.cos(a) * q * r * 1.4, p.y * 0.3 + u * r, p.z * 0.3 + Math.sin(a) * q * r);
          col.push(c.r, c.g, c.b); seed.push(Math.random()); size.push(s);
        };
        const nCount = (x) => Math.floor(x) + (Math.random() < x % 1 ? 1 : 0);
        const ab = V(0, 0, 0), ac = V(0, 0, 0);
        for (const [a, b, c, ca, cb, cc, w] of tris) {
          const area = ab.subVectors(b, a).cross(ac.subVectors(c, a)).length() / 2;
          for (let n = nCount(area * dTri * DENS); n > 0; n--) {
            let u = Math.random(), v = Math.random(); if (u + v > 1) { u = 1 - u; v = 1 - v; }
            const p = a.clone().addScaledVector(ab.subVectors(b, a), u).addScaledVector(ac.subVectors(c, a), v);
            push(p, ca.clone().lerp(cb, u).lerp(cc, v * 0.5), 0.8 + Math.random() * 0.8, w && [w[0] + (w[1] - w[0]) * u + (w[2] - w[0]) * v, w[3], w[4]]);
          }
        }
        for (const [a, b, c, w] of segs) {
          const L = a.distanceTo(b);
          for (let n = nCount(L * dLine * DENS); n > 0; n--) { const u = Math.random(); push(a.clone().lerp(b, u), c, 0.75 + Math.random() * 0.5, w && [w[0] + (w[1] - w[0]) * u, w[2], w[3]]); }
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
        g.setAttribute('aFrom', new THREE.Float32BufferAttribute(from, 3));
        g.setAttribute('aCol', new THREE.Float32BufferAttribute(col, 3));
        g.setAttribute('aSeed', new THREE.Float32BufferAttribute(seed, 1));
        g.setAttribute('aSize', new THREE.Float32BufferAttribute(size, 1));
        g.setAttribute('aWave', new THREE.Float32BufferAttribute(wav, 3));
        const pts = new THREE.Points(g, mat);
        pts.frustumCulled = false;
        return pts;
      },
    };
    return bag;
  }

  /* một chiếc lông: phiến thuôn từ gốc ra ngọn, rủ nhẹ; side = hướng bề rộng phiến */
  function feather(bag, base, dir, L, w, side, opt = {}) {
    const droop = opt.droop ?? 0.06, c0 = opt.c0 || LIGHT, c1 = opt.c1 || MID, sag = opt.sag || V(0, -1, 0);
    // round: ngọn bo tròn (phiến rộng tới gần ngọn rồi khép mềm) thay vì nhọn hoắt
    const prof = opt.round ? (t) => Math.pow(Math.sin(Math.PI * Math.min(1, 0.04 + t * 0.96)), 0.45) * (1 - 0.2 * t)
      : (t) => Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.08 + 0.02)), 0.75) * (1 - 0.35 * t);
    const at = (t, k) => base.clone().addScaledVector(dir, L * t).addScaledVector(sag, droop * L * t * t).addScaledVector(side, w * k * prof(t));
    const n = opt.round ? 10 : 6, left = [], right = [], quill = [];
    for (let i = 0; i <= n; i++) { const t = i / n; left.push(at(t, 1)); right.push(at(t, -0.62)); quill.push(at(t, 0.05)); }
    for (let i = 0; i < n; i++) {
      const ca = c0.clone().lerp(c1, i / n), cb = c0.clone().lerp(c1, (i + 1) / n);
      const t0 = i / n, t1 = (i + 1) / n;
      bag.tri(left[i], right[i], left[i + 1], ca, ca, cb, t0, t0, t1);
      bag.tri(left[i + 1], right[i], right[i + 1], cb, ca, cb, t1, t0, t1);
    }
    bag.line(left, LINE, true); bag.line(right, LINE, true);
    if (!opt.noQuill) bag.line(quill.slice(0, n - 1), LINE, true);
  }

  /* dải lông đuôi uốn theo đường cong, nằm trong mặt phẳng đứng của con hạc */
  function plume(bag, pts, w, pale = false) {
    const n = pts.length - 1, L = [], R = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, a = pts[Math.max(0, i - 1)], b = pts[Math.min(n, i + 1)];
      const s = b.clone().sub(a).normalize().cross(FWD).normalize();
      const k = w * Math.sin(Math.PI * Math.min(1, 0.15 + t * 0.95)) * (1 - 0.5 * t) + 0.004;
      L.push(pts[i].clone().addScaledVector(s, k)); R.push(pts[i].clone().addScaledVector(s, -k * 0.7));
    }
    for (let i = 0; i < n; i++) {
      const END = pale ? MID : DEEP, ca = LIGHT.clone().lerp(END, i / n), cb = LIGHT.clone().lerp(END, (i + 1) / n);
      const t0 = i / n, t1 = (i + 1) / n;
      bag.tri(L[i], R[i], L[i + 1], ca, ca, cb, t0, t0, t1); bag.tri(L[i + 1], R[i], R[i + 1], cb, ca, cb, t1, t0, t1);
    }
    bag.line(L, LINE, true); bag.line(R, LINE, true); if (!pale) bag.line(pts, LINE, true);
  }

  /* một bên cánh (sải theo +z), gốc ở vai. inner = cánh tay, outer = bàn cánh: vỗ hai khớp */
  function wing(mat) {
    const inner = new THREE.Group(), outer = new THREE.Group();
    const elbow = V(-0.08, 0.03, 0.8);
    outer.position.copy(elbow); inner.add(outer);
    const arm = new THREE.CatmullRomCurve3([V(0, 0, 0), V(-0.01, 0.05, 0.42), elbow]);
    const hand = new THREE.CatmullRomCurve3([V(0, 0, 0), V(0.12, 0.035, 0.5), V(-0.02, 0.02, 1.15)]);
    const bi = Bag(), bo = Bag();
    const sideOf = (d) => d.clone().cross(UP).normalize();
    const dirAt = (a) => V(-Math.cos(a), 0, Math.sin(a)); // a = 0: ra sau · a = 90°: ra ngoài
    const soft = { round: true, edge: 0.5 };
    // lông thứ cấp: xếp khít, đều, ngọn tròn; trên là hai lớp lông bao ngắn
    for (let i = 0; i <= 15; i++) { const t = i / 15, d = dirAt(0.06 + t * 0.14); bi.wave = { ph: i * 0.45, amp: 0.035 }; feather(bi, arm.getPoint(t).add(V(0, -0.01, 0)), d, 1.0 + 0.12 * Math.sin(t * 3), 0.12, sideOf(d), { ...soft, droop: 0.05 }); }
    bi.wave = null;
    for (let i = 0; i <= 12; i++) { const t = i / 12, d = dirAt(0.1 + t * 0.12); feather(bi, arm.getPoint(t).add(V(0.03, 0.025, 0)), d, 0.5, 0.11, sideOf(d), { ...soft, c1: mixc(0.45), droop: 0.02 }); }
    for (let i = 0; i <= 10; i++) { const t = i / 10, d = dirAt(0.14 + t * 0.12); feather(bi, arm.getPoint(t).add(V(0.06, 0.045, 0)), d, 0.24, 0.12, sideOf(d), { ...soft, c1: mixc(0.2), droop: 0.01, noQuill: true }); }
    bi.line(arm.getPoints(20));
    // lông sơ cấp: xoè vừa phải, xếp chồng, dài nhất ở giữa bàn cánh rồi ngắn dần ra mút → đầu cánh bo tròn mềm
    for (let i = 0; i <= 13; i++) {
      const t = i / 13, d = dirAt(0.22 + Math.pow(t, 1.15) * 0.82), L = 1.25 + 0.6 * Math.sin(Math.PI * Math.min(1, t * 0.8 + 0.12));
      bo.wave = { ph: i * 0.5 + 1, amp: 0.07 }; feather(bo, hand.getPoint(t).add(V(0, -0.012, 0)), d, L, 0.11, sideOf(d), { ...soft, c1: DEEP, droop: 0.09 });
    }
    bo.wave = null;
    for (let i = 0; i <= 10; i++) { const t = i / 10, d = dirAt(0.28 + t * 0.7); feather(bo, hand.getPoint(t * 0.94).add(V(0.04, 0.03, 0)), d, 0.4, 0.13, sideOf(d), { ...soft, c1: mixc(0.5), droop: 0.03, noQuill: true }); }
    bo.line(hand.getPoints(20));
    inner.add(bi.build(mat, 1900, 26)); outer.add(bo.build(mat, 1900, 26));
    return { inner, outer };
  }

  function crane(mat) {
    const root = new THREE.Group(), body = new THREE.Group();
    root.add(body);
    const M = (x, y, z, rz = 0, sx = 1, sy = 1, sz = 1) => new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromAxisAngle(FWD, rz), V(sx, sy, sz));
    // thân thon dài, ngực đầy ở phía trước; vân lông khắc nhẹ thành từng vảy cung (chỉ là nét, không lổn nhổn)
    const r = (t) => 0.27 * Math.pow(Math.sin(Math.PI * Math.min(0.999, Math.max(0.001, t))), 0.7) * (0.7 + 0.42 * Math.pow(t, 0.8));
    const prof = [];
    for (let i = 0; i <= 22; i++) { const t = i / 22; prof.push(new THREE.Vector2(r(t) + 0.001, -0.86 + t * 1.46)); }
    const bb = Bag();
    const lathe = new THREE.LatheGeometry(prof, 36); lathe.rotateZ(-Math.PI / 2); lathe.scale(1, 0.95, 0.8);
    bb.solid(lathe, LIGHT);
    const onBody = (x, a, lift = 1.015) => { const rr = r((x + 0.86) / 1.46) * lift; return V(x, Math.cos(a) * rr * 0.95, Math.sin(a) * rr * 0.8); };
    for (let row = 0; row < 6; row++) for (let k = -4; k <= 4; k++) { // vảy cung
      const x0 = 0.38 - row * 0.17, a0 = k * 0.36 + (row % 2) * 0.18, arc = [];
      for (let s = 0; s <= 8; s++) { const u = s / 8 - 0.5; arc.push(onBody(x0 - 0.07 * Math.cos(u * Math.PI), a0 + u * 0.34)); }
      bb.line(arc, MID);
    }
    for (const z of [0.06, -0.06]) bb.line([V(-0.42, -0.16, z), V(-0.95, -0.36, z * 1.2), V(-1.3, -0.44, z * 1.4)], DEEP); // chân
    body.add(bb.build(mat, 2600, 30));
    // cổ chữ S thon, hai nét viền mảnh
    const neckC = new THREE.CatmullRomCurve3([V(0.5, 0.1), V(0.72, 0.4), V(0.64, 0.76), V(0.82, 1.02), V(1.05, 1.09)]);
    const neck = new THREE.Group(), nb = Bag();
    nb.solid(new THREE.TubeGeometry(neckC, 48, 0.07, 12, false), LIGHT);
    for (const dz of [-0.06, 0.06]) nb.line(neckC.getPoints(40).map((p) => p.clone().add(V(0, 0, dz))), MID);
    neck.add(nb.build(mat, 3200, 30));
    // đầu theo hình chim mẫu 2D: đầu nhỏ tròn, mỏ thẳng vừa phải hé mở, mắt có viền,
    // một sợi mào rất dài vắt thẳng ra sau rồi cong hất ở ngọn, thêm sợi ngắn đi kèm; không có đỉnh son
    const head = new THREE.Group(), hb = Bag();
    head.position.set(1.08, 1.1, 0);
    hb.solid(new THREE.SphereGeometry(0.125, 18, 14), LIGHT, M(0, 0.01, 0, 0.15, 1.2, 1, 0.85));
    hb.solid(new THREE.SphereGeometry(0.085, 12, 10), LIGHT, M(0.06, -0.045, 0, 0, 1.1, 0.8, 0.8)); // má, họng
    hb.solid(new THREE.CylinderGeometry(0.003, 0.03, 0.3, 8), MID, M(0.26, 0.0, 0, -Math.PI / 2 + 0.05)); // mỏ trên
    hb.solid(new THREE.CylinderGeometry(0.003, 0.022, 0.25, 8), MID, M(0.24, -0.04, 0, -Math.PI / 2 - 0.16)); // mỏ dưới hé
    for (const z of [0.1, -0.1]) {
      hb.solid(new THREE.SphereGeometry(0.011, 6, 6), EYE, M(0.06, 0.025, z));
      const ring = []; for (let a = 0; a <= 12; a++) ring.push(V(0.06 + Math.cos(a / 12 * Math.PI * 2) * 0.03, 0.025 + Math.sin(a / 12 * Math.PI * 2) * 0.024, z));
      hb.line(ring, MID);
      hb.line([V(0.11, -0.015, z * 0.9), V(0.0, -0.045, z), V(-0.09, -0.025, z * 0.88)], MID); // nét má
    }
    hb.line([V(0.12, 0.0, 0), V(0.38, 0.002, 0)], MID); // khe mỏ
    hb.wave = { ph: 0.3, amp: 0.06 }; // mào phất phơ
    plume(hb, new THREE.CatmullRomCurve3([V(-0.03, 0.08), V(-0.3, 0.12), V(-0.62, 0.13), V(-0.86, 0.17), V(-0.96, 0.25), V(-0.92, 0.3)]).getPoints(30), 0.03, true);
    hb.line(new THREE.CatmullRomCurve3([V(-0.02, 0.07), V(-0.22, 0.13), V(-0.44, 0.19), V(-0.52, 0.25)]).getPoints(16), MID, true);
    head.add(hb.build(mat, 3200, 40));
    neck.add(head);
    body.add(neck);
    // đuôi phượng: chùm lông dài rủ, uốn lượn + lớp lông đuôi ngắn che gốc
    const tail = new THREE.Group(), tb = Bag();
    tail.position.set(-0.72, 0.02, 0);
    for (let i = 0; i < 9; i++) { // đuôi phượng như hình mẫu: dải lông mảnh, rất dài, quét xuống rồi hất ngọn
      const f = i / 8 - 0.5, len = 2.3 + (1 - Math.abs(f) * 1.6) * 1.3, z = f * 0.45, dn = 0.55 + f * 0.9;
      tb.wave = { ph: i * 0.75, amp: 0.2 + 0.05 * Math.abs(f) };
      plume(tb, new THREE.CatmullRomCurve3([V(0, 0, z * 0.15), V(-len * 0.28, -0.08 - dn * 0.15, z * 0.45), V(-len * 0.58, -0.3 - dn * 0.5, z * 0.85), V(-len * 0.82, -0.42 - dn * 0.72, z * 1.1), V(-len, -0.36 - dn * 0.7, z * 1.25)]).getPoints(34), 0.05);
    }
    for (let i = 0; i < 6; i++) { // sợi tơ mảnh xen giữa
      const f = i / 5 - 0.5, len = 2.6 + (1 - Math.abs(f)) * 1.0, dn = 0.6 + f * 0.8;
      tb.wave = { ph: i * 1.1 + 0.4, amp: 0.24 };
      tb.line(new THREE.CatmullRomCurve3([V(0, 0.02, f * 0.08), V(-len * 0.35, -0.12 - dn * 0.2, f * 0.3), V(-len * 0.7, -0.38 - dn * 0.6, f * 0.6), V(-len, -0.3 - dn * 0.78, f * 0.7)]).getPoints(30), MID, true);
    }
    tb.wave = null;
    for (let i = 0; i < 9; i++) { const f = i / 8 - 0.5, d = V(-1, -0.25 + f * 0.6, f * 0.4).normalize(); feather(tb, V(0.05, 0.02, f * 0.12), d, 0.55, 0.13, d.clone().cross(FWD).normalize()); }
    tail.add(tb.build(mat));
    body.add(tail);
    // hai cánh: bên phải sải +z, bên trái lật gương
    const R = wing(mat), L = wing(mat);
    R.inner.position.set(0.22, 0.2, 0.14); L.inner.position.set(0.22, 0.2, -0.14);
    L.inner.scale.z = -1;
    body.add(R.inner, L.inner);
    return { root, body, neck, head, tail, wings: [R, L] };
  }

  /* Hạt: từ đám mây (aFrom) tụ về đúng chỗ trên con hạc khi uForm 0 → 1, mỗi hạt lệch nhịp một chút */
  const VERT = `attribute vec3 aFrom, aCol, aWave; attribute float aSeed, aSize;
    uniform float uForm, uT, uPx, uFade; varying vec3 vC; varying float vO;
    void main(){
      float g = clamp(uForm*1.55 - aSeed*0.55, 0.0, 1.0); g = g*g*(3.0-2.0*g);
      vec3 sw = vec3(sin(aSeed*40.0+uT*2.0), cos(aSeed*31.0+uT*1.7), sin(aSeed*23.0+uT*2.3));
      // từng cọng lông gợn sóng riêng: sóng chạy từ gốc ra ngọn, ngọn lượn mạnh nhất, mỗi cọng lệch pha
      float wt = aWave.x, s = pow(wt, 1.4)*aWave.z, ph = uT*2.3 - wt*5.5 + aWave.y;
      vec3 tgt = position + vec3(sin(ph)*0.18, sin(ph), cos(uT*1.7 - wt*4.2 + aWave.y*1.3)*0.6)*s;
      vec3 p = mix(aFrom, tgt, g) + sw*(1.0-g)*g*0.9 + sw*0.006;
      vec4 mv = modelViewMatrix*vec4(p,1.0); gl_Position = projectionMatrix*mv;
      float tw = 0.78 + 0.22*sin(uT*5.0 + aSeed*90.0);
      gl_PointSize = min(18.0, uPx*aSize*tw*mix(1.6, 1.0, g)/-mv.z);
      vC = aCol; vO = uFade*mix(0.35, 0.9, g)*tw;
    }`;
  const FRAG = `varying vec3 vC; varying float vO;
    void main(){ float d = length(gl_PointCoord-0.5); if (d > 0.5) discard; float a = smoothstep(0.5, 0.12, d);
      gl_FragColor = vec4(vC, a*vO); }`;

  /* Vệt bụi sáng sau lưng: các hạt bám theo những vị trí cũ của con hạc */
  function trail(n) {
    const pos = new Float32Array(n * 3), jit = [], seed = new Float32Array(n), back = new Float32Array(n);
    for (let i = 0; i < n; i++) { jit.push(V(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5)); seed[i] = Math.random(); back[i] = Math.pow(Math.random(), 0.7); }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
    g.setAttribute('aBack', new THREE.BufferAttribute(back, 1));
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { uT: { value: 0 }, uPx: { value: 1 }, uFade: { value: 1 } },
      vertexShader: `attribute float aSeed, aBack; uniform float uT, uPx, uFade; varying float vO;
        void main(){ vec4 mv = modelViewMatrix*vec4(position,1.0); gl_Position = projectionMatrix*mv;
          gl_PointSize = uPx*(0.6+aSeed)*(1.0-0.6*aBack)/-mv.z; vO = uFade*(1.0-aBack)*(0.5+0.5*sin(uT*6.0+aSeed*70.0)); }`,
      fragmentShader: `varying float vO; void main(){ float d = length(gl_PointCoord-0.5); if (d > 0.5) discard;
          gl_FragColor = vec4(0.9, 0.78, 0.6, smoothstep(0.5, 0.0, d)*vO*0.8); }`,
    });
    const pts = new THREE.Points(g, m);
    pts.frustumCulled = false;
    const hist = [];
    return {
      pts, mat: m,
      update(p) {
        hist.unshift(p.clone()); if (hist.length > 70) hist.pop();
        for (let i = 0; i < n; i++) {
          const k = Math.min(hist.length - 1, Math.floor(back[i] * hist.length)), h = hist[k], s = 0.05 + back[i] * 0.55;
          pos[i * 3] = h.x + jit[i].x * s; pos[i * 3 + 1] = h.y + jit[i].y * s - back[i] * 0.25; pos[i * 3 + 2] = h.z + jit[i].z * s;
        }
        g.attributes.position.needsUpdate = true;
      },
    };
  }

  /* bụi vàng lơ lửng khắp cảnh */
  function dust(n) {
    const pos = [], seed = [];
    for (let i = 0; i < n; i++) { pos.push((Math.random() - 0.5) * 14, (Math.random() - 0.4) * 8, (Math.random() - 0.7) * 10); seed.push(Math.random()); }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('aSeed', new THREE.Float32BufferAttribute(seed, 1));
    const p = new THREE.Points(g, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { uT: { value: 0 }, uFade: { value: 0 }, uPx: { value: 1 } },
      vertexShader: `attribute float aSeed; uniform float uT; uniform float uPx; varying float vA;
        void main(){ vec3 p = position; p.y += sin(uT*0.4 + aSeed*20.0)*0.25 + uT*0.06*(aSeed-0.3); p.x += cos(uT*0.3 + aSeed*13.0)*0.2;
          vec4 mv = modelViewMatrix*vec4(p,1.0); gl_Position = projectionMatrix*mv;
          vA = 0.35 + 0.65*abs(sin(uT*(0.8+aSeed) + aSeed*40.0)); gl_PointSize = uPx*(0.6+aSeed*1.2)/-mv.z; }`,
      fragmentShader: `uniform float uFade; varying float vA;
        void main(){ float d = length(gl_PointCoord-0.5); if (d > 0.5) discard; gl_FragColor = vec4(0.9, 0.8, 0.64, smoothstep(0.5, 0.0, d)*vA*uFade*0.7); }`,
    }));
    p.frustumCulled = false;
    return p;
  }

  const clamp01 = (t) => Math.min(1, Math.max(0, t));
  const ease = (t) => { t = clamp01(t); return t * t * (3 - 2 * t); };
  const inOut = (t) => { t = clamp01(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };

  App.crane3d = (canvas, opts = {}) => {
    if (!window.THREE) return null;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch { return null; }
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(lowCPU ? 1.5 : 2, window.devicePixelRatio || 1));
    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(32, 1, 0.1, 80);
    const k = Number(opts.speed) || 1;

    const mats = [], trails = [];
    const birds = [0, 1].map(() => {
      const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: VERT, fragmentShader: FRAG,
        uniforms: { uForm: { value: 0 }, uT: { value: 0 }, uPx: { value: 1 }, uFade: { value: 1 } } });
      mats.push(mat);
      const b = crane(mat);
      b.root.scale.setScalar(0.46);
      scene.add(b.root);
      const tr = trail(lowCPU ? 260 : 520); trails.push(tr); scene.add(tr.pts);
      return b;
    });
    const motes = dust(160); scene.add(motes);

    /* đường bay: hai con vào từ hai phía, lượn trọn một vòng quấn quanh nhau, lúc con trên con dưới, lướt qua nhau, vòng siết dần
       rồi dừng đối mặt, mỏ gần chạm. Hai con luôn ở hai đầu vòng tròn nên không va vào nhau. */
    const orbit = (i) => {
      const end = i ? 0 : Math.PI, TURN = Math.PI * 2; // một vòng quấn quanh nhau
      const at = (p, out) => {
        const q = 1 - Math.min(1, Math.max(0, p)), th = end + q * TURN, r = 1.05 + 5.2 * Math.pow(q, 1.5);
        return out.set(Math.cos(th) * r, 1.05 + 0.75 * q * Math.sin(th * 2 + i * Math.PI) - 0.5 * q * q, Math.sin(th) * r * 0.75 - 4 * q * q * q);
      };
      const a = V(0, 0, 0), b = V(0, 0, 0);
      return { getPoint: at, getTangent: (p, out) => out.subVectors(at(p + 0.004, b), at(p - 0.004, a)).normalize() };
    };
    const paths = [orbit(0), orbit(1)];
    let aspect = 1, pxScale = 1;
    const resize = () => {
      const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = aspect = w / h;
      camera.updateProjectionMatrix();
      pxScale = (renderer.getPixelRatio() * h) / (2 * Math.tan((camera.fov * Math.PI) / 360)) * 0.012;
      mats.forEach((m) => { m.uniforms.uPx.value = pxScale; });
      trails.forEach((t) => { t.mat.uniforms.uPx.value = pxScale * 1.6; });
      motes.material.uniforms.uPx.value = pxScale * 2.2;
    };
    resize();
    addEventListener('resize', resize);

    let raf = 0, last = 0, t = 0, paused = false;
    const phase = [0, 0.7]; // pha vỗ cánh cộng dồn: đổi nhịp mà không giật
    const fly = 4.2, delay = 0.1, hover = 1.4; // tới nơi rồi vẫn vỗ cánh tại chỗ một lúc mới đậu hẳn // giây
    const tmp = V(0, 0, 0), wp = V(0, 0, 0);
    function frame(now) {
      if (paused) return;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016; // máy chậm vẫn mượt, đúng thời lượng
      last = now; t += dt * k;
      // máy quay: tiến dần vào + lượn nhẹ sang ngang; màn dọc hẹp thì lùi xa hơn
      // màn dọc hẹp (điện thoại): lùi máy quay đủ xa để thấy trọn cánh và đuôi hai con (mỗi bên rộng ~2,7 đơn vị),
      // rồi nâng điểm nhìn để đôi chim vẫn nằm phía trên chữ lồng
      const tanH = Math.tan((camera.fov * Math.PI) / 360), far = Math.max(1, 2.75 / (8.6 * tanH * aspect)), c = inOut(t / 5.2);
      const z = (13.5 - 4.9 * c) * far, rise = aspect < 0.8 ? 0.26 : 0.18;
      camera.position.set(Math.sin((1 - c) * 1.1) * 2.6 * far, 1.05 - rise * z * tanH + 0.3 - 0.5 * c, z);
      camera.lookAt(0, 1.05 - rise * z * tanH + 0.04 * Math.sin(t * 0.5), 0);
      motes.material.uniforms.uT.value = t;
      motes.material.uniforms.uFade.value = ease(t / 1.5);
      birds.forEach((b, i) => {
        const s = i ? -1 : 1, u = clamp01((t - delay) / fly), p = inOut(u) * 0.7 + u * 0.3, path = paths[i];
        mats[i].uniforms.uT.value = t;
        mats[i].uniforms.uForm.value = ease((t - 0.1) / 3.2);
        path.getPoint(p, b.root.position);
        const settle = ease((t - delay - fly * 0.7) / (fly * 0.42));
        const ws = ease((t - delay - fly - hover) / 0.9); // cánh: vỗ mạnh tại chỗ rồi mới giơ cao, phẩy nhẹ
        path.getTangent(Math.min(0.999, p), tmp);
        const yawFly = Math.atan2(-tmp.z, tmp.x), yawEnd = i ? Math.PI + 0.42 : -0.42; // đối mặt, hơi xoay ra phía khách
        let dy = yawEnd - yawFly; dy = Math.atan2(Math.sin(dy), Math.cos(dy));
        b.root.rotation.y = yawFly + dy * settle;
        b.root.rotation.x = -0.38 * (1 - settle) * Math.min(1, u * 3); // nghiêng cánh vào tâm vòng lượn
        b.root.rotation.z = tmp.y * 0.4 * (1 - settle) + 0.42 * settle; // đậu rồi thì ngẩng ngực, đuôi rủ xuống như hình mẫu
        // vỗ cánh mềm khi bay; đậu rồi thì hai cánh giơ cao, chỉ phẩy nhẹ (dáng đôi hạc chầu nhau)
        const hk = settle * (1 - ws); // đoạn vỗ tại chỗ
        const rate = 4.4 - 1.4 * settle - 1.6 * ws, amp = 0.62 + 0.36 * hk - 0.5 * ws; // tới nơi: vỗ chậm, sải rộng, đập sâu xuống
        phase[i] += dt * k * rate;
        const ph = phase[i], sw = Math.sin(ph), stroke = sw * (0.82 + 0.18 * sw); // cụp xuống nhanh, nâng lên êm hơn
        const flap = stroke * amp + 0.28 * settle + 1.02 * ws, fold = Math.sin(ph - 1.1) * amp * (0.6 + 0.25 * hk) - 0.1 * ws; // bàn cánh trễ nhịp, uốn mềm
        b.wings.forEach((w, j) => { // cánh trái đã lật gương nên quay ngược dấu
          w.inner.rotation.x = (j ? 1 : -1) * (flap - 0.05);
          w.outer.rotation.x = -fold; w.outer.rotation.y = -0.12 + Math.cos(ph) * (0.1 + 0.1 * hk);
        });
        b.root.position.y += Math.sin(t * 1.5 + i) * 0.05 * ws - Math.sin(ph) * 0.06 * (1 - ws);
        b.neck.rotation.z = -0.34 * settle + Math.sin(t * 1.2 + i) * 0.025;
        b.head.rotation.z = -0.12 * settle;
        b.tail.rotation.y = Math.sin(t * 1.0 + i * 2) * 0.1;
        b.tail.rotation.z = Math.sin(ph - 1.6) * 0.06 + 0.04 * settle;
        // vệt bụi: bám theo gốc đuôi, mờ dần khi đã đậu
        b.root.updateMatrixWorld();
        trails[i].update(wp.set(-0.7, 0, 0).applyMatrix4(b.root.matrixWorld));
        trails[i].mat.uniforms.uT.value = t;
        trails[i].mat.uniforms.uFade.value = 1 - 0.85 * ws;
      });
      renderer.render(scene, camera);
      raf = requestAnimationFrame(frame);
    }
    return {
      start() { paused = false; last = 0; t = 0; phase[0] = 0; phase[1] = 0.7; raf = requestAnimationFrame(frame); },
      pause() { paused = true; cancelAnimationFrame(raf); },
      dispose() {
        paused = true; cancelAnimationFrame(raf);
        removeEventListener('resize', resize);
        scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose?.(); });
        renderer.dispose(); renderer.forceContextLoss();
      },
    };
  };
})();
