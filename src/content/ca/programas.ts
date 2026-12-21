// Versión en catalán de ../programas.ts: mantener la misma forma.
import type * as es from '../programas'
import type { Programa } from '../programas'

export type { Programa } from '../programas'

export const introProgramas: typeof es.introProgramas = {
  titulo: 'Programes',
  subtitulo: "Als tallers aprenem practicant i compartint el que sap cadascú.",
  tituloDetalle: 'Programes de la Fundació Masara',
  subtituloDetalle: "Oficis, creativitat i acció social",
  parrafos: [
    'A Masara treballem amb persones que afronten desigualtats. Els programes combinen formació tècnica, creativitat, acompanyament psicosocial i treball comunitari.',
    "Aprendre un ofici pot donar autonomia. L’art ens permet expressar-nos. L’educació ens ajuda a decidir amb més llibertat. En grup aprenem els uns dels altres.",
    "Als tallers practiquem les tècniques d’un ofici i donem forma a idees pròpies. L’equip està pendent de com se sent cadascú mentre aprèn.",
  ],
  // En la web antigua decía "cinco pilares" pero solo listaba cuatro.
  pilaresTitulo: 'Quatre principis que guien els programes',
  pilares: [
    { nombre: 'Creativitat aplicada', texto: 'Provar idees pròpies per afrontar reptes personals i compartits.' },
    { nombre: 'Sostenibilitat', texto: 'Dissenyar projectes perquè les millores perdurin.' },
    { nombre: 'Comunitat', texto: 'Aprendre en grup i donar-nos suport.' },
    { nombre: 'Benestar integral', texto: 'Aprendre una tècnica, expressar emocions i relacionar-nos amb els altres.' },
  ],
  crecimiento: {
    titulo: 'Nous programes',
    texto:
      "Aviat ampliarem els programes. Si tens una proposta o t’agradaria dissenyar un projecte amb el nostre equip, ens agradarà escoltar-te.",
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
      "A l’Escola pots aprendre costura, tècniques tèxtils, artesania i fusteria creativa. Volem afavorir la inclusió, l’autoestima i les oportunitats laborals. Del programa principal, Tejiendo Futuros, van néixer Tejiendo Lazos, Costura Terapéutica, Chaqueta Trofeo i Formación en Costura.",
    imagen: '/img/programas/escuela-oficios-taller.jpg',
    imagenAlt: 'Participants asseguts al voltant de taules durant una sessió formativa amb una ponent i una pantalla.',
    detalle:
      "A l’Escuela de Oficios Creativos pots aprendre a fer anar una màquina de cosir, interpretar un patró i confeccionar una peça de roba. L’equip combina la formació tècnica amb l’acompanyament emocional. Hi ha espai per provar les teves idees i aprendre amb altres persones.",
    imagenDetalle: '/img/programas/detalle-escuela-oficios.jpg',
    puntos: [
      'Formació tècnica rigorosa',
      'Creació de projectes propis',
      'Acompanyament emocional',
      'Treball comunitari',
      'Sostenibilitat i benestar',
      'Inclusió social',
    ],
    insignia: {
      nombre: 'Tejiendo Futuros',
      texto:
        "Tejiendo Futuros és el programa principal de l’Escuela de Oficios Creativos. Les persones que hi participen aprenen costura, tècniques tèxtils i artesania mentre comparteixen experiències i treballen en grup.",
      derivados: [
        { nombre: 'Tejiendo Lazos', texto: 'Un espai per cosir en grup, compartir històries i conèixer altres persones del barri.' },
        { nombre: 'Costura Terapéutica', texto: "Costura amb acompanyament terapèutic per afavorir l’expressió emocional." },
        { nombre: 'Chaqueta Trofeo', texto: "Cada participant crea una peça de roba única per reconèixer i celebrar el que ha aconseguit." },
        { nombre: 'Formació en Costura', texto: "Formació en costura, disseny i producció tèxtil per guanyar autonomia a la feina." },
      ],
    },
  },
  {
    slug: 'aula-masara',
    numero: '02',
    nombre: 'Aula Masara',
    etiquetas: 'Educació · Formació · Desenvolupament personal',
    resumen:
      "Dissenyem i impartim formació per a infants, joves, persones adultes i gent gran. Adaptem cada proposta al grup i als objectius de l’entitat.",
    imagen: '/img/programas/aula-masara.jpg',
    detalle:
      "A l’Aula Masara treballem amb persones de totes les edats. Amb cada entitat decidim què aprendrà el grup i en quin ordre. Coordinem l’equip, impartim les sessions i avaluem els resultats i l’impacte. Els programes solen durar un o dos anys. Combinem pràctica i participació i respectem els ritmes d’aprenentatge per afavorir l’autonomia, el desenvolupament de capacitats i el benestar. Col·laborem, entre altres entitats, amb LaFACT (Zona60) i Unió Segona Oportunitat.",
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
      "Si passes per dificultats personals o socials, potser arran d’una experiència migratòria, a Crear para Sanar pots expressar a través de l’art el que estàs vivint.",
    imagen: '/img/programas/crear-para-sanar.png',
    detalle:
      "Crear para Sanar és el nostre programa d’art terapèutic. Oferim activitats creatives, acompanyament emocional i espais per compartir el dol. Per a nosaltres, l’art és una necessitat i una manera de tornar a connectar amb altres persones.",
    imagenDetalle: '/img/programas/detalle-crear-para-sanar.png',
    puntos: [
      'Creació amb finalitats terapèutiques',
      'Espais per compartir el dol i rebre acompanyament',
      'Art i capacitat d’afrontar dificultats en comunitat',
      'Expressió emocional',
      'Reconstrucció personal',
      'Cura i recuperació en grup',
    ],
  },
  {
    slug: 'territorio-creativo',
    numero: '05',
    nombre: 'Territorio Creativo',
    etiquetas: 'Educació social · Comunitat · Cultura amb impacte',
    resumen:
      "Organitzem tallers de sensibilització, activitats creatives i projectes culturals amb escoles, entitats, administracions i veïnat.",
    imagen: '/img/programas/territorio-creativo.png',
    detalle:
      "A Territorio Creativo defensem el dret a crear. En una jornada d’art tèxtil, per exemple, l’alumnat pot treballar un tema com la pau mentre elabora una peça en grup. Així abordem qüestions socials amb escoles, entitats, administracions i veïnat.",
    imagenDetalle: '/img/programas/detalle-territorio-creativo.png',
    puntos: [
      'Tallers de creació en comunitat',
      'Sensibilització social',
      'Intervencions creatives',
      'Projectes culturals',
      'Aprenentatge participatiu',
      'Canvis a la comunitat',
    ],
  },
  {
    slug: 'masara-lab',
    numero: '06',
    nombre: 'Masara Lab',
    etiquetas: 'Col·laboració institucional · Metodologia · Innovació social',
    resumen:
      "A Masara Lab dissenyem projectes socials amb entitats, empreses i administracions. Formem els equips i compartim la nostra metodologia de treball.",
    imagen: '/img/programas/masara-lab.png',
    detalle:
      "Si treballes en un ajuntament, una entitat o una empresa, podem dissenyar plegats un projecte social. A Masara Lab compartim la metodologia amb els equips i estudiem com adaptar-la a la seva feina i donar continuïtat al projecte.",
    imagenDetalle: '/img/programas/detalle-masara-lab.png',
    puntos: [
      'Disseny i desenvolupament conjunt de programes',
      'Aplicació de la metodologia en altres equips',
      'Formació professional',
      'Disseny de projectes sostenibles',
      'Programes culturals',
      'Aliances entre organitzacions',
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
