/** Un duelo escrito : solo texto propio ; las fotos, la tabla, el veredicto y « para quién » los pone la plantilla con los datos.
 *  `D` da a los textos los dos modelos y sus versiones comparadas, para no copiar cifras a mano. */
import { defineGuide, type Helpers, type FAQ } from '../lib/guide-types';
import { modelo, entrada, ayudaEntrada } from '../lib/engine/autoplus';

export const cara = (id: string) => { const m = modelo(id), v = entrada(m); return { m, v, a: ayudaEntrada(m), precio: v.precio ?? 0, tarifa: m.tarifa ?? NaN }; };
type C = ReturnType<typeof cara>;
type Fn<R> = (h: Helpers, a: C, b: C) => R;
interface Duelo { a: string; b: string; order: number; nav: string; card: string; title: string; description: string; h1: string; intro: Fn<string>; resume: Fn<string>; faqs: Fn<FAQ[]>; body: Fn<string>; related?: string[] }
export function duelo(d: Duelo) {
  const id = `${d.a}-vs-${d.b}`; const con = <R,>(f: Fn<R>) => (h: Helpers) => f(h, cara(d.a), cara(d.b));
  const { a, b, order } = d;
  return defineGuide({
    id, group: 'comparar', order, tipo: 'duelo', duelo: [a, b], sources: [...new Set([modelo(a).fuente, modelo(b).fuente, 'idae', 'boe_rd609', 'lista_blanca'])], related: d.related ?? [a, b, 'comparar', 'todos-los-modelos'],
    es: { slug: id, nav: d.nav, card: d.card, title: d.title, description: d.description, h1: d.h1, intro: con(d.intro), resume: con(d.resume), faqs: con(d.faqs), body: con(d.body) },
  });
}
