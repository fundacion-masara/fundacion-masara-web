import { permanentRedirect } from 'next/navigation'
import { programaPorSlug } from '@/content/programas'

// Todos los programas viven en /programas/detalle (como en la web original).
// /programas/<slug> salta a su apartado; las rutas viejas de Wix (/programas/:id,
// /programas/weaving-futures…) van al principio de la página.
export default async function Programa(props: PageProps<'/programas/[slug]'>) {
  const { slug } = await props.params
  permanentRedirect(programaPorSlug(slug) ? `/programas/detalle#${slug}` : '/programas/detalle')
}
