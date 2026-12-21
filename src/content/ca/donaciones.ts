// Versión en catalán de ../donaciones.ts: mantener la misma forma.
import type * as es from '../donaciones'

export const donaciones: typeof es.donaciones = {
  titulo: ['Crea oportunitats,', 'defensa la dignitat,', 'canvia vides.'],
  subtitulo: 'La teva aportació ajuda a mantenir els tallers de Masara. Pots col·laborar per Bizum des de l’aplicació del teu banc.',
  imagen: '/img/donar/hero.jpg',
  bizum: {
    titulo: 'Dona per Bizum',
    texto: 'Obre Bizum a l’aplicació del banc i introdueix el número de la Fundació.',
    qr: '/img/donar/qr-bizum.png',
    ventajas: "Comprova que l’import sigui correcte i que el destinatari sigui la Fundació.",
    consejo:
      "Si necessites un justificant, escriu-nos després d’enviar l’aportació.",
  },
  // Sin uso desde diciembre 2026: la Fundación solo recibe donaciones por Bizum.
  transferencia: {
    titulo: 'Transferència bancària',
    texto: 'Si prefereixes donar per transferència bancària, sol·licita les dades del compte a la Fundació.',
    imagen: '/img/donar/donacion-web.png',
    importante:
      'Contacta amb la Fundació per identificar la teva aportació i consultar com sol·licitar el justificant.',
  },
  fiscal: {
    titulo: 'Què pots deduir',
    particulares: [
      'Desgravació del 80% dels primers 250 € que aportis',
      "Desgravació del 40% a partir d'aquest import",
      // En Wix ponía "Fundació Maria Raventós" (texto copiado de otra web).
      "El percentatge sobre l'import que excedeixi de 250 € pot ser del 45% si has donat a la mateixa entitat en els dos exercicis anteriors i mantens o augmentes les aportacions en cada exercici",
    ],
    empresas: [
      "Deducció del 40% en l'impost de societats",
      "Pot arribar al 50% si has donat a la mateixa entitat en els dos exercicis anteriors i mantens o augmentes les aportacions en cada exercici",
    ],
    nota: "Informació general de la Llei 49/2002, subjecta als seus requisits, límits i al règim fiscal aplicable. Abans de donar, consulta amb la Fundació si la teva aportació té dret a deducció i com obtenir el certificat. Confirma el teu cas amb el teu assessor fiscal.",
  },
  faq: [
    {
      pregunta: "On faig el pagament?",
      respuesta:
        "El pagament es fa a l’aplicació del teu banc. En aquest web mai no et demanarem les dades de la targeta.",
    },
    {
      pregunta: 'L’aportació es repeteix cada mes?',
      respuesta: "No. Cada enviament per Bizum és puntual. Tu decideixes si vols tornar a col·laborar i quan.",
    },
    {
      pregunta: 'Com demano un justificant o un certificat fiscal?',
      respuesta: "Escriu-nos i t’indicarem quines dades necessitem per al justificant i si podem emetre un certificat fiscal en el teu cas.",
    },
    {
      pregunta: 'Quins mètodes de pagament accepten?',
      respuesta:
        'Pots donar per Bizum. Aquesta web no permet pagar amb targeta.',
    },
  ],
}
