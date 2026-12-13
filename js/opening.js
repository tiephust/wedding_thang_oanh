/* MÀN MỞ THIỆP: cảnh mở -> hai cánh cửa khép lại, đóng con dấu sáp T&O
   -> chạm (hoặc vuốt ngang) thì hai cánh kéo sang hai bên, lộ ra trang thật.
   Cảnh mở 'hac' (mặc định): trống đồng xoay chậm, đôi chim hạc bay từ hai phía vào gặp nhau quanh chữ lồng.
   Cảnh 'chim' | 'cay' | 'tim': hạt sáng 3D (intro3d.js). CSS: css/opening.css, css/canva.css */
(function () {
  const C = window.CONFIG, op = C.effects.opening, q = new URLSearchParams(location.search);
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const anim = (el, frames, o) => el.animate(frames, { fill: 'forwards', easing: 'cubic-bezier(.45,.05,.25,1)', ...o }).finished.catch(() => {});

  /* Túi phong thư dùng ở phần đếm ngược */
  App.envelope = {
    pocket: (w, h) => `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient id="pkL" x1="0" x2="1"><stop offset="0" stop-color="#fbf6ec"/><stop offset="1" stop-color="#efe4d2"/></linearGradient>
      <linearGradient id="pkR" x1="1" x2="0"><stop offset="0" stop-color="#faf4e9"/><stop offset="1" stop-color="#ede1cd"/></linearGradient>
      <linearGradient id="pkB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffcf5"/><stop offset="1" stop-color="#f4ead9"/></linearGradient></defs>
      <path d="M0,0 L${w * 0.52},${h * 0.5} L0,${h} Z" fill="url(#pkL)"/><path d="M${w},0 L${w * 0.48},${h * 0.5} L${w},${h} Z" fill="url(#pkR)"/>
      <path d="M0,${h} L${w * 0.44},${h * 0.43} Q${w * 0.5},${h * 0.37} ${w * 0.56},${h * 0.43} L${w},${h} Z" fill="#8a6a48" opacity=".28" transform="translate(0 -5)"/>
      <path d="M0,${h} L${w * 0.44},${h * 0.44} Q${w * 0.5},${h * 0.38} ${w * 0.56},${h * 0.44} L${w},${h} Z" fill="url(#pkB)" stroke="#e3d3bb" stroke-width="1"/></svg>`,
  };

  const word = (k) => App.esc(op.words?.[k] || '');
  const A = C.art || {};
  const pic = (src, cls) => src ? `<img class="${cls}" src="${App.esc(src)}" alt="" draggable="false">` : '';
  /* Cảnh mở "hac": trống đồng xoay chậm, đôi hạc bay từ hai phía vào gặp nhau quanh chữ lồng */
  /* Mặt trống đồng vẽ bằng SVG (nét sepia): ngôi sao 14 cánh, các vành hoa văn, vành chim Lạc và vành chim hạc bay ngược chiều kim đồng hồ */
  App.drum = (cls = '') => {
    const ring = (r, w = 0.6, o = 1) => `<circle r="${r}" stroke-width="${w}" opacity="${o}"/>`;
    const around = (n, r, html, rot = 90, a0 = 0) => Array.from({ length: n }, (_, i) => {
      const a = a0 + (360 / n) * i;
      return `<g transform="rotate(${a.toFixed(2)}) translate(${r} 0) rotate(${rot})">${html}</g>`;
    }).join('');
    const star = Array.from({ length: 28 }, (_, i) => {
      const a = (Math.PI * 2 * i) / 28 - Math.PI / 2, r = i % 2 ? 6.5 : 19.5;
      return `${(Math.cos(a) * r).toFixed(2)},${(Math.sin(a) * r).toFixed(2)}`;
    }).join(' ');
    // chim Lạc: mỏ dài, cánh xoè, đuôi chẻ
    const lac = '<path d="M-9,0 C-5,-1.8 0,-2 3.5,-1 L10,-2.2 L4.5,0.6 C1.5,1.6 -3.5,1.8 -9,0 Z M-2.5,-1 C-4,-5.5 -7.5,-7.5 -11,-8 C-7.5,-5 -6.5,-3 -5.5,-1 M-9,0 L-13,2.4 M-9,0 L-13.2,-0.8" stroke-width=".55"/>';
    // chim hạc: cổ dài cong, cánh dang rộng
    const hac = '<path d="M-14,1 C-8,-1 -2,-1 3,-2 C6,-4 8,-8 11,-9 L15,-9.6 L11.5,-8 C9.5,-6 8,-2.5 5,0.5 C0,3 -7,3 -14,1 Z M-1,-1.5 C-4,-8 -10,-12 -16,-13 C-11,-8.5 -8,-5 -6,-1 M-1,1.5 C-3,6 -7,9 -12,10 C-8,6.5 -6,4 -5,2 M-14,1 L-19,3 M-14,1 L-19,-0.5" stroke-width=".6"/>';
    const ticks = (n, r1, r2) => around(n, 0, `<path d="M${r1},0 L${r2},0" stroke-width=".45"/>`, 0);
    const dots = (n, r, s = 0.9) => around(n, r, `<circle r="${s}" fill="currentColor" stroke="none"/>`, 0);
    const eyes = (n, r) => around(n, r, '<circle r="2.4" stroke-width=".45"/><circle r=".8" fill="currentColor" stroke="none"/>', 0);
    const zig = (n, r1, r2) => `<path stroke-width=".45" d="${Array.from({ length: n + 1 }, (_, i) => {
      const a = (Math.PI * 2 * i) / n, r = i % 2 ? r2 : r1;
      return `${i ? 'L' : 'M'}${(Math.cos(a) * r).toFixed(2)},${(Math.sin(a) * r).toFixed(2)}`;
    }).join(' ')}"/>`;
    return `<svg class="drum ${cls}" viewBox="-100 -100 200 200" aria-hidden="true" fill="none" stroke="currentColor">
      ${ring(98, 0.9)}${ring(95)}${dots(90, 96.5, 0.55)}${ring(92)}
      <g class="drum-spin-a">${around(8, 81, hac, 90, 10)}</g>
      ${ring(70)}${ticks(120, 66.5, 69.5)}${ring(66)}
      ${eyes(24, 61)}${ring(56.5, 0.5)}${zig(72, 50, 54)}${ring(47.5, 0.5)}
      ${dots(48, 45, 0.7)}${ring(43)}
      <g class="drum-spin-b">${around(10, 33, lac, 90, 0)}</g>
      ${ring(24)}${ticks(56, 21.5, 23.5)}${ring(21, 0.5)}
      <polygon points="${star}" stroke-width=".6" fill="currentColor" fill-opacity=".14"/>${ring(5.5, 0.6)}<circle r="2.2" fill="currentColor" stroke="none"/>
    </svg>`;
  };

  const hacMarkup = () => `<div class="op-hac" aria-hidden="true">
      ${App.drum('oh-drum')}
      <div class="oh-ring"></div>
      <canvas class="oh-gl"></canvas>
      <div class="oh-fly oh-fly-l">${pic(A.cranes?.[1], 'oh-crane')}</div>
      <div class="oh-fly oh-fly-r">${pic(A.cranes?.[3], 'oh-crane')}</div>
      ${pic(A.mono, 'oh-mono')}
    </div>`;
  const markup = (style) => {
    // mỗi cánh mang nửa của cùng một bức: khép lại thì liền, mở ra thì tách đôi
    // góc trên trái + dưới phải: mặt trống đồng vẽ nét đầy đủ, tâm đặt ngay góc nên mép cửa cắt đúng một phần tư
    const deco = A.cranes ? `${App.drum('dr-drum dr-drum-tl')}${App.drum('dr-drum dr-drum-br')}
        ${pic(A.cranes?.[1], 'dr-crane dr-crane-l')}${pic(A.cranes?.[3], 'dr-crane dr-crane-r')}`
      : `${App.flora('chumTulip', 'dr-fl dr-fl-l')}${App.flora('chumTulip', 'dr-fl dr-fl-r')}`;
    const art = `<div class="dr-art">
        ${deco}
        <div class="dr-top"><span class="dr-save">${App.esc(C.saveTheDate.title)}</span><b>${App.esc(C.groom)} &amp; ${App.esc(C.bride)}</b><em>${App.formatDate(C.countdown.eve || C.countdown.date)}</em></div>
        <div class="dr-guest"><small>${App.esc(C.invitation.prefix)}</small><strong>${App.esc(q.get('khach') || C.invitation.guest)}</strong></div>
      </div>`;
    return `
    <div class="op${style === 'hac' ? ' op-hac-style' : ''}" id="op" role="dialog" aria-label="Thiệp mời cưới">
      ${style === 'hac' ? hacMarkup() : '<canvas class="op-gl" aria-hidden="true"></canvas>'}
      <div class="op-words" aria-hidden="true"><p>${word(0)}</p><p>${word(1)}</p></div>
      <div class="op-doors" hidden>
        <div class="dr dr-r" aria-hidden="true">${art}</div>
        <div class="dr dr-l">${art}</div>
        <button type="button" class="dr-seal" aria-label="Mở thiệp"></button>
        <p class="op-hint">Chạm để mở thiệp</p>
      </div>
      <button type="button" class="op-skip">Bỏ qua</button>
    </div>`;
  };

  App.initOpening = () => {
    const finish = () => {
      document.documentElement.classList.remove('pre-open');
      App.isOpen = true;
      App.emit('opened');
    };
    if (!op.enabled || App.reducedMotion()) return finish();

    const style = ['hac', 'chim', 'cay', 'tim'].includes(q.get('mo')) ? q.get('mo') : op.style || 'hac';
    document.documentElement.classList.add('pre-open');
    document.body.insertAdjacentHTML('beforeend', markup(style));
    App.lockScroll(true);
    history.scrollRestoration = 'manual';
    scrollTo({ top: 0, behavior: 'instant' });

    const root = App.$('#op'), $ = (s) => App.$(s, root);
    const doors = $('.op-doors'), L = $('.dr-l'), R = $('.dr-r'), seal = $('.dr-seal'), words = App.$$('.op-words p', root);
    if (A.seal) seal.style.backgroundImage = `url("${A.seal}")`;
    let gl = null, shown = false, opening = false, closed = false, auto = 0, ready = false, wanted = false;

    const showDoors = async () => {
      if (shown) return;
      shown = true;
      doors.hidden = false;
      $('.op-skip').classList.add('gone');
      words.forEach((w) => w.classList.remove('on'));
      const shut = { duration: 950, easing: 'cubic-bezier(.3,0,.15,1)' };
      anim(L, [{ transform: 'translateX(-102%)' }, { transform: 'none' }], shut);
      await anim(R, [{ transform: 'translateX(102%)' }, { transform: 'none' }], shut);
      if (closed) return;
      gl?.pause(); // cửa đã che kín, thôi vẽ cảnh 3D
      root.classList.add('shut');
      await anim(seal, [{ opacity: 0, transform: 'scale(1.9) rotate(-14deg)' }, { opacity: 1, transform: 'scale(.94)', offset: 0.6 }, { opacity: 1, transform: 'none' }], { duration: 520, easing: 'ease-out' });
      if (closed) return;
      ready = true;
      root.classList.add('ready');
      if (wanted) return open();
      if (op.autoOpenAfter) auto = setTimeout(open, op.autoOpenAfter);
    };

    async function open() {
      if (!ready) { wanted = shown; return; } // chạm sớm: đóng dấu xong là mở luôn
      if (opening || closed) return;
      opening = true;
      clearTimeout(auto);
      root.classList.remove('ready');
      root.classList.add('pull'); // nền trong suốt: trang thật nằm ngay sau cửa
      await anim(seal, [{ scale: 1 }, { scale: 0.93, offset: 0.45 }, { scale: 1 }], { duration: 300 });
      const pull = { duration: Number(op.doorMs) || 1900, easing: 'cubic-bezier(.6,0,.2,1)' }, half = innerWidth / 2 + 90;
      document.documentElement.classList.remove('pre-open');
      // con dấu nguyên vẹn đi theo cánh trái
      for (const el of [L, seal]) anim(el, [{ translate: '0 0' }, { translate: `${-half}px 0` }], pull);
      anim(R, [{ translate: '0 0' }, { translate: `${half}px 0` }], pull);
      await wait(pull.duration * 0.62);
      App.petals?.(46);
      await wait(pull.duration * 0.38);
      close(1);
    }

    function close(fade = 500) {
      if (closed) return;
      closed = true;
      clearTimeout(auto);
      App.lockScroll(false);
      finish();
      anim(root, [{ opacity: 1 }, { opacity: 0 }], { duration: fade }).then(() => { gl?.dispose(); root.remove(); });
    }

    doors.addEventListener('click', open);
    let from = null;
    doors.addEventListener('pointerdown', (e) => { from = e.clientX; });
    doors.addEventListener('pointerup', (e) => { if (from !== null && Math.abs(e.clientX - from) > 30) open(); from = null; });
    $('.op-skip').addEventListener('click', (e) => { e.stopPropagation(); gl ? gl.skip() : showDoors(); });
    addEventListener('keydown', function key(e) {
      if (closed) return removeEventListener('keydown', key);
      if (e.key === 'Escape') close();
    });

    /* Cảnh hạc + trống đồng: CSS lo chuyển động (class .hac-on), JS chỉ canh giờ chữ và cửa */
    const hacScene = () => {
      const timers = [], k = Number(op.sceneSpeed) || 1;
      const at = (ms, fn) => timers.push(setTimeout(fn, ms / k));
      let birds = null; // đôi hạc 3D; máy không có WebGL thì dùng hai ảnh hạc bay CSS
      return {
        start() {
          root.style.setProperty('--hk', 1 / k);
          try { birds = App.crane3d?.($('.oh-gl'), { speed: k }) || null; } catch { birds = null; }
          if (birds) { root.classList.add('gl3d'); birds.start(); }
          root.classList.add('hac-on');
          at(1300, () => words[0]?.classList.add('on'));
          at(3500, () => { words[0]?.classList.remove('on'); words[1]?.classList.add('on'); });
          at(7200, showDoors); // đợi đôi chim vỗ cánh xong, đậu hẳn rồi mới hiện cửa
        },
        skip: showDoors, seek() {},
        pause() { birds?.pause(); },
        dispose() { timers.forEach(clearTimeout); birds?.dispose(); },
      };
    };

    const begin = () => {
      if (style === 'hac') { gl = hacScene(); gl.start(); root.classList.add('lit'); return; }
      try {
        gl = App.intro3d?.($('.op-gl'), {
          style, speed: op.sceneSpeed,
          onWords: (k) => words.forEach((w, i) => w.classList.toggle('on', i === k)),
          onDone: showDoors,
        });
      } catch { gl = null; }
      if (gl) { gl.start(); root.classList.add('lit'); } else showDoors();
    };
    App.intro = { skip: () => gl?.skip(), seek: (s) => gl?.seek(s), open };
    // đợi font + khung hình đầu cho khỏi giật
    Promise.race([document.fonts?.ready, wait(1500)]).then(() => requestAnimationFrame(() => requestAnimationFrame(begin)));
    // dự phòng: không bao giờ kẹt ở màn mở
    setTimeout(() => { if (!shown && !document.hidden) showDoors(); }, 14000);
  };
})();
