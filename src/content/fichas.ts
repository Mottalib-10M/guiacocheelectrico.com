/**
 * Fichas de modelo : una página por coche, generada desde params.modelos + el párrafo propio de content/angulos.ts.
 * Las frases que dependen del dato las ELIGE el dato (Lista Blanca, tramo de precio, carga rápida, batería, plazas) :
 * dos fichas no comparten esqueleto de títulos (§6.4, regla 2 de las grandes familias).
 */
import type { PageDef, Helpers, FAQ } from '../lib/guide-types';
import { MODELOS, nombre, entrada, maxAutonomia, ayudaVersion, conPrecio, porInteres, type Modelo, type Lang } from '../lib/engine/autoplus';
import { ANGULOS } from './angulos';

/** El primer candidato de 50-60 caracteres (título) o 150-160 (descripción) ; si ninguno cabe, el build falla. */
function cabe(cands: string[], min: number, max: number, id: string) {
  const ok = cands.find((c) => c.length >= min && c.length <= max);
  if (!ok) throw new Error(`${id}: ningún candidato entre ${min} y ${max} caracteres : ${cands.map((c) => `${c.length} «${c}»`).join(' | ')}`);
  return ok;
}

const T = (lang: Lang, es: string, en: string) => (lang === 'es' ? es : en);

