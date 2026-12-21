import { notFound } from 'next/navigation'

// Cualquier dirección que no existe muestra la página 404 de su idioma.
export default function Resto() {
  notFound()
}
