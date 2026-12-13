import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import type { Modelo } from '../../lib/engine/autoplus';

const suv = (h: Helpers) => h.M.MODELOS.filter((m) => m.categoria === 'suv').sort(h.M.porInteres);
const con = (h: Helpers, v: (m: Modelo) => number | null) => suv(h).filter((m) => v(m) != null).sort((a, b) => v(b)! - v(a)!);
/** El más barato de los que suman toda la parte europea. */
const completos = (h: Helpers) => h.M.lista({ orden: 'precio', categoria: ['suv'] }).filter((r) => r.ayuda === h.P.autoplus.maximos.linea1.M1);
const tabla = (h: Helpers) => {
  const es = h.lang === 'es';
  return h.table(es ? ['SUV', 'Largo', 'Maletero', 'WLTP', 'Precio sin ayudas', 'Ayuda'] : ['SUV', 'Length', 'Boot', 'WLTP', 'Price before grants', 'Grant'],
    suv(h).slice(0, 15).map((m) => { const v = h.M.entrada(m); const a = h.M.ayudaVersion(m, v); return [h.a(m.id, h.M.nombre(m)), m.largo ? `${h.num(m.largo, 2)} m` : '–', m.maletero ? `${h.num(m.maletero)} l` : '–', h.M.kmVersion(v, h.lang), `${h.eur(v.precio!)}${m.financiado ? (es ? ', con financiación' : ', with finance') : ''}`, h.eur(a.ayuda)]; }),
    es ? 'Los quince SUV más buscados o más matriculados en España; los demás están en las tarjetas de arriba. Datos de la web española de cada marca.' : 'The fifteen most searched or most registered SUVs in Spain; the rest are in the cards above. Figures from each brand’s Spanish website.', ['l', 'r', 'r', 'r', 'r', 'r']);
};

