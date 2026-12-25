import { initEnquiry } from './enquiry-client.js'

initEnquiry()

// The native disclosure keeps closed links out of the keyboard tab order.
const menu = document.querySelector('.mobile-nav')
document.addEventListener('keydown', event => {
  if (menu.open && event.key === 'Escape') {
    menu.open = false
    menu.querySelector('summary').focus()
  }
})
document.addEventListener('click', event => {
  if (!menu.contains(event.target) || event.target.closest('a')) menu.open = false
})
document.addEventListener('focusin', event => {
  if (!menu.contains(event.target)) menu.open = false
})

// How it works is part of Home. Keep both menus in sync even after a manual scroll.
const how = document.querySelector('.how-it-works')
if (how) {
  const header = document.querySelector('.site-header')
  const homeLinks = header.querySelectorAll('nav a[href="/"]')
  const howLinks = header.querySelectorAll('nav a[href="/#how"]')
  let showingHow = false
  function updateNavigation() {
    const { top, bottom } = how.getBoundingClientRect()
    const marker = Math.max(header.offsetHeight + 1, window.innerHeight / 3)
    const active = top <= marker && marker < bottom
    if (active === showingHow) return
    showingHow = active
    for (const link of homeLinks) link.ariaCurrent = active ? null : 'page'
    for (const link of howLinks) link.ariaCurrent = active ? 'location' : null
  }
  updateNavigation()
  window.addEventListener('scroll', updateNavigation, { passive: true })
  window.addEventListener('resize', updateNavigation)

  // A font swap can change the hero height during a fresh jump to /#how.
  // Leave history restoration and any scrolling the visitor starts alone.
  if (location.hash === '#how' && performance.getEntriesByType('navigation')[0]?.type === 'navigate') {
    const landing = new AbortController()
    for (const event of ['wheel', 'touchstart', 'pointerdown', 'keydown']) {
      window.addEventListener(event, () => landing.abort(), { passive: true, signal: landing.signal })
    }
    document.fonts.ready.then(() => {
      if (!landing.signal.aborted && location.hash === '#how') how.scrollIntoView()
      landing.abort()
    })
  }
}

function showAnswer(hash) {
  const answer = document.getElementById(hash.slice(1))
  if (!answer?.matches('.questions details')) return
  answer.open = true
  answer.querySelector('summary').focus({ preventScroll: true })
}
showAnswer(location.hash)
window.addEventListener('hashchange', () => showAnswer(location.hash))
document.addEventListener('click', event => {
  const link = event.target.closest('a[href]')
  if (link?.hash && link.href === location.href) showAnswer(link.hash)
})

const share = document.querySelector('[data-share]')
if (share) {
  share.hidden = false
  const status = document.querySelector('[data-share-status]')
  const url = 'https://campmatchkidssociety.ca/'
  share.addEventListener('click', async () => {
    status.textContent = ''
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Help us send our first 30 kids to spring or summer camp in 2027', url })
        return
      }
      await navigator.clipboard.writeText(url)
      status.textContent = 'Campaign link copied.'
    } catch (error) {
      if (error.name !== 'AbortError') status.textContent = `Copy this link to share it — ${url}`
    }
  })
}
