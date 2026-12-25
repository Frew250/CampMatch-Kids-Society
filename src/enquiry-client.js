import { enquiryEmail } from './enquiry.js'

// A public form URL, supplied at build time. Never put credentials in this value.
function configuredEndpoint() {
  const value = import.meta.env.VITE_ENQUIRY_ENDPOINT?.trim()
  if (!value) return null
  try {
    const url = new URL(value)
    if (url.protocol === 'https:' && !url.username && !url.password) return url.href
  } catch {
    // Use the email option if the deployment setting is invalid.
  }
  return null
}

export function initEnquiry() {
  const form = document.querySelector('[data-enquiry]')
  if (!form || !form.hidden || form.dataset.ready) return

  const panel = form.parentElement
  const { topic, organization, email, message, consent, _gotcha } = form.elements
  const fields = form.querySelector('fieldset')
  const orgRow = form.querySelector('[data-enquiry-org]')
  const orgLabel = orgRow.querySelector('span')
  const agreement = form.querySelector('[data-enquiry-consent]')
  const primary = form.querySelector('.enquiry-primary')
  const copy = form.querySelector('[value="copy"]')
  const status = panel.querySelector('[data-enquiry-status]')
  const manual = panel.querySelector('[data-enquiry-manual]')
  const details = manual.querySelector('textarea')
  const endpoint = configuredEndpoint()

  function updateTopic() {
    const label = { camp: 'Camp name', school: 'School name', sponsor: 'Business name (optional)' }[topic.value]
    orgRow.hidden = organization.disabled = !label
    organization.required = topic.value === 'camp' || topic.value === 'school'
    organization.value = ''
    organization.setCustomValidity('')
    orgLabel.textContent = label || ''
    consent.checked = false
    agreement.textContent = topic.value === 'updates'
      ? 'I’m an adult and would like campaign updates by email from Camp Match Kids Society.'
      : 'I’m an adult and agree to hear from Camp Match Kids Society about this enquiry.'
  }

  const requested = new URLSearchParams(location.search).get('topic')
  topic.value = Array.from(topic.options).some(option => option.value === requested) ? requested : 'general'
  updateTopic()
  topic.addEventListener('change', updateTopic)
  // Reusing the current contact link only scrolls the page. Restore the linked
  // topic even if the visitor changed the select or already sent an enquiry.
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]')
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
        link.hash !== '#contact' || link.pathname !== location.pathname ||
        link.search !== location.search || form.hasAttribute('aria-busy')) return
    if (form.hidden) {
      fields.disabled = false
      form.hidden = false
      primary.textContent = 'Send enquiry'
      copy.hidden = true
    } else if (topic.value === requested) {
      return
    }
    topic.value = requested
    updateTopic()
    status.textContent = ''
    manual.hidden = true
    details.value = ''
  })
  form.addEventListener('input', () => {
    status.textContent = ''
    manual.hidden = true
    details.value = ''
    organization.setCustomValidity('')
  })

  async function prepareEmail(data, shouldCopy) {
    const body = [
      'Hello Camp Match Kids Society,', '',
      `Topic: ${data._subject}`,
      ...(data.organization ? [`${orgLabel.textContent.replace(' (optional)', '')}: ${data.organization}`] : []),
      `Reply email: ${data.email}`,
      ...(data.message ? ['', data.message.replace(/\r?\n/g, '\r\n')] : []),
      '', agreement.textContent,
    ].join('\r\n')
    if (!shouldCopy) {
      const draft = `mailto:${enquiryEmail}?subject=${encodeURIComponent(data._subject)}&body=${encodeURIComponent(body)}`
      if (draft.length > 2000) {
        status.textContent = 'This draft may be too long for your email app. Use Copy details to send the full message.'
        return
      }
      status.textContent = 'Check your email app and press Send to finish. If no draft opened, use Copy details.'
      location.href = draft
      return
    }

    const text = `To: ${enquiryEmail}\r\nSubject: ${data._subject}\r\n\r\n${body}`
    try {
      await navigator.clipboard.writeText(text)
      status.textContent = `Details copied. Paste them into an email and send it to ${enquiryEmail}.`
    } catch {
      manual.hidden = false
      details.value = text
      details.focus()
      details.select()
    }
  }

  async function send(data) {
    fields.disabled = true
    form.setAttribute('aria-busy', 'true')
    primary.textContent = 'Sending…'
    status.textContent = ''
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 15000)
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        redirect: 'error',
        signal: controller.signal,
        body: JSON.stringify(data),
      })
      if (!response.ok) throw new Error('Enquiry was not accepted')
      form.reset()
      form.hidden = true
      manual.hidden = true
      details.value = ''
      status.textContent = 'Thank you. Your enquiry has been sent to Camp Match Kids Society.'
    } catch {
      fields.disabled = false
      primary.textContent = 'Try again'
      copy.hidden = false
      status.textContent = 'We couldn’t confirm delivery. Try again or copy your details into an email.'
    } finally {
      clearTimeout(timeout)
      form.removeAttribute('aria-busy')
      status.focus()
    }
  }

  form.addEventListener('submit', event => {
    event.preventDefault()
    if (fields.disabled || form.hidden) return
    if (_gotcha.value) {
      status.textContent = 'We couldn’t process your enquiry. Please email us directly.'
      return
    }
    if (organization.required && !organization.value.trim()) {
      organization.setCustomValidity('Please enter a name.')
    }
    if (!form.reportValidity()) return
    const data = {
      topic: topic.value,
      email: email.value.trim(),
      consent: consent.checked,
      _subject: topic.selectedOptions[0].textContent,
      _gotcha: '',
    }
    if (!organization.disabled && organization.value.trim()) data.organization = organization.value.trim()
    if (message.value.trim()) data.message = message.value.trim()
    if (event.submitter === copy || !endpoint) {
      prepareEmail(data, event.submitter === copy)
    } else {
      send(data)
    }
  })

  if (endpoint) {
    primary.textContent = 'Send enquiry'
    copy.hidden = true
    form.querySelector('[data-enquiry-note]').hidden = true
  }
  form.dataset.ready = 'true'
  panel.querySelector('[data-enquiry-fallback]').hidden = true
  form.hidden = false
}
