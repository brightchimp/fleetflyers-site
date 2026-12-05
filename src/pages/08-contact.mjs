import { esc, mapLink, tasterHref } from '../layout.mjs';

export const meta = {
  path: '/contact', slug: 'contact', title: 'Contact',
  description: 'Get in touch with Fleet Flyers Basketball Club by email, phone, Instagram or Facebook.'
};

export function body({ site, venues }) {
  return `
<header class="phead trim">
  <div class="wrap"><p class="kicker">Say hello</p><h1>Contact us</h1><p>Questions about sessions, teams or the club? We'd love to hear from you.</p></div>
</header>

<section class="band ink">
  <div class="wrap">
    <div class="cards">
      <div class="card"><h3>Email</h3><p><a href="mailto:${esc(site.email)}">${esc(site.email)}</a></p></div>
      <div class="card"><h3>Phone</h3><p><a href="tel:${esc(site.phoneHref)}">${esc(site.phone)}</a></p></div>
      <div class="card"><h3>Social</h3><p><a href="${esc(site.instagram)}">Instagram ${esc(site.instagramHandle)}</a><br><a href="${esc(site.facebook)}">Facebook</a></p></div>
    </div>
    <p style="margin-top:24px">New to the club? The quickest way in is a <a href="${tasterHref}">free taster session</a>.</p>
  </div>
</section>

<section class="band">
  <div class="wrap">
    <p class="kicker">Venues</p>
    <h2>Where we play</h2>
    <div class="venues">
      ${Object.values(venues).map(v => `<div class="venue trim"><h3>${esc(v.name)}</h3><p>${v.address.map(esc).join('<br>')}</p><a href="${mapLink(v)}">Open in maps</a></div>`).join('')}
    </div>
  </div>
</section>
`;
}
