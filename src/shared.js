import { enquiryEmail } from './enquiry.js'

const paths = {
  right: 'M4 12h16m-7-7 7 7-7 7',
  down: 'M12 4v16m-7-7 7 7 7-7',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'm5 5 14 14M5 19 19 5',
  camp: 'M2 21 14 3M22 21 10 3M2 21h20M8 21l4-7 4 7',
  school: 'M3 21h18M5 21V10l7-5 7 5v11M12 5V2h5v2h-5M10 21v-6h4v6M8 12h.1m7.9 0h.1',
  heart: 'M20 5a5.4 5.4 0 0 0-7.6 0l-.4.4-.4-.4A5.4 5.4 0 0 0 4 12.7l8 8 8-8A5.4 5.4 0 0 0 20 5Z',
  family: 'M10 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0ZM1 21v-2a5.5 5.5 0 0 1 11 0v2M20 11a2.7 2.7 0 1 1-5.4 0 2.7 2.7 0 1 1 5.4 0ZM14 21v-1a4 4 0 0 1 8 0v1',
  sun: 'M2 18h20M6 21h12M6 15a6 6 0 0 1 12 0M12 2v3m-8 1 2 2m12 0 2-2M1 13h2m18 0h2',
  flag: 'M5 22V3m0 1c5-5 10 5 16 0v10c-6 5-11-5-16 0',
  calendar: 'M8 2v4m8-4v4M3 10h18M6 4h12a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3ZM8 14h.1m4 0h.1m4 0h.1M8 17h.1m4 0h.1',
  share: 'M12 16V2m-5 5 5-5 5 5M5 10H3v11h18V10h-2',
  plus: 'M5 12h14M12 5v14',
}

export function icon(name) {
  return `<svg aria-hidden="true" class="icon icon-${name}" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="${paths[name]}"/></svg>`
}

const nav = [
  ['index.html', '/', 'Home'],
  ['mission/index.html', '/mission/', 'Our mission'],
  ['', '/#how', 'How it works'],
  ['faq/index.html', '/faq/', 'FAQ'],
  ['involved/index.html', '/involved/', 'Get involved'],
]

const logo = `<a class="logo" href="/" aria-label="Camp Match Kids Society home">
  <img src="/society-logo.png" width="600" height="150" alt="Camp Match Kids Society" />
</a>`

export function header(page) {
  const links = nav.map(([key, href, label]) =>
    `<a href="${href}"${key === page ? ' aria-current="page"' : ''}>${label}${label === 'Get involved' ? icon('right') : ''}</a>`
  ).join('')
  return `<a href="#main" class="skip">Skip to content</a>
    <header class="site-header">
      <div class="wrap header-inner">
        ${logo}
        <nav class="desktop-nav" aria-label="Main">${links}</nav>
        <details class="mobile-nav">
          <summary>Menu ${icon('menu')}${icon('close')}</summary>
          <nav aria-label="Main">${links}</nav>
        </details>
      </div>
    </header>`
}

export const contact = topic => `/involved/?topic=${topic}#contact`
export const email = `<a class="email" href="mailto:${enquiryEmail}">${enquiryEmail}</a>`
export const charityNotice = 'We’re not a registered charity yet, so we can’t issue tax receipts.'

export function footer() {
  return `<footer class="site-footer">
    <div class="wrap">
      <div class="foot-top">
        <div>
          ${logo}
          <p>CampMatch Kids Society is incorporated in BC as a nonprofit. ${charityNotice}</p>
          <p>We share founders with <a href="https://campmatch.ca/">CampMatch.ca</a>, a separate, for-profit camp discovery service.</p>
        </div>
        <nav aria-label="Explore">
          <strong>Explore</strong>
          <a href="/mission/">Our mission</a>
          <a href="/#how">How it works</a>
          <a href="/faq/">Frequently asked questions</a>
        </nav>
        <nav aria-label="Get involved">
          <strong>Get involved</strong>
          <a href="${contact('camp')}">Offer a camp spot</a>
          <a href="${contact('school')}">Connect your school</a>
          <a href="${contact('membership')}">Ask about membership</a>
        </nav>
      </div>
      <div class="foot-bottom">
        <span>© 2026 Camp Match Kids Society</span>
        <a href="/faq/#privacy">Privacy &amp; enquiries</a>
        ${email}
      </div>
    </div>
  </footer>`
}

export function photo(file, alt, eager = false) {
  return `<img class="camp-photo" src="/${file}-1200.webp"
    srcset="/${file}-640.webp 640w, /${file}-1200.webp 1200w"
    sizes="(max-width: 800px) 100vw, (max-width: 1280px) 48vw, 600px"
    width="1200" height="${file === 'kids-stem' ? 734 : 800}"
    ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} alt="${alt}" />`
}

export function campaignHero({ id, kicker, headline, lead, primary, secondary, image }) {
  return `<section class="wrap hero"${id ? ` id="${id}"` : ''}>
    <div class="hero-copy">
      <p class="kicker">${icon('sun')} ${kicker}</p>
      <h1>${headline}</h1>
      <p class="lead">${lead}</p>
      <div class="actions">
        <a class="button" href="${primary.href}">${primary.label} ${icon('right')}</a>
        <a class="arrow-link" href="${secondary.href}">${secondary.label} ${icon('down')}</a>
      </div>
    </div>
    <div class="hero-photo">
      ${photo(image.file, image.alt, true)}
      <img class="patch" src="/camp-patch.svg" width="150" height="150" alt="" />
    </div>
  </section>
  <section class="goals" aria-label="Our first campaign goals">
    <div class="wrap">
      <div>${icon('flag')}<p><strong>$10,000</strong>Fundraising goal</p></div>
      <div>${icon('camp')}<p><strong>30</strong>Kids we aim to send</p></div>
      <div>${icon('calendar')}<p><strong>2027</strong>Spring &amp; summer</p></div>
    </div>
  </section>`
}

const audiences = [
  ['camp', 'Camp providers', 'Have room for one more camper? Offer a free or discounted spot in spring or summer 2027.', 'Offer a camp spot', contact('camp')],
  ['school', 'Schools &amp; PACs', 'Help families in your school community find a camp that fits their child.', 'Connect your school', contact('school')],
  ['heart', 'Supporters', 'Ask about sponsoring camp spots as an individual or a business.', 'Explore sponsorship', contact('sponsor')],
  ['family', 'Families', 'Learn how schools connect families with us and what to do if yours isn’t involved yet.', 'How families take part', '/faq/#families'],
]

export function pathways(items = audiences) {
  return `<div class="pathways">${items.map(([symbol, title, body, label, url]) => `
    <a href="${url}" class="path">
      <span class="path-icon">${icon(symbol)}</span>
      <h3>${title}</h3><p>${body}</p>
      <span class="arrow-link">${label} ${icon('right')}</span>
    </a>`).join('')}</div>`
}

export function invitation() {
  return `<section class="invitation">
    <div class="wrap">
      <div><h2>Follow The First 30</h2>
        <p>Get updates as we work towards 30 camp spots in 2027.</p>
      </div>
      <a class="button light" href="${contact('updates')}">Keep me posted ${icon('right')}</a>
    </div>
  </section>`
}
