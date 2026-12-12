/**
 * Fichas de modelo : una página por coche, generada desde params.modelos + el párrafo propio de content/angulos.ts.
 * Las frases que dependen del dato las ELIGE el dato (Lista Blanca, tramo de precio, carga rápida, batería, plazas) :
 * dos fichas no comparten esqueleto de títulos (§6.4, regla 2 de las grandes familias).
 */
import type { PageDef, Helpers, FAQ } from '../lib/guide-types';
import { MODELOS, nombre, entrada, maxAutonomia, ayudaVersion, conPrecio, type Modelo, type Lang } from '../lib/engine/autoplus';
import { ANGULOS } from './angulos';

/** El primer candidato de 50-60 caracteres (título) o 150-160 (descripción) ; si ninguno cabe, el build falla. */
function cabe(cands: string[], min: number, max: number, id: string) {
  const ok = cands.find((c) => c.length >= min && c.length <= max);
  if (!ok) throw new Error(`${id}: ningún candidato entre ${min} y ${max} caracteres : ${cands.map((c) => `${c.length} «${c}»`).join(' | ')}`);
  return ok;
}

const T = (lang: Lang, es: string, en: string) => (lang === 'es' ? es : en);

function bloqueUE(m: Modelo, h: Helpers) {
  const l = h.lang;
  if (!m.listaBlanca) return `<h2>${T(l, `Por qué el ${m.modelo} no suma la parte europea`, `Why the ${m.modelo} misses the European share`)}</h2><p>${T(l,
    `El ${nombre(m)} no figura en la ${h.src('lista_blanca', 'Lista Blanca del Programa Auto+')} publicada el ${h.date(h.P.autoplus.listaBlancaFecha)}. Esa lista recoge los modelos cuyo fabricante declara el montaje en una fábrica de la UE; sin ella, el criterio europeo vale cero y la ayuda se queda en el eléctrico más el tramo de precio. Si el fabricante presenta la declaración más adelante, el Ministerio actualiza la lista y la ayuda sube un 15 % del máximo.`,
    `The ${nombre(m)} is not on the ${h.src('lista_blanca', 'Programa Auto+ white list')} published on ${h.date(h.P.autoplus.listaBlancaFecha)}. That list holds the models whose maker declares assembly in an EU plant; without it the European criterion is worth zero and the grant is the electric share plus the price band. If the maker files the declaration later, the ministry updates the list and the grant rises by 15% of the cap.`)}</p>`;
  if (!m.listaBlanca.bateria) return `<h2>${T(l, `${m.modelo}: montado en Europa, batería no declarada`, `${m.modelo}: assembled in Europe, battery not declared`)}</h2><p>${T(l,
    `En la ${h.src('lista_blanca', 'Lista Blanca')} del ${h.date(h.P.autoplus.listaBlancaFecha)} figura como «${m.listaBlanca.nombre}», con montaje y terminación en la UE pero sin la declaración de contenido europeo en batería. Suma el 15 % por montaje y se queda sin el 10 % adicional, que en un eléctrico puro exige además que celdas, módulos o conjunto de la batería no vengan del principal proveedor extranjero de la UE.`,
    `On the ${h.src('lista_blanca', 'white list')} of ${h.date(h.P.autoplus.listaBlancaFecha)} it appears as “${m.listaBlanca.nombre}”, with EU assembly and finishing but without the European battery-content declaration. It adds 15% for assembly and misses the extra 10%, which for a fully electric car also requires cells, modules or pack not to come from the EU’s main foreign supplier.`)}</p>`;
  return `<h2>${T(l, `El ${m.modelo} en la Lista Blanca, con batería europea`, `The ${m.modelo} on the white list, with a European battery`)}</h2><p>${T(l,
    `El Ministerio de Industria lo recoge como «${m.listaBlanca.nombre}» en la ${h.src('lista_blanca', 'Lista Blanca')} del ${h.date(h.P.autoplus.listaBlancaFecha)}, con las dos declaraciones: montaje en la UE y contenido europeo en batería. Son el 15 % y el 10 % del máximo, la cuarta parte de la ayuda. Esas declaraciones las firma el fabricante y el Ministerio puede comprobarlas; si una se revoca, la ayuda baja en la misma proporción.`,
    `The Ministry of Industry lists it as “${m.listaBlanca.nombre}” on the ${h.src('lista_blanca', 'white list')} of ${h.date(h.P.autoplus.listaBlancaFecha)}, with both declarations: EU assembly and European battery content. That is 15% and 10% of the cap, a quarter of the grant. The maker signs those declarations and the ministry can check them; if one is revoked, the grant drops by the same share.`)}</p>`;
}

