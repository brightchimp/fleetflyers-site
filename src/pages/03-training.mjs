import { esc, dayCards, mapLink } from '../layout.mjs';

export const meta = {
  path: '/training', slug: 'training', title: 'Training times and venues',
  description: 'Fleet Flyers training times for every group: open sessions, girls, JDL, National League and senior teams, at St Nicholas School, Calthorpe Park School and Robert May\'s School.'
};

const FILTERS = [['all', 'Everything'], ['open', 'Open sessions'], ['girls', 'Girls'], ['mixed', 'U10 Mixed'], ['jdl', 'JDL'], ['nl', 'National League'], ['seniors', 'Seniors']];

export function body({ site, timetable, venues }) {
  return `
<header class="phead trim">
  <div class="wrap"><p class="kicker">Train with us</p><h1>Training times</h1><p>Season ${esc(site.season)}. New players start with a free taster session.</p></div>
</header>

<section class="band">
  <div class="wrap">
    <div class="filters" role="group" aria-label="Show sessions for">
      ${FILTERS.map(([k, l], i) => `<button type="button" data-f="${k}" aria-pressed="${i === 0}">${l}</button>`).join('')}
    </div>
    <div class="days" id="days">${dayCards(timetable.sessions, venues)}</div>
    <p style="margin-top:22px">Not sure which group is right? <a href="/contact/">Get in touch</a> and we'll help you choose.</p>
  </div>
</section>

<section class="band ink">
  <div class="wrap">
    <p class="kicker">Where we play</p>
    <h2>Venues</h2>
    <div class="venues">
      ${Object.values(venues).map(v => `<div class="venue trim"><h3>${esc(v.name)}</h3><p>${v.address.map(esc).join('<br>')}</p><a href="${mapLink(v)}">Open in maps</a></div>`).join('')}
    </div>
  </div>
</section>

<script>
{
  const btns = document.querySelectorAll('.filters button');
  const show = f => {
    btns.forEach(b => b.setAttribute('aria-pressed', b.dataset.f === f));
    document.querySelectorAll('#days .s').forEach(s => { s.hidden = f !== 'all' && s.dataset.cat !== f; });
    document.querySelectorAll('#days li').forEach(li => { li.hidden = ![...li.querySelectorAll('.s')].some(s => !s.hidden); });
    document.querySelectorAll('#days .day').forEach(d => { d.hidden = ![...d.querySelectorAll('li')].some(li => !li.hidden); });
  };
  btns.forEach(b => b.addEventListener('click', () => show(b.dataset.f)));
}
</script>
`;
}
