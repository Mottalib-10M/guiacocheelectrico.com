import { duelo } from '../duelo';
export default duelo({ a: 'skoda-elroq', b: 'kia-ev3', order: 11,
  nav: 'Elroq o EV3', card: 'El mismo precio de partida y dos ayudas distintas.',
  title: 'Skoda Elroq vs Kia EV3: maletero, autonomía y ayuda 2026',
  description: 'Skoda Elroq vs Kia EV3 en España: precio sin ayudas casi igual, 451 y 436 km WLTP, maletero, largo y 1125 euros de diferencia en el Plan Auto+ por la fábrica.',
  h1: 'Skoda Elroq o Kia EV3: mismo precio, distinta ayuda',
  intro: (h, a, b) => `En el Skoda Elroq vs Kia EV3 solo hay ${h.eur(Math.abs(a.precio - b.precio))} entre los dos precios sin ayudas, pero el Skoda tendría derecho a ${h.eur(a.a!.ayuda)} y el Kia a ${h.eur(b.a!.ayuda)}. El dinero decide si la ayuda llega; si no, decide el tamaño.`,
  resume: (h, a, b) => `Pocas comparaciones salen tan igualadas. ${h.eur(a.precio)} y ${h.eur(b.precio)}, baterías de ${h.num(a.v.bateria!)} y ${h.num(b.v.bateria!, 1)} kWh, ${h.km(a.v.wltp)} y ${h.km(b.v.wltp)} WLTP, ${h.num(a.m.maletero!)} y ${h.num(b.m.maletero!)} litros de maletero. El Elroq mide ${h.num((a.m.largo! - b.m.largo!) * 100)} centímetros más; el EV3 es más fácil de colocar en un garaje pequeño. La diferencia de fondo está en dónde se monta cada uno. El Skoda está en la Lista Blanca con las dos declaraciones europeas y suma toda la fórmula del Real Decreto 609/2026; el Kia no figura y pierde la cuarta parte. Son ${h.eur(a.a!.ayuda - b.a!.ayuda)} que le dan la vuelta al precio, siempre que la lista de espera avance. Y ahí conviene leer la oferta de Skoda con calma: el «desde 26 050 euros» ya cuenta con esa ayuda y obliga a financiar. Si no llega, el comprador sigue debiendo lo mismo. Kia, en cambio, publica una tabla de precios limpia, sin condiciones. A la hora de vender, el EV3 va por delante: ${h.num(b.m.ventas!)} matriculaciones frente a ${h.num(a.m.ventas!)} de enero a noviembre de 2026.`,
  faqs: (h, a, b) => [
    { q: '¿Qué pasa si no me conceden el Plan Auto+ al comprar un Elroq?', a: `La nota de Skoda dice que la denegación no modifica las condiciones del contrato ni la obligación de pago. Los 4500 euros saldrían de tu bolsillo, y el coche te costaría ${h.eur(a.precio - 1000)} con el CAE aplicado, o ${h.eur(a.precio)} sin él.` },
    { q: '¿Cuál de los dos tiene una versión de más autonomía?', a: 'Los dos. Kia publica el EV3 de 81,4 kWh a 36 000 euros, con 605 km WLTP. Skoda vende el Elroq también con una batería mayor, pero en la página que leímos solo detalla la oferta de la versión Urban, así que no ponemos su precio.' },
    { q: '¿Cuál es más fácil de aparcar, el Elroq o el EV3?', a: `El Kia, que mide ${h.num(b.m.largo!, 2)} metros frente a ${h.num(a.m.largo!, 2)} del Skoda. Son casi veinte centímetros y apenas cambian el maletero: ${h.num(b.m.maletero!)} litros y ${h.num(a.m.maletero!)}. Mide tu plaza de garaje, deja sitio para abrir el portón y enchufar, y decide con ese número y no con la foto.` },
  ],
  body: (h, a, b) => `
<h2>Skoda Elroq vs Kia EV3 con niños</h2>
<p>Los dos tienen cinco plazas y un maletero de tamaño casi igual. Donde de verdad se separan es en lo que ninguna ficha mide: cuánto queda entre filas con una silla a contramarcha, que empuja el asiento delantero. Lleva las sillas y el carrito: cinco minutos en el concesionario valen más que ${h.num(a.m.maletero! - b.m.maletero!)} litros de diferencia.</p>
<h2>Cómo negociar cada uno</h2>
<p>Con Skoda, pide dos presupuestos: el de la oferta y otro sin financiar y sin ayuda descontada. La diferencia es lo que de verdad cuesta esa rebaja. Con Kia el punto de partida es público, 31 230 euros, de modo que cualquier descuento del concesionario se ve enseguida.</p>
<h2>Y si te sobra tamaño</h2>
<p>El ${h.a('kia-ev2', 'Kia EV2')} baja a 4,06 metros y a ${h.eur(h.M.entrada(h.M.modelo('kia-ev2')).precio!)}. Si te falta, el hermano mayor del Elroq, el ${h.a('skoda-enyaq', 'Skoda Enyaq')}, añade 17 centímetros.</p>` });
