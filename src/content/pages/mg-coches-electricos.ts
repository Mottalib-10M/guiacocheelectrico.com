import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
const ms = (h: Helpers) => h.M.MODELOS.filter((m) => m.marca === 'MG');
const orden = (h: Helpers) => [...ms(h)].sort((a, b) => h.M.entrada(a).precio! - h.M.entrada(b).precio!);
const E = (h: Helpers, id: string) => h.M.entrada(h.M.modelo(id));

export default defineGuide({
  id: 'mg-coches-electricos', group: 'marcas', order: 3, tipo: 'lista', orden: 'precio', filtro: (m) => m.marca === 'MG',
  sources: ['idae', 'lista_blanca', 'ventas', 'km77_nov', 'ue_derechos', 'boe_rd609'],
  related: ['mg-4', 'leapmotor-b05-vs-mg-4', 'coches-electricos-chinos', 'todos-los-modelos'],
  es: {
    slug: 'mg-coches-electricos', nav: 'MG', card: 'Del MG4 Urban al S6: cuatro eléctricos y mucho híbrido alrededor.',
    title: 'MG eléctrico: modelos, precios y autonomía en España 2026',
    description: 'MG eléctrico en España 2026: MG4 Urban, MG4, MGS5 y MGS6 con su tarifa, autonomía WLTP y tamaño, en qué se diferencian los dos MG4 y qué ayuda les toca hoy.',
    h1: 'Coches eléctricos de MG: cuatro modelos y dos que se llaman casi igual',
    intro: (h) => `La gama MG eléctrico tiene ${h.num(ms(h).length)} modelos en nuestro catálogo, desde el <strong>${h.M.nombre(orden(h)[0])}</strong>, con una tarifa de ${h.eur(orden(h)[0].tarifa!)}, hasta el ${h.M.nombre(orden(h).at(-1)!)}, de ${h.eur(orden(h).at(-1)!.tarifa!)}. Todas las cifras son tarifas sin descuentos.`,
    resume: (h) => `MG es una de las marcas que más coches vende en España, pero la mayoría no son eléctricos. De enero a noviembre de 2026 matriculó 42 737 unidades, según los datos de ANFAC que recoge km77, y el MG4, su eléctrico más conocido, se quedó en ${h.num(h.M.modelo('mg-4').ventas!)}. El motivo está en el precio. La marca, que pertenece al grupo chino SAIC, es la que más arancel adicional europeo soporta, un 35,3 %, y eso se nota en los eléctricos y no en los híbridos. Para recuperar terreno ha lanzado el MG4 Urban, un modelo distinto al MG4 a pesar del nombre, con ${h.num(E(h, 'mg-4-urban').bateria!)} kWh, ${h.km(E(h, 'mg-4-urban').wltp)} WLTP y un precio recomendado de ${h.eur(E(h, 'mg-4-urban').precio!)}. Por encima están dos SUV: el S5, de ${h.num(h.M.modelo('mg-s5').largo!, 2)} metros, y el S6, de ${h.num(h.M.modelo('mg-s6').largo!, 2)} y ${h.num(h.M.modelo('mg-s6').maletero!)} litros de maletero. Ninguno está en la Lista Blanca del Ministerio. La ventaja de MG frente a otras marcas chinas es la antigüedad: lleva más tiempo aquí, con más talleres y con unidades usadas que permiten saber cuánto se deprecian.`,
    faqs: (h) => [
      { q: '¿Qué diferencia hay entre el MG4 y el MG4 Urban?', a: `Son coches diferentes. El MG4 mide ${h.num(h.M.modelo('mg-4').largo!, 2)} metros y, en la versión Premium que comparamos, lleva ${h.num(E(h, 'mg-4').bateria!)} kWh y ${h.num(E(h, 'mg-4').potenciaCv!)} CV. El Urban mide ${h.num(h.M.modelo('mg-4-urban').largo!, 2)}, parte de ${h.num(E(h, 'mg-4-urban').bateria!)} kWh y cuesta bastante menos. Si un anuncio dice solo «MG4», pide la batería y la ficha técnica.` },
      { q: '¿Qué MG eléctrico es mejor para una familia?', a: `El S6, por espacio: ${h.num(h.M.modelo('mg-s6').largo!, 2)} metros y ${h.num(h.M.modelo('mg-s6').maletero!)} litros, uno de los maleteros más grandes del catálogo. Su tarifa es de ${h.eur(E(h, 'mg-s6').precio!)}. Si el presupuesto no llega, el S5 mide ${h.num(h.M.modelo('mg-s5').largo!, 2)} metros y arranca en ${h.eur(E(h, 'mg-s5').precio!)}, con ${h.km(E(h, 'mg-s5').wltp)} de autonomía.` },
      { q: '¿Los precios de MG tienen descuento?', a: 'Es probable, pero no podemos darte la cifra. La web de ventas de MG no nos dejó leer un precio al contado, así que usamos tarifas: las de sus notas de prensa y las de motor.es. Pide presupuesto en dos concesionarios, sin financiar y con los gastos incluidos. Puede haber varios miles de euros de diferencia con la tabla.' },
    ],
    body: (h) => `
<h2>MG eléctrico, modelo a modelo</h2>
${h.table(['Modelo', 'Tarifa', 'WLTP', 'Batería', 'Largo', 'Ayuda particular'], orden(h).map((m) => { const v = h.M.entrada(m); return [h.a(m.id, h.M.nombre(m)), h.eur(m.tarifa!), h.M.kmVersion(v, h.lang), `${h.num(v.bateria!)} kWh`, `${h.num(m.largo!, 2)} m`, h.eur(h.M.ayudaEntrada(m)!.ayuda)]; }), 'Versión de entrada. La ayuda es la del Plan Auto+, hoy solo con lista de espera.', ['l', 'r', 'r', 'r', 'r', 'r'])}
<h2>Cuál es su sitio en el mercado</h2>
<p>Durante años MG fue la puerta de entrada al eléctrico barato. Ese papel se lo disputan ahora Leapmotor, BYD y Geely, que pagan menos arancel. A igualdad de tarifa, un ${h.a('leapmotor-b05-vs-mg-4', 'Leapmotor B05')} ofrece más autonomía que el MG4 Urban. La marca responde con promociones de concesionario, y por eso conviene pedir precio antes de descartarla.</p>
<h2>Eléctrico, híbrido e híbrido enchufable</h2>
<p>En un concesionario MG el vendedor te enseñará primero un ZS o un HS, que son los que más salen. Son híbridos o de gasolina. No tienen nada que ver con los coches de esta página, ni en ayudas ni en coste por kilómetro. Si vas a por un eléctrico, dilo al entrar.</p>
<h2>Garantía y segunda mano</h2>
<p>MG ha hecho de su garantía larga un argumento de venta. Lee el límite de kilómetros y lo que exige para mantenerla: revisiones en plazo y, en algunos casos, en la red oficial. Con un MG4 usado, pide el certificado de las revisiones hechas, porque sin él la cobertura puede quedar en nada. Si tiene menos de doce meses y lo vende un concesionario, mira también ${h.a('coches-electricos-segunda-mano', 'la ayuda para seminuevos')}.</p>`,
  },
});
