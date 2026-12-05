// Shared page frame and small helpers used by every page.

export const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

// Varsity lettering: Graduate with a keyline and an outer ring, drawn as SVG so it looks
// the same in every browser. Styles: gold (numbers), white (words on photos).
const VARSITY = {
  gold: { fill: '#e8a623', line: '#ffffff', ring: '#0f0b0b' },
  white: { fill: '#ffffff', line: '#9c042c', ring: '#0f0b0b' },
  crimson: { fill: '#9c042c', line: '#ffffff', ring: '#0f0b0b' }
};
export function varsity(text, style = 'gold', label = text) {
  const s = VARSITY[style];
  const n = [...text].length;
  const w = Math.round(n * 76);
  const W = w + 48;
  const t = (fill, stroke, sw) => `<text x="${W / 2}" y="104" text-anchor="middle" textLength="${w}" lengthAdjust="spacingAndGlyphs" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" paint-order="stroke">${esc(text)}</text>`;
  return `<svg class="varsity" viewBox="0 0 ${W} 136" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"'}>${t(s.ring, s.ring, 22)}${t(s.fill, s.line, 10)}</svg>`;
}

// Big outline lettering set vertically, like the lettering down the side of a kit.
export function sideWord(text) {
  const W = [...text].length * 76 + 48;
  return `<svg class="side-word" viewBox="0 0 136 ${W}" style="aspect-ratio:136/${W}" aria-hidden="true" focusable="false"><g transform="translate(136,0) rotate(90)"><text x="${W / 2}" y="104" text-anchor="middle" textLength="${W - 48}" lengthAdjust="spacingAndGlyphs" fill="none" stroke="#fff" stroke-width="2.5" stroke-linejoin="round">${esc(text)}</text></g></svg>`;
}

// Training sessions grouped by day, each as a list with hanging times.
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const TAGS = { open: 'Beginners welcome', girls: 'Girls only', mixed: 'Girls and boys' };
export function dayCards(sessions, venues) {
  return DAYS.filter(d => sessions.some(s => s.day === d)).map(d => {
    const rows = sessions.filter(s => s.day === d).sort((a, b) => a.start.localeCompare(b.start));
    const slots = [];
    for (const r of rows) {
      const key = r.start + r.end;
      const slot = slots.find(s => s.key === key) || slots[slots.push({ key, start: r.start, end: r.end, rows: [] }) - 1];
      // Same time, venue and kind of session: one line, e.g. "U14 and U16 JDL Boys".
      const twin = slot.rows.find(x => x.venue === r.venue && x.category === r.category && x.group.split(' ').slice(1).join(' ') === r.group.split(' ').slice(1).join(' '));
      if (twin) twin.group = twin.group.replace(/^(\S+)/, `$1 and ${r.group.split(' ')[0]}`);
      else slot.rows.push({ ...r });
    }
    return `<section class="day"><h3>${d}</h3><ol>${slots.map(s => `<li><time>${esc(s.start)}–${esc(s.end)}</time><div>${s.rows.map(r => {
      const tag = TAGS[r.category];
      return `<div class="s" data-cat="${esc(r.category)}"><b>${esc(r.group)}${tag ? ` <span class="tag">${tag}</span>` : ''}</b><span class="v">${esc(venues[r.venue]?.name || r.venue)}</span></div>`;
    }).join('')}</div></li>`).join('')}</ol></section>`;
  }).join('');
}

export const mapLink = v => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([v.name, ...v.address].join(', '))}`;

export const button =(href, text, kind = '') => `<a class="btn ${kind}" href="${href}">${esc(text)}</a>`;
export const tasterHref = '/get-started/#book';

const NAV = [
  ['/get-started/', 'Get started'],
  ['/training/', 'Training'],
  ['/teams/', 'Teams'],
  ['/coaches/', 'Coaches'],
  ['/3x3/', '3x3'],
  ['/about/', 'About'],
  ['/contact/', 'Contact']
];

export function layout(page, data) {
  const { site } = data;
  const title = page.path === '/' ? `${site.name} | Basketball in Fleet and Church Crookham` : `${page.title} | ${site.short}`;
  const canonical = site.url.replace(/\/$/, '') + (page.path === '/' ? '/' : page.path + '/');
  const nav = NAV.map(([href, label]) => `<li><a href="${href}"${page.path + '/' === href ? ' aria-current="page"' : ''}>${label}</a></li>`).join('');
  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(page.description || site.description)}">
<link rel="canonical" href="${canonical}">
${page.noindex ? '<meta name="robots" content="noindex">' : ''}
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(page.description || site.description)}">
<meta property="og:image" content="${site.url}/img/${page.image || 'team-photo.jpg'}">
<meta property="og:type" content="website">
<meta name="theme-color" content="#9c042c">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/img/crest-180.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Semi+Condensed:wght@600&family=Graduate&family=Nunito+Sans:opsz,wght@6..12,400;6..12,700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/site.css">
</head>
<body class="page-${esc(page.slug || 'home')}">
<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <div class="top-in">
    <a class="brand" href="/" aria-label="${esc(site.short)} home"><img src="/img/crest-180.png" width="56" height="56" alt=""><span>Fleet Flyers</span></a>
    <nav aria-label="Main">
      <details class="menu">
        <summary>Menu</summary>
        <ul>${nav}</ul>
      </details>
      <ul class="menu-wide">${nav}</ul>
    </nav>
    <a class="btn btn-top" href="${tasterHref}">Book<span class="long">&nbsp;a free taster</span></a>
  </div>
</header>
<main id="main">
${page.body}
</main>
<footer class="foot">
  <div class="foot-cta">
    <div class="wrap foot-cta-in">
      <div>
        <p class="foot-kicker">Never played? Perfect.</p>
        <p class="foot-line">Come to a free taster session and see if basketball is for you.</p>
      </div>
      ${button(tasterHref, 'Book a free taster session', 'btn-light')}
    </div>
  </div>
  <div class="wrap foot-grid">
    <div>
      <img src="/img/crest-180.png" width="88" height="88" alt="Fleet Flyers crest">
      <p class="foot-tag">${esc(site.tagline)}</p>
    </div>
    <div>
      <h2>Contact</h2>
      <p><a href="mailto:${esc(site.email)}">${esc(site.email)}</a><br><a href="tel:${esc(site.phoneHref)}">${esc(site.phone)}</a></p>
      <p><a href="${esc(site.instagram)}">Instagram ${esc(site.instagramHandle)}</a><br><a href="${esc(site.facebook)}">Facebook</a></p>
    </div>
    <div>
      <h2>Members</h2>
      <p>Sign-ups, payments and team messages are on Spond.</p>
      <p><a href="${esc(site.spond)}">Open Spond</a></p>
    </div>
    <div>
      <a class="be" href="https://www.basketballengland.co.uk/"><img src="/img/basketball-england.png" width="72" height="72" alt="Basketball England"></a>
      <p class="small">Affiliated to Basketball England.</p>
    </div>
  </div>
  <div class="wrap foot-base"><p>© ${new Date().getFullYear()} ${esc(site.name)}</p></div>
</footer>
</body>
</html>
`;
}
