import { button, tasterHref } from '../layout.mjs';

export const meta = { path: '/404', slug: 'notfound', title: 'Page not found', noindex: true };

export function body() {
  return `
<header class="phead trim">
  <div class="wrap"><h1>Air ball.</h1><p>We couldn't find that page.</p></div>
</header>
<section class="band">
  <div class="wrap btns">${button('/', 'Back to home')}${button(tasterHref, 'Book a free taster', 'btn-line')}</div>
</section>
`;
}
