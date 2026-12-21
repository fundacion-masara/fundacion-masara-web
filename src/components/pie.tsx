import Image from 'next/image'
import Link from '@/components/enlace'
import { navegacionPie as navEs, sitio } from '@/content/sitio'
import { navegacionPie as navCa, textosSitio as sitioCa } from '@/content/ca/sitio'
import { navegacionPie as navEn, textosSitio as sitioEn } from '@/content/en/sitio'
import { textos } from '@/content/textos'
import { elegir, type Idioma } from '@/lib/idioma'
import { Hilos } from './costura'
import { Redes } from './redes'

const enlace =
  'rounded-card text-ink-2 underline-offset-4 transition-colors hover:text-accent hover:underline active:text-granate focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus'

/** Pie en mástil: el logo grande sobre los enlaces, la dirección y la línea legal. */
export function Pie({ lang }: { lang: Idioma }) {
  const t = textos(lang).comun
  const secciones = elegir(lang, { es: navEs, ca: navCa, en: navEn })
  return (
    <footer className="w-full bg-paper-2">
      <Hilos />
      <div className="container pb-xl pt-2xl">
        <div className="grid gap-2xl lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link
              href="/"
              aria-label={t.inicioLogo}
              className="inline-block rounded-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
            >
              <Image src="/img/marca/logo-footer.png" alt="" width={320} height={160} className="h-auto w-44 md:w-52" />
            </Link>
            <p className="mt-md max-w-[34ch] text-ink-2">{elegir(lang, { es: sitio.lema, ca: sitioCa.lema, en: sitioEn.lema })}</p>
          </div>

          <nav aria-label={t.secciones} className="lg:col-span-3">
            <ul className="grid grid-cols-2 gap-x-lg gap-y-xs">
              {secciones.map((e) => (
                <li key={e.href}>
                  <Link href={e.href} className={enlace}>
                    {e.texto}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-md lg:col-span-4">
            <address className="not-italic text-ink-2">
              {sitio.direccion}
              <br />
              <a href={`mailto:${sitio.email}`} className={enlace}>
                {sitio.email}
              </a>
            </address>
            <Redes className="text-ink" fondo="bg-paper" lang={lang} />
          </div>
        </div>

        {/* Los Objetivos de Desarrollo Sostenible, pequeños y centrados al pie */}
        <div className="mt-xl flex justify-center">
          <Image src="/img/marca/ods.png" alt={t.ods} width={260} height={90} className="h-auto w-14" />
        </div>

        <div className="mt-lg flex flex-col gap-md border-t border-rule pt-lg text-sm text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {lang === 'ca' ? 'Fundació Masara Karuna' : sitio.nombre}
          </p>
          <ul className="flex gap-lg">
            <li>
              <Link href="/legal" className={enlace}>
                {t.avisoLegal}
              </Link>
            </li>
            <li>
              <Link href="/privacy" className={enlace}>
                {t.privacidad}
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
