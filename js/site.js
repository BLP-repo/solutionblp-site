// BLP Solutions: real sky photo, ideas arrive as shooting stars (night) or contrails (day),
// "launch your idea", a line drawn through the steps, and the contact form.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const rnd = (a, b) => a + Math.random() * (b - a);
  const body = document.body;

  // ---- Sky look. Day is the live look; ?sky=night still shows the night version for comparing. ----
  const asked = new URLSearchParams(location.search).get('sky');
  let mode = asked === 'day' || asked === 'night' ? asked : 'day';
  function setMode(m) {
    mode = m; body.classList.toggle('day', m === 'day'); body.classList.toggle('night', m !== 'day');
    if (sky) sky.clear();
    box.querySelectorAll('.idea').forEach((e) => e.remove()); live = 0;
  }

  // Language switch keeps your place (and the sky you picked)
  document.querySelectorAll('[data-lang]').forEach((a) => a.addEventListener('click', () => { a.href = a.getAttribute('href') + location.search + location.hash; }));

  // ---- Header turns solid once you leave the photo ----
  const header = $('header.top');
  const solid = () => header.classList.toggle('solid', scrollY > 40);
  addEventListener('scroll', solid, { passive: true }); solid();

  // ---- The sky canvas: meteors and contrails ----
  function skyCanvas(canvas) {
    const ctx = canvas.getContext('2d');
    let w, h, trails = [], running = false;
    function size() {
      const dpr = Math.min(devicePixelRatio || 1, 2), r = canvas.getBoundingClientRect(); w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    const ease = (p) => 1 - Math.pow(1 - p, 2);
    function meteor(tr, now) {
      const p = Math.min(1, (now - tr.t0) / tr.dur), q = ease(p);
      const hx = tr.x0 + (tr.x1 - tr.x0) * q, hy = tr.y0 + (tr.y1 - tr.y0) * q;
      const dx = tr.x1 - tr.x0, dy = tr.y1 - tr.y0, d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d;
      const len = tr.len * Math.min(1, p * 2.2) * (p > 0.7 ? 1 - (p - 0.7) / 0.6 : 1);
      const fade = p > 0.78 ? Math.max(0, 1 - (p - 0.78) / 0.22) : 1;
      const tx = hx - ux * len, ty = hy - uy * len;
      const g = ctx.createLinearGradient(hx, hy, tx, ty);
      g.addColorStop(0, `rgba(255,255,255,${0.95 * fade})`); g.addColorStop(0.25, `rgba(220,232,255,${0.45 * fade})`); g.addColorStop(1, 'rgba(200,220,255,0)');
      ctx.lineCap = 'round';
      ctx.strokeStyle = g; ctx.lineWidth = 3.2; ctx.globalAlpha = 0.25; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(tx, ty); ctx.stroke();
      ctx.lineWidth = 1.3; ctx.globalAlpha = 1; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(tx, ty); ctx.stroke();
      const hg = ctx.createRadialGradient(hx, hy, 0, hx, hy, 7);
      hg.addColorStop(0, `rgba(255,255,255,${0.95 * fade})`); hg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = hg; ctx.beginPath(); ctx.arc(hx, hy, 7, 0, 6.29); ctx.fill();
      if (!tr.fired && p >= tr.at) { tr.fired = true; tr.done && tr.done(); }
      return p < 1;
    }
    // A real contrail: two thin engine lines that form a little behind the plane, then slowly
    // merge, spread, turn soft and lumpy, drift with the wind and fade. Drawn with soft "puffs".
    const puff = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.45, 'rgba(255,255,255,.55)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return c; })();
    function contrail(tr, now) {
      const p = Math.min(1, (now - tr.t0) / tr.dur), life = tr.life || 15000, STEP = 3;
      const dx = tr.x1 - tr.x0, dy = tr.y1 - tr.y0, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
      if (!tr.wind) { tr.wind = [rnd(-4, 4), rnd(-3, 1)]; tr.wv = [rnd(30, 55), rnd(0, 6.3), rnd(90, 160), rnd(0, 6.3)]; }
      // lay down points every few pixels, each with its own bit of turbulence
      const headD = L * p;
      for (let d = tr.pts.length * STEP; d <= headD; d += STEP) {
        tr.pts.push({ d, t: tr.t0 + (d / L) * tr.dur, k: rnd(0.8, 1.2), w: 0.55 * Math.sin(d / tr.wv[0] + tr.wv[1]) + 0.45 * Math.sin(d / tr.wv[2] + tr.wv[3]) });
      }
      let alive = p < 1, prev = null;
      for (const pt of tr.pts) {
        const ageMs = now - pt.t, age = ageMs / life; if (age >= 1) continue; alive = true;
        const behind = headD - pt.d; const form = p < 1 ? Math.min(1, Math.max(0, (behind - 5) / 22)) : 1; // a short gap behind the plane
        if (form <= 0) { prev = null; continue; }
        const sec = ageMs / 1000, wob = pt.w * Math.pow(age, 0.8) * 16; // smooth, slow-growing waviness
        const x = tr.x0 + ux * pt.d + nx * wob + tr.wind[0] * sec, y = tr.y0 + uy * pt.d + ny * wob + tr.wind[1] * sec;
        const A = 0.62 * form * Math.pow(1 - age, 1.6);
        // soft body that spreads with age
        const r = (2.2 + Math.pow(age, 0.7) * 26) * pt.k, a = Math.min(0.9, (A * STEP * 2.2) / (2 * r));
        ctx.globalAlpha = a; ctx.drawImage(puff, x - r, y - r, r * 2, r * 2);
        // two crisp engine lines while it is young
        const sep = 1.3 + age * 10;
        if (age < 0.22 && prev) {
          ctx.globalAlpha = form * (1 - age / 0.22) * 0.8; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.1; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(prev[0] + nx * prev[2], prev[1] + ny * prev[2]); ctx.lineTo(x + nx * sep, y + ny * sep);
          ctx.moveTo(prev[0] - nx * prev[2], prev[1] - ny * prev[2]); ctx.lineTo(x - nx * sep, y - ny * sep); ctx.stroke();
        }
        prev = [x, y, sep];
      }
      if (p < 1) { // the plane: a tiny bright glint catching the sun
        const x = tr.x0 + ux * headD, y = tr.y0 + uy * headD;
        ctx.globalAlpha = 0.5; ctx.drawImage(puff, x - 5, y - 5, 10, 10);
        ctx.globalAlpha = 1; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(x, y, 2.1, 0.9, Math.atan2(uy, ux), 0, 6.29); ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (!tr.fired && p >= tr.at) { tr.fired = true; tr.done && tr.done(); }
      return alive;
    }
    function frame(now) {
      ctx.clearRect(0, 0, w, h);
      trails = trails.filter((tr) => (tr.kind === 'meteor' ? meteor : contrail)(tr, now));
      ctx.globalAlpha = 1;
      if (trails.length) requestAnimationFrame(frame); else running = false;
    }
    addEventListener('resize', size); size();
    return {
      add(tr) { tr.t0 = performance.now(); tr.pts = []; trails.push(tr); if (!running) { running = true; requestAnimationFrame(frame); } },
      clear() { trails = []; },
    };
  }

  const hero = $('#hero'), box = $('#ideas'), center = $('.hero-in');
  const sky = $('#sky') ? skyCanvas($('#sky')) : null;
  // ---- Ideas arrive one at a time ----
  const pool = [...IDEAS].sort(() => Math.random() - 0.5);
  let n = 0, live = 0;
  setMode(mode);
  const small = () => innerWidth < 760;

  function label(text, mine) {
    const el = document.createElement('span'); el.className = 'idea' + (mine ? ' mine' : ''); el.textContent = text;
    el.style.left = '-9999px'; el.style.top = '0'; box.appendChild(el);
    return [el, el.offsetWidth, el.offsetHeight];
  }
  // A free spot for a label of size w×h (top-left corner), away from the headline and other ideas
  // The words themselves (each line of text, not the whole wide column) are off limits, so laptop screens have room too.
  function blocked() {
    const H = hero.getBoundingClientRect(), out = [];
    for (const e of center.children) {
      const rects = e.matches('h1, p, .eyebrow, label') ? (() => { const r = document.createRange(); r.selectNodeContents(e); return [...r.getClientRects()]; })() : [e.getBoundingClientRect()];
      for (const q of rects) if (q.width && q.height) out.push([q.left - H.left - 28, q.top - H.top - 22, q.right - H.left + 28, q.bottom - H.top + 22]);
    }
    return out;
  }
  function spot(lw, lh) {
    const H = hero.getBoundingClientRect(), no = blocked();
    const others = [...box.querySelectorAll('.idea')].filter((e) => e.dataset.x).map((e) => [+e.dataset.x, +e.dataset.y, +e.dataset.w, +e.dataset.h]);
    for (let i = 0; i < 60; i++) {
      const x = rnd(16, H.width - lw - 16), y = rnd(110, Math.max(116, H.height * (small() ? 0.9 : 0.62)) - lh);
      if (no.some(([a, b, c, d]) => x + lw > a && x < c && y + lh + 18 > b && y < d)) continue;
      if (others.some(([ox, oy, ow, oh]) => x < ox + ow + 40 && x + lw + 40 > ox && y < oy + oh + 36 && y + lh + 36 > oy)) continue;
      return [x, y];
    }
    return null;
  }
  function place(el, x, y, lw, lh) { el.style.left = x + 'px'; el.style.top = y + 'px'; Object.assign(el.dataset, { x, y, w: lw, h: lh }); }
  function show(el, hold) {
    requestAnimationFrame(() => el.classList.add('show'));
    setTimeout(() => el.classList.add('out'), hold);
    setTimeout(() => { el.remove(); live--; }, hold + 1500);
  }

  function spawn() {
    if (document.hidden || hero.getBoundingClientRect().bottom < 0) return;
    if (live >= (small() ? 2 : mode === 'day' ? 3 : 5)) return;
    const [el, lw, lh] = label(pool[n++ % pool.length]);
    const p = spot(lw, lh); if (!p) { el.remove(); n--; return; }
    live++;
    const [x, y] = p;
    if (mode === 'day') {
      // a plane flies out toward the edge of the sky, away from the headline; the idea is written above its trail
      const H = hero.getBoundingClientRect(), C = center.getBoundingClientRect();
      const out = x + lw / 2 < (C.left + C.right) / 2 - H.left ? -1 : 1; // which way is "away from the middle"
      const ang = rnd(-0.12, 0.12), span = lw + rnd(320, 520), cy = y + lh + 14;
      const x0 = out > 0 ? x - 16 : x + lw + 16, x1 = x0 + out * span;
      const y0 = cy - Math.tan(ang) * (lw / 2 + 16) * out, y1 = y0 + Math.tan(ang) * span * out;
      place(el, x, y, lw, lh); el.style.transform = `rotate(${ang}rad)`; el.style.transformOrigin = 'center bottom';
      sky && sky.add({ kind: 'contrail', x0, y0, x1, y1, dur: span * rnd(13, 17), at: (lw * 0.45 + 16) / span, done: () => show(el, 7500) });
    } else {
      // a shooting star burns out right where the idea appears
      const goRight = Math.random() < 0.5, dist = rnd(200, 360), dy = dist * rnd(0.35, 0.6);
      const ex = goRight ? x - 10 : x + lw + 10, ey = y + lh / 2;
      place(el, x, y, lw, lh);
      sky && sky.add({ kind: 'meteor', x0: ex + (goRight ? -dist : dist), y0: ey - dy, x1: ex, y1: ey, len: rnd(110, 190), dur: rnd(650, 950), at: 0.72, done: () => show(el, 4200) });
    }
    if (!sky) show(el, 4200);
  }
  if (!reduce) { setTimeout(spawn, 600); setInterval(spawn, 1200); }
  else { for (let i = 0; i < 5; i++) { const [el, lw, lh] = label(pool[i]); const p = spot(lw, lh); if (p) { place(el, p[0], p[1], lw, lh); el.classList.add('show'); } else el.remove(); } }

  // ---- Launch your own idea: it rises into the sky and lands in the contact form ----
  const launch = $('#launch'), input = $('#idea'), msg = $('#message');
  launch.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim(); if (!text) { input.focus(); return; }
    const H = hero.getBoundingClientRect(), F = input.getBoundingClientRect();
    const [el, lw, lh] = label(text.length > 60 ? text.slice(0, 58) + '…' : text, true);
    const p = spot(lw, lh) || [Math.max(16, (H.width - lw) / 2), 90];
    place(el, p[0], p[1], lw, lh); live++;
    const sx = F.left - H.left + F.width / 2, sy = F.top - H.top;
    if (sky && !reduce) {
      if (mode === 'day') sky.add({ kind: 'contrail', x0: sx, y0: sy, x1: p[0] + lw / 2, y1: p[1] + lh + 14, dur: 2400, at: 0.9, done: () => show(el, 9000) });
      else sky.add({ kind: 'meteor', x0: sx, y0: sy, x1: p[0] + lw / 2, y1: p[1] + lh / 2, len: 160, dur: 1100, at: 0.8, done: () => show(el, 9000) });
    } else show(el, 9000);
    msg.value = msg.value ? msg.value + '\n' + text : text; msg.classList.add('filled');
    $('#launched').hidden = false; input.value = '';
    // let them watch it take off, then bring them down to the form with their idea already in it
    setTimeout(() => {
      const form = $('#contact-form'), first = [...form.querySelectorAll('input[required]')].find((i) => !i.value) || form.querySelector('button');
      form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      setTimeout(() => { first.focus({ preventScroll: true }); $('#launched').hidden = true; }, reduce ? 0 : 900);
    }, reduce ? 0 : 1600);
  });

  // ---- The idea box shows a different example every few seconds ----
  const base = input.getAttribute('placeholder'), eg = base.slice(0, base.indexOf(' ') + 1); // "e.g. " / "ex. "
  const examples = [base, ...[...IDEAS].sort(() => Math.random() - 0.5).map((x) => eg + x)];
  let ex = 0;
  if (!reduce) setInterval(() => {
    if (input.value || document.hidden) return;
    input.classList.add('swap');
    setTimeout(() => { ex = (ex + 1) % examples.length; input.setAttribute('placeholder', examples[ex]); input.classList.remove('swap'); }, 250);
  }, 3000);

  // ---- Reveal on scroll ----
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.1 });
  document.querySelectorAll('.rv').forEach((el) => io.observe(el));

  // ---- Our work: one case at a time, tabs on top ----
  const tabs = [...document.querySelectorAll('#show .tab')], panes = [...document.querySelectorAll('#show .pane')];
  function pick(n, focus) {
    tabs.forEach((t, i) => { const on = i === n; t.classList.toggle('on', on); t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
    panes.forEach((p, i) => {
      const on = i === n, v = p.querySelector('video'); p.hidden = !on; p.classList.toggle('on', on);
      if (v) { if (on) { v.currentTime = 0; v.play().catch(() => {}); } else v.pause(); }
    });
    if (focus) tabs[n].focus();
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => pick(i));
    t.addEventListener('keydown', (e) => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); pick((i + d + tabs.length) % tabs.length, true); } });
  });

  // ---- A thin line through the steps, drawn as you scroll ----
  const steps = $('#steps'), path = $('#thread');
  function drawThread() {
    const S = steps.getBoundingClientRect(); const pts = [...steps.querySelectorAll('.node')].map((nd) => { const r = nd.getBoundingClientRect(); return [r.left - S.left + r.width / 2, r.top - S.top + r.height / 2]; });
    if (pts.length < 2) return;
    path.setAttribute('d', 'M' + pts.map((pt) => pt.join(' ')).join(' L'));
    const len = path.getTotalLength(); path.style.setProperty('--len', len);
    const prog = Math.min(1, Math.max(0, (innerHeight * 0.75 - S.top) / S.height));
    path.style.setProperty('--off', reduce ? 0 : len * (1 - prog));
  }
  addEventListener('scroll', drawThread, { passive: true }); addEventListener('resize', drawThread); setTimeout(drawThread, 300);

  // ---- Mobile sticky button ----
  const st = $('#sticky'), ct = $('#contact');
  function chk() { const hd = hero.getBoundingClientRect().bottom < 80, c = ct.getBoundingClientRect().top < innerHeight * 0.8; st.classList.toggle('show', hd && !c); }
  addEventListener('scroll', chk, { passive: true }); chk();

  // ---- Contact form: to the BLP Client Hub first, email route as a backup so nothing is lost ----
  const f = $('#contact-form');
  const HUB_LEAD = 'https://hub.solutionblp.com/api/lead', BACKUP = f.action.replace('formsubmit.co/', 'formsubmit.co/ajax/');
  f.addEventListener('submit', (e) => {
    e.preventDefault(); const btn = f.querySelector('button'); btn.disabled = true; btn.textContent = SENDING;
    const fd = new FormData(f), biz = (fd.get('business') || '').trim();
    const ok = () => { f.reset(); msg.classList.remove('filled'); btn.style.display = 'none'; $('#form-msg').hidden = false; };
    const fail = () => { btn.disabled = false; btn.textContent = ERR; };
    fetch(HUB_LEAD, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: fd.get('name'), phone: fd.get('phone'), email: fd.get('email') || '', company: biz, message: (biz ? BIZ + ': ' + biz + '\n\n' : '') + fd.get('message'), _honey: fd.get('_honey') }) })
      .then((r) => r.json()).then((d) => { if (!d.ok) throw 0; ok(); })
      .catch(() => fetch(BACKUP, { method: 'POST', headers: { Accept: 'application/json' }, body: fd }).then((r) => r.json()).then((d) => { if (d.success !== 'true' && d.success !== true) throw 0; ok(); }).catch(fail));
  });
})();
