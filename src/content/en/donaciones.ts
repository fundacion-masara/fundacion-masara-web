// Versión en inglés de ../donaciones.ts: mantener la misma forma.
import type * as es from '../donaciones'

export const donaciones: typeof es.donaciones = {
  titulo: ['Learning,', 'creating and', 'deciding together.'],
  subtitulo: 'Your donation helps us keep workshops running and continue working with each group.',
  imagen: '/img/donar/hero.jpg',
  bizum: {
    titulo: 'How to send your donation',
    texto: 'Use your phone to send a donation to the Foundation’s Bizum number.',
    qr: '/img/donar/qr-bizum.png',
    ventajas: 'Open your banking app and check that the Foundation is listed as the recipient before confirming the payment.',
    consejo: 'If you need a receipt, contact us after making your donation.',
  },
  // Sin uso desde diciembre 2026: la Fundación solo recibe donaciones por Bizum.
  transferencia: {
    titulo: 'Bank Transfer',
    texto: 'If you would rather donate by bank transfer, ask the Foundation for the account details.',
    imagen: '/img/donar/donacion-web.png',
    importante: 'Contact the Foundation so we can identify your contribution and tell you how to request a receipt.',
  },
  fiscal: {
    titulo: 'Tax deductions for donations',
    particulares: [
      '80% of the first €250 you donate.',
      '40% of the amount above €250.',
      'The rate on the amount above €250 may rise to 45% if you donated to the same organisation in both previous tax years and maintained or increased your donation each year.',
    ],
    empresas: [
      '40% corporate income tax deduction.',
      'The rate may rise to 50% if the company donated to the same organisation in both previous tax years and maintained or increased its donation each year.',
    ],
    nota: 'This general information is based on Spanish Law 49/2002. Deductions depend on the legal conditions and limits and the tax rules that apply to you. Before donating, ask the Foundation whether your donation qualifies and how to get a certificate. Check your circumstances with a tax adviser.',
  },
  faq: [
    {
      pregunta: 'Is it safe to donate online?',
      respuesta:
        'This website does not process payments or ask for card details. Before sending a donation through your bank, contact the Foundation to confirm the recipient and payment details.',
    },
    {
      pregunta: 'Can I change my monthly donation?',
      respuesta: 'This website does not manage monthly payments or offer personal accounts. You choose the amount in your banking app each time you donate via Bizum.',
    },
    {
      pregunta: 'How do I get a receipt?',
      respuesta: 'Contact us to request a receipt and, if applicable, a tax certificate. This website does not issue them automatically.',
    },
    {
      pregunta: 'How can I donate?',
      respuesta: 'You can donate via Bizum. This website does not accept card payments.',
    },
  ],
}
