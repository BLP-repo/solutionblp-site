// Builds en/index.html, fr/index.html and COPY.md from the copy below, so both languages share one layout.
// Run: node build.mjs
// All the words on the site live in T below. COPY.md is generated from them for easy reading: edit here, not there.
import fs from 'node:fs';

const SITE = 'https://solutionblp.com';
const FORM = 'agenceblp1@gmail.com';

const T = {
  en: {
    lang: 'en', name: 'BLP Solutions',
    title: 'BLP Solutions | Custom software for Quebec trades and transport',
    description: 'Custom software for trade, construction and transport businesses in Quebec. Tell us what you would like to stop doing by hand, and we will build it.',
    nav: { wall: 'Ideas', work: 'Our work', how: 'How it works', about: 'About us', cta: 'Tell us your idea', menu: 'Menu', close: 'Close' },
    hero: {
      eyebrow: 'Custom software for Quebec trades, construction and transport',
      h1: 'We learn exactly how your business runs and <em>make it simpler and more efficient.</em>',
      sub: 'By building custom software around the way you already work. It takes care of the repetitive office work, and you just approve.',
      ask: 'What would you like to stop doing by hand?',
      placeholder: 'e.g. My crew texts their hours and it fills the timesheet',
      launch: 'Let’s build it',
      launched: 'Good one. Taking you to the form…',
    },
    ideas: ['Text your hours, get a timesheet', 'Quote from a photo', 'Invoices that follow up on their own', 'SAAQ inspection reminders', 'Receipts filed to the right job', 'Extras that actually get billed', 'Every job on one screen', 'Dispatch by text', 'A PM schedule for every truck', 'Voice notes that become work orders', 'Change orders signed on site', 'Material lists from the quote', 'Daily job reports in French and English', 'A payment link on every invoice', 'Who still owes me?', 'Job photos sorted by address', 'Fuel receipts straight to the books', 'Tomorrow’s crew schedule', 'Warranty tracker', 'Safety checklists on the phone', 'Supplier price checker', 'Timesheets straight to payroll', 'Quotes that follow up on their own', 'A portal for your customers', 'Equipment rental log', 'Inventory in the van', 'Kilometres per job', 'Before and after photos for the client', 'The week’s numbers for the owner', 'Permit and licence renewals', 'Bills of lading without retyping', 'Driver logs in one place', 'Subcontractor invoices matched to jobs', 'Holdbacks you never forget', 'New leads straight into the calendar', 'Estimates in two minutes', 'Who has which tool', 'Service calls booked by text', 'Seasonal maintenance reminders', 'QuickBooks without the typing'],
    wall: {
      eyebrow: 'Ideas',
      h2: 'Every business runs differently, so we build around how you work.',
      lead: 'Here are a few things we can take off your plate. Each one started with someone asking if there was a way to stop doing it by hand.',
      yours: 'Yours goes here',
      yoursSub: 'Tell us what you’re picturing.',
    },
    work: {
      eyebrow: 'Our work',
      h2: 'Software already running in real businesses.',
      lead: 'Each one started with an owner who was tired of doing something the long way.',
      cases: [
        { tag: 'Trucking', name: 'PM Boss', img: '', link: 'https://pmboss.app', linkLabel: 'pmboss.app', quote: '“I keep my truck’s maintenance in a notebook.”',
          body: 'Now the driver talks to the app after a job. It logs the work, tracks the next PM and SAAQ inspection, and writes the report.' },
        { tag: 'Home services', name: 'SOS Maison Ops Center', img: 'sosmaison-dashboard.jpg', quote: '“We pay for software we can’t change.”',
          body: 'Quotes, jobs, payments and customers are now in one place that the company owns, with reminders that go out on their own.' },
        { tag: 'Metal finishing', name: 'Presto Polish', img: '', quote: '“Invoices eat my evenings.”',
          body: 'Invoicing used to take about five hours a week in Excel. Now the owners send an invoice from their phone on the job site in about two minutes.' },
      ],
      soon: 'We’re building for a few more trade businesses right now.',
      shot: 'Screenshot coming soon',
    },
    how: {
      eyebrow: 'How it works',
      h2: 'From one idea to software your team trusts.',
      steps: [
        ['We sit down with you', 'We spend thirty minutes with whoever does your paperwork and follow one real job from start to invoice. It’s free, and we’ll tell you honestly what we can take off their plate.'],
        ['You see a demo', 'A few days later, you see it working with documents like yours, before you commit to anything.'],
        ['We build it in small pieces', 'We build and test on a copy, never in your live system or your accounting.'],
        ['We test it with you, then switch over', 'Your current process stays in place until you trust the new one. Your team approves everything, and we train them ourselves.'],
        ['We keep it running', 'We look after it and adjust it as you grow. Then we look at the next thing worth taking off your plate.'],
      ],
    },
    about: {
      eyebrow: 'About us',
      h2: 'Two owners who build the software themselves.',
      body: 'We’re <strong>Emrique Gauthier</strong> and <strong>Kurtis Sutton</strong>. We’ve run our own service businesses for more than 10 years, and we built our own software to run them better. You deal directly with the two of us, in French or English, from the first meeting to the day it’s running.',
    },
    contact: {
      eyebrow: 'Your turn',
      h2: 'Tell us your idea. We’ll tell you how we’d build it.',
      sub: 'A few lines is enough. We reply within one business day.',
      name: 'Your name', phone: 'Phone', business: 'Business name',
      message: 'What would you like to stop doing by hand?',
      send: 'Send my idea', sending: 'Sending…', error: 'Something went wrong. Please try again.',
      thanks: 'Thanks! We got your idea and will get back to you within one business day.',
      subject: 'New idea from solutionblp.com (EN)',
    },
  },
  fr: {
    lang: 'fr', name: 'Solutions BLP',
    title: 'Solutions BLP | Logiciels sur mesure pour les métiers et le transport au Québec',
    description: 'Des logiciels sur mesure pour les entreprises de métiers, de construction et de transport au Québec. Dites-nous ce que vous aimeriez arrêter de faire à la main, et on le bâtit.',
    nav: { wall: 'Idées', work: 'Réalisations', how: 'Notre façon de faire', about: 'Qui on est', cta: 'Parlez-nous de votre idée', menu: 'Menu', close: 'Fermer' },
    hero: {
      eyebrow: 'Logiciels sur mesure pour les métiers, la construction et le transport au Québec',
      h1: 'On apprend exactement comment votre entreprise roule, et <em>on la rend plus simple et plus efficace.</em>',
      sub: 'En bâtissant des logiciels sur mesure autour de votre façon de travailler. Ils s’occupent du travail de bureau répétitif, et vous n’avez qu’à approuver.',
      ask: 'Qu’est-ce que vous aimeriez arrêter de faire à la main?',
      placeholder: 'ex. Mes gars textent leurs heures et ça remplit la feuille de temps',
      launch: 'Bâtissons-le',
      launched: 'Bonne idée. On vous amène au formulaire…',
    },
    ideas: ['Textez vos heures, recevez la feuille de temps', 'Une soumission à partir d’une photo', 'Des factures qui font leur propre suivi', 'Rappels d’inspection SAAQ', 'Reçus classés dans le bon chantier', 'Des extras qui sont vraiment facturés', 'Tous vos chantiers sur un écran', 'Répartition par texto', 'Entretien préventif pour chaque camion', 'Notes vocales qui deviennent des bons de travail', 'Avenants signés sur le chantier', 'Liste de matériel à partir de la soumission', 'Rapports de chantier quotidiens en français et en anglais', 'Un lien de paiement sur chaque facture', 'Qui me doit encore de l’argent?', 'Photos de chantier classées par adresse', 'Reçus d’essence directement dans les livres', 'L’horaire de l’équipe pour demain', 'Suivi des garanties', 'Listes de sécurité sur le téléphone', 'Comparateur de prix des fournisseurs', 'Feuilles de temps directement à la paie', 'Des soumissions qui font leur propre suivi', 'Un portail pour vos clients', 'Registre de location d’équipement', 'L’inventaire du camion', 'Kilométrage par chantier', 'Photos avant et après pour le client', 'Les chiffres de la semaine pour le propriétaire', 'Renouvellement des permis et des licences', 'Connaissements sans rien retaper', 'Registres des chauffeurs au même endroit', 'Factures de sous-traitants jumelées aux chantiers', 'Des retenues jamais oubliées', 'Nouveaux clients directement dans le calendrier', 'Des estimations en deux minutes', 'Qui a quel outil', 'Appels de service réservés par texto', 'Rappels d’entretien saisonnier', 'QuickBooks sans la saisie'],
    wall: {
      eyebrow: 'Idées',
      h2: 'Chaque entreprise fonctionne différemment, alors on bâtit selon votre façon de travailler.',
      lead: 'Voici quelques tâches qu’on peut vous enlever. Chacune a commencé par quelqu’un qui s’est demandé s’il y avait moyen d’arrêter de la faire à la main.',
      yours: 'La vôtre va ici',
      yoursSub: 'Dites-nous ce que vous imaginez.',
    },
    work: {
      eyebrow: 'Réalisations',
      h2: 'Des logiciels qui roulent déjà dans de vraies entreprises.',
      lead: 'Chacun est parti d’un propriétaire qui en avait assez de faire une tâche à la main.',
      cases: [
        { tag: 'Camionnage', name: 'PM Boss', img: '', link: 'https://pmboss.app', linkLabel: 'pmboss.app', quote: '« Je note l’entretien de mon camion dans un calepin. »',
          body: 'Maintenant, le chauffeur parle à l’application après chaque travail. Elle note ce qui a été fait, suit le prochain entretien préventif et l’inspection SAAQ, et rédige le rapport.' },
        { tag: 'Services résidentiels', name: 'SOS Maison Ops Center', img: 'sosmaison-dashboard.jpg', quote: '« On paie pour un logiciel qu’on ne peut pas modifier. »',
          body: 'Les soumissions, les travaux, les paiements et les clients sont maintenant au même endroit, dans un logiciel qui appartient à l’entreprise, avec des rappels qui partent tout seuls.' },
        { tag: 'Polissage de métal', name: 'Presto Polish', img: '', quote: '« Les factures me mangent mes soirées. »',
          body: 'La facturation prenait environ cinq heures par semaine dans Excel. Maintenant, les propriétaires envoient une facture de leur téléphone, directement sur le chantier, en environ deux minutes.' },
      ],
      soon: 'On bâtit en ce moment pour quelques autres entreprises de métiers.',
      shot: 'Capture d’écran à venir',
    },
    how: {
      eyebrow: 'Notre façon de faire',
      h2: 'D’une idée à un logiciel en qui votre équipe a confiance.',
      steps: [
        ['On s’assoit avec vous', 'On passe trente minutes avec la personne qui fait votre paperasse, et on suit un vrai contrat du début jusqu’à la facture. C’est gratuit, et on vous dit honnêtement ce qu’on peut lui enlever.'],
        ['Vous voyez une démo', 'Quelques jours plus tard, vous le voyez fonctionner avec des documents comme les vôtres, avant de vous engager.'],
        ['On le bâtit petit à petit', 'On bâtit et on teste sur une copie, jamais dans votre système en place ni dans votre comptabilité.'],
        ['On le teste avec vous, puis on fait la transition', 'Votre façon de faire actuelle reste en place tant que vous n’avez pas confiance dans la nouvelle. Votre équipe approuve tout, et on la forme nous-mêmes.'],
        ['On s’en occupe', 'On s’occupe du logiciel et on l’ajuste à mesure que vous grandissez. Ensuite, on regarde la prochaine tâche à vous enlever.'],
      ],
    },
    about: {
      eyebrow: 'Qui on est',
      h2: 'Deux propriétaires qui bâtissent eux-mêmes le logiciel.',
      body: 'On est <strong>Emrique Gauthier</strong> et <strong>Kurtis Sutton</strong>. On gère nos propres entreprises de services depuis plus de 10 ans, et on a bâti nos propres logiciels pour mieux les faire rouler. Vous faites affaire directement avec nous deux, en français ou en anglais, de la première rencontre jusqu’au jour où tout roule.',
    },
    contact: {
      eyebrow: 'À vous',
      h2: 'Dites-nous votre idée. On vous dit comment on la bâtirait.',
      sub: 'Quelques lignes suffisent. On vous répond en un jour ouvrable.',
      name: 'Votre nom', phone: 'Téléphone', business: 'Nom de l’entreprise',
      message: 'Qu’est-ce que vous aimeriez arrêter de faire à la main?',
      send: 'Envoyer mon idée', sending: 'Envoi…', error: 'Une erreur est survenue. Veuillez réessayer.',
      thanks: 'Merci! On a bien reçu votre idée et on vous revient en un jour ouvrable.',
      subject: 'Nouvelle idée de solutionblp.com (FR)',
    },
  },
};

