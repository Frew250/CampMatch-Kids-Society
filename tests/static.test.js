import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'

const origin = 'https://campmatchkidssociety.ca'
const routes = ['/', '/mission/', '/involved/', '/faq/']
const dist = new URL('../dist/', import.meta.url)
const read = path => readFileSync(new URL(path, dist), 'utf8')
const text = html => html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;|\s+/g, ' ').trim()
const hasClass = (tag, name) => tag.attrs.class?.split(/\s+/).includes(name)
const srcsetUrls = attrs => attrs.srcset?.split(',').map(s => s.trim().split(/\s+/)[0]) ?? []

// The generated pages use simple HTML. Inspect the build without executing client scripts.
function page(route) {
  const html = read(route.slice(1) + 'index.html')
    .replace(/<!--[\s\S]*?-->|<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
  const tags = [...html.matchAll(/<([a-z][\w-]*)\b([^>]*)>/gi)].map(([, name, attrs]) => {
    const fields = attrs.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)
    return { name, attrs: Object.fromEntries([...fields].map(([, key, d, s, u]) => [key, d ?? s ?? u])) }
  })
  const ids = tags.map(tag => tag.attrs.id).filter(Boolean)
  return { html, tags, ids, main: text(html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? '') }
}

const pages = new Map(routes.map(route => [route, page(route)]))

