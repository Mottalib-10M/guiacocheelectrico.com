import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';

const ms = (h: Helpers) => h.M.MODELOS.filter((m) => m.marca === 'BYD').sort(h.M.porInteres);
const con = (h: Helpers) => h.M.lista({ orden: 'precio' }).filter((r) => r.m.marca === 'BYD');
const lejos = (h: Helpers) => [...ms(h)].sort((a, b) => h.M.entrada(b).wltp - h.M.entrada(a).wltp)[0];
const ventas = (h: Helpers) => ms(h).reduce((s, m) => s + (m.ventas ?? 0), 0);

export default defineGuide({
  id: 'byd-coches-electricos', group: 'marcas', order: 1, tipo: 'lista', orden: 'precio', filtro: (m) => m.marca === 'BYD',
  sources: ['idae', 'lista_blanca', 'ventas', 'boe_rd609'],
  related: ['byd-dolphin-surf', 'byd-atto-2', 'tesla-model-3-vs-byd-seal', 'todos-los-modelos'],
  es: {
    slug: 'byd-coches-electricos', nav: 'BYD', card: 'Toda la gama eléctrica de BYD, del Dolphin Surf al Sealion 7.',
    title: 'BYD coches eléctricos: modelos y precios en España 2026',
    description: 'BYD coches eléctricos en España 2026: precio al contado de cada modelo, autonomía WLTP, batería, cuánto baja si financias y qué ayuda del Plan Auto+ le toca.',
    h1: 'Coches eléctricos BYD: qué modelo es cada uno y cuánto cuesta',
    intro: (h) => `Entre los coches eléctricos, BYD tiene ${h.num(ms(h).length)} en nuestro catálogo, desde el <strong>${h.M.nombre(con(h)[0].m)}</strong> (${h.eur(con(h)[0].v.precio)}) hasta el ${h.M.nombre(con(h).at(-1)!.m)} (${h.eur(con(h).at(-1)!.v.precio)}), con IVA y sin ayudas.`,
    resume: (h) => `BYD empezó fabricando baterías y hoy hace las suyas para todos sus coches. En España ha pasado de marca desconocida a tener varios modelos entre los más matriculados: ${h.num(ventas(h))} unidades de enero a noviembre de 2026 sumando los eléctricos de esta página que salen en la lista de motor.es. El problema no es la oferta, sino los nombres. Dolphin y Dolphin Surf son dos coches distintos, igual que Seal y Seal U, y Atto 3 significa una cosa en las unidades antiguas y otra en el Evo actual. El segundo punto a vigilar es el precio. BYD publica siempre dos cifras, una al contado y otra financiando con su banco, y la del anuncio es la segunda. La distancia entre las dos va de 950 euros en el Seal a 3750 en los Atto 2, Atto 3 y Sealion 7. En ningún caso la nota resta el Plan Auto+, lo que juega a favor del comprador: si algún día se cobra, es dinero que no estaba descontado. Como ningún BYD está en la Lista Blanca, la ayuda de un particular no pasa del 75 % del máximo.`,
    faqs: (h) => [
      { q: '¿Cuál es el BYD eléctrico con más autonomía?', a: `En la versión que comparamos, el ${h.M.nombre(lejos(h))}, con ${h.km(h.M.entrada(lejos(h)).wltp)} WLTP. Fuera de las versiones de entrada, el Seal Design homologa 570 km con 82,5 kWh, según la base del IDAE. Cuesta más que el precio de la tarjeta.` },
      { q: '¿Los BYD tienen ayuda del Plan Auto+?', a: `Sí, pero parcial. Un eléctrico de menos de 35 000 euros sin IVA recibiría 3375 euros como particular; entre 35 000 y 45 000, 2925. Ningún modelo de BYD figura en la Lista Blanca del ${h.date(h.P.autoplus.listaBlancaFecha)}, así que falta la parte europea. Hoy las solicitudes van a lista de espera.` },
      { q: '¿Cuál es el BYD eléctrico más vendido en España?', a: `El ${h.M.nombre(ms(h)[0])}, con ${h.num(ms(h)[0].ventas!)} matriculaciones de enero a noviembre de 2026, seguido del Atto 2 (${h.num(h.M.modelo('byd-atto-2').ventas!)}) y el Atto 3 (${h.num(h.M.modelo('byd-atto-3').ventas!)}), según motor.es. La cifra del Atto 3 mezcla el modelo anterior y el Evo, que es el único que se pide hoy nuevo.` },
    ],
    body: (h) => `
<h2>Qué diferencia a cada coche eléctrico BYD</h2>
<p>El ${h.a('byd-dolphin-surf', 'Dolphin Surf')} es el urbano de cuatro metros. El ${h.a('byd-dolphin', 'Dolphin')} a secas mide 4,29 y es un compacto con 60,4 kWh. El ${h.a('byd-atto-2', 'Atto 2')} y el ${h.a('byd-atto-3', 'Atto 3 Evo')} son los SUV pequeño y mediano; el ${h.a('byd-seal-u', 'Seal U')}, el familiar, y el ${h.a('byd-sealion-7', 'Sealion 7')}, el más potente y caro. La única berlina es el ${h.a('byd-seal', 'Seal')}.</p>
<h2>Contado o financiado</h2>
<p>El descuento por financiar sale de algún sitio. Pide la TAE, el coste total y si hay permanencia mínima, y compáralo con un préstamo de tu banco. Muchos compradores financian, esperan el plazo mínimo y cancelan: lee antes la comisión por amortización anticipada. BYD asigna además 950 euros de certificado de ahorro energético al precio financiado, sin aclarar si el de contado también lo incluye.</p>
<h2>Ojo con los híbridos</h2>
<p>BYD vende con el mismo apellido coches enchufables que no son eléctricos puros, como los DM-i. Reciben menos ayuda y llevan depósito de gasolina. Si en el anuncio lees «DM-i», no es ninguno de los de esta página.</p>`,
  },
});
