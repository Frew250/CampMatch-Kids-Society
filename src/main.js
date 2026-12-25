import { contact, icon, invitation, pathways, photo } from './shared.js'

export function home() {
  return `
  <section class="wrap hero">
    <div class="hero-copy">
      <p class="kicker">${icon('sun')} The First 30</p>
      <h1>Help us send our first <em>30 kids</em> to camp in 2027.</h1>
      <p class="lead">Our goal is to raise $10,000 to cover camp fees. We’re inviting camps to offer free or discounted spots for kids in BC.</p>
      <div class="actions">
        <a class="button" href="${contact('sponsor')}">Become a founding supporter ${icon('right')}</a>
        <a class="arrow-link" href="#how">How it works ${icon('down')}</a>
      </div>
    </div>
    <div class="hero-photo">
      ${photo('kids-parachute', 'Children lifting a colourful parachute together in a field', true)}
      <img class="patch" src="/camp-patch.svg" width="150" height="150" alt="" />
    </div>
  </section>
  <section class="goals" aria-label="Our first campaign goals">
    <div class="wrap">
      <div>${icon('flag')}<p><strong>$10,000</strong>Fundraising goal</p></div>
      <div>${icon('camp')}<p><strong>30</strong>Kids we aim to send</p></div>
      <div>${icon('calendar')}<p><strong>2027</strong>Our first summer</p></div>
    </div>
  </section>

  <section class="wrap split section" id="how">
    <div>
      <p class="kicker">How it works</p>
      <h2>From school to summer camp</h2>
      <ol class="steps">
        <li><h3>Schools connect families</h3><p>Participating school Parent Advisory Councils (PACs) help families connect with us. Families don’t apply directly or have to prove financial need.</p></li>
        <li><h3>We find the right camp</h3><p>We’ll look for an available spot at a camp that fits what the child wants to try.</p></li>
        <li><h3>We bring the cost down</h3><p>A camp can offer a free spot or reduce its fee. With community support, our goal is to cover the remaining camp fees.</p></li>
      </ol>
      <a class="arrow-link" href="/faq/#families">How families take part ${icon('right')}</a>
    </div>
    ${photo('kids-playing', 'Children laughing and playing a game outdoors')}
  </section>

  <section class="sage section">
    <div class="wrap">
      <p class="kicker">Get involved</p>
      <h2>Find your part in The First 30</h2>
      ${pathways()}
    </div>
  </section>

  <section class="wrap split section story">
    ${photo('mission-soccer', 'Children playing soccer on a field with mountains in the distance')}
    <div>
      <p class="kicker">Our story</p>
      <h2>Finding a camp is just the beginning.</h2>
      <p>Our founders started CampMatch.ca to help families find a camp their kids would love. Even when the perfect camp is just down the road, the fee can put it out of reach.</p>
      <p>That’s why they started CampMatch Kids Society, a separate BC nonprofit. Our board is in place, and a school Parent Advisory Council has agreed to help us connect with families for our first summer.</p>
      <a class="arrow-link" href="/mission/">More about our mission ${icon('right')}</a>
    </div>
  </section>
  ${invitation()}`
}