test('Custom domain and sitemap cover all four routes', () => {
  assert.equal(read('CNAME').trim(), new URL(origin).hostname)
  const locations = [...read('sitemap.xml').matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map(m => m[1])
  for (const route of routes) assert.ok(locations.includes(origin + route), route)
})

test('Page titles and descriptions are present and unique', () => {
  const titles = new Set()
  const descriptions = new Set()
  for (const [route, { html, tags }] of pages) {
    const title = html.match(/<title\b[^>]*>([^<]+)<\/title>/i)?.[1].trim()
    const description = tags.find(t => t.name === 'meta' && t.attrs.name === 'description')?.attrs.content?.trim()
    assert.ok(title && description, route)
    titles.add(title)
    descriptions.add(description)
  }
  assert.equal(titles.size, routes.length)
  assert.equal(descriptions.size, routes.length)
})

const campaignTargets = [/\b2027\b/, /\b30\b/, /\$\s*10,000\b/]

test('Campaign pages and link previews include spring and summer camps', () => {
  for (const [route, { main, tags }] of pages) {
    const descriptions = tags.filter(t => t.name === 'meta' &&
      ['description', 'og:description', 'twitter:description'].includes(t.attrs.name ?? t.attrs.property))
    for (const copy of [main, ...descriptions.map(t => t.attrs.content)]) {
      assert.match(copy, /\bspring\b/i, route)
      assert.match(copy, /\bsummer\b/i, route)
      assert.doesNotMatch(copy, /\b(first summer|school to summer camp)\b/i, route)
    }
  }
})

test('Home presents the campaign targets in static content', () => {
  const { main } = pages.get('/')
  for (const target of campaignTargets) assert.match(main, target)
})

test('Home and Mission pair an illustrated hero and two actions with the campaign goals', () => {
  for (const route of ['/', '/mission/']) {
    const { tags, ids, html } = pages.get(route)
    const [first, second] = tags.filter(t => t.name === 'section')
    assert.ok(hasClass(first, 'hero') && hasClass(second, 'goals'), route)
    const hero = tags.slice(tags.indexOf(first), tags.indexOf(second))
    const find = (type, name) => hero.find(t => t.name === type && hasClass(t, name))?.attrs
    const photo = find('img', 'camp-photo')
    assert.ok(photo?.src && photo.fetchpriority === 'high' && photo.loading !== 'lazy', route)
    assert.ok(find('img', 'patch')?.src, route)
    assert.ok(find('a', 'button')?.href?.startsWith('/involved/'), route)
    const secondary = find('a', 'arrow-link')?.href
    assert.ok(secondary?.startsWith('#') && ids.includes(secondary.slice(1)), route)
    const [, goals] = html.match(/<section\b[^>]*>[\s\S]*?<\/section>/gi)
    for (const target of campaignTargets) assert.match(text(goals), target, route)
  }
})

test('Home and Mission use distinct camp photos, including responsive variants', () => {
  const seen = new Map()
  for (const route of ['/', '/mission/']) {
    for (const tag of pages.get(route).tags.filter(t => t.name === 'img' && hasClass(t, 'camp-photo'))) {
      const files = [tag.attrs.src, ...srcsetUrls(tag.attrs)]
      // Treat the 640px and 1200px files in one image as the same photograph.
      const photos = new Set(files.map(file => new URL(file, origin + route).pathname.replace(/-\d+\.webp$/, '')))
      for (const photo of photos) {
        assert.ok(!seen.has(photo), `${route} reuses ${photo} from ${seen.get(photo)}`)
        seen.set(photo, route)
      }
    }
  }
})

test('Every footer and the sponsorship FAQ explain the current charity status', () => {
  function checkNotice(html, location) {
    const copy = text(html ?? '').replace(/’|&rsquo;|&apos;|&#39;/g, "'").replace(/\s+/g, ' ')
    assert.match(copy, /We're not a registered charity yet, so we can't issue tax receipts\./i, location)
  }
  for (const [route, { html }] of pages) {
    checkNotice(html.match(/<footer\b[^>]*>[\s\S]*?<\/footer>/i)?.[0], route)
  }
  const sponsor = pages.get('/faq/').html.match(/<details\b[^>]*\bid=["']?sponsor\b[^>]*>[\s\S]*?<\/details>/i)
  checkNotice(sponsor?.[0], 'Sponsorship FAQ')
})

test('The optional enquiry message has a label and child privacy reminder', () => {
  const { html, tags } = pages.get('/involved/')
  const message = tags.find(t => t.name === 'textarea' && t.attrs.name === 'message')?.attrs
  assert.ok(message, 'Missing message textarea')
  const field = html.match(/<textarea\b[^>]*\bname=["']?message\b[^>]*>/i)[0]
  assert.doesNotMatch(field, /\srequired\b/i)
  const labels = [...html.matchAll(/<label\b([^>]*)>([\s\S]*?)<\/label>/gi)]
  assert.ok(labels.some(([, attrs, body]) => text(body) && (body.includes(field) ||
    (message.id && attrs.match(/\bfor=["']?([^\s"'>]+)/i)?.[1] === message.id))), 'Missing message label')
  const refs = message['aria-describedby']?.split(/\s+/) ?? []
  const notes = [...html.matchAll(/(?=<(\w+)\b[^>]*\bid=["']?([^\s"'>]+)["']?[^>]*>([\s\S]*?)<\/\1>)/gi)]
  assert.ok(notes.some(([, , id, body]) => refs.includes(id) && /\b(child(?:ren)?|kids?)\b/i.test(text(body))),
    'Expected a child privacy reminder linked via aria-describedby')
})

for (const [route, { html, tags, ids, main }] of pages) {
  test(`${route} has navigable content without JavaScript and no payment actions`, () => {
    assert.ok(main.length > 120, 'Expected page copy inside main')
    assert.equal(tags.filter(t => t.name === 'h1').length, 1)
    assert.ok(tags.some(t => t.name === 'main' && t.attrs.id === 'main'))
    assert.ok(tags.some(t => t.name === 'a' && t.attrs.href === '#main'))
    assert.equal(new Set(ids).size, ids.length, 'Duplicate id')
    assert.equal(tags.find(t => t.name === 'link' && t.attrs.rel === 'canonical')?.attrs.href, origin + route)
    for (const [, , label] of html.matchAll(/<(a|button)\b[^>]*>([\s\S]*?)<\/\1>/gi)) {
      assert.doesNotMatch(text(label), /^(donate\b|give now\b|pay\b|checkout\b)/i)
    }
  })

  test(`${route} internal links, anchors and images resolve`, () => {
    for (const { attrs } of tags) {
      for (const ref of [attrs.href, attrs.src, ...srcsetUrls(attrs)].filter(Boolean)) {
        const url = new URL(ref, origin + route)
        if (url.origin !== origin) continue
        const target = pages.get(url.pathname.replace(/\/index\.html$/, '/'))
        if (!target) {
          assert.ok(existsSync(new URL(url.pathname.slice(1), dist)), ref)
        } else if (url.hash) {
          assert.ok(target.ids.includes(decodeURIComponent(url.hash.slice(1).split('?')[0])), ref)
        }
      }
    }
  })
}
