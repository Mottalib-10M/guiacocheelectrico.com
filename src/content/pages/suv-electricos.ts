import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';

const suv = (h: Helpers) => h.M.MODELOS.filter((m) => m.categoria === 'suv');
const tabla = (h: Helpers) => {
  const es = h.lang === 'es';
  return h.table(es ? ['SUV', 'Largo', 'Maletero', 'WLTP máx.', 'Precio sin ayudas', 'Ayuda'] : ['SUV', 'Length', 'Boot', 'Max WLTP', 'Price before grants', 'Grant'],
    suv(h).map((m) => { const v = h.M.entrada(m); const a = h.M.ayudaVersion(m, v); return [h.a(m.id, h.M.nombre(m)), m.largo ? `${h.num(m.largo, 2)} m` : '–', m.maletero ? `${h.num(m.maletero)} l` : '–', h.km(h.M.maxAutonomia(m).wltp), v.precio != null ? h.eur(v.precio) : (es ? 'en el configurador' : 'in the configurator'), v.precio != null ? h.eur(a.ayuda) : '–']; }),
    es ? 'Datos de la web española de cada marca; el maletero del Tesla Model Y es el espacio de carga con los asientos traseros plegados, como lo da Tesla.' : 'Figures from each brand’s Spanish website; the Tesla Model Y boot is load space with the rear seats folded, as Tesla gives it.', ['l', 'r', 'r', 'r', 'r', 'r']);
};

