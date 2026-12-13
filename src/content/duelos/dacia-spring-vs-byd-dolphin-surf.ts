import { duelo } from '../duelo';
export default duelo({ a: 'dacia-spring', b: 'byd-dolphin-surf', order: 10,
  nav: 'Spring o Dolphin Surf', card: 'Dos baratos de cuatro plazas con ofertas muy distintas.',
  title: 'Dacia Spring vs BYD Dolphin Surf: precio real y carga',
  description: 'Dacia Spring vs BYD Dolphin Surf en España: 700 euros de diferencia sin ayudas, misma autonomía de partida, carga en casa, maletero y lo que exige cada oferta.',
  h1: 'Dacia Spring o BYD Dolphin Surf: lo que hay detrás del precio',
  intro: (h, a, b) => `En el Dacia Spring vs BYD Dolphin Surf la distancia es mínima: ${h.eur(a.precio)} y ${h.eur(b.precio)} sin ayudas, con ${h.km(a.v.wltp)} y ${h.km(b.v.wltp)} WLTP. Lo que cambia es el tamaño del coche y las condiciones de la oferta.`,
  resume: (h, a, b) => `Quien busca el eléctrico más barato acaba casi siempre entre estos dos. El anuncio del Spring gana de calle, 11 559 euros, pero ese precio junta el Plan Auto+, el certificado de ahorro energético y la obligación de financiar con Dacia; sin todo eso, la tarifa es de ${h.eur(a.precio)}, por encima del BYD. Con las cuentas niveladas, los dos cuestan prácticamente lo mismo, llevan baterías pequeñas (${h.num(a.v.bateria!, 1)} y ${h.num(b.v.bateria!)} kWh) y homologan una autonomía casi idéntica. La elección se mueve entonces a otros terrenos. El Dolphin Surf es ${h.num((b.m.largo! - a.m.largo!) * 100)} centímetros más largo y lleva un cargador de corriente alterna de ${h.num(b.v.ac!)} kW. El Spring es más corto y más ligero, y Dacia comparte la red de talleres de Renault, algo que pesa si vives lejos de una capital. El maletero es igual en los dos, ${h.num(a.m.maletero!)} litros. La ayuda también: ${h.eur(a.a!.ayuda)} para un particular, porque ninguno se fabrica en la Unión Europea según la Lista Blanca.`,
  faqs: (h, a, b) => [
    { q: '¿Es más barato el Dacia Spring que el BYD Dolphin Surf?', a: `Sin ayudas ni financiación, no: ${h.eur(a.precio)} de tarifa el Spring Extreme y ${h.eur(b.precio)} el Dolphin Surf Active, con su promoción. El Spring solo baja a 11 559 euros si financias con Dacia y cuentas con una ayuda que hoy está en lista de espera.` },
    { q: '¿Cuál va mejor por autovía, el Spring o el Dolphin Surf?', a: `Ninguno brilla: ${h.num(a.v.potenciaCv!)} y ${h.num(b.v.potenciaCv!)} CV con baterías de ciudad. El Spring necesita el cargador rápido opcional de 40 kW para salir de viaje, y BYD no publica la potencia de carga rápida de la versión Active. Para autovía frecuente, sube un escalón.` },
  ],
  body: (h, a) => `
<h2>Dacia Spring vs BYD Dolphin Surf, oferta contra oferta</h2>
<p>La de Dacia es larga de leer: ${h.eur(3375)} del Plan Auto+ adelantados con un préstamo, 800 euros de CAE y financiación obligatoria. Si la ayuda no llega, ese adelanto habrá que devolverlo. La de BYD es más simple: 18 930 euros al contado con su promoción y 950 de CAE restados, o 16 480 financiando. Ninguna de las dos cifras de BYD cuenta con la ayuda del Estado, así que si la cobras es dinero que te ahorras de verdad.</p>
<h2>Lo que hay que probar</h2>
<p>En el Spring, el ruido y los asientos en un trayecto de media hora. En el Dolphin Surf, el menú de la pantalla y la visibilidad trasera. Son coches baratos por motivos diferentes, y es mejor descubrirlos antes de pagar.</p>
<h2>Ocasión: aquí sí hay diferencia</h2>
<p>Hay muchos Spring usados de las versiones de 45 y 65 CV, a menudo muy baratos. Mira si llevan el conector de carga rápida, porque era opcional, y lee las condiciones en ${h.a('coches-electricos-segunda-mano', 'coches eléctricos de segunda mano')}: un usado de más de un año no cobra el Plan Auto+. Para ver los ${h.a('coches-electricos-baratos', 'más baratos')} en orden, ahí está la lista entera, del ${h.M.nombre(a.m)} al último.</p>` });
