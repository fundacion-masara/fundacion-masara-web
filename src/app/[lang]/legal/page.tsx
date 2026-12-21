import type { Metadata } from 'next'
import { TextoLegal } from '@/components/texto-legal'
import { elegir, idiomaDe } from '@/lib/idioma'
import { sitio } from '@/content/sitio'

const titulos = { es: 'Aviso Legal', ca: 'Avís legal', en: 'Legal Notice' }

export async function generateMetadata(props: PageProps<'/[lang]/legal'>): Promise<Metadata> {
  return { title: elegir(await idiomaDe(props.params), titulos), robots: { index: false } }
}

const F = 'FUNDACIÓN MASARA KARUNA'

export default async function AvisoLegal(props: PageProps<'/[lang]/legal'>) {
  const lang = await idiomaDe(props.params)
  return (
    <TextoLegal titulo={elegir(lang, titulos)} lang={lang}>
      <h2>1. Objeto</h2>
      <p>
        El presente aviso legal regula el uso y utilización del sitio web de la {F} ({sitio.url}/), del que es titular{' '}
        {F} (en adelante, la FUNDACIÓN).
      </p>
      <p>
        La navegación por el sitio web de {F} le atribuye la condición de USUARIO del mismo y conlleva su aceptación plena y
        sin reservas de todas y cada una de las condiciones publicadas en este aviso legal, advirtiendo de que dichas
        condiciones podrán ser modificadas sin notificación previa por parte de {F}, en cuyo caso se procederá a su
        publicación y aviso con la máxima antelación posible.
      </p>
      <p>
        Por ello es recomendable leer atentamente su contenido en caso de desear acceder y hacer uso de la información y de
        los servicios ofrecidos desde este sitio web.
      </p>
      <p>
        El usuario, además, se obliga a hacer un uso correcto del sitio web de conformidad con las leyes, la buena fe, el
        orden público, los usos del tráfico y el presente Aviso Legal, y responderá frente {F} o frente a terceros, de
        cualesquiera daños y perjuicios que pudieran causarse como consecuencia del incumplimiento de dicha obligación.
      </p>
      <p>
        Cualquier utilización distinta a la autorizada está expresamente prohibida, pudiendo {F} denegar o retirar el
        acceso y su uso en cualquier momento.
      </p>

      <h2>2. Identificación</h2>
      <p>
        {F}, en cumplimiento de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de
        Comercio Electrónico, le informa:
      </p>
      <ul>
        <li>
          <strong>Titular:</strong> {F}
        </li>
        <li>
          <strong>Dirección:</strong> Rambla de Catalunya, nº 135, Piso 4, Puerta 1ª, 08008 Barcelona
        </li>
        <li>
          <strong>NIF:</strong> {sitio.nif}
        </li>
        {/* Dato público del buscador de fundaciones del Ministerio de Justicia (consultado el 17/12/2026). */}
        <li>
          <strong>Registro:</strong> inscrita en el Registro de Fundaciones de competencia estatal (Ministerio de Justicia) con el
          número 3160JUS, el 18 de agosto de 2026
        </li>
      </ul>

      <h2>3. Comunicaciones</h2>
      <p>Para comunicarse con nosotros, ponemos a su disposición diferentes medios de contacto que detallamos a continuación:</p>
      <p>
        Correo electrónico: <a href={`mailto:${sitio.email}`}>{sitio.email}</a>
      </p>
      <p>
        Todas las notificaciones y comunicaciones entre los usuarios y {F} se considerarán eficaces, a todos los efectos,
        cuando se realicen a través de cualquier medio de los detallados anteriormente.
      </p>

      <h2>4. Condiciones de acceso y utilización</h2>
      <p>
        El sitio web y sus servicios son de acceso libre y gratuito. No obstante, {F} puede condicionar la utilización de
        algunos de los servicios ofrecidos en su web a la previa cumplimentación del correspondiente formulario.
      </p>
      <p>
        El usuario garantiza la autenticidad y actualidad de todos aquellos datos que comunique a {F} y será el único
        responsable de las manifestaciones falsas o inexactas que realice.
      </p>
      <p>El usuario se compromete expresamente a hacer un uso adecuado de los contenidos y servicios de {F} y a no emplearlos para:</p>
      <ul>
        <li>
          Difundir contenidos delictivos, violentos, pornográficos, racistas, xenófobos, ofensivos, de apología del
          terrorismo o, en general, contrarios a la ley o al orden público.
        </li>
        <li>
          Introducir en la red virus informáticos o realizar actuaciones susceptibles de alterar, estropear, interrumpir o
          generar errores o daños en los documentos electrónicos, datos o sistemas físicos y lógicos de {F} o de terceras
          personas; así como obstaculizar el acceso de otros usuarios al sitio web y a sus servicios mediante el consumo
          masivo de los recursos informáticos a través de los cuales {F} presta sus servicios.
        </li>
        <li>
          Intentar acceder a las cuentas de correo electrónico de otros usuarios o a áreas restringidas de los sistemas
          informáticos de {F} o de terceros y, en su caso, extraer información.
        </li>
        <li>
          Vulnerar los derechos de propiedad intelectual o industrial, así como violar la confidencialidad de la información
          de {F} o de terceros.
        </li>
        <li>Suplantar la identidad de cualquier otro usuario.</li>
        <li>
          Reproducir, copiar, distribuir, poner a disposición de, o cualquier otra forma de comunicación pública, transformar
          o modificar los contenidos, a menos que se cuente con la autorización del titular de los correspondientes derechos
          o ello resulte legalmente permitido.
        </li>
        <li>
          Recabar datos con finalidad publicitaria y de remitir publicidad de cualquier clase y comunicaciones con fines de
          venta u otras de naturaleza comercial sin que medie su previa solicitud o consentimiento.
        </li>
      </ul>

      <h2>5. Propiedad intelectual</h2>
      <p>
        Todos los contenidos del sitio web, incluyendo, a título enunciativo y no limitativo, los textos, fotografías,
        gráficos, imágenes, iconos, tecnología, software, así como su diseño gráfico y códigos fuente, constituyen una obra
        cuya propiedad pertenece a {F} o a sus licenciantes, sin que puedan entenderse cedidos al usuario ninguno de los
        derechos de explotación sobre los mismos más allá de lo estrictamente necesario para el correcto uso de la web.
      </p>
      <p>
        En definitiva, los usuarios que accedan a este sitio web pueden visualizar los contenidos y efectuar, en su caso,
        copias privadas autorizadas siempre que los elementos reproducidos no sean cedidos posteriormente a terceros, ni se
        instalen a servidores conectados a redes, ni sean objeto de ningún tipo de explotación.
      </p>
      <p>
        Asimismo, todas las marcas, nombres comerciales o signos distintivos de cualquier clase que aparecen en el sitio web
        son propiedad de {F} o de sus licenciantes, sin que pueda entenderse que el uso o acceso al mismo atribuya al usuario
        derecho alguno sobre los mismos.
      </p>
      <p>
        La distribución, modificación, transformación, cesión o comunicación pública, traducción, extracción o reutilización
        de los contenidos, así como su incorporación a otros sitios, servicios, repositorios o bases de datos y cualquier
        otro acto que no haya sido expresamente autorizado por el titular de los derechos de explotación quedan prohibidos.
      </p>

      <h2>6. Enlaces y responsabilidad</h2>
      <p>
        El establecimiento de un hiperenlace no implica en ningún caso la existencia de relaciones entre {F} y el
        propietario del sitio web en la que se establezca, ni la aceptación y aprobación por parte de {F} de sus contenidos
        o servicios.
      </p>
      <p>
        {F} no se responsabiliza del uso que cada usuario les dé a los materiales puestos a disposición en este sitio web ni
        de las actuaciones que realice en base a los mismos.
      </p>
      <p>
        Se prohíbe el framing o inline linking que permita mostrar los Contenidos como parte de un sitio ajeno, así como el
        uso de enlaces que generen confusión sobre la titularidad.
      </p>

      <h2>7. Minería de textos y datos (TDM) e inteligencia artificial</h2>
      <p>
        {F} se reserva expresamente los derechos exclusivos sobre la reproducción, extracción, reutilización, procesamiento
        y análisis de los contenidos de esta web, incluidos textos, datos, imágenes y cualquier otro material, con fines de
        minería de textos y datos (TDM), entendida como toda técnica analítica automatizada destinada a extraer y analizar
        textos y datos en formato digital para generar información, patrones, tendencias, correlaciones o elementos
        similares. Esta reserva se formula de manera expresa y, cuando sea técnicamente posible, también mediante medios
        legibles por máquina (p. ej., instrucciones en el sitio, metadatos u otros mecanismos técnicos equivalentes) a fin
        de oponerse al uso de los Contenidos con fines de TDM por terceros.
      </p>
      <p>
        Queda prohibido el acceso, recopilación o extracción automatizada de contenidos mediante bots, spiders, scrapers, o
        cualquier herramienta similar, así como la extracción sistemática o masiva de datos, con independencia de que el fin
        sea comercial o no, salvo autorización previa y por escrito.
      </p>
      <p>
        Asimismo, queda prohibido el uso de dichos contenidos para el desarrollo, entrenamiento, prueba, ajuste o mejora de
        sistemas de inteligencia artificial (IA), incluyendo, pero no limitándose a modelos de aprendizaje automático, redes
        neuronales, algoritmos predictivos o cualquier otra tecnología relacionada con IA, sin la previa autorización expresa
        y por escrito de {F}.
      </p>
      <p>
        Se prohíbe eludir, neutralizar o manipular medidas técnicas de protección, limitación de acceso o instrucciones del
        sitio relativas al uso automatizado.
      </p>
      <p>
        {/* En Wix el canal estaba sin rellenar ("______"); se usa el email general. */}
        Para obtener autorización o licencias de uso (incluyendo TDM/IA), el interesado deberá solicitarla a través de{' '}
        <a href={`mailto:${sitio.email}`}>{sitio.email}</a>, indicando el alcance, finalidad, tecnología empleada y período
        de uso.
      </p>

      <h2>8. Exclusión de garantías y de responsabilidad en el acceso y la utilización</h2>
      <p>
        El contenido del presente sitio web es de carácter general y tiene una finalidad meramente informativa, sin que se
        garantice plenamente el acceso a todos los contenidos, ni su exhaustividad, corrección, vigencia o actualidad, ni su
        idoneidad o utilidad para un objetivo específico.
      </p>
      <p>
        {F} excluye, hasta donde permite el ordenamiento jurídico, cualquier responsabilidad por los daños y perjuicios de
        toda naturaleza derivados de:
      </p>
      <ul>
        <li>
          La imposibilidad de acceso al sitio web o la falta de veracidad, exactitud, exhaustividad y/o actualidad de los
          contenidos, así como la existencia de vicios y defectos de toda clase de los contenidos transmitidos, difundidos,
          almacenados, puestos a disposición, a los que se haya accedido a través del sitio web o de los servicios que se
          ofrecen.
        </li>
        <li>
          La presencia de virus o de otros elementos en los contenidos que puedan producir alteraciones en los sistemas
          informáticos, documentos electrónicos o datos de los usuarios.
        </li>
        <li>
          El incumplimiento de las leyes, la buena fe, el orden público, los usos del tráfico y el presente aviso legal como
          consecuencia del uso incorrecto del sitio web. En particular, y a modo ejemplificativo, {F} no se hace responsable
          de las actuaciones de terceros que vulneren derechos de propiedad intelectual e industrial, secretos empresariales,
          derechos al honor, a la intimidad personal y familiar y a la propia imagen, así como la normativa en materia de
          competencia desleal y publicidad ilícita.
        </li>
      </ul>
      <p>
        Asimismo, {F} declina cualquier responsabilidad respecto a la información que se halle fuera de esta web y no sea
        gestionada directamente por nuestro webmaster. La función de los links que aparecen en esta web es exclusivamente la
        de informar al usuario sobre la existencia de otras fuentes susceptibles de ampliar los contenidos que ofrece este
        sitio web. {F} no garantiza ni se responsabiliza del funcionamiento o accesibilidad de los sitios enlazados; ni
        sugiere, invita o recomienda la visita a los mismos, por lo que tampoco será responsable del resultado obtenido. {F}{' '}
        no se responsabiliza del establecimiento de hipervínculos por parte de terceros.
      </p>

      <h2>9. Procedimiento en caso de realización de actividades de carácter ilícito</h2>
      <p>
        En el caso de que cualquier usuario o un tercero considere que existen hechos o circunstancias que revelen el
        carácter ilícito de la utilización de cualquier contenido y/o de la realización de cualquier actividad en las páginas
        web incluidas o accesibles a través del sitio web, deberá enviar una notificación a {F} identificándose debidamente
        y especificando las supuestas infracciones.
      </p>

      <h2>10. Publicaciones</h2>
      <p>
        La información administrativa facilitada a través del sitio web no sustituye la publicidad legal de las leyes,
        normativas, planes, disposiciones generales y actos que tengan que ser publicados formalmente a los diarios oficiales
        de las administraciones públicas, que constituyen el único instrumento que da fe de su autenticidad y contenido. La
        información disponible en este sitio web debe entenderse como una guía sin propósito de validez legal.
      </p>

      <h2>11. Legislación aplicable</h2>
      <p>Las condiciones presentes se regirán por la legislación española vigente. La lengua utilizada será el Castellano.</p>
    </TextoLegal>
  )
}
