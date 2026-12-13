import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import type { Modelo } from '../../lib/engine/autoplus';

const TOPE = 4.1;
const cabe = (m: Modelo) => m.largo != null && m.largo <= TOPE;
const peq = (h: Helpers) => h.M.MODELOS.filter(cabe).sort((a, b) => a.largo! - b.largo!);
/** El que menos cuesta por kilómetro de autonomía. */
const mejor = (h: Helpers) => h.M.lista({ orden: 'eurkm' }).find((r) => cabe(r.m))!;
const deCuatro = (h: Helpers) => peq(h).filter((m) => m.plazas === 4);
const tabla = (h: Helpers) => {
  const es = h.lang === 'es';
  return h.table(es ? ['Modelo', 'Largo', 'Plazas', 'Maletero', 'WLTP', 'Precio sin ayudas'] : ['Model', 'Length', 'Seats', 'Boot', 'WLTP', 'Price before grants'],
    peq(h).map((m) => { const v = h.M.entrada(m); return [h.a(m.id, h.M.nombre(m)), m.largo ? `${h.num(m.largo, 2)} m` : (es ? 'no publicado' : 'not published'), m.plazas ? h.num(m.plazas) : (es ? 'no publicado' : 'not published'), m.maletero ? `${h.num(m.maletero)} l` : '–', h.km(v.wltp), v.precio != null ? h.eur(v.precio) : '–']; }),
    es ? 'Ordenados del más corto al más largo, con los datos de la web española de cada marca.' : 'Sorted from shortest to longest, with figures from each brand’s Spanish website.', ['l', 'r', 'r', 'r', 'r', 'r']);
};

