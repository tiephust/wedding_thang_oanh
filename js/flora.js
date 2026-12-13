/* HOA PHÁC THẢO: linh lan (theo thiệp Canva) + hoa đào, vẽ bằng SVG nên tự "phác" từng nét khi cuộn tới.
   Màu nét: --flora-red (chuông hoa), --flora-silver (lá, cành) trong css/canva.css.
   Thêm/bớt hoa: sửa các bố cục trong ART ở cuối file (hàm tulip() giờ vẽ nhành linh lan, giữ tên cũ cho các bố cục). */
(function () {
  let seed = 7, order = 0;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const j = (v, a = 1.2) => +(v + (rnd() - 0.5) * a).toFixed(1);
  const P = (d, cls, w = 1) => `<path pathLength="1" class="${cls}" d="${d}" stroke-width="${w}" style="--i:${order++}"/>`;
  // một nét chính + một nét mờ lệch nhẹ, cho ra cảm giác bút chì
  const sketch = (d, cls, w = 1.15) => P(d, cls + ' fl-fill', w) + P(d.replace(/-?\d+(\.\d+)?/g, (n) => j(+n, 1.7)), cls + ' fl-soft', w * 0.6);
  const G = (x, y, s, r, html, flip) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})">${html}</g>`;

  /* nhành linh lan: cuống hoa uốn cong như móc câu, từng chuông nhỏ rủ xuống dọc cuống.
     (x, y) là đầu cành; kind: 'cup' nhành vừa · 'open' nhành dài nhiều chuông · 'bud' nhành non toàn nụ */
  function tulip(x, y, s = 1, r = 0, kind = 'cup', flip = false) {
    let o = '';
    const H = (d) => P(d, 'fl-red fl-hatch', 0.55);
    const len = kind === 'open' ? 1.15 : kind === 'bud' ? 0.8 : 1;
    const c = [[0, 0], [2 * len, -46 * len], [16 * len, -92 * len], [56 * len, -104 * len]];
    const bez = (t) => [0, 1].map((k) => (1 - t) ** 3 * c[0][k] + 3 * (1 - t) ** 2 * t * c[1][k] + 3 * (1 - t) * t * t * c[2][k] + t ** 3 * c[3][k]);
    o += P(`M0,0 C${c[1]} ${c[2]} ${c[3]}`, 'fl-silver', 1.1) + P(`M1.5,0 C${c[1][0] + 1.5},${c[1][1]} ${c[2][0] + 1},${c[2][1] + 1.5} ${c[3]}`, 'fl-silver fl-soft', 0.6);
    const n = kind === 'open' ? 7 : kind === 'bud' ? 4 : 6;
    for (let i = 0; i < n; i++) {
      const t = 0.3 + (i / (n - 1)) * 0.66, [px, py] = bez(t);
      const k = (kind === 'bud' ? 0.62 : 1) * (1.08 - i * 0.07) * (kind === 'open' ? 1.12 : 1); // chuông nhỏ dần về ngọn
      const side = i % 2 ? 1 : -1, dx = side * 3 * (1 - t) + 4 * t, drop = (11 + 5 * (1 - t)) * Math.min(1.2, k + 0.2);
      const bx = +(px + dx).toFixed(1), by = +(py + drop).toFixed(1);
      o += P(`M${px.toFixed(1)},${py.toFixed(1)} Q${(px + dx * 0.2).toFixed(1)},${(py + drop * 0.25).toFixed(1)} ${bx},${by}`, 'fl-silver', 0.8);
      const bud = kind === 'bud' ? i > 0 : i >= n - 2;
      const w = 9 * k, h = 13 * k;
      const B = (ax, ay) => `${(bx + ax * w).toFixed(1)},${(by + ay * h).toFixed(1)}`;
      if (bud) {
        o += sketch(`M${B(0, 0)} C${B(-0.75, 0.15)} ${B(-0.7, 0.9)} ${B(0, 0.95)} C${B(0.7, 0.9)} ${B(0.75, 0.15)} ${B(0, 0)} Z`, 'fl-red', 1);
      } else {
        // chuông: vai tròn, thân phình, miệng loe có sáu khía
        o += sketch(`M${B(0, 0)} C${B(-0.85, 0.02)} ${B(-1, 0.55)} ${B(-0.88, 0.86)} L${B(-1.14, 1.06)} C${B(-0.86, 1)} ${B(-0.72, 1.18)} ${B(-0.48, 1.03)} C${B(-0.26, 1.2)} ${B(0.18, 1.2)} ${B(0.4, 1.03)} C${B(0.66, 1.18)} ${B(0.82, 1)} ${B(1.12, 1.06)} L${B(0.88, 0.86)} C${B(1, 0.55)} ${B(0.85, 0.02)} ${B(0, 0)} Z`, 'fl-red', 1.05);
        o += H(`M${B(-0.3, 0.12)} C${B(-0.55, 0.4)} ${B(-0.55, 0.7)} ${B(-0.45, 0.95)}`) + H(`M${B(0.25, 0.12)} C${B(0.45, 0.4)} ${B(0.45, 0.7)} ${B(0.32, 0.95)}`);
      }
    }
    return G(x, y, s, r, o, flip);
  }

  // cuống: hai nét gần song song từ gốc (x0,y0) lên hoa (x1,y1)
  const stem = (x0, y0, cx, cy, x1, y1, w = 2.4) =>
    P(`M${x0 - w},${y0} Q${cx - w},${cy} ${x1 - w * 0.6},${y1}`, 'fl-silver', 1) + P(`M${x0 + w},${y0} Q${cx + w},${cy} ${x1 + w * 0.6},${y1}`, 'fl-silver', 0.8);

  // lá dài: đường giữa là cung bậc 2, phình giữa, nhọn đầu
  function leaf(x0, y0, cx, cy, x1, y1, w) {
    const at = (t, off) => {
      const u = 1 - t, x = u * u * x0 + 2 * u * t * cx + t * t * x1, y = u * u * y0 + 2 * u * t * cy + t * t * y1;
      const dx = 2 * u * (cx - x0) + 2 * t * (x1 - cx), dy = 2 * u * (cy - y0) + 2 * t * (y1 - cy), l = Math.hypot(dx, dy) || 1;
      return [+(x - (dy / l) * off).toFixed(1), +(y + (dx / l) * off).toFixed(1)];
    };
    const wd = (t) => w * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.8)), 0.8) * (1 - 0.25 * t);
    const line = (k, a, b, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const t = a + ((b - a) * i) / n; return at(t, wd(t) * k); });
    const D = (p) => 'M' + p.map((q) => q.join(',')).join(' L');
    let o = sketch(D([...line(1, 0, 1), ...line(-1, 1, 0)]) + ' Z', 'fl-silver', 1.05);
    o += P(D(line(0.06, 0.02, 0.97)), 'fl-silver', 0.8);
    for (const k of [0.35, 0.66, -0.35, -0.68]) o += P(D(line(k, 0.08 + rnd() * 0.12, 0.62 + rnd() * 0.25)), 'fl-silver fl-hatch', 0.5);
    return o;
  }

  function dao(x, y, s = 1, r = 0, squash = 0.85) { // hoa đào năm cánh
    let o = '';
    for (let i = 0; i < 5; i++) {
      const a = i * 72 + rnd() * 8;
      o += `<g transform="scale(1 ${squash}) rotate(${a})">${sketch('M0,-2 C-15,-8 -20,-27 -9,-36 C-5,-35 -2,-33 0,-31 C3,-33 6,-36 10,-36 C20,-27 15,-8 0,-2 Z', 'fl-red', 1)}${P('M-1,-6 C-6,-14 -8,-22 -6,-29', 'fl-red fl-hatch', 0.5)}${P('M1,-6 C5,-14 7,-21 6,-28', 'fl-red fl-hatch', 0.5)}</g>`;
    }
    for (let i = 0; i < 11; i++) {
      const a = rnd() * 6.28, l = 9 + rnd() * 8, X = Math.cos(a) * l, Y = Math.sin(a) * l * squash;
      o += P(`M0,0 Q${j(X * 0.4, 3)},${j(Y * 0.4, 3)} ${j(X)},${j(Y)}`, 'fl-silver', 0.7) + `<circle class="fl-dot" cx="${j(X, 0)}" cy="${j(Y, 0)}" r="1.5" style="--i:${order++}"/>`;
    }
    return G(x, y, s, r, o);
  }
  const bud = (x, y, s, r) => G(x, y, s, r, sketch('M0,0 C-9,-4 -11,-17 0,-25 C11,-17 9,-4 0,0 Z', 'fl-red', 1) + P('M0,-1 C-4,-9 -2,-18 0,-24', 'fl-red fl-hatch', 0.6) + P('M-6,-5 C-3,2 3,2 6,-5', 'fl-silver', 1));
  const twig = (d, w = 1.5) => P(d, 'fl-silver', w) + P(d.replace(/-?\d+(\.\d+)?/g, (n) => j(+n, 2.4)), 'fl-silver fl-soft', w * 0.5);
  const small = (x, y, s, r) => G(x, y, s, r, leaf(0, 0, 8, -14, 2, -34, 6.5));

  const ART = {
    // cành đào rủ từ góc trên
    canhDao: () => `${twig('M-10,18 C60,34 120,40 176,86 C204,110 214,140 240,160', 2)}${twig('M96,44 C130,30 168,30 206,44')}${twig('M150,68 C150,104 138,130 118,152')}${twig('M196,104 C230,104 252,96 280,80', 1.1)}
      ${small(40, 28, 0.9, 150)}${small(70, 34, 0.8, 30)}${small(128, 34, 0.85, 10)}${small(150, 112, 0.8, 110)}${small(226, 146, 0.9, 70)}${small(214, 104, 0.75, 170)}${small(180, 34, 0.7, 25)}
      ${dao(108, 60, 1, 12)}${dao(176, 100, 1.15, 40, 0.92)}${dao(34, 52, 0.85, 0, 0.7)}${dao(212, 44, 0.8, 70, 0.75)}${dao(116, 156, 0.72, 20, 0.8)}
      ${bud(246, 166, 0.9, 125)}${bud(284, 78, 0.85, 60)}${bud(146, 128, 0.6, 200)}${bud(242, 100, 0.6, 80)}`,
    // chùm linh lan mọc từ góc phải dưới
    chumTulip: () => `${leaf(400, 420, 352, 300, 250, 236, 25)}${leaf(420, 420, 452, 300, 470, 196, 24)}${stem(404, 420, 372, 300, 320, 186)}${stem(420, 420, 430, 300, 424, 158)}${stem(398, 420, 330, 350, 236, 310)}
      ${tulip(424, 160, 0.98, 4, 'cup')}${tulip(320, 188, 0.86, -22, 'open')}${tulip(237, 311, 0.7, -56, 'bud')}${leaf(392, 424, 338, 366, 276, 372, 17)}${leaf(430, 424, 474, 360, 486, 300, 18)}`,
    // album: bụi linh lan góc trái + một cành góc phải
    bui: () => `${leaf(40, 430, 4, 320, 20, 190, 26)}${leaf(66, 430, 120, 330, 206, 280, 26)}${stem(54, 430, 70, 300, 96, 178)}${stem(60, 430, 120, 330, 190, 250)}${stem(46, 430, 20, 340, 14, 262)}
      ${tulip(96, 180, 1.12, 8, 'open')}${tulip(191, 251, 0.86, 34, 'cup')}${tulip(14, 264, 0.8, -10, 'bud')}${leaf(58, 432, 120, 400, 176, 408, 18)}
      ${stem(490, 330, 440, 290, 396, 246)}${stem(490, 300, 466, 230, 440, 172)}${leaf(490, 336, 430, 330, 372, 356, 18)}${tulip(396, 248, 0.72, -40, 'cup')}${tulip(440, 174, 0.6, -18, 'bud')}`,
    // hàng linh lan ở chân trang
    hang: () => `${stem(70, 430, 74, 360, 60, 268)}${stem(150, 430, 150, 340, 168, 226)}${stem(250, 430, 246, 360, 236, 282)}${stem(330, 430, 330, 330, 344, 214)}${stem(420, 430, 424, 350, 438, 276)}
      ${leaf(84, 430, 120, 350, 110, 280, 18)}${leaf(140, 430, 96, 360, 92, 320, 15)}${leaf(166, 430, 214, 350, 206, 250, 20)}${leaf(240, 430, 270, 360, 296, 320, 17)}${leaf(320, 430, 286, 340, 290, 250, 19)}${leaf(346, 430, 392, 350, 396, 270, 19)}${leaf(60, 430, 20, 370, 18, 290, 17)}${leaf(432, 430, 470, 370, 474, 300, 17)}
      ${tulip(60, 270, 0.78, -6, 'cup')}${tulip(168, 228, 0.92, 8, 'open')}${tulip(236, 284, 0.66, -4, 'bud')}${tulip(344, 216, 0.95, 5, 'cup')}${tulip(438, 278, 0.76, 10, 'open', true)}`,
    // bó linh lan thò ra khỏi phong bì (khung 600x520)
    bo: () => `${leaf(250, 520, 190, 360, 120, 250, 30)}${leaf(380, 520, 450, 360, 520, 280, 30)}${stem(270, 520, 220, 340, 180, 210, 3)}${stem(300, 520, 300, 320, 306, 160, 3)}${stem(340, 520, 400, 340, 430, 220, 3)}${stem(250, 520, 150, 400, 80, 340, 2.6)}${stem(360, 520, 480, 420, 540, 372, 2.6)}
      ${tulip(82, 342, 0.9, -40, 'bud')}${tulip(540, 374, 0.9, 42, 'bud')}${tulip(180, 212, 1.22, -16, 'open')}${tulip(430, 222, 1.22, 18, 'cup')}${tulip(306, 162, 1.3, 2, 'cup')}${leaf(290, 520, 250, 400, 236, 300, 22)}${leaf(330, 520, 366, 400, 372, 310, 22)}`,
    // một bông đơn
    bong: () => `${stem(60, 200, 62, 150, 56, 112)}${leaf(62, 200, 96, 150, 100, 92, 13)}${leaf(58, 200, 24, 160, 20, 112, 12)}${tulip(56, 114, 0.95, -3, 'cup')}`,
  };
  const BOX = { canhDao: '0 0 300 190', chumTulip: '200 40 300 380', bui: '0 30 480 400', hang: '0 90 490 340', bo: '0 0 600 520', bong: '0 0 120 200' };

  App.flora = (name, cls = '') => {
    seed = 7 + name.length * 131; order = 0;
    const body = ART[name]();
    return `<svg class="flora ${cls}" viewBox="${BOX[name]}" style="--n:${order}" aria-hidden="true" focusable="false">${body}</svg>`;
  };

  /* Phác nét khi vào khung nhìn */
  App.initFlora = () => {
    const all = App.$$('.flora');
    if (App.reducedMotion() || !('IntersectionObserver' in window)) return all.forEach((e) => e.classList.add('drawn', 'done'));
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      e.target.classList.add('drawn');
      setTimeout(() => e.target.classList.add('done'), 5200); // bỏ transition cho nhẹ máy
    }), { threshold: 0.12 });
    all.filter((e) => !e.closest('.op')).forEach((e) => { e.classList.add('wait'); io.observe(e); });
  };
})();
