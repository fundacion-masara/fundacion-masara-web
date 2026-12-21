// Versión en catalán de ../quienes-somos.ts: mantener la misma forma.
import type * as es from '../quienes-somos'

export const quienesSomos: typeof es.quienesSomos = {
  titulo: 'Qui som',
  // Frase corta de la cabecera, sacada del texto de abajo (rediseño, diciembre 2026).
  frase: 'Masara va néixer a Barcelona per apropar l’educació, l’art i els oficis a persones de totes les edats.',
  texto:
    'Organitzem tallers de costura, expressió artística i competències digitals amb escoles, ONG i administracions públiques. Hi participen infants, joves, persones adultes i gent gran, amb una atenció especial a les dones que troben barreres per formar-se. Creiem que cada persona ha de poder triar què vol aprendre i com compartir el que sap.',
  // Rediseño (diciembre 2026): una foto real de un taller en lugar del carrusel de fotos de banco.
  foto: '/img/programas/detalle-crear-para-sanar.png',
  nota: 'Taller de Crear para Expresarse',
  alt: 'Diverses persones treballen amb teles, patrons i papers sobre una taula de taller',
}

export const valores: typeof es.valores = [
  { nombre: 'Compromís', texto: 'Quan detectem una dificultat, busquem solucions amb les persones a qui afecta.' },
  { nombre: 'Creativitat', texto: 'Una tela, un dibuix o una paraula ens poden ajudar a explicar una història.' },
  { nombre: 'Proximitat', texto: 'Ens prenem temps per escoltar abans de proposar una activitat.' },
  { nombre: 'Sensibilitat', texto: 'Cada persona decideix què vol compartir amb el grup.' },
  { nombre: 'Transformació Social', texto: 'Treballem perquè més persones puguin aprendre un ofici i participar en la vida del barri.' },
  { nombre: 'Autonomia', texto: 'Animem cada participant a prendre les seves decisions i a provar pel seu compte el que ha après.' },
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
  titulo: 'L’equip dels tallers',
  parrafos: [
    'A Masara hi treballem professionals de l’educació, el suport psicosocial, l’art i els oficis. Preparem les sessions amb qui coneix el grup i som al taller per resoldre dubtes i acompanyar cada participant.',
    'Anomenem «El hilo que nos une» la nostra manera de treballar. Partim d’una tasca concreta, com ara fer una peça de roba. Mostrem com començar, deixem temps per practicar i adaptem el pas següent al que necessita cadascú.',
  ],
}

export const patronato: typeof es.patronato = {
  texto: 'El patronat dirigeix la Fundació i vetlla perquè els recursos es destinin a complir la seva missió.',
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
  titulo: 'Com rendim comptes',
  texto:
    'Aquí pots consultar quins documents hi ha disponibles sobre les activitats, els comptes i com prenem decisions. Si necessites més informació, escriu-nos.',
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
