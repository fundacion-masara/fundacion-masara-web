// Versión en catalán de ../donaciones.ts: mantener la misma forma.
import type * as es from '../donaciones'

export const donaciones: typeof es.donaciones = {
  titulo: ['Dona oportunitats,', 'dona dignitat,', 'dona vida.'],
  subtitulo: 'La teva ajuda no només sosté projectes. Sosté Vides.',
  imagen: '/img/donar/hero.jpg',
  bizum: {
    titulo: 'Dona per Bizum',
    texto: 'Dona des del teu mòbil al número de Bizum de la Fundació.',
    qr: '/img/donar/qr-bizum.png',
    ventajas: "Fes l'operació des de la teva aplicació bancària i comprova el destinatari abans de confirmar.",
    consejo:
      "Si vols justificant de la teva donació, escriu a la Fundació després d'enviar-la.",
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
    titulo: 'Donar té avantatges fiscals',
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
      pregunta: "És segur donar en línia?",
      respuesta:
        "Aquesta web no processa pagaments ni sol·licita dades de targeta. Contacta amb la Fundació per confirmar el destinatari i les dades abans de fer una aportació des del teu banc.",
    },
    {
      pregunta: 'Puc canviar la meva donació mensual?',
      respuesta: "La web no disposa de compte d'usuari ni gestiona cobraments mensuals. Cada donació per Bizum es fa des de la teva aplicació del banc.",
      sinBizum: "La web no disposa de compte d'usuari ni gestiona cobraments mensuals.",
    },
    {
      pregunta: 'Rebré un rebut?',
      respuesta: "Escriu a la Fundació per consultar com obtenir el justificant i, si escau, el certificat fiscal. Aquesta web no els emet automàticament.",
    },
    {
      pregunta: 'Quins mètodes de pagament accepten?',
      respuesta:
        'Pots donar per Bizum. Aquesta web no permet pagar amb targeta.',
      sinBizum: 'Les donacions des del web estaran disponibles aviat. Mentrestant, escriu-nos a info@fundacionmasara.org.',
    },
  ],
}
