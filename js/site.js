// BLP Solutions: sky photo with ideas drifting in as glass bubbles, "launch your idea",
// mobile menu, a line drawn through the steps, and the contact form.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const rnd = (a, b) => a + Math.random() * (b - a);

  // ---- Header: solid once you leave the photo; menu button on small screens ----
  const header = $('#top-bar'), burger = $('#burger');
  const solid = () => header.classList.toggle('solid', scrollY > 40);
  addEventListener('scroll', solid, { passive: true }); solid();
  function menu(open) {
    header.classList.toggle('open', open); document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? burger.dataset.close : burger.dataset.open);
  }
  burger.addEventListener('click', () => menu(!header.classList.contains('open')));
  document.querySelectorAll('#mnav a').forEach((a) => a.addEventListener('click', () => menu(false)));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') menu(false); });
  addEventListener('resize', () => { if (innerWidth > 1020) menu(false); });

  // Language switch keeps your place on the page
  document.querySelectorAll('[data-lang]').forEach((a) => a.addEventListener('click', () => { a.href = a.getAttribute('href') + location.hash; }));

  // ---- Ideas drift into the open sky around the headline ----
  const hero = $('#hero'), box = $('#ideas'), center = $('#hero-in');
  const pool = [...IDEAS].sort(() => Math.random() - 0.5);
  let n = 0, live = 0;
  const desktop = () => innerWidth >= 760;

  function bubble(text, mine) {
    const el = document.createElement('span'); el.className = 'idea' + (mine ? ' mine' : ''); el.textContent = text;
    el.style.left = '-9999px'; el.style.top = '0'; box.appendChild(el);
    return [el, el.offsetWidth, el.offsetHeight];
  }
  // A free spot for a w×h bubble: inside the sky, clear of the header, the headline block and other bubbles
  function spot(w, h) {
    const H = hero.getBoundingClientRect(), C = center.getBoundingClientRect();
    const c = { l: C.left - H.left - 28, r: C.right - H.left + 28, t: C.top - H.top - 20, b: C.bottom - H.top + 20 };
    const top = 88, bottom = Math.min(H.height, innerHeight) - 40;
    const others = [...box.querySelectorAll('.idea')].filter((e) => e.dataset.x).map((e) => [+e.dataset.x, +e.dataset.y, +e.dataset.w, +e.dataset.h]);
    for (let i = 0; i < 80; i++) {
      const x = rnd(20, H.width - w - 20), y = rnd(top, bottom - h);
      if (y < top || x + w > H.width - 12) continue;
      if (x + w > c.l && x < c.r && y + h > c.t && y < c.b) continue;
      if (others.some(([ox, oy, ow, oh]) => x < ox + ow + 28 && x + w + 28 > ox && y < oy + oh + 24 && y + h + 24 > oy)) continue;
      return [x, y];
    }
    return null;
  }
  function place(el, x, y, w, h) { el.style.left = x + 'px'; el.style.top = y + 'px'; Object.assign(el.dataset, { x, y, w, h }); }
  function show(el, hold) {
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('show')));
    setTimeout(() => el.classList.add('out'), hold);
    setTimeout(() => { el.remove(); live--; }, hold + 1500);
  }
  function spawn() {
    if (!desktop() || document.hidden || hero.getBoundingClientRect().bottom < 0 || live >= 4) return;
    const [el, w, h] = bubble(pool[n++ % pool.length]);
    const p = spot(w, h); if (!p) { el.remove(); return; }
    live++; place(el, p[0], p[1], w, h); show(el, rnd(5200, 6800));
  }
  if (!reduce) { setTimeout(spawn, 500); setTimeout(spawn, 1300); setInterval(spawn, 1700); }
  else if (desktop()) for (let i = 0; i < 4; i++) { const [el, w, h] = bubble(pool[i]); const p = spot(w, h); if (p) { place(el, p[0], p[1], w, h); el.classList.add('show'); } else el.remove(); }

  // ---- Launch your own idea: it lifts off the box into the sky, then lands in the contact form ----
  const launch = $('#launch'), input = $('#idea'), msg = $('#message');
  launch.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim(); if (!text) { input.focus(); return; }
    if (desktop() && !reduce) {
      const H = hero.getBoundingClientRect(), F = input.getBoundingClientRect();
      const [el, w, h] = bubble(text.length > 80 ? text.slice(0, 78) + '…' : text, true);
      const p = spot(w, h) || [Math.max(20, (H.width - w) / 2), 96];
      place(el, F.left - H.left + 8, F.top - H.top, w, h); el.classList.add('show', 'fly'); live++;
      requestAnimationFrame(() => requestAnimationFrame(() => place(el, p[0], p[1], w, h)));
      setTimeout(() => { el.classList.remove('fly'); show(el, 8000); }, 1500);
    }
    msg.value = msg.value ? msg.value + '\n' + text : text; msg.classList.add('filled');
    $('#launched').hidden = false; input.value = '';
    // let them watch it take off, then bring them down to the form with their idea already in it
    setTimeout(() => {
      const form = $('#contact-form'), first = [...form.querySelectorAll('input[required]')].find((i) => !i.value) || form.querySelector('button');
      form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      setTimeout(() => { first.focus({ preventScroll: true }); $('#launched').hidden = true; }, reduce ? 0 : 900);
    }, reduce || !desktop() ? 300 : 1700);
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
