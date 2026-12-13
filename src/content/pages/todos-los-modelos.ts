import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';

const n = (h: Helpers) => h.num(h.M.MODELOS.length);
const marcas = (h: Helpers) => h.num(new Set(h.M.MODELOS.map((m) => m.marca)).size);
const sin = (h: Helpers) => h.M.MODELOS.filter((m) => !h.M.conPrecio(m));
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
    intro: (h) => `${n(h)} modelos de coches eléctricos en España, de ${marcas(h)} marcas. Busca el tuyo o filtra por precio, tamaño y autonomía; en cada tarjeta se abren todos sus datos.`,
    resume: (h) => `Este catálogo reúne los coches eléctricos de batería que las marcas vendían en España en diciembre de 2026. Para entrar, un modelo necesita una foto libre de su generación actual y datos españoles que se puedan comprobar: el precio sale de la web española de la marca y la autonomía, la batería y el consumo, de esa misma web o de la base oficial del IDAE. Cuando una marca no publica un dato, aparece «no publicado» en lugar de una estimación. Le pasa al precio de ${h.num(sin(h).length)} modelos, entre ellos los dos Tesla y los Opel, que solo enseñan cuotas o un configurador. Los precios van con IVA y sin restar el Plan Auto+, de modo que no coinciden con el «desde» de los anuncios. El más barato es hoy el ${h.M.nombre(barato(h).m)}, a ${h.eur(barato(h).v.precio)}; el que más lejos llega en su versión de entrada, el ${h.M.nombre(lejos(h))}, con ${h.km(h.M.entrada(lejos(h)).wltp)} WLTP. Faltan marcas cuyo precio no hemos podido leer, como Audi y Ford: preferimos no ponerlas a copiar cifras de terceros.`,
    faqs: (h) => [
      { q: '¿Cuántos modelos de coches eléctricos se venden en España?', a: `En este catálogo hay ${n(h)}, de ${marcas(h)} marcas. No son todos: faltan los que no tienen foto libre de su generación actual y los de marcas cuya web no hemos podido leer, como Audi y Ford. La base del IDAE es más larga porque cuenta cada versión y modelos que ya no se fabrican.` },
      { q: '¿Cuáles son los coches eléctricos más vendidos en España en 2026?', a: (() => { const t = [...h.M.MODELOS].filter((m) => m.ventas).sort((a, b) => b.ventas! - a.ventas!).slice(0, 5); return `De enero a noviembre de 2026, según motor.es: ${t.map((m) => `${h.M.nombre(m)} (${h.num(m.ventas!)})`).join(', ')}. Ordena el catálogo por «Más buscados» para verlos con su precio y su autonomía.`; })() },
      { q: '¿Por qué algunos modelos no tienen precio?', a: 'Porque su marca no da en España un precio al contado que se pueda usar: enseña solo una cuota mensual, una rebaja sin decir desde qué cifra o un configurador. En la tarjeta se explica el caso de cada uno, y el resto de los datos sí está.' },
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
    intro: (h) => `${n(h)} electric car models from ${marcas(h)} brands on sale in Spain. Find yours or filter by price, size and range; each card opens to show every figure.`,
    resume: (h) => `This catalogue brings together the battery-electric cars that brands were selling in Spain in December 2026. To get in, a model needs a freely licensed photo of its current generation and Spanish figures that can be checked: the price comes from the brand’s Spanish website, and range, battery and consumption from that site or from the official IDAE database. When a brand does not publish a figure you will read “not published” rather than an estimate. That is the case for the price of ${h.num(sin(h).length)} models, including both Teslas and the Opels, which only show monthly payments or a configurator. Prices include VAT and do not deduct Plan Auto+, so they will not match the “from” figure in adverts. The cheapest today is the ${h.M.nombre(barato(h).m)}, at ${h.eur(barato(h).v.precio)}; the one that goes furthest in its entry version is the ${h.M.nombre(lejos(h))}, at ${h.km(h.M.entrada(lejos(h)).wltp)} WLTP. Brands whose prices we could not read, such as Audi and Ford, are missing: we would rather leave them out than copy third-party figures.`,
    faqs: (h) => [
      { q: 'How many electric car models are sold in Spain?', a: `This catalogue has ${n(h)}, from ${marcas(h)} brands. That is not all of them: cars with no free photo of their current generation are missing, and so are brands whose website we could not read, such as Audi and Ford. The IDAE database is longer because it counts every version and cars no longer built.` },
      { q: 'Which electric cars sell best in Spain in 2026?', a: (() => { const t = [...h.M.MODELOS].filter((m) => m.ventas).sort((a, b) => b.ventas! - a.ventas!).slice(0, 5); return `From January to November 2026, according to motor.es: ${t.map((m) => `${h.M.nombre(m)} (${h.num(m.ventas!)})`).join(', ')}. Sort the catalogue by “Most searched” to see them with their price and range.`; })() },
      { q: 'Why do some models have no price?', a: 'Because their brand gives no usable cash price in Spain: it only shows a monthly payment, a saving without saying from what figure, or a configurator. The card explains each case, and the other figures, range and battery included, are there.' },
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
