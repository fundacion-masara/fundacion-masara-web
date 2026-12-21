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
    titulo: 'Costura, creativitat i benestar: 20 joves de la mà de Superacció',
    resumen:
      'Cada dimarts, vint joves del projecte de Superacció que afronten situacions de vulnerabilitat es reuneixen a ESPAI amb tres acompanyants per aprendre costura, crear projectes tèxtils i compartir un procés d’aprenentatge en grup.',
    imagen: '/img/actualidad/costura-jovenes-superaccio.jpg',
    imagenAlt: 'Mans que tallen tela amb unes tisores durant una sessió de costura',
    publicada: true,
    etiquetas: ['Juventud', 'Costura', 'Aprendizaje', 'Superaccio'],
    cuerpo: [
      p('Teles, fils, agulles i moltes idees es troben cada dimarts a ESPAI. Vint joves i tres acompanyants participen en sessions de costura en què elaboren petits projectes tèxtils i aprenen fent.'),
      p('Cada jove arriba amb el seu propi ritme, les seves preguntes i la seva manera de crear. L’equip acompanya el procés amb escolta i atenció a cada persona. La costura ofereix una oportunitat per practicar un ofici, expressar-se i guanyar confiança al costat del grup.'),
      p('Aquesta col·laboració amb Superacció reflecteix com entenem l’aprenentatge a la Fundació Masara Karunâ: un espai compartit en què les capacitats de cada persona tenen lloc i el treball col·lectiu també construeix vincles.'),
      p('La fotografia i les dades de les sessions procedeixen d’una publicació de Fundació Masara a Instagram del 23 de novembre de 2026.'),
    ],
  },
  {
    slug: 'cuando-un-hombre-cose',
    wixId: '1c703639-11de-444f-9d31-623b62a8b0b0',
    fecha: '2026-09-18',
    titulo: 'Quan un home cus (i el teixit social s’enforteix)',
    resumen:
      'Un innovador taller de costura a Madrid empodera joves migrants africans, no només ensenyant-los un ofici, sinó també fomentant la integració social i el desenvolupament personal a través de la creativitat i el treball en comunitat.',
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
      p('Sovint, quan parlem d’inclusió social, ho fem des del que falta: formació, feina, xarxes de suport, oportunitats. I sí, tot això és necessari, però hi ha una altra manera d’abordar-ho, potser més incòmoda, perquè ens obliga a mirar d’una altra manera: la pregunta no és només què necessita aquesta persona, sinó què ja té i, sobretot, què pot arribar a construir si troba el context adequat.'),
      p('Aquesta va ser la pregunta que va moure un projecte de la Fundació Masara Karuna amb un grup de joves arribats de diferents països d’Àfrica. Dotze nois, quatre mesos i una màquina de cosir com a punt de partida. La iniciativa, creada originalment pel psicòleg Carlos Mogollón, no es va aplicar aquí de manera genèrica; la seva adaptació per a aquest grup concret va ser un treball conjunt entre ell i l’equip de la fundació, ajustant cada peça del procés a les realitats, edats i trajectòries dels participants.'),
      p('Perquè, encara que soni paradoxal, la costura no va ser només un ofici, va ser el vehicle; la destinació real era una altra: aprendre a aprendre, guanyar autonomia, construir vincles, recompondre l’autoestima i, de passada, obrir una porta cap al futur.'),
      h2('Començar des de zero (i el que això desperta)'),
      p('Situem-nos: parlem de joves amb trajectòries diverses, històries personals molt diferents, bagatges que no es poden encasellar. En molts països africans hi ha una tradició tèxtil masculina molt arrelada, lligada a la sastreria i a l’ofici, però en aquest grup, excepte algunes excepcions, la majoria mai no havia tocat una màquina de cosir.'),
      p('Així que van començar des del principi. Van aprendre a encendre la màquina, a dominar el pedal, a enfilar l’agulla; després, a llegir patrons, tallar amb precisió i ensamblar peces. Es van equivocar molt i també van aprendre a gestionar l’error, que és una de les habilitats més difícils i valuoses.'),
      p('Amb el temps, van arribar a confeccionar peces de roba completes. Sols. De principi a fi. Però el que realment importava no era demostrar que els homes també poden cosir; això és un estereotip, sí, però no era el centre. El nucli de la qüestió era un altre:'),
      { tipo: 'cita', texto: 'Què passa quan poses un jove davant d’una cosa totalment nova, en un entorn segur, i li permets descobrir de què és capaç?' },
      h2('El moment en què tot canvia'),
      p('Al principi, com en qualsevol aprenentatge, predominen la maldestresa i la frustració. El fil que s’embolica, el pedal que s’accelera, el patró que no encaixa, la peça que es descosa i cal repetir.'),
      p('Però en algun punt, gairebé sense avisar, arriba el primer petit èxit. La primera costura recta. La primera peça que pren forma. La primera vegada que algú resol un problema ell sol. I aleshores, de sobte, l’impossible es torna possible.'),
      p('La memòria del projecte recull aquesta evolució amb xifres: el pas del maneig bàsic d’eines a l’execució de patrons complexos, màniges, collarets, butxaques i acabats d’alta precisió. Però hi ha una evolució que cap informe no pot captar del tot.'),
      p('És aquell instant en què un noi mira el que ha fet, somriu i pensa: “Això ho he fet jo”. Perquè l’autoestima no es construeix amb paraules boniques, es construeix amb experiència, a més de fets concrets que et demostren que ets capaç.'),
      h2('Joventut i oportunitats: un desafiament estructural'),
      p('Aquest tipus d’experiències no són un luxe, són una necessitat, sobretot si mirem el context. Segons l’Organització Internacional del Treball (OIT), el 20,4% dels joves del món no estudiava, no treballava ni estava en formació el 2023. Estaven fora. Sense xarxa. Sense rumb. Són els anomenats joves NEET.'),
      p('A la Unió Europea, la xifra general és de l’11%, però entre els 20 i els 24 anys puja al 12,8%. I el 24,2% dels joves europeus de 15 a 29 anys està en risc de pobresa o exclusió social.'),
      p('Segons l’Informe Joventut a Espanya 2024, amb dades de l’INE (2023). A Espanya viuen més d’1,6 milions de joves d’entre 15 i 29 anys nascuts a l’estranger. Representen el 21,8 % de la població jove d’aquesta edat.'),
      p('Darrere d’aquesta xifra hi ha persones amb històries, capacitats, coneixements i potencialitats diferents. Un projecte de vida en suspens.'),
      p('No n’hi ha prou amb donar ajudes puntuals; el canvi real exigeix crear oportunitats sostingudes per aprendre, participar i, sobretot, construir autonomia.'),
      h2('Més que un taller: un espai de transformació'),
      p('A la Fundació Masara Karuna ho abordem amb una metodologia concreta, sense espai per a la improvisació: el disseny, l’acompanyament professional i l’avaluació constant en formen part.'),
      p('Amb aquests principis, el projecte es va executar al 100%: 16 sessions, 42 hores d’acompanyament, una assistència mitjana del 69,1%. I, sobretot, un impacte que va transcendir allò tècnic.'),
      p('Perquè no es tracta de dir que la creativitat ho cura tot; seria ingenu. L’exclusió social, els processos migratoris i la salut mental són problemes complexos, amb múltiples capes; però hi ha evidència sòlida, avalada per l’Organització Mundial de la Salut (OMS) després de revisar més de 3.000 estudis, que les activitats artístiques i creatives afavoreixen el benestar, l’expressió emocional i la interacció social, especialment en contextos de vulnerabilitat.'),
      p('Això sí, amb una condició: l’activitat no és la metodologia; el que marca la diferència és el rigor amb què es dissenya, s’aplica i s’avalua. Sense això, és un taller. Amb això, és una intervenció social.'),
      h2('Una jaqueta que explica una història'),
      p('En aquest projecte, la costura va ser el mitjà per treballar diverses dimensions alhora.'),
      lista(
        'Competències tècniques: sòlides, transferibles, reals.',
        'Autonomia: tasques cada cop més complexes, assumides amb criteri propi.',
        'Autoestima: no regalada, sinó guanyada amb cada puntada.',
        'Identitat: un espai per connectar amb l’origen i projectar el futur.',
        'Comunitat: aprendre junts, compartir dificultats i celebrar els èxits dels altres.',
      ),
      p('I tot això va culminar en la confecció d’una jaqueta com a trofeu. Una peça que no era un simple exercici, sinó una peça carregada de simbolisme; cada jaqueta incorporava elements de la història personal del seu creador, de les seves arrels i dels seus objectius. Era, en essència, un relat tèxtil.'),
      p('Perquè integrar-se no hauria de voler dir desaparèixer; és una premissa que ens sembla fonamental.'),
      h2('L’autèntic estereotip que cal enderrocar'),
      p('Potser el prejudici més dany no és que cosir sigui cosa de dones. Això és un clixé, i es desmunta amb fets. El prejudici més profund és un altre: creure que una persona en situació de vulnerabilitat és, sobretot, una persona definida pel que li falta.'),
      p('Quan només mirem les carències, deixem de veure capacitats; quan etiquetem, perdem de vista la persona, i la persona, abans que qualsevol etiqueta, té la capacitat de:'),
      lista('Aprendre.', 'Crear.', 'Equivocar-se i millorar.', 'Treballar.', 'Construir comunitat.'),
      p('Una intervenció social de qualitat no es limita a gestionar l’emergència: ha de saber reconèixer, activar i projectar aquest potencial.'),
      h2('Les xifres darrere de l’experiència'),
      p('Les dades del projecte són positives: evolució emocional favorable en el 80% dels indicadors analitzats; avenços en autoestima, cohesió grupal i projecció de futur; millora sostinguda en l’autonomia tècnica.'),
      p('Però no ens enganyem: dotze participants no resolen l’exclusió juvenil; això no és realista. El que sí demostra aquesta experiència és que una metodologia creativa, estructurada i acompanyada pot generar resultats observables en un grup concret.'),
      p('I això és exactament el que necessita la innovació social: provar - avaluar - aprendre - millorar - compartir.'),
      h2('Una màquina, moltes portes'),
      p('Una màquina de cosir, en el context adequat, pot ser molt més que una eina. Pot ser:'),
      lista(
        'Una oportunitat real d’aprenentatge.',
        'Un espai segur per crear relacions.',
        'Una experiència directa d’autonomia.',
        'Una via per recuperar la confiança.',
        'Un punt de partida per imaginar un altre futur.',
      ),
      p('Això és el que vam veure: no només un grup de nois aprenent a cosir; vam veure joves descobrint que podien aprendre, i això, en realitat, ho canvia tot.'),
      h2('La pregunta que ens queda'),
      p('Aquesta experiència ens deixa una pregunta oberta, que transcendeix l’ofici: quines capacitats estem deixant de veure quan dissenyem projectes socials només des de les necessitats?'),
      p('A la Fundació Masara Karuna volem seguir explorant aquesta pregunta. Amb creativitat, amb acompanyament, amb participació comunitària i, sobretot, amb aliances estratègiques amb empreses, administracions, entitats socials i persones que comparteixin una visió clara:'),
      p('La inclusió va més enllà d’ajudar a superar dificultats puntuals: és co-crear les condicions perquè cada persona desenvolupi el seu màxim potencial. La transformació social no succeeix quan fem coses per a les persones; comença quan aconseguim construir processos amb elles.'),
      p('La història d’aquests nois no acaba amb una jaqueta; aquella va ser només una part del camí. El transcendental va ser el que van descobrir mentre la feien:'),
      lista(
        'Que aprendre sempre és possible.',
        'Que equivocar-se no és fracassar.',
        'Que demanar ajuda també és avançar.',
        'Que, amb oportunitats reals, tots podem construir un futur diferent.',
      ),
      p('El canvi no arriba de cop. Es construeix dia a dia. Puntada a puntada.'),
      h2('I tu, què en penses?'),
      p('Ens agradaria molt conèixer la teva opinió.'),
      lista(
        'I si al Tercer Sector deixéssim de mirar primer el que falta i comencéssim per reconèixer tot el que ja existeix dins de l’ésser?',
        'Com podem, des de les nostres organitzacions i empreses, fomentar espais que posin el potencial de les persones al centre?',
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
    titulo: 'Com l’art impulsa la transformació social i el benestar emocional',
    resumen:
      'Explorem el poder de l’art com a eina per fomentar el canvi social, la inclusió i el desenvolupament comunitari en diversos contextos.',
    imagen: '/img/actualidad/arte-transformacion-social.png',
    publicada: true,
    cuerpo: [
      p('L’art, en les seves múltiples expressions, ha demostrat ser una poderosa eina per a la transformació social. Des de murals comunitaris que narren històries de resiliència fins a tallers de teatre que empoderen grups marginats, les pràctiques artístiques ofereixen espais segurs per a l’expressió, el diàleg i la construcció d’identitats col·lectives. Aquest article aprofundeix en com l’art pot catalitzar el canvi, promoure l’empatia i enfortir el teixit social, abordant temes com la justícia social, la igualtat i la sostenibilitat a través de la creativitat.'),
    ],
  },
  {
    slug: 'apoyo-emocional-jovenes-vulnerables',
    wixId: '2b711e19-f947-4e3b-9343-ea493e9c8e46',
    fecha: '2026-04-30',
    titulo: 'La importància del suport emocional en joves en situació de vulnerabilitat',
    resumen:
      'Analitzem la importància del suport emocional i les estratègies efectives per acompanyar joves que afronten situacions de vulnerabilitat.',
    imagen: '/img/actualidad/apoyo-emocional-jovenes.png',
    publicada: true,
    cuerpo: [
      p('Els joves en situació de vulnerabilitat sovint afronten reptes significatius que afecten el seu benestar emocional i el seu desenvolupament. Aquest article subratlla la necessitat crítica de programes de suport emocional que els proporcionin eines per gestionar l’estrès, construir resiliència i desenvolupar habilitats socials. S’exploren diferents enfocaments, des de la teràpia individual i grupal fins a les mentories i les activitats recreatives, i es destaca com aquestes intervencions poden marcar una diferència substancial en la vida dels joves, ajudant-los a superar adversitats i a construir un futur més prometedor.'),
    ],
  },
  {
    slug: 'como-colaborar-fundacion-social-barcelona',
    wixId: '378b6ddc-84dd-4aba-b3f8-b63c555793d8',
    fecha: '2026-04-30',
    titulo: 'Com col·laborar amb una fundació social a Barcelona: guia pràctica',
    resumen:
      'Guia pràctica per a particulars i empreses interessats a donar suport a causes socials a Barcelona mitjançant la col·laboració amb fundacions locals.',
    imagen: '/img/actualidad/colaborar-fundacion-barcelona.jpg',
    publicada: true,
    cuerpo: [
      p('Barcelona és una ciutat vibrant amb una forta xarxa de fundacions socials que treballen incansablement per millorar la vida dels seus ciutadans. Si estàs buscant com contribuir, ja sigui com a voluntari, donant o mitjançant aliances corporatives, aquest article t’ofereix una guia completa. Detallem els passos per identificar la fundació adequada segons els teus interessos, les diferents formes de col·laboració (des de donacions econòmiques fins al voluntariat de competències) i els beneficis d’implicar-se en el teixit social de la ciutat. Descobreix com el teu suport pot generar un impacte positiu i durador en la comunitat barcelonina.'),
    ],
  },
  {
    slug: 'beneficios-fiscales-donar-fundacion-espana',
    wixId: 'd3a184fb-e3ad-4e3e-be8a-44e6dff5c0ce',
    fecha: '2026-04-30',
    titulo: 'Beneficis fiscals de donar a una fundació a Espanya',
    resumen:
      'Informació clau sobre els avantatges fiscals per a particulars i empreses que fan donacions a fundacions i ONG a Espanya.',
    imagen: '/img/actualidad/beneficios-fiscales.jpg',
    publicada: true,
    cuerpo: [
      p('Donar a una fundació no només és un acte de generositat, sinó que a Espanya també comporta importants beneficis fiscals, tant per a persones físiques com jurídiques. Aquest article desglossa la normativa vigent, explicant com les donacions es poden traduir en deduccions a l’IRPF (Impost sobre la Renda de les Persones Físiques) i a l’Impost de Societats. Es tracten els requisits per aplicar aquestes deduccions, els límits establerts i la documentació necessària per justificar les aportacions. Conèixer aquests incentius pot motivar més persones i empreses a donar suport a causes socials, maximitzant l’impacte de la seva contribució.'),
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