function bloqueCarga(m: Modelo, h: Helpers) {
  const l = h.lang; const v = entrada(m);
  const ac = v.ac ? T(l, `en corriente alterna, ${h.num(v.ac, 1)} kW`, `on AC, ${h.num(v.ac, 1)} kW`) : T(l, 'la potencia en alterna no la publica', 'AC power is not published');
  if (v.dc == null) return `<h3>${T(l, 'Carga: lo que la marca no dice', 'Charging: what the brand leaves out')}</h3><p>${T(l, `${m.marca} no publica en su web española la potencia de carga rápida de la versión ${v.nombre}; ${ac}. Antes de comprar, pide el dato por escrito: de él depende cuánto dura una parada en autovía.`, `${m.marca} does not publish the fast-charging power of the ${v.nombre} version on its Spanish site; ${ac}. Before buying, ask for the figure in writing: it decides how long a motorway stop takes.`)}</p>`;
  if (v.dc < 50) return `<h3>${T(l, `Carga rápida de ${h.num(v.dc)} kW: pensada para ciudad`, `${h.num(v.dc)} kW fast charging: built for town`)}</h3><p>${T(l, `Con ${h.num(v.dc)} kW como máximo en corriente continua, el ${m.modelo} saca poco partido a los cargadores más potentes de las autovías: el coche, no el poste, marca el límite. Su terreno es la carga en casa o en el trabajo: ${ac}.`, `With ${h.num(v.dc)} kW peak DC, the ${m.modelo} gets little out of the most powerful motorway chargers: the car, not the post, sets the limit. Its ground is home or workplace charging: ${ac}.`)}</p>`;
  return `<h3>${T(l, `Hasta ${h.num(v.dc)} kW en corriente continua`, `Up to ${h.num(v.dc)} kW on DC`)}</h3><p>${T(l, `${m.marca} anuncia una potencia máxima de carga rápida de ${h.num(v.dc)} kW para esta versión; ${ac}. Es la potencia de pico: la media de una parada real es menor y baja con la batería fría o casi llena.`, `${m.marca} quotes peak fast-charging power of ${h.num(v.dc)} kW for this version; ${ac}. That is the peak: the average over a real stop is lower, and drops with a cold or nearly full battery.`)}</p>`;
}

