// Versión en inglés de ../donaciones.ts: mantener la misma forma.
import type * as es from '../donaciones'

export const donaciones: typeof es.donaciones = {
  titulo: ['Create opportunities,', 'stand up for dignity,', 'change lives.'],
  subtitulo: 'Your donation helps keep Masara’s workshops running. You can give through Bizum using your banking app.',
  imagen: '/img/donar/hero.jpg',
  bizum: {
    titulo: 'Donate via Bizum',
    texto: 'Open Bizum in your banking app and enter the Foundation’s number.',
    qr: '/img/donar/qr-bizum.png',
    ventajas: 'Make sure the amount is correct and the recipient is the Foundation.',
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
    titulo: 'Tax relief on donations',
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
      pregunta: 'Where do I make the payment?',
      respuesta:
        'You make the payment in your banking app. We will never ask for your card details on this website.',
    },
    {
      pregunta: 'Will I be charged every month?',
      respuesta: 'No. Each Bizum payment is a one-off. You decide if and when to give again.',
    },
    {
      pregunta: 'How do I request a receipt or tax certificate?',
      respuesta: 'Contact us and we will explain what we need for a receipt and whether we can issue a tax certificate for your donation.',
    },
    {
      pregunta: 'What payment methods do you accept?',
      respuesta: 'You can donate via Bizum, a mobile payment service for customers of Spanish banks. This website does not accept card payments.',
    },
  ],
}
