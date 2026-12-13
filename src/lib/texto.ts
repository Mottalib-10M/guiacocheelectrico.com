/** Texto para buscar : minúsculas, sin acentos, guiones como espacios (« ë-C3 » se encuentra con « e c3 » o « ec3 »). */
export const limpiar = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[-.#]/g, ' ').replace(/\s+/g, ' ').trim();
/** Índice de búsqueda de un nombre : con y sin espacios. */
export const indice = (s: string) => `${limpiar(s)} ${limpiar(s).replace(/ /g, '')}`;
