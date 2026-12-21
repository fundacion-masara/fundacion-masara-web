// Versión en catalán de ../colabora.ts: mantener la misma forma.
import type * as es from '../colabora'

export const colabora: typeof es.colabora = {
  titulo: 'Participa a Masara',
  // Rediseño (diciembre 2026): fotos reales de la Fundación en lugar de las de banco de imágenes.
  imagen: '/img/programas/territorio-creativo.png',
  alt: "Una persona posa la mà sobre l'espatlla d'una altra, en senyal d'acompanyament",
  pestanas: [
    { id: 'voluntariado', texto: 'Sigues voluntari' },
    { id: 'empresas', texto: 'Aliances amb Empreses' },
    { id: 'centro-educativo', texto: 'Centre Educatiu' },
    { id: 'entidad', texto: 'ONG o institució' },
  ],
  voluntariado: {
    titulo: 'Comparteix el teu temps o els teus coneixements.',
    texto:
      'T’agradaria ajudar en un taller, preparar una trobada o col·laborar des de casa? Digues-nos què t’agrada fer i quan tens temps. Buscarem plegats una tasca que et vagi bé.',
    modalidades: [
      { titulo: 'Voluntariat presencial', texto: "Ajuda l’equip a preparar els materials o a acompanyar el grup durant una activitat." },
      { titulo: 'Voluntariat puntual', texto: "Si només tens un dia lliure, pregunta per les properes activitats." },
    ],
  },
  empresas: {
    titulo: 'Dona suport a un projecte des de la teva empresa.',
    texto:
      'Podem acordar quin projecte voleu impulsar, quins recursos calen i com revisar els resultats amb el vostre equip.',
    modalidades: [
      { titulo: 'Patrocini', texto: "Ajuda a finançar un taller o un programa." },
      { titulo: 'Donació en espècie', texto: 'Abans d’enviar materials o equips, consulta què necessiten els tallers.' },
      { titulo: 'Projecte compartit', texto: 'Dissenyem una activitat que encaixi en el pla de responsabilitat social de la teva empresa.' },
    ],
  },
  // Confirmado por la Fundación (17/12/2026): testimonios reales y con permiso.
  testimonios: {
    titulo: 'Què diuen els nostres col·laboradors',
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
    titulo: 'Un taller per a la teva classe',
    texto:
      "Explica’ns quines edats té l’alumnat i què voleu treballar. Podem preparar una activitat per a una jornada o un projecte de diverses sessions.",
    puntos: [
      'Projectes educatius adaptats a cada etapa',
      "Campanyes de sensibilització a l'aula",
      'Activitats solidàries i voluntariat estudiantil',
    ],
    imagen: '/img/programas/aula-masara.jpg',
    nota: 'Classe de costura a Aula Masara',
    alt: "Un alumne d'esquena cus en un aula taller amb màquines de cosir",
  },
  entidad: {
    titulo: 'ONG i institucions',
    subtitulo: 'Preparem un projecte per a la teva comunitat.',
    parrafos: [
      "Si treballes en una associació, una fundació o una administració pública, coneixes de prop les necessitats de la teva comunitat. Explica’ns què heu provat i què us agradaria fer ara.",
      "Podem adaptar un taller, formar el vostre equip o dissenyar un programa plegats. Per començar, indiqueu-nos el municipi, la mida del grup i les dates que teniu al cap.",
    ],
  },
  fiscal: {
    titulo: 'Pots deduir la teva aportació?',
    texto:
      'Escriu-nos abans de fer l’aportació si necessites saber quins requisits s’apliquen o com demanar un certificat.',
    puntos: [
      'Informació sobre els requisits de deducció fiscal',
      'Consulta com sol·licitar el certificat de donació',
      "Pregunta’ns com fem servir els fons",
    ],
    imagen: '/img/actualidad/beneficios-fiscales.jpg',
    nota: 'Bosses de tela de Masara',
    alt: "Bosses de tela estampada amb l'etiqueta de Masara",
  },
}
