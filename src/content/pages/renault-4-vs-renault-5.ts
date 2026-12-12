import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';

const par = (h: Helpers) => { const a = h.M.modelo('renault-5'), b = h.M.modelo('renault-4'); const va = h.M.entrada(a), vb = h.M.entrada(b); return { a, b, va, vb, ra: h.M.ayudaVersion(a, va), rb: h.M.ayudaVersion(b, vb) }; };
const tabla = (h: Helpers) => {
  const es = h.lang === 'es'; const { a, b, va, vb, ra, rb } = par(h);
  const d = (x: number | null, f: (n: number) => string) => (x == null ? (es ? 'no publicado' : 'not published') : f(x));
  return h.table(['', h.M.nombre(a), h.M.nombre(b)], [
    [es ? 'Precio sin promociones' : 'Price without promotions', h.eur(va.precio!), h.eur(vb.precio!)],
    [es ? 'Ayuda particular' : 'Private grant', h.eur(ra.ayuda), h.eur(rb.ayuda)],
    [es ? 'Coste tras la ayuda' : 'Cost after grant', h.eur(ra.neto), h.eur(rb.neto)],
    [es ? 'Autonomía WLTP (40 kWh)' : 'WLTP range (40 kWh)', h.km(va.wltp), h.km(vb.wltp)],
    [es ? 'Carga rápida (40 kWh)' : 'Fast charging (40 kWh)', d(va.dc, (n) => `${h.num(n)} kW`), d(vb.dc, (n) => `${h.num(n)} kW`)],
    [es ? 'Largo' : 'Length', d(a.largo, (n) => `${h.num(n, 2)} m`), d(b.largo, (n) => `${h.num(n, 2)} m`)],
    [es ? 'Maletero' : 'Boot', d(a.maletero, (n) => `${h.num(n)} l`), d(b.maletero, (n) => `${h.num(n)} l`)],
  ], es ? 'Versiones evolution de 40 kWh y 120 CV, web de Renault España.' : 'evolution versions, 40 kWh and 120 hp, Renault Spain website.', ['l', 'r', 'r']);
};

