import { useRef, useState } from 'react'
import { ArrowUpRight, ArrowLeft, MapPin, Menu, Plus, X } from 'lucide-react'
import { Guide, PhoneLink, Route, Visit, WhatsApp } from './components/Contact'
import { clinic, guide, interiors } from './clinic'

function Header({ isGuide }: { isGuide: boolean }) {
  const [expanded, setExpanded] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  return <header onKeyDown={event => {
    if (event.key === 'Escape' && expanded) {
      setExpanded(false)
      toggle.current?.focus()
    }
  }} onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false)
  }}>
    <a className="skip" href="#principal">Ir para o conteúdo</a>
    <div className="wrap mast">
      <a href="/" className="brand"><img src="/favicon.svg" width="49" height="52" alt=""/>
        <span>Dr. Fernando Barros<small>Cirurgião-dentista · <span className="whitespace-nowrap">{clinic.registration}</span></small></span>
      </a>
      {isGuide ? <a href="/" className="back"><ArrowLeft size={19}/> <span>Início</span></a> :
        <>
          <PhoneLink compact/>
          <button className="menu" ref={toggle} aria-expanded={expanded} aria-controls="links"
            aria-label={expanded ? 'Fechar menu' : 'Abrir menu'} onClick={() => setExpanded(!expanded)}>
            {expanded ? <X/> : <Menu/>}
          </button>
          <nav id="links" aria-label="Principal" className={expanded ? 'expanded' : ''} onClick={() => setExpanded(false)}>
            <a href="#sobre">O consultório</a>
            <a href="#especialidades">Tratamentos</a>
            <a href={guide}>Como chegar</a>
            <a href="#contato">Contato</a>
          </nav>
        </>}
    </div>
  </header>
}

function Hero() {
  return <section className="hero"><div className="wrap intro">
    <div className="copy">
      <p className="city"><MapPin size={20}/>Região do Barreiro, {clinic.city}</p>
      <h1>Consultório do <br/>Dr. Fernando</h1>
      <p className="lead">Dentista clínico geral no {clinic.district}. Consultas de rotina, restaurações, próteses removíveis e dentaduras.</p>
      <div className="actions"><WhatsApp/><Route/></div>
      <a className="quick" href={guide}>{clinic.address} <ArrowUpRight size={18}/></a>
    </div>
    <figure className="portrait">
      <img className="doctor" src="/dr-fernando-900.webp" srcSet="/dr-fernando-480.webp 480w, /dr-fernando-900.webp 900w"
        sizes="(max-width: 720px) 73vw, (max-width: 1150px) 38vw, 438px"
        width="900" height="1200" alt="Dr. Fernando Barros de jaleco branco"/>
      <figcaption>Dr. Fernando Barros<small>Inscrito no CRO-MG desde 1985</small></figcaption>
    </figure>
  </div></section>
}

const questions = [
  ['Preciso de uma prótese ou dentadura', 'O Dr. Fernando atende quem precisa de prótese removível, incluindo dentadura, prótese com grampos (Roach) e flexível. Se já usa uma, leve a sua para mostrar o que gostaria de mudar.'],
  ['Quero recuperar ou substituir um dente', 'O consultório faz restaurações em resina, coroas e pontes fixas. Na consulta, pergunte sobre as diferenças entre essas opções e os cuidados com cada uma.'],
  ['Preciso avaliar um canal ou uma extração', 'O atendimento inclui tratamento de canal e extrações. Se recebeu um encaminhamento ou tem exames anteriores, leve-os à consulta.'],
  ['Quero fazer uma limpeza ou clareamento', 'Você pode solicitar uma consulta para limpeza (profilaxia) ou conversar sobre clareamento dental. Confirme com a recepção como agendar a avaliação.'],
  ['Quero saber sobre placa para bruxismo', 'O consultório trabalha com placas para bruxismo. Se já usa uma placa, leve-a para conversar sobre o encaixe e o uso.'],
]

