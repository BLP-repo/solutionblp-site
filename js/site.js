// BLP Solutions: real sky photo, ideas arrive as shooting stars (night) or contrails (day),
// "launch your idea", a line drawn through the steps, and the contact form.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const rnd = (a, b) => a + Math.random() * (b - a);
  const body = document.body;

  // ---- Night or day sky. Default night; ?sky=day (or the preview switch) shows the day version. ----
  const asked = new URLSearchParams(location.search).get('sky');
  let mode = asked === 'day' || asked === 'night' ? asked : (localStorage.getItem('blp-sky') || 'night');
  function setMode(m) {
    mode = m; body.classList.toggle('day', m === 'day'); body.classList.toggle('night', m !== 'day');
    document.querySelectorAll('.preview button').forEach((b) => b.classList.toggle('on', b.dataset.sky === m));
    try { localStorage.setItem('blp-sky', m); } catch (e) {}
    const u = new URL(location.href); u.searchParams.set('sky', m); history.replaceState(null, '', u);
    if (sky) sky.clear();
    box.querySelectorAll('.idea').forEach((e) => e.remove()); live = 0;
  }
  document.querySelectorAll('.preview button').forEach((b) => b.addEventListener('click', () => setMode(b.dataset.sky)));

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
    function contrail(tr, now) {
      const p = Math.min(1, (now - tr.t0) / tr.dur);
      if (p < 1) tr.pts.push([tr.x0 + (tr.x1 - tr.x0) * p, tr.y0 + (tr.y1 - tr.y0) * p, now]);
      const life = 9000; let alive = false;
      ctx.lineCap = 'round';
      for (let i = 1; i < tr.pts.length; i++) {
        const [x0, y0] = tr.pts[i - 1], [x1, y1, t] = tr.pts[i], age = (now - t) / life;
        if (age >= 1) continue; alive = true;
        const a = 0.8 * (1 - age) * Math.min(1, (now - t) / 250 + 0.35);
        ctx.strokeStyle = `rgba(255,255,255,${a * 0.35})`; ctx.lineWidth = 3 + age * 22; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
        ctx.strokeStyle = `rgba(255,255,255,${a})`; ctx.lineWidth = 1.4 + age * 6; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
      }
      if (p < 1) { // the plane itself: a small bright glint
        const [x, y] = tr.pts[tr.pts.length - 1];
        ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.beginPath(); ctx.arc(x, y, 1.7, 0, 6.29); ctx.fill();
        alive = true;
      }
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
  function spot(lw, lh) {
    const H = hero.getBoundingClientRect(), C = center.getBoundingClientRect();
    const c0 = C.left - H.left - 24, c1 = C.right - H.left + 24, r0 = C.top - H.top - 24, r1 = C.bottom - H.top + 24;
    const others = [...box.querySelectorAll('.idea')].filter((e) => e.dataset.x).map((e) => [+e.dataset.x, +e.dataset.y, +e.dataset.w, +e.dataset.h]);
    for (let i = 0; i < 40; i++) {
      const x = rnd(16, H.width - lw - 16), y = rnd(110, Math.max(116, H.height * (small() ? 0.9 : 0.6)) - lh);
      if (x + lw > c0 && x < c1 && y + lh > r0 && y < r1) continue;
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
      // a plane crosses, laying a contrail; the idea is written just above it
      const ang = rnd(-0.16, 0.16), dirR = Math.random() < 0.5, span = lw + rnd(160, 260);
      const cy = y + lh + 6, xa = x - (span - lw) / 2, xb = xa + span;
      const [x0, x1] = dirR ? [xa, xb] : [xb, xa];
      const y0 = cy - Math.sin(ang) * span / 2 * (dirR ? 1 : -1), y1 = cy + Math.sin(ang) * span / 2 * (dirR ? 1 : -1);
      place(el, x, y, lw, lh); el.style.transform = `rotate(${ang}rad)`; el.style.transformOrigin = 'center bottom';
      sky && sky.add({ kind: 'contrail', x0, y0, x1, y1, dur: span * rnd(9, 12), at: 0.35, done: () => show(el, 6500) });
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
      if (mode === 'day') sky.add({ kind: 'contrail', x0: sx, y0: sy, x1: p[0] + lw / 2, y1: p[1] + lh + 6, dur: 1800, at: 0.9, done: () => show(el, 9000) });
      else sky.add({ kind: 'meteor', x0: sx, y0: sy, x1: p[0] + lw / 2, y1: p[1] + lh / 2, len: 160, dur: 1100, at: 0.8, done: () => show(el, 9000) });
    } else show(el, 9000);
    msg.value = msg.value ? msg.value + '\n' + text : text; msg.classList.add('filled');
    $('#launched').hidden = false; input.value = '';
  });

  // ---- Reveal on scroll ----
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.1 });
  document.querySelectorAll('.rv').forEach((el) => io.observe(el));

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
