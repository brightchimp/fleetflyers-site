import { esc, varsity, button, tasterHref } from '../layout.mjs';

export const meta = {
  path: '/teams', slug: 'teams', title: 'Teams',
  description: 'From Saturday open sessions to girls, JDL, National League and senior teams: how the Fleet Flyers pathway works.',
  image: 'match-2024-10.jpg'
};

export function body({ teams }) {
  return `
<div class="phead-photo">
  <div class="photo fade"><img src="/img/match-2024-10.jpg" alt="" width="1600" height="1200"></div>
  <header class="phead trim" style="background:transparent">
    <div class="wrap"><p class="kicker">The pathway</p><h1>Teams</h1><p>Start anywhere. Go as far as you want.</p></div>
  </header>
</div>

<section class="band">
  <div class="wrap">
    <p class="lede">Most players start at the Saturday open sessions. From there, some join a league squad, some stay for the fun of it, and both are exactly right. Coaches will talk to you about moving up when you're ready.</p>
    <div class="path" style="margin-top:28px">
      ${teams.map(t => `<section class="step trim" id="${t.key}">${varsity(t.num, 'gold', t.num.replace('·', ' and '))}<h3>${esc(t.title)}</h3><p class="who">${esc(t.who)}</p><p>${esc(t.text)}</p><p><a href="/training/">Training times</a></p></section>`).join('')}
    </div>
  </div>
</section>

<section class="band tint">
  <div class="wrap split">
    <div class="pic"><img src="/img/team-photo.jpg" alt="A Fleet Flyers girls' team in crimson kit" loading="lazy" width="1600" height="1200"></div>
    <div>
      <p class="kicker">Girls' basketball</p>
      <h2>Girls play here</h2>
      <p class="lede">Girls are welcome at every open session, and there are girls-only sessions for U13 and U15 on Tuesday evenings.</p>
      <p>Several of our coaches play for the senior women's team, so there's a path all the way through.</p>
      ${button(tasterHref, 'Book a free taster')}
    </div>
  </div>
</section>
`;
}
