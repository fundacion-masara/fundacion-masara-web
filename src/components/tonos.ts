/** Colores de la marca (los del logo) que rotan para distinguir programas, valores y cifras. */
export const tonos = ['text-terracota', 'text-verde-oscuro', 'text-blau', 'text-granate']

export const tono = (i: number) => tonos[i % tonos.length]