/** Lo que pesa el origen en la ayuda de ESTE coche : una frase, elegida por la Lista Blanca. */
function origen(m: Modelo, h: Helpers) {
  const l = h.lang, f = h.date(h.P.autoplus.listaBlancaFecha), lb = h.src('lista_blanca', T(l, 'Lista Blanca', 'white list'));
  if (!m.listaBlanca) return T(l, `El ${m.modelo} no está en la ${lb} del ${f}: no suma nada por fabricación europea. ${h.a('coches-electricos-europeos', 'Qué coches sí están')}.`, `The ${m.modelo} is not on the ${lb} of ${f}, so it earns nothing for European manufacturing. ${h.a('coches-electricos-europeos', 'See which cars are')}.`);
  const n = m.listaBlanca.nombre;
  return m.listaBlanca.bateria ? T(l, `En la ${lb} del ${f} figura como «${n}», montado en la UE y con batería europea: suma el 25 % por origen.`, `The ${lb} of ${f} has it as “${n}”, assembled in the EU with a European battery: it earns the full 25% for origin.`)
    : T(l, `En la ${lb} del ${f} figura como «${n}», montado en la UE pero sin batería europea declarada: suma un 15 % por origen y pierde el 10 % restante.`, `The ${lb} of ${f} has it as “${n}”, assembled in the EU but with no European battery declared: it earns 15% for origin and misses the other 10%.`);
}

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
    const preg: FAQ[] = A.preguntas[lang]!.map(([q, ans]) => ({ q, a: ans }));
    return {
      slug: m.id, nav: n, card: lang === 'es' ? `${precio ? `Desde ${v.precio?.toLocaleString('es-ES')} €` : 'Precio en el configurador'} · ${lg.wltp} km WLTP` : `${precio ? `From €${v.precio?.toLocaleString('en-GB')}` : 'Price in the configurator'} · ${lg.wltp} km WLTP`,
      title, description: desc,
      h1: lang === 'es' ? `${n}: precio en España, autonomía y ayuda del Plan Auto+` : `${n}: price in Spain, range and Plan Auto+ grant`,
      intro: (h: Helpers) => precio
        ? T(lang, `Precio del ${n} en España sin ayudas: <strong>${h.eur(v.precio!)}</strong>. ${a.elegible ? `Como particular le correspondería <strong>${h.eur(ay!)}</strong> del Plan Auto+, pero hoy solo hay lista de espera: el dinero de 2026 se acabó.` : 'Pasa del tope de precio del Plan Auto+, así que un particular no recibe ayuda.'}`, `${n} price in Spain before grants: <strong>${h.eur(v.precio!)}</strong>. ${a.elegible ? `As a private buyer it would be due <strong>${h.eur(ay!)}</strong> of Plan Auto+, but today there is only a waiting list: the 2026 money has run out.` : 'It is over the Plan Auto+ price cap, so a private buyer gets no grant.'}`)
        : T(lang, `El precio del ${n} en España solo aparece en el configurador de ${m.marca}. Con esa cifra, la ${h.a('plan-auto-plus', 'calculadora del Plan Auto+')} te da la ayuda que le correspondería según el Real Decreto 609/2026.`, `The ${n} price in Spain only appears in ${m.marca}’s configurator. With that figure, the ${h.a('plan-auto-plus', 'Plan Auto+ calculator')} gives the grant it would get under Royal Decree 609/2026.`),
      resume: (_h: Helpers) => A[lang]!,
      faqs: (h: Helpers): FAQ[] => [...preg, {
        q: ({ tarifa: T(lang, `¿Por qué el ${m.modelo} sale más caro aquí que en el anuncio de ${m.marca}?`, `Why does the ${m.modelo} cost more here than in ${m.marca}’s advert?`), oferta: T(lang, `¿El precio del ${m.modelo} de la web de ${m.marca} lleva trampa?`, `Is there a catch in the ${m.modelo} price on ${m.marca}’s site?`), contado: T(lang, `¿Cuánto cuesta el ${m.modelo} al contado?`, `How much is the ${m.modelo} if you pay cash?`), anunciado: T(lang, `¿Qué precio del ${m.modelo} hay que mirar?`, `Which ${m.modelo} price should I look at?`), sin: T(lang, `¿Dónde está el precio del ${m.modelo}?`, `Where is the ${m.modelo} price?`) } as Record<string, string>)[m.tipoPrecio ?? 'sin'],
        a: `${m.precioNota[lang]} ${({ tarifa: T(lang, 'Con esa tarifa comparamos todos los modelos en el mismo punto, y la ayuda va aparte.', 'That list price lets us compare every model from the same point, with the grant worked out separately.'), oferta: T(lang, 'Así el precio queda comparable con el de las demás marcas, y la ayuda se calcula aparte.', 'That makes the price comparable with other brands, with the grant worked out separately.'), contado: T(lang, 'Es el precio que hay que comparar si no vas a financiar con la marca; el que sale en grande en los anuncios suele exigir su préstamo.', 'That is the price to compare if you will not use the brand’s finance; the one in big type usually requires its loan.'), anunciado: T(lang, 'Si el concesionario te da otra cifra, escríbela en la calculadora del Plan Auto+: la ayuda se recalcula con ella al instante.', 'If the dealer quotes another figure, type it into the Plan Auto+ calculator: the grant is recalculated with it straight away.'), sin: T(lang, 'La regla de la ayuda, en cambio, es pública y la aplicamos igual.', 'The grant rule, on the other hand, is public and we apply it all the same.') } as Record<string, string>)[m.tipoPrecio ?? 'sin']} ${T(lang, `Leído el ${h.date(m.leido)}.`, `Read on ${h.date(m.leido)}.`)}`,
      }],
      body: (h: Helpers) => {
        const filas = m.versiones.map((x) => {
          const r = x.precio != null ? ayudaVersion(m, x) : null;
          return [x.nombre, x.precio != null ? h.eur(x.precio) : T(lang, 'no publicado', 'not published'), h.km(x.wltp), x.bateria != null ? `${h.num(x.bateria, 1)} kWh` : '–', x.dc != null ? `${h.num(x.dc)} kW` : '–', r ? (r.elegible ? h.eur(r.ayuda) : T(lang, 'excluido', 'excluded')) : '–'];
        });
        const tabla = h.table(T(lang, 'Versión|Precio sin ayudas|WLTP|Batería|Carga rápida|Ayuda particular', 'Version|Price before grants|WLTP|Battery|Fast charging|Private grant').split('|'), filas,
          T(lang, `${n}. Precios y datos de ${h.src(m.fuente, m.fuente === 'idae' ? 'la base del IDAE' : `la web de ${m.marca}`)}, leídos el ${h.date(m.leido)}; ayuda calculada con el Real Decreto 609/2026.`, `${n}. Prices and data from ${h.src(m.fuente, m.fuente === 'idae' ? 'the IDAE database' : `${m.marca}’s website`)}, read on ${h.date(m.leido)}; grant worked out with Royal Decree 609/2026.`), ['l', 'r', 'r', 'r', 'r', 'r']);
        const base = precio ? h.M.sinIva(v.precio!) : 0; const C = h.P.autoplus.criterios;
        const tramo = !precio ? T(lang, `Sin precio publicado no sabemos en qué tramo cae: hasta ${h.eur(C.limiteBajo)} sin IVA, la ayuda es mayor; por encima de ${h.eur(C.limiteAlto)}, no hay.`, `With no published price we cannot tell its band: up to ${h.eur(C.limiteBajo)} before VAT the grant is higher; above ${h.eur(C.limiteAlto)} there is none.`)
          : base <= C.limiteBajo ? T(lang, `Sin IVA son ${h.eur(base)}: le quedan ${h.eur(C.limiteBajo - base)} de margen para extras antes de bajar de tramo en el Plan Auto+.`, `Before VAT that is ${h.eur(base)}: ${h.eur(C.limiteBajo - base)} of room for options before it drops a grant band.`)
          : base <= C.limiteAlto ? T(lang, `Sin IVA son ${h.eur(base)}, ya en el tramo menor de la ayuda; con ${h.eur(C.limiteAlto - base)} más de extras se quedaría sin ella.`, `Before VAT that is ${h.eur(base)}, already in the lower grant band; another ${h.eur(C.limiteAlto - base)} of options would lose it altogether.`)
          : T(lang, `Sin IVA son ${h.eur(base)}: pasa del tope de ${h.eur(C.limiteAlto)} y un particular no recibe ayuda.`, `Before VAT that is ${h.eur(base)}: over the ${h.eur(C.limiteAlto)} cap, so a private buyer gets no grant.`);
        return `<h2>${T(lang, `${n}: versiones y precio en España`, `${n}: versions and price in Spain`)}</h2>
${tabla}
<h2>${T(lang, `Qué incluye el precio del ${m.modelo}`, `What the ${m.modelo} price includes`)}</h2>
<p>${m.precioNota[lang]} ${tramo}</p>
<h2>${T(lang, `El ${m.modelo} y el Plan Auto+`, `The ${m.modelo} and Plan Auto+`)}</h2>
<p>${origen(m, h)}</p>`;
      },
    };
  };
  const rel = MODELOS.filter((x) => x.id !== m.id && x.categoria === m.categoria).slice(0, 2).map((x) => x.id);
  return { id: m.id, group: 'modelos', order: 10 + orden, tipo: 'ficha', modelo: m.id, sources: [...new Set([m.fuente, 'idae', 'ventas', 'boe_rd609', 'lista_blanca'])], related: ['precio-coche-electrico', 'plan-auto-plus', ...rel], es: texto('es'), ...(A.en ? { en: texto('en') } : {}) };
}

/** Solo los modelos con párrafo propio (los más buscados) tienen página ; los demás viven en el catálogo y en « Tu duelo ». */
export const FICHAS: PageDef[] = MODELOS.filter((m) => ANGULOS[m.id]).sort(porInteres).map((m, i) => ficha(m, i));
