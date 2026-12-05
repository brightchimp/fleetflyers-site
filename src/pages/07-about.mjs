import { esc, varsity, button, tasterHref } from '../layout.mjs';

export const meta = {
  path: '/about', slug: 'about', title: 'About the club',
  description: 'Fleet Flyers is a Basketball England affiliated club in Fleet and Church Crookham, Hampshire. For the love of the game.',
  image: 'awards-2024.jpg'
};

const VALUES = [
  ['Hard work', 'Turn up, try hard, get better.'],
  ['Enjoyment', 'If it isn\'t fun, we\'re doing it wrong.'],
  ['Compete', 'Play to win, and handle it either way.'],
  ['Learn every day', 'Every session, something new.'],
  ['Team above individual', 'The pass before the shot.']
];

export function body({ site }) {
  return `
<div class="phead-photo">
  <div class="photo fade"><img src="/img/awards-2024.jpg" alt="" width="1600" height="1067"></div>
  <header class="phead trim" style="background:transparent">
    <div class="wrap"><p class="kicker">The club</p><h1>For the love of the game</h1><p>A community basketball club in Fleet and Church Crookham.</p></div>
  </header>
</div>

<section class="band">
  <div class="wrap split">
    <div>
      <p class="kicker">About us</p>
      <h2>Who we are</h2>
      <p class="lede">Fleet Flyers is a community club affiliated to Basketball England. We coach juniors from 8, girls and boys, and run senior women's and men's teams.</p>
      <p>We want more people in Fleet playing basketball, whatever their age or experience. For players who want to go further, there's a path through league squads, National League and senior basketball.</p>
      ${button(tasterHref, 'Book a free taster')}
    </div>
    <div class="pic"><img src="/img/u10-team-talk.jpg" alt="An under-10s team talk with the coach" loading="lazy" width="1080" height="1350"></div>
  </div>
</section>

<section class="band ink">
  <div class="wrap">
    <p class="kicker">Our values</p>
    <h2>What we stand for</h2>
    <ul class="values">
      ${VALUES.map(([v, s], i) => `<li class="trim">${varsity(String(i + 1), 'gold', '')}${esc(v)}<span>${esc(s)}</span></li>`).join('')}
    </ul>
  </div>
</section>

<section class="band">
  <div class="wrap split">
    <div>
      <p class="kicker">Thank you</p>
      <h2>Partners and supporters</h2>
      <ul class="partners">
        ${site.partners.map(p => `<li>${p.url ? `<a href="${esc(p.url)}">${esc(p.name)}</a>` : esc(p.name)}</li>`).join('')}
      </ul>
      <p>Our kit is made by <a href="${esc(site.teamwear.url)}">${esc(site.teamwear.name)}</a>.</p>
      <p>Interested in supporting the club? <a href="/contact/">Get in touch</a>.</p>
    </div>
    <div>
      <h2>Safeguarding</h2>
      <p>As a Basketball England affiliated club, we follow its safeguarding policy. If you have a concern, please <a href="mailto:${esc(site.email)}">email the club</a>.</p>
    </div>
  </div>
</section>
`;
}
