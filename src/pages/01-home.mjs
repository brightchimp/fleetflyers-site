import { esc, varsity, sideWord, button, tasterHref, dayCards } from '../layout.mjs';

// Draft quotes are placeholders: they only show in a local build run with DRAFTS=1.
const showDrafts = !!process.env.DRAFTS;

export const meta = { path: '/', slug: 'home', title: 'Home', image: 'u12-tournament.jpg' };

export function body({ site, timetable, venues, teams, coaches, quotes }) {
  const saturday = timetable.sessions.filter(s => s.category === 'open');
  const nums = [
    [String(timetable.sessions.length), 'sessions every week'],
    [String(coaches.length), 'coaches'],
    [String(Object.keys(venues).length), 'venues around Fleet'],
    ['8', 'the age you can start']
  ];
  const voices = quotes.filter(q => showDrafts || !q.draft);
  return `
<section class="hero trim" aria-labelledby="hero-title">
  <div class="photo fade"><img src="/img/u12-tournament.jpg" alt="Young Fleet Flyers players chasing the ball during a tournament game" width="1600" height="1067" fetchpriority="high"></div>
  ${sideWord('FLYERS')}
  <div class="hero-in">
    <p class="kicker">Fleet &amp; Church Crookham</p>
    <h1 id="hero-title">Never played? Perfect.</h1>
    <p>Basketball for everyone in Fleet and Church Crookham. Proper coaching, friendly teams, and a path as far as you want to go.</p>
    <ul class="facts"><li>Juniors from 8</li><li>Girls and boys</li><li>Senior women and men</li></ul>
    <div class="btns">${button(tasterHref, 'Book a free taster session', 'btn-light')}${button('/training/', 'Training times', 'btn-ghost')}</div>
  </div>
</section>

<section class="nums-band" aria-label="The club in numbers">
  <ul class="wrap nums">
    ${nums.map(([n, l]) => `<li>${varsity(n, 'gold', '')}<span>${esc(l)}</span></li>`).join('')}
  </ul>
</section>

<section class="band" aria-labelledby="promise-title">
  <div class="wrap">
    <p class="kicker">The club</p>
    <h2 id="promise-title">One club, and everyone plays</h2>
    <p class="lede">We take competing seriously and inclusion more seriously. The first job is getting more people playing; the second is helping them go as far as they want.</p>
    <div class="cards">
      <div class="card"><h3>Everyone plays</h3><p>Complete beginners of any age, and girls who've never been sure basketball is for them. No trials, no experience needed.</p></div>
      <div class="card"><h3>Proper coaching</h3><p>We're affiliated to Basketball England, with licensed coaches at every session. You'll feel yourself get better week by week.</p></div>
      <div class="card"><h3>As far as you want</h3><p>From Saturday open sessions to league squads, National League and senior teams. The path is there when you're ready.</p></div>
    </div>
  </div>
</section>

<section class="band tint" aria-labelledby="sat-title">
  <div class="wrap split">
    <div>
      <p class="kicker">Start here</p>
      <h2 id="sat-title">Start on a Saturday</h2>
      <p class="lede">Most players start at our Saturday open sessions at St Nicholas School, grouped by age. Turn up, try it, and see if you like it. Your first session is free.</p>
      <p>There are also girls-only sessions on Tuesdays, a midweek U10 mixed group, and sessions for senior women and men.</p>
      <div class="btns">${button(tasterHref, 'Book a free taster')}${button('/training/', 'All training times', 'btn-line')}</div>
    </div>
    <div class="days">${dayCards(saturday, venues)}</div>
  </div>
</section>

<section class="band" aria-labelledby="path-title">
  <div class="wrap">
    <p class="kicker">The pathway</p>
    <h2 id="path-title">Find your team</h2>
    <p class="lede">Wherever you start, there's a next step when you want one.</p>
    <div class="path">
      ${teams.map(t => `<a class="step trim" href="/teams/#${t.key}" style="text-decoration:none">${varsity(t.num, 'gold', t.num.replace('·', ' and '))}<h3>${esc(t.title)}</h3><p class="who">${esc(t.who)}</p></a>`).join('')}
    </div>
  </div>
</section>

<div class="strip trim" role="img" aria-label="For the love of the game">
  <div class="wrap">${varsity('FOR THE LOVE', 'white', '')}${varsity('OF THE GAME', 'white', '')}</div>
</div>

${voices.length ? `<section class="band ink" aria-labelledby="voices-title">
  <div class="wrap">
    <p class="kicker">In their words</p>
    <h2 id="voices-title">Why people play here</h2>
    <div class="voices">
      ${voices.map(q => `<figure class="voice${q.draft ? ' draft' : ''}"><blockquote><p>${esc(q.quote)}</p></blockquote><figcaption>${esc(q.who)}</figcaption></figure>`).join('')}
    </div>
  </div>
</section>` : ''}

<section class="band" aria-labelledby="pics-title">
  <div class="wrap">
    <p class="kicker">On court</p>
    <h2 id="pics-title">This is the Flyers</h2>
    <div class="gallery">
      <figure class="tall"><img src="/img/action-2.jpg" alt="Two Fleet Flyers girls in crimson kit on court" loading="lazy" width="1279" height="1600"></figure>
      <figure class="wide"><img src="/img/team-photo.jpg" alt="A Fleet Flyers girls' team photo" loading="lazy" width="1600" height="1200"></figure>
      <figure class="tall"><img src="/img/u10-team-talk.jpg" alt="An under-10s team talk with the coach" loading="lazy" width="1080" height="1350"></figure>
      <figure><img src="/img/action-4.jpg" alt="A Flyers player driving to the basket" loading="lazy" width="1280" height="1600"></figure>
      <figure><img src="/img/awards-2024.jpg" alt="The club's end of season awards night" loading="lazy" width="1600" height="1067"></figure>
    </div>
    <p style="margin-top:18px"><a href="${esc(site.instagram)}">Follow ${esc(site.instagramHandle)} on Instagram</a> for weekly fixtures and results.</p>
  </div>
</section>

<section class="band tint" aria-labelledby="coach-title">
  <div class="wrap split flip">
    <div>
      <p class="kicker">Coaches</p>
      <h2 id="coach-title">Coached by people who love the game</h2>
      <p class="lede">Our coaches include a founder who coaches at America's top skills camp, former National League players, and parents who got hooked watching their kids.</p>
      <p>Several of our assistant coaches also play for the senior women's team, and one started playing when the club first began.</p>
      ${button('/coaches/', 'Meet the coaches', 'btn-line')}
    </div>
    <div class="pic"><img src="/img/action-1.jpg" alt="Fleet Flyers coaches and volunteers behind the club banner" loading="lazy" width="1600" height="1066"></div>
  </div>
</section>
`;
}
