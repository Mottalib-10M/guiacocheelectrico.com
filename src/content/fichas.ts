/**
 * Fichas de modelo : una página por coche, generada desde params.modelos + el párrafo propio de content/angulos.ts.
 * Las frases que dependen del dato las ELIGE el dato (Lista Blanca, tramo de precio, carga rápida, batería, plazas) :
 * dos fichas no comparten esqueleto de títulos (§6.4, regla 2 de las grandes familias).
 */
import type { PageDef, Helpers, FAQ } from '../lib/guide-types';
import { MODELOS, nombre, entrada, maxAutonomia, ayudaVersion, conPrecio, porInteres, type Modelo, type Lang } from '../lib/engine/autoplus';
import { ANGULOS } from './angulos';
import { TERCERAS } from './terceras';

/** El primer candidato de 50-60 caracteres (título) o 150-160 (descripción) ; si ninguno cabe, el build falla. */
function cabe(cands: string[], min: number, max: number, id: string) {
  const ok = cands.find((c) => c.length >= min && c.length <= max);
  if (!ok) throw new Error(`${id}: ningún candidato entre ${min} y ${max} caracteres : ${cands.map((c) => `${c.length} «${c}»`).join(' | ')}`);
  return ok;
}

const T = (lang: Lang, es: string, en: string) => (lang === 'es' ? es : en);

