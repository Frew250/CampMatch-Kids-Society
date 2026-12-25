import { contact, email, icon, pathways } from './shared.js'
import { enquiryForm } from './enquiry.js'

export function involved() {
  return `
  <section class="wrap section involved-intro">
    <p class="kicker">Get involved</p>
    <h1>Help a kid get to camp</h1>
    <p class="lead">Our first goal is to raise $10,000 and send 30 kids to spring or summer camp in 2027.</p>
    <h2 class="sr-only">Ways to get involved</h2>
    ${pathways()}
    <div class="more-ways">
      <a class="arrow-link" href="${contact('membership')}">Ask about membership ${icon('right')}</a>
      <button type="button" hidden class="arrow-link" data-share>Share the campaign ${icon('share')}</button>
      <span role="status" data-share-status></span>
    </div>
  </section>
  <section class="contact-section section" id="contact" tabindex="-1">
    <div class="wrap contact-grid">
      <div class="contact-intro">
        <p class="kicker">Contact the Society</p>
        <h2>Let’s talk about camp</h2>
        <p>Ask a question or tell us how you’d like to help. There’s no commitment to a spot or sponsorship.</p>
      </div>
      ${enquiryForm()}
      <div class="contact-alternative">
        <a class="arrow-link" href="/faq/#privacy">What to share ${icon('right')}</a>
        <p>Prefer to email us directly?<br />${email}</p>
      </div>
    </div>
  </section>`
}
