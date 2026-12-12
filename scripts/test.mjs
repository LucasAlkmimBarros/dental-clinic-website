import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { chromium } from 'playwright-core'
import axe from 'axe-core'

const origin = 'https://fernando-barros-odontologia.vercel.app'
const browser = await chromium.launch({ channel: 'chrome' })
const errors = []
try {
  for (const path of ['/', '/como-chegar/']) {
    const html = await readFile('dist' + path + 'index.html', 'utf8')
    assert(html.includes('<h1>') && html.includes('Loja C') && html.includes('google-site-verification'))
    assert(html.includes('rel="canonical" href="' + origin + path + '"'))
    assert((await readFile('dist/sitemap.xml', 'utf8')).includes(origin + path + '</loc>'))
    const schema = JSON.parse(html.match(/application\/ld\+json">(.+?)<\/script>/)[1])
    assert.equal(schema['@type'], 'Dentist')
    assert.equal(schema.address.postalCode, '30668-320')
    assert.equal(schema.address.streetAddress, 'Rua Lima Drumond, 13, Loja C – Vale do Jatobá')
    assert.equal(schema.address.addressLocality, 'Belo Horizonte')
    assert.match(html, /<title>[^<]*Vale do Jatobá[^<]*<\/title>/)
    const description = html.match(/<meta name="description" content="([^"]+)"/)[1]
    assert.match(description, /Vale do Jatobá/)
    assert.match(description, /Santa Cecília/)
    assert(html.includes(`<meta property="og:description" content="${description}"`))
    const main = html.match(/<main\b.*?<\/main>/s)[0]
    assert.match(main, /Santa Cecília/)
    assert.doesNotMatch(main, /entrada\.svg|placa escura|porta de vidro/)
    if (path === '/') {
      assert.match(main, /Conjunto Jatobá/)
    } else {
      assert.match(main, /Av\. Senador Levindo Coelho/)
      assert.match(main, /mapa-loja-c\.svg/)
      assert(main.includes('https://www.openstreetmap.org/copyright'))
    }
    const p = await browser.newPage()
    p.on('pageerror', err => errors.push(err.message))
    p.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()) })
    // Mesmo domínio somente dentro do navegador isolado. Nenhuma requisição sai para a rede.
    await p.route('**/*', async route => {
      const url = new URL(route.request().url())
      if (url.origin !== origin || route.request().method() !== 'GET') return route.abort()
      if (url.pathname === '/_vercel/insights/script.js') {
        return route.fulfill({ contentType: 'application/javascript', body: '/* examinar a fila local do SDK */' })
      }
      return route.fulfill({ path: 'dist' + url.pathname + (url.pathname.endsWith('/') ? 'index.html' : '') })
    })
    await p.goto(origin + path + '?utm_source=google&utm_medium=organic&utm_campaign=perfil_jatoba&utm_term=NAO_ENVIAR&text=NAO_ENVIAR#NAO_ENVIAR')
    await p.evaluate(() => document.fonts.ready)
    await p.addScriptTag({ content: axe.source })
    for (const width of [320, 360, 390, 540, 768, 990, 1024, 1440]) {
      await p.setViewportSize({width, height: 844})
      assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), width)
      if ([390, 1440].includes(width)) {
        const issues = await p.evaluate(async () => (await window.axe.run(document)).violations.map(v => [v.id, v.nodes.map(n=>n.target)]))
        assert.deepEqual(issues, [], path + ' ' + width + ': ' + JSON.stringify(issues))
      }
    }
    await p.setViewportSize({ width: 390, height: 844 })
    await p.keyboard.press('Tab')
    assert.equal(await p.locator(':focus').innerText(), 'Ir para o conteúdo')
    if (path === '/') {
      const menu = p.locator('.menu')
      await menu.focus()
      await p.keyboard.press('Enter')
      await p.keyboard.press('Tab')
      assert.equal(await p.locator(':focus').innerText(), 'O consultório')
      await p.keyboard.press('Escape')
      assert.equal(await menu.getAttribute('aria-expanded'), 'false')
      await menu.click()
      await p.getByText('Tratamentos', {exact:true}).filter({visible:true}).and(p.locator('nav a')).click()
      assert.equal(new URL(p.url()).hash, '#especialidades')
      await p.locator('summary').first().focus()
      await p.keyboard.press('Space')
      assert.match(await p.locator('details[open]').innerText(), /dentadura/)
      await p.getByText('Pedir um horário').first().click()
      assert.equal(new URL(p.url()).hash, '#contato')
    } else {
      await p.evaluate(() => {
        Object.defineProperty(navigator, 'clipboard', {value: {writeText: async text => { window.copied = text }}})
        Object.defineProperty(navigator, 'share', {value: async data => { window.shared = data }})
      })
      await p.getByText('Copiar endereço').click()
      const address = 'Rua Lima Drumond, 13, Loja C – Vale do Jatobá, Belo Horizonte – MG, 30668-320'
      assert.equal(await p.evaluate(() => window.copied), address)
      await p.getByText('Compartilhar').click()
      assert.equal(await p.evaluate(() => window.shared.text), address)
      assert.equal(await p.evaluate(() => window.shared.url), origin + path)
    }
    // Bloquear a ação padrão depois que o listener do documento recebeu o clique.
    await p.evaluate(() => window.addEventListener('click', e => e.preventDefault()))
    const links = await p.locator('a[href^="tel:"],a[href*="wa.me"],a[href*="/maps/dir/"]').all()
    const channels = {
      'tel:+553133870033': 'telefone',
      'https://wa.me/553133870033': 'whatsapp',
      'https://www.google.com/maps/dir/?api=1&destination=-20.0053277,-44.0346677': 'rota',
    }
    const expected = []
    for (const link of links) {
      const channel = channels[await link.getAttribute('href')]
      assert.ok(channel)
      expected.push({ name: 'clique_' + channel, data: {pagina: path === '/' ? 'inicio' : 'chegada', origem: 'perfil_jatoba'} })
      await link.click()
    }
    assert.equal(new Set(expected.map(item => item.name)).size, 3)
    const result = await p.evaluate(() => {
      const clean = window.vaq.find(([type]) => type === 'beforeSend')[1]
      return {
        events: window.vaq.filter(([t]) => t === 'event').map(([,e]) => ({ name:e.name, data:e.data })),
        url: clean({ type: 'pageview', url: location.href }).url,
      }
    })
    assert.equal(result.url, origin + path + '?utm_source=google&utm_medium=organic&utm_campaign=perfil_jatoba')
    assert.deepEqual(result.events, expected)
    assert(await p.evaluate(() => [...document.images].every(img => img.loading === 'lazy' || img.naturalWidth > 0)))
    console.log(path, 'OK · SEO, teclado, axe, larguras, ações e', expected.length, 'cliques no SDK')
    await p.close()
  }
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
