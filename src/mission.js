import { campaignHero, contact, icon, invitation, pathways, photo } from './shared.js'

const partners = [
  ['school', 'Schools &amp; PACs', 'A school Parent Advisory Council (PAC) has agreed to help families connect with us. Families don’t have to prove financial need.', 'Connect your school', contact('school')],
  ['camp', 'Camp providers', 'We’re inviting camps to offer a free or discounted spot. We’ll work with the family to find a camp that fits their child’s interests.', 'Offer a camp spot', contact('camp')],
  ['heart', 'Supporters', 'Individuals and businesses can help us plan for the fees that remain. We’re gathering interest in our first campaign now.', 'Explore sponsorship', contact('sponsor')],
]

export function mission() {
  return `
  ${campaignHero({
    id: 'what',
    kicker: 'Our mission',
    headline: 'Camp should be within reach of <em>every kid.</em>',
    lead: 'We help kids in BC get to camp when fees stand in the way. Our goal is to send 30 kids to spring or summer camp in 2027.',
    primary: { label: 'Get involved', href: '/involved/' },
    secondary: { label: 'Why camp matters', href: '#need' },
    image: { file: 'camp-hammock', alt: 'Four kids chatting in and around a red hammock among the trees' },
  })}

  <section class="wrap split section" id="need">
    <div>
      <p class="kicker">Why camp matters</p>
      <h2>A week to try something new</h2>
      <p>For one kid, that might mean building a first robot. For another, it’s finding the courage to join a game or making a friend on the first day.</p>
      <p>Families can find the right camp and still face a fee they can’t manage. We bring together schools, camp providers and local supporters to make that week possible.</p>
      <a class="arrow-link" href="/faq/#families">Information for families ${icon('right')}</a>
    </div>
    ${photo('kids-stem', 'A group of children learning together around a 3D printer')}
  </section>

  <section class="sage section partners" id="how">
    <div class="wrap">
      <p class="kicker">How it works</p>
      <h2>What it takes to open a spot</h2>
      ${pathways(partners)}
    </div>
  </section>
  ${invitation()}`
}
