import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'

const server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom' })
try {
  const { default: App } = await server.ssrLoadModule('/src/App.tsx')
  const { dentist, guide, origin, pages } = await server.ssrLoadModule('/src/clinic.ts')
  const template = await readFile('dist/index.html', 'utf8')
  for (const {path, title, description, image, imageAlt} of pages) {
    const url = origin + path
    const head = `<title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="pt_BR" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${origin + image}" />
    <meta property="og:image:alt" content="${imageAlt}" />
    <script type="application/ld+json">${JSON.stringify(dentist)}</script>`
    const content = renderToString(createElement(App, {isGuide: path === guide}))
    const html = template.replace(/<title>.*?<\/title>/, () => head)
      .replace('<div id="root"></div>', () => `<div id="root">${content}</div>`)
    await mkdir('dist' + path, {recursive: true})
    await writeFile('dist' + path + 'index.html', html)
  }
} finally {
  await server.close()
}
