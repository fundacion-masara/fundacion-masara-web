// Versión en catalán de ../noticias.ts: mantener la misma forma.
// Noticias migradas de Wix. `publicada: false` = existía en Wix pero no se muestra:
// relleno de plantilla (cripto, energía solar, viajes…), duplicados, o noticias de ejemplo
// con datos inventados (campañas, informes de 2023…) anteriores a la propia Fundación.
// `wixId` permite redirigir las URLs antiguas /actualidad/<uuid>.

export type { Bloque, Noticia } from '../noticias'
import type { Bloque, Noticia } from '../noticias'

const p = (texto: string): Bloque => ({ tipo: 'p', texto })
const h2 = (texto: string): Bloque => ({ tipo: 'h2', texto })
const lista = (...items: string[]): Bloque => ({ tipo: 'lista', items })

export const noticias: Noticia[] = [
  {
    slug: 'costura-y-acompanamiento-con-jovenes-de-superaccio',
    wixId: '',
    fecha: '2026-12-17',
    titulo: 'Vint joves aprenen a cosir amb Superacció',
    resumen:
      'Cada dimarts, vint joves del projecte de Superacció que afronten situacions de vulnerabilitat es troben a ESPAI amb tres acompanyants per aprendre a cosir.',
    imagen: '/img/actualidad/costura-jovenes-superaccio.jpg',
    imagenAlt: 'Mans que tallen tela amb unes tisores durant una sessió de costura',
    publicada: true,
    etiquetas: ['Juventud', 'Costura', 'Aprendizaje', 'Superaccio'],
    cuerpo: [
      p('A ESPAI, les idees de cada dimarts van prenent forma entre teles, fils i agulles. El grup aprèn a cosir mentre treballa en petits projectes tèxtils.'),
      p('Cada jove arriba amb les seves preguntes i la seva manera de crear. L’equip escolta i s’adapta als diferents ritmes. Cosir en grup permet practicar un ofici, expressar-se i guanyar confiança.'),
      p('Així entenem l’aprenentatge a la Fundació Masara Karuna. En aquest taller amb Superacció, cada jove aporta el que sap fer i va coneixent els altres mentre treballa.'),
      p('La fotografia i les dades de les sessions procedeixen d’una publicació de Fundació Masara a Instagram del 23 de novembre de 2026.'),
    ],
  },
  {
    slug: 'cuando-un-hombre-cose',
    wixId: '1c703639-11de-444f-9d31-623b62a8b0b0',
    fecha: '2026-09-18',
    titulo: 'Quan un home cus',
    resumen:
      'Durant quatre mesos, dotze joves de diferents països d’Àfrica van aprendre a cosir a Madrid. Van començar pel pedal de la màquina i van acabar confeccionant una jaqueta que explicava part de la seva història.',
    imagen: '/img/actualidad/cuando-un-hombre-cose.png',
    // La imagen original es una tira de cinco fotos muy pequeñas; se muestran sueltas para que no se vean pixeladas.
    galeria: [
      { src: '/img/actualidad/cuando-un-hombre-cose-1.png', alt: 'Unes mans cusen una peça de punt verd', ancho: 95, alto: 173 },
      { src: '/img/actualidad/cuando-un-hombre-cose-2.png', alt: 'Màniga d’una jaqueta grisa amb el puny forrat de teixit de quadres', ancho: 129, alto: 173 },
      { src: '/img/actualidad/cuando-un-hombre-cose-3.png', alt: 'Unes mans cusen a mà un teixit de quadres amb agulla i fil', ancho: 97, alto: 173 },
      { src: '/img/actualidad/cuando-un-hombre-cose-4.png', alt: 'Interior d’una jaqueta amb folre estampat i una etiqueta de cuir', ancho: 96, alto: 173 },
      { src: '/img/actualidad/cuando-un-hombre-cose-5.png', alt: 'Un jove treballa al taller al costat d’una formadora', ancho: 98, alto: 173 },
    ],
    publicada: true,
    etiquetas: [
      'FundacionMasara', 'BienestarEmocional', 'InnovacionSocial', 'ImpactoSocial', 'InclusionSocial',
      'IntervencionSocial', 'TransformacionSocial', 'EconomiaSocial', 'Alianzas', 'Juventud', 'Migracion',
      'ParticipacionComunitaria',
    ],
    cuerpo: [
      { tipo: 'cita', texto: 'Què passa quan algú descobreix que pot aprendre alguna cosa que mai no s’havia imaginat?' },
      p('Quan parlem d’inclusió social, solem pensar en l’accés a la formació, a la feina i a les xarxes de suport. També val la pena preguntar-se què sap fer cadascú i què podria construir si disposés de les condicions adequades.'),
      p('Aquesta pregunta va guiar un projecte de la Fundació Masara Karuna amb dotze joves de diferents països d’Àfrica. Durant quatre mesos van treballar amb una màquina de cosir. El psicòleg Carlos Mogollón, creador de la proposta, i l’equip de la Fundació la van adaptar a les edats, les experiències i les circumstàncies del grup.'),
      p('A través de la costura ens vam proposar treballar l’autonomia, l’autoestima i els vincles. Volíem que cada jove descobrís com aprèn i quines possibilitats podia explorar després.'),
      h2('Aprendre a fer anar la màquina'),
      p('Cada jove tenia una trajectòria diferent. Tot i que en molts països africans hi ha una llarga tradició d’homes que es dediquen a la sastreria, la majoria del grup no havia fet servir mai una màquina de cosir.'),
      p('Primer van aprendre a engegar-la, controlar el pedal i enfilar l’agulla. Després van aprendre a llegir patrons, tallar i unir peces. Equivocar-se i tornar-ho a provar també formava part de l’aprenentatge.'),
      p('Amb el temps, van arribar a confeccionar peces de roba senceres pel seu compte. La pregunta que ens fèiem anava més enllà dels estereotips sobre qui pot cosir.'),
      { tipo: 'cita', texto: 'Què pot descobrir un jove sobre les seves capacitats quan prova una cosa nova en un entorn segur?' },
      h2('La primera costura recta'),
      p('Al principi, el fil s’embolica, el pedal s’accelera o el patró no encaixa. A vegades toca descosir i tornar a començar. És fàcil frustrar-se.'),
      p('Un dia surt la primera costura recta. Una peça pren forma o algú resol tot sol un problema que abans li costava.'),
      p('La memòria del projecte recull el pas de l’ús bàsic de les eines als patrons complexos, amb mànigues, colls, butxaques i acabats de precisió.'),
      p('Hi ha un detall més difícil de recollir en un informe. Quan mira la peça acabada, cada jove pot reconèixer què ha estat capaç de fer. Aquesta experiència pot reforçar la confiança en si mateix.'),
      h2('L’accés a la feina i a la formació'),
      p('Segons l’Organització Internacional del Treball (OIT), el 2023 el 20,4 % de la població jove del món no tenia feina ni cursava estudis o formació. És la situació que s’identifica amb les sigles angleses NEET.'),
      p('A la Unió Europea, el 2025, el percentatge era de l’11 % entre els 15 i els 29 anys i del 12,8 % entre els 20 i els 24. Aquell any, el 24,2 % de les persones de 15 a 29 anys estava en risc de pobresa o exclusió social, segons Eurostat.'),
      p('L’Informe Juventud en España 2024 recull dades de l’INE del 2023. A Espanya hi vivien més d’1,6 milions de joves de 15 a 29 anys nascuts a l’estranger, el 21,8 % de la població d’aquesta edat.'),
      p('El lloc de naixement diu ben poc del que sap fer cada jove, de la seva història o dels seus projectes.'),
      p('A més dels suports puntuals, calen oportunitats continuades per aprendre, participar i guanyar autonomia.'),
      h2('Com vam organitzar el taller'),
      p('A la Fundació Masara Karuna dissenyem les sessions, acompanyem el grup amb un equip professional i avaluem el procés de manera continuada.'),
      p('Vam fer el 100 % del que havíem previst, amb 16 sessions i 42 hores d’acompanyament. L’assistència mitjana va ser del 69,1 %. També vam observar progressos més enllà de la tècnica.'),
      p('L’exclusió social, les experiències migratòries i la salut mental demanen atenció a cada situació. Una revisió de l’Organització Mundial de la Salut (OMS) que aplega més de 3.000 estudis assenyala que les activitats artístiques i creatives poden afavorir el benestar, l’expressió emocional i les relacions socials, també en contextos de vulnerabilitat.'),
      p('Per entendre què aporta un taller com aquest, importa com es dissenya, com s’acompanya el grup i com s’avaluen els resultats.'),
      h2('Una jaqueta que explica una història'),
      p('Amb la costura vam treballar cinc aspectes.'),
      lista(
        'Tècnica. Practicar habilitats que es poden aplicar a altres tasques.',
        'Autonomia. Resoldre tasques cada cop més complexes amb criteri propi.',
        'Autoestima. Reconèixer els avenços en la feina feta.',
        'Identitat. Explorar les arrels i els projectes de futur.',
        'Comunitat. Aprendre plegats, compartir dificultats i celebrar els avenços del grup.',
      ),
      p('Al final, cada jove va confeccionar una jaqueta a manera de trofeu. A la peça hi va incorporar elements de la seva història, les seves arrels i els seus objectius.'),
      p('Per a nosaltres, formar part d’una comunitat hauria de permetre a cadascú conservar i expressar la seva identitat.'),
      h2('Què ens perdem quan posem etiquetes'),
      p('Encara hi ha qui pensa que cosir és cosa de dones. En el treball social també pesa un altre prejudici, el de definir una persona per les dificultats que viu.'),
      p('Si només mirem el que falta, podem passar per alt el que cadascú és capaç de fer.'),
      lista('Aprendre.', 'Crear.', 'Equivocar-se i millorar.', 'Treballar.', 'Construir comunitat.'),
      p('Una intervenció social de qualitat atén les necessitats urgents i crea oportunitats perquè cada persona desenvolupi les seves capacitats.'),
      h2('Què vam observar en el grup'),
      p('El 80 % dels indicadors emocionals analitzats va mostrar una evolució favorable. Vam observar avenços en l’autoestima, la cohesió del grup i la projecció de futur, i una millora sostinguda de l’autonomia tècnica.'),
      p('Els resultats descriuen l’experiència de dotze joves. Ens permeten identificar avenços en aquest grup, però no els podem generalitzar a tota la població jove.'),
      p('Per millorar el programa cal provar, avaluar, aprendre dels resultats i compartir el que hem après.'),
      h2('Què pot començar amb una màquina de cosir'),
      p('Amb les condicions adequades, aprendre a cosir pot oferir diverses oportunitats.'),
      lista(
        'Practicar un ofici.',
        'Relacionar-se en un espai segur.',
        'Prendre decisions pròpies.',
        'Recuperar la confiança.',
        'Imaginar altres possibilitats de futur.',
      ),
      p('Al cap de quatre mesos, els que havien començat enfilant una agulla ja sabien confeccionar una peça de roba sencera.'),
      h2('Una pregunta per a qui dissenya projectes'),
      p('Quines capacitats passem per alt quan dissenyem projectes socials només a partir de les necessitats?'),
      p('A la Fundació Masara Karuna volem continuar explorant aquesta pregunta amb qui participa en els programes i amb empreses, administracions, entitats socials i altres persones que comparteixen aquesta inquietud.'),
      p('Entenem la inclusió com una feina compartida. Juntament amb les persones que hi participen, busquem crear les condicions perquè puguin desenvolupar les seves capacitats a través de la creativitat, l’acompanyament i la participació comunitària.'),
      p('La jaqueta va ser una part de l’experiència. Mentre la feien, els joves van poder explorar altres maneres d’aprendre.'),
      lista(
        'Sempre es pot continuar aprenent.',
        'Equivocar-se forma part de la pràctica.',
        'Demanar ajuda també permet avançar.',
        'Tenir oportunitats obre noves opcions de futur.',
      ),
      p('Aquest aprenentatge es construeix amb la pràctica diària.'),
      h2('Què en penses?'),
      p('Ens agradaria conèixer la teva experiència.'),
      lista(
        'Com podem començar, des del tercer sector, per reconèixer el que cadascú ja sap fer?',
        'Què podem canviar a les nostres organitzacions i empreses perquè les persones desenvolupin aquestes capacitats?',
      ),
      h2('Fonts'),
      lista(
        'Organització Internacional del Treball (OIT) – Dades sobre joventut, ocupació i situació NEET: 20,4% dels joves del món fora de l’ocupació, l’educació o la formació el 2023.',
        'Eurostat – 11% dels joves de 15-29 anys en situació NEET a la UE el 2025; 12,8% entre 20-24 anys.',
        'Eurostat – 24,2% dels joves de 15-29 anys en risc de pobresa o exclusió social a la UE el 2025.',
        'Organització Mundial de la Salut (OMS) – Revisió de més de 3.000 estudis sobre arts i salut.',
        'Fonts internes – Fundació Masara Karuna. Memòria tècnica final. Projecte Costura Terapéutica para Jóvenes.',
        'INJUVE: Informe Joventut a Espanya 2024, amb dades de l’INE (2023).',
      ),
    ],
  },
  {
    slug: 'arte-transformacion-social-bienestar-emocional',
    wixId: 'cedcabc1-49ee-436f-aa47-cbe39e613660',
    fecha: '2026-04-30',
    titulo: 'Art, benestar emocional i vida en comunitat',
    resumen:
      'Un mural o un taller de teatre poden obrir un espai per expressar-se, escoltar altres experiències i participar en la comunitat.',
    imagen: '/img/actualidad/arte-transformacion-social.png',
    publicada: true,
    cuerpo: [
      p('Un mural pot explicar com un barri ha afrontat una dificultat. En un taller de teatre, persones que sovint queden al marge poden explicar la seva història i escoltar altres veus. Quan el grup troba un espai segur per crear, pot parlar del que comparteix i del que vol canviar. Així es poden abordar qüestions com la justícia social, la igualtat i la sostenibilitat des de l’experiència de les persones i l’empatia.'),
    ],
  },
  {
    slug: 'apoyo-emocional-jovenes-vulnerables',
    wixId: '2b711e19-f947-4e3b-9343-ea493e9c8e46',
    fecha: '2026-04-30',
    titulo: 'Com acompanyar joves que passen per dificultats',
    resumen:
      'El suport emocional pot ajudar els joves que afronten desigualtats a gestionar l’estrès i a relacionar-se amb altres persones.',
    imagen: '/img/actualidad/apoyo-emocional-jovenes.png',
    publicada: true,
    cuerpo: [
      p('Les dificultats que viu cada jove poden afectar com se sent, com es desenvolupa i com es relaciona. L’acompanyament emocional pot oferir recursos per gestionar l’estrès, afrontar experiències difícils i desenvolupar habilitats socials. Segons la situació, pot incloure teràpia individual o de grup, mentoria o activitats de lleure. Cada proposta té una finalitat diferent i convé valorar amb cada jove què necessita.'),
    ],
  },
  {
    slug: 'como-colaborar-fundacion-social-barcelona',
    wixId: '378b6ddc-84dd-4aba-b3f8-b63c555793d8',
    fecha: '2026-04-30',
    titulo: 'Com col·laborar amb una fundació social a Barcelona',
    resumen:
      'Si vols col·laborar pel teu compte o des de l’empresa, pots començar pensant què t’interessa i què pots aportar.',
    imagen: '/img/actualidad/colaborar-fundacion-barcelona.jpg',
    publicada: true,
    cuerpo: [
      p('A Barcelona hi ha una xarxa àmplia de fundacions socials. Per triar-ne una, pensa quins temes t’interessen i coneix els projectes de les entitats que hi treballen. Després valora què encaixa amb la teva disponibilitat. Pots fer una aportació econòmica, compartir els teus coneixements com a voluntari o voluntària o explorar una aliança des de l’empresa. Parlar amb l’entitat t’ajudarà a saber com encaixa la teva proposta en la feina que ja fa a la ciutat.'),
    ],
  },
  {
    slug: 'beneficios-fiscales-donar-fundacion-espana',
    wixId: 'd3a184fb-e3ad-4e3e-be8a-44e6dff5c0ce',
    fecha: '2026-04-30',
    titulo: 'Deduccions fiscals per donar a una fundació a Espanya',
    resumen:
      'Què han de tenir en compte les persones i les empreses que fan aportacions a fundacions i ONG a Espanya.',
    imagen: '/img/actualidad/beneficios-fiscales.jpg',
    publicada: true,
    cuerpo: [
      p('A Espanya, algunes donacions poden donar dret a una deducció. Si dones com a particular, pot aplicar-se a l’impost sobre la renda de les persones físiques (IRPF). Si dona la teva empresa, pot aplicar-se a l’impost sobre societats. Abans de comptar-hi, convé comprovar quins requisits i límits s’apliquen al teu cas i quina documentació necessites per justificar l’aportació.'),
    ],
  },

  // ---- Ocultas: noticias de ejemplo de la plantilla con datos que no son de la Fundación ----
  {
    slug: 'programa-futuro-brillante',
    wixId: 'c41fcd39-ff40-40b3-a380-4bfdd080c710',
    fecha: '2024-07-20',
    titulo: "Llançament del Programa 'Futuro Brillante' per a Joves Talents",
    resumen:
      "La fundació es complau a anunciar el llançament del seu nou programa educatiu, 'Futuro Brillante', dissenyat per potenciar les habilitats de joves en risc d’exclusió social.",
    imagen: '/img/actualidad/futuro-brillante.png',
    publicada: false,
    cuerpo: [
      p("El programa 'Futuro Brillante' és una iniciativa integral que busca oferir oportunitats de desenvolupament acadèmic i professional a joves d’entre 16 i 22 anys. Mitjançant tallers de formació, mentories personalitzades i accés a recursos tecnològics, esperem empoderar la propera generació de líders. La primera fase del programa començarà al setembre de 2024, amb places limitades. Convidem totes les persones interessades a visitar la nostra secció de programes per obtenir més informació i requisits d’inscripció."),
    ],
  },
  {
    slug: 'campana-manos-unidas',
    wixId: '6aad9e0f-4b40-4fd0-b17c-6fbc95b03540',
    fecha: '2024-07-18',
    titulo: "Èxit rotund a la Campanya Anual de Recaptació de Fons 'Manos Unidas'",
    resumen:
      "Gràcies al suport incondicional de la nostra comunitat, la campanya 'Manos Unidas' ha superat totes les expectatives, recaptant fons vitals per als nostres projectes socials.",
    imagen: '/img/actualidad/manos-unidas.png',
    publicada: false,
    cuerpo: [
      p("La campanya 'Manos Unidas', que va concloure el passat 15 de juliol, ha estat un testimoni del poder de la solidaritat. Hem aconseguit recaptar un total de 150.000 euros, que es destinaran íntegrament a l’expansió dels nostres programes d’alimentació i habitatge per a famílies vulnerables. Volem expressar el nostre agraïment més sincer a cada donant, voluntari i col·laborador que ha fet possible aquest èxit. La seva generositat ens permet seguir marcant una diferència real en la vida de moltes persones."),
    ],
  },
  {
    slug: 'alianza-tecnologia-para-todos',
    wixId: 'b95e47ac-c0f2-4e60-9ca2-9300a6188c8c',
    fecha: '2024-07-15',
    titulo: "Nova aliança estratègica amb 'Tecnología para Todos' per a la inclusió digital",
    resumen:
      "Hem signat un acord de col·laboració amb l’ONG 'Tecnología para Todos' per impulsar l’alfabetització digital en comunitats desfavorides.",
    imagen: '/img/actualidad/tecnologia-para-todos.png',
    publicada: false,
    cuerpo: [
      p("Aquesta emocionant aliança permetrà a la nostra fundació ampliar el seu abast en l’àmbit de la inclusió digital. Juntament amb 'Tecnología para Todos', implementarem centres d’accés a internet i oferirem cursos gratuïts d’informàtica bàsica i avançada en diverses localitats. L’objectiu és reduir la bretxa digital i proporcionar eines essencials per al desenvolupament personal i professional. Els primers centres pilot s’inauguraran a l’octubre d’aquest any."),
    ],
  },
  {
    slug: 'historia-de-maria',
    wixId: '26111fe0-34e3-400b-bb08-540ae0b08b5c',
    fecha: '2024-07-12',
    titulo: 'Testimoni: La història de Maria i com va trobar un nou començament',
    resumen:
      'Coneix la inspiradora història de Maria, una de les nostres beneficiàries, que gràcies al suport de la fundació ha aconseguit reconstruir la seva vida i trobar una feina estable.',
    imagen: '/img/actualidad/historia-de-maria.png',
    publicada: false,
    cuerpo: [
      p('Maria va arribar a la nostra fundació fa un any, afrontant una situació de gran vulnerabilitat. Mitjançant el nostre programa de suport integral, que inclou assessorament psicològic, formació laboral i ajuda per a la recerca de feina, Maria ha aconseguit superar els seus reptes. Avui treballa com a assistent administrativa i és un exemple de resiliència i determinació. La seva història ens motiva a seguir treballant cada dia per oferir esperança i oportunitats a qui més ho necessita.'),
    ],
  },
  {
    slug: 'informe-anual-impacto-2023',
    wixId: 'f9f23da4-f1ef-4401-a13b-6d4041a35795',
    fecha: '2024-07-11',
    titulo: 'Informe Anual d’Impacte 2023: Un Any de Transformació i Creixement',
    resumen:
      'Presentem el nostre informe anual d’impacte, que detalla els assoliments, els reptes i el progrés dels nostres programes durant l’any 2023.',
    imagen: '/img/actualidad/informe-anual-2023.png',
    publicada: false,
    cuerpo: [
      p('L’Informe Anual d’Impacte 2023 resumeix un any de feina intensa i dedicació. Hi destaquem com els nostres programes han beneficiat més de 5.000 persones, l’expansió de les nostres iniciatives a noves regions i el reforç de les nostres aliances estratègiques. També tractem els reptes afrontats i les nostres projeccions de futur. Convidem tots els nostres col·laboradors i el públic en general a descarregar l’informe complet des de la nostra pàgina web per conèixer en detall l’impacte del seu suport.'),
    ],
  },
  {
    slug: 'unete-equipo-voluntarios',
    wixId: '6305a8c7-6497-4b96-a3c0-a35637978f84',
    fecha: '2024-07-08',
    titulo: '¡Uneix-te al nostre equip de voluntariat! La teva ajuda marca la diferència',
    resumen:
      'Busquem persones compromeses i apassionades que vulguin dedicar el seu temps i talent a les nostres causes. Converteix-te en voluntari!',
    imagen: '/img/actualidad/unete-voluntarios.png',
    publicada: false,
    cuerpo: [
      p('El voluntariat és el cor de la nostra fundació. Si tens ganes de contribuir a la comunitat, d’aprendre noves habilitats i de conèixer gent increïble, t’invitem a unir-te al nostre equip. Oferim diverses oportunitats de voluntariat, des del suport en esdeveniments i campanyes fins a mentories i assistència en els nostres programes diaris. No es requereix experiència prèvia, només ganes d’ajudar. Visita la nostra secció de voluntariat per conèixer les vacants disponibles i com pots inscriure’t.'),
    ],
  },

  // ---- Ocultas: duplicados más antiguos de las noticias publicadas ----
  {
    slug: 'beneficios-fiscales-donar-fundacion-espana-2024',
    wixId: 'acbb636a-4c91-4d98-8a0a-10444073ce80',
    fecha: '2024-01-10',
    titulo: 'Beneficis fiscals de donar a una fundació a Espanya',
    resumen:
      'Descobreix els avantatges fiscals per a particulars i empreses en fer donacions a fundacions i ONG a Espanya, fomentant la solidaritat.',
    imagen: '/img/actualidad/beneficios-fiscales-2.png',
    publicada: false,
    cuerpo: [
      p('Donar a una fundació a Espanya no només és un acte de solidaritat, sinó que també comporta importants beneficis fiscals, tant per a persones físiques com jurídiques. La legislació espanyola preveu deduccions a l’Impost sobre la Renda de les Persones Físiques (IRPF) i a l’Impost sobre Societats per a les donacions fetes a entitats sense ànim de lucre declarades d’utilitat pública. Aquestes deduccions varien en percentatge i límits, i incentiven la participació ciutadana i empresarial en el sosteniment de projectes socials. És recomanable informar-se sobre la normativa vigent i els requisits específics per poder aplicar aquests avantatges fiscals, maximitzant així l’impacte de la donació.'),
    ],
  },
  {
    slug: 'como-colaborar-fundacion-social-barcelona-2023',
    wixId: '21265dee-14bb-4361-b807-2d768a87af6a',
    fecha: '2023-12-01',
    titulo: 'Com col·laborar amb una fundació social a Barcelona',
    resumen:
      'Guia pràctica sobre les diferents formes en què particulars i empreses poden contribuir al treball de les fundacions socials a Barcelona.',
    imagen: '/img/actualidad/colaborar-fundacion-barcelona-2.png',
    publicada: false,
    cuerpo: [
      p('Col·laborar amb una fundació social a Barcelona és una excel·lent manera de contribuir al benestar de la comunitat i de donar suport a causes importants. Hi ha múltiples vies per fer-ho, des del voluntariat, oferint temps i habilitats, fins a la realització de donacions econòmiques puntuals o periòdiques. Les empreses hi poden participar mitjançant programes de responsabilitat social corporativa, patrocinis o donacions en espècie. És fonamental investigar i triar una fundació la missió i els valors de la qual s’alineïn amb els propis, assegurant-se que el seu treball tingui un impacte real i transparent en la societat barcelonina. Cada contribució, gran o petita, marca una diferència significativa.'),
    ],
  },
  {
    slug: 'apoyo-emocional-jovenes-vulnerables-2023',
    wixId: '32b8534b-e8d7-4f23-a96e-2188aef4e0d0',
    fecha: '2023-11-15',
    titulo: 'Suport emocional per a joves en situació de vulnerabilitat',
    resumen:
      'Analitzem la importància del suport emocional i les estratègies efectives per acompanyar joves que afronten situacions de vulnerabilitat.',
    imagen: '/img/actualidad/apoyo-emocional-jovenes-2.png',
    publicada: false,
    cuerpo: [
      p('Els joves en situació de vulnerabilitat sovint afronten reptes significatius que afecten el seu benestar emocional i el seu desenvolupament. Proporcionar un suport emocional adequat és crucial per ajudar-los a construir resiliència, desenvolupar habilitats d’afrontament i fomentar una autoestima saludable. Això inclou l’accés a teràpies psicològiques, programes de mentoria, espais segurs per a l’expressió i activitats que promoguin la connexió social. Les fundacions i les organitzacions socials tenen un paper vital en la implementació d’aquests programes, oferint un entorn de confiança i recursos especialitzats que permeten als joves superar adversitats i construir un futur més prometedor.'),
    ],
  },
  {
    slug: 'como-ayuda-el-arte-transformacion-social',
    wixId: 'e9378108-7336-4fdb-b4ef-47e6d820c2b4',
    fecha: '2023-10-26',
    titulo: 'Com ajuda l’art en processos de transformació social',
    resumen:
      'Explorem el poder de l’art com a eina per fomentar el canvi social, la inclusió i el desenvolupament comunitari en diversos contextos.',
    imagen: '/img/actualidad/arte-transformacion-social-2.png',
    publicada: false,
    cuerpo: [
      p('L’art, en les seves múltiples expressions, ha demostrat ser una poderosa eina per a la transformació social. Des del teatre comunitari fins als murals urbans, les pràctiques artístiques poden generar espais de diàleg, reflexió crítica i empoderament. En implicar individus i comunitats en processos creatius, l’art facilita l’expressió d’identitats, la superació de traumes i la construcció de narratives col·lectives que impulsen el canvi. En contextos de vulnerabilitat, l’art ofereix una via per a la resiliència, la cohesió social i la reivindicació de drets, convertint-se en un catalitzador essencial per al desenvolupament humà i la justícia social.'),
    ],
  },

  // ---- Ocultas: relleno de plantilla sin relación con la Fundación ----
  ...([
    ['energias-renovables', 'bf90cbce-d46f-49b0-9b42-7354049db602', '2023-10-26', 'Innovació en Energies Renovables: El Futur Sostenible', 'energias-renovables.png'],
    ['energia-solar', '661b4a3c-487e-4c7a-b82f-8971ec1a8d62', '2023-10-26', 'Innovació en Energia Solar: Nous Panells Fotovoltaics d’Alta Eficiència', 'energia-solar.png'],
    ['criptomonedas-2023', 'dc81c840-d769-4515-b9c4-87d2a5690fb8', '2023-10-25', 'Guia Completa per Invertir en Criptomonedes el 2023', 'criptomonedas.png'],
    ['ia-medicina-moderna', 'c52252d4-ee9f-41bc-9369-99ce7b2714e8', '2023-10-25', 'L’Impacte de la Intel·ligència Artificial en la Medicina Moderna', 'ia-medicina.png'],
    ['ia-medicina-moderna-2', 'a3518d00-032e-4b1c-a3a5-c18d1e5e4f2a', '2023-10-24', 'L’Impacte de la Intel·ligència Artificial en la Medicina Moderna', 'ia-medicina-2.png'],
    ['tendencias-viaje-2024', '2d46005c-455f-4c27-ab30-412fe194db47', '2023-10-24', 'Tendències de Viatge per al 2024: Destinacions Sostenibles i Experiències Immersives', 'tendencias-viaje.png'],
    ['turismo-sostenible', '2b034752-d8a7-4473-bab8-ddf5798a9ef9', '2023-10-23', 'Turisme Sostenible: Viatjar amb Consciència i Respecte', 'turismo-sostenible.png'],
    ['futuro-trabajo-remoto', 'd78b6822-016d-4628-b18d-06fa5cc632fd', '2023-10-23', 'El Futur del Treball a Distància: Reptes i Oportunitats per a les Empreses', 'trabajo-remoto.png'],
  ] as const).map(([slug, wixId, fecha, titulo, img]) => ({
    slug,
    wixId,
    fecha,
    titulo,
    resumen: '',
    imagen: `/img/actualidad/${img}`,
    publicada: false,
    cuerpo: [],
  })),
]

export const noticiasPublicadas = noticias
  .filter((n) => n.publicada)
  .sort((a, b) => b.fecha.localeCompare(a.fecha))

export function noticiaPorSlug(slug: string) {
  return noticiasPublicadas.find((n) => n.slug === slug)
}

export function formatearFecha(iso: string) {
  return new Intl.DateTimeFormat('ca-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(iso + 'T12:00:00'))
}
