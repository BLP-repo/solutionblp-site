// Builds en/index.html and fr/index.html from the copy below, so both languages always share one layout.
// Run: node build.mjs   (then open en/index.html through a local server)
import fs from 'node:fs';

// Which look ships. While choosing, the preview bar (bottom left) switches between the four.
const DEFAULT_THEME = 'paper';
const SITE = 'https://solutionblp.com';
const FORM = 'agenceblp1@gmail.com';

const T = {
  en: {
    lang: 'en', other: 'fr', otherLabel: 'FR', name: 'BLP Solutions',
    title: 'BLP Solutions | Less paperwork for Quebec trade and transport businesses',
    description: 'We build software that takes the retyping and paper chasing off trade, construction and transport businesses in Quebec. Your people approve everything.',
    nav: { build: 'What we build', work: 'Our work', how: 'How it works', cta: 'Get in touch' },
    hero: {
      eyebrow: 'For trade, construction and transport businesses in Quebec',
      h1: 'We take the <em>paperwork</em> off your business.',
      sub: 'Crew texts, timesheets, job photos, quotes and invoices. We build software that handles them for you. Your people approve everything, and you keep the software you already use.',
      cta: 'Tell us what eats your week',
      note: 'Built by the two people you’ll actually talk to.',
    },
    build: {
      eyebrow: 'What we build',
      h2: 'Software built around how your business already works.',
      lead: 'Every business runs a little differently, so we don’t sell a package. We look at how the work gets done today and build whatever takes it off your plate. Here’s the kind of thing we often start with.',
      items: [
        ['Quotes to invoices to paid', 'A quote turns into an invoice, and the invoice gets paid, without anyone typing it in twice.'],
        ['Crew hours by text', 'Your guys text their hours from the field, and they land on a timesheet for each job.'],
        ['Photos and receipts filed for you', 'Job photos and supplier receipts end up in the right job file on their own.'],
        ['Extras that get billed', 'Extra work asked for on site gets written down when it happens, so it makes it onto the invoice.'],
      ],
      more: 'Don’t see yours in the list? That’s normal. Most of what we build starts with someone asking, “Is there a way to stop doing this by hand?”',
      moreLink: 'Tell us about yours',
      behind: 'How it works behind the scenes: AI reads the text, photo or email and fills in the details. A person on your team checks it and approves it. Nothing gets sent or saved without them.',
    },
    work: {
      eyebrow: 'Our work',
      h2: 'Software already running in real businesses.',
      cases: [
        { tag: 'Trucking', name: 'PM Boss', img: '', link: 'https://pmboss.app', linkLabel: 'pmboss.app',
          body: 'A truck’s maintenance used to live in a notebook. Now the driver talks to the app after a job, and it logs the work, keeps track of the next PM and SAAQ inspection, and writes the report.' },
        { tag: 'Home services', name: 'SOS Maison Ops Center', img: 'sosmaison-dashboard.jpg',
          body: 'Quotes, jobs, payments and customers in one place. It replaced a $200-a-month subscription with software the company owns, plus reminders that go out on their own.' },
        { tag: 'Metal finishing', name: 'Presto Polish', img: '',
          body: 'Invoicing used to take about five hours a week in Excel, at night. Now the owners send an invoice from their phone on the job site in about two minutes.' },
      ],
      soonTitle: 'More on the way',
      soon: 'We’re building for a few more trade businesses right now. Their stories go up here very soon.',
      shot: 'Screenshot coming soon',
    },
    how: {
      eyebrow: 'How it works',
      h2: 'We start small and build one piece at a time.',
      steps: [
        ['We come sit with you', 'We spend 30 minutes with whoever does your paperwork and watch one real job go from start to invoice. It’s free, and we’ll tell you honestly what we could take off their plate.'],
        ['You see a demo', 'A few days later, you see it working on documents that look like yours, before you commit to anything.'],
        ['We build it in pieces', 'We build and test in a safe copy, never in your live system or your accounting.'],
        ['It runs next to your old way', 'Your old process stays until you trust the new one. We train your team ourselves, in person.'],
        ['We stay on', 'We keep it running, fix what breaks and adjust it when your business changes. Then we look at the next thing worth taking off your plate.'],
      ],
    },
    about: {
      eyebrow: 'Who we are',
      h2: 'Two owners who build the software.',
      body: 'We’re <strong>Emrique Gauthier</strong> and <strong>Kurtis Sutton</strong>. We run businesses of our own, and we built our first software to get rid of our own paperwork. You deal with the two people building it, in French or English.',
    },
    contact: {
      h2: 'Tell us what eats your week.',
      sub: 'A few lines is enough. We reply within one business day.',
      name: 'Your name', phone: 'Phone', business: 'Business name',
      message: 'What takes the most time in your office? (optional)',
      send: 'Send', sending: 'Sending…', error: 'Something went wrong, try again',
      thanks: 'Thanks! We got your message and will get back to you within one business day.',
      subject: 'New message from solutionblp.com (EN)',
    },
    footer: 'Bottom-Line Publishing',
  },
  fr: {
    lang: 'fr', other: 'en', otherLabel: 'EN', name: 'Solutions BLP',
    title: 'Solutions BLP | Moins de paperasse pour les entreprises de métiers et de transport au Québec',
    description: 'On bâtit des logiciels qui enlèvent la saisie en double et la paperasse aux entreprises de métiers, de construction et de transport au Québec. Vos employés approuvent tout.',
    nav: { build: 'Ce qu’on bâtit', work: 'Nos réalisations', how: 'Comment ça marche', cta: 'Nous écrire' },
    hero: {
      eyebrow: 'Pour les entreprises de métiers, de construction et de transport au Québec',
      h1: 'On enlève la <em>paperasse</em> de votre entreprise.',
      sub: 'Textos des gars, feuilles de temps, photos de chantier, soumissions et factures. On bâtit le logiciel qui s’en occupe pour vous. Vos employés approuvent tout, et vous gardez les logiciels que vous utilisez déjà.',
      cta: 'Dites-nous ce qui gruge votre semaine',
      note: 'Bâti par les deux personnes à qui vous allez vraiment parler.',
    },
    build: {
      eyebrow: 'Ce qu’on bâtit',
      h2: 'Des logiciels bâtis autour de la façon dont votre entreprise fonctionne déjà.',
      lead: 'Chaque entreprise fonctionne un peu différemment, alors on ne vend pas de forfait. On regarde comment le travail se fait aujourd’hui et on bâtit ce qu’il faut pour vous l’enlever des mains. Voici le genre de choses par lesquelles on commence souvent.',
      items: [
        ['De la soumission à la facture payée', 'La soumission devient une facture, et la facture se fait payer, sans que personne retape quoi que ce soit.'],
        ['Les heures par texto', 'Vos gars textent leurs heures du chantier, et elles arrivent sur une feuille de temps par job.'],
        ['Photos et reçus classés pour vous', 'Les photos de chantier et les reçus de fournisseurs se rangent tout seuls dans le bon dossier.'],
        ['Des extras qui se facturent', 'Les extras demandés sur le chantier sont notés sur le moment, pour qu’ils se retrouvent sur la facture.'],
      ],
      more: 'Vous ne voyez pas votre cas dans la liste? C’est normal. La plupart de ce qu’on bâtit commence par quelqu’un qui demande : « Y a-tu moyen d’arrêter de faire ça à la main? »',
      moreLink: 'Parlez-nous du vôtre',
      behind: 'Comment ça marche en coulisses : l’IA lit le texto, la photo ou le courriel et remplit les détails. Une personne de votre équipe vérifie et approuve. Rien n’est envoyé ni enregistré sans elle.',
    },
    work: {
      eyebrow: 'Nos réalisations',
      h2: 'Des logiciels qui roulent déjà dans de vraies entreprises.',
      cases: [
        { tag: 'Camionnage', name: 'PM Boss', img: '', link: 'https://pmboss.app', linkLabel: 'pmboss.app',
          body: 'L’entretien du camion tenait dans un calepin. Maintenant, le chauffeur parle à l’app après chaque job : elle enregistre le travail, suit le prochain entretien préventif et l’inspection SAAQ, et rédige le rapport.' },
        { tag: 'Services résidentiels', name: 'SOS Maison Ops Center', img: 'sosmaison-dashboard.jpg',
          body: 'Soumissions, jobs, paiements et clients au même endroit. Ça a remplacé un abonnement de 200 $ par mois par un logiciel qui appartient à l’entreprise, avec des rappels qui partent tout seuls.' },
        { tag: 'Polissage de métal', name: 'Presto Polish', img: '',
          body: 'La facturation prenait environ cinq heures par semaine dans Excel, le soir. Maintenant, les propriétaires envoient une facture de leur téléphone, sur le chantier, en à peu près deux minutes.' },
      ],
      soonTitle: 'D’autres s’en viennent',
      soon: 'On bâtit en ce moment pour quelques autres entreprises de métiers. Leurs histoires arrivent ici très bientôt.',
      shot: 'Capture d’écran à venir',
    },
    how: {
      eyebrow: 'Comment ça marche',
      h2: 'On commence petit et on bâtit une pièce à la fois.',
      steps: [
        ['On vient s’asseoir avec vous', 'On passe 30 minutes avec la personne qui fait votre paperasse et on regarde une vraie job passer du début jusqu’à la facture. C’est gratuit, et on vous dit honnêtement ce qu’on pourrait lui enlever des mains.'],
        ['Vous voyez une démo', 'Quelques jours plus tard, vous le voyez fonctionner sur des documents qui ressemblent aux vôtres, avant de vous engager.'],
        ['On le bâtit en morceaux', 'On bâtit et on teste dans une copie, jamais dans votre système en direct ni dans votre comptabilité.'],
        ['Il roule à côté de votre ancienne façon', 'Votre façon de faire reste en place tant que vous n’avez pas confiance dans la nouvelle. On forme votre équipe nous-mêmes, en personne.'],
        ['On reste là', 'On garde le tout en marche, on règle ce qui brise et on l’ajuste quand votre entreprise change. Ensuite, on regarde la prochaine chose à vous enlever des mains.'],
      ],
    },
    about: {
      eyebrow: 'Qui on est',
      h2: 'Deux propriétaires qui bâtissent le logiciel.',
      body: 'On est <strong>Emrique Gauthier</strong> et <strong>Kurtis Sutton</strong>. On gère nos propres entreprises, et on a bâti nos premiers logiciels pour se débarrasser de notre propre paperasse. Vous faites affaire avec les deux personnes qui le bâtissent, en français ou en anglais.',
    },
    contact: {
      h2: 'Dites-nous ce qui gruge votre semaine.',
      sub: 'Quelques lignes suffisent. On vous répond en un jour ouvrable.',
      name: 'Votre nom', phone: 'Téléphone', business: 'Nom de l’entreprise',
      message: 'Qu’est-ce qui prend le plus de temps au bureau? (facultatif)',
      send: 'Envoyer', sending: 'Envoi…', error: 'Oups, réessayez',
      thanks: 'Merci! On a bien reçu votre message et on vous revient en un jour ouvrable.',
      subject: 'Nouveau message de solutionblp.com (FR)',
    },
    footer: 'Bottom-Line Publishing',
  },
};

