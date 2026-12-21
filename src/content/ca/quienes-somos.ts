// Versión en catalán de ../quienes-somos.ts: mantener la misma forma.
import type * as es from '../quienes-somos'

export const quienesSomos: typeof es.quienesSomos = {
  titulo: 'Qui som',
  // Frase corta de la cabecera, sacada del texto de abajo (rediseño, diciembre 2026).
  frase: 'Som una fundació social de Barcelona. Treballem des de l’educació i l’art per entendre millor el que vivim, individualment i en grup.',
  texto:
    'Combinem educació, creativitat i art per acompanyar els canvis que cada persona i la seva comunitat volen impulsar. Treballem amb dones, infants i joves que afronten desigualtats. Als tallers poden formar-se, expressar-se i recuperar la confiança en allò que saben fer. Creiem que, al costat de les polítiques socials, importen les relacions quotidianes que respecten la dignitat de cadascú i fan que se senti part del grup.',
  // Rediseño (diciembre 2026): una foto real de un taller en lugar del carrusel de fotos de banco.
  foto: '/img/programas/detalle-crear-para-sanar.png',
  nota: 'Taller de Crear para Sanar',
  alt: 'Diverses persones treballen amb teles, patrons i papers sobre una taula de taller',
}

export const valores: typeof es.valores = [
  { nombre: 'Activisme Positiu', texto: 'Des de l’afecte i l’esperança, busquem solucions amb qui viu cada situació.' },
  { nombre: 'Creativitat', texto: 'Crear en grup ens pot ajudar a expressar el que sentim i a confiar en el nostre criteri.' },
  { nombre: 'Proximitat', texto: 'Escoltem cada persona i respectem la seva història i el seu ritme.' },
  { nombre: 'Sensibilitat', texto: 'Parem atenció al que sentim i mirem d’entendre com se senten els altres.' },
  { nombre: 'Transformació Social', texto: 'Treballem amb les comunitats perquè les millores en la vida quotidiana perdurin.' },
  { nombre: 'Consciència', texto: 'Dediquem temps a conèixer-nos, reflexionar i decidir com volem viure.' },
]

export const equipo: typeof es.equipo = [
  { nombre: 'Sara Compte Duran', cargo: 'Directora Executiva | Responsable de Projectes', foto: '/img/equipo/sara-compte-duran.jpg' },
  { nombre: 'Lina Hernández Pareja', cargo: 'Coordinadora de Projectes | Gestió Operativa', foto: '/img/equipo/lina-hernandez-pareja.jpg' },
  { nombre: 'Sonia Marín', cargo: 'Advocat [Magín Pont Abogados y Asesores Tributarios]', foto: '/img/equipo/sonia-marin.jpg' },
  { nombre: 'Carlos Eduardo Mogollón Espitia', cargo: 'Psicòleg clínic', foto: '/img/equipo/carlos-mogollon.jpg' },
  { nombre: 'Lourdes Soriano Samper', cargo: 'Psicòloga', foto: '/img/equipo/lourdes-soriano-v2.webp' },
  { nombre: 'Alba del Cid Sainz', cargo: 'Psicoteràpia EMDR i Perinatal', foto: '/img/equipo/alba-del-cid.webp' },
  { nombre: 'Roser Duran Bada', cargo: 'Facilitadora terapèutica | Grafòloga', foto: '/img/equipo/roser-duran-bada.jpg' },
  { nombre: 'Adriana Patricia Zapata Ortega', cargo: 'Formadora de processos de confecció; disseny, patronatge, tall i confecció.', foto: '/img/equipo/adriana-zapata.jpg' },
  { nombre: 'Olga Serantes Fernández', cargo: 'Docent certificada de grau C en assemblatge de materials', foto: '/img/equipo/olga-serantes.webp' },
  { nombre: 'Erola Coma', cargo: 'Dissenyadora Tèxtil i Gràfica', foto: '/img/equipo/erola-coma.jpg' },
  { nombre: 'Dina Burlis', cargo: 'Cineasta', foto: '/img/equipo/dina-burlis.webp' },
  { nombre: 'Tatiana González Martínez', cargo: 'Sociòloga i formadora en perspectiva de gènere i lideratge femení', foto: '/img/equipo/tatiana-gonzalez-martinez.webp' },
]

export const equipoPresentacion: typeof es.equipoPresentacion = {
  antetitulo: 'Equip i col·laboradors',
  titulo: 'L’equip de Masara',
  parrafos: [
    'L’equip de Masara dissenya i duu a terme els projectes amb les persones que col·laboren amb la Fundació. Venim de l’educació, l’acompanyament psicosocial, la creació artística i els oficis. Compartim anys de formació i una manera de treballar que comença per escoltar cada persona.',
    '«El hilo que nos une» és el nom de la nostra metodologia. Combinem pràctica, creativitat i acompanyament. Amb cada entitat adaptem les propostes al grup perquè les persones que hi participen guanyin autonomia i es puguin donar suport.',
  ],
}

export const patronato: typeof es.patronato = {
  texto: 'El patronat governa la Fundació i vetlla perquè compleixi la seva missió.',
  miembros: [
    { nombre: 'Magín Pont Clemente', cargo: 'President i fundador', foto: '/img/patronato/magin-pont.jpg' },
    { nombre: 'Sara Compte Durán', cargo: 'Secretària i fundadora', foto: '/img/patronato/sara-compte.jpg' },
    { nombre: 'Antonio Bononad Compte', cargo: 'Tresorer', foto: '/img/patronato/toni-bononad.jpg' },
    { nombre: 'María Olga Carte Iturbide', cargo: 'Vocal', foto: '/img/patronato/olga-carte.jpg' },
    { nombre: 'Cristina Culebras Pérez', cargo: 'Vocal', foto: '/img/patronato/cristina-culebras.jpg' },
  ],
}

export const transparencia: typeof es.transparencia = {
  antetitulo: 'El nostre compromís',
  titulo: 'Transparència',
  texto:
    'Aquí pots conèixer com treballem, quins resultats obtenim i com gestionem els recursos de la Fundació.',
  documentos: [
    { nombre: 'Informes anuals', texto: 'Activitats, resultats i gestió econòmica de cada any.' },
    {
      nombre: 'Codi de conducta i bones pràctiques',
      texto: 'Principis ètics i pautes que orienten la nostra feina diària.',
      url: 'https://drive.google.com/file/d/1_DuzzHO9Bv8eZ3TtAA27llZNpADNTR3B/preview',
    },
    {
      nombre: 'Governança',
      texto: 'Com ens organitzem i com prenem decisions.',
      url: 'https://drive.google.com/file/d/17nv0_P8w84zBIIsqhk9s_YJ6W0x1iy_L/preview',
    },
    { nombre: 'Auditories', texto: 'Revisions independents de la nostra activitat i del compliment de la normativa.' },
  ] as { nombre: string; texto: string; url?: string }[],
  documentosUrl: 'https://drive.google.com/file/d/1l2yY9Y75pxpde2ZL3TspCM-A4xmEem6J/preview',
}
