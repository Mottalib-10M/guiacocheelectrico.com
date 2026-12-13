import { duelo } from '../duelo';
export default duelo({ a: 'kia-ev3', b: 'volvo-ex30', order: 7,
  nav: 'Kia EV3 o Volvo EX30', card: 'Más espacio y alcance, o más potencia y más ayuda.',
  title: 'Kia EV3 vs Volvo EX30: espacio, autonomía, precio y ayuda',
  description: 'Kia EV3 vs Volvo EX30 en España: 436 km WLTP frente a 337, 460 litros de maletero frente a 318, precio de cada marca y por qué el Volvo recibe más Plan Auto+.',
  h1: 'Kia EV3 o Volvo EX30: cuál compensa en España',
  intro: (h, a, b) => `En el Kia EV3 vs Volvo EX30, el Kia es más barato (${h.eur(a.precio)} frente a ${h.eur(b.precio)}), llega más lejos y carga más bultos. El Volvo corre más y cobraría ${h.eur(b.a!.ayuda - a.a!.ayuda)} más de ayuda.`,
  resume: (h, a, b) => `Sobre el papel miden casi lo mismo, ${h.num(a.m.largo!, 2)} y ${h.num(b.m.largo!, 2)} metros, pero están pensados para gente distinta. El EV3 aprovecha el largo para el interior: ${h.num(a.m.maletero!)} litros de maletero frente a ${h.num(b.m.maletero!)} y una batería de ${h.num(a.v.bateria!, 1)} kWh que da ${h.km(a.v.wltp)} WLTP. El EX30 lo aprovecha para el motor: ${h.num(b.v.potenciaCv!)} CV ya en la versión de acceso, con ${h.num(b.v.bateria!)} kWh y ${h.km(b.v.wltp)}. La cuenta de la ayuda va al revés que la del precio. El Volvo está en la Lista Blanca con montaje y batería europeos y le corresponde el máximo, ${h.eur(b.a!.ayuda)}; el Kia no figura y se queda en ${h.eur(a.a!.ayuda)}. Aun así, si los dos la cobraran, el EV3 seguiría costando ${h.eur(b.a!.neto - a.a!.neto)} menos. En España la preferencia es clara: ${h.num(a.m.ventas!)} EV3 matriculados de enero a noviembre de 2026 por ${h.num(b.m.ventas!)} EX30. Si lo que buscas es un coche único para la familia, los datos van con el Kia; si es para dos y te gusta conducir, con el Volvo.`,
  faqs: (h, a, b) => [
    { q: '¿Qué maletero es más grande, el del EV3 o el del EX30?', a: `El del Kia, con diferencia: ${h.num(a.m.maletero!)} litros frente a ${h.num(b.m.maletero!)}, según cada marca. Son ${h.num(a.m.maletero! - b.m.maletero!)} litros, el equivalente a dos o tres maletas de cabina. Con un carrito de bebé, el EX30 obliga a elegir entre el carrito y el equipaje.` },
    { q: '¿Compensa la batería grande en alguno de los dos?', a: 'En el EV3 la subida es de 4770 euros y lleva la autonomía de 436 a 605 km WLTP. En el EX30 son 5990 euros para pasar de 337 a 475 km. Por kilómetro ganado sale mejor la del Kia: 28 euros frente a 43.' },
    { q: '¿El Kia EV3 o el Volvo EX30: cuál gasta menos?', a: `El Kia: ${h.num(a.v.consumo!, 1)} kWh/100 km WLTP frente a ${h.num(b.v.consumo!, 1)} del Volvo, según el IDAE. En 15 000 kilómetros al año son unos ${h.num((b.v.consumo! - a.v.consumo!) * 150)} kWh, poco dinero si cargas en casa. Pesa más en la elección que con una carga el EV3 recorra ${h.num(a.v.wltp - b.v.wltp)} km más.` },
  ],
  body: (h, a, b) => `
<h2>Kia EV3 vs Volvo EX30 en carga rápida</h2>
<p>Volvo publica ${h.num(b.v.dc!)} kW para la versión P5 y 175 para la Long Range. Kia no da la potencia máxima en la página española que leímos, así que ese criterio no tiene ganador. En casa, el EV3 admite 10,5 kW; del EX30 no hemos encontrado la cifra, solo tiempos con una toma trifásica.</p>
<h2>Dentro no se parecen</h2>
<p>El EX30 concentra casi todo en la pantalla central, incluida la velocidad, y tiene pocos botones. El Kia lleva un cuadro delante del volante y mandos físicos para el clima. Es cuestión de gusto, pero se nota desde el primer día: pruébalos con lluvia o de noche, que es cuando molesta buscar un menú.</p>
<h2>Si ninguno encaja</h2>
<p>Por un precio cercano al EV3 si financias, el ${h.a('skoda-elroq', 'Skoda Elroq')} suma la ayuda completa y tiene un maletero parecido. Y si el EX30 te gusta por tamaño pero no por precio, mira el ${h.a('renault-4', 'Renault 4')}.</p>` });
