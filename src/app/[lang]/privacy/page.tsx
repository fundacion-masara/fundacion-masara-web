import type { Metadata } from 'next'
import { TextoLegal } from '@/components/texto-legal'
import { elegir, idiomaDe } from '@/lib/idioma'
import { sitio } from '@/content/sitio'

const titulos = { es: 'Política de Privacidad', ca: 'Política de privacitat', en: 'Privacy Policy' }

export async function generateMetadata(props: PageProps<'/[lang]/privacy'>): Promise<Metadata> {
  return { title: elegir(await idiomaDe(props.params), titulos), robots: { index: false } }
}

const F = 'FUNDACIÓN MASARA KARUNA'
// Tal cual estaba en Wix. Pendiente de confirmar: el resto de la web usa info@fundacionmasara.org.
const EMAIL_RGPD = 'info@fundacionmasara.org'

export default async function Privacidad(props: PageProps<'/[lang]/privacy'>) {
  const lang = await idiomaDe(props.params)
  return (
    <TextoLegal titulo={elegir(lang, titulos)} lang={lang}>
      <h2>Cláusula informativa de protección de datos personales</h2>
      <p>
        En la {F} nos preocupamos por la transparencia y la protección de datos de las personas que se relacionan con
        nosotros. A estos efectos, le indicamos a continuación los tratamientos de datos personales que efectuamos de
        conformidad con lo establecido en el artículo 13 y, en su caso, 14 del RGPD.
      </p>

      <h2>1. Identidad y datos de contacto del responsable del tratamiento</h2>
      <ul>
        <li>
          <strong>{F}</strong>
        </li>
        <li>
          <strong>NIF:</strong> {sitio.nif}
        </li>
        <li>
          <strong>Domicilio:</strong> Rambla Catalunya 135, Piso 4, Puerta 1
        </li>
        <li>
          <strong>Correo electrónico de contacto:</strong> <a href={`mailto:${EMAIL_RGPD}`}>{EMAIL_RGPD}</a>
        </li>
      </ul>

      <h2>2. Finalidad y legitimación del tratamiento</h2>
      <p>Los datos personales serán tratados para las siguientes finalidades:</p>
      <h3>a) Gestión de colaboradores y proveedores</h3>
      <p>Coordinación de actividades y proyectos; Gestión administrativa y contractual; Comunicaciones profesionales.</p>
      <p>
        <strong>Base jurídica:</strong> Ejecución de contrato o aplicación de medidas precontractuales (art. 6.1.b RGPD).
      </p>
      <h3>b) Gestión de personas beneficiarias</h3>
      <p>
        Organización, desarrollo y seguimiento de las actividades del proyecto; Coordinación con talleristas y terapeutas
        colaboradores.
      </p>
      <p>
        <strong>Base jurídica:</strong> Ejecución de relación jurídica y, en su caso, interés legítimo del responsable en
        garantizar la correcta ejecución del proyecto (art. 6.1.b y 6.1.f RGPD).
      </p>
      <h3>c) Gestión de donaciones</h3>
      <p>
        Tramitación administrativa de donaciones; Emisión de Certificados fiscales conforme a la Ley 49/2002; Cumplimiento
        de obligaciones contables y tributarias.
      </p>
      <p>
        <strong>Base jurídica:</strong> Cumplimiento de obligación legal (art. 6.1.c RGPD) y ejecución de relación jurídica
        (art. 6.1.b RGPD).
      </p>
      <h3>d) Gestión del voluntariado</h3>
      <p>
        Formalización del acuerdo de voluntariado conforme a la Ley 45/2015; Gestión organizativa; Contratación del seguro
        obligatorio.
      </p>
      <p>
        <strong>Base jurídica:</strong> Ejecución de relación jurídica (art. 6.1.b RGPD) y cumplimiento de obligación legal
        (art. 6.1.c RGPD).
      </p>
      <h3>e) Captación y difusión de imágenes</h3>
      <p>Publicación en web, redes sociales y materiales informativos.</p>
      <p>
        <strong>Base jurídica:</strong> Consentimiento expreso del interesado (art. 6.1.a RGPD).
      </p>
      <h3>f) Atención de consultas y comunicaciones</h3>
      <p>
        Gestión de consultas recibidas por correo electrónico, WhatsApp, redes sociales o formulario web. En caso de que sea
        el cliente quien utilice WhatsApp para comunicarse con la compañía, supondrá el consentimiento explícito para su uso
        (RGPD, art. 6.1.a).
      </p>
      <p>
        <strong>Base jurídica:</strong> Consentimiento del interesado (art. 6.1.a RGPD) o aplicación de medidas
        precontractuales (art. 6.1.b RGPD).
      </p>
      <p>
        Los datos solicitados son necesarios para la correcta gestión de la relación y el cumplimiento de obligaciones
        legales. La negativa a facilitarlos podrá impedir la formalización de la relación o la participación en las
        actividades.
      </p>
      <p>En los supuestos en que el tratamiento se base en el consentimiento, la aportación de los datos es voluntaria.</p>
      <p>No se adoptan decisiones automatizadas ni se elaboran perfiles sobre la base de los datos personales facilitados.</p>

      <h2>3. Plazo de conservación de los datos</h2>
      <p>Los datos personales se conservarán:</p>
      <ul>
        <li>Mientras se mantenga la relación contractual con la Fundación.</li>
        <li>Durante los plazos legalmente exigidos en materia fiscal y contable.</li>
        <li>Mientras no se solicite su supresión u oposición, cuando el tratamiento se base en consentimiento.</li>
        <li>
          En el caso de imágenes, hasta la retirada del consentimiento o mientras sean necesarias para la finalidad
          autorizada.
        </li>
      </ul>

      <h2>4. Destinatarios o categorías de destinatarios de los datos</h2>
      <p>Los datos podrán comunicarse a:</p>
      <ul>
        <li>
          Talleristas y terapeutas colaboradores, exclusivamente respecto de personas beneficiarias y cuando sea necesario
          para la ejecución de las actividades.
        </li>
        <li>Entidad aseguradora, respecto de personas voluntarias, para la contratación del seguro obligatorio.</li>
        <li>Administraciones públicas y autoridades competentes, cuando exista obligación legal.</li>
        <li>Plataformas externas de captación de fondos, en caso de gestión de donaciones a través de dichas entidades.</li>
        <li>Prestadores de servicios de almacenamiento de datos personales y de gestión y comunicación empresarial.</li>
      </ul>
      <p>
        La web se aloja en Vercel y los formularios se envían por correo electrónico a la Fundación a través de Resend.
        La web no guarda los formularios: llegan al buzón de correo de la Fundación y Resend conserva un registro de lo enviado. Estos servicios
        intervienen en el alojamiento y el envío técnico de los formularios. Consulta las condiciones de tratamiento de{' '}
        <a href="https://vercel.com/legal/dpa" target="_blank" rel="noopener noreferrer">Vercel</a> y{' '}
        <a href="https://resend.com/legal/dpa" target="_blank" rel="noopener noreferrer">Resend</a>.
      </p>

      <h2>5. Transferencias internacionales de datos</h2>
      <p>Se comunica que están previstas las siguientes transferencias internacionales de datos:</p>
      <h3>WhatsApp Ireland Limited</h3>
      <p>
        Podrá comunicar los datos a WhatsApp LLC (EE. UU.) y a Meta Platforms Inc. al utilizar los servicios de WhatsApp
        Business. Puede consultar información sobre los países de destino de dichas transferencias en:{' '}
        <a href="https://www.whatsapp.com/legal/business-data-processing-terms" target="_blank" rel="noopener noreferrer">
          business-data-processing-terms
        </a>{' '}
        y{' '}
        <a href="https://www.whatsapp.com/legal/business-data-transfer-addendum" target="_blank" rel="noopener noreferrer">
          business-data-transfer-addendum
        </a>
        . Listado de subprocesadores en:{' '}
        <a href="https://www.whatsapp.com/legal/business-subprocessors" target="_blank" rel="noopener noreferrer">
          business-subprocessors
        </a>
        .
      </p>
      <h3>Google Cloud EMEA Limited</h3>
      <p>
        Con domicilio en 70 Sir John Rogerson&apos;s Quay, D02 R296, Dublin 2, Dublin, Irlanda con correo electrónico:
        dpo-google@google.com, como proveedor de servicios alojamiento de datos. Google podrá contratar los servicios de
        terceros para prestar dichos servicios. Los proveedores de Google podrán estar ubicados fuera del EEE,
        consecuentemente, se podrán realizar transferencias internacionales de datos. Dichas transferencias internacionales
        de datos se basarán en una{' '}
        <a href="https://cloud.google.com/terms/alternative-transfer-solution?hl=es-419" target="_blank" rel="noopener noreferrer">
          Decisión de Adecuación
        </a>{' '}
        o en Cláusulas Contractuales Tipo. Puede consultar más información sobre las transferencias internacionales, los
        lugares de destino o listado de subprocesadores en:{' '}
        <a href="https://cloud.google.com/terms/data-processing-addendum?hl=es-419" target="_blank" rel="noopener noreferrer">
          data-processing-addendum
        </a>{' '}
        y{' '}
        <a href="https://cloud.google.com/terms/subprocessors?hl=es-419" target="_blank" rel="noopener noreferrer">
          subprocessors
        </a>
        .
      </p>

      <h2>6. Derechos de las personas interesadas</h2>
      <p>Las personas interesadas pueden ejercer los siguientes derechos:</p>
      <ul>
        <li>Derecho de acceso.</li>
        <li>Derecho de rectificación.</li>
        <li>Derecho de supresión.</li>
        <li>Derecho de oposición.</li>
        <li>Derecho a la limitación del tratamiento.</li>
        <li>Derecho a la portabilidad de los datos.</li>
      </ul>
      <p>
        Cuando el tratamiento se base en el consentimiento, este podrá retirarse en cualquier momento, sin que ello afecte a
        la licitud del tratamiento realizado con anterioridad a su retirada.
      </p>
      <p>
        El ejercicio podrá realizarse mediante solicitud escrita dirigida al domicilio social o al correo electrónico{' '}
        <a href={`mailto:${EMAIL_RGPD}`}>{EMAIL_RGPD}</a>.
      </p>
      <p>
        Si consideran que sus derechos no han sido correctamente atendidos por parte del responsable de tratamiento, las
        personas interesadas pueden presentar reclamación ante la autoridad de control, la Agencia Española de Protección de
        Datos (
        <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer">
          www.aepd.es
        </a>
        ).
      </p>

      <h2>7. Procedencia de los datos</h2>
      <p>Los datos que tratamos en la {F} provienen del propio interesado.</p>
    </TextoLegal>
  )
}
