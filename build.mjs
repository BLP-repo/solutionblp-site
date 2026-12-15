// Builds en/index.html and fr/index.html from the copy below, so both languages share one layout.
// Run: node build.mjs
import fs from 'node:fs';

const SITE = 'https://solutionblp.com';
const FORM = 'agenceblp1@gmail.com';

const T = {
  en: {
    lang: 'en', name: 'BLP Solutions',
    title: 'BLP Solutions | If you can picture it, we can build it',
    description: 'Custom software for trade, construction and transport businesses in Quebec. Tell us what you wish your office could do, and we build it.',
    nav: { wall: 'Ideas', work: 'Our work', how: 'How it works', cta: 'Tell us your idea' },
    hero: {
      eyebrow: 'Custom software for Quebec trade, construction and transport businesses',
      h1: ['If you can picture it,', 'we can <em>build it.</em>'],
      sub: 'The hours your office loses to paperwork are full of software nobody has built yet. Tell us what you wish worked differently, and we build it around how your business already runs.',
      ask: 'What do you wish your office could do?',
      placeholder: 'e.g. My guys text their hours and it fills the timesheet',
      launch: 'Launch it',
      launched: 'Love it. It’s in the form below, ready to send.',
      scroll: 'Or keep scrolling to see what’s possible',
    },
    ideas: ['Text your hours, get a timesheet', 'Quote from a photo', 'Invoices that chase themselves', 'SAAQ inspection reminders', 'Receipts filed to the right job', 'Extras that get billed', 'One screen for every job', 'Dispatch by text', 'PM schedule per truck', 'Voice notes to work orders', 'Change orders signed on site', 'Material lists from the quote', 'Daily job reports in French and English', 'Payment links on every invoice', 'Who still owes me?', 'Job photos sorted by address', 'Fuel receipts to the books', 'Crew schedule for tomorrow', 'Warranty tracker', 'Safety checklists on the phone', 'Supplier price checker', 'Timesheets to payroll', 'Quotes that follow up', 'Customer portal', 'Equipment rental log', 'Inventory in the van', 'Kilometres per job', 'Before and after photos to the client', 'Weekly numbers for the owner', 'Permit and licence renewals', 'Bills of lading without retyping', 'Driver logs in one place', 'Subcontractor invoices matched to jobs', 'Holdbacks you never forget', 'Leads into the calendar', 'Estimates in two minutes', 'Tool checkout tracker', 'Service calls booked by text', 'Seasonal maintenance reminders', 'QuickBooks without the typing'],
    wall: {
      eyebrow: 'Ideas',
      h2: 'Every business runs differently. So does what we build.',
      lead: 'These are a few of the things a trade or transport business could run on. None of them is a package. Each one starts with someone saying, “Is there a way to stop doing this by hand?”',
      yours: 'Yours goes here',
      yoursSub: 'Whatever you’re picturing.',
    },
    mocks: { invoice: 'Invoice', paid: 'Paid', timesheet: 'Timesheet', fromText: 'from texts', dispatch: 'Tomorrow', inspection: 'Inspection', due: 'SAAQ due in 12 days', receipt: 'Receipt', filed: 'Filed to job 218', quote: 'Quote', reminder: 'Reminder sent', change: 'Extra on site', approve: 'Approve', week: 'This week', owed: 'Still owed', photos: 'Job photos', stock: 'Van stock', route: 'Route', voice: 'Voice note', workorder: 'Work order created' },
    work: {
      eyebrow: 'Our work',
      h2: 'Already running in real businesses.',
      lead: 'Each of these started as one sentence from the person doing the work.',
      cases: [
        { tag: 'Trucking', name: 'PM Boss', img: '', link: 'https://pmboss.app', linkLabel: 'pmboss.app', quote: '“I keep my truck’s maintenance in a notebook.”',
          body: 'Now the driver talks to the app after a job. It logs the work, keeps track of the next PM and SAAQ inspection, and writes the report.' },
        { tag: 'Home services', name: 'SOS Maison Ops Center', img: 'sosmaison-dashboard.jpg', quote: '“We pay for software we can’t change.”',
          body: 'Quotes, jobs, payments and customers now live in one place the company owns, with reminders that go out on their own.' },
        { tag: 'Metal finishing', name: 'Presto Polish', img: '', quote: '“Invoices eat my evenings.”',
          body: 'Invoicing used to take about five hours a week in Excel. Now the owners send an invoice from their phone on the job site in about two minutes.' },
      ],
      soon: 'More on the way. We’re building for a few more trade businesses right now.',
      shot: 'Screenshot coming soon',
    },
    how: {
      eyebrow: 'How it works',
      h2: 'From one sentence to software you trust.',
      steps: [
        ['We come sit with you', 'Thirty minutes with whoever does your paperwork, watching one real job go from start to invoice. It’s free, and we tell you honestly what we could take off their plate.'],
        ['You see a demo', 'A few days later, you see it working on documents that look like yours, before you commit to anything.'],
        ['We build it in pieces', 'We build and test in a safe copy, never in your live system or your accounting.'],
        ['It runs next to your old way', 'Your old process stays until you trust the new one. Your people approve everything, and we train them ourselves.'],
        ['We stay on, and dream up the next one', 'We keep it running and adjust it as you grow. Then we look at the next thing worth taking off your plate.'],
      ],
    },
    about: {
      eyebrow: 'Who we are',
      h2: 'Two owners who build the software.',
      body: 'We’re <strong>Emrique Gauthier</strong> and <strong>Kurtis Sutton</strong>. We run businesses of our own, and we built our first software to get rid of our own paperwork. You deal with the two people building it, in French or English.',
    },
    contact: {
      eyebrow: 'Your turn',
      h2: 'Tell us the idea. We’ll tell you how we’d build it.',
      sub: 'A few lines is enough. We reply within one business day.',
      name: 'Your name', phone: 'Phone', business: 'Business name',
      message: 'What do you wish your office could do?',
      send: 'Send my idea', sending: 'Sending…', error: 'Something went wrong, try again',
      thanks: 'Thanks! We got your idea and will get back to you within one business day.',
      subject: 'New idea from solutionblp.com (EN)',
    },
  },
  fr: {
    lang: 'fr', name: 'Solutions BLP',
    title: 'Solutions BLP | Si vous pouvez l’imaginer, on peut le bâtir',
    description: 'Des logiciels sur mesure pour les entreprises de métiers, de construction et de transport au Québec. Dites-nous ce que vous aimeriez que votre bureau fasse, et on le bâtit.',
    nav: { wall: 'Idées', work: 'Réalisations', how: 'Comment ça marche', cta: 'Parlez-nous de votre idée' },
    hero: {
      eyebrow: 'Logiciels sur mesure pour les entreprises de métiers, de construction et de transport au Québec',
      h1: ['Si vous pouvez l’imaginer,', 'on peut le <em>bâtir.</em>'],
      sub: 'Les heures que votre bureau perd dans la paperasse sont pleines de logiciels que personne n’a encore bâtis. Dites-nous ce que vous aimeriez qui marche autrement, et on le bâtit autour de la façon dont votre entreprise roule déjà.',
      ask: 'Qu’est-ce que vous aimeriez que votre bureau fasse?',
      placeholder: 'ex. Mes gars textent leurs heures et ça remplit la feuille de temps',
      launch: 'Lancez-la',
      launched: 'Excellent. Votre idée est dans le formulaire plus bas, prête à envoyer.',
      scroll: 'Ou descendez pour voir ce qui est possible',
    },
    ideas: ['Textez vos heures, recevez la feuille de temps', 'Une soumission à partir d’une photo', 'Des factures qui se relancent toutes seules', 'Rappels d’inspection SAAQ', 'Reçus classés dans la bonne job', 'Des extras qui se facturent', 'Un écran pour toutes vos jobs', 'Répartition par texto', 'Entretien préventif par camion', 'Notes vocales en bons de travail', 'Avenants signés sur le chantier', 'Liste de matériel à partir de la soumission', 'Rapports de chantier quotidiens', 'Lien de paiement sur chaque facture', 'Qui me doit encore de l’argent?', 'Photos de chantier classées par adresse', 'Reçus d’essence dans les livres', 'L’horaire des gars pour demain', 'Suivi des garanties', 'Listes de sécurité sur le téléphone', 'Comparateur de prix fournisseurs', 'Feuilles de temps vers la paie', 'Des soumissions qui font leur suivi', 'Portail client', 'Registre de location d’équipement', 'Inventaire dans le camion', 'Kilométrage par job', 'Photos avant-après au client', 'Les chiffres de la semaine pour le boss', 'Renouvellement de permis et de licences', 'Connaissements sans rien retaper', 'Registres des chauffeurs au même endroit', 'Factures de sous-traitants jumelées aux jobs', 'Des retenues jamais oubliées', 'Demandes de clients dans le calendrier', 'Estimations en deux minutes', 'Suivi des outils empruntés', 'Appels de service réservés par texto', 'Rappels d’entretien saisonnier', 'QuickBooks sans la saisie'],
    wall: {
      eyebrow: 'Idées',
      h2: 'Chaque entreprise roule différemment. Ce qu’on bâtit aussi.',
      lead: 'Voici quelques-unes des choses sur lesquelles une entreprise de métiers ou de transport pourrait rouler. Aucune n’est un forfait. Chacune commence par quelqu’un qui demande : « Y a-tu moyen d’arrêter de faire ça à la main? »',
      yours: 'La vôtre va ici',
      yoursSub: 'Peu importe ce que vous imaginez.',
    },
    mocks: { invoice: 'Facture', paid: 'Payée', timesheet: 'Feuille de temps', fromText: 'par texto', dispatch: 'Demain', inspection: 'Inspection', due: 'SAAQ dans 12 jours', receipt: 'Reçu', filed: 'Classé dans la job 218', quote: 'Soumission', reminder: 'Relance envoyée', change: 'Extra sur le chantier', approve: 'Approuver', week: 'Cette semaine', owed: 'À recevoir', photos: 'Photos de chantier', stock: 'Stock du camion', route: 'Trajet', voice: 'Note vocale', workorder: 'Bon de travail créé' },
    work: {
      eyebrow: 'Nos réalisations',
      h2: 'Déjà en marche dans de vraies entreprises.',
      lead: 'Chacune a commencé par une phrase de la personne qui fait le travail.',
      cases: [
        { tag: 'Camionnage', name: 'PM Boss', img: '', link: 'https://pmboss.app', linkLabel: 'pmboss.app', quote: '« Je suis l’entretien de mon camion dans un calepin. »',
          body: 'Maintenant, le chauffeur parle à l’app après chaque job. Elle enregistre le travail, suit le prochain entretien préventif et l’inspection SAAQ, et rédige le rapport.' },
        { tag: 'Services résidentiels', name: 'SOS Maison Ops Center', img: 'sosmaison-dashboard.jpg', quote: '« On paie pour un logiciel qu’on ne peut pas changer. »',
          body: 'Soumissions, jobs, paiements et clients sont maintenant au même endroit, dans un logiciel qui appartient à l’entreprise, avec des rappels qui partent tout seuls.' },
        { tag: 'Polissage de métal', name: 'Presto Polish', img: '', quote: '« Les factures me mangent mes soirées. »',
          body: 'La facturation prenait environ cinq heures par semaine dans Excel. Maintenant, les propriétaires envoient une facture de leur téléphone, sur le chantier, en à peu près deux minutes.' },
      ],
      soon: 'D’autres s’en viennent. On bâtit en ce moment pour quelques autres entreprises de métiers.',
      shot: 'Capture d’écran à venir',
    },
    how: {
      eyebrow: 'Comment ça marche',
      h2: 'D’une phrase à un logiciel en qui vous avez confiance.',
      steps: [
        ['On vient s’asseoir avec vous', 'Trente minutes avec la personne qui fait votre paperasse, à regarder une vraie job passer du début jusqu’à la facture. C’est gratuit, et on vous dit honnêtement ce qu’on pourrait lui enlever des mains.'],
        ['Vous voyez une démo', 'Quelques jours plus tard, vous le voyez fonctionner sur des documents qui ressemblent aux vôtres, avant de vous engager.'],
        ['On le bâtit en morceaux', 'On bâtit et on teste dans une copie, jamais dans votre système en direct ni dans votre comptabilité.'],
        ['Il roule à côté de votre ancienne façon', 'Votre façon de faire reste en place tant que vous n’avez pas confiance dans la nouvelle. Vos employés approuvent tout, et on les forme nous-mêmes.'],
        ['On reste là, et on imagine la suite', 'On garde le tout en marche et on l’ajuste à mesure que vous grandissez. Ensuite, on regarde la prochaine chose à vous enlever des mains.'],
      ],
    },
    about: {
      eyebrow: 'Qui on est',
      h2: 'Deux propriétaires qui bâtissent le logiciel.',
      body: 'On est <strong>Emrique Gauthier</strong> et <strong>Kurtis Sutton</strong>. On gère nos propres entreprises, et on a bâti nos premiers logiciels pour se débarrasser de notre propre paperasse. Vous faites affaire avec les deux personnes qui le bâtissent, en français ou en anglais.',
    },
    contact: {
      eyebrow: 'À vous',
      h2: 'Dites-nous l’idée. On vous dit comment on la bâtirait.',
      sub: 'Quelques lignes suffisent. On vous répond en un jour ouvrable.',
      name: 'Votre nom', phone: 'Téléphone', business: 'Nom de l’entreprise',
      message: 'Qu’est-ce que vous aimeriez que votre bureau fasse?',
      send: 'Envoyer mon idée', sending: 'Envoi…', error: 'Oups, réessayez',
      thanks: 'Merci! On a bien reçu votre idée et on vous revient en un jour ouvrable.',
      subject: 'Nouvelle idée de solutionblp.com (FR)',
    },
  },
};

