import { defineGuide } from '../../lib/guide-types';

export default defineGuide({
  id: 'coches-electricos-segunda-mano', group: 'elegir', order: 6, tipo: 'seminuevo',
  sources: ['boe_rd609', 'mintur_qa', 'boe_conv_l1'],
  related: ['plan-auto-plus', 'precio-coche-electrico', 'coches-electricos-baratos', 'coches-electricos-europeos'],
  es: {
    slug: 'coches-electricos-segunda-mano', nav: 'Segunda mano', card: 'Qué seminuevos admite el Plan Auto+, hoy en lista de espera, y cuáles no.',
    title: 'Coches eléctricos de segunda mano 2026: ayuda Plan Auto+',
    description: 'Coches eléctricos de segunda mano y Plan Auto+: qué seminuevos entran como «otros vehículos», el plazo de 12 meses, el concesionario y cuánto daría la ayuda.',
    h1: 'Coches eléctricos de segunda mano: cuándo un seminuevo cobra el Plan Auto+',
    intro: (h) => `Un coche eléctrico de segunda mano solo entra si lo vende un concesionario del grupo de la marca, se matriculó en España desde el ${h.date(h.P.autoplus.convocatoria2026.otrosDesde)} y no pasan más de ${h.num(h.P.autoplus.otrosMesesMax)} meses hasta la factura: coches de km 0, de demostración o de flota. Compruébalo con tu caso.`,
    resume: (h) => `El Programa Auto+ no es solo para coches nuevos. El Real Decreto 609/2026 admite lo que llama «otros vehículos»: coches comprados a través de un concesionario o punto de venta del grupo fabricante o importador, matriculados por primera vez en España como nuevos, siempre que entre esa primera matriculación y la factura no pasen más de ${h.num(h.P.autoplus.otrosMesesMax)} meses. Para la convocatoria de 2026, la primera matriculación tiene que ser del ${h.date(h.P.autoplus.convocatoria2026.otrosDesde)} o posterior. En la práctica son los coches de kilómetro cero, de demostración, de gerencia o de flota que vende la red oficial. Un coche de segunda mano comprado a un particular, en un compraventa independiente o importado de otro país no cumple esas condiciones. La cuantía se calcula con la misma fórmula que un coche nuevo, sobre el precio de tu factura sin impuestos, y el descuento de 1000 euros del concesionario solo se exige en los nuevos. Como en todo el programa, el particular cobra un solo vehículo con ayuda y, desde noviembre de 2026, entra en lista de espera.`,
    faqs: (h) => [
      { q: '¿Un coche eléctrico de kilómetro cero tiene ayuda del Plan Auto+?', a: `Puede tenerla como «otro vehículo»: si lo vende un concesionario de la red de la marca, se matriculó por primera vez en España desde el ${h.date(h.P.autoplus.convocatoria2026.otrosDesde)} y no han pasado más de ${h.num(h.P.autoplus.otrosMesesMax)} meses entre esa matriculación y tu factura. La cuantía sale de la misma fórmula, sobre el precio de factura sin IVA.` },
      { q: '¿Puedo pedir el Plan Auto+ si compro un eléctrico usado a un particular?', a: 'No. El Real Decreto exige que los «otros vehículos» se compren a través de un concesionario o punto de venta del grupo fabricante o importador. Una compra entre particulares o en un vendedor independiente no entra, aunque el coche sea casi nuevo.' },
      { q: '¿Se puede cobrar dos veces la ayuda por el mismo coche?', a: 'No. El artículo 3.2 del Real Decreto dice que la ayuda se otorga una sola vez por vehículo y que no se puede pedir otra en transmisiones posteriores de un coche ya subvencionado. Pregunta al concesionario si la unidad cobró ayuda con su primer titular.' },
    ],
    body: (h) => `
<h2>Coches eléctricos de segunda mano: las cuatro condiciones</h2>
<p>Primera, que la compra se haga en un concesionario o punto de venta del grupo fabricante o importador. Segunda, que la primera matriculación como vehículo nuevo se hiciera en España. Tercera, que esa primera matriculación sea del ${h.date(h.P.autoplus.convocatoria2026.otrosDesde)} o posterior en la convocatoria de 2026. Cuarta, que entre la primera matriculación y la fecha de la factura no pasen más de ${h.num(h.P.autoplus.otrosMesesMax)} meses. La herramienta de esta página pide la última y la primera; las otras dos las tiene que confirmar el vendedor.</p>
<h2>La ayuda sale de la factura, no del precio de nuevo</h2>
<p>La base es el coste de adquisición: precio en factura sin impuestos, con extras y descontadas las rebajas. Un seminuevo suele costar menos que el mismo coche nuevo, así que la base baja, pero mientras no pase de 35.000 euros sin IVA el porcentaje es el mismo y la ayuda también. La herramienta toma el precio de nuevo como referencia; con tu factura, la cifra exacta se calcula en ${h.a('plan-auto-plus', 'Plan Auto+')}.</p>
<h2>Lo que hay que pedir al concesionario</h2>
<p>La ficha técnica y el permiso de circulación definitivos, con la fecha de primera matriculación; la factura a tu nombre; y la confirmación de que la unidad no cobró ayuda con un titular anterior. Con eso tienes los datos que pide la solicitud del Ministerio.</p>`,
  },
  en: {
    slug: 'used-electric-cars', nav: 'Used', card: 'Which nearly-new cars Plan Auto+ accepts (waiting list for now), and which it does not.',
    title: 'Used electric cars in Spain: Plan Auto+ grant rules 2026',
    description: 'Used electric cars and Plan Auto+ in Spain: which nearly-new cars qualify as “other vehicles”, the 12-month window, the dealer rule and what the grant would be.',
    h1: 'Used electric cars: when a nearly-new car gets the Plan Auto+ grant',
    intro: (h) => `A used electric car in Spain only qualifies if a dealer of the brand’s group sells it, it was first registered in Spain from ${h.date(h.P.autoplus.convocatoria2026.otrosDesde)}, and no more than ${h.num(h.P.autoplus.otrosMesesMax)} months pass before the invoice: pre-registered, demonstrator or fleet cars. Check your own case.`,
    resume: (h) => `Programa Auto+ is not only for new cars. Royal Decree 609/2026 also covers what it calls “other vehicles”: cars bought through a dealer or outlet of the maker’s or importer’s group, first registered in Spain as new, provided no more than ${h.num(h.P.autoplus.otrosMesesMax)} months pass between that first registration and the invoice. For the 2026 call, first registration must be on or after ${h.date(h.P.autoplus.convocatoria2026.otrosDesde)}. In practice these are pre-registered, demonstrator, management or fleet cars sold by the official network. A used car bought from a private seller, an independent trader or imported from another country does not meet those conditions. The amount follows the same formula as a new car, on your invoice price before tax, and the dealer’s €1,000 discount is only required on new cars. As across the whole programme, a private buyer gets one subsidised vehicle and, since November 2026, joins the waiting list.`,
    faqs: (h) => [
      { q: 'Does a pre-registered electric car get Plan Auto+?', a: `It can, as an “other vehicle”: if a dealer of the brand’s network sells it, it was first registered in Spain on or after ${h.date(h.P.autoplus.convocatoria2026.otrosDesde)} and no more than ${h.num(h.P.autoplus.otrosMesesMax)} months have passed between that registration and your invoice. The amount comes from the same formula, on the invoice price before VAT.` },
      { q: 'Can I claim Plan Auto+ on a used electric car from a private seller?', a: 'No. The decree requires “other vehicles” to be bought through a dealer or outlet of the maker’s or importer’s group. A private sale or a purchase from an independent trader does not qualify, even if the car is almost new.' },
      { q: 'Can the same car get the grant twice?', a: 'No. Article 3.2 of the decree says the grant is given once per vehicle and cannot be claimed again on later sales of a car already subsidised. Ask the dealer whether the car received a grant with its first owner.' },
    ],
    body: (h) => `
<h2>Used electric cars in Spain: the four conditions</h2>
<p>First, the purchase is made from a dealer or outlet of the maker’s or importer’s group. Second, the first registration as a new vehicle took place in Spain. Third, that first registration is on or after ${h.date(h.P.autoplus.convocatoria2026.otrosDesde)} for the 2026 call. Fourth, no more than ${h.num(h.P.autoplus.otrosMesesMax)} months pass between first registration and the invoice date. The tool on this page asks for the first and the last; the seller has to confirm the other two.</p>
<h2>The grant comes from the invoice, not the new-car price</h2>
<p>The basis is the purchase cost: invoice price before tax, with extras and after discounts. A nearly-new car usually costs less than the same car new, so the basis drops, but as long as it stays at or under €35,000 before VAT the percentage, and the grant, stay the same. The tool uses the new-car price as a reference; with your invoice, the exact figure is worked out on ${h.a('plan-auto-plus', 'Plan Auto+')}.</p>
<h2>What to ask the dealer for</h2>
<p>The final technical sheet and registration certificate showing the first registration date; the invoice in your name; and confirmation that the car did not receive a grant with a previous owner. That gives you the details the ministry’s application asks for.</p>`,
  },
});
