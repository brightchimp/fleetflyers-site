import { esc, varsity } from '../layout.mjs';

export const meta = {
  path: '/coaches', slug: 'coaches', title: 'Coaches',
  description: 'Meet the Fleet Flyers coaching team: licensed coaches, former National League players and parents who love the game.',
  image: 'action-1.jpg'
};

export function body({ coaches }) {
  return `
<div class="phead-photo">
  <div class="photo fade"><img src="/img/action-1.jpg" alt="" width="1600" height="1066"></div>
  <header class="phead trim" style="background:transparent">
    <div class="wrap"><p class="kicker">Meet the team</p><h1>Coaches</h1><p>Licensed coaches at every session, and people who love the game.</p></div>
  </header>
</div>

<section class="band">
  <div class="wrap">
    <div class="coaches">
      ${coaches.map(c => `<article class="coach">
        <div class="coach-top trim${c.photo ? ' has-photo' : ''}">
          ${c.photo ? `<img src="/img/${esc(c.photo)}" alt="" loading="lazy">` : ''}
          <div><h3>Coach ${esc(c.name)}</h3><p class="role">${esc(c.role)}</p></div>
          ${varsity(c.name[0], 'gold', '')}
        </div>
        <div class="coach-body">
          <div class="bio">${c.bio.map(p => `<p>${esc(p)}</p>`).join('')}</div>
          <p class="fav">${esc(c.fav)}</p>
        </div>
      </article>`).join('')}
    </div>
  </div>
</section>
`;
}
