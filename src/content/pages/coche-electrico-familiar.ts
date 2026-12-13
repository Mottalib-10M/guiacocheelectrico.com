import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import type { Modelo } from '../../lib/engine/autoplus';

const MIN = 450;
const vale = (m: Modelo) => (m.plazas ?? 0) >= 5 && (m.maletero ?? 0) >= MIN;
const ms = (h: Helpers) => h.M.MODELOS.filter(vale);
const barato = (h: Helpers) => h.M.lista({ orden: 'precio' }).filter((r) => vale(r.m));
const grandes = (h: Helpers) => ms(h).sort((a, b) => b.maletero! - a.maletero!);
const siete = (h: Helpers) => h.M.MODELOS.filter((m) => (m.plazas ?? 0) >= 7).sort((a, b) => (h.M.entrada(a).precio ?? 1e9) - (h.M.entrada(b).precio ?? 1e9));
const hasta = (h: Helpers) => barato(h).filter((r) => r.v.precio <= 40000);

export default defineGuide({
  id: 'coche-electrico-familiar', group: 'elegir', order: 4, tipo: 'lista', orden: 'precio', filtro: vale,
  sources: ['idae', 'lista_blanca', 'boe_rd609'],
  related: ['suv-electricos', 'skoda-elroq', 'autonomia-coches-electricos', 'comparar'],
  es: {
    slug: 'coche-electrico-familiar', nav: 'Para la familia', card: 'Cinco plazas o más y un maletero de 450 litros en adelante.',
    title: 'Coche eléctrico familiar 2026: maletero, plazas y precio',
    description: 'Coche eléctrico familiar en España 2026: modelos de cinco plazas y maletero desde 450 litros, con precio sin ayudas, autonomía WLTP y los de siete plazas.',
    h1: 'Coche eléctrico familiar: los que tienen maletero de verdad',
    intro: (h) => `Para encontrar un coche eléctrico familiar hemos puesto dos condiciones: cinco plazas o más y al menos ${h.num(MIN)} litros de maletero. Las cumplen ${h.num(ms(h).length)} modelos; el más barato es el <strong>${h.M.nombre(barato(h)[0].m)}</strong>, a ${h.eur(barato(h)[0].v.precio)}.`,
    resume: (h) => `Un coche familiar se mide con el carrito delante, no con el folleto. Hemos fijado el corte en ${h.num(MIN)} litros porque es más o menos lo que hace falta para que entren una silla plegada y las maletas de un fin de semana sin quitar la bandeja. Por encima de esa cifra quedan ${h.num(ms(h).length)} modelos del catálogo, y solo ${h.num(hasta(h).length)} cuestan 40.000 euros o menos sin ayudas. El maletero más grande de los que publican el dato es el del ${h.M.nombre(grandes(h)[0])}, con ${h.num(grandes(h)[0].maletero!)} litros. Ojo con dos trampas. La primera: algunas marcas suman el hueco bajo el capó o miden hasta el techo, y el número crece sin que quepa nada más. La segunda: hay coches grandes que faltan aquí porque su marca no publica el maletero en España, como varios Hyundai, Kia y Volkswagen; que no aparezcan no quiere decir que sean pequeños. Para tres sillas infantiles en la segunda fila no basta con contar plazas: lo que manda es el ancho de los asientos y cuántos tienen anclajes Isofix, y eso solo se comprueba probándolas.`,
    faqs: (h) => [
      { q: '¿Qué coche eléctrico familiar es el más barato?', a: (() => { const r = barato(h); return `Con cinco plazas y al menos ${h.num(MIN)} litros de maletero, el ${h.M.nombre(r[0].m)}: ${h.eur(r[0].v.precio)} sin ayudas y ${h.num(r[0].m.maletero!)} litros. Le siguen el ${h.M.nombre(r[1].m)} (${h.eur(r[1].v.precio)}) y el ${h.M.nombre(r[2].m)} (${h.eur(r[2].v.precio)}). Los tres precios son de la versión de entrada.`; })() },
      { q: '¿Qué coches eléctricos de siete plazas hay?', a: (() => { const s = siete(h); return `En el catálogo, ${s.map((m) => h.M.nombre(m)).join(', ')}. Comprueba que la versión que te ofrecen es la de siete plazas, porque en varios es una opción, y mide el maletero con la tercera fila puesta: suele quedarse en nada.`; })() },
      { q: '¿Cuánta autonomía necesita un coche eléctrico familiar?', a: 'Para el colegio y el trabajo, cualquiera. Para las vacaciones, piensa en la distancia entre paradas: en autovía y con el coche cargado harás bastantes menos kilómetros que los del ciclo WLTP, y ninguna marca publica cuántos. Si vais a parar igualmente cada dos horas, importa más lo rápido que carga que los últimos 50 km de batería.' },
    ],
    body: (h) => `
<h2>Coche eléctrico familiar: los maleteros más grandes</h2>
${h.table(['Modelo', 'Maletero', 'Largo', 'WLTP', 'Precio sin ayudas'], grandes(h).slice(0, 10).map((m) => { const v = h.M.entrada(m); return [h.a(m.id, h.M.nombre(m)), `${h.num(m.maletero!)} l`, m.largo ? `${h.num(m.largo, 2)} m` : 'no publicado', h.km(v.wltp), v.precio != null ? h.eur(v.precio) : 'no publicado']; }), 'Los diez con más litros según la web española de cada marca, con los asientos en su sitio.', ['l', 'r', 'r', 'r', 'r'])}
<h2>Más largo no siempre es más maletero</h2>
<p>Un ${h.a('citroen-e-c4-x', 'Citroën ë-C4 X')} mide 4,60 metros y declara 580 litros; un ${h.a('mercedes-cla', 'Mercedes CLA')} mide doce centímetros más y se queda en 405. La forma de la zaga pesa tanto como el largo. Y un portón amplio, como el del ${h.a('skoda-elroq', 'Skoda Elroq')}, se carga mejor que una boca estrecha aunque el número sea parecido.</p>
<h2>Siete plazas</h2>
<p>Los que declaran siete asientos son pocos y caros: ${siete(h).map((m) => `${h.a(m.id, h.M.nombre(m))}${h.M.conPrecio(m) ? ` (${h.eur(h.M.entrada(m).precio!)})` : ''}`).join(', ')}. Casi todos superan el tope de precio del ${h.a('plan-auto-plus', 'Plan Auto+')}, que para un particular es de ${h.eur(h.P.autoplus.criterios.limiteAlto)} sin IVA también en un siete plazas.</p>
<h2>Lista para el día de la prueba</h2>
<p>Lleva el carrito, la silla del coche y, si tienes, el transportín del perro. Pregunta dónde va el cable de carga: si hay que sacar las maletas para cogerlo, lo lamentarás en cada parada. Y siéntate detrás con el asiento delantero en tu posición, porque la batería eleva el suelo y en algunos modelos las rodillas quedan altas.</p>`,
  },
});
