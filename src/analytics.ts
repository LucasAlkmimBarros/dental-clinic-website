import { inject, track } from '@vercel/analytics'
import { destinations, guide, origin } from './clinic'

type Channel = keyof typeof destinations

function campaign(params: URLSearchParams) {
  if (params.get('utm_source') !== 'google') return
  if (params.get('utm_medium') === 'organic' && params.get('utm_campaign') === 'perfil_jatoba') return 'perfil_jatoba'
  if (params.get('utm_medium') === 'cpc' && params.get('utm_campaign') === 'pesquisa_local') return 'pesquisa_local'
}

export function startAnalytics() {
  if (location.origin !== origin || !import.meta.env.PROD) return
  // O script inclui o referrer fora do beforeSend. Recusar referenciadores livres.
  if (document.referrer && ![origin + '/', origin + guide, 'https://www.google.com/', 'https://www.google.com.br/', 'https://maps.google.com/'].includes(document.referrer)) return
  const path = location.pathname.startsWith(guide) ? guide : '/'
  const source = campaign(new URLSearchParams(location.search))
  const url = new URL(path, origin)
  if (source) {
    url.search = new URLSearchParams({
      utm_source: 'google', utm_medium: source === 'perfil_jatoba' ? 'organic' : 'cpc', utm_campaign: source,
    }).toString()
  }
  inject({ mode: 'production', beforeSend: event => ({ ...event, url: url.href }) })
  document.addEventListener('click', event => {
    const link = event.target instanceof Element && event.target.closest('a')
    if (!link || event.defaultPrevented) return
    const channel = (Object.keys(destinations) as Channel[]).find(key => destinations[key] === link.href)
    if (channel) track('clique_' + channel, {
      pagina: path === guide ? 'chegada' : 'inicio',
      origem: source ?? 'sem_campanha',
    })
  })
}
