// Versión en catalán de ../programas.ts: mantener la misma forma.
import type * as es from '../programas'
import type { Programa } from '../programas'

export type { Programa } from '../programas'

export const introProgramas: typeof es.introProgramas = {
  titulo: 'Programes',
  subtitulo: "Transformem vides a través de la creativitat, el vincle humà i l'acció social.",
  tituloDetalle: 'Programes de la Fundació Masara',
  subtituloDetalle: "On la creativitat, els oficis i l'acció social generen una transformació real",
  parrafos: [
    'La Fundació Masara impulsa programes socials, educatius i creatius dirigits a persones i col·lectius en situació de vulnerabilitat, integrant formació tècnica, acompanyament psicosocial, creativitat i desenvolupament comunitari.',
    "Creiem que els oficis no són només tècniques, sinó camins cap a l'autonomia, la dignitat i la transformació personal. L'art no és un luxe, és una necessitat. L'educació és el camí cap a la llibertat. La comunitat és el cor de tot canvi real.",
    "A la Fundació Masara integrem formació tècnica rigorosa amb processos creatius, acompanyament emocional i desenvolupament comunitari. Cada taller, cada projecte, cada trobada és un espai on les mans creen, el cor sana i la comunitat s'enforteix.",
  ],
  // En la web antigua decía "cinco pilares" pero solo listaba cuatro.
  pilaresTitulo: 'Els nostres programes es basen en quatre pilars fonamentals:',
  pilares: [
    { nombre: 'Creativitat Aplicada', texto: 'La creativitat com a eina de transformació social i personal' },
    { nombre: 'Sostenibilitat', texto: 'Projectes que generen un impacte durador i una transformació real' },
    { nombre: 'Comunitat', texto: 'El poder dels vincles humans i el suport mutu' },
    { nombre: 'Benestar Integral', texto: 'Formació tècnica, emocional i social integrada' },
  ],
  crecimiento: {
    titulo: 'Estem en constant creixement',
    texto:
      "Properament ampliarem la nostra oferta de programes. Si tens una proposta o vols cocrear amb nosaltres, estarem encantats d'escoltar-te. Creiem en el poder de la col·laboració i la cocreació per generar un impacte social real.",
  },
}

