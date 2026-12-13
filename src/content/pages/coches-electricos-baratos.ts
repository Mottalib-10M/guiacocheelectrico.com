import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import { entrada } from '../../lib/engine/autoplus';

const LIMITE = 25000;
const baratos = (h: Helpers) => h.M.lista({ orden: 'precio' }).filter((r) => r.v.precio <= LIMITE);
/** El más barato con un número de plazas dado o más. */
const conPlazas = (h: Helpers, n: number) => baratos(h).find((r) => (r.m.plazas ?? 0) >= n)!;
const enLista = (h: Helpers) => baratos(h).filter((r) => r.m.listaBlanca?.bateria).map((r) => h.a(r.m.id, h.M.nombre(r.m)));
const cuatro = (h: Helpers) => baratos(h).filter((r) => r.m.plazas === 4).map((r) => h.M.nombre(r.m));
const tabla = (h: Helpers) => {
  const es = h.lang === 'es';
  return h.table(es ? ['Modelo', 'Precio sin ayudas', 'Ayuda particular', 'Coste tras la ayuda', 'WLTP'] : ['Model', 'Price before grants', 'Private grant', 'Cost after grant', 'WLTP'],
    baratos(h).map((r) => [h.a(r.m.id, h.M.nombre(r.m)), `${h.eur(r.v.precio)} (${h.M.tipoCorto(r.m, h.lang)})`, h.eur(r.ayuda), h.eur(r.neto), h.km(r.autonomia)]),
    es ? `Modelos del catálogo con precio de marca de hasta ${h.eur(LIMITE)} con IVA, del que menos se paga hoy al que más. Entre paréntesis, si es oferta o tarifa: no se pueden restar entre sí.` : `Catalogue models with a brand price up to ${h.eur(LIMITE)} including VAT, from the one you pay least for today. In brackets, whether it is an offer or a list price: the two cannot be subtracted.`, ['l', 'r', 'r', 'r', 'r']);
};