export default defineGuide({
  id: 'renault-4-vs-renault-5', group: 'comparar', order: 4, modo: 'duelo', duelo: ['renault-5', 'renault-4'],
  sources: ['renault_5', 'renault_4', 'boe_rd609', 'lista_blanca'],
  related: ['renault-5', 'renault-4', 'coches-electricos-europeos', 'suv-electricos'],
  es: {
    slug: 'renault-4-vs-renault-5', nav: 'Comparar Renault 4 y 5', card: 'Misma batería, dos carrocerías: qué cambia y qué no.',
    title: 'Renault 4 vs Renault 5 eléctrico: precio, maletero, ayuda',
    description: 'Renault 4 vs Renault 5 eléctrico en España: misma batería de 40 kWh, dos carrocerías. Precio sin promociones, maletero, autonomía WLTP, carga y Plan Auto+.',
    h1: 'Renault 4 o Renault 5 eléctrico: qué te llevas por la diferencia',
    intro: (h) => { const { va, vb } = par(h); return `En el Renault 4 vs Renault 5 eléctrico, con la misma batería de 40 kWh, el 4 cuesta ${h.eur(vb.precio! - va.precio!)} más sin promociones y la ayuda es la misma para los dos. La pregunta es si necesitas su maletero.`; },
    resume: (h) => { const { a, b, va, vb, ra } = par(h); return `El Renault 5 y el Renault 4 E-Tech comparten en sus versiones de entrada la batería de 40 kWh y el motor de 120 CV, según las fichas de Renault España, y los dos figuran en la Lista Blanca del Programa Auto+ con montaje y batería europeos. Para un particular eso significa la ayuda completa, ${h.eur(ra.ayuda)}, en los dos, porque además quedan por debajo de 35 000 euros sin IVA. Lo que cambia es la carrocería: el 4 mide ${h.num(b.largo!, 2)} metros frente a ${h.num(a.largo!, 2)} del 5 y tiene ${h.num(b.maletero! - a.maletero!)} litros más de maletero (${h.num(b.maletero!)} frente a ${h.num(a.maletero!)}). A cambio, cuesta ${h.eur(vb.precio! - va.precio!)} más con los precios sin promociones de la web y anuncia ${h.km(va.wltp - vb.wltp)} menos de autonomía WLTP. Hay un dato a su favor que Renault solo publica para el 4 en esta versión: carga rápida de hasta ${h.num(vb.dc!)} kW. Para el 5 de 40 kWh, la web española no da la cifra.`; },
    faqs: (h) => [
      { q: '¿El Renault 4 y el Renault 5 tienen la misma batería?', a: 'En las versiones evolution de entrada, sí: 40 kWh y 120 CV en los dos, según Renault España. Los dos se ofrecen también con una batería de 52 kWh y 150 CV; con ella el 5 anuncia 430 km WLTP y el 4, 415 km.' },
      { q: '¿Cuál de los dos recibe más Plan Auto+?', a: 'Ninguno: los dos recibirían 4500 euros como particular. Figuran en la Lista Blanca con montaje y batería europeos y su precio sin IVA queda por debajo de 35 000 euros, así que suman el 100 % de la fórmula del Real Decreto 609/2026.' },
      { q: '¿Merece la pena pagar más por el Renault 4?', a: 'Si el maletero del 5 se te queda corto, sí: el 4 tiene casi cien litros más y es un crossover de 4,14 metros. Si el coche es para ciudad y vas solo o en pareja, el 5 es más corto, más barato y tiene algo más de autonomía con la misma batería.' },
    ],
    body: (h) => `
${tabla(h)}
<h2>Renault 4 vs Renault 5 eléctrico: dos precios en la web de Renault</h2>
<p>Renault anuncia el 5 «desde 24 863 euros» y el 4 «desde 26 673 euros», pero esos precios exigen financiar con su financiera e incluyen 800 euros de certificado de ahorro energético y promociones de diciembre. La tabla usa el precio sin promociones de la misma página, que es lo que se compara mejor con otras marcas.</p>
<h2>Lo que hace igual a los dos para la ayuda</h2>
<p>En la ${h.a('coches-electricos-europeos', 'Lista Blanca')} del 2 de diciembre de 2026 figuran «R5 E-TECH eléctrico» y «R4 E-TECH eléctrico», con las dos declaraciones. Si el Ministerio revocara una de ellas, los dos perderían la misma parte de la ayuda.</p>
<h2>Elegir por uso</h2>
<p>Para ciudad y trayectos cortos, el ${h.a('renault-5', 'Renault 5')}. Para una familia con carrito, perro o maletas, el ${h.a('renault-4', 'Renault 4')}. Si vas a viajar a menudo, cualquiera de los dos con la batería de 52 kWh: con la de 40 kWh las paradas serán más frecuentes.</p>`,
  },
  en: {
    slug: 'renault-4-vs-renault-5', nav: 'Compare Renault 4 and 5', card: 'Same battery, two bodies: what changes and what does not.',
    title: 'Renault 4 vs Renault 5 electric: price, boot and grant',
    description: 'Renault 4 vs Renault 5 electric in Spain: the same 40 kWh battery in two bodies. Price without promotions, boot, WLTP range, charging and the Plan Auto+ grant.',
    h1: 'Renault 4 or Renault 5 electric: what the extra money buys',
    intro: (h) => { const { va, vb } = par(h); return `In the Renault 4 vs Renault 5 electric choice, with the same 40 kWh battery, the 4 costs ${h.eur(vb.precio! - va.precio!)} more without promotions and the grant is the same for both. The question is whether you need its boot.`; },
    resume: (h) => { const { a, b, va, vb, ra } = par(h); return `In their entry versions the Renault 5 and Renault 4 E-Tech share the 40 kWh battery and the 120 hp motor, according to Renault Spain’s spec sheets, and both are on the Programa Auto+ white list with European assembly and battery. For a private buyer that means the full grant, ${h.eur(ra.ayuda)}, for both, since they also stay under €35,000 before VAT. What changes is the body: the 4 is ${h.num(b.largo!, 2)} metres long against ${h.num(a.largo!, 2)} for the 5 and has ${h.num(b.maletero! - a.maletero!)} litres more boot (${h.num(b.maletero!)} against ${h.num(a.maletero!)}). In return it costs ${h.eur(vb.precio! - va.precio!)} more on the website’s prices without promotions and quotes ${h.km(va.wltp - vb.wltp)} less WLTP range. One point in its favour that Renault only publishes for the 4 in this version: fast charging at up to ${h.num(vb.dc!)} kW. For the 40 kWh 5, the Spanish site gives no figure.`; },
    faqs: (h) => [
      { q: 'Do the Renault 4 and Renault 5 have the same battery?', a: 'In the entry evolution versions, yes: 40 kWh and 120 hp in both, according to Renault Spain. Both are also offered with a 52 kWh, 150 hp battery; with it the 5 quotes 430 km WLTP and the 4, 415 km.' },
      { q: 'Which of the two gets more Plan Auto+?', a: 'Neither: both would get €4,500 as a private buyer. They are on the white list with European assembly and battery and their pre-VAT price is under €35,000, so they score 100% of the Royal Decree 609/2026 formula, the highest share any car can reach.' },
      { q: 'Is the Renault 4 worth the extra money?', a: 'If the 5’s boot is too small for you, yes: the 4 has almost a hundred litres more and is a 4.14-metre crossover. If the car is for town and you travel alone or as a couple, the 5 is shorter, cheaper and has slightly more range on the same battery.' },
    ],
    body: (h) => `
${tabla(h)}
<h2>Renault 4 vs Renault 5 electric: two prices on Renault’s website</h2>
<p>Renault advertises the 5 “from €24,863” and the 4 “from €26,673”, but those prices require Renault finance and include €800 of energy-saving certificate and December promotions. The table uses the price without promotions from the same page, which compares better with other brands.</p>
<h2>What makes them equal for the grant</h2>
<p>The ${h.a('coches-electricos-europeos', 'white list')} of 2 December 2026 includes “R5 E-TECH eléctrico” and “R4 E-TECH eléctrico”, with both declarations. If the ministry revoked one, both would lose the same share of the grant.</p>
<h2>Choosing by use</h2>
<p>For town and short trips, the ${h.a('renault-5', 'Renault 5')}. For a family with a pushchair, a dog or luggage, the ${h.a('renault-4', 'Renault 4')}. If you will travel often, either with the 52 kWh battery: with the 40 kWh one you will stop more often.</p>`,
  },
});
