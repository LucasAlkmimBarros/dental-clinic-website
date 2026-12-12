export const origin = 'https://fernando-barros-odontologia.vercel.app'
export const guide = '/como-chegar/'
export const clinic = {
  name: 'Dr. Fernando José Paes Leme de Barros',
  address: 'Rua Lima Drumond, 13, Loja C',
  district: 'Vale do Jatobá',
  city: 'Belo Horizonte',
  state: 'MG',
  zip: '30668-320',
  displayPhone: '(31) 3387-0033',
  phone: '553133870033',
  email: 'fernandopaeslemebarros@gmail.com',
  registration: 'CRO-MG 11.812',
  lat: -20.0053277,
  lng: -44.0346677,
}
export const fullAddress = `${clinic.address} – ${clinic.district}, ${clinic.city} – ${clinic.state}, ${clinic.zip}`
export const interiors = [
  { id: 'sala-quadro', label: 'Sala de atendimento', alt: 'Cadeira odontológica entre a bancada e as cadeiras para acompanhantes' },
  { id: 'sala-cadeira', label: 'Cadeira odontológica', alt: 'Vista da cadeira de atendimento e da mesa do Dr. Fernando' },
  { id: 'recepcao', label: 'Sala de espera', alt: 'Cadeiras da sala de espera junto à porta do consultório' },
]
export const destinations = {
  telefone: `tel:+${clinic.phone}`,
  whatsapp: `https://wa.me/${clinic.phone}`,
  rota: `https://www.google.com/maps/dir/?api=1&destination=${clinic.lat},${clinic.lng}`,
}
export const pages = [
  {
    path: '/',
    title: 'Dr. Fernando Barros | Dentista no Vale do Jatobá, Barreiro',
    description: `Dentista no ${clinic.district}, perto de Santa Cecília. O Dr. Fernando atende na região do Barreiro, em ${clinic.city}. Peça um horário por telefone ou WhatsApp.`,
    image: '/dr-fernando-900.webp',
    imageAlt: 'Dr. Fernando Barros de jaleco branco',
  },
  {
    path: guide,
    title: 'Como chegar à Loja C | Dr. Fernando Barros, Vale do Jatobá',
    description: `${clinic.address}, ${clinic.district}, ${clinic.city}. Veja a fachada com a placa verde, perto de Santa Cecília, e abra a rota no Maps.`,
    image: '/fachada-loja-c.jpg',
    imageAlt: 'Entrada da Loja C com a placa verde do Dr. Fernando Barros',
  },
]

export const dentist = {
  '@context': 'https://schema.org',
  '@type': 'Dentist',
  '@id': origin + '/#consultorio',
  name: 'Consultório Odontológico Dr. Fernando Barros',
  alternateName: 'Dr. Fernando Barros',
  url: origin + '/',
  image: [...pages.map(page => origin + page.image), ...interiors.map(photo => origin + '/' + photo.id + '-1100.webp')],
  telephone: '+' + clinic.phone,
  address: {
    '@type': 'PostalAddress',
    streetAddress: clinic.address + ' – ' + clinic.district,
    addressLocality: clinic.city,
    addressRegion: clinic.state,
    postalCode: clinic.zip,
    addressCountry: 'BR',
  },
  geo: { '@type': 'GeoCoordinates', latitude: clinic.lat, longitude: clinic.lng },
  openingHours: ['Mo-Fr 08:00-18:00', 'Sa 08:00-12:00'],
}
