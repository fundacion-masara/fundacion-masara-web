// Versión en catalán de ../impacto.ts: mantener la misma forma.
import type * as es from '../impacto'

export const impacto: typeof es.impacto = {
  titulo: 'Impacte i Històries',
  subtitulo: 'Testimonis reals de transformació social a través de l\'educació, l\'art i la consciència',
  // Rediseño (diciembre 2026): una sesión real en un aula en lugar de la foto de banco del apretón de manos.
  imagen: '/img/actualidad/apoyo-emocional-jovenes.png',
  alt: 'Un grup de nenes i nens en una aula mira una pantalla durant un taller',
  antetituloTestimonios: 'Impacte real',
  tituloTestimonios: 'El que diuen els qui ho viuen',
  subtituloTestimonios:
    'Veus de voluntaris, educadors i directors que treballen colze a colze amb nosaltres cada dia.',
  testimonios: [
    {
      nombre: 'Aitana Roig',
      rol: 'Participant en Weaving Futures',
      texto:
        'Vaig començar als tallers en un moment força perdut de la meva vida. Pensava que aprendria a cosir i poca cosa més. El que no esperava era sortir de cada sessió amb la sensació d\'haver fet alguna cosa que val la pena, amb les meves pròpies mans. Sembla petit, però quan fa temps que et sents inútil, això ho canvia tot.',
    },
    {
      nombre: 'Laura Font',
      rol: 'Directora Territorial Badalona, Associació Casal dels Infants',
      texto:
        'Ha estat un autèntic privilegi poder viure de prop com l\'equip de Masara Karunâ ha sabut crear un espai profundament segur, càlid i ple de confiança per a les dones del Casal dels Infants. Han cuidat cada detall amb una sensibilitat immensa, pensant cada pas des del respecte i tenint presents les necessitats, les històries i les particularitats de cada dona. El projecte «Tejiendo Lazos» ha contribuït de manera molt significativa, des d\'una mirada conscient, terapèutica i humil, a cosir ferides, reparar fragments i reconnectar cada participant amb parts de si mateixa que potser feia temps que estaven silenciades. Gràcies per aquesta experiència tan humana, transformadora i plena d\'amor.',
    },
    {
      nombre: 'Óscar Belmonte',
      rol: 'Pare d\'un alumne del programa en Escuelas',
      texto:
        'El meu fill té 11 anys i va tornar a casa després del taller parlant d\'empatia i de com se sentien els seus companys de classe. Li vaig preguntar d\'on ho havia tret i em va dir el nom de la fundació. Que un nen d\'aquesta edat et vingui amb aquestes reflexions pel seu compte diu molt del treball que fan a les aules.',
    },
    {
      nombre: 'Hamid El Khattabi',
      rol: 'Participant en Conciencia Digital',
      texto:
        'Jo feia servir el mòbil tot el dia, però no entenia res del que hi havia darrere. En els tallers em van explicar des de com protegir les meves dades fins a què és realment la intel·ligència artificial. Sembla bàsic, però ara no em sento perdut quan entro a internet. I amb tot el que es mou ara, això és un alleujament.',
    },
    {
      nombre: 'Mariona Cases',
      rol: 'Directora d\'un centre educatiu col·laborador',
      texto:
        'Fa dos cursos que col·laborem amb la fundació en tallers d\'educació emocional i consciència digital. El que les diferencia d\'altres propostes que ens arriben és que no aterren amb un taller tancat i se\'n van. Escolten el claustre, s\'adapten al grup, construeixen amb nosaltres. És una col·laboració real, no un servei.',
    },
    {
      nombre: 'Jordi Aymerich',
      rol: 'Dissenyador, col·laborador professional',
      texto:
        'Vaig conèixer Masara Karuna per casualitat, a través d\'una amiga que m\'havia parlat del projecte. Treballo com a dissenyador gràfic per compte propi i em vaig oferir a fer un cop de mà puntual amb algunes coses de comunicació visual, pensant que seria una cosa d\'unes setmanes. Això va ser fa més d\'un any i encara hi sóc, implicat en diversos projectes en paral·lel.',
    },
  ],
  tituloDonde: 'On Treballem',
  subtituloDonde: 'La nostra presència a Catalunya ens permet arribar a comunitats diverses.',
  mapa: '/img/impacto/mapa.png',
  anioCifras: '2026',
  // lon/lat: posición de cada ciudad en el mapa de Cataluña de la página de Impacto.
  lugares: [
    { nombre: 'Badalona', lon: 2.247, lat: 41.45, texto: 'Programes comunitaris en barris vulnerables' },
    { nombre: 'Santa Coloma de Gramenet', lon: 2.209, lat: 41.452, texto: 'Formació digital comunitària per impulsar l’autonomia i la inclusió social de dones' },
    { nombre: 'Barcelona', lon: 2.17, lat: 41.387, texto: 'Programes comunitaris d’inclusió social a través de la costura, la creació tèxtil i l’acompanyament' },
    { nombre: 'Terrassa', lon: 2.008, lat: 41.563, texto: 'Formació digital i benestar per a persones grans' },
    { nombre: 'Girona', lon: 2.821, lat: 41.979, texto: 'Projectes de transformació social i empoderament comunitari' },
  ],
  cifras: [
    { valor: '492', texto: 'Persones participants úniques', icono: 'personas' },
    { valor: '6', texto: 'Projectes', icono: 'proyectos' },
    { valor: '89', texto: 'Sessions realitzades', icono: 'sesiones' },
    { valor: '178', texto: 'Hores de formació', icono: 'formacion' },
    { valor: '3', texto: 'Entitats col·laboradores', icono: 'entidades' },
    { valor: '5', texto: 'Professionals participants', icono: 'profesionales' },
    { valor: '8', texto: 'Persones voluntàries', icono: 'voluntariado' },
    { valor: '78', texto: 'Hores de voluntariat', icono: 'horas' },
  ],
  // fotoX: dónde empieza cada foto dentro de experiencia-2026.webp (las seis van en una sola imagen).
  iniciativas: [
    {
      nombre: 'Tejiendo Lazos',
      programa: 'Tejiendo Futuros',
      descripcion: 'Costura, benestar i habilitats compartides en dues edicions amb dones.',
      entidad: 'Casal dels Infants',
      lugar: 'Badalona',
      duracion: '4 mesos',
      cifra: '22',
      unidad: 'dones',
      fotoX: 18,
      fotoAlt: 'Dones reunides al voltant d’una taula de treball',
    },
    {
      nombre: 'Chaqueta Trofeo + Costura Deportiva',
      programa: 'Tejiendo Futuros',
      descripcion: 'Aprenentatge tèxtil, expressió i cooperació amb joves.',
      entidad: 'Superacció',
      lugar: 'Barcelona',
      duracion: '4 mesos',
      cifra: '31',
      unidad: 'joves',
      fotoX: 187,
      fotoAlt: 'Dos participants posant junts',
    },
    {
      nombre: 'Eco-Dona Tech',
      programa: 'Aula Masara',
      descripcion: 'Competències digitals per afavorir la inclusió de dones.',
      entidad: 'Unió Segones Oportunitats',
      lugar: 'Badalona i Santa Coloma',
      duracion: '9 mesos',
      cifra: '27',
      unidad: 'dones',
      fotoX: 356,
      fotoAlt: 'Participants en una sessió de competències digitals',
    },
    {
      nombre: 'Zona60',
      programa: 'Aula Masara',
      descripcion: 'Autonomia digital, intel·ligència artificial i seguretat per a persones grans.',
      entidad: 'LaFACT',
      lugar: 'Terrassa',
      duracion: '6 mesos',
      cifra: '120',
      unidad: 'persones',
      fotoX: 526,
      fotoAlt: 'Grup en una sessió de formació',
    },
    {
      nombre: 'Arpilleras · Tejiendo por la Paz',
      programa: 'Territorio Creativo',
      descripcion: 'Art tèxtil amb alumnat en una jornada de creació compartida.',
      entidad: 'Escola Peter Pan',
      lugar: 'Barcelona',
      duracion: '1 jornada',
      cifra: '192',
      unidad: 'alumnes',
      fotoX: 695,
      fotoAlt: 'Alumnat creant peces tèxtils al voltant d’una taula',
    },
    {
      nombre: 'El Son de la Puntada',
      programa: 'Iniciativa solidària',
      descripcion: 'Trobada solidària de costura a benefici de l’AECC i l’AFANOC.',
      entidad: 'El Son de la Puntada',
      lugar: 'Sitges',
      duracion: '1 jornada',
      cifra: '100',
      unidad: 'participants',
      fotoX: 865,
      fotoAlt: 'Persones reunides en un esdeveniment solidari de costura',
    },
  ],
}
