import { icon, invitation, photo } from './shared.js'

export function mission() {
  return `
  <section class="wrap split mission-intro" id="what">
    <div>
      <p class="kicker">${icon('sun')} Our mission</p>
      <h1>Every kid deserves a summer to <em>remember.</em></h1>
      <p class="lead">We help kids get to summer camp when fees stand in the way. Our first goal is to raise $10,000 and send 30 kids to camp in 2027.</p>
      <a href="/involved/" class="button">Get involved ${icon('right')}</a>
    </div>
    ${photo('mission-soccer', 'A group of kids running after a soccer ball on a sunny field', true)}
  </section>

  <section class="sage section" id="need">
    <div class="wrap split">
      ${photo('kids-stem', 'A group of children learning together around a 3D printer')}
      <div>
        <p class="kicker">Why camp matters</p>
        <h2>A week to try something new</h2>
        <p>For one kid, that might mean building a first robot. For another, it’s finding the courage to join a game or making a friend on the first day.</p>
        <p>Families can find the right camp and still face a fee they can’t manage. We bring together schools, camp providers and local supporters to make that week possible.</p>
        <a class="arrow-link" href="/faq/#families">Information for families ${icon('right')}</a>
      </div>
    </div>
  </section>

  <section class="section wrap partners" id="how">
    <p class="kicker">How it works</p>
    <h2>What it takes to open a spot</h2>
    <div class="partner-list">
      <div><h3>School communities</h3><p>Participating Parent Advisory Councils help connect families with the Society. Families don’t have to fill out a financial assistance application with us.</p></div>
      <div><h3>Camp partners</h3><p>We’re inviting camps to offer even one free or discounted spot. We’ll work with the camp and family to find a fit for the child.</p></div>
      <div><h3>Community supporters</h3><p>Individuals and businesses can help us plan for the fees that remain. We’re gathering interest in our first campaign now.</p></div>
    </div>
    <a class="arrow-link" href="/involved/">See ways to help ${icon('right')}</a>
  </section>
  ${invitation()}`
}
