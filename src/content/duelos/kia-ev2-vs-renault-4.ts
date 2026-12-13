import { duelo } from '../duelo';
export default duelo({ a: 'kia-ev2', b: 'renault-4', order: 14,
  nav: 'Kia EV2 o Renault 4', card: 'Dos crossover de cuatro metros fabricados en Europa.',
  title: 'Kia EV2 vs Renault 4: precio, autonomía y Plan Auto+',
  description: 'Kia EV2 vs Renault 4 eléctrico en España: cuatro mil euros de diferencia, 308 y 310 km WLTP, carga, largo y por qué la ayuda es algo mayor en el Renault 4.',
  h1: 'Kia EV2 o Renault 4: dos crossover pequeños hechos en Europa',
  intro: (h, a, b) => `En el Kia EV2 vs Renault 4 la autonomía es la misma, ${h.km(a.v.wltp)} y ${h.km(b.v.wltp)} WLTP, pero el Kia cuesta ${h.eur(b.precio - a.precio)} menos sin ayudas. El Renault recorta ${h.eur(b.a!.ayuda - a.a!.ayuda)} si se cobra el Plan Auto+.`,
  resume: (h, a, b) => `Los dos se montan en la Unión Europea, los dos miden poco más de cuatro metros y los dos homologan prácticamente los mismos kilómetros. El EV2 lo consigue con ${h.num(a.v.bateria!, 1)} kWh y el 4 con ${h.num(b.v.bateria!)}, una diferencia que no da para decidir. Lo que sí la da es el precio: ${h.eur(a.precio)} frente a ${h.eur(b.precio)}. Conviene mirarlo con cuidado, porque no son cifras de la misma clase. La del Renault es una tarifa sin promociones, y la propia marca anuncia 26 673 euros si financias; la de Kia sale de su tabla de precios sin ninguna nota, así que no sabemos qué descuento lleva dentro. En la ayuda gana el francés, que tiene batería europea y llega al cien por cien; el EV2 de batería pequeña se queda en el 90 %, ${h.eur(a.a!.ayuda)}. Es curioso que el EV2 de batería grande sí tenga la declaración completa. Renault publica un maletero de ${h.num(b.m.maletero!)} litros; Kia no da el del EV2 en las páginas españolas que leímos. En ventas, ${h.num(a.m.ventas!)} a ${h.num(b.m.ventas!)} entre enero y noviembre de 2026, a favor del Kia.`,
  faqs: (h, a, b) => [
    { q: '¿Cuál tiene más potencia, el Kia EV2 o el Renault 4?', a: `El EV2 de 42,2 kWh da ${h.num(a.v.potenciaCv!)} CV y el Renault 4 evolution, ${h.num(b.v.potenciaCv!)}. En el Renault hay una versión de 150 CV con 52 kWh; en el Kia, la batería grande baja a 135 CV. En ciudad no notarás la diferencia; en autovía, algo.` },
    { q: '¿El Renault 4 carga más rápido que el EV2?', a: `Renault publica ${h.num(b.v.dc!)} kW para la versión de 40 kWh. Kia no da la potencia del EV2 en la tabla que leímos, así que no hay ganador. Pregunta además por el tiempo del 10 al 80 %, que es lo que de verdad vas a esperar.` },
    { q: '¿Cuál recibe más Plan Auto+, el Kia EV2 o el Renault 4?', a: `El Renault 4, con ${h.eur(b.a!.ayuda)} para un particular; el EV2 de batería pequeña se queda en ${h.eur(a.a!.ayuda)}, porque la Lista Blanca no le reconoce la batería europea. La versión de 61 kWh del Kia sí la tiene y empataría. Ahora mismo las tres solicitudes irían a lista de espera.` },
  ],
  body: (h, a, b) => `
<h2>Kia EV2 vs Renault 4 en ciudad</h2>
<p>Ocho centímetros separan a los dos, ${h.num(a.m.largo!, 2)} y ${h.num(b.m.largo!, 2)} metros, y los dos dejan sentarse alto. El Renault tiene un borde de carga muy bajo, cómodo para la compra. El Kia se homologa en varios acabados con cuatro plazas en lugar de cinco, según el IDAE: confirma cuál llevas.</p>
<h2>El precio que te van a enseñar</h2>
<p>En Renault verás primero el precio financiado, que exige su préstamo e incluye 800 euros de CAE. En Kia, la cuota mensual. Para ponerlos en la misma línea, pide el precio al contado con transporte e impuestos, sin ayudas; con los datos publicados, el EV2 sale ${h.eur(b.precio - a.precio)} más barato.</p>
<h2>Si quieres ir un poco más lejos</h2>
<p>Por ${h.eur(30260)}, casi lo que cuesta el Renault 4, Kia vende el EV2 de 61 kWh, con 418 km WLTP. Es una comparación más dura para el francés, y la razón por la que conviene mirar las versiones y no solo los nombres. El ${h.a('renault-5', 'Renault 5')} es la otra salida: la misma batería que el 4 por 2000 euros menos.</p>` });
