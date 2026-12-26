// Versión en inglés de ../donaciones.ts: mantener la misma forma.
import type * as es from '../donaciones'

export const donaciones: typeof es.donaciones = {
  titulo: ['Give opportunities,', 'give dignity,', 'give life.'],
  subtitulo: 'Your help does more than sustain projects. It sustains lives.',
  imagen: '/img/donar/hero.jpg',
  bizum: {
    titulo: 'Donate via Bizum',
    texto: 'Donate from your phone to the Foundation’s Bizum number.',
    qr: '/img/donar/qr-bizum.png',
    ventajas: 'Make the payment from your banking app and check the recipient before confirming.',
    consejo: 'If you would like a receipt for your donation, write to the Foundation after sending it.',
  },
  // Sin uso desde diciembre 2026: la Fundación solo recibe donaciones por Bizum.
  transferencia: {
    titulo: 'Bank Transfer',
    texto: 'If you would rather donate by bank transfer, ask the Foundation for the account details.',
    imagen: '/img/donar/donacion-web.png',
    importante: 'Contact the Foundation so we can identify your contribution and tell you how to request a receipt.',
  },
  fiscal: {
    titulo: 'Donating has tax benefits',
    particulares: [
      '80% tax relief on the first €250 you give',
      '40% tax relief on anything above that amount',
      'The rate on the amount above €250 can be 45% if you have donated to the same organisation in the two previous tax years and keep or increase your contributions each year',
    ],
    empresas: [
      '40% deduction in corporate income tax',
      'This can reach 50% if you have donated to the same organisation in the two previous tax years and keep or increase your contributions each year',
    ],
    nota: 'General information on Spanish Law 49/2002, subject to its requirements, limits and the applicable tax regime. Before donating, check with the Foundation whether your contribution is deductible and how to obtain the certificate. Confirm your case with your tax adviser.',
  },
  faq: [
    {
      pregunta: 'Is it safe to donate online?',
      respuesta:
        'This website does not process payments or ask for card details. Contact the Foundation to confirm the recipient and the details before making a contribution from your bank.',
    },
    {
      pregunta: 'Can I change my monthly donation?',
      respuesta: 'This website has no user accounts and does not manage monthly payments. Each Bizum donation is made from your banking app.',
      sinBizum: 'This website has no user accounts and does not manage monthly payments.',
    },
    {
      pregunta: 'Will I get a receipt?',
      respuesta: 'Write to the Foundation to find out how to obtain a receipt and, where applicable, a tax certificate. This website does not issue them automatically.',
    },
    {
      pregunta: 'What payment methods do you accept?',
      respuesta: 'You can donate via Bizum, a mobile payment service for customers of Spanish banks. This website does not accept card payments.',
      sinBizum: 'Donations through this website will be available soon. In the meantime, write to us at info@fundacionmasara.org.',
    },
  ],
}
