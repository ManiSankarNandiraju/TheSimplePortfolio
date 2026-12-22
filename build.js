// Generates the HTML pages from content.json. Run: node build.js
// The generated pages are committed, so hosting needs no build step.
const fs = require('fs');
const path = require('path');

const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'content.json'), 'utf8'));
const { profile, social, services, skills, education, categories, works, details } = data;

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const paragraphs = list => list.map(t => `<p>${esc(t)}</p>`).join('\n');
const external = 'target="_blank" rel="noopener"';

const NAV = [['index.html', 'Home'], ['about.html', 'About'], ['services.html', 'Services'], ['portfolio.html', 'Portfolio'], ['contact.html', 'Contact']];

function page(file, title, body) {
  const current = NAV.some(([href]) => href === file) ? file : 'portfolio.html';
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} | ${esc(profile.fullName)}</title>
<meta name="description" content="${esc(profile.fullName)}, ${esc(profile.role)}. Software, design, IOT projects, art and writing.">
<link rel="icon" href="assets/img/favicon.png" type="image/png">
<link rel="stylesheet" href="assets/style.css">
<script src="assets/site.js" defer></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap">
    <a class="logo" href="index.html"><img src="assets/img/logo.png" width="170" height="50" alt="${esc(profile.fullName)}"></a>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
    <nav id="nav">
${NAV.map(([href, label]) => `      <a href="${href}"${href === current ? ' aria-current="page"' : ''}>${label}</a>`).join('\n')}
    </nav>
  </div>
</header>
<main id="main">
${body}
</main>
<footer class="site-footer">
  <div class="wrap">
    <ul class="social">
${social.map(s => `      <li><a href="${esc(s.url)}" ${external}>${esc(s.name)}</a></li>`).join('\n')}
    </ul>
    <p>&copy; ${new Date().getFullYear()} ${esc(profile.fullName)}</p>
  </div>
</footer>
</body>
</html>
`;
  fs.writeFileSync(path.join(__dirname, file), html);
}

const heading = (title, sub) => `<div class="page-head wrap">
  <h1>${esc(title)}</h1>${sub ? `\n  <p>${esc(sub)}</p>` : ''}
