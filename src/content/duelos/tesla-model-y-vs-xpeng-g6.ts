import { duelo } from '../duelo';
export default duelo({ a: 'tesla-model-y', b: 'xpeng-g6', order: 6,
  nav: 'Model Y o Xpeng G6', card: 'Dos SUV montados en la UE, sin batería europea.',
  title: 'Tesla Model Y vs Xpeng G6: autonomía, ayuda y precio',
  description: 'Tesla Model Y vs Xpeng G6 en España: autonomía WLTP, largo, plazas, las dos tarifas y por qué los dos suman el 15 % europeo del Plan Auto+ pero no la batería.',
  h1: 'Tesla Model Y o Xpeng G6: dos SUV para viajar, cara a cara',
  intro: (h, a, b) => `En el Tesla Model Y vs Xpeng G6, el chino homologa ${h.km(b.v.wltp)} y el Tesla de entrada, ${h.km(a.v.wltp)}. La tarifa del Tesla es más baja, ${h.eur(a.tarifa)} frente a ${h.eur(b.tarifa)}; Xpeng la rebaja en oferta a ${h.eur(b.precio)}.`,
  resume: (h, a, b) => `El G6 va directo a por el comprador del Model Y, y se nota en las medidas: ${h.num(b.m.largo!, 2)} metros frente a ${h.num(a.m.largo!, 2)}, cinco plazas en los dos y una silueta muy parecida. Hay algo más que comparten y que pocos compradores saben: los dos aparecen en la Lista Blanca del Ministerio con montaje en la Unión Europea y sin batería europea. Es decir, reciben exactamente el mismo porcentaje de ayuda, siempre que el precio sin IVA caiga en el mismo tramo. Ahí está el detalle que decide. El Xpeng Standard Range, a precio de oferta, se queda en ${h.eur(h.M.sinIva(b.precio))} sin IVA, a un paso de los ${h.eur(35000)} que separan los dos tramos; cualquier extra lo puede empujar al inferior. En autonomía homologada gana el G6 por ${h.num(b.v.wltp - a.v.wltp)} km, aunque Tesla tiene versiones de mayor autonomía por encima de los 600. Y en ventas no hay color: ${h.num(a.m.ventas!)} Model Y frente a ${h.num(b.m.ventas!)} G6 entre enero y noviembre de 2026, lo que también cuenta cuando toca revender.`,
  faqs: (h, a, b) => [
    { q: '¿El Tesla Model Y y el Xpeng G6 tienen la misma ayuda?', a: `Con un precio sin IVA de hasta 35.000 euros, sí: 4050 euros para un particular, el 90 % del máximo. Entre 35.000 y 45.000 baja a 3600. Los dos suman el 15 % por montarse en la UE y ninguno el 10 % de la batería europea.` },
    { q: '¿Cuál tiene más maletero, el Model Y o el G6?', a: 'No se puede decidir con los datos publicados. Tesla da 2118 litros, pero con los asientos traseros plegados, y la página española del G6 que hemos leído no da la cifra. Lleva tu equipaje al concesionario y compruébalo en los dos.' },
    { q: '¿Cuál gasta menos, el Model Y o el Xpeng G6?', a: `El Tesla: ${h.num(a.v.consumo!, 1)} kWh/100 km WLTP, según su web española, frente a ${h.num(b.v.consumo!, 1)} del G6 en la base del IDAE. En un año de 15.000 km son unos ${h.num((b.v.consumo! - a.v.consumo!) * 150)} kWh. Aun así el Xpeng homologa más kilómetros con una carga, porque monta una batería de ${h.num(b.v.bateria!, 1)} kWh.` },
  ],
  body: (h, a, b) => `
<h2>Tesla Model Y vs Xpeng G6 en el tramo de la ayuda</h2>
<p>Con la oferta de ${h.eur(b.precio)}, al G6 le quedan ${h.eur(35000 - h.M.sinIva(b.precio))} de margen sin IVA antes de perder ${h.eur(450)} de ayuda. Al Model Y, a su tarifa de ${h.eur(a.precio)}, le quedan ${h.eur(35000 - h.M.sinIva(a.precio))}. El límite con IVA está en ${h.eur(h.M.conIva(35000))}. Escribe las dos cifras en la ${h.a('plan-auto-plus', 'calculadora del Plan Auto+')} antes de añadir el color o las llantas.</p>
<h2>Red de taller y reventa</h2>
<p>Tesla lleva años en España y hay mucho Model Y de ocasión, así que su valor se puede consultar. De Xpeng hay pocas unidades usadas, y eso hace difícil saber qué valdrá en cuatro años. Si lo piensas financiar con una cuota final, lee qué valor futuro garantiza la marca y con cuántos kilómetros.</p>
<h2>Otra opción a medio camino</h2>
<p>Si el G6 te convence pero quieres la ayuda completa, el ${h.a('vw-id4', 'Volkswagen ID.4')} Pro homologa ${h.km(h.M.entrada(h.M.modelo('vw-id4')).wltp)} y tiene las dos declaraciones europeas.</p>` });
