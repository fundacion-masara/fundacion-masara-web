// Versión en catalán de ../inicio.ts: mantener la misma forma.
import type * as es from '../inicio'

export const inicio: typeof es.inicio = {
  hero: {
    // El titular largo se partió en dos: titular y frase (rediseño Hallmark, diciembre 2026).
    titulo: 'Eduquem, creem i acompanyem.',
    frase: 'Per reduir desigualtats, fomentar l\'autonomia i teixir comunitat.',
    texto:
      'Al costat de dones, nenes, nens, joves i persones grans que afronten desigualtats, impulsem oportunitats d\'aprenentatge, autonomia i participació comunitària.',
    imagen: '/img/programas/escuela-oficios-taller.jpg',
    nota: 'Una sessió de la Escuela de Oficios Creativos',
    alt: 'Una educadora fa una sessió amb un grup de persones grans assegudes al voltant d\'una taula en forma de U',
  },
  quienes: {
    // Antes era una imagen con el texto escrito a mano; ahora es un título de verdad.
    titulo: 'L\'art de transformar vides',
    // El rótulo escrito a mano de la Fundación (el texto de arriba es su versión para lectores de pantalla).
    rotulo: '/img/inicio/foto-quienes.png',
    parrafos: [
      'Som una fundació social nascuda a Barcelona dedicada a impulsar processos de transformació social conscient. Treballem amb dones, infància i joves en situació de vulnerabilitat a través de programes que integren educació, creativitat i acompanyament terapèutic com a eines reals de canvi personal i comunitari.',
      'Creiem que la dignitat humana es reforça quan les persones troben espais segurs per expressar-se, crear, aprendre i reconstruir el seu propi camí. Per això combinem el treball directe amb comunitats i la col·laboració amb entitats per generar un impacte profund, sostenible i humà.',
    ],
    cita: 'Cuidar és la nostra manera de transformar',
  },
  modeloDual: {
    titulo: 'Model Dual d\'Impacte',
    subtitulo: 'Dues línies complementàries que maximitzen el nostre impacte transformador',
    lineas: [
      {
        titulo: 'Col·laboració amb Entitats',
        parrafos: [
          'Enfortim l\'ecosistema social mitjançant aliances estratègiques amb organitzacions, entitats i administracions.',
          'Co-creem projectes propis o dissenyats a mida, desenvolupats des de la nostra metodologia pròpia i adaptats a cada context i comunitat.',
        ],
        cita: 'En col·laborar conjuntament en projectes i metodologies, no només potenciem les capacitats internes de les organitzacions, sinó que amplifiquem l\'impacte positiu en les persones i comunitats a les quals serveixen.',
        puntos: [
          'Aliances estratègiques amb entitats socials',
          'Projectes propis i dissenyats a mida',
          'Metodologia pròpia i treball col·laboratiu',
          'Amplificació de l\'impacte comunitari',
        ],
      },
      {
        titulo: 'Treball amb la Comunitat',
        parrafos: [
          'Desenvolupem projectes d\'intervenció directa en totes les etapes vitals: infància, joventut, adultesa i maduresa. Amb un focus especial en dones en situació de vulnerabilitat.',
        ],
        cita: 'Els nostres programes integren educació, creativitat, art i acompanyament emocional per fomentar la consciència individual i col·lectiva, el desenvolupament personal i la transformació social.',
        puntos: [
          'Intervenció en totes les etapes vitals',
          'Focus especial en dones vulnerables',
          'Processos artístics i educació emocional',
          'Desenvolupament personal i comunitari',
        ],
      },
    ],
  },
  innovacion: {
    titulo: 'Innovació social a través de l\'art i la consciència',
    texto:
      'Som una entitat referent en innovació social i educativa que impulsa processos d\'inclusió, benestar i empoderament a través de processos artístics, creativitat i educació emocional.',
    ejes: [
      { nombre: 'Art', texto: 'Eina de transformació social', foto: '/img/programas/crear-para-sanar.png', encuadre: '45% 60%', alt: 'Una persona escriu en un quadern durant un taller' },
      { nombre: 'Consciència', texto: 'Consciència individual i col·lectiva', foto: '/img/programas/territorio-creativo.png', encuadre: '45% 50%', alt: 'Una mà recolzada a l’espatlla d’una altra persona, en gest de suport' },
      { nombre: 'Regeneració', texto: 'Economia regenerativa i activisme conscient', foto: '/img/programas/masara-lab.png', encuadre: '20% 100%', alt: 'Un grup de persones grans assegudes al voltant d’una taula mira una pantalla' },
    ],
  },
  seParte: {
    titulo: 'Sigues part del canvi',
    subtitulo: 'Descobreix com pots sumar-te a la nostra causa i forma part de la nostra comunitat.',
    opciones: [
      { titulo: 'Entitat', texto: 'Col·labora amb nosaltres des de la teva organització social o cultural.', href: '/colabora#entidad' },
      { titulo: 'Empresa', texto: 'Responsabilitat social corporativa amb impacte real i mesurable.', href: '/colabora#empresas' },
      { titulo: 'Centre educatiu', texto: 'Programes educatius transformadors per a la teva escola o institut.', href: '/colabora#centro-educativo' },
      { titulo: 'Voluntariat', texto: 'Aporta el teu temps, talent i cor a la nostra comunitat.', href: '/colabora#voluntariado' },
    ],
  },
  apoya: {
    titulo: 'Uneix-te a la nostra missió',
    subtitulo: 'La teva donació és un acte d\'amor que transforma vides.',
  },
}