</div>`;

const serviceCards = () => `<ul class="services">
${services.map((s, i) => `  <li class="card"><img src="assets/img/service-${i + 1}.png" alt="" width="48" height="48"><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join('\n')}
</ul>`;

function workGrid() {
  const byId = Object.fromEntries(categories.map(([id, label, href]) => [id, { label, href }]));
  const filters = [['all', 'All'], ...categories].map(([id, label], i) =>
    `<button type="button" data-filter="${id}" aria-pressed="${i === 0}">${esc(label)}</button>`).join('\n  ');
  const cards = works.map(w => {
    const { label, href } = byId[w.cat];
    if (!w.img) {
      return `  <li class="card work note" data-cat="${w.cat}"><p>${esc(w.text)}</p><h3>${esc(w.title)}</h3><span>${esc(label)}</span></li>`;
    }
    return `  <li class="card work" data-cat="${w.cat}">
    <a class="thumb" href="assets/img/work/${w.img}.webp" data-zoom="works" data-caption="${esc(w.title)}"><img src="assets/img/work/${w.img}.webp" alt="${esc(w.title)}" loading="lazy"></a>
    <h3><a href="${href}">${esc(w.title)}</a></h3><span>${esc(label)}</span>
  </li>`;
  }).join('\n');
  return `<div class="filters" role="group" aria-label="Filter works">
  ${filters}
</div>
<ul class="works">
${cards}
</ul>`;
}

function media(block) {
  if (!block.image && !block.embed && !block.slides && !block.gallery) return '<div></div>';
  if (block.image) return `<img class="logo-art" src="assets/img/work/${block.image}.webp" alt="">`;
  if (block.embed) {
    return `<div class="embed${block.tall ? ' tall' : ''}"><iframe src="${esc(block.embed)}" title="${esc(block.title)}" loading="lazy" allowfullscreen></iframe></div>`;
  }
  const names = block.slides
    ? Array.from({ length: block.slides[1] }, (_, i) => `slides/${block.slides[0]}-${i + 1}`)
    : block.gallery;
  return `<div class="slider${block.slides ? '' : ' posters'}">
  <div class="track" tabindex="0">
${names.map((n, i) => `    <img src="assets/img/${n}.webp" alt="${esc(block.title)}, image ${i + 1} of ${names.length}" loading="lazy">`).join('\n')}
  </div>
  <div class="controls"><button type="button" data-step="-1" aria-label="Previous image">&#8592;</button><output>1 / ${names.length}</output><button type="button" data-step="1" aria-label="Next image">&#8594;</button></div>
</div>`;
}

function detailBody(d) {
  return `${heading(d.title)}
${d.blocks.map(b => `<section class="wrap detail">
  ${media(b)}
  <div>
    <h2>${esc(b.title)}</h2>
    ${paragraphs(b.text)}${b.points ? `\n    <ul class="points">${b.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}${b.facts ? `\n    <dl>${b.facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>` : ''}${b.link ? `\n    <p><a class="btn ghost" href="${esc(b.link[1])}" ${external}>${esc(b.link[0])}</a></p>` : ''}
  </div>
</section>`).join('\n')}
<p class="wrap back"><a href="portfolio.html">&#8592; All work</a></p>`;
}

page('index.html', 'Portfolio', `<section class="hero wrap">
  <div>
    <p class="eyebrow">Hi, I'm</p>
    <h1>${esc(profile.name)}</h1>
    <p class="role">${esc(profile.role)}</p>
    <p class="actions"><a class="btn" href="contact.html">Hire me</a><a class="btn ghost" href="${esc(profile.cv)}" ${external}>Get CV</a></p>
  </div>
  <img src="assets/img/portrait.webp" alt="Portrait of ${esc(profile.fullName)}" width="917" height="933">
</section>
<section class="wrap">
  <h2>What I offer</h2>
  ${serviceCards()}
</section>
<section class="wrap" id="portfolio">
  <h2>My works</h2>
  ${workGrid()}
</section>`);

page('about.html', 'About', `${heading('About me')}
<section class="wrap detail">
  <img class="about-photo" src="assets/img/about.webp" alt="${esc(profile.fullName)} by the water" width="694" height="631">
  <div>
    <h2>Let's introduce myself</h2>
    ${paragraphs(profile.about)}
    <p><a class="btn" href="${esc(profile.cv)}" ${external}>Download CV</a></p>
  </div>
</section>`);

page('services.html', 'Services', `${heading('Services')}
<section class="wrap">
  ${serviceCards()}
</section>
<section class="wrap">
  <h2>My skills</h2>
  <ul class="skills">
${skills.map(([group, items]) => `    <li class="card"><h3>${esc(group)}</h3><ul>${items.map(i => `<li>${esc(i)}</li>`).join('')}</ul></li>`).join('\n')}
  </ul>
</section>
<section class="wrap">
  <h2>Education</h2>
  <h3>${esc(education.title)}</h3>
  <p>${esc(education.text)}</p>
</section>`);

page('portfolio.html', 'Portfolio', `${heading('My works')}
<section class="wrap">
  ${workGrid()}
</section>`);

page('contact.html', 'Contact', `${heading('Contact', profile.location)}
<section class="wrap contact">
  <address>
    <strong>${esc(profile.fullName)}</strong>
    <a href="tel:${profile.phone.replace(/\s/g, '')}">${esc(profile.phone)}</a>
    <a href="mailto:${esc(profile.email)}">${esc(profile.email)}</a>
  </address>
  <form action="${esc(profile.formAction)}" method="POST">
    <label>Name<input name="name" autocomplete="name" required></label>
    <label>Email<input name="email" type="email" autocomplete="email" required></label>
    <label class="full">Subject<input name="subject"></label>
    <label class="full">Message<textarea name="message" rows="5" required></textarea></label>
    <button class="btn" type="submit">Send message</button>
  </form>
</section>
<section class="wrap">
  <iframe class="map" src="${esc(profile.map)}" title="Map of ${esc(profile.location)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
</section>`);

for (const [id, , href] of categories) {
  if (href) page(href, details[id].title, detailBody(details[id]));
}
console.log('Pages built.');
