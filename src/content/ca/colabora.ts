// Versión en catalán de ../colabora.ts: mantener la misma forma.
import type * as es from '../colabora'

export const colabora: typeof es.colabora = {
  titulo: 'Com col·laborar-hi',
  // Rediseño (diciembre 2026): fotos reales de la Fundación en lugar de las de banco de imágenes.
  imagen: '/img/programas/territorio-creativo.png',
  alt: "Una persona posa la mà sobre l'espatlla d'una altra, en senyal d'acompanyament",
  pestanas: [
    { id: 'voluntariado', texto: 'Voluntariat' },
    { id: 'empresas', texto: 'Empreses' },
    { id: 'centro-educativo', texto: 'Centres educatius' },
    { id: 'entidad', texto: 'Entitats socials' },
  ],
  voluntariado: {
    titulo: 'T’interessa el voluntariat?',
    texto:
      'Pots participar en activitats i esdeveniments o col·laborar des de casa. Explica’ns què t’agradaria fer i de quant temps disposes.',
    modalidades: [
      { titulo: 'Voluntariat presencial', texto: "Pots participar amb l’equip en activitats i esdeveniments solidaris." },
      { titulo: 'Voluntariat puntual', texto: "Pots col·laborar en una activitat concreta sense assumir un compromís continuat." },
    ],
  },
  empresas: {
    titulo: 'Com pot col·laborar la teva empresa',
    texto:
      'Hi ha diverses maneres de participar-hi. Podeu patrocinar un projecte, aportar béns o serveis o col·laborar a través del vostre programa de responsabilitat social empresarial.',
    modalidades: [
      { titulo: 'Patrocini', texto: "Podeu vincular el nom de l’empresa a un dels nostres projectes." },
      { titulo: 'Donació en espècie', texto: 'Els tallers necessiten materials, equips i serveis que la vostra empresa pot aportar.' },
      { titulo: 'Responsabilitat social empresarial', texto: 'Podeu incloure la col·laboració amb Masara en el vostre programa de responsabilitat social.' },
    ],
  },
  // Confirmado por la Fundación (17/12/2026): testimonios reales y con permiso.
  testimonios: {
    titulo: 'Experiències de col·laboració',
    lista: [
      {
        texto:
          "Col·laborar amb aquesta organització ha transformat la manera com la nostra empresa entén l'impacte social. Els seus projectes són inspiradors i mesurables.",
        nombre: 'María García',
        rol: 'Directora de RSE, TechCorp España',
      },
      {
        texto:
          "La professionalitat i la dedicació de l'equip és excepcional. Hem vist resultats reals a les comunitats on treballem junts.",
        nombre: 'Carlos López',
        rol: 'CEO, Fundación Sostenible',
      },
    ],
  },
  centroEducativo: {
    titulo: 'Col·laboració amb centres educatius',
    texto:
      "Si formes part d’una escola, un institut o una universitat, podem treballar plegats en propostes adaptades al vostre alumnat.",
    puntos: [
      'Projectes educatius per a cada etapa',
      "Campanyes de sensibilització a l’aula",
      'Activitats solidàries i voluntariat de l’alumnat',
    ],
    imagen: '/img/programas/aula-masara.jpg',
    nota: 'Classe de costura a Aula Masara',
    alt: "Un alumne d'esquena cus en un aula taller amb màquines de cosir",
  },
  entidad: {
    titulo: 'Col·laboració entre entitats',
    subtitulo: 'Què esteu treballant al vostre barri?',
    parrafos: [
      "Les associacions, ONG i fundacions que fa anys que treballeu al barri coneixeu les persones que hi viuen. Ens interessa saber què feu i on podria encaixar la nostra experiència.",
      "Si treballeu des de l’art, l’educació i l’acompanyament, ens agradaria conèixer la vostra proposta i pensar plegats com dur-la a terme.",
    ],
  },
  fiscal: {
    titulo: 'Puc deduir-me la donació?',
    texto:
      'Pots consultar amb la Fundació si la teva aportació dona dret a una deducció i quina documentació necessites segons la teva situació fiscal.',
    puntos: [
      'Requisits per aplicar la deducció',
      'Com demanar el certificat de donació',
      "Informació sobre l’ús dels fons",
    ],
    imagen: '/img/actualidad/beneficios-fiscales.jpg',
    nota: 'Bosses de tela de Masara',
    alt: "Bosses de tela estampada amb l'etiqueta de Masara",
  },
}
