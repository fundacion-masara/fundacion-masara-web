// Versión en catalán de ../donaciones.ts: mantener la misma forma.
import type * as es from '../donaciones'

export const donaciones: typeof es.donaciones = {
  titulo: ['Aprendre,', 'crear i decidir', 'en comunitat.'],
  subtitulo: 'La teva aportació ens ajuda a donar continuïtat als tallers i a l’acompanyament de cada grup.',
  imagen: '/img/donar/hero.jpg',
  bizum: {
    titulo: 'Com enviar l’aportació',
    texto: 'Pots enviar l’aportació des del mòbil al número de Bizum de la Fundació.',
    qr: '/img/donar/qr-bizum.png',
    ventajas: "Obre l’aplicació del banc i comprova que la Fundació hi consta com a destinatària abans de confirmar l’enviament.",
    consejo:
      "Si necessites un justificant, escriu-nos després de fer la donació.",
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
    titulo: 'Deduccions fiscals per donacions',
    particulares: [
      '80 % dels primers 250 € que aportis.',
      "40 % de la quantitat que superi els 250 €.",
      // En Wix ponía "Fundació Maria Raventós" (texto copiado de otra web).
      "El percentatge sobre la part que superi els 250 € pot arribar al 45 % si has fet donacions a la mateixa entitat els dos exercicis anteriors i has mantingut o augmentat l’import cada any.",
    ],
    empresas: [
      "40 % de deducció en l’impost sobre societats.",
      "La deducció pot arribar al 50 % si l’empresa ha fet donacions a la mateixa entitat els dos exercicis anteriors i ha mantingut o augmentat l’import cada any.",
    ],
    nota: "Aquesta informació general es basa en la Llei 49/2002. La deducció depèn dels requisits i límits de la llei i del règim fiscal aplicable. Abans de donar, consulta amb la Fundació si l’aportació dona dret a deducció i com obtenir el certificat. Confirma el teu cas amb un assessor fiscal.",
  },
  faq: [
    {
      pregunta: "És segur donar en línia?",
      respuesta:
        "Aquest web no processa pagaments ni demana dades de la targeta. Abans d’enviar l’aportació des del banc, contacta amb la Fundació per confirmar el destinatari i comprovar les dades.",
    },
    {
      pregunta: 'Puc canviar la meva donació mensual?',
      respuesta: "El web no gestiona cobraments mensuals ni ofereix comptes personals. Cada vegada que dones per Bizum, tries l’import des de l’aplicació del banc.",
    },
    {
      pregunta: 'Com puc obtenir un justificant?',
      respuesta: "Escriu-nos per saber com obtenir el justificant i, si et correspon, el certificat fiscal. El web no els emet automàticament.",
    },
    {
      pregunta: 'Com puc donar?',
      respuesta:
        'Pots donar per Bizum. Aquest web no permet pagar amb targeta.',
    },
  ],
}