// Small app previews for the scrolling wall, drawn in HTML/CSS (no screenshots needed).
const mocks = (m) => ({
  invoice: `<div class="mk"><div class="mh"><b>${m.invoice} #1042</b><span class="pill ok">${m.paid} ✓</span></div><div class="ln"><i style="width:62%"></i><em>480,00</em></div><div class="ln"><i style="width:48%"></i><em>215,50</em></div><div class="ln"><i style="width:55%"></i><em>96,00</em></div><div class="tot"><span>Total</span><b>791,50 $</b></div></div>`,
  timesheet: `<div class="mk"><div class="mh"><b>${m.timesheet}</b><span class="pill">${m.fromText}</span></div><div class="bub">7h → 15h30 · Tremblay</div><div class="bars sm">${[70, 85, 60, 90, 78].map((h) => `<i style="height:${h}%"></i>`).join('')}</div></div>`,
  dispatch: `<div class="mk"><div class="mh"><b>${m.dispatch}</b><span class="pill">3</span></div><div class="cols"><div><span class="blk a"></span><span class="blk b"></span></div><div><span class="blk c"></span></div><div><span class="blk b"></span><span class="blk a"></span><span class="blk c"></span></div></div></div>`,
  inspection: `<div class="mk"><div class="mh"><b>${m.inspection}</b><span class="pill warn">!</span></div><div class="chk on"><s></s><i style="width:60%"></i></div><div class="chk on"><s></s><i style="width:45%"></i></div><div class="chk"><s></s><i style="width:52%"></i></div><div class="foot">${m.due}</div></div>`,
  receipt: `<div class="mk"><div class="mh"><b>${m.receipt}</b><span class="pill">IMG</span></div><div class="rcpt"><i></i><i></i><i></i><i style="width:40%"></i></div><div class="foot ok">→ ${m.filed}</div></div>`,
  quote: `<div class="mk"><div class="mh"><b>${m.quote} #318</b><span class="pill">2 480 $</span></div><div class="tl"><span class="dot on"></span><i></i><span class="dot on"></span><i></i><span class="dot"></span></div><div class="foot">${m.reminder} ✓</div></div>`,
  change: `<div class="mk"><div class="mh"><b>${m.change}</b><span class="pill">+180 $</span></div><div class="ln"><i style="width:70%"></i></div><div class="ln"><i style="width:40%"></i></div><button tabindex="-1">${m.approve}</button></div>`,
  week: `<div class="mk"><div class="mh"><b>${m.week}</b><span class="pill ok">+12%</span></div><div class="bars"><i style="height:40%"></i><i style="height:65%"></i><i style="height:50%"></i><i style="height:80%"></i><i style="height:72%"></i><i style="height:95%"></i></div></div>`,
  owed: `<div class="mk"><div class="mh"><b>${m.owed}</b><span class="pill warn">4</span></div><div class="ln"><i style="width:50%"></i><em>1 240 $</em></div><div class="ln"><i style="width:38%"></i><em>860 $</em></div><div class="ln"><i style="width:44%"></i><em>395 $</em></div></div>`,
  photos: `<div class="mk"><div class="mh"><b>${m.photos}</b><span class="pill">24</span></div><div class="ph4"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>`,
  stock: `<div class="mk"><div class="mh"><b>${m.stock}</b><span class="pill">12</span></div><div class="meter"><i style="width:80%"></i></div><div class="meter"><i style="width:35%" class="lo"></i></div><div class="meter"><i style="width:60%"></i></div></div>`,
  route: `<div class="mk"><div class="mh"><b>${m.route}</b><span class="pill">84 km</span></div><svg viewBox="0 0 200 70" class="map"><path d="M10 55 C 50 10, 90 70, 130 30 S 180 20, 190 12" /><circle cx="10" cy="55" r="4"/><circle cx="130" cy="30" r="4"/><circle cx="190" cy="12" r="4"/></svg></div>`,
  voice: `<div class="mk"><div class="mh"><b>${m.voice}</b><span class="pill">0:14</span></div><div class="wave">${Array.from({ length: 22 }, (_, i) => `<i style="height:${20 + ((i * 37) % 70)}%"></i>`).join('')}</div><div class="foot ok">→ ${m.workorder}</div></div>`,
});

