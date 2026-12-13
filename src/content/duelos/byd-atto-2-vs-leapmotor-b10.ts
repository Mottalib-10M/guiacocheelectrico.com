import { duelo } from '../duelo';
export default duelo({ a: 'byd-atto-2', b: 'leapmotor-b10', order: 12,
  nav: 'Atto 2 o B10', card: 'Los SUV chinos que más se matriculan.',
  title: 'BYD Atto 2 vs Leapmotor B10: precio, batería y tamaño',
  description: 'BYD Atto 2 vs Leapmotor B10 en España: 430 km WLTP frente a 361, veinte centímetros de diferencia, maletero, tiempo de carga y el precio de cada uno sin ayudas.',
  h1: 'BYD Atto 2 o Leapmotor B10: más batería o más coche',
  intro: (h, a, b) => `En el BYD Atto 2 vs Leapmotor B10, el BYD lleva más batería y llega a ${h.km(a.v.wltp)}; el Leapmotor es ${h.num((b.m.largo! - a.m.largo!) * 100)} cm más largo y cuesta ${h.eur(a.precio - b.precio)} menos sin ayudas, aunque su precio es «financiado».`,
  resume: (h, a, b) => `Entre los dos suman más de siete mil matriculaciones en España en once meses, y representan dos maneras de entrar en el mercado. BYD, con ${h.num(a.m.ventas!)} Atto 2, vende un SUV corto, de ${h.num(a.m.largo!, 2)} metros, y pone precio solo a la versión bien equipada, la Comfort de ${h.num(a.v.bateria!, 1)} kWh: ${h.eur(a.precio)} al contado. Leapmotor, con ${h.num(b.m.ventas!)} B10, ofrece un coche de ${h.num(b.m.largo!, 2)} metros, casi de la talla superior, con una batería de ${h.num(b.v.bateria!, 1)} kWh y ${h.km(b.v.wltp)}, por ${h.eur(b.precio)} una vez sumadas las ayudas que su anuncio da por cobradas. El consumo es casi el mismo, ${h.num(a.v.consumo!, 1)} y ${h.num(b.v.consumo!, 1)} kWh cada 100 km, así que los ${h.num(a.v.wltp - b.v.wltp)} km de ventaja del BYD vienen solo de la batería. Curiosamente, el más corto declara más maletero: ${h.num(a.m.maletero!)} litros frente a ${h.num(b.m.maletero!)}. La ayuda no decide nada, porque ninguno está en la Lista Blanca y a los dos les tocarían ${h.eur(a.a!.ayuda)}.`,
  faqs: (h, a, b) => [
    { q: '¿Cuál carga antes, el Atto 2 o el B10?', a: `Leapmotor da ${h.num(b.v.dcMin!)} minutos del 10 al 80 % para el B10. BYD no publica ese tiempo para el Atto 2 Comfort en la página española que leímos. Pídelo con la potencia máxima, porque es el dato que cambia un viaje.` },
    { q: '¿Cuál sale más barato por kilómetro de autonomía?', a: `Casi empatan: ${h.eur(a.precio / a.v.wltp, 0)} por kilómetro WLTP el Atto 2 y ${h.eur(b.precio / b.v.wltp, 0)} el B10, con los precios sin ayudas. El B10 es más barato en total; el Atto 2 te da más kilómetros por lo que pagas de más.` },
    { q: '¿Cuál es mejor para una familia, el Atto 2 o el B10?', a: `Depende de lo que lleves. Con tres personas detrás, el B10, que mide ${h.num(b.m.largo!, 2)} metros. Con carrito y maletas van casi igual: ${h.num(a.m.maletero!)} litros el BYD y ${h.num(b.m.maletero!)} el Leapmotor. Si sois cinco y viajáis, el C10 de Leapmotor cuesta ${h.eur(h.M.entrada(h.M.modelo('leapmotor-c10')).precio!)} y es más grande que los dos.` },
  ],
  body: (h, a, b) => `
<h2>BYD Atto 2 vs Leapmotor B10 por dentro</h2>
<p>Los ${h.num((b.m.largo! - a.m.largo!) * 100)} centímetros extra del B10 van a la segunda fila. Si llevas a tres detrás o a adolescentes, se agradece. Si el coche va casi siempre con una o dos personas, el Atto 2 es más manejable y sus ${h.num(a.m.maletero!)} litros bastan para un fin de semana.</p>
<h2>Promociones con fecha</h2>
<p>El precio del B10 descuenta el Plan Auto+ y 900 euros del CAE, y la marca lo llama «precio financiado». El del Atto 2 no resta la ayuda, pero baja a 28 171 euros si financias. Para saber cuál es más barato de verdad, pide los dos al contado y sin ayudas: con las cifras de hoy, la distancia es de ${h.eur(a.precio - b.precio)}.</p>
<h2>Garantía y taller</h2>
<p>Son marcas jóvenes en España. Leapmotor se vende a través de la red de Stellantis, el grupo de Peugeot y Opel, lo que le da talleres desde el primer día. BYD ha abierto concesionarios propios con grupos locales. Pregunta cuál tienes más cerca y el plazo medio para una pieza de carrocería: es lo que más tarda cuando hay un golpe.</p>` });