function Treatments() {
  return <section id="especialidades" className="treatments">
    <div className="wrap columns">
      <div><h2>Tratamentos</h2>
        <p>O Dr. Fernando é clínico geral. Escolha uma dúvida para ver o que ele atende e como se preparar para a consulta.</p></div>
      <div>{questions.map(([question, answer]) => <details key={question}>
        <summary>{question}<Plus size={23}/></summary><p>{answer}</p>
        <a className="inline" href="#contato">Pedir um horário</a>
      </details>)}</div>
    </div>
  </section>
}

function InteriorPhotos() {
  const [photo, setPhoto] = useState(interiors[0])
  return <div className="interiors">
    <img src={`/${photo.id}-1100.webp`} srcSet={`/${photo.id}-600.webp 600w, /${photo.id}-1100.webp 1100w`}
      sizes="(max-width: 760px) 89vw, (max-width: 1150px) 43vw, 555px"
      width="1100" height="825" alt={photo.alt} loading="lazy"/>
    <div className="photo-options" role="group" aria-label="Fotos do consultório">
      {interiors.map(item => <button key={item.id} aria-label={item.label}
        aria-pressed={photo.id === item.id} onClick={() => setPhoto(item)}>
        <img src={`/${item.id}-240.webp`} width="240" height="180" alt="" loading="lazy"/>
      </button>)}
      <span aria-live="polite">{photo.label}</span>
    </div>
  </div>
}

function About() {
  return <section className="wrap columns about" id="sobre">
    <InteriorPhotos/>
    <div><h2>O consultório</h2>
      <p>O {clinic.name} atende no {clinic.district}, perto de Santa Cecília e do Conjunto Jatobá. Sua inscrição como cirurgião-dentista no CRO de Minas Gerais é de 13 de agosto de 1985.</p>
      <a className="inline" href="https://cro-mg.implanta.net.br/servicosonline/Publico/ConsultaInscritos/">Consultar registro 11812 no CRO-MG <ArrowUpRight size={18}/></a>
      <h3>Vai marcar para alguém da família?</h3>
      <p>Peça um horário por telefone ou WhatsApp. Depois de confirmar o dia e a hora com a recepção, compartilhe o guia com a foto da entrada e a rota até a Loja C.</p>
      <a className="inline" href={guide}>Ver guia de chegada <ArrowUpRight size={18}/></a>
    </div>
  </section>
}

function Footer() {
  return <footer id="contato">
    <div className="wrap">
      <div className="contact">
        <div><h2>Marque uma consulta</h2>
          <p>Peça um horário e aguarde a confirmação da recepção.</p></div>
        <div className="actions"><WhatsApp/><PhoneLink/></div>
      </div>
      <div className="footnote">
        <div>{clinic.name}<br/>Cirurgião-dentista · Clínico geral · {clinic.registration}</div>
        <div><a href={guide}>{clinic.address}</a><br/>Vale do Jatobá, BH – MG · {clinic.zip}</div>
        <div><a href={'mailto:' + clinic.email}>{clinic.email}</a>
          <details><summary>Privacidade</summary>
            <p>O site não pede dados de saúde. Na versão pública, usamos a Vercel para contar acessos e cliques em telefone, WhatsApp e rotas. As métricas incluem página e origem de campanha reconhecida, sem conteúdo de mensagens. O serviço de hospedagem processa dados técnicos da conexão.</p>
            <p>Ao abrir o Maps ou WhatsApp, valem as políticas desses serviços. Para dúvidas ou pedidos sobre seus dados, fale com o consultório pelo e-mail acima.</p>
          </details>
        </div>
      </div>
    </div>
  </footer>
}

export default function App({ isGuide }: { isGuide: boolean }) {
  return <>
    <Header isGuide={isGuide}/>
    {isGuide ? <Guide/> : <main id="principal"><Hero/><Visit/><Treatments/><About/></main>}
    <Footer/>
  </>
}
