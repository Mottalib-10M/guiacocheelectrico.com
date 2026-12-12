import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';

const par = (h: Helpers) => { const a = h.M.modelo('dacia-spring'), b = h.M.modelo('leapmotor-t03'); const va = h.M.entrada(a), vb = h.M.entrada(b); return { a, b, va, vb, ra: h.M.ayudaVersion(a, va), rb: h.M.ayudaVersion(b, vb) }; };
const tabla = (h: Helpers) => {
  const es = h.lang === 'es'; const { a, b, va, vb, ra, rb } = par(h);
  const d = (x: number | null, f: (n: number) => string) => (x == null ? (es ? 'no publicado' : 'not published') : f(x));
  return h.table(['', h.M.nombre(a), h.M.nombre(b)], [
    [es ? 'Precio sin ayudas' : 'Price before grants', h.eur(va.precio!), h.eur(vb.precio!)],
    [es ? 'Ayuda particular' : 'Private grant', h.eur(ra.ayuda), h.eur(rb.ayuda)],
    [es ? 'Batería' : 'Battery', d(va.bateria, (n) => `${h.num(n, 1)} kWh`), d(vb.bateria, (n) => `${h.num(n, 1)} kWh`)],
    [es ? 'Autonomía WLTP' : 'WLTP range', h.km(va.wltp), h.km(vb.wltp)],
    [es ? 'Carga rápida máx.' : 'Max fast charging', d(va.dc, (n) => `${h.num(n)} kW`), d(vb.dc, (n) => `${h.num(n)} kW`)],
    [es ? 'Carga en alterna' : 'AC charging', d(va.ac, (n) => `${h.num(n, 1)} kW`), d(vb.ac, (n) => `${h.num(n, 1)} kW`)],
    [es ? 'Largo' : 'Length', d(a.largo, (n) => `${h.num(n, 2)} m`), d(b.largo, (n) => `${h.num(n, 2)} m`)],
    [es ? 'Maletero' : 'Boot', d(a.maletero, (n) => `${h.num(n)} l`), d(b.maletero, (n) => `${h.num(n)} l`)],
  ], es ? 'Versiones de entrada, datos de la web española de cada marca.' : 'Entry versions, figures from each brand’s Spanish website.', ['l', 'r', 'r']);
};