const brand = (c) => (c.lang === 'fr' ? 'Solutions <b>BLP</b>' : '<b>BLP</b> Solutions');
const langs = (c) => `<span class="lang"><a class="${c.lang === 'fr' ? 'on' : ''}" href="../fr/" data-lang>FR</a><a class="${c.lang === 'en' ? 'on' : ''}" href="../en/" data-lang>EN</a></span>`;

const page = (c) => {
  // three rows of the idea list, each doubled so it loops without a seam
  const third = Math.ceil(c.ideas.length / 3);
  const row = (r) => { const words = c.ideas.slice(r * third, (r + 1) * third).map((w) => `<span>${w}</span>`).join(''); return words + words; };
  const links = `<a href="#wall">${c.nav.wall}</a><a href="#work">${c.nav.work}</a><a href="#how">${c.nav.how}</a><a href="#about">${c.nav.about}</a>`;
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
<meta property="og:type" content="website">
<meta property="og:url" content="${SITE}/${c.lang}/">
<meta property="og:image" content="${SITE}/img/og-share.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${SITE}/img/og-share.png">
<link rel="icon" type="image/png" href="../img/favicon.png">
<link rel="apple-touch-icon" href="../img/favicon.png">
<meta name="theme-color" content="#0d4fb8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="preload" as="image" href="../img/sky-day.jpg" media="(min-width:761px)">
<link rel="stylesheet" href="../css/site.css">
</head>
<body>

<header class="top" id="top-bar"><nav>
  <a class="brand" href="#top">${brand(c)}</a>
  <div class="links">${links}</div>
  <div class="right">
    ${langs(c)}
    <a class="btn sm cta-top" href="#contact">${c.nav.cta}</a>
    <button class="burger" id="burger" type="button" aria-expanded="false" aria-controls="mnav" aria-label="${c.nav.menu}" data-open="${c.nav.menu}" data-close="${c.nav.close}"><span></span><span></span></button>
  </div>
</nav>
<div class="mnav" id="mnav">
  <div class="mlinks">${links}</div>
  <a class="btn lg" href="#contact">${c.nav.cta}</a>
  ${langs(c)}
</div></header>

<main id="top">
  <section class="hero" id="hero">
    <div class="photo" aria-hidden="true"></div>
    <div class="shade" aria-hidden="true"></div>
    <div class="ideas" id="ideas" aria-hidden="true"></div>
    <div class="hero-in" id="hero-in">
      <span class="eyebrow">${c.hero.eyebrow}</span>
      <h1>${c.hero.h1}</h1>
      <p class="sub">${c.hero.sub}</p>
      <form class="launch" id="launch" autocomplete="off">
        <label for="idea">${c.hero.ask}</label>
        <div class="field"><input id="idea" name="idea" placeholder="${c.hero.placeholder}" maxlength="160"><button class="btn" type="submit">${c.hero.launch}</button></div>
        <p class="launched" id="launched" hidden><a href="#contact">${c.hero.launched} ↓</a></p>
      </form>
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
      ${c.work.cases.map((k) => `<article class="case rv">
        <div class="frame">${k.img ? `<img src="../img/${k.img}" alt="${k.name}" loading="lazy">` : `<span class="ph">${k.name}<small>${c.work.shot}</small></span>`}</div>
        <div class="body"><small class="tag">${k.tag}</small><p class="q">${k.quote}</p><h3>${k.name}</h3><p>${k.body}</p>${k.link ? `<a class="textlink" href="${k.link}" target="_blank" rel="noopener">${k.linkLabel} ↗</a>` : ''}</div>
      </article>`).join('\n      ')}
    </div>
    <p class="soon rv">${c.work.soon}</p>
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
          <button class="btn lg" type="submit">${c.contact.send}</button>
          <p id="form-msg" class="ok" hidden>${c.contact.thanks}</p>
        </form>
      </div>
    </div>
  </div></section>
</main>

<footer><div class="wrap"><span class="brand">${brand(c)}</span>${langs(c)}<span>© 2026 Bottom-Line Publishing · solutionblp.com</span></div></footer>

<a class="sticky-cta" id="sticky" href="#contact">${c.nav.cta}</a>

<script>
const IDEAS=${JSON.stringify(c.ideas)};
const SENDING=${JSON.stringify(c.contact.sending)},ERR=${JSON.stringify(c.contact.error)},BIZ=${JSON.stringify(c.contact.business)};
</script>
<script src="../js/site.js"></script>
</body>
</html>
`;
};

for (const c of Object.values(T)) fs.writeFileSync(new URL(`./${c.lang}/index.html`, import.meta.url), page(c));

// COPY.md: every line of text, English with its French under it, in page order.
const strip = (s) => s.replace(/<[^>]+>/g, '');
const lines = [];
const walk = (en, fr, path) => {
  if (typeof en === 'string') { if (['lang', 'img', 'link', 'subject'].includes(path.at(-1))) return; lines.push(`**[${path.join(' › ')}]**  \n${strip(en)}  \n_FR: ${strip(fr)}_\n`); return; }
  if (Array.isArray(en) && typeof en[0] === 'string' && path.at(-1) === 'ideas') { lines.push(`**[ideas]**\n\n| English | Français |\n|---|---|\n${en.map((x, i) => `| ${x} | ${fr[i]} |`).join('\n')}\n`); return; }
  for (const k of Object.keys(en)) walk(en[k], fr[k], [...path, k]);
};
walk(T.en, T.fr, []);
fs.writeFileSync(new URL('./COPY.md', import.meta.url), `# solutionblp.com: all the words on the page\n\nGenerated by \`node build.mjs\` from the copy in \`build.mjs\`. To change a line, tell Claude (or edit \`build.mjs\`), then rebuild. Editing this file does nothing.\n\n${lines.join('\n')}`);
console.log('Built en/index.html, fr/index.html and COPY.md');
