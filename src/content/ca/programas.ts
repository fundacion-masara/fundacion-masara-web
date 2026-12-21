// Versión en catalán de ../programas.ts: mantener la misma forma.
import type * as es from '../programas'
import type { Programa } from '../programas'

export type { Programa } from '../programas'

export const introProgramas: typeof es.introProgramas = {
  titulo: 'Programes',
  subtitulo: "T’interessa un taller? Explora els programes i escriu-nos per saber on es fan i com participar-hi.",
  tituloDetalle: 'Programes de la Fundació Masara',
  subtituloDetalle: "Així preparem les activitats amb cada grup i cada entitat.",
  parrafos: [
    'Una escola pot voler treballar la convivència a classe. Una associació pot necessitar suport per ensenyar a fer servir el mòbil. El primer pas és escoltar què vol aconseguir el grup.',
    "Aprendre és més fàcil quan hi ha confiança. Hi ha temps per preguntar. Podem equivocar-nos i tornar-ho a provar. Tothom té alguna cosa per ensenyar.",
    "Acordem amb l’entitat què treballarem. Durant les sessions observem què funciona i adaptem les activitats. Cada grup marca el seu ritme.",
  ],
  // En la web antigua decía "cinco pilares" pero solo listaba cuatro.
  pilaresTitulo: 'Els nostres programes es basen en quatre pilars fonamentals:',
  pilares: [
    { nombre: 'Creativitat', texto: 'Provar maneres diferents de resoldre una tasca' },
    { nombre: 'Sostenibilitat', texto: 'Aprofitar els materials i donar-los nous usos' },
    { nombre: 'Comunitat', texto: 'Compartir coneixements i demanar ajuda' },
    { nombre: 'Benestar', texto: 'Poder expressar-se i sentir que t’escolten' },
  ],
  crecimiento: {
    titulo: 'Tens una proposta?',
    texto:
      "Si busques un taller per al teu grup, digues-nos on sou, qui hi participaria i què us agradaria aprendre. Així podrem valorar plegats com organitzar-lo.",
  },
}

const todosLosProgramas: Programa[] = [
  {
    slug: 'escuela-de-oficios-creativos',
    noticia: 'cuando-un-hombre-cose',
    numero: '01',
    nombre: 'Escuela de Oficios Creativos',
    etiquetas: 'Costura · Artesania · Formació laboral',
    resumen:
      "Aprèn a treballar amb teles, fusta i altres materials. A l’Escola combinem costura, artesania i fusteria creativa amb la pràctica d’un ofici en grup.",
    imagen: '/img/programas/escuela-oficios-taller.jpg',
    imagenAlt: 'Participants asseguts al voltant de taules durant una sessió formativa amb una ponent i una pantalla.',
    detalle:
      "Fer una peça de roba implica triar el teixit, prendre mides, tallar i cosir. A cada pas hi ha temps per practicar i resoldre dubtes amb el grup. Aquestes habilitats també poden servir a qui vol continuar formant-se o buscar feina al sector tèxtil.",
    imagenDetalle: '/img/programas/detalle-escuela-oficios.jpg',
    puntos: [
      'Ús d’eines',
      'Disseny i confecció',
      'Acompanyament emocional',
      'Treball en equip',
      'Reutilització de materials',
      'Autonomia al taller',
    ],
    insignia: {
      nombre: 'Tejiendo Futuros',
      texto:
        "Tejiendo Futuros aplega els projectes de costura i artesania de l’Escola. Cada grup treballa amb un propòsit diferent.",
      derivados: [
        { nombre: 'Tejiendo Lazos', texto: 'Les participants es coneixen mentre cusen i comparteixen tècniques i històries.' },
        { nombre: 'Costura Terapéutica', texto: "La costura ofereix una estona per concentrar-se, expressar emocions i compartir experiències al ritme de cadascú." },
        { nombre: 'Chaqueta Trofeo', texto: "Cada participant crea una peça de roba que representa una fita personal." },
        { nombre: 'Formació en Costura', texto: "Pràctica de costura, disseny i confecció per a qui vol treballar al sector tèxtil." },
      ],
    },
  },
  {
    slug: 'aula-masara',
    numero: '02',
    nombre: 'Aula Masara',
    etiquetas: 'Educació · Formació · Desenvolupament personal',
    resumen:
      "Organitzem cursos per a totes les edats. Amb cada entitat triem els temes, des de la seguretat a internet fins a la cerca de feina.",
    imagen: '/img/programas/aula-masara.jpg',
    detalle:
      "La formació sol durar un o dos anys. Acordem els objectius amb l’entitat, organitzem les sessions i revisem els resultats. Per exemple, amb la gent gran de LaFACT (Zona60) treballem l’ús segur de la tecnologia. També col·laborem amb Unió Segones Oportunitats.",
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
      "A Red Karuna, cada participant pot parlar amb una persona mentora sobre els seus interessos i explorar opcions de formació.",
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
    slug: 'crear-para-expresarse',
    numero: '04',
    nombre: 'Crear para Expresarse',
    etiquetas: 'Art · Emocions · Suport mutu',
    resumen:
      "Tallers d’art per expressar allò que de vegades costa dir amb paraules. Cadascú tria què vol crear i què vol compartir.",
    imagen: '/img/programas/crear-para-sanar.png',
    detalle:
      "Un dibuix, una imatge o un text poden ser el punt de partida per parlar d’una pèrdua o del que significa començar de nou en un altre país. L’equip proposa activitats i acompanya el grup. També hi pots participar sense explicar la teva història.",
    imagenDetalle: '/img/programas/detalle-crear-para-sanar.png',
    puntos: [
      'Creació artística',
      'Espais de dol i acompanyament',
      'Escolta en grup',
      'Expressió emocional',
      'Decisions personals',
      'Suport entre participants',
    ],
  },
  {
    slug: 'territorio-creativo',
    numero: '05',
    nombre: 'Territorio Creativo',
    etiquetas: 'Escoles · Barris · Cultura',
    resumen:
      "Escoles, associacions i ajuntaments ens proposen un tema que importa al barri. El treballem plegats a través de l’art.",
    imagen: '/img/programas/territorio-creativo.png',
    detalle:
      "Una obra col·lectiva permet que moltes persones hi aportin alguna cosa pròpia. A l’Escola Peter Pan, per exemple, 192 alumnes van participar en una jornada d’art tèxtil. Adaptem l’activitat a l’espai, al temps disponible i a les edats del grup.",
    imagenDetalle: '/img/programas/detalle-territorio-creativo.png',
    puntos: [
      'Tallers creatius comunitaris',
      'Sensibilització social',
      'Intervencions creatives',
      'Projectes culturals',
      'Educació participativa',
      'Treball en equip',
    ],
  },
  {
    slug: 'masara-lab',
    numero: '06',
    nombre: 'Masara Lab',
    etiquetas: 'Entitats · Projectes · Formació',
    resumen:
      "Ajudem ONG, empreses i administracions públiques a dissenyar projectes socials i a formar els seus equips.",
    imagen: '/img/programas/masara-lab.png',
    detalle:
      "Si la teva organització vol engegar un projecte, comencem per concretar a qui s’adreça i quina necessitat aborda. Després acordem les activitats, el paper de cada equip i com sabrem si el projecte ha estat útil.",
    imagenDetalle: '/img/programas/detalle-masara-lab.png',
    puntos: [
      'Coproducció de programes',
      'Eines per als equips',
      'Formació professional',
      'Disseny de projectes sostenibles',
      'Programes culturals',
      'Avaluació de resultats',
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