export default defineGuide({
  id: 'dacia-spring-vs-leapmotor-t03', group: 'comparar', order: 3, modo: 'duelo', duelo: ['dacia-spring', 'leapmotor-t03'],
  sources: ['dacia_spring', 'leapmotor_t03', 'boe_rd609', 'lista_blanca'],
  related: ['dacia-spring', 'leapmotor-t03', 'coches-electricos-baratos', 'coches-electricos-pequenos'],
  es: {
    slug: 'dacia-spring-vs-leapmotor-t03', nav: 'Comparar Spring y T03', card: 'Dos de los urbanos más buscados, cara a cara.',
    title: 'Dacia Spring vs Leapmotor T03: precio, autonomía y ayuda',
    description: 'Dacia Spring vs Leapmotor T03 en España: precio sin ayudas de cada marca, batería, autonomía WLTP, carga rápida, maletero y la ayuda del Plan Auto+ de los dos.',
    h1: 'Dacia Spring o Leapmotor T03: cuál sale mejor en España',
    intro: (h) => { const { va, vb, ra, rb } = par(h); return `En el duelo Dacia Spring vs Leapmotor T03, sin ayudas, el Spring cuesta ${h.eur(va.precio!)} y el T03 ${h.eur(vb.precio!)}; los dos cobrarían ${h.eur(ra.ayuda === rb.ayuda ? ra.ayuda : Math.max(ra.ayuda, rb.ayuda))} del Plan Auto+. Cambia los coches o quién compra para comparar otros.`; },
    resume: (h) => { const { va, vb } = par(h); return `Son dos de los urbanos eléctricos más buscados en España según el Planificador de palabras clave de Google, y a primera vista se parecen: cuatro metros escasos, batería pequeña y precios de anuncio por debajo de 15 000 euros. Los dos anuncios restan ya la ayuda del Plan Auto+ y un certificado de ahorro energético, pero con condiciones distintas: el de Dacia exige financiar con su financiera; el de Leapmotor vale para unidades en stock hasta el 30 de diciembre. Deshaciendo esas cuentas, el T03 sale ${h.eur(va.precio! - vb.precio!)} más barato que la tarifa del Spring, y lleva más batería (${h.num(vb.bateria!, 1)} kWh frente a ${h.num(va.bateria!, 1)}), más autonomía WLTP (${h.km(vb.wltp)} frente a ${h.km(va.wltp)}) y algo más de carga rápida. El Spring es algo más largo y tiene más maletero. En ayuda empatan: ninguno figura en la Lista Blanca y los dos están muy por debajo de 35 000 euros sin IVA, así que un particular recibiría el 75 % de la fórmula en ambos casos.`; },
    faqs: (h) => [
      { q: '¿Qué tiene más autonomía, el Dacia Spring o el Leapmotor T03?', a: (() => { const { va, vb } = par(h); return `El Leapmotor T03: ${h.km(vb.wltp)} en ciclo WLTP combinado con ${h.num(vb.bateria!, 1)} kWh, frente a ${h.km(va.wltp)} del Spring con ${h.num(va.bateria!, 1)} kWh, según la web de cada marca. Ojo con la cifra de 395 km del T03: es de ciclo urbano.`; })() },
      { q: '¿Por qué el Spring y el T03 reciben la misma ayuda?', a: 'Porque cumplen lo mismo en la fórmula del Real Decreto 609/2026: son eléctricos puros (50 %), cuestan menos de 35 000 euros sin IVA (25 %) y no figuran en la Lista Blanca, así que no suman la parte europea. El 75 % de 4500 euros son 3375 euros para un particular.' },
      { q: '¿Cuál de los dos tiene el precio más fácil de conseguir?', a: 'Depende de tu caso. El precio más bajo del Spring exige financiar con la financiera de Dacia; el del T03 vale para unidades en stock y hasta el 30 de diciembre de 2026. Y en los dos el anuncio ya cuenta con el Plan Auto+, que para un particular está hoy en lista de espera.' },
    ],
    body: (h) => `
${tabla(h)}
<h2>Dacia Spring vs Leapmotor T03 para ciudad</h2>
<p>En el día a día urbano los dos sobran: con ${h.num(h.P.exemple.valeurs.kmDia)} km al día, el Spring aguanta ${h.num(Math.floor(par(h).va.wltp / h.P.exemple.valeurs.kmDia))} días entre cargas sobre el papel y el T03, ${h.num(Math.floor(par(h).vb.wltp / h.P.exemple.valeurs.kmDia))}. Pesa más dónde vas a cargar: los dos cargan en casa en corriente alterna, a 7 kW el Spring y a 6,6 kW el T03 según sus marcas.</p>
<h2>Para salir a carretera</h2>
<p>Aquí gana el T03, por batería y por carga rápida de 45 kW; el cargador de 40 kW del Spring es opcional según Dacia, y sin él no hay carga rápida. Ninguno de los dos está pensado para viajes largos frecuentes: para eso mira ${h.a('autonomia-coches-electricos', 'la autonomía de los coches eléctricos')}.</p>
<h2>Lo que no está en la tabla</h2>
<p>El Spring tiene cuatro plazas homologadas; Leapmotor no indica las plazas del T03 en su web española. Las dos marcas presentan precios que ya cuentan con una ayuda en lista de espera: pide en los dos casos el presupuesto con la ayuda separada.</p>`,
  },
  en: {
    slug: 'dacia-spring-vs-leapmotor-t03', nav: 'Compare Spring and T03', card: 'Two of the most searched city cars, head to head.',
    title: 'Dacia Spring vs Leapmotor T03: price, range and grant',
    description: 'Dacia Spring vs Leapmotor T03 in Spain: the price before grants each brand gives, battery, WLTP range, fast charging, boot and the Plan Auto+ grant for each.',
    h1: 'Dacia Spring or Leapmotor T03: which comes out ahead in Spain',
    intro: (h) => { const { va, vb, ra, rb } = par(h); return `In the Dacia Spring vs Leapmotor T03 match-up, before grants, the Spring costs ${h.eur(va.precio!)} and the T03 ${h.eur(vb.precio!)}; both would get ${h.eur(ra.ayuda === rb.ayuda ? ra.ayuda : Math.max(ra.ayuda, rb.ayuda))} of Plan Auto+. Change the cars or the buyer to compare others.`; },
    resume: (h) => { const { va, vb } = par(h); return `They are two of the most searched electric city cars in Spain according to Google’s Keyword Planner, and at first sight they look alike: just under four metres, a small battery and advertised prices under €15,000. Both adverts already deduct the Plan Auto+ grant and an energy-saving certificate, but on different terms: Dacia’s requires its own finance; Leapmotor’s applies to stock cars until 30 December. Undoing those sums, the T03 comes out ${h.eur(va.precio! - vb.precio!)} cheaper than the Spring’s list price, and has a bigger battery (${h.num(vb.bateria!, 1)} kWh against ${h.num(va.bateria!, 1)}), more WLTP range (${h.km(vb.wltp)} against ${h.km(va.wltp)}) and slightly faster charging. The Spring is a little longer and has more boot. On the grant they tie: neither is on the white list and both are well under €35,000 before VAT, so a private buyer would get 75% of the formula either way.`; },
    faqs: (h) => [
      { q: 'Which has more range, the Dacia Spring or the Leapmotor T03?', a: (() => { const { va, vb } = par(h); return `The Leapmotor T03: ${h.km(vb.wltp)} on the combined WLTP cycle with ${h.num(vb.bateria!, 1)} kWh, against ${h.km(va.wltp)} for the Spring with ${h.num(va.bateria!, 1)} kWh, according to each brand. Mind the T03’s 395 km figure: it is the city cycle, not the combined one, and cannot be compared with the Spring’s.`; })() },
      { q: 'Why do the Spring and the T03 get the same grant?', a: 'Because they score the same on the Royal Decree 609/2026 formula: fully electric (50%), under €35,000 before VAT (25%), and not on the white list, so no European share. 75% of €4,500 is €3,375 for a private buyer, provided the application is reached before funds run out.' },
      { q: 'Which of the two has the easier price to get?', a: 'It depends on your case. The Spring’s lowest price requires Dacia finance; the T03’s applies to stock cars until 30 December 2026. And in both, the advert already counts on Plan Auto+, which for a private buyer is on a waiting list today.' },
    ],
    body: (h) => `
${tabla(h)}
<h2>Dacia Spring vs Leapmotor T03 for town</h2>
<p>For daily town driving both are plenty: at ${h.num(h.P.exemple.valeurs.kmDia)} km a day, the Spring lasts ${h.num(Math.floor(par(h).va.wltp / h.P.exemple.valeurs.kmDia))} days between charges on paper and the T03 ${h.num(Math.floor(par(h).vb.wltp / h.P.exemple.valeurs.kmDia))}. Where you will charge matters more: both charge at home on AC, at 7 kW for the Spring and 6.6 kW for the T03 according to their makers.</p>
<h2>For the open road</h2>
<p>Here the T03 wins, on battery and on 45 kW fast charging; the Spring’s 40 kW charger is optional according to Dacia, and without it there is no fast charging. Neither is built for frequent long trips: for that, see ${h.a('autonomia-coches-electricos', 'electric car range')}.</p>
<h2>What the table leaves out</h2>
<p>The Spring has four approved seats; Leapmotor does not state the T03’s seats on its Spanish site. Both brands show prices that already count on a grant now on a waiting list: in both cases ask for a quote with the grant shown separately.</p>`,
  },
});