const page = (c) => `<!DOCTYPE html>
<html lang="${c.lang}" data-theme="${DEFAULT_THEME}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${c.title}</title>
<meta name="description" content="${c.description}">
<link rel="canonical" href="${SITE}/${c.lang}/">
<link rel="alternate" hreflang="en" href="${SITE}/en/">
<link rel="alternate" hreflang="fr" href="${SITE}/fr/">
<link rel="alternate" hreflang="x-default" href="${SITE}/en/">
<meta property="og:title" content="${c.name}">
<meta property="og:description" content="${c.description}">
<script>try{var t=new URLSearchParams(location.search).get('theme')||localStorage.getItem('blp-theme');if(t)document.documentElement.dataset.theme=t}catch(e){}</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;700&family=Playfair+Display:ital,wght@0,500;0,600;1,500&family=Roboto:wght@400;500;700&family=Poppins:wght@400;500;600&family=Source+Serif+4:ital,wght@1,400;1,500&family=Archivo:wght@500;700;800&family=Archivo+Narrow:wght@600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../css/site.css">
</head>
<body>
<div class="glow"></div>

<header class="top"><nav>
  <a class="brand" href="#top">${c.name}</a>
  <div class="links"><a href="#build">${c.nav.build}</a><a href="#work">${c.nav.work}</a><a href="#how">${c.nav.how}</a></div>
  <div class="right">
    <span class="lang"><a class="${c.lang === 'fr' ? 'on' : ''}" href="../fr/" data-lang>FR</a><a class="${c.lang === 'en' ? 'on' : ''}" href="../en/" data-lang>EN</a></span>
    <a class="btn" href="#contact">${c.nav.cta}</a>
  </div>
</nav></header>

<a class="sticky-cta" id="sticky" href="#contact">${c.hero.cta} →</a>

<main id="top">
  <section class="hero"><div class="wrap">
    <span class="eyebrow rv">${c.hero.eyebrow}</span>
    <h1 class="rv">${c.hero.h1}</h1>
    <p class="sub rv">${c.hero.sub}</p>
    <div class="hero-cta rv"><a class="btn lg" href="#contact">${c.hero.cta} →</a><span class="note">${c.hero.note}</span></div>
  </div></section>

  <section id="build"><div class="wrap">
    <span class="eyebrow rv">${c.build.eyebrow}</span>
    <h2 class="rv">${c.build.h2}</h2>
    <p class="lead rv">${c.build.lead}</p>
    <div class="grid4">
      ${c.build.items.map(([h, p], i) => `<div class="card rv"><span class="num">${String(i + 1).padStart(2, '0')}</span><h3>${h}</h3><p>${p}</p></div>`).join('\n      ')}
    </div>
    <div class="more rv"><p>${c.build.more}</p><a class="textlink" href="#contact">${c.build.moreLink} →</a></div>
    <p class="behind rv">${c.build.behind}</p>
  </div></section>

  <section id="work" class="band"><div class="wrap">
    <span class="eyebrow rv">${c.work.eyebrow}</span>
    <h2 class="rv">${c.work.h2}</h2>
    <div class="cases">
      ${c.work.cases.map((k) => `<article class="case rv">
        <div class="frame">${k.img ? `<img src="../img/${k.img}" alt="${k.name}" loading="lazy">` : `<span class="ph">${k.name}<small>${c.work.shot}</small></span>`}</div>
        <div class="body"><small class="tag">${k.tag}</small><h3>${k.name}</h3><p>${k.body}</p>${k.link ? `<a class="textlink" href="${k.link}" target="_blank" rel="noopener">${k.linkLabel} ↗</a>` : ''}</div>
      </article>`).join('\n      ')}
      <article class="case soon rv"><div class="body"><small class="tag">${c.work.soonTitle}</small><h3>${c.work.soonTitle}</h3><p>${c.work.soon}</p></div></article>
    </div>
  </div></section>

  <section id="how"><div class="wrap">
    <span class="eyebrow rv">${c.how.eyebrow}</span>
    <h2 class="rv">${c.how.h2}</h2>
    <ol class="steps">
      ${c.how.steps.map(([h, p], i) => `<li class="rv"><span class="num">${String(i + 1).padStart(2, '0')}</span><div><h3>${h}</h3><p>${p}</p></div></li>`).join('\n      ')}
    </ol>
  </div></section>

  <section id="about"><div class="wrap about">
    <span class="eyebrow rv">${c.about.eyebrow}</span>
    <h2 class="rv">${c.about.h2}</h2>
    <p class="rv">${c.about.body}</p>
  </div></section>

  <section id="contact"><div class="wrap">
    <div class="cta rv">
      <h2>${c.contact.h2}</h2>
      <p>${c.contact.sub}</p>
      <form id="contact-form" method="POST" action="https://formsubmit.co/${FORM}">
        <input type="hidden" name="_cc" value="info@bottomline.marketing">
        <input type="hidden" name="_subject" value="${c.contact.subject}">
        <input type="hidden" name="_template" value="table">
        <input type="hidden" name="_captcha" value="false">
        <input type="text" name="_honey" style="display:none" tabindex="-1" autocomplete="off">
        <input name="name" placeholder="${c.contact.name}" autocomplete="name" required>
        <input type="tel" name="phone" placeholder="${c.contact.phone}" autocomplete="tel" required>
        <input name="business" placeholder="${c.contact.business}" autocomplete="organization">
        <textarea name="message" placeholder="${c.contact.message}"></textarea>
        <button class="btn lg" type="submit">${c.contact.send} →</button>
        <p id="form-msg" class="ok" hidden>${c.contact.thanks}</p>
      </form>
    </div>
  </div></section>
</main>

<footer><div class="wrap"><span>© 2026 ${c.footer}</span><span class="lang"><a class="${c.lang === 'fr' ? 'on' : ''}" href="../fr/" data-lang>FR</a><a class="${c.lang === 'en' ? 'on' : ''}" href="../en/" data-lang>EN</a></span><span>solutionblp.com</span></div></footer>

<div class="preview" id="preview" hidden>
  <b>Look:</b>
  <button data-t="paper">Brand kit</button><button data-t="glass">Dark glass</button><button data-t="night">Emrique’s dark</button><button data-t="rugged">Rugged</button>
</div>

<script>
// Language switch keeps your place on the page
document.querySelectorAll('[data-lang]').forEach(a=>a.addEventListener('click',()=>{a.href=a.getAttribute('href')+location.search+location.hash}));
// Reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
// Mobile sticky button
const st=document.getElementById('sticky'),hero=document.querySelector('.hero'),ct=document.getElementById('contact');
function chk(){const h=hero.getBoundingClientRect().bottom<80,c=ct.getBoundingClientRect().top<innerHeight*.7;st.classList.toggle('show',h&&!c)}
addEventListener('scroll',chk,{passive:true});chk();
// Contact form (FormSubmit)
const f=document.getElementById('contact-form');
f.addEventListener('submit',e=>{e.preventDefault();const btn=f.querySelector('button');btn.disabled=true;btn.textContent=${JSON.stringify(c.contact.sending)};
fetch('https://formsubmit.co/ajax/${FORM}',{method:'POST',headers:{'Accept':'application/json'},body:new FormData(f)})
.then(r=>r.json()).then(d=>{if(d.success!=='true'&&d.success!==true)throw 0;f.reset();btn.style.display='none';document.getElementById('form-msg').hidden=false})
.catch(()=>{btn.disabled=false;btn.textContent=${JSON.stringify(c.contact.error)}})});
// Preview bar to compare looks (hidden on the live domain)
if(!/solutionblp\\.com$/.test(location.hostname)){const pv=document.getElementById('preview');pv.hidden=false;
const mark=()=>pv.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.t===document.documentElement.dataset.theme));
pv.querySelectorAll('button').forEach(b=>b.onclick=()=>{document.documentElement.dataset.theme=b.dataset.t;try{localStorage.setItem('blp-theme',b.dataset.t)}catch(e){};mark()});mark()}
</script>
</body>
</html>
`;

for (const c of Object.values(T)) fs.writeFileSync(new URL(`./${c.lang}/index.html`, import.meta.url), page(c));
console.log('Built en/index.html and fr/index.html');