const page = (c) => {
  const M = mocks(c.mocks);
  const keys = Object.keys(M);
  const ORDERS = [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9], [10, 11, 12, 3, 6, 0, 9, 2, 5, 8], [7, 4, 1, 11, 8, 12, 2, 10, 6, 3]];
  const row = (r) => { const cards = ORDERS[r].map((i) => M[keys[i]]).join(''); return cards + cards; };
  return `<!DOCTYPE html>
<html lang="${c.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${c.title}</title>
<meta name="description" content="${c.description}">
<link rel="canonical" href="${SITE}/${c.lang}/">
<link rel="alternate" hreflang="en" href="${SITE}/en/">
<link rel="alternate" hreflang="fr" href="${SITE}/fr/">
<link rel="alternate" hreflang="x-default" href="${SITE}/en/">
<meta property="og:title" content="${c.title}">
<meta property="og:description" content="${c.description}">
<meta name="theme-color" content="#070b1a">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&family=Inter:wght@400;500;600&family=Instrument+Serif:ital@1&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../css/site.css">
</head>
<body>

<header class="top"><nav>
  <a class="brand" href="#top"><span class="mark" aria-hidden="true"></span>${c.name}</a>
  <div class="links"><a href="#wall">${c.nav.wall}</a><a href="#work">${c.nav.work}</a><a href="#how">${c.nav.how}</a></div>
  <div class="right">
    <span class="lang"><a class="${c.lang === 'fr' ? 'on' : ''}" href="../fr/" data-lang>FR</a><a class="${c.lang === 'en' ? 'on' : ''}" href="../en/" data-lang>EN</a></span>
    <a class="btn sm" href="#contact">${c.nav.cta}</a>
  </div>
</nav></header>

<main id="top">
  <section class="hero" id="hero">
    <canvas id="sky" aria-hidden="true"></canvas>
    <div class="aurora" aria-hidden="true"><i></i><i></i><i></i></div>
    <div class="ideas" id="ideas" aria-hidden="true"></div>
    <div class="hero-in">
      <span class="eyebrow"><span class="pulse"></span>${c.hero.eyebrow}</span>
      <h1><span>${c.hero.h1[0]}</span><span>${c.hero.h1[1]}</span></h1>
      <p class="sub">${c.hero.sub}</p>
      <form class="launch" id="launch" autocomplete="off">
        <label for="idea">${c.hero.ask}</label>
        <div class="field"><input id="idea" name="idea" placeholder="${c.hero.placeholder}" maxlength="160"><button class="btn" type="submit">${c.hero.launch} <span aria-hidden="true">↗</span></button></div>
        <p class="launched" id="launched" hidden><a href="#contact">${c.hero.launched} ↓</a></p>
      </form>
      <a class="scroll" href="#wall">${c.hero.scroll} ↓</a>
    </div>
  </section>

  <section id="wall" class="wall-sec">
    <div class="wrap head">
      <span class="eyebrow rv">${c.wall.eyebrow}</span>
      <h2 class="rv">${c.wall.h2}</h2>
      <p class="lead rv">${c.wall.lead}</p>
    </div>
    <div class="wall" aria-hidden="true">
      <div class="row"><div class="track a">${row(0)}</div></div>
      <div class="row"><div class="track b">${row(1)}</div></div>
      <div class="row"><div class="track c">${row(2)}</div></div>
    </div>
    <div class="wrap"><a class="yours rv" href="#contact"><span class="plus">+</span><span><b>${c.wall.yours}</b><small>${c.wall.yoursSub}</small></span><span class="arr">→</span></a></div>
  </section>

  <section id="work"><div class="wrap">
    <span class="eyebrow rv">${c.work.eyebrow}</span>
    <h2 class="rv">${c.work.h2}</h2>
    <p class="lead rv">${c.work.lead}</p>
    <div class="cases">
      ${c.work.cases.map((k, i) => `<article class="case rv${i === 1 ? ' big' : ''}">
        <div class="frame">${k.img ? `<img src="../img/${k.img}" alt="${k.name}" loading="lazy">` : `<span class="ph"><span class="star"></span>${k.name}<small>${c.work.shot}</small></span>`}</div>
        <div class="body"><small class="tag">${k.tag}</small><p class="q">${k.quote}</p><h3>${k.name}</h3><p>${k.body}</p>${k.link ? `<a class="textlink" href="${k.link}" target="_blank" rel="noopener">${k.linkLabel} ↗</a>` : ''}</div>
      </article>`).join('\n      ')}
    </div>
    <p class="soon rv"><span class="pulse"></span>${c.work.soon}</p>
  </div></section>

  <section id="how"><div class="wrap">
    <span class="eyebrow rv">${c.how.eyebrow}</span>
    <h2 class="rv">${c.how.h2}</h2>
    <ol class="steps" id="steps">
      <svg class="thread" aria-hidden="true" preserveAspectRatio="none"><path id="thread" /></svg>
      ${c.how.steps.map(([h, p], i) => `<li class="rv"><span class="node"><span>${i + 1}</span></span><div><h3>${h}</h3><p>${p}</p></div></li>`).join('\n      ')}
    </ol>
  </div></section>

  <section id="about"><div class="wrap about">
    <span class="eyebrow rv">${c.about.eyebrow}</span>
    <h2 class="rv">${c.about.h2}</h2>
    <p class="rv">${c.about.body}</p>
  </div></section>

  <section id="contact"><div class="wrap">
    <div class="cta rv">
      <canvas id="sky2" aria-hidden="true"></canvas>
      <div class="cta-in">
        <span class="eyebrow">${c.contact.eyebrow}</span>
        <h2>${c.contact.h2}</h2>
        <p>${c.contact.sub}</p>
        <form id="contact-form" method="POST" action="https://formsubmit.co/${FORM}">
          <input type="hidden" name="_cc" value="info@bottomline.marketing">
          <input type="hidden" name="_subject" value="${c.contact.subject}">
          <input type="hidden" name="_template" value="table">
          <input type="hidden" name="_captcha" value="false">
          <input type="text" name="_honey" style="display:none" tabindex="-1" autocomplete="off">
          <textarea name="message" id="message" placeholder="${c.contact.message}" required></textarea>
          <div class="two"><input name="name" placeholder="${c.contact.name}" autocomplete="name" required><input type="tel" name="phone" placeholder="${c.contact.phone}" autocomplete="tel" required></div>
          <input name="business" placeholder="${c.contact.business}" autocomplete="organization">
          <button class="btn lg" type="submit">${c.contact.send} ↗</button>
          <p id="form-msg" class="ok" hidden>${c.contact.thanks}</p>
        </form>
      </div>
    </div>
  </div></section>
</main>

<footer><div class="wrap"><span class="brand sm"><span class="mark" aria-hidden="true"></span>${c.name}</span><span class="lang"><a class="${c.lang === 'fr' ? 'on' : ''}" href="../fr/" data-lang>FR</a><a class="${c.lang === 'en' ? 'on' : ''}" href="../en/" data-lang>EN</a></span><span>© 2026 Bottom-Line Publishing · solutionblp.com</span></div></footer>

<a class="sticky-cta" id="sticky" href="#contact">${c.nav.cta} ↗</a>

<script>
const IDEAS=${JSON.stringify(c.ideas)};
const SENDING=${JSON.stringify(c.contact.sending)},ERR=${JSON.stringify(c.contact.error)};
</script>
<script src="../js/site.js"></script>
</body>
</html>
`;
};

for (const c of Object.values(T)) fs.writeFileSync(new URL(`./${c.lang}/index.html`, import.meta.url), page(c));
console.log('Built en/index.html and fr/index.html');