export default defineGuide({
  id: 'coches-electricos-pequenos', group: 'elegir', order: 2, tipo: 'lista', orden: 'interes', filtro: cabe,
  sources: ['boe_rd609', 'dacia_spring', 'leapmotor_t03', 'byd_dolphin_surf', 'hyundai_inster', 'renault_5', 'citroen_ec3'],
  related: ['coches-electricos-baratos', 'renault-4-vs-renault-5', 'hyundai-inster', 'autonomia-coches-electricos'],
  es: {
    slug: 'coches-electricos-pequenos', nav: 'Pequeños', card: 'Urbanos y compactos: largo, plazas y euros por km de autonomía.',
    title: 'Coches eléctricos pequeños 2026: tamaño, plazas y precio',
    description: 'Coches eléctricos pequeños en España 2026: largo, plazas, maletero, autonomía WLTP y euros por kilómetro de autonomía de los urbanos y compactos más buscados.',
    h1: 'Coches eléctricos pequeños: cuánto miden, cuántos caben y cuánto cuestan',
    intro: (h) => { const r = mejor(h); return `De los coches eléctricos pequeños, por euro pagado, el que más autonomía da es el <strong>${h.M.nombre(r.m)}</strong>: ${h.eur(r.eurkm)} por kilómetro WLTP. Aquí están los que miden ${h.num(TOPE, 2)} metros o menos.`; },
    resume: (h) => `En ciudad un eléctrico pequeño tiene todo a favor: se aparca en cualquier hueco, gasta poco y la autonomía casi nunca es un problema. Hemos puesto el corte en ${h.num(TOPE, 2)} metros, y el más corto mide ${h.num(peq(h)[0].largo!, 2)}; la diferencia práctica está en las plazas y el maletero más que en los centímetros. De los ${h.num(peq(h).length)}, ${h.num(deCuatro(h).length)} están homologados para cuatro personas, no cinco, y conviene mirarlo antes de enamorarse del precio. Para comparar sin perderse en cifras usamos una medida sencilla: euros de precio sin ayudas por kilómetro de autonomía WLTP de la versión de entrada. Un número bajo quiere decir que cada kilómetro de batería sale barato; no dice nada del equipamiento ni de la carga rápida, que van en cada ficha. La ayuda del Plan Auto+ se suma aparte y cambia según la fábrica: los modelos de la Lista Blanca con batería europea cobran 4500 euros, los demás 3375 como particular.`,
    faqs: (h) => [
      { q: '¿Qué coche eléctrico pequeño tiene cinco plazas?', a: 'Entre los más buscados, el Citroën ë-C3 y el Renault 5 E-Tech. El Dacia Spring, el Leapmotor T03, el BYD Dolphin Surf y el Hyundai Inster de entrada tienen cuatro. La tabla de esta página da las plazas de cada uno: si viajáis cinco a menudo, es lo primero que hay que mirar.' },
      { q: '¿Qué significa euros por kilómetro de autonomía?', a: 'Es el precio sin ayudas dividido por la autonomía WLTP de la versión de entrada. Sirve para ver qué coche da más batería útil por cada euro, no para elegir solo con él: la carga rápida, las plazas y el maletero pesan tanto como la autonomía en un coche de ciudad.' },
      { q: '¿Un coche eléctrico pequeño puede salir a carretera?', a: 'Sí, con matices. Con 200 a 400 km WLTP, el viaje cabe si hay cargadores rápidos en el camino y el coche los aprovecha: el Spring carga como máximo a 40 kW y el T03 a 45 kW, frente a los 100 kW que anuncia Citroën para la batería grande del ë-C3.' },
    ],
    body: (h) => `
${tabla(h)}
<h2>Coches eléctricos pequeños de cuatro plazas</h2>
<p>Se homologan para cuatro ${deCuatro(h).map((m) => h.a(m.id, h.M.nombre(m))).join(', ')}. Por debajo de cuatro metros casi todos renuncian a la quinta plaza; en alguno, como el Dolphin Surf, depende de la versión, así que mira la ficha técnica de la tuya.</p>
<h2>Compactos de cinco plazas</h2>
<p>El ${h.a('citroen-e-c3', 'Citroën ë-C3')} y el ${h.a('renault-5', 'Renault 5')} suman la quinta plaza y más maletero, y además están en la Lista Blanca con batería europea: con la ayuda completa, la diferencia de precio con los urbanos se estrecha. Si dudas entre el 5 y su hermano mayor, mira ${h.a('renault-4-vs-renault-5', 'Renault 4 o Renault 5')}.</p>
<h2>Lo que no dice el tamaño</h2>
<p>Un coche corto no siempre es estrecho, y las marcas miden el maletero de formas distintas. Si el garaje es justo, mide la plaza y pide al concesionario el ancho con retrovisores; ninguna de las cifras de esta página lo sustituye.</p>`,
  },
  en: {
    slug: 'small-electric-cars', nav: 'Small', card: 'City cars and compacts: length, seats and euros per km of range.',
    title: 'Small electric cars Spain 2026: size, seats and price',
    description: 'Small electric cars in Spain 2026: length, seats, boot, WLTP range and euros per kilometre of range for the most searched city cars and compacts, compared.',
    h1: 'Small electric cars in Spain: how long, how many seats, how much',
    intro: (h) => { const r = mejor(h); return `Among small electric cars in Spain, per euro paid, the one with the most range is the <strong>${h.M.nombre(r.m)}</strong>: ${h.eur(r.eurkm)} per WLTP kilometre. These are the ones up to ${h.num(TOPE, 2)} metres long.`; },
    resume: (h) => `In town a small electric car has everything going for it: it parks in any gap, uses little and range is rarely a problem. We draw the line at ${h.num(TOPE, 2)} metres, and the shortest is ${h.num(peq(h)[0].largo!, 2)} metres long; the practical difference lies in seats and boot more than in centimetres. Of the ${h.num(peq(h).length)}, ${h.num(deCuatro(h).length)} are approved for four people, not five, which is worth checking before falling for the price. To compare without drowning in figures we use one simple measure: euros of price before grants per kilometre of WLTP range in the entry version. A low number means each kilometre of battery comes cheap; it says nothing about equipment or fast charging, which are on each model page. The Plan Auto+ grant comes on top and depends on the factory: white-list models with a European battery get €4,500, the others €3,375 for a private buyer.`,
    faqs: (h) => [
      { q: 'Which small electric car has five seats?', a: 'Among the most searched, the Citroën ë-C3 and the Renault 5 E-Tech. The Dacia Spring, Leapmotor T03, BYD Dolphin Surf and entry-level Hyundai Inster have four. The table on this page gives the seats of each car: if you often travel as five, check this first.' },
      { q: 'What does euros per kilometre of range mean?', a: 'It is the price before grants divided by the WLTP range of the entry version. It shows which car gives the most usable battery per euro, not which to buy on its own: fast charging, seats and boot matter as much as range in a city car.' },
      { q: 'Can a small electric car go out of town?', a: 'Yes, with caveats. With 200 to 400 km WLTP a trip works if there are rapid chargers on the way and the car can use them: the Spring charges at 40 kW at most and the T03 at 45 kW, against the 100 kW Citroën quotes for the ë-C3’s bigger battery.' },
    ],
    body: (h) => `
${tabla(h)}
<h2>Small electric cars in Spain with four seats</h2>
<p>Approved for four: ${deCuatro(h).map((m) => h.a(m.id, h.M.nombre(m))).join(', ')}. Under four metres most give up the fifth seat; with a few, such as the Dolphin Surf, it depends on the version, so check the spec sheet of yours.</p>
<h2>Five-seat compacts</h2>
<p>The ${h.a('citroen-e-c3', 'Citroën ë-C3')} and ${h.a('renault-5', 'Renault 5')} add the fifth seat and more boot, and both are on the white list with a European battery: with the full grant, the price gap with the city cars narrows. If you are torn between the 5 and its bigger sibling, see ${h.a('renault-4-vs-renault-5', 'Renault 4 or Renault 5')}.</p>
<h2>What size does not tell you</h2>
<p>A short car is not always narrow, and brands measure boots in different ways. If your garage is tight, measure the space and ask the dealer for the width with mirrors; none of the figures on this page replaces that.</p>`,
  },
});
