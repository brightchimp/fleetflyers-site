import { esc, varsity, button } from '../layout.mjs';

export const meta = {
  path: '/3x3', slug: '3x3', title: '3x3 basketball',
  description: 'Fleet Flyers 3x3: the fast, half-court Olympic format. Details for the next event are coming soon. Register your interest.',
  image: 'court-2023.jpg'
};

export function body({ site }) {
  const subject = encodeURIComponent('3x3 interest');
  return `
<section class="band trim maroon">
  <div class="wrap split">
    <div class="big-num">${varsity('3X3', 'gold', '3 by 3')}</div>
    <div>
      <p class="kicker">3x3 basketball</p>
      <h1 style="color:#fff">Fast. Loud. Half court.</h1>
      <p class="lede" style="color:#fde7ec">Three players a side, one hoop, a 12-second shot clock and first to 21. 3x3 is an Olympic sport, and a brilliant way to play more basketball.</p>
    </div>
  </div>
</section>

<section class="band">
  <div class="wrap split">
    <div>
      <p class="kicker">Coming up</p>
      <h2>Next event: details coming soon</h2>
      <p class="lede">We'll post dates, age groups and how to enter here and on Instagram as soon as they're confirmed.</p>
      <p>Want to hear first? Drop us an email with the player's name and age group and we'll let you know.</p>
      <div class="btns">${button(`mailto:${site.email}?subject=${subject}`, 'Register interest')}${button(site.instagram, 'Follow on Instagram', 'btn-line')}</div>
    </div>
    <div class="pic"><img src="/img/court-2023.jpg" alt="Fleet Flyers players on court" loading="lazy" width="1600" height="1200"></div>
  </div>
</section>

<section class="band ink">
  <div class="wrap">
    <p class="kicker">The format</p>
    <h2>How 3x3 works</h2>
    <div class="cards">
      <div class="card"><h3>Small teams</h3><p>Three on court and one sub. Everyone touches the ball, every possession.</p></div>
      <div class="card"><h3>Quick games</h3><p>Ten minutes or first to 21 points. One point inside the arc, two from outside.</p></div>
      <div class="card"><h3>No waiting</h3><p>After a score or a rebound, the ball goes back behind the arc and play carries straight on.</p></div>
    </div>
  </div>
</section>
`;
}