const todosLosProgramas: Programa[] = [
  {
    slug: 'escuela-de-oficios-creativos',
    noticia: 'cuando-un-hombre-cose',
    numero: '01',
    nombre: 'Escuela de Oficios Creativos',
    etiquetas: 'Inclusió · Autoestima · Oportunitats sociolaborals',
    resumen:
      "Els oficis —costura, tèxtil, artesania, fusteria creativa— com a eines d'inclusió, autoestima i oportunitats sociolaborals. El programa principal és Tejiendo Futuros, del qual neixen projectes derivats: Tejiendo Lazos, Costura Terapéutica, Chaqueta Trofeo i Formació en Costura.",
    imagen: '/img/programas/escuela-oficios-taller.jpg',
    imagenAlt: 'Participants asseguts al voltant de taules durant una sessió formativa amb una ponent i una pantalla.',
    detalle:
      "La Escuela de Oficios Creativos és el cor de la nostra proposta formativa. Creiem que els oficis no són només tècniques, sinó camins cap a l'autonomia, la dignitat i la transformació personal. Integrem formació tècnica rigorosa amb processos creatius, acompanyament emocional i desenvolupament comunitari. Cada taller és un espai on les mans creen, el cor sana i la comunitat s'enforteix.",
    imagenDetalle: '/img/programas/detalle-escuela-oficios.jpg',
    puntos: [
      'Formació tècnica rigorosa',
      'Processos creatius transformadors',
      'Acompanyament emocional',
      'Desenvolupament comunitari',
      'Sostenibilitat i benestar',
      'Inclusió social real',
    ],
    insignia: {
      nombre: 'Tejiendo Futuros',
      texto:
        "Tejiendo Futuros és el programa estrella de la Escuela de Oficios Creativos. A través de la costura, el tèxtil i l'artesania, generem processos de transformació personal i comunitària profunds.",
      derivados: [
        { nombre: 'Tejiendo Lazos', texto: 'Programa de connexió comunitària on la costura és el fil que uneix històries, persones i esperances.' },
        { nombre: 'Costura Terapéutica', texto: "Processos creatius terapèutics on l'agulla es converteix en una eina de sanació emocional." },
        { nombre: 'Chaqueta Trofeo', texto: "Projecte de reconeixement i celebració d'assoliments personals a través de peces úniques i significatives." },
        { nombre: 'Formació en Costura', texto: "Formació tècnica integral en costura, disseny i producció tèxtil per a l'autonomia laboral." },
      ],
    },
  },
  {
    slug: 'aula-masara',
    numero: '02',
    nombre: 'Aula Masara',
    etiquetas: 'Educació · Formació · Desenvolupament personal',
    resumen:
      "Dissenyem i implementem programes formatius per a la infància, la joventut, les persones adultes i les persones grans. Adaptem cada proposta als objectius de l'entitat i al grup participant.",
    imagen: '/img/programas/aula-masara.jpg',
    detalle:
      "Dissenyem i implementem programes formatius per a la infància, la joventut, les persones adultes i les persones grans. Cada proposta s'adapta al grup i als objectius de l'entitat: definim l'itinerari, coordinem l'equip, impartim les sessions i avaluem els resultats i l'impacte. Treballem habitualment en programes anuals o biennals. Combinem aprenentatge pràctic, metodologies participatives i atenció als diferents ritmes per enfortir capacitats, autonomia i benestar. Entre les entitats amb què treballem hi ha LaFACT (Zona60) i Unió Segona Oportunitat.",
    imagenDetalle: '/img/programas/detalle-aula-masara.jpg',
    puntos: [
      'Competències digitals',
      'Benestar i creixement personal',
      'Meditació i ioga',
      'Habilitats transversals i orientació sociolaboral',
    ],
  },
  {
    slug: 'red-karuna',
    // Oculto a petición de la Fundación (16/12/2026) hasta que avisen. Para mostrarlo, quitar esta línea.
    publicado: false,
    numero: '03',
    nombre: 'Red Karuna – Mentoria Social',
    etiquetas: 'Mentoria · Comunitat · Vincles humans',
    resumen:
      "Una xarxa de mentoria on persones voluntàries, professionals, empreses i comunitat acompanyen persones en situació de vulnerabilitat. El focus està en el vincle humà, l'escolta activa, l'autonomia i la creació d'oportunitats reals.",
    imagen: '/img/programas/red-karuna.jpg',
    detalle:
      "Red Karuna és la nostra xarxa de suport i acompanyament. Karuna significa compassió en sànscrit, i això és el que ens mou: acompanyar amb el cor. Creiem en el poder dels vincles humans, l'escolta profunda i el suport mutu. A través de la mentoria, l'orientació i l'acompanyament emocional, enfortim l'autonomia i el benestar de les persones.",
    imagenDetalle: '/img/programas/detalle-red-karuna.png',
    puntos: [
      'Mentoria personalitzada',
      'Acompanyament emocional',
      'Xarxa de suport comunitària',
      'Habilitats socials',
      'Orientació formativa',
      'Autonomia i empoderament',
    ],
  },
  {
    slug: 'crear-para-sanar',
    numero: '04',
    nombre: 'Crear para Sanar',
    etiquetas: 'Art · Expressió emocional · Reconstrucció personal',
    resumen:
      "Un programa sensible i profund, dirigit a persones que han viscut vulnerabilitat emocional, social o migratòria. A través de l'art i l'expressió emocional, acompanyem processos de reconstrucció personal.",
    imagen: '/img/programas/crear-para-sanar.png',
    detalle:
      "Crear para Sanar és el nostre programa d'art terapèutic. Creiem en el poder transformador de la creativitat. A través de processos artístics, espais de dol, acompanyament emocional i expressió creativa, facilitem la reconstrucció personal i comunitària. L'art no és un luxe, és una necessitat.",
    imagenDetalle: '/img/programas/detalle-crear-para-sanar.png',
    puntos: [
      'Processos creatius terapèutics',
      'Espais de dol i acompanyament',
      'Art i resiliència comunitària',
      'Expressió emocional',
      'Reconstrucció personal',
      'Sanació col·lectiva',
    ],
  },
  {
    slug: 'territorio-creativo',
    numero: '05',
    nombre: 'Territorio Creativo',
    etiquetas: 'Educació social · Comunitat · Cultura amb impacte',
    resumen:
      "Educació, consciència social i comunitat. Tallers de sensibilització, intervencions creatives i projectes culturals amb impacte social, en col·laboració amb escoles, entitats, administracions i ciutadania.",
    imagen: '/img/programas/territorio-creativo.png',
    detalle:
      "Territorio Creativo és el nostre programa d'intervenció cultural i educativa. Creiem que la creativitat és un dret i una eina de transformació social. A través de tallers, intervencions creatives, projectes culturals i sensibilització comunitària, generem espais on l'educació i la cultura es troben amb l'acció social.",
    imagenDetalle: '/img/programas/detalle-territorio-creativo.png',
    puntos: [
      'Tallers creatius comunitaris',
      'Sensibilització social',
      'Intervencions creatives',
      'Projectes culturals',
      'Educació participativa',
      'Impacte col·lectiu',
    ],
  },
  {
    slug: 'masara-lab',
    numero: '06',
    nombre: 'Masara Lab',
    etiquetas: 'Col·laboració institucional · Metodologia · Innovació social',
    resumen:
      "L'espai més institucional i professional de la Fundació. Aquí col·laborem amb entitats, empreses i administracions per dissenyar projectes socials, formar equips i transferir la nostra metodologia d'impacte.",
    imagen: '/img/programas/masara-lab.png',
    detalle:
      "Masara Lab és el nostre espai d'innovació i col·laboració. Aquí cocreem solucions socials amb entitats, administracions i empreses. Creiem en la força de la col·laboració estratègica, la transferència metodològica i el disseny de projectes sostenibles. Masara Lab és on la innovació social es fa realitat.",
    imagenDetalle: '/img/programas/detalle-masara-lab.png',
    puntos: [
      'Coproducció de programes',
      'Transferència metodològica',
      'Formació professional',
      'Disseny de projectes sostenibles',
      'Programes culturals',
      'Col·laboració estratègica',
    ],
  },
]

// Solo los visibles, numerados seguidos aunque haya alguno oculto.
export const programas: Programa[] = todosLosProgramas
  .filter((p) => p.publicado !== false)
  .map((p, i) => ({ ...p, numero: String(i + 1).padStart(2, '0') }))

export function programaPorSlug(slug: string) {
  return programas.find((p) => p.slug === slug)
}
