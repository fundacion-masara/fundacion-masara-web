// Versión en catalán de ../inicio.ts: mantener la misma forma.
import type * as es from '../inicio'

export const inicio: typeof es.inicio = {
  hero: {
    // El titular largo se partió en dos: titular y frase (rediseño Hallmark, diciembre 2026).
    titulo: 'Eduquem, creem i acompanyem.',
    frase: 'Treballem per reduir les desigualtats i perquè cadascú pugui decidir per si mateix i participar en la vida del seu entorn.',
    texto:
      'Als nostres tallers hi ha qui aprèn a cosir i qui vol fer servir el mòbil amb més seguretat. Treballem amb dones, infants, joves i persones grans que afronten desigualtats.',
    imagen: '/img/programas/escuela-oficios-taller.jpg',
    nota: 'Una sessió de la Escuela de Oficios Creativos',
    alt: 'Una educadora fa una sessió amb un grup de persones grans assegudes al voltant d\'una taula en forma de U',
  },
  quienes: {
    // Antes era una imagen con el texto escrito a mano; ahora es un título de verdad.
    titulo: 'Aprendre i crear en comunitat',
    // El rótulo escrito a mano de la Fundación (el texto de arriba es su versión para lectores de pantalla).
    rotulo: '/img/inicio/foto-quienes.png',
    parrafos: [
      'Vam néixer a Barcelona. Acompanyem dones, infants i joves en situacions de vulnerabilitat. Als nostres programes combinem educació, creativitat i acompanyament terapèutic.',
      'Per aprendre cal poder preguntar, equivocar-se i tornar-ho a provar. Treballem amb grups i entitats del barri perquè cadascú trobi un espai segur on expressar-se i decidir com continuar.',
    ],
    cita: 'Tenir cura comença per escoltar',
  },
  modeloDual: {
    titulo: 'Com treballem',
    subtitulo: 'Dissenyem projectes amb altres entitats i treballem directament amb els grups.',
    lineas: [
      {
        titulo: 'Amb les entitats',
        parrafos: [
          'Una escola, una associació o un ajuntament coneix de prop el seu entorn.',
          'De vegades partim d’un programa de Masara. D’altres, dissenyem el projecte des de l’inici amb l’entitat. En tots dos casos adaptem el mètode al grup.',
        ],
        cita: 'Compartim amb els equips maneres de treballar que poden incorporar al dia a dia.',
        puntos: [
          'Aliances amb entitats socials',
          'Programes propis i projectes a mida',
          'Una metodologia que compartim amb els equips',
          'Més oportunitats de participació al barri',
        ],
      },
      {
        titulo: 'Amb la comunitat',
        parrafos: [
          'Treballem amb persones de totes les edats, des de la infància fins a la vellesa. Parem especial atenció a les dones que afronten desigualtats.',
        ],
        cita: 'Als tallers hi ha temps per crear, parlar del que sentim i escoltar com ho viuen els altres.',
        puntos: [
          'Activitats per a totes les edats',
          'Programes per a dones que afronten desigualtats',
          'Art i educació emocional',
          'Desenvolupament personal i participació en la comunitat',
        ],
      },
    ],
  },
  innovacion: {
    titulo: 'Art i educació emocional',
    texto:
      'Un tros de roba pot servir per explicar una història. A partir del que crea cadascú, el grup troba altres maneres d’expressar el que sent i de conèixer-se.',
    ejes: [
      { nombre: 'Art', texto: 'Donar forma a una idea i compartir-la.', foto: '/img/programas/crear-para-sanar.png', encuadre: '45% 60%', alt: 'Una persona escriu en un quadern durant un taller' },
      { nombre: 'Consciència', texto: 'Reconèixer el que sentim i escoltar els altres.', foto: '/img/programas/territorio-creativo.png', encuadre: '45% 50%', alt: 'Una mà recolzada a l’espatlla d’una altra persona, en gest de suport' },
      { nombre: 'Regeneració', texto: 'Economia regenerativa i participació social conscient.', foto: '/img/programas/masara-lab.png', encuadre: '20% 100%', alt: 'Un grup de persones grans assegudes al voltant d’una taula mira una pantalla' },
    ],
  },
  seParte: {
    titulo: 'Com participar-hi',
    subtitulo: 'Pots col·laborar pel teu compte o des d’una organització.',
    opciones: [
      { titulo: 'Entitat', texto: 'Tens al cap un projecte per a la teva entitat social o cultural? El podem dissenyar plegats.', href: '/colabora#entidad' },
      { titulo: 'Empresa', texto: 'La teva empresa pot patrocinar un projecte o aportar materials i serveis.', href: '/colabora#empresas' },
      { titulo: 'Centre educatiu', texto: 'Adaptem els tallers a l’edat de l’alumnat de la teva escola o institut.', href: '/colabora#centro-educativo' },
      { titulo: 'Voluntariat', texto: 'Pots participar en activitats i esdeveniments o col·laborar des de casa.', href: '/colabora#voluntariado' },
    ],
  },
  apoya: {
    titulo: 'Dona suport als programes de Masara',
    subtitulo: 'La teva aportació ajuda a donar continuïtat als tallers i a l’acompanyament.',
  },
}
