import { duelo } from '../duelo';
export default duelo({ a: 'citroen-e-c3', b: 'renault-5', order: 8,
  nav: 'Citroën ë-C3 o Renault 5', card: 'Tarifas alejadas y la misma ayuda.',
  title: 'Citroën ë-C3 vs Renault 5: precio, batería y maletero',
  description: 'Citroën ë-C3 vs Renault 5 eléctrico en España: las tarifas de los dos sin descuentos, la misma ayuda del Plan Auto+, 212 km WLTP frente a 315 y el maletero.',
  h1: 'Citroën ë-C3 o Renault 5: qué te da de más el Renault',
  intro: (h, a, b) => `En el Citroën ë-C3 vs Renault 5, la tarifa del Citroën es de ${h.eur(a.tarifa)} y la del Renault, de ${h.eur(b.tarifa)}: ${h.eur(b.tarifa - a.tarifa)} de diferencia sin descuentos. Los dos cobrarían ${h.eur(a.a!.ayuda)} del Plan Auto+, así que la ayuda no la cambia.`,
  resume: (h, a, b) => `Son los dos pequeños franceses más vendidos en España, casi empatados: ${h.num(a.m.ventas!)} ë-C3 y ${h.num(b.m.ventas!)} Renault 5 de enero a noviembre de 2026. Pero compiten con ideas opuestas. Citroën ha recortado donde menos se ve para bajar el precio: batería de ${h.num(a.v.bateria!)} kWh, ${h.km(a.v.wltp)} WLTP, carga rápida de solo ${h.num(a.v.dc!)} kW. A cambio da cinco plazas y ${h.num(a.m.maletero!)} litros de maletero, ${h.num(a.m.maletero! - b.m.maletero!)} más que el Renault. El 5 va a por quien quiere un coche con estilo: ${h.num(b.v.bateria!)} kWh, ${h.km(b.v.wltp)}, y unos centímetros menos de largo. La comparación justa pide mirar también el ë-C3 de 44 kWh, que llega a 325 km y admite 100 kW: con esa batería la ventaja del Renault en autonomía desaparece y el Citroën sigue siendo más barato, con una tarifa de 23 266 euros según motor.es. En la ayuda no hay duda: los dos figuran en la Lista Blanca con montaje y batería europeos y suman el cien por cien. Quien decide por la cartera lo tiene claro; quien decide por el ojo, también.`,
  faqs: (h, a, b) => [
    { q: '¿El Citroën ë-C3 tiene más maletero que el Renault 5?', a: `Sí: ${h.num(a.m.maletero!)} litros según la web de Citroën España frente a ${h.num(b.m.maletero!)} del Renault. El ë-C3 es más alto, y eso también facilita entrar y sentar a los niños en sus sillas. Comprueba la altura de la boca: un carrito plegado pide más que litros.` },
    { q: '¿Se puede viajar con el ë-C3 de batería pequeña?', a: 'Se puede, pero no es lo suyo. Con 212 km WLTP y 30 kW de carga rápida, cada parada es larga y frecuente. Para salir a menudo, la versión de 44 kWh, con 325 km y 100 kW según Citroën, cambia mucho las cosas.' },
    { q: '¿Cuál se aparca mejor, el ë-C3 o el Renault 5?', a: `El Renault, por poco: ${h.num(b.m.largo!, 2)} metros frente a ${h.num(a.m.largo!, 2)}. Son nueve centímetros, que en un hueco justo cuentan. Los dos tienen cinco plazas. Si lo que buscas es lo más corto posible, un Leapmotor T03 mide 3,62, aunque solo lleva a cuatro y tiene menos maletero.` },
  ],
  body: (h, a, b) => `
<h2>Citroën ë-C3 vs Renault 5 para el día a día</h2>
<p>Con ${h.num(40)} km diarios, el Citroën aguanta ${h.num(Math.floor(a.v.wltp / 40))} días entre cargas y el Renault, ${h.num(Math.floor(b.v.wltp / 40))}. Si enchufas en casa, esos dos días de más no los vas a notar. Si dependes de un poste en la calle, sí: es la diferencia entre cargar una vez o dos por semana.</p>
<h2>La letra pequeña de los dos precios</h2>
<p>El «desde» de Citroën incluye ya el certificado de ahorro energético, y no queda claro si otra de sus notas resta también el Plan Auto+. El de Renault, 24 863 euros, exige financiar con la marca. Aquí hemos deshecho las dos cuentas, pero en el concesionario te enseñarán la otra cifra: pide que el descuento del CAE y el de financiar vayan en líneas distintas.</p>
<h2>Un tercero en discordia</h2>
<p>Entre los dos precios se cuela el ${h.a('fiat-grande-panda', 'Fiat Grande Panda')}, que comparte base con el ë-C3 y lleva 44 kWh de serie, aunque no figura en la ${h.a('coches-electricos-europeos', 'Lista Blanca')} y cobra menos ayuda.</p>` });
