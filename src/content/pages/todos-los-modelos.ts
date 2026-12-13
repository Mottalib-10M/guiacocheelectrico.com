import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';

const n = (h: Helpers) => h.num(h.M.MODELOS.length);
const marcas = (h: Helpers) => h.num(new Set(h.M.MODELOS.map((m) => m.marca)).size);
const otros = (h: Helpers) => h.M.MODELOS.filter((m) => m.precioDe);
const barato = (h: Helpers) => h.M.lista({ orden: 'precio' })[0];
const lejos = (h: Helpers) => [...h.M.MODELOS].sort((a, b) => h.M.entrada(b).wltp - h.M.entrada(a).wltp)[0];

export default defineGuide({
  id: 'todos-los-modelos', group: 'modelos', order: 0, tipo: 'catalogo', orden: 'interes',
  sources: ['idae', 'lista_blanca', 'ventas', 'boe_rd609'],
  related: ['comparar', 'plan-auto-plus', 'precio-coche-electrico', 'coches-electricos-baratos'],
  es: {
    slug: 'modelos-coches-electricos', nav: 'Todos los modelos', card: 'El catálogo entero, con buscador, filtros y los datos de cada coche.',
    title: 'Modelos de coches eléctricos en España 2026: catálogo',
    description: 'Modelos de coches eléctricos a la venta en España en 2026, con foto, precio sin ayudas, autonomía WLTP, batería y Plan Auto+. Busca, filtra y compara los datos.',
    h1: 'Todos los modelos de coches eléctricos, con precio y autonomía',
    intro: (h) => `${n(h)} modelos de coches eléctricos en España, de ${marcas(h)} marcas. Busca el tuyo o filtra por precio, tamaño y autonomía.`,
    resume: (h) => `Estos son los coches eléctricos de batería que se venden en España en diciembre de 2026. El precio sale de la web española de cada marca o, si la tarjeta lo dice, del catálogo de motor.es. La autonomía, la batería y el consumo vienen de esa misma web o de la base oficial del IDAE, el instituto público de la energía. Para entrar, un modelo necesita además una foto libre de su generación actual. Cuando una marca no publica un dato, aparece «no publicado» en lugar de una estimación. Todos tienen precio. En ${h.num(otros(h).length)}, entre ellos los Tesla, los Opel, los Audi y los Volkswagen, la web de la marca no da uno al contado que se pueda usar, y ponemos la tarifa sin descuentos de motor.es, leída el 13 de diciembre de 2026. En otros ${h.num(h.M.MODELOS.filter((m) => m.financiado).length)} la marca solo rebaja a quien financia: lo avisamos y no cuentan entre los más baratos. Los precios van con IVA y sin restar el Plan Auto+, de modo que no coinciden con el «desde» de los anuncios. El más barato es hoy el ${h.M.nombre(barato(h).m)}, a ${h.eur(barato(h).v.precio)}; el que más lejos llega en su versión de entrada, el ${h.M.nombre(lejos(h))}, con ${h.km(h.M.entrada(lejos(h)).wltp)} WLTP.`,
    faqs: (h) => [
      { q: '¿Cuántos modelos de coches eléctricos se venden en España?', a: `En este catálogo hay ${n(h)}, de ${marcas(h)} marcas. No son todos: faltan los que no tienen foto libre de su generación actual, como el DS N°4, y los que no publican autonomía o precio comprobables. La base del IDAE es más larga porque cuenta cada versión y modelos que ya no se fabrican.` },
      { q: '¿Cuáles son los coches eléctricos más vendidos en España en 2026?', a: (() => { const t = [...h.M.MODELOS].filter((m) => m.ventas).sort((a, b) => b.ventas! - a.ventas!).slice(0, 5); return `De enero a noviembre de 2026, según motor.es: ${t.map((m) => `${h.M.nombre(m)} (${h.num(m.ventas!)})`).join(', ')}. Ordena el catálogo por «Más buscados» para verlos con su precio y su autonomía.`; })() },
      { q: '¿Por qué algunos precios vienen de motor.es?', a: 'Porque su marca no da en España un precio al contado que se pueda usar: enseña solo una cuota mensual, un configurador o una oferta para quien financia. En esos casos ponemos la tarifa sin descuentos del catálogo de motor.es, leída el 13 de diciembre de 2026, y la tarjeta lo indica.' },
    ],
    body: (h) => `
<h2>Qué modelos de coches eléctricos hay por tamaño</h2>
${h.table(['Tipo', 'Modelos', 'Precio más bajo', 'Mayor autonomía de entrada'], (['urbano', 'compacto', 'suv', 'berlina', 'monovolumen'] as const).map((c) => { const ms = h.M.MODELOS.filter((m) => m.categoria === c); const b = h.M.lista({ orden: 'precio', categoria: [c] })[0]; const l = [...ms].sort((x, y) => h.M.entrada(y).wltp - h.M.entrada(x).wltp)[0]; return [{ urbano: 'Urbanos', compacto: 'Compactos', suv: 'SUV', berlina: 'Berlinas', monovolumen: 'Monovolúmenes' }[c], h.num(ms.length), `${h.M.nombre(b.m)}, ${h.eur(b.v.precio)}`, `${h.M.nombre(l)}, ${h.km(h.M.entrada(l).wltp)}`]; }), 'Cuántos modelos hay de cada tipo y sus dos extremos, en la versión de entrada.', ['l', 'r', 'l', 'l'])}
<h2>Cómo leer una tarjeta</h2>
<p>La cifra grande es el precio de la versión más barata que la marca publica, con IVA y antes de ayudas. Debajo va la autonomía WLTP combinada de esa misma versión, no la de otra más cara. Al abrir los datos verás el consumo, la carga, el maletero, las plazas y lo que correspondería a un particular del Plan Auto+, que hoy está en lista de espera.</p>
<h2>De la lista al coche que te encaja</h2>
<p>Si ya dudas entre dos, ponlos juntos en ${h.a('comparar', 'tu duelo')}. Si empiezas por el presupuesto, ve a ${h.a('coches-electricos-baratos', 'los más baratos')}; si empiezas por el espacio, a ${h.a('coche-electrico-familiar', 'los familiares')}; y si lo que te frena son los viajes, a ${h.a('autonomia-coches-electricos', 'los de más autonomía')}.</p>`,
  },
  en: {
    slug: 'electric-car-models', nav: 'All models', card: 'The whole catalogue, with search, filters and every car’s figures.',
    title: 'Electric car models in Spain 2026: the full catalogue',
    description: 'Electric car models on sale in Spain in 2026, each with a photo, price before grants, WLTP range, battery and Plan Auto+ grant. Search, filter and compare them.',
    h1: 'All electric car models in Spain, with price and range',
    intro: (h) => `${n(h)} electric car models from ${marcas(h)} brands on sale in Spain. Find yours or filter by price, size and range.`,
    resume: (h) => `These are the battery-electric cars sold in Spain in December 2026. The price comes from each brand’s Spanish website or, where the card says so, from the motor.es catalogue. Range, battery and consumption come from that same site or from the official database of IDAE, Spain’s public energy institute. To get in, a model also needs a freely licensed photo of its current generation. When a brand does not publish a figure you will read “not published” rather than an estimate. Every model has a price. For ${h.num(otros(h).length)} of them, including the Teslas, Opels, Audis and Volkswagens, the brand’s website gives no usable cash price, so we show the undiscounted list price from motor.es, read on 13 December 2026. For another ${h.num(h.M.MODELOS.filter((m) => m.financiado).length)} the brand only discounts for buyers who use its finance: we flag it and leave them out of the cheapest. Prices include VAT and do not deduct Plan Auto+, so they will not match the “from” figure in adverts. The cheapest today is the ${h.M.nombre(barato(h).m)}, at ${h.eur(barato(h).v.precio)}; the one that goes furthest in its entry version is the ${h.M.nombre(lejos(h))}, at ${h.km(h.M.entrada(lejos(h)).wltp)} WLTP.`,
    faqs: (h) => [
      { q: 'How many electric car models are sold in Spain?', a: `This catalogue has ${n(h)}, from ${marcas(h)} brands. That is not all of them: cars with no free photo of their current generation are missing, such as the DS N°4, and so are those with no range or price that can be checked. The IDAE database is longer because it counts every version and cars no longer built.` },
      { q: 'Which electric cars sell best in Spain in 2026?', a: (() => { const t = [...h.M.MODELOS].filter((m) => m.ventas).sort((a, b) => b.ventas! - a.ventas!).slice(0, 5); return `From January to November 2026, according to motor.es: ${t.map((m) => `${h.M.nombre(m)} (${h.num(m.ventas!)})`).join(', ')}. Sort the catalogue by “Most searched” to see them with their price and range.`; })() },
      { q: 'Why do some prices come from motor.es?', a: 'Because their brand gives no usable cash price in Spain: it only shows a monthly payment, a configurator or an offer for buyers who use its finance. In those cases we give the undiscounted list price from the motor.es catalogue, read on 13 December 2026, and the card says so.' },
    ],
    body: (h) => `
<h2>Electric car models in Spain by size</h2>
${h.table(['Type', 'Models', 'Lowest price', 'Longest entry-version range'], (['urbano', 'compacto', 'suv', 'berlina', 'monovolumen'] as const).map((c) => { const ms = h.M.MODELOS.filter((m) => m.categoria === c); const b = h.M.lista({ orden: 'precio', categoria: [c] })[0]; const l = [...ms].sort((x, y) => h.M.entrada(y).wltp - h.M.entrada(x).wltp)[0]; return [{ urbano: 'City cars', compacto: 'Compacts', suv: 'SUVs', berlina: 'Saloons', monovolumen: 'People carriers' }[c], h.num(ms.length), `${h.M.nombre(b.m)}, ${h.eur(b.v.precio)}`, `${h.M.nombre(l)}, ${h.km(h.M.entrada(l).wltp)}`]; }), 'How many models there are of each type and its two extremes, in the entry version.', ['l', 'r', 'l', 'l'])}
<h2>How to read a card</h2>
<p>The big figure is the price of the cheapest version the brand publishes, with VAT and before grants. Below it is the combined WLTP range of that same version, not of a dearer one. Open the figures to see consumption, charging, boot, seats and what a private buyer would be due from Plan Auto+, which is on a waiting list today.</p>
<h2>From the list to the car that suits you</h2>
<p>If you are already torn between two, put them together in ${h.a('comparar', 'your own head-to-head')}. If you start from the budget, see ${h.a('coches-electricos-baratos', 'the cheapest')}; if trips are what worries you, see ${h.a('autonomia-coches-electricos', 'the longest range')}.</p>`,
  },
});
