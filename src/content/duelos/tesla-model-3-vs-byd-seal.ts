import { duelo } from '../duelo';
export default duelo({ a: 'tesla-model-3', b: 'byd-seal', order: 5,
  nav: 'Model 3 o BYD Seal', card: 'Las dos berlinas eléctricas que más se comparan.',
  title: 'Tesla Model 3 vs BYD Seal: autonomía, maletero y precio',
  description: 'Tesla Model 3 vs BYD Seal en España: 572 km WLTP frente a 460 en las versiones de entrada, maletero, consumo, potencia, qué precio publica cada uno y la ayuda.',
  h1: 'Tesla Model 3 o BYD Seal: en qué gana cada berlina',
  intro: (h, a, b) => `En el Tesla Model 3 vs BYD Seal, el Tesla llega a ${h.km(a.v.wltp)} WLTP y el BYD a ${h.km(b.v.wltp)}. A cambio, solo BYD publica el precio: ${h.eur(b.precio)} al contado. El del Model 3 hay que sacarlo del configurador.`,
  resume: (h, a, b) => `Son dos berlinas de tamaño casi idéntico, ${h.num(a.m.largo!, 2)} y ${h.num(b.m.largo!, 2)} metros, con baterías parecidas en sus versiones de entrada: ${h.num(a.v.bateria!, 1)} kWh en el Tesla según el IDAE y ${h.num(b.v.bateria!, 1)} en el BYD. La diferencia está en lo que hace cada una con ellos. El Model 3 gasta ${h.num(a.v.consumo!, 1)} kWh cada 100 km y el Seal, ${h.num(b.v.consumo!, 1)}; por eso el primero homologa ${h.num(a.v.wltp - b.v.wltp)} km más con casi la misma energía. Para igualarlo, BYD tiene la versión Design, de 82,5 kWh y 570 km, que cuesta más que la Comfort. En espacio de carga gana Tesla, aunque con un matiz: sus ${h.num(a.m.maletero!)} litros suman el maletero y el hueco delantero, y los ${h.num(b.m.maletero!)} del Seal son solo los de atrás. En la ayuda empatan. Ninguno figura en la Lista Blanca, así que ninguno suma la parte europea del Plan Auto+. Los españoles han elegido con claridad: ${h.num(a.m.ventas!)} Model 3 matriculados de enero a noviembre de 2026 frente a ${h.num(b.m.ventas!)} Seal.`,
  faqs: (h, a, b) => [
    { q: '¿Cuál gasta menos, el Tesla Model 3 o el BYD Seal?', a: `El Tesla: ${h.num(a.v.consumo!, 1)} kWh/100 km WLTP frente a ${h.num(b.v.consumo!, 1)} del Seal Comfort, según la base del IDAE. En 15 000 km al año son unos ${h.num((b.v.consumo! - a.v.consumo!) * 150)} kWh de diferencia; multiplícalos por lo que pagas en tu factura de la luz.` },
    { q: '¿Por qué no decís cuál de los dos es más barato?', a: 'Porque Tesla España no enseña el precio del Model 3 en la página del modelo, solo dentro del configurador, que no hemos podido leer con garantías. Pide la cifra final del Tesla y ponla frente a los 38 210 euros al contado que da BYD para el Seal Comfort.' },
  ],
  body: (h) => `
<h2>Tesla Model 3 vs BYD Seal para viajar</h2>
<p>En un viaje largo cuenta tanto la autonomía como la parada. Tesla anuncia 175 kW de carga máxima para el Model 3 de tracción trasera. BYD no da en su página española la potencia de la versión Comfort, y por eso ese criterio queda sin decidir en la tabla: pregúntala por escrito si vas a viajar a menudo. Los Supercargadores están abiertos a otras marcas en muchas estaciones, de modo que la red ya no es un argumento exclusivo de Tesla.</p>
<h2>Comprar a una marca con configurador o en un concesionario</h2>
<p>El Model 3 se pide por internet, con precio cerrado y sin negociación. El Seal se compra en un concesionario, con una oferta que cambia cada mes y una rebaja adicional de 950 euros si financias. Si te gusta regatear, la segunda vía deja margen; si lo que quieres es saber a qué atenerte, la primera.</p>
<h2>La ayuda no desempata</h2>
<p>Los dos quedan fuera de la ${h.a('coches-electricos-europeos', 'Lista Blanca')} y reciben como mucho el 75 % del máximo. Si la parte europea te importa, el ${h.a('tesla-model-y', 'Model Y')} sí suma el 15 % por montarse en la UE.</p>` });