export default defineGuide({
  id: 'suv-electricos', group: 'elegir', order: 3, modo: 'lista', categorias: ['suv'], defaults: { presupuesto: 45000, orden: 'autonomia' },
  sources: ['boe_rd609', 'lista_blanca', 'tesla_modely', 'renault_4', 'volvo_ex30', 'kia_ev3'],
  related: ['autonomia-coches-electricos', 'tesla-model-y', 'kia-ev3', 'coches-electricos-europeos'],
  es: {
    slug: 'suv-electricos', nav: 'SUV', card: 'SUV y crossover: tamaño, autonomía y ayuda de cada uno.',
    title: 'SUV eléctricos en España 2026: autonomía, precio y ayuda',
    description: 'SUV eléctricos en España 2026: Tesla Model Y, Kia EV3, Volvo EX30 y Renault 4 comparados por tamaño, maletero, autonomía WLTP, precio de marca y Plan Auto+.',
    h1: 'SUV eléctricos: tamaño, autonomía y cuánto pone el Plan Auto+',
    intro: (h) => { const r = h.M.MODELOS.filter((m) => m.categoria === 'suv' && h.M.conPrecio(m)).map((m) => ({ m, autonomia: h.M.maxAutonomia(m).wltp })).sort((a, b) => b.autonomia - a.autonomia)[0]; return `De los SUV eléctricos en España con precio publicado, el de más autonomía es el <strong>${h.M.nombre(r.m)}</strong>, con ${h.km(r.autonomia)} WLTP. Elige tu presupuesto y la autonomía mínima que necesitas.`; },
    resume: (h) => `Un SUV eléctrico se compra casi siempre por el espacio y para viajar, y ahí los cuatro de esta guía son muy distintos. El Renault 4 es un crossover de algo más de cuatro metros con maletero de 420 litros; el Volvo EX30 y el Kia EV3 rondan los 4,2 y 4,3 metros; el Tesla Model Y pasa de 4,7 metros y da un espacio de carga de más de 2000 litros con los asientos plegados. En autonomía WLTP la horquilla va de ${h.km(310)} a ${h.km(605)}. Para el Plan Auto+ lo que pesa es la fábrica: el Renault 4 y el Volvo EX30 figuran en la Lista Blanca con batería europea y un particular cobraría 4500 euros; el Tesla Model Y figura con montaje europeo pero sin batería europea; el Kia EV3 no figura y se queda en 3375 euros. Los precios de marca de estos SUV quedan por debajo de 35 000 euros sin IVA en sus versiones de entrada, salvo el Model Y, cuyo precio Tesla solo muestra en el configurador.`,
    faqs: (h) => [
      { q: '¿Qué SUV eléctrico tiene más ayuda del Plan Auto+?', a: 'Los que están en la Lista Blanca con batería europea y cuestan menos de 35 000 euros sin IVA: en esta guía, el Renault 4 E-Tech y el Volvo EX30, con 4500 euros para un particular. El Kia EV3 recibiría 3375 euros y el Tesla Model Y, según su precio, 4050 o 3600 euros.' },
      { q: '¿Qué SUV eléctrico tiene el maletero más grande?', a: 'Según los datos de cada marca, el Tesla Model Y, con 2118 litros de espacio de carga con los asientos traseros plegados. Con los asientos en su sitio, el Kia EV3 anuncia 460 litros y el Renault 4, 420 litros; el Volvo EX30, 318 litros. Las marcas no siempre miden igual, compara con cuidado.' },
      { q: '¿Un SUV eléctrico de más de 45 000 euros tiene ayuda?', a: `No para un particular: el tope del Real Decreto 609/2026 es de ${h.eur(45000)} sin impuestos, unos ${h.eur(54450)} con IVA, después de descuentos y con extras. Solo los autónomos y las empresas que compran un eléctrico de 8 o 9 plazas quedan fuera de ese tope.` },
    ],
    body: (h) => `
${tabla(h)}
<h2>Qué SUV eléctrico en España para qué uso</h2>
<p>Si el coche va a hacer viajes largos con la familia, mira primero la autonomía de la versión de batería grande y la potencia de carga rápida: el ${h.a('kia-ev3', 'Kia EV3')} de 81,4 kWh anuncia ${h.km(605)} WLTP, el ${h.a('volvo-ex30', 'Volvo EX30')} Long Range ${h.km(475)} con hasta 175 kW de carga. Si se queda en ciudad y alrededores, el ${h.a('renault-4', 'Renault 4')} de 40 kWh es el más corto de la lista y el que más ayuda recibe por euro pagado.</p>
<h2>La Lista Blanca separa a los SUV</h2>
<p>La diferencia de ayuda entre un SUV y otro no viene del tamaño ni de la batería, sino del origen: montaje en la UE, el 15 % del máximo; batería europea, el 10 %. Por eso el EX30, más caro que el EV3, recibe 1125 euros más. Lo explicamos en ${h.a('coches-electricos-europeos', 'coches eléctricos fabricados en Europa')}.</p>
<h2>El caso del Model Y</h2>
<p>Tesla no enseña el precio del ${h.a('tesla-model-y', 'Model Y')} en su página de modelo, así que no lo situamos en un tramo. Si el precio sin IVA de tu configuración no pasa de 35 000 euros, la ayuda de un particular sería de 4050 euros; entre 35 000 y 45 000, de 3600; por encima, nada.</p>`,
  },
  en: {
    slug: 'electric-suvs', nav: 'SUVs', card: 'SUVs and crossovers: size, range and grant for each.',
    title: 'Electric SUVs in Spain 2026: range, price and grant',
    description: 'Electric SUVs in Spain 2026: Tesla Model Y, Kia EV3, Volvo EX30 and Renault 4 compared on size, boot, WLTP range, brand price and the Plan Auto+ grant.',
    h1: 'Electric SUVs in Spain: size, range and what Plan Auto+ adds',
    intro: (h) => { const r = h.M.MODELOS.filter((m) => m.categoria === 'suv' && h.M.conPrecio(m)).map((m) => ({ m, autonomia: h.M.maxAutonomia(m).wltp })).sort((a, b) => b.autonomia - a.autonomia)[0]; return `Among electric SUVs in Spain with a published price, the longest range is the <strong>${h.M.nombre(r.m)}</strong>, at ${h.km(r.autonomia)} WLTP. Pick your budget and the minimum range you need.`; },
    resume: (h) => `People mostly buy an electric SUV for space and for trips, and there the four in this guide differ a lot. The Renault 4 is a crossover just over four metres long with a 420-litre boot; the Volvo EX30 and Kia EV3 are around 4.2 and 4.3 metres; the Tesla Model Y is over 4.7 metres and offers more than 2,000 litres of load space with the seats folded. WLTP range runs from ${h.km(310)} to ${h.km(605)}. For Plan Auto+ what matters is the factory: the Renault 4 and Volvo EX30 are on the white list with a European battery, so a private buyer would get €4,500; the Tesla Model Y is listed with European assembly but no European battery; the Kia EV3 is not listed and stays at €3,375. The brand prices of these SUVs stay under €35,000 before VAT in their entry versions, except the Model Y, whose price Tesla only shows in its configurator.`,
    faqs: (h) => [
      { q: 'Which electric SUV gets the most Plan Auto+ money?', a: 'Those on the white list with a European battery that cost under €35,000 before VAT: in this guide the Renault 4 E-Tech and the Volvo EX30, at €4,500 for a private buyer. The Kia EV3 would get €3,375 and the Tesla Model Y €4,050 or €3,600 depending on its price.' },
      { q: 'Which electric SUV has the biggest boot?', a: 'According to each brand, the Tesla Model Y, with 2,118 litres of load space with the rear seats folded. With the seats up, Kia quotes 460 litres for the EV3, Renault 420 litres for the 4 and Volvo 318 litres for the EX30. Brands do not always measure the same way, so compare with care.' },
      { q: 'Does an electric SUV over €45,000 get a grant?', a: `Not for a private buyer: Royal Decree 609/2026 caps eligibility at ${h.eur(45000)} before tax, about ${h.eur(54450)} with VAT, after discounts and with extras. Only self-employed buyers and companies buying an eight- or nine-seat electric vehicle escape that cap, under Line 2 of the programme.` },
    ],
    body: (h) => `
${tabla(h)}
<h2>Which electric SUV in Spain for which use</h2>
<p>If the car will do long family trips, look first at the big-battery range and fast-charging power: the 81.4 kWh ${h.a('kia-ev3', 'Kia EV3')} quotes ${h.km(605)} WLTP, the ${h.a('volvo-ex30', 'Volvo EX30')} Long Range ${h.km(475)} with up to 175 kW charging. If it stays in and around town, the 40 kWh ${h.a('renault-4', 'Renault 4')} is the shortest on the list and gets the most grant per euro paid.</p>
<h2>The white list sets the SUVs apart</h2>
<p>The grant gap between SUVs comes not from size or battery but from origin: EU assembly is worth 15% of the cap, a European battery 10%. That is why the EX30, dearer than the EV3, gets €1,125 more. We explain it on ${h.a('coches-electricos-europeos', 'electric cars made in Europe')}.</p>
<h2>The Model Y case</h2>
<p>Tesla does not show the ${h.a('tesla-model-y', 'Model Y')} price on its model page, so we do not place it in a band. If your configuration’s pre-VAT price stays at or under €35,000, a private buyer’s grant would be €4,050; between €35,000 and €45,000, €3,600; above that, nothing.</p>`,
  },
});
