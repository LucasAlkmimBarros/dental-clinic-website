import { useState } from 'react'
import { ArrowUpRight, Copy, MapPin, Navigation, Phone, Share2, Clock3 } from 'lucide-react'
import { clinic, destinations, fullAddress, guide } from '../clinic'

export function PhoneLink({ compact = false }) {
  return <a className="phone" href={destinations.telefone}><Phone size={19} />
    <span>{clinic.displayPhone}</span>{compact && <b>Ligar</b>}
  </a>
}

export function WhatsApp() {
  return <a className="button whatsapp" href={destinations.whatsapp}>
    <svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M12 1a11 11 0 0 0-9.56 16.43L1 23.1l5.8-1.46A11 11 0 1 0 12 1Zm0 2a9 9 0 1 1-4.94 16.53l-3.3.85.86-3.21A9 9 0 0 1 12 3Z"/>
      <path d="M8 6.6c-.8 0-1.9 1.1-1.9 2.7 0 2.2 3.8 7.8 8.7 8.2 1.7.1 3.1-1.1 3.1-2.7 0-.3-2.8-1.7-3.1-1.6-.4.1-1.1 1.6-1.6 1.5-1.3-.4-3.5-2.3-3.9-3.4-.1-.4 1.2-1.3 1.1-1.7l-1.2-2.8C9 6.5 8.6 6.6 8 6.6Z"/>
    </svg>Agendar pelo WhatsApp
  </a>
}

export function Hours() {
  return <div className="info"><Clock3/><div><h2>Horários</h2>
    <p>Segunda a sexta, das 8h às 18h<br/>Sábado, das 8h às 12h</p></div></div>
}

export function Route() {
  return <a className="button directions" href={destinations.rota}><Navigation size={20}/> Abrir rota no Maps</a>
}

export function Visit() {
  return <section className="wrap visit" aria-label="Planeje sua visita">
    <div className="info"><MapPin/><div><h2>Endereço</h2>
      <p>{clinic.address}<br/>Vale do Jatobá, Belo Horizonte</p></div></div>
    <Hours/>
    <a href={guide} className="info guide-link"><Share2/><div>
      <h2>Guia de chegada <ArrowUpRight size={19}/></h2>
      <p>Ver a entrada e compartilhar a rota</p>
    </div></a>
  </section>
}

function ShareAddress() {
  const [status, setStatus] = useState('')
  async function copy(text: string, feedback: string) {
    try {
      await navigator.clipboard.writeText(text)
      setStatus(feedback)
    } catch {
      setStatus('Selecione e copie o endereço acima ou o link do navegador.')
    }
  }

  async function share() {
    const url = location.origin + guide
    if (!navigator.share) return copy(url, 'Link copiado. Cole na conversa para compartilhar.')
    try {
      await navigator.share({ title: 'Como chegar ao consultório do Dr. Fernando Barros', text: fullAddress, url })
      setStatus('')
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError')) {
        await copy(url, 'Link copiado. Cole na conversa para compartilhar.')
      }
    }
  }
  return <div className="sharing">
    <button onClick={() => copy(fullAddress, 'Endereço copiado.')}><Copy size={18}/>Copiar endereço</button>
    <button onClick={share}><Share2 size={18}/>Compartilhar</button>
    <p role="status">{status}</p>
  </div>
}

export function Guide() {
  return <main id="principal" className="guide">
    <div className="wrap arrival">
      <div className="destination">
        <h1>Como chegar</h1>
        <address><strong>{clinic.address}</strong><br/>Vale do Jatobá, Belo Horizonte – MG<br/>CEP {clinic.zip}</address>
        <div className="actions"><Route/><PhoneLink/></div>
        <ShareAddress/>
      </div>
      <figure className="storefront">
        <img src="/fachada-960.webp" srcSet="/fachada-560.webp 560w, /fachada-960.webp 960w"
          sizes="(max-width: 760px) 89vw, (max-width: 1150px) 42vw, 480px"
          width="960" height="1200" alt="Entrada da Loja C com placa verde do Dr. Fernando Barros e parede verde-clara"/>
        <figcaption>Procure a placa verde com o nome <strong>Dr. Fernando Barros</strong>.</figcaption>
      </figure>
      <Hours/>
    </div>
    <section className="corner">
      <div className="wrap columns">
        <div>
          <h2>Na Rua Lima Drumond</h2>
          <p>A <strong>Loja C</strong> fica no número 13, perto da esquina com a <strong>Av. Senador Levindo Coelho</strong>.</p>
          <p>Ao buscar pelo CEP, o bairro também pode aparecer como “Santa Cecília Vale do Jatobá”.</p>
        </div>
        <figure>
          <img src="/mapa-loja-c.svg" width="510" height="330" alt="Mapa da Loja C no início da Rua Lima Drumond, próximo à Avenida Senador Levindo Coelho"/>
          <figcaption><small>Mapa simplificado · <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a></small></figcaption>
        </figure>
      </div>
    </section>
  </main>
}
