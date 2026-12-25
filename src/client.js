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
        await navigator.share({ title: 'Help us send our first 30 kids to camp in 2027', url })
        return
      }
      await navigator.clipboard.writeText(url)
      status.textContent = 'Campaign link copied.'
    } catch (error) {
      if (error.name !== 'AbortError') status.textContent = `Copy this link to share it — ${url}`
    }
  })
}
