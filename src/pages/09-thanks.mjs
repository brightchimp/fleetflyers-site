import { esc, button } from '../layout.mjs';

export const meta = { path: '/thanks', slug: 'thanks', title: 'Thanks', noindex: true };

export function body({ site }) {
  return `
<header class="phead trim">
  <div class="wrap"><h1>Thanks, you're booked in</h1><p>A coach will be in touch to confirm the session, time and venue.</p></div>
</header>
<section class="band">
  <div class="wrap">
    <p class="lede">Haven't heard from us in a few days? Email <a href="mailto:${esc(site.email)}">${esc(site.email)}</a> or call ${esc(site.phone)}.</p>
    <div class="btns">${button('/training/', 'See training times', 'btn-line')}${button('/', 'Back to home', 'btn-line')}</div>
  </div>
</section>
`;
}