export default defineGuide({
  id: 'suv-electricos', group: 'elegir', order: 3, tipo: 'lista', orden: 'interes', filtro: (m) => m.categoria === 'suv',
  sources: ['idae', 'boe_rd609', 'lista_blanca', 'tesla_modely', 'renault_4', 'volvo_ex30', 'kia_ev3'],
  related: ['autonomia-coches-electricos', 'tesla-model-y', 'kia-ev3', 'coches-electricos-europeos'],
  es: {
    slug: 'suv-electricos', nav: 'SUV', card: 'SUV y crossover: tamaño, autonomía y ayuda de cada uno.',
    title: 'SUV eléctricos en España 2026: autonomía, precio y ayuda',
    description: 'SUV eléctricos en España 2026: Tesla Model Y, Kia EV3, Volvo EX30 y Renault 4 comparados por tamaño, maletero, autonomía WLTP, precio de marca y Plan Auto+.',
    h1: 'SUV eléctricos: tamaño, autonomía y cuánto pone el Plan Auto+',
    intro: (h) => { const r = h.M.MODELOS.filter((m) => m.categoria === 'suv' && h.M.conPrecio(m)).map((m) => ({ m, autonomia: h.M.maxAutonomia(m).wltp })).sort((a, b) => b.autonomia - a.autonomia)[0]; return `De los SUV eléctricos en España con precio publicado, el de más autonomía es el <strong>${h.M.nombre(r.m)}</strong>, con ${h.km(r.autonomia)} WLTP. Compara los ${h.num(suv(h).length)} del catálogo por precio, autonomía o maletero.`; },
    resume: (h) => `Un SUV eléctrico se compra casi siempre por el espacio y para viajar, y ahí los cuatro más conocidos son muy distintos. El Renault 4 es un crossover de algo más de cuatro metros con maletero de 420 litros; el Volvo EX30 y el Kia EV3 rondan los 4,2 y 4,3 metros; el Tesla Model Y pasa de 4,7 metros y da un espacio de carga de más de 2000 litros con los asientos plegados. En autonomía WLTP, los cuatro van de ${h.km(310)} a ${h.km(605)}. Para el Plan Auto+ lo que pesa es la fábrica: el Renault 4 y el Volvo EX30 figuran en la Lista Blanca con batería europea y un particular cobraría 4500 euros; el Tesla Model Y figura con montaje europeo pero sin batería europea; el Kia EV3 no figura y se queda en 3375 euros. Los precios de marca de estos SUV quedan por debajo de 35 000 euros sin IVA en sus versiones de entrada, también el Model Y, que según motor.es parte de 40 990 euros con IVA.`,
    faqs: (h) => [
      { q: '¿Qué SUV eléctrico tiene más ayuda del Plan Auto+?', a: (() => { const c = completos(h); return `Los que están en la Lista Blanca con batería europea y cuestan menos de 35 000 euros sin IVA: ${h.num(c.length)} SUV del catálogo reciben los 4500 euros de un particular. Los más baratos son ${c.slice(0, 3).map((r) => h.M.nombre(r.m)).join(', ')}. El Kia EV3 recibiría 3375 euros y el Tesla Model Y, 4050.`; })() },
      { q: '¿Qué SUV eléctrico tiene el maletero más grande?', a: (() => { const c = con(h, (m) => m.maletero); return `Entre los SUV cuya marca publica el dato con los asientos en su sitio, el ${h.M.nombre(c[0])}, con ${h.num(c[0].maletero!)} litros, seguido del ${h.M.nombre(c[1])}, con ${h.num(c[1].maletero!)}. Tesla da para el Model Y 2118 litros, pero con los asientos traseros plegados, y no se puede comparar. Las marcas no siempre miden igual.`; })() },
      { q: '¿Un SUV eléctrico de más de 45 000 euros tiene ayuda?', a: `No para un particular: el tope del Real Decreto 609/2026 es de ${h.eur(45000)} sin impuestos, unos ${h.eur(54450)} con IVA, después de descuentos y con extras. Solo los autónomos y las empresas que compran un eléctrico de 8 o 9 plazas quedan fuera de ese tope.` },
    ],
    body: (h) => `
${tabla(h)}
<h2>Qué SUV eléctrico en España para qué uso</h2>
<p>Si el coche va a hacer viajes largos con la familia, mira primero la autonomía de la versión de batería grande y la potencia de carga rápida: el ${h.a('kia-ev3', 'Kia EV3')} de 81,4 kWh anuncia ${h.km(605)} WLTP, el ${h.a('volvo-ex30', 'Volvo EX30')} Long Range ${h.km(475)} con hasta 175 kW de carga. Si se queda en ciudad y alrededores, el ${h.a('renault-4', 'Renault 4')} de 40 kWh mide 4,14 metros y cobra la ayuda completa.</p>
<h2>La Lista Blanca separa a los SUV</h2>
<p>La diferencia de ayuda entre un SUV y otro no viene del tamaño ni de la batería, sino del origen: montaje en la UE, el 15 % del máximo; batería europea, el 10 %. Por eso el EX30, con una tarifa parecida a la del EV3, recibe 1125 euros más. Lo explicamos en ${h.a('coches-electricos-europeos', 'coches eléctricos fabricados en Europa')}.</p>
<h2>El caso del Model Y</h2>
<p>Tesla solo enseña el precio del ${h.a('tesla-model-y', 'Model Y')} en su configurador; usamos el del catálogo de motor.es, 40 990 euros, que sin IVA queda en el tramo alto. Si el precio sin IVA de tu configuración no pasa de 35 000 euros, la ayuda de un particular sería de 4050 euros; entre 35 000 y 45 000, de 3600; por encima, nada.</p>`,
  },
  en: {
    slug: 'electric-suvs', nav: 'SUVs', card: 'SUVs and crossovers: size, range and grant for each.',
    title: 'Electric SUVs in Spain 2026: range, price and grant',
    description: 'Electric SUVs in Spain 2026: Tesla Model Y, Kia EV3, Volvo EX30 and Renault 4 compared on size, boot, WLTP range, brand price and the Plan Auto+ grant.',
    h1: 'Electric SUVs in Spain: size, range and what Plan Auto+ adds',
    intro: (h) => { const r = h.M.MODELOS.filter((m) => m.categoria === 'suv' && h.M.conPrecio(m)).map((m) => ({ m, autonomia: h.M.maxAutonomia(m).wltp })).sort((a, b) => b.autonomia - a.autonomia)[0]; return `Among electric SUVs in Spain with a published price, the longest range is the <strong>${h.M.nombre(r.m)}</strong>, at ${h.km(r.autonomia)} WLTP. Compare all ${h.num(suv(h).length)} in the catalogue by price, range or boot.`; },
    resume: (h) => `People mostly buy an electric SUV for space and for trips, and there the four best known differ a lot. The Renault 4 is a crossover just over four metres long with a 420-litre boot; the Volvo EX30 and Kia EV3 are around 4.2 and 4.3 metres; the Tesla Model Y is over 4.7 metres and offers more than 2,000 litres of load space with the seats folded. WLTP range across the four runs from ${h.km(310)} to ${h.km(605)}. For Plan Auto+ what matters is the factory: the Renault 4 and Volvo EX30 are on the white list with a European battery, so a private buyer would get €4,500; the Tesla Model Y is listed with European assembly but no European battery; the Kia EV3 is not listed and stays at €3,375. The brand prices of these SUVs stay under €35,000 before VAT in their entry versions, the Model Y included, which starts at €40,990 with VAT according to motor.es.`,
    faqs: (h) => [
      { q: 'Which electric SUV gets the most Plan Auto+ money?', a: (() => { const c = completos(h); return `Those on the white list with a European battery that cost under €35,000 before VAT: ${h.num(c.length)} SUVs in the catalogue get a private buyer’s full €4,500. The cheapest are the ${c.slice(0, 3).map((r) => h.M.nombre(r.m)).join(', ')}. The Kia EV3 would get €3,375 and the Tesla Model Y €4,050.`; })() },
      { q: 'Which electric SUV has the biggest boot?', a: (() => { const c = con(h, (m) => m.maletero); return `Among SUVs whose brand publishes the figure with the seats up, the ${h.M.nombre(c[0])}, at ${h.num(c[0].maletero!)} litres, followed by the ${h.M.nombre(c[1])}, at ${h.num(c[1].maletero!)}. Tesla quotes 2,118 litres for the Model Y, but with the rear seats folded, so it cannot be compared. Brands do not always measure the same way.`; })() },
      { q: 'Does an electric SUV over €45,000 get a grant?', a: `Not for a private buyer: Royal Decree 609/2026 caps eligibility at ${h.eur(45000)} before tax, about ${h.eur(54450)} with VAT, after discounts and with extras. Only self-employed buyers and companies buying an eight- or nine-seat electric vehicle escape that cap, under Line 2 of the programme.` },
    ],
    body: (h) => `
${tabla(h)}
<h2>Which electric SUV in Spain for which use</h2>
<p>If the car will do long family trips, look first at the big-battery range and fast-charging power: the 81.4 kWh ${h.a('kia-ev3', 'Kia EV3')} quotes ${h.km(605)} WLTP, the ${h.a('volvo-ex30', 'Volvo EX30')} Long Range ${h.km(475)} with up to 175 kW charging. If it stays in and around town, the 40 kWh ${h.a('renault-4', 'Renault 4')} is 4.14 metres long and gets the full grant.</p>
<h2>The white list sets the SUVs apart</h2>
<p>The grant gap between SUVs comes not from size or battery but from origin: EU assembly is worth 15% of the cap, a European battery 10%. That is why the EX30, with a list price close to the EV3’s, gets €1,125 more. We explain it on ${h.a('coches-electricos-europeos', 'electric cars made in Europe')}.</p>
<h2>The Model Y case</h2>
<p>Tesla only shows the ${h.a('tesla-model-y', 'Model Y')} price in its configurator; we use the motor.es list price, €40,990, which falls in the higher band before VAT. If your configuration’s pre-VAT price stays at or under €35,000, a private buyer’s grant would be €4,050; between €35,000 and €45,000, €3,600; above that, nothing.</p>`,
  },
});