function ficha(m: Modelo, orden: number): PageDef {
  const A = ANGULOS[m.id];
  if (!A) throw new Error(`falta el párrafo propio de ${m.id}`);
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
    const preg: FAQ[] = A.preguntas[lang].map(([q, ans]) => ({ q, a: ans }));
    return {
      slug: m.id, nav: n, card: lang === 'es' ? `${precio ? `Desde ${v.precio?.toLocaleString('es-ES')} €` : 'Precio en el configurador'} · ${lg.wltp} km WLTP` : `${precio ? `From €${v.precio?.toLocaleString('en-GB')}` : 'Price in the configurator'} · ${lg.wltp} km WLTP`,
      title, description: desc,
      h1: lang === 'es' ? `${n}: precio en España, autonomía y ayuda del Plan Auto+` : `${n}: price in Spain, range and Plan Auto+ grant`,
      intro: (h: Helpers) => precio
        ? T(lang, `Precio del ${n} en España sin ayudas: <strong>${h.eur(v.precio!)}</strong>. Como particular le correspondería <strong>${h.eur(ay!)}</strong> del Plan Auto+, pero hoy solo hay lista de espera: el dinero de 2026 se acabó.`, `${n} price in Spain before grants: <strong>${h.eur(v.precio!)}</strong>. As a private buyer it would be due <strong>${h.eur(ay!)}</strong> of Plan Auto+, but today there is only a waiting list: the 2026 money has run out.`)
        : T(lang, `El precio del ${n} en España solo aparece en el configurador de ${m.marca}. Escríbelo y verás la ayuda del Plan Auto+ que le correspondería según el Real Decreto 609/2026.`, `The ${n} price in Spain only appears in ${m.marca}’s configurator. Type it in to see the Plan Auto+ grant it would get under Royal Decree 609/2026.`),
      resume: (_h: Helpers) => A[lang],
      faqs: (h: Helpers): FAQ[] => [...preg, {
        q: ({ tarifa: T(lang, `¿Por qué el ${m.modelo} sale más caro aquí que en el anuncio de ${m.marca}?`, `Why does the ${m.modelo} cost more here than in ${m.marca}’s advert?`), oferta: T(lang, `¿El precio del ${m.modelo} de la web de ${m.marca} lleva trampa?`, `Is there a catch in the ${m.modelo} price on ${m.marca}’s site?`), anunciado: T(lang, `¿Qué precio del ${m.modelo} hay que mirar?`, `Which ${m.modelo} price should I look at?`), sin: T(lang, `¿Dónde está el precio del ${m.modelo}?`, `Where is the ${m.modelo} price?`) } as Record<string, string>)[m.tipoPrecio ?? 'sin'],
        a: `${m.precioNota[lang]} ${({ tarifa: T(lang, 'Con esa tarifa comparamos todos los modelos en el mismo punto, y la ayuda va aparte.', 'That list price lets us compare every model from the same point, with the grant worked out separately.'), oferta: T(lang, 'Así el precio queda comparable con el de las demás marcas, y la ayuda se calcula aparte.', 'That makes the price comparable with other brands, with the grant worked out separately.'), anunciado: T(lang, 'Si el concesionario te da otra cifra, escríbela en la calculadora: la ayuda se recalcula con ella al instante.', 'If the dealer quotes another figure, type it into the calculator: the grant is recalculated with it straight away.'), sin: T(lang, 'La regla de la ayuda, en cambio, es pública y la aplicamos igual.', 'The grant rule, on the other hand, is public and we apply it all the same.') } as Record<string, string>)[m.tipoPrecio ?? 'sin']} ${T(lang, `Leído el ${h.date(m.leido)}.`, `Read on ${h.date(m.leido)}.`)}`,
      }],
      body: (h: Helpers) => {
        const filas = m.versiones.map((x) => {
          const r = x.precio != null ? ayudaVersion(m, x) : null;
          return [x.nombre, x.precio != null ? h.eur(x.precio) : T(lang, 'no publicado', 'not published'), h.km(x.wltp), x.bateria != null ? `${h.num(x.bateria, 1)} kWh` : '–', x.dc != null ? `${h.num(x.dc)} kW` : '–', r ? (r.elegible ? h.eur(r.ayuda) : T(lang, 'excluido', 'excluded')) : '–'];
        });
        const tabla = h.table(T(lang, 'Versión|Precio sin ayudas|WLTP|Batería|Carga rápida|Ayuda particular', 'Version|Price before grants|WLTP|Battery|Fast charging|Private grant').split('|'), filas,
          T(lang, `${n}. Precios y datos de ${h.src(m.fuente, `la web de ${m.marca}`)}, leídos el ${h.date(m.leido)}; ayuda calculada con el Real Decreto 609/2026.`, `${n}. Prices and data from ${h.src(m.fuente, `${m.marca}’s website`)}, read on ${h.date(m.leido)}; grant worked out with Royal Decree 609/2026.`), ['l', 'r', 'r', 'r', 'r', 'r']);
        const tramo = precio ? (() => { const base = h.M.sinIva(v.precio!); const margen = h.P.autoplus.criterios.limiteBajo - base; return margen >= 0
          ? `<p>${T(lang, `Sin IVA, la versión de entrada queda en ${h.eur(base)}, ${h.eur(margen)} por debajo del umbral de 35 000 euros que separa el tramo del 25 % del de 15 %. Las opciones cuentan: la base de la ayuda es el precio en factura sin impuestos, con todos los extras y después de los descuentos.`, `Before VAT the entry version comes to ${h.eur(base)}, ${h.eur(margen)} under the €35,000 line between the 25% and the 15% band. Options count: the grant is based on the invoice price before tax, with every extra and after discounts.`)}</p>`
          : `<p>${T(lang, `Sin IVA, la versión de entrada queda en ${h.eur(base)}: ya está en el tramo del 15 %. Por encima de ${h.eur(h.P.autoplus.criterios.limiteAlto)} sin IVA no habría ayuda para un particular.`, `Before VAT the entry version comes to ${h.eur(base)}: already in the 15% band. Above ${h.eur(h.P.autoplus.criterios.limiteAlto)} before VAT a private buyer would get nothing.`)}</p>`; })()
          : `<p>${T(lang, `Sin precio publicado no podemos situar el ${m.modelo} en un tramo. La regla es la misma para todos: hasta ${h.eur(h.P.autoplus.criterios.limiteBajo)} sin IVA, el 25 % del máximo; hasta ${h.eur(h.P.autoplus.criterios.limiteAlto)}, el 15 %; por encima, nada.`, `With no published price we cannot place the ${m.modelo} in a band. The rule is the same for all: up to ${h.eur(h.P.autoplus.criterios.limiteBajo)} before VAT, 25% of the cap; up to ${h.eur(h.P.autoplus.criterios.limiteAlto)}, 15%; above that, nothing.`)}</p>`;
        const plazas = m.plazas == null ? T(lang, `${m.marca} no indica el número de plazas en la web leída.`, `${m.marca} does not state the number of seats on the site we read.`)
          : m.plazas < 5 ? T(lang, `Ojo si sois cinco: el ${m.modelo} está homologado para ${m.plazas} plazas.`, `Mind if you are five: the ${m.modelo} is approved for ${m.plazas} seats.`)
          : T(lang, `${m.plazas} plazas${m.maletero ? ` y ${h.num(m.maletero)} litros de maletero según la marca` : ''}.`, `${m.plazas} seats${m.maletero ? ` and ${h.num(m.maletero)} litres of boot according to the brand` : ''}.`);
        return `${tabla}
<div data-chrome>${bloqueUE(m, h)}</div>
<h2>${T(lang, `Precio del ${n} en España y tramo de la ayuda`, `${n} price in Spain and grant band`)}</h2>
<p>${m.precioNota[lang]}</p>
<div data-chrome><p>${T(lang, `Datos leídos en la web española de ${m.marca} el ${h.date(m.leido)}.`, `Figures read on ${m.marca}’s Spanish website on ${h.date(m.leido)}.`)}</p>${tramo}
<h2>${T(lang, `Autonomía, batería y carga del ${n}`, `${n} range, battery and charging`)}</h2>
<p>${T(lang, `${lg.wltp === v.wltp ? `${h.km(v.wltp)} en ciclo WLTP combinado` : `De ${h.km(v.wltp)} a ${h.km(lg.wltp)} en ciclo WLTP combinado según la batería`}${v.bateria ? `, con ${h.num(v.bateria, 1)} kWh${m.bateriaNota ? ` (${m.bateriaNota.es})` : ''} en la versión de entrada` : ''}. ${plazas}`, `${lg.wltp === v.wltp ? `${h.km(v.wltp)} on the combined WLTP cycle` : `From ${h.km(v.wltp)} to ${h.km(lg.wltp)} on the combined WLTP cycle depending on the battery`}${v.bateria ? `, with ${h.num(v.bateria, 1)} kWh${m.bateriaNota ? ` (${m.bateriaNota.en})` : ''} in the entry version` : ''}. ${plazas}`)}</p>
${bloqueCarga(m, h)}
<p>${T(lang, `Compara este coche con los demás en ${h.a('precio-coche-electrico', 'precios de los coches eléctricos')} o en ${h.a('autonomia-coches-electricos', 'autonomía de los coches eléctricos')}; la fórmula completa de la ayuda está en ${h.a('plan-auto-plus', 'Plan Auto+')}.`, `Compare this car with the others on ${h.a('precio-coche-electrico', 'electric car prices')} or ${h.a('autonomia-coches-electricos', 'electric car range')}; the full grant formula is on ${h.a('plan-auto-plus', 'Plan Auto+')}.`)}</p></div>`;
      },
    };
  };
  const rel = MODELOS.filter((x) => x.id !== m.id && x.categoria === m.categoria).slice(0, 2).map((x) => x.id);
  return { id: m.id, group: 'modelos', order: 10 + orden, modo: 'ficha', modelo: m.id, sources: [m.fuente, 'boe_rd609', 'lista_blanca'], related: ['precio-coche-electrico', 'plan-auto-plus', ...rel], es: texto('es'), en: texto('en') };
}

export const FICHAS: PageDef[] = MODELOS.map((m, i) => ficha(m, i));