function ficha(m: Modelo, orden: number): PageDef {
  const A = ANGULOS[m.id];
  const v = entrada(m); const lg = maxAutonomia(m);
  const precio = conPrecio(m);
  const texto = (lang: Lang) => {
    const n = nombre(m);
    const title = cabe(lang === 'es'
      ? [`${n} precio en España 2026: autonomía y ayuda`, `${n} precio 2026: autonomía, batería y Plan Auto+`, `${n} precio España 2026: autonomía, batería, ayuda`, `${n} 2026: precio en España, autonomía y Plan Auto+`, `${n} 2026 en España: precio, autonomía, carga y ayuda`, `${n} 2026: autonomía, batería y ayuda del Plan Auto+`, `${n} España 2026: precio, autonomía, batería y ayuda`]
      : [`${n} price in Spain 2026: range and grant`, `${n} Spain 2026: price, range and Plan Auto+ grant`, `${n} price Spain 2026: range, battery and grant`, `${n} 2026 in Spain: price, range, battery, grant`, `${n} Spain 2026: range, battery, charging and grant`, `${n} in Spain 2026: price, range and Plan Auto+`], 50, 60, m.id);
    const a = ayudaVersion(m, v);
    const ay = precio ? a.ayuda : null;
    const fill = lang === 'es' ? ['', ' Datos de 2026.', ' Fuentes oficiales y fechas.', ' Datos y fuentes de 2026.', ' Cada dato, con su fuente y su fecha.', ' Cada dato con su fuente oficial y su fecha.', ' Datos de diciembre de 2026, cada uno con su fuente.'] : ['', ' 2026 figures.', ' Official sources, dated.', ' 2026 figures and sources.', ' Every figure with its source and date.', ' Every figure with its official source and date.', ' December 2026 figures, each with its source.'];
    const bases = lang === 'es'
      ? [ `${n} en España: precio que anuncia ${m.marca} y qué incluye, ${lg.wltp} km WLTP, batería, carga y ayuda del Plan Auto+ calculada con el BOE.`, `${n} en España: el precio que anuncia ${m.marca} y su letra pequeña, ${lg.wltp} km WLTP, batería, carga y la ayuda del Plan Auto+ según el BOE.`, `${n} en España: el precio de ${m.marca} y su letra pequeña, autonomía de ${lg.wltp} km WLTP, batería, carga rápida y ayuda del Plan Auto+ según el BOE.` ]
      : [ `${n} in Spain: the price ${m.marca} advertises and what it includes, ${lg.wltp} km WLTP, battery, charging and the Plan Auto+ grant from the BOE.`, `${n} in Spain: the price ${m.marca} advertises and its small print, ${lg.wltp} km WLTP range, battery, charging and the Plan Auto+ grant from the BOE.`, `${n} in Spain: ${m.marca}’s advertised price and its small print, ${lg.wltp} km WLTP range, battery, fast charging and the Plan Auto+ grant per the BOE.` ];
    const desc = cabe(fill.flatMap((f) => bases.map((b) => b + f)), 150, 160, m.id);
    const preg: FAQ[] = [...A.preguntas[lang]!, TERCERAS[m.id][lang]!].map(([q, ans]) => ({ q, a: ans }));
    return {
      slug: m.id, nav: n, card: lang === 'es' ? `${precio ? `Desde ${v.precio?.toLocaleString('es-ES')} €` : 'Precio en el configurador'} · ${lg.wltp} km WLTP` : `${precio ? `From €${v.precio?.toLocaleString('en-GB')}` : 'Price in the configurator'} · ${lg.wltp} km WLTP`,
      title, description: desc,
      h1: lang === 'es' ? `${n}: precio en España, autonomía y ayuda del Plan Auto+` : `${n}: price in Spain, range and Plan Auto+ grant`,
      intro: (h: Helpers) => {
        const p = `<strong>${h.eur(v.precio ?? 0)}</strong>`, g = `<strong>${h.eur(ay ?? 0)}</strong>`, lb = m.listaBlanca;
        if (!precio) return T(lang, `El precio del ${n} en España no está en la web de ${m.marca}. Cuando lo tengas, la ${h.a('plan-auto-plus', 'calculadora del Plan Auto+')} te dirá qué ayuda le correspondería.`, `The ${n} price in Spain is not on ${m.marca}’s website. Once you have it, the ${h.a('plan-auto-plus', 'Plan Auto+ calculator')} will tell you the grant it would be due.`);
        if (!a.elegible) return T(lang, `El ${n} cuesta en España ${p} y pasa del tope del Plan Auto+: un particular no recibe ayuda.`, `The ${n} costs ${p} in Spain and is over the Plan Auto+ cap: a private buyer gets no grant.`);
        if (a.base > h.P.autoplus.criterios.limiteBajo) return T(lang, `Con un precio de ${p} en España, el ${n} cae en el tramo bajo del Plan Auto+: ${g} para un particular, si la lista de espera avanza.`, `At ${p} in Spain, the ${n} falls in the lower Plan Auto+ band: ${g} for a private buyer, if the waiting list moves.`);
        if (lb?.bateria) return T(lang, `El ${n} parte de ${p} en España y sumaría la ayuda completa, ${g}. Hoy esos fondos están agotados y solo queda lista de espera.`, `The ${n} starts at ${p} in Spain and would be due the full grant, ${g}. Today those funds have run out and there is only a waiting list.`);
        if (lb) return T(lang, `Precio del ${n} en España: ${p}. Se monta en la UE, pero sin batería europea, y se quedaría en ${g} de ayuda, ahora en lista de espera.`, `${n} price in Spain: ${p}. It is assembled in the EU without a European battery, so it would be due ${g}, on a waiting list for now.`);
        return T(lang, `El ${n} cuesta ${p} en España sin ayudas. El Plan Auto+ daría ${g} a un particular, pero el dinero de 2026 se ha acabado: solo queda apuntarse a la lista de espera.`, `The ${n} costs ${p} in Spain before grants. Plan Auto+ would give a private buyer ${g}, but the 2026 money is gone: all you can do is join the waiting list.`);
      },
      resume: (_h: Helpers) => A[lang]!,
      faqs: () => preg,
      body: (h: Helpers) => {
        const filas = m.versiones.map((x) => {
          const r = x.precio != null ? ayudaVersion(m, x) : null;
          return [x.nombre, x.precio != null ? h.eur(x.precio) : T(lang, 'no publicado', 'not published'), h.km(x.wltp), x.bateria != null ? `${h.num(x.bateria, 1)} kWh` : '–', x.dc != null ? `${h.num(x.dc)} kW` : '–', r ? (r.elegible ? h.eur(r.ayuda) : T(lang, 'excluido', 'excluded')) : '–'];
        });
        const tabla = h.table(T(lang, 'Versión|Precio sin ayudas|WLTP|Batería|Carga rápida|Ayuda particular', 'Version|Price before grants|WLTP|Battery|Fast charging|Private grant').split('|'), filas,
          T(lang, `${n}. Precios y datos de ${h.src(m.fuente, m.fuente === 'idae' ? 'la base del IDAE' : `la web de ${m.marca}`)}, leídos el ${h.date(m.leido)}; ayuda calculada con el Real Decreto 609/2026.`, `${n}. Prices and data from ${h.src(m.fuente, m.fuente === 'idae' ? 'the IDAE database' : `${m.marca}’s website`)}, read on ${h.date(m.leido)}; grant worked out with Royal Decree 609/2026.`), ['l', 'r', 'r', 'r', 'r', 'r']);
        return `<h2>${T(lang, `${n}: versiones y precio en España`, `${n}: versions and price in Spain`)}</h2>
${m.versiones.length > 1 ? tabla : ''}
<p>${m.precioNota[lang]}</p>`;
      },
    };
  };
  const rel = MODELOS.filter((x) => x.id !== m.id && x.categoria === m.categoria).slice(0, 2).map((x) => x.id);
  return { id: m.id, group: 'modelos', order: 10 + orden, tipo: 'ficha', modelo: m.id, sources: [...new Set([m.fuente, 'idae', 'ventas', 'boe_rd609', 'lista_blanca'])], related: ['precio-coche-electrico', 'plan-auto-plus', ...rel], es: texto('es'), ...(A.en ? { en: texto('en') } : {}) };
}

/** Solo los modelos con párrafo propio (los más buscados) tienen página ; los demás viven en el catálogo y en « Tu duelo ». */
export const FICHAS: PageDef[] = MODELOS.filter((m) => ANGULOS[m.id]).sort(porInteres).map((m, i) => ficha(m, i));