export default defineGuide({
  id: 'coches-electricos-baratos', group: 'elegir', order: 1, tipo: 'lista', orden: 'precio', filtro: (m) => !m.financiado && (entrada(m).precio ?? Infinity) <= LIMITE,
  sources: ['boe_rd609', 'lista_blanca', 'dacia_spring', 'leapmotor_t03', 'byd_dolphin_surf', 'citroen_ec3'],
  related: ['coches-electricos-pequenos', 'precio-coche-electrico', 'dacia-spring-vs-leapmotor-t03', 'plan-auto-plus'],
  es: {
    slug: 'coches-electricos-baratos', nav: 'Baratos', card: 'Los más baratos con su precio real y lo que queda tras la ayuda.',
    title: 'Coches eléctricos baratos en España 2026: precio real',
    description: 'Coches eléctricos baratos en España 2026: precio sin ayudas que dan las marcas, lo que resta cada letra pequeña y el coste tras el Plan Auto+ según el BOE.',
    h1: 'Coches eléctricos baratos: el precio de verdad y lo que queda tras la ayuda',
    intro: (h) => { const r = baratos(h)[0]; return `De los coches eléctricos baratos en España, el que menos pagas hoy en el concesionario es el <strong>${h.M.nombre(r.m)}</strong>: ${h.eur(r.v.precio)} (${h.M.tipoCorto(r.m, 'es')}), y ${h.eur(r.neto)} si algún día cobras el Plan Auto+. Abajo están todos los que no pasan de ${h.eur(LIMITE)}.`; },
    resume: (h) => `Los precios de los coches eléctricos baratos que se ven en España casi nunca son comparables entre sí. Dacia anuncia el Spring restando ya el Plan Auto+ y un certificado de ahorro energético, y exige financiar; Leapmotor también resta la ayuda y el certificado en el T03, para unidades en stock; BYD resta su promoción y el certificado pero no la ayuda del Estado; Citroën incluye el certificado y no aclara si resta la ayuda. Para compararlos hemos deshecho cada cálculo con la nota de la propia marca y los ponemos a todos en el mismo punto: precio sin ayudas, con IVA. Después aplicamos la fórmula del Real Decreto 609/2026. Ahí aparece lo que los carteles esconden: un coche fabricado en Europa y en la Lista Blanca recibe hasta ${h.eur(1125)} más que uno de fuera, y eso cambia el orden. El coste tras la ayuda solo vale si la ayuda se paga, y en diciembre de 2026 los fondos de los particulares están agotados según la prensa: cualquier precio con «Plan Auto+ incluido» es hoy una promesa con lista de espera.`,
    faqs: (h) => [
      { q: '¿Cuál es el coche eléctrico más barato de España?', a: (() => { const r = h.M.lista({ orden: 'precio' })[0]; return `De los modelos que comparamos, el más barato sin ayudas es el ${h.M.nombre(r.m)}, a ${h.eur(r.v.precio)} con IVA (${h.M.tipoCorto(r.m, 'es')}) según la web de ${r.m.marca}. Los precios «desde» más bajos que circulan restan ya el Plan Auto+, el certificado de ahorro energético o una promoción ligada a financiar con la marca.`; })() },
      { q: '¿Por qué un coche eléctrico barato puede costar más tras la ayuda que otro más caro?', a: `Porque la ayuda depende de dónde se fabrica. Un eléctrico en la Lista Blanca con batería europea recibe 4500 euros como particular; uno que no figura, 3375 euros. Con precios de marca cercanos, esos 1125 euros de diferencia pueden invertir el orden de la lista.` },
      { q: '¿Me conviene un precio que ya descuenta el Plan Auto+?', a: `Solo si sabes quién asume el riesgo. Con los fondos de particulares agotados según la prensa desde el ${h.date(h.P.autoplus.estado.agotadoPrensa)}, una solicitud nueva va a lista de espera sin derecho a cobrar. Si el concesionario te descuenta la ayuda, pregunta por escrito qué pasa si no llega.` },
      { q: '¿Qué es el CAE que restan algunas marcas del precio?', a: 'Es la venta del certificado de ahorro energético que genera la compra de un eléctrico. Dacia, Leapmotor, BYD y Citroën lo descuentan del precio anunciado, con importes de 800 a 950 euros según la nota de cada marca. No es una ayuda del Programa Auto+ y se tramita aparte.' },
    ],
    body: (h) => `
${tabla(h)}
<h2>Cómo comparamos los coches eléctricos baratos en España</h2>
<p>Partimos siempre de lo que dice la web española de la marca y de su nota. Si la marca da una tarifa sin promociones, usamos esa tarifa. Si solo da un precio promocional que resta el Plan Auto+ o el certificado de ahorro energético, sumamos de vuelta esas cantidades. Si no explica nada, tomamos el precio tal cual y lo decimos en la ficha. El resultado no es el precio más bajo posible, sino uno que se puede comparar.</p>
<h2>Lo que la ayuda cambia entre los más baratos</h2>
<p>Todos los coches de esta página están muy por debajo de 35 000 euros sin IVA, así que reciben el 25 % del criterio de precio. La diferencia está en el origen. Con batería europea según la Lista Blanca, y por tanto con derecho a la ayuda completa, están ${enLista(h).join(', ')}. El ${h.a('dacia-spring', 'Dacia Spring')}, el ${h.a('leapmotor-t03', 'Leapmotor T03')} y el ${h.a('byd-dolphin-surf', 'BYD Dolphin Surf')} no figuran y se quedan en 3375 euros. La tabla ordena por lo que pagas hoy; la última columna dice lo que quedaría si la ayuda se cobra.</p>
<h2>Cuatro plazas o cinco</h2>
<p>Varios de los eléctricos más baratos son urbanos de cuatro plazas: ${cuatro(h).join(', ')}. Si alguna vez viajáis cinco, el más barato con cinco plazas es el ${h.M.nombre(conPlazas(h, 5).m)}, a ${h.eur(conPlazas(h, 5).v.precio)}. Lo comparamos con otros pequeños en ${h.a('coches-electricos-pequenos', 'coches eléctricos pequeños')}.</p>
<h2>Autonomía: lo que se gana pagando un poco más</h2>
<p>Entre los baratos, la autonomía WLTP de la versión de entrada va de ${h.km(Math.min(...baratos(h).map((r) => r.autonomia)))} a ${h.km(Math.max(...baratos(h).map((r) => r.autonomia)))}. Para el día a día de casi todo el mundo basta; para viajar, cuenta la potencia de carga rápida, que en este grupo es baja o la marca no la publica. Lo detallamos en cada ficha y en ${h.a('autonomia-coches-electricos', 'autonomía de los coches eléctricos')}.</p>`,
  },
  en: {
    slug: 'cheap-electric-cars', nav: 'Cheap', card: 'The cheapest, with their real price and what is left after the grant.',
    title: 'Cheap electric cars Spain 2026: the real price, compared',
    description: 'Cheap electric cars in Spain 2026: the price before grants that brands give, what each small print takes off, and the cost after Plan Auto+ under the BOE.',
    h1: 'Cheap electric cars in Spain: the real price, and what is left after the grant',
    intro: (h) => { const r = baratos(h)[0]; return `Of the cheap electric cars in Spain, the one you pay least for at the dealer today is the <strong>${h.M.nombre(r.m)}</strong>: ${h.eur(r.v.precio)} (${h.M.tipoCorto(r.m, 'en')}), and ${h.eur(r.neto)} if Plan Auto+ is ever paid. Every model up to ${h.eur(LIMITE)} is below.`; },
    resume: (h) => `The cheap electric car prices you see advertised in Spain are almost never comparable with each other. Dacia advertises the Spring with Plan Auto+ and an energy-saving certificate already taken off, and requires its own finance; Leapmotor also takes off the grant and the certificate on the T03, for stock cars; BYD takes off its promotion and the certificate but not the State grant; Citroën includes the certificate and does not say whether it deducts the grant. To compare them we undid each calculation using the brand’s own note and brought them all to the same point: price before grants, VAT included. Then we applied the formula of Royal Decree 609/2026. That shows what the adverts hide: a car built in Europe and on the white list gets up to ${h.eur(1125)} more than one built elsewhere, and that changes the order. The cost after the grant only holds if the grant is paid, and in December 2026 private buyers’ funds are used up according to the press: any price “with Plan Auto+ included” is, for now, a promise with a waiting list.`,
    faqs: (h) => [
      { q: 'What is the cheapest electric car in Spain?', a: (() => { const r = h.M.lista({ orden: 'precio' })[0]; return `Of the models we compare, the cheapest before grants is the ${h.M.nombre(r.m)}, at ${h.eur(r.v.precio)} including VAT (${h.M.tipoCorto(r.m, 'en')}) according to ${r.m.marca}’s website. The lowest “from” prices going around already deduct Plan Auto+, the energy-saving certificate or a promotion tied to the brand’s finance.`; })() },
      { q: 'Why can a cheap electric car cost more after the grant than a dearer one?', a: 'Because the grant depends on where the car is built. An electric car on the white list with a European battery gets €4,500 from a private buyer’s grant; one not on the list gets €3,375. With brand prices close together, that €1,125 gap can turn the list around.' },
      { q: 'Is a price that already deducts Plan Auto+ a good deal?', a: `Only if you know who carries the risk. With private buyers’ funds used up according to the press since ${h.date(h.P.autoplus.estado.agotadoPrensa)}, a new application joins a waiting list with no right to payment. If the dealer deducts the grant, ask in writing what happens if it never arrives.` },
      { q: 'What is the CAE some brands take off the price?', a: 'It is the sale of the energy-saving certificate created when an electric car is bought. Dacia, Leapmotor, BYD and Citroën take it off their advertised price, with amounts of €800 to €950 according to each brand’s note. It is not part of Programa Auto+ and is handled separately.' },
    ],
    body: (h) => `
${tabla(h)}
<h2>How we compare cheap electric cars in Spain</h2>
<p>We always start from the brand’s Spanish website and its note. If the brand gives a list price without promotions, we use it. If it only gives a promotional price that deducts Plan Auto+ or the energy-saving certificate, we add those amounts back. If it explains nothing, we take the price as given and say so on the model page. The result is not the lowest possible price, but one you can compare.</p>
<h2>What the grant changes among the cheapest</h2>
<p>Every car on this page is well under €35,000 before VAT, so all get the 25% price share. The difference is origin. Listed with a European battery, and so due the full grant: ${enLista(h).join(', ')}. The ${h.a('dacia-spring', 'Dacia Spring')}, ${h.a('leapmotor-t03', 'Leapmotor T03')} and ${h.a('byd-dolphin-surf', 'BYD Dolphin Surf')} are not, and stay at €3,375. The table ranks them by what you pay today; the last column shows what would be left if the grant comes through.</p>
<h2>Four seats or five</h2>
<p>Several of the cheapest electric cars are four-seat city cars: ${cuatro(h).join(', ')}. If you sometimes travel as five, the cheapest with five seats is the ${h.M.nombre(conPlazas(h, 5).m)}, at ${h.eur(conPlazas(h, 5).v.precio)}. We compare it with other small cars on ${h.a('coches-electricos-pequenos', 'small electric cars')}.</p>
<h2>Range: what a little more money buys</h2>
<p>Among the cheap cars, the entry version’s WLTP range runs from ${h.km(Math.min(...baratos(h).map((r) => r.autonomia)))} to ${h.km(Math.max(...baratos(h).map((r) => r.autonomia)))}. That covers most people’s daily driving; for trips, fast-charging power matters, and in this group it is low or the brand does not publish it. Each model page has the detail, and so does ${h.a('autonomia-coches-electricos', 'electric car range')}.</p>`,
  },
});
