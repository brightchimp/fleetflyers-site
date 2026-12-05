import { esc } from '../layout.mjs';

export const meta = {
  path: '/get-started', slug: 'start', title: 'Get started',
  description: 'Book a free taster session at Fleet Flyers. No experience needed: juniors from 8, girls and boys, senior women and men.',
  image: 'action-2.jpg'
};

const groups = ['Under 10 (age 8 to 9)', 'Under 12', 'Under 14', 'Under 16', 'Girls only (U13 and U15)', 'Senior women', 'Senior men'];
const faqs = [
  ['Do I need to have played before?', 'No. Our open sessions are for every level, and coaches make sure beginners learn the basics while more experienced players are still challenged.'],
  ['What should I bring?', 'Trainers with non-marking soles, comfortable sports clothes and a water bottle.'],
  ['Can girls play?', 'Yes. Girls are welcome at every open session, and we run girls-only sessions for U13 and U15 on Tuesday evenings, coached by Dan and Grace.'],
  ['Can parents stay and watch?', 'Of course. Lots of parents watch from the side, especially for a first session.'],
  ['What does it cost after the taster?', 'Ask us when you book and we\'ll explain the current membership fees. Once you join, sign-ups and payments are handled through the Spond app.'],
  ['What if my child is nervous?', 'Tell us on the form and the coach will look out for them. Everyone was new once, and the rest of the group will have been in the same place.']
];

export function body({ site }) {
  return `
<div class="phead-photo">
  <div class="photo fade"><img src="/img/action-2.jpg" alt="" width="1279" height="1600" style="object-position:50% 25%"></div>
  <header class="phead trim" style="background:transparent">
    <div class="wrap"><p class="kicker">Your first session is free</p><h1>Book a free taster</h1><p>Never played? Perfect. Here's what happens, and how to book.</p></div>
  </header>
</div>

<section class="band">
  <div class="wrap formwrap">
    <div>
      <p class="kicker">Four steps</p>
      <h2>How a taster works</h2>
      <ol class="steps">
        <li><div><b>Book below</b>Tell us who's playing and which group suits them. If you're not sure, we'll help you choose.</div></li>
        <li><div><b>We'll confirm</b>A coach will get back to you to confirm the session, time and venue.</div></li>
        <li><div><b>Come and play</b>Arrive ten minutes early, say hello to the coach, and join in. Parents are welcome to watch.</div></li>
        <li><div><b>Join if you like it</b>If you want to carry on, we'll get you set up on Spond, where sign-ups and payments live.</div></li>
      </ol>
      <p class="notice">Already a member? Sessions, sign-ups and payments are on <a href="${esc(site.spond)}">Spond</a>.</p>
    </div>

    <form class="taster" id="book" name="taster" method="POST" action="/thanks/" data-netlify="true" netlify-honeypot="company">
      <h2 style="margin:0">Book a free taster</h2>
      <input type="hidden" name="form-name" value="taster">
      <p class="hide"><label>Leave this empty <input name="company" tabindex="-1" autocomplete="off"></label></p>
      <div class="two-col">
        <div class="field"><label for="f-name">Your name</label><input id="f-name" name="name" autocomplete="name" required></div>
        <div class="field"><label for="f-player">Player's first name</label><input id="f-player" name="player" autocomplete="off"><p class="hint">Leave blank if it's you.</p></div>
      </div>
      <div class="two-col">
        <div class="field"><label for="f-email">Email</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
        <div class="field"><label for="f-phone">Phone (optional)</label><input id="f-phone" name="phone" type="tel" autocomplete="tel"></div>
      </div>
      <div class="field"><label for="f-group">Which group?</label>
        <select id="f-group" name="group"><option value="Not sure">Not sure, help me choose</option>${groups.map(g => `<option>${esc(g)}</option>`).join('')}</select>
      </div>
      <fieldset class="field"><legend>Played before?</legend>
        <div class="choice"><label><input type="radio" name="experience" value="Never" checked>Never</label><label><input type="radio" name="experience" value="A bit, at school">A bit, at school</label><label><input type="radio" name="experience" value="Yes, in a team">Yes, in a team</label></div>
      </fieldset>
      <div class="field"><label for="f-msg">Anything we should know? (optional)</label><textarea id="f-msg" name="message" placeholder="Nervous first-timer, medical needs, questions about fees..."></textarea></div>
      <p class="small" style="margin:0">We only use these details to arrange your taster session and won't share them.</p>
      <div><button class="btn" type="submit">Book my free taster</button></div>
      <p class="small" style="margin:0">Prefer to talk? Email <a href="mailto:${esc(site.email)}">${esc(site.email)}</a> or call ${esc(site.phone)}.</p>
    </form>
  </div>
</section>

<section class="band tint faq">
  <div class="wrap">
    <p class="kicker">FAQ</p>
    <h2>Questions parents ask</h2>
    ${faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}
  </div>
</section>
`;
}
