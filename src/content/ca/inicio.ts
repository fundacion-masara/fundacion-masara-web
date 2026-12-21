// Versión en catalán de ../inicio.ts: mantener la misma forma.
import type * as es from '../inicio'

export const inicio: typeof es.inicio = {
  hero: {
    // El titular largo se partió en dos: titular y frase (rediseño Hallmark, diciembre 2026).
    titulo: 'Eduquem, creem i acompanyem.',
    frase: 'Als nostres tallers pots aprendre a cosir, crear amb altres persones o guanyar confiança a l’hora de fer servir el mòbil.',
    texto:
      'Volem que tothom pugui aprendre coses noves, a qualsevol edat.',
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
      'Som una fundació social nascuda a Barcelona. Treballem amb escoles i entitats del barri per apropar la formació a qui té més dificultats per accedir-hi.',
      'En un mateix taller, una persona pot estar fent la primera puntada i una altra ensenyant un truc que va aprendre a casa. Totes dues hi tenen molt a aportar.',
    ],
    cita: 'Aquí també aprenem de tu.',
  },
  modeloDual: {
    titulo: 'Com treballem',
    subtitulo: 'Escoltem les persones que hi participaran i preparem cada taller amb les organitzacions que coneixen el grup.',
    lineas: [
      {
        titulo: 'Amb ONG i institucions',
        parrafos: [
          'Partim del que ja ha fet l’entitat i del que sap del grup.',
          'Acordem plegats què aprendrem, com organitzarem les sessions i quins resultats revisarem.',
        ],
        cita: 'Cada projecte comença amb una conversa.',
        puntos: [
          'Coneixem el grup',
          'Acordem objectius',
          'Preparem les sessions',
          'Revisem els resultats',
        ],
      },
      {
        titulo: 'Als tallers',
        parrafos: [
          'Als tallers hi ha persones de diferents edats i experiències. Adaptem les activitats perquè cadascú pugui seguir-les al seu ritme.',
        ],
        cita: 'Compartir el que saps és una altra manera d’aprendre.',
        puntos: [
          'Partim del que ja saps',
          'Practiquem pas a pas',
          'Resolem dubtes en grup',
          'Respectem el teu ritme',
        ],
      },
    ],
  },
  innovacion: {
    titulo: 'Què fem als tallers',
    texto:
      'De vegades comencem amb un retall de roba. D’altres, amb una pregunta sobre com protegir les dades del mòbil. El que aprenem en grup també ens serveix fora de l’aula.',
    ejes: [
      { nombre: 'Art', texto: 'Expressar una idea amb imatges i materials', foto: '/img/programas/crear-para-sanar.png', encuadre: '45% 60%', alt: 'Una persona escriu en un quadern durant un taller' },
      { nombre: 'Suport mutu', texto: 'Demanar ajuda i compartir el que saps', foto: '/img/programas/territorio-creativo.png', encuadre: '45% 50%', alt: 'Una mà recolzada a l’espatlla d’una altra persona, en gest de suport' },
      { nombre: 'Tecnologia', texto: 'Fer servir el mòbil amb seguretat', foto: '/img/programas/masara-lab.png', encuadre: '20% 100%', alt: 'Un grup de persones grans assegudes al voltant d’una taula mira una pantalla' },
    ],
  },
  seParte: {
    titulo: 'Com hi vols participar?',
    subtitulo: 'Pots fer voluntariat o proposar una activitat des de la teva organització.',
    opciones: [
      { titulo: 'Entitat', texto: 'Explica’ns què necessita el grup amb qui treballes.', href: '/colabora#entidad' },
      { titulo: 'Empresa', texto: 'Patrocina un projecte o aporta materials per als tallers.', href: '/colabora#empresas' },
      { titulo: 'Centre educatiu', texto: 'Prepara amb nosaltres una activitat per a la teva classe.', href: '/colabora#centro-educativo' },
      { titulo: 'Voluntariat', texto: 'Comparteix el que saps o ajuda a preparar una activitat.', href: '/colabora#voluntariado' },
    ],
  },
  apoya: {
    titulo: 'Dona suport als tallers',
    subtitulo: 'La teva aportació ens ajuda a donar continuïtat als projectes.',
  },
}
