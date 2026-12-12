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
  },
  {
    path: guide,
    title: 'Como chegar à Loja C | Dr. Fernando Barros, Vale do Jatobá',
    description: `${clinic.address}, ${clinic.district}, ${clinic.city}. Veja o mapa da esquina com a Av. Senador Levindo Coelho, perto de Santa Cecília.`,
  },
]

export const dentist = {
  '@context': 'https://schema.org',
  '@type': 'Dentist',
  '@id': origin + '/#consultorio',
  name: clinic.name,
  alternateName: 'Dr. Fernando Barros',
  url: origin + '/',
  image: [origin + '/dr-fernando-900.webp', origin + '/consultorio-1100.webp'],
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
