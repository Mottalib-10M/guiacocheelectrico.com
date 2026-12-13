import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';

const ms = (h: Helpers) => h.M.MODELOS.filter((m) => m.marca === 'Kia').sort(h.M.porInteres);
const con = (h: Helpers) => h.M.lista({ orden: 'precio' }).filter((r) => r.m.marca === 'Kia');
const lejos = (h: Helpers) => [...ms(h)].sort((a, b) => h.M.entrada(b).wltp - h.M.entrada(a).wltp)[0];
const ventas = (h: Helpers) => ms(h).reduce((s, m) => s + (m.ventas ?? 0), 0);

export default defineGuide({
  id: 'kia-coches-electricos', group: 'marcas', order: 2, tipo: 'lista', orden: 'precio', filtro: (m) => m.marca === 'Kia',
  sources: ['idae', 'lista_blanca', 'ventas', 'boe_rd609'],
  related: ['kia-ev3', 'kia-ev2', 'kia-ev3-vs-volvo-ex30', 'todos-los-modelos'],
  es: {
    slug: 'kia-coches-electricos', nav: 'Kia', card: 'Del EV2 al EV9: tamaños, autonomía y qué precios publica Kia.',
    title: 'Kia coches eléctricos: del EV2 al EV9, precios y datos',
    description: 'Kia coches eléctricos en España 2026: EV2, EV3, EV4, EV5, EV6 y EV9 con largo, batería, autonomía WLTP, los precios que publica la marca y la ayuda de cada uno.',
    h1: 'Coches eléctricos Kia: del EV2 al EV9, cuál es para ti',
    intro: (h) => `En coches eléctricos, Kia numera por tamaño: ${h.num(ms(h).length)} modelos, del EV2 de ${h.num(h.M.modelo('kia-ev2').largo!, 2)} metros al EV9 de ${h.num(h.M.modelo('kia-ev9').largo!, 2)}. Los precios de la web solo cubren el EV2 y el EV3; para el resto usamos la tarifa de motor.es. El más barato es el <strong>${h.M.nombre(con(h)[0].m)}</strong>, desde ${h.eur(con(h)[0].v.precio)}.`,
    resume: (h) => `La lógica de los nombres es la mejor del mercado: cuanto más alto el número, más grande el coche. El EV2 y el EV3 son crossover para ciudad y familia corta; el EV4 es el compacto bajo, sin aspecto de SUV; el EV5 es el familiar cuadrado; el EV6, el más deportivo; y el EV9, el de siete plazas. Donde Kia lo pone difícil es en el precio. En su web española hay tablas claras para el EV2 y el EV3, pero los demás solo aparecen en el configurador o como cuota mensual. Para esos damos la tarifa sin descuentos del catálogo de motor.es, leída el 13 de diciembre de 2026, y la tarjeta lo dice: es un techo, y el concesionario suele rebajarla. Otra particularidad es de dónde viene cada uno. El EV4 de cinco puertas y el EV2 se montan en Europa y están en la Lista Blanca; el EV3, el EV5, el EV6 y el EV9, no. En la ayuda eso supone entre 675 y 1125 euros de diferencia para un particular, siempre que el precio no pase del tope. De enero a noviembre de 2026 se matricularon ${h.num(ventas(h))} de estos Kia en España, la mayoría EV3.`,
    faqs: (h) => [
      { q: '¿Qué Kia eléctrico tiene siete plazas?', a: `El EV9, un SUV de ${h.num(h.M.modelo('kia-ev9').largo!, 2)} metros con ${h.km(h.M.entrada(h.M.modelo('kia-ev9')).wltp)} WLTP y ${h.eur(h.M.entrada(h.M.modelo('kia-ev9')).precio!)} de tarifa en la versión Air, según motor.es. Se homologa también con seis asientos, así que confirma la configuración y el número de asientos antes de firmar.` },
      { q: '¿Qué diferencia hay entre el Kia EV3 y el EV4?', a: 'La carrocería. El EV3 es un crossover alto de 4,30 metros; el EV4, un compacto más bajo y largo, de 4,43. Los dos tienen una versión de 58 kWh, con 436 y 440 km WLTP. El EV4 de cinco puertas suma la ayuda europea y el EV3 no.' },
      { q: '¿Cuánto Plan Auto+ recibe un Kia eléctrico?', a: `Depende de dónde se monta. El EV3 no está en la Lista Blanca y se queda en 3375 euros para un particular. El EV2 de batería pequeña sube a 4050 y el de 61 kWh, a 4500. El EV4 de cinco puertas también suma la parte europea entera, si su precio sin IVA no pasa de 35.000 euros.` },
    ],
    body: (h) => `
<h2>Elegir un coche eléctrico Kia por tamaño</h2>
<p>Para aparcar en la calle, el ${h.a('kia-ev2', 'EV2')}. Como coche único de una familia de cuatro, el ${h.a('kia-ev3', 'EV3')}, que es el más vendido y ofrece 605 km WLTP con la batería grande. Si haces sobre todo autovía, el ${h.a('kia-ev4', 'EV4')} corta mejor el aire y gasta menos. El ${h.a('kia-ev5', 'EV5')} tiene la forma más práctica para cargar, y el ${h.a('kia-ev6', 'EV6')} es el que más se aleja de un coche familiar.</p>
<h2>Dos baterías en casi todos</h2>
<p>Kia suele vender cada modelo con una batería normal y otra «Long Range». En los que tienen precio publicado, la grande suma entre 4000 y 4800 euros y más de cien kilómetros. Si cargas en casa y viajas tres o cuatro veces al año, la pequeña sale a cuenta.</p>
<h2>Lo que anuncia Kia y lo que homologa</h2>
<p>En la página del EV3 sale en grande «hasta 773 km». Es una cifra urbana. La que sirve para comparar es la combinada, 605. Pasa con toda la gama: busca siempre la palabra «combinado» junto al número.</p>`,
  },
});
