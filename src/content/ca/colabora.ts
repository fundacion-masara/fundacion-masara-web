// Versión en catalán de ../colabora.ts: mantener la misma forma.
import type * as es from '../colabora'

export const colabora: typeof es.colabora = {
  titulo: 'Col·labora amb nosaltres',
  // Rediseño (diciembre 2026): fotos reales de la Fundación en lugar de las de banco de imágenes.
  imagen: '/img/programas/territorio-creativo.png',
  alt: "Una persona posa la mà sobre l'espatlla d'una altra, en senyal d'acompanyament",
  pestanas: [
    { id: 'voluntariado', texto: 'Sigues voluntari' },
    { id: 'empresas', texto: 'Aliances amb Empreses' },
    { id: 'centro-educativo', texto: 'Centre Educatiu' },
    { id: 'entidad', texto: 'Entitat' },
  ],
  voluntariado: {
    titulo: 'Ofereix el teu temps i les teves habilitats per transformar vides',
    texto:
      'Ofereix el teu temps i les teves habilitats per donar suport a les nostres iniciatives sobre el terreny, en esdeveniments o des de casa. La teva ajuda és inestimable.',
    modalidades: [
      { titulo: 'Voluntariat presencial', texto: "Acompanya'ns sobre el terreny en les nostres activitats i esdeveniments solidaris." },
      { titulo: 'Voluntariat puntual', texto: "Participa en accions concretes sense necessitat d'un compromís continuat." },
    ],
  },
  empresas: {
    titulo: 'Col·labora amb la teva empresa i genera un impacte real',
    texto:
      'Col·labora amb la teva empresa a través de patrocinis, donacions en espècie o programes de Responsabilitat Social Empresarial (RSE). Junts podem arribar més lluny.',
    modalidades: [
      { titulo: 'Patrocini', texto: "Associa el nom de la teva empresa a les nostres iniciatives i projectes solidaris." },
      { titulo: 'Donació en espècie', texto: 'Aporta materials, equips o serveis que necessitem per a la nostra tasca.' },
      { titulo: 'RSE', texto: 'Integra la col·laboració amb nosaltres en el teu programa de Responsabilitat Social Empresarial.' },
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
    titulo: 'Col·labora amb el teu centre educatiu',
    texto:
      "Implica la teva escola, institut o universitat en projectes educatius, campanyes de sensibilització i activitats solidàries. L'educació és la base del canvi.",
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
    titulo: 'Col·labora com a entitat',
    subtitulo: 'Teixim xarxa amb qui ja està transformant realitats.',
    parrafos: [
      "A Masara Karuna creiem que el canvi social no es construeix des d'una sola organització. Altres fundacions, ONG i associacions porten anys treballant amb persones, barris i col·lectius que nosaltres també volem acompanyar. Per això, en lloc de competir pels mateixos espais, preferim sumar.",
      "Si formes part d'una entitat social i comparteixes la nostra mirada (l'art, l'educació i l'acompanyament humà com a eines reals de transformació), aquí tens la porta oberta.",
    ],
  },
  fiscal: {
    titulo: 'Avantatges fiscals per donar',
    texto:
      'Consulta amb la Fundació si la teva aportació pot tenir dret a deducció i quina documentació necessites segons la teva situació tributària.',
    puntos: [
      'Informació sobre els requisits de deducció fiscal',
      'Consulta com sol·licitar el certificat de donació',
      "Transparència total en l'ús dels fons",
    ],
    imagen: '/img/actualidad/beneficios-fiscales.jpg',
    nota: 'Bosses de tela de Masara',
    alt: "Bosses de tela estampada amb l'etiqueta de Masara",
  },
}
