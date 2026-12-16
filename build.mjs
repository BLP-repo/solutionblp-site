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
      eyebrow: 'Custom software for Quebec construction, trades and transport businesses',
      h1: ['If you feel like there’s a more efficient way to run,', 'there probably is, and we can <em>build it.</em>'],
      sub: 'Most hours of office work spent every week can be saved with custom software that does the repetitive tasks while you just approve. Tell us what you wish worked differently, and we’ll build it on top of how your business already runs.',
      ask: 'What idea would help your business run smoother?',
      placeholder: 'e.g. My guys text their hours and it fills the timesheet',
      launch: 'Launch it',
      launched: 'Love it. Taking you to the form…',
      scroll: 'Or keep scrolling to see what’s possible',
    },
    ideas: ['Text your hours, get a timesheet', 'Quote from a photo', 'Invoices that chase themselves', 'SAAQ inspection reminders', 'Receipts filed to the right job', 'Extras that get billed', 'One screen for every job', 'Dispatch by text', 'PM schedule per truck', 'Voice notes to work orders', 'Change orders signed on site', 'Material lists from the quote', 'Daily job reports in French and English', 'Payment links on every invoice', 'Who still owes me?', 'Job photos sorted by address', 'Fuel receipts to the books', 'Crew schedule for tomorrow', 'Warranty tracker', 'Safety checklists on the phone', 'Supplier price checker', 'Timesheets to payroll', 'Quotes that follow up', 'Customer portal', 'Equipment rental log', 'Inventory in the van', 'Kilometres per job', 'Before and after photos to the client', 'Weekly numbers for the owner', 'Permit and licence renewals', 'Bills of lading without retyping', 'Driver logs in one place', 'Subcontractor invoices matched to jobs', 'Holdbacks you never forget', 'Leads into the calendar', 'Estimates in two minutes', 'Tool checkout tracker', 'Service calls booked by text', 'Seasonal maintenance reminders', 'QuickBooks without the typing'],
    wall: {
      eyebrow: 'Ideas',
      h2: 'Every business runs differently, so we build specifically for how you operate.',
      lead: 'Here are a few solutions for day-to-day tasks. Each one begins with the question, “Is there a way to stop doing this all by hand?”',
      yours: 'Yours goes here',
      yoursSub: 'Whatever you’re picturing.',
    },
    work: {
      eyebrow: 'What we’ve built',
      h2: 'Solutions already running inside real businesses.',
      lead: 'Each of these started with someone questioning how work gets done in their business.',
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
      h2: 'From one idea to software you trust.',
      steps: [
        ['We come sit with you', 'Thirty minutes with whoever does your paperwork, watching one real job go from start to invoice. It’s free, and we tell you honestly what we could take off their plate.'],
        ['You see a demo', 'A few days later, you see it working on documents that look like yours, before you commit to anything.'],
        ['We build it in pieces', 'We build and test in a safe copy, never in your live system or your accounting.'],
        ['We test with you, then implement', 'Your old process stays until you trust the new one. Your people approve everything, and we train them ourselves.'],
        ['We start on the next one', 'We keep it running and adjust it as you grow. Then we look at the next thing worth taking off your plate.'],
      ],
    },
    about: {
      eyebrow: 'Who we are',
      h2: 'Two owners who build the software.',
      body: 'We’re <strong>Emrique Gauthier</strong> and <strong>Kurtis Sutton</strong>. We’ve run service businesses of our own for 10+ years, and we built our own custom software apps to improve our processes. You work directly with two owners who understand the importance of simplicity, who build it for you themselves, and who work in French or English.',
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
      eyebrow: 'Logiciels sur mesure pour les entreprises de construction, de métiers et de transport au Québec',
      h1: ['Si vous sentez qu’il y a une façon plus efficace de rouler,', 'il y en a probablement une, et on peut la <em>bâtir.</em>'],
      sub: 'La plupart des heures passées chaque semaine sur le travail de bureau peuvent être sauvées avec un logiciel sur mesure qui fait les tâches répétitives pendant que vous ne faites qu’approuver. Dites-nous ce que vous aimeriez qui marche autrement, et on le bâtit par-dessus la façon dont votre entreprise roule déjà.',
      ask: 'Quelle idée aiderait votre entreprise à rouler plus facilement?',
      placeholder: 'ex. Mes gars textent leurs heures et ça remplit la feuille de temps',
      launch: 'Lancez-la',
      launched: 'Excellent. On vous amène au formulaire…',
      scroll: 'Ou descendez pour voir ce qui est possible',
    },
    ideas: ['Textez vos heures, recevez la feuille de temps', 'Une soumission à partir d’une photo', 'Des factures qui se relancent toutes seules', 'Rappels d’inspection SAAQ', 'Reçus classés dans la bonne job', 'Des extras qui se facturent', 'Un écran pour toutes vos jobs', 'Répartition par texto', 'Entretien préventif par camion', 'Notes vocales en bons de travail', 'Avenants signés sur le chantier', 'Liste de matériel à partir de la soumission', 'Rapports de chantier quotidiens', 'Lien de paiement sur chaque facture', 'Qui me doit encore de l’argent?', 'Photos de chantier classées par adresse', 'Reçus d’essence dans les livres', 'L’horaire des gars pour demain', 'Suivi des garanties', 'Listes de sécurité sur le téléphone', 'Comparateur de prix fournisseurs', 'Feuilles de temps vers la paie', 'Des soumissions qui font leur suivi', 'Portail client', 'Registre de location d’équipement', 'Inventaire dans le camion', 'Kilométrage par job', 'Photos avant-après au client', 'Les chiffres de la semaine pour le boss', 'Renouvellement de permis et de licences', 'Connaissements sans rien retaper', 'Registres des chauffeurs au même endroit', 'Factures de sous-traitants jumelées aux jobs', 'Des retenues jamais oubliées', 'Demandes de clients dans le calendrier', 'Estimations en deux minutes', 'Suivi des outils empruntés', 'Appels de service réservés par texto', 'Rappels d’entretien saisonnier', 'QuickBooks sans la saisie'],
    wall: {
      eyebrow: 'Idées',
      h2: 'Chaque entreprise roule différemment, alors on bâtit selon votre façon de fonctionner.',
      lead: 'Voici quelques solutions pour les tâches de tous les jours. Chacune commence par la question : « Y a-tu moyen d’arrêter de faire tout ça à la main? »',
      yours: 'La vôtre va ici',
      yoursSub: 'Peu importe ce que vous imaginez.',
    },
    work: {
      eyebrow: 'Ce qu’on a bâti',
      h2: 'Des solutions déjà en marche dans de vraies entreprises.',
      lead: 'Chacune a commencé par quelqu’un qui s’est questionné sur la façon dont le travail se fait dans son entreprise.',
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
      h2: 'D’une idée à un logiciel en qui vous avez confiance.',
      steps: [
        ['On vient s’asseoir avec vous', 'Trente minutes avec la personne qui fait votre paperasse, à regarder une vraie job passer du début jusqu’à la facture. C’est gratuit, et on vous dit honnêtement ce qu’on pourrait lui enlever des mains.'],
        ['Vous voyez une démo', 'Quelques jours plus tard, vous le voyez fonctionner sur des documents qui ressemblent aux vôtres, avant de vous engager.'],
        ['On le bâtit en morceaux', 'On bâtit et on teste dans une copie, jamais dans votre système en direct ni dans votre comptabilité.'],
        ['On teste avec vous, puis on met en place', 'Votre façon de faire reste en place tant que vous n’avez pas confiance dans la nouvelle. Vos employés approuvent tout, et on les forme nous-mêmes.'],
        ['On commence la prochaine', 'On garde le tout en marche et on l’ajuste à mesure que vous grandissez. Ensuite, on regarde la prochaine chose à vous enlever des mains.'],
      ],
    },
    about: {
      eyebrow: 'Qui on est',
      h2: 'Deux propriétaires qui bâtissent le logiciel.',
      body: 'On est <strong>Emrique Gauthier</strong> et <strong>Kurtis Sutton</strong>. On gère nos propres entreprises de services depuis plus de 10 ans, et on a bâti nos propres applications sur mesure pour améliorer nos façons de faire. Vous travaillez directement avec deux propriétaires qui comprennent l’importance de la simplicité, qui bâtissent le logiciel pour vous eux-mêmes, et qui travaillent en français ou en anglais.',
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


const brand = (c) => (c.lang === 'fr' ? 'Solutions <b>BLP</b>' : '<b>BLP</b> Solutions');

const page = (c) => {
  // three rows of the idea list, each doubled so it loops without a seam
  const third = Math.ceil(c.ideas.length / 3);
  const row = (r) => { const words = c.ideas.slice(r * third, (r + 1) * third).map((w) => `<span>${w}</span>`).join(''); return words + words; };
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
<meta name="theme-color" content="#1d5fd1">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="preload" as="image" href="../img/sky-day.jpg" media="(min-width:761px)">
<link rel="stylesheet" href="../css/site.css">
</head>
<body class="day">

<header class="top"><nav>
  <a class="brand" href="#top">${brand(c)}</a>
  <div class="links"><a href="#wall">${c.nav.wall}</a><a href="#work">${c.nav.work}</a><a href="#how">${c.nav.how}</a></div>
  <div class="right">
    <span class="lang"><a class="${c.lang === 'fr' ? 'on' : ''}" href="../fr/" data-lang>FR</a><a class="${c.lang === 'en' ? 'on' : ''}" href="../en/" data-lang>EN</a></span>
    <a class="btn sm" href="#contact">${c.nav.cta}</a>
  </div>
</nav></header>

<main id="top">
  <section class="hero" id="hero">
    <div class="photo" aria-hidden="true"></div>
    <div class="shade" aria-hidden="true"></div>
    <canvas id="sky" aria-hidden="true"></canvas>
    <div class="ideas" id="ideas" aria-hidden="true"></div>
    <div class="hero-in">
      <span class="eyebrow">${c.hero.eyebrow}</span>
      <h1><span>${c.hero.h1[0]}</span><span>${c.hero.h1[1]}</span></h1>
      <p class="sub">${c.hero.sub}</p>
      <form class="launch" id="launch" autocomplete="off">
        <label for="idea">${c.hero.ask}</label>
        <div class="field"><input id="idea" name="idea" placeholder="${c.hero.placeholder}" maxlength="160"><button class="btn" type="submit">${c.hero.launch}</button></div>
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
      ${c.work.cases.map((k, i) => `<article class="case rv">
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

<footer><div class="wrap"><span class="brand">${brand(c)}</span><span class="lang"><a class="${c.lang === 'fr' ? 'on' : ''}" href="../fr/" data-lang>FR</a><a class="${c.lang === 'en' ? 'on' : ''}" href="../en/" data-lang>EN</a></span><span>© 2026 Bottom-Line Publishing · solutionblp.com</span></div></footer>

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
console.log('Built en/index.html and fr/index.html');
