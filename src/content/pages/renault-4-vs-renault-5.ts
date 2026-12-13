import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';

const par = (h: Helpers) => { const a = h.M.modelo('renault-5'), b = h.M.modelo('renault-4'); const va = h.M.entrada(a), vb = h.M.entrada(b); return { a, b, va, vb, ra: h.M.ayudaVersion(a, va), rb: h.M.ayudaVersion(b, vb) }; };

export default defineGuide({
  id: 'renault-4-vs-renault-5', group: 'comparar', order: 4, tipo: 'duelo', duelo: ['renault-5', 'renault-4'],
  sources: ['idae', 'renault_5', 'renault_4', 'boe_rd609', 'lista_blanca'],
  related: ['renault-5', 'renault-4', 'coches-electricos-europeos', 'suv-electricos'],
  es: {
    slug: 'renault-4-vs-renault-5', nav: 'Comparar Renault 4 y 5', card: 'Misma batería, dos carrocerías: qué cambia y qué no.',
    title: 'Renault 4 vs Renault 5 eléctrico: precio, maletero, ayuda',
    description: 'Renault 4 vs Renault 5 eléctrico en España: misma batería de 40 kWh, dos carrocerías. Precio sin promociones, maletero, autonomía WLTP, carga y Plan Auto+.',
    h1: 'Renault 4 o Renault 5 eléctrico: qué te llevas por la diferencia',
    intro: (h) => { const { va, vb } = par(h); return `En el Renault 4 vs Renault 5 eléctrico, con la misma batería de 40 kWh, el 4 cuesta ${h.eur(vb.precio! - va.precio!)} más sin promociones y la ayuda es la misma para los dos. La pregunta es si necesitas su maletero.`; },
    resume: (h) => { const { a, b, va, vb, ra } = par(h); return `El Renault 5 y el Renault 4 E-Tech comparten en sus versiones de entrada la batería de 40 kWh y el motor de 120 CV, según las fichas de Renault España, y los dos figuran en la Lista Blanca del Programa Auto+ con montaje y batería europeos. Para un particular eso significa la ayuda completa, ${h.eur(ra.ayuda)}, en los dos, porque además quedan por debajo de 35.000 euros sin IVA. Lo que cambia es la carrocería: el 4 mide ${h.num(b.largo!, 2)} metros frente a ${h.num(a.largo!, 2)} del 5 y tiene ${h.num(b.maletero! - a.maletero!)} litros más de maletero (${h.num(b.maletero!)} frente a ${h.num(a.maletero!)}). A cambio, cuesta ${h.eur(vb.precio! - va.precio!)} más con los precios sin promociones de la web y anuncia ${h.km(va.wltp - vb.wltp)} menos de autonomía WLTP. Hay un dato a su favor que Renault solo publica para el 4 en esta versión: carga rápida de hasta ${h.num(vb.dc!)} kW. Para el 5 de 40 kWh, la web española no da la cifra.`; },
    faqs: (h) => [
      { q: '¿El Renault 4 y el Renault 5 tienen la misma batería?', a: 'En las versiones evolution de entrada, sí: 40 kWh y 120 CV en los dos, según Renault España. Los dos se ofrecen también con una batería de 52 kWh y 150 CV; con ella el 5 anuncia 430 km WLTP y el 4, 415 km.' },
      { q: '¿Cuál de los dos recibe más Plan Auto+?', a: 'Ninguno: los dos recibirían 4500 euros como particular. Figuran en la Lista Blanca con montaje y batería europeos y su precio sin IVA queda por debajo de 35.000 euros, así que suman el 100 % de la fórmula del Real Decreto 609/2026.' },
      { q: '¿Merece la pena pagar más por el Renault 4?', a: 'Si el maletero del 5 se te queda corto, sí: el 4 tiene casi cien litros más y es un crossover de 4,14 metros. Si el coche es para ciudad y vas solo o en pareja, el 5 es más corto, más barato y tiene algo más de autonomía con la misma batería.' },
    ],
    body: (h) => `
<h2>Renault 4 vs Renault 5 eléctrico: dos precios en la web de Renault</h2>
<p>Renault anuncia el 5 «desde 24.863 euros» y el 4 «desde 26.673 euros», pero esos precios exigen financiar con su financiera e incluyen 800 euros de certificado de ahorro energético y promociones de diciembre. La tabla usa el precio sin promociones de la misma página, que es lo que se compara mejor con otras marcas.</p>
<h2>Lo que hace igual a los dos para la ayuda</h2>
<p>En la ${h.a('coches-electricos-europeos', 'Lista Blanca')} del 2 de diciembre de 2026 figuran «R5 E-TECH eléctrico» y «R4 E-TECH eléctrico», con las dos declaraciones. Si el Ministerio revocara una de ellas, los dos perderían la misma parte de la ayuda.</p>
<h2>Elegir por uso</h2>
<p>Para ciudad y trayectos cortos, el ${h.a('renault-5', 'Renault 5')}. Para una familia con carrito, perro o maletas, el ${h.a('renault-4', 'Renault 4')}. Si vas a viajar a menudo, cualquiera de los dos con la batería de 52 kWh: con la de 40 kWh las paradas serán más frecuentes.</p>`,
  },
});
