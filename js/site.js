// BLP Solutions: night sky, floating ideas, "launch your idea", constellation thread, form.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);

  // Language switch keeps your place on the page
  document.querySelectorAll('[data-lang]').forEach((a) => a.addEventListener('click', () => { a.href = a.getAttribute('href') + location.search + location.hash; }));

  // ---- Star field (canvas). Stars twinkle and drift slowly; a few shooting stars. ----
  function starfield(canvas, count, opts = {}) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w, h, dpr, stars = [], shooting = null, extra = [];
    const rnd = (a, b) => a + Math.random() * (b - a);
    function size() {
      dpr = Math.min(devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect(); w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(count * Math.min(1, (w * h) / (1400 * 900)) + count * 0.3);
      stars = Array.from({ length: n }, () => ({ x: rnd(0, w), y: rnd(0, h), r: Math.random() < 0.08 ? rnd(1.2, 2) : rnd(0.3, 1.1), p: rnd(0, 6.28), s: rnd(0.4, 1.6), v: rnd(0.02, 0.09), warm: Math.random() < 0.18 }));
    }
    function frame(t) {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        if (!reduce) { s.y -= s.v; if (s.y < -2) { s.y = h + 2; s.x = rnd(0, w); } }
        const a = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(s.p + t * 0.001 * s.s));
        ctx.globalAlpha = a; ctx.fillStyle = s.warm ? '#ffd98f' : '#dfe6ff';
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.28); ctx.fill();
        if (s.r > 1.3) { ctx.globalAlpha = a * 0.25; ctx.beginPath(); ctx.arc(s.x, s.y, s.r * 4, 0, 6.28); ctx.fill(); }
      }
      // launched ideas leave a glowing star behind
      for (const e of extra) { const a = 0.6 + 0.4 * Math.sin(t * 0.003 + e.p); ctx.globalAlpha = a; ctx.fillStyle = '#f2c46d'; ctx.beginPath(); ctx.arc(e.x, e.y, 2.4, 0, 6.28); ctx.fill(); ctx.globalAlpha = a * 0.3; ctx.beginPath(); ctx.arc(e.x, e.y, 10, 0, 6.28); ctx.fill(); }
      if (!reduce && opts.shooting) {
        if (!shooting && Math.random() < 0.004) shooting = { x: rnd(w * 0.2, w), y: rnd(0, h * 0.4), l: 0 };
        if (shooting) {
          shooting.l += 1; const len = 90, k = shooting.l * 9;
          const x = shooting.x - k, y = shooting.y + k * 0.45;
          const g = ctx.createLinearGradient(x, y, x + len, y - len * 0.45); g.addColorStop(0, 'rgba(255,230,180,.9)'); g.addColorStop(1, 'rgba(255,230,180,0)');
          ctx.globalAlpha = Math.max(0, 1 - shooting.l / 40); ctx.strokeStyle = g; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len, y - len * 0.45); ctx.stroke();
          if (shooting.l > 40) shooting = null;
        }
      }
      ctx.globalAlpha = 1;
      if (visible) requestAnimationFrame(frame);
    }
    let visible = true;
    new IntersectionObserver(([e]) => { const was = visible; visible = e.isIntersecting; if (visible && !was) requestAnimationFrame(frame); }).observe(canvas);
    addEventListener('resize', size); size(); requestAnimationFrame(frame);
    return { addStar: (x, y) => extra.push({ x, y, p: Math.random() * 6 }) };
  }
  const sky = starfield($('#sky'), 420, { shooting: true });
  starfield($('#sky2'), 160);

  // ---- Ideas that keep appearing around the headline ----
  const hero = $('#hero'), box = $('#ideas'), center = $('.hero-in');
  const pool = [...IDEAS].sort(() => Math.random() - 0.5);
  let n = 0, live = 0;
  function spot() {
    const H = hero.getBoundingClientRect(), C = center.getBoundingClientRect();
    const cx0 = C.left - H.left - 20, cx1 = C.right - H.left + 20, cy0 = C.top - H.top - 20, cy1 = C.bottom - H.top + 20;
    for (let i = 0; i < 30; i++) {
      const x = Math.random() * (H.width - 240) + 10, y = Math.random() * (H.height - 140) + 80;
      const insideX = x + 220 > cx0 && x < cx1, insideY = y + 40 > cy0 && y < cy1;
      if (insideX && insideY) continue;
      // keep clear of ideas already floating (they drift up ~34px, so leave room above and below)
      const clash = [...box.children].some((c) => { const l = parseFloat(c.style.left), t = parseFloat(c.style.top); return Math.abs(l - x) < 250 && Math.abs(t - y) < 64; });
      if (!clash) return [x, y];
    }
    return null;
  }
  function spawn() {
    if (document.hidden || live > (innerWidth < 760 ? 3 : 9)) return;
    const p = spot(); if (!p) return;
    const el = document.createElement('span'); el.className = 'idea'; el.textContent = pool[n++ % pool.length];
    el.style.left = p[0] + 'px'; el.style.top = p[1] + 'px'; const d = Math.random(); el.style.setProperty('--s', (0.82 + d * 0.3).toFixed(2)); el.style.setProperty('--o', (0.65 + d * 0.35).toFixed(2)); box.appendChild(el); live++;
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('show')));
    setTimeout(() => el.classList.add('out'), 5600);
    setTimeout(() => { el.remove(); live--; }, 7000);
  }
  if (!reduce) { for (let i = 0; i < 6; i++) setTimeout(spawn, i * 260); setInterval(spawn, 750); }
  else { for (let i = 0; i < 6; i++) spawn(); box.querySelectorAll('.idea').forEach((e) => e.classList.add('show')); }

  // ---- Launch your own idea: it flies into the sky and fills the contact form ----
  const launch = $('#launch'), input = $('#idea'), msg = $('#message');
  launch.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim(); if (!text) { input.focus(); return; }
    const H = hero.getBoundingClientRect(), F = input.getBoundingClientRect();
    const el = document.createElement('span'); el.className = 'idea mine'; el.textContent = text.length > 60 ? text.slice(0, 58) + '…' : text;
    el.style.left = (F.left - H.left + 10) + 'px'; el.style.top = (F.top - H.top) + 'px'; box.appendChild(el);
    const target = spot() || [40, 100];
    requestAnimationFrame(() => requestAnimationFrame(() => { el.style.transform = `translate(${target[0] - (F.left - H.left + 10)}px, ${target[1] - (F.top - H.top)}px)`; }));
    setTimeout(() => { if (sky) sky.addStar(target[0] + 4, target[1] + 14); }, 1600);
    setTimeout(() => { el.style.opacity = '0'; }, 9000); setTimeout(() => el.remove(), 9700);
    msg.value = msg.value ? msg.value + '\n' + text : text; msg.classList.add('filled');
    $('#launched').hidden = false; input.value = '';
  });

  // ---- Reveal on scroll ----
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.1 });
  document.querySelectorAll('.rv').forEach((el) => io.observe(el));

  // ---- Constellation thread through the steps, drawn as you scroll ----
  const steps = $('#steps'), path = $('#thread');
  function drawThread() {
    const S = steps.getBoundingClientRect(); const pts = [...steps.querySelectorAll('.node')].map((n) => { const r = n.getBoundingClientRect(); return [r.left - S.left + r.width / 2, r.top - S.top + r.height / 2]; });
    if (pts.length < 2) return;
    path.setAttribute('d', 'M' + pts.map((p) => p.join(' ')).join(' L'));
    const len = path.getTotalLength(); path.style.setProperty('--len', len);
    const prog = Math.min(1, Math.max(0, (innerHeight * 0.75 - S.top) / S.height));
    path.style.setProperty('--off', reduce ? 0 : len * (1 - prog));
  }
  addEventListener('scroll', drawThread, { passive: true }); addEventListener('resize', drawThread); setTimeout(drawThread, 300);

  // ---- Mobile sticky button ----
  const st = $('#sticky'), ct = $('#contact');
  function chk() { const h = hero.getBoundingClientRect().bottom < 80, c = ct.getBoundingClientRect().top < innerHeight * 0.8; st.classList.toggle('show', h && !c); }
  addEventListener('scroll', chk, { passive: true }); chk();

  // ---- Contact form (FormSubmit) ----
  const f = $('#contact-form');
  f.addEventListener('submit', (e) => {
    e.preventDefault(); const btn = f.querySelector('button'); btn.disabled = true; btn.textContent = SENDING;
    fetch(f.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(f) })
      .then((r) => r.json()).then((d) => { if (d.success !== 'true' && d.success !== true) throw 0; f.reset(); msg.classList.remove('filled'); btn.style.display = 'none'; $('#form-msg').hidden = false; })
      .catch(() => { btn.disabled = false; btn.textContent = ERR; });
  });
})();
