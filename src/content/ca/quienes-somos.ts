// Versión en catalán de ../quienes-somos.ts: mantener la misma forma.
import type * as es from '../quienes-somos'

export const quienesSomos: typeof es.quienesSomos = {
  titulo: 'Qui som',
  // Frase corta de la cabecera, sacada del texto de abajo (rediseño, diciembre 2026).
  frase: 'Una fundació social de Barcelona que treballa amb l\'educació, la creativitat, l\'art i el desenvolupament de la consciència.',
  texto:
    'Som una fundació social que impulsa processos de transformació personal i comunitària a través de l\'educació, la creativitat, l\'art i el desenvolupament de la consciència. Treballem amb dones, nenes, nens i joves en situació de vulnerabilitat, creem espais segurs on les persones vulnerables es poden formar, expressar i recuperar la confiança, això es converteix en una forma real de reconstruir oportunitats, enfortir l\'autoestima i obrir nous camins de vida. Creiem que la transformació social no succeeix únicament des de les polítiques o les estructures, sinó també des dels processos humans que enforteixen la dignitat, la creativitat i el sentit de comunitat.',
  // Rediseño (diciembre 2026): una foto real de un taller en lugar del carrusel de fotos de banco.
  foto: '/img/programas/detalle-crear-para-sanar.png',
  nota: 'Taller de Crear para Sanar',
  alt: 'Diverses persones treballen amb teles, patrons i papers sobre una taula de taller',
}

export const valores: typeof es.valores = [
  { nombre: 'Activisme Positiu', texto: 'Creiem en l\'acció transformadora des de l\'amor, l\'esperança i la construcció col·lectiva de solucions.' },
  { nombre: 'Creativitat', texto: 'L\'art i la creativitat són eines poderoses d\'expressió, sanació i empoderament personal i col·lectiu.' },
  { nombre: 'Proximitat', texto: 'Treballem des de la proximitat, l\'escolta activa i el respecte profund per cada persona i la seva història.' },
  { nombre: 'Sensibilitat', texto: 'Cultivem l\'empatia, la compassió i la capacitat de connectar amb les emocions pròpies i alienes.' },
  { nombre: 'Transformació Social', texto: 'Treballem per canvis profunds i sostenibles que millorin la qualitat de vida de les persones i les comunitats.' },
  { nombre: 'Consciència', texto: 'Promovem l\'autoconeixement, la reflexió i la presa de decisions conscients per a una vida més plena.' },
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
  titulo: 'Un equip que acompanya des de l’experiència',
  parrafos: [
    'A Masara, professionals i col·laboradors dissenyem i implementem els projectes de la Fundació. Ens uneix una mirada que reconeix cada persona més enllà del seu origen o la seva trajectòria. Treballem des de l’escolta, el respecte per cada procés i la compassió en acció. Aportem experiència en educació, acompanyament psicosocial, creativitat i oficis, juntament amb anys de formació i creixement personal.',
    'Tot l’equip incorpora a la seva feina «El fil que ens uneix», la metodologia de Masara. Combinem aprenentatge pràctic, creativitat i acompanyament per enfortir l’autonomia i crear vincles, adaptant cada proposta a les persones i a l’entitat amb què col·laborem.',
  ],
}

export const patronato: typeof es.patronato = {
  texto: 'Òrgan de govern que vetlla pel compliment de la missió de la fundació',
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
  titulo: 'Transparència Total',
  texto:
    'Creiem en la importància de la transparència. Compartim informació sobre les nostres operacions, impacte i gestió perquè puguis conèixer exactament com treballem i l\'impacte que generem.',
  documentos: [
    { nombre: 'Informes Anuals', texto: 'Documents detallats sobre les nostres activitats, resultats i gestió financera.' },
    {
      nombre: 'Codi de Conducta i Bones Pràctiques',
      texto: 'Els nostres principis ètics i estàndards de comportament que guien les nostres operacions.',
      url: 'https://drive.google.com/file/d/1_DuzzHO9Bv8eZ3TtAA27llZNpADNTR3B/preview',
    },
    {
      nombre: 'Governança',
      texto: 'Informació sobre la nostra estructura organitzativa i presa de decisions.',
      url: 'https://drive.google.com/file/d/17nv0_P8w84zBIIsqhk9s_YJ6W0x1iy_L/preview',
    },
    { nombre: 'Auditories', texto: 'Verificacions independents de les nostres operacions i del compliment normatiu.' },
  ] as { nombre: string; texto: string; url?: string }[],
  documentosUrl: 'https://drive.google.com/file/d/1l2yY9Y75pxpde2ZL3TspCM-A4xmEem6J/preview',
}
