import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { preview } from 'vite'

const production = 'https://fernando-barros-odontologia.vercel.app'
const guide = '/como-chegar/'
const address = 'Rua Lima Drumond, 13, Loja C – Vale do Jatobá, Belo Horizonte – MG, 30668-320'

async function checkHTML(base) {
  // Um fallback de SPA pode devolver 200 com o HTML da página inicial.
  for (const path of [guide, '/como-chegar', '/como-chegar?utm_source=google']) {
    const response = await fetch(base + path)
    assert.equal(response.status, 200, path + ' HTTP ' + response.status)
    assert.equal(response.url, base + guide + new URL(path, base).search)
    const html = await response.text()
    assert.match(html, /<h1>Como chegar<\/h1>/)
    assert.match(html, /<title>Como chegar à Loja C/)
    assert(html.includes('rel="canonical" href="' + production + guide + '"'))
    assert(html.includes('property="og:image" content="' + production + '/fachada-loja-c.jpg"'))
    console.log(path, response.redirected ? '→' : '', response.status, '· HTML do guia')
  }
  const image = await fetch(base + '/fachada-loja-c.jpg')
  assert.equal(image.status, 200)
  assert.match(image.headers.get('content-type'), /^image\/jpeg/)
  assert((await image.arrayBuffer()).byteLength > 0)
}

async function checkBrowser(browser, base, width) {
  const mobile = width < 760
  const page = await browser.newPage({
    viewport: { width, height: 844 }, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: mobile ? 2 : 1,
  })
  const activate = locator => mobile ? locator.tap() : locator.click()
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()) })
  page.on('response', res => { if (res.status() >= 400) errors.push([res.status(), res.url()]) })
  await page.route('**/*', route => {
    const url = new URL(route.request().url())
    if (url.origin !== base || route.request().method() !== 'GET') return route.abort()
    if (url.pathname.startsWith('/_vercel/')) return route.fulfill({ contentType: 'application/javascript', body: '' })
    return route.continue()
  })
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'share', { value: undefined })
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: async text => { window.copied = text } } })
  })
  const checkGuide = async () => {
    assert.equal(page.url(), base + guide)
    assert.equal(await page.locator('h1').innerText(), 'Como chegar')
    assert.match(await page.title(), /^Como chegar à Loja C/)
    assert.equal(await page.locator('address strong').textContent(), 'Rua Lima Drumond, 13, Loja C')
    assert.equal(await page.locator('.arrival .phone').getAttribute('href'), 'tel:+553133870033')
    assert.equal(await page.locator('.directions').getAttribute('href'),
      'https://www.google.com/maps/dir/?api=1&destination=-20.0053277,-44.0346677')
    const images = page.locator('.storefront img, .corner img')
    assert.equal(await images.count(), 2)
    await images.evaluateAll(els => Promise.all(els.map(img => img.decode())))
    assert.match(await images.first().evaluate(img => img.currentSrc), /\/fachada-(560|960)\.webp$/)
    assert.deepEqual(errors, [])
  }
  await page.goto(base + '/como-chegar')
  await checkGuide()
  await page.reload()
  await checkGuide()
  await activate(page.getByRole('button', { name: 'Copiar endereço' }))
  assert.equal(await page.evaluate(() => window.copied), address)
  await activate(page.getByRole('button', { name: 'Compartilhar' }))
  assert.equal(await page.evaluate(() => window.copied), base + guide)

  await activate(page.locator('.back'))
  await page.waitForURL(base + '/')
  const options = page.locator('.photo-options button')
  assert.equal(await options.count(), 3)
  for (const [index, id] of ['sala-quadro', 'sala-cadeira', 'recepcao'].entries()) {
    const button = options.nth(index)
    await activate(button)
    assert.equal(await button.getAttribute('aria-pressed'), 'true')
    const src = await page.locator('.interiors > img').evaluate(async img => {
      await img.decode()
      return img.currentSrc
    })
    assert(src.startsWith(base + '/' + id + '-'), src)
  }
  if (mobile) await activate(page.getByRole('button', { name: 'Abrir menu' }))
  await activate(page.locator('nav a[href="/como-chegar/"]'))
  await page.waitForURL(base + guide)
  await checkGuide()
  await page.close()
  console.log(width, 'px · acesso direto, recarga, endereço, link de compartilhamento, galeria, menu, fachada, mapa e telefone OK')
}

const server = process.argv[2] ? null : await preview({ preview: { host: '127.0.0.1', port: 0 }, logLevel: 'error' })
const base = server ? 'http://127.0.0.1:' + server.httpServer.address().port : new URL(process.argv[2]).origin
let browser
try {
  await checkHTML(base)
  browser = await chromium.launch({ channel: 'chrome' })
  for (const width of [390, 1440]) await checkBrowser(browser, base, width)
} finally {
  await browser?.close()
  server?.httpServer.close()
}
