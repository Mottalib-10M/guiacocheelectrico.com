import { duelo } from '../duelo';
export default duelo({ a: 'hyundai-inster', b: 'byd-dolphin-surf', order: 31,
  nav: 'Inster o Dolphin Surf', card: 'El urbano coreano que viaja contra el chino que cuesta menos.',
  title: 'Hyundai Inster vs BYD Dolphin Surf: batería, uso y precio',
  description: 'Hyundai Inster vs BYD Dolphin Surf en España: 327 km WLTP frente a 220, casi 7000 euros entre tarifas, maletero, consumo y con qué batería se igualan los dos.',
  h1: 'Hyundai Inster o BYD Dolphin Surf: cuánto cuestan cien kilómetros más',
  intro: (h, a, b) => `En el Hyundai Inster vs BYD Dolphin Surf, el coreano cuesta ${h.eur(a.tarifa - b.tarifa)} más de tarifa y homologa ${h.num(a.v.wltp - b.v.wltp)} km más. El BYD es más largo, tiene más maletero y deja ese dinero en tu cuenta.`,
  resume: (h, a, b) => `Los dos son coches de cuatro plazas para ciudad, y a partir de ahí cada uno resuelve un problema distinto. El Inster es corto, ${h.num(a.m.largo!, 2)} metros, pero lleva una batería de ${h.num(a.v.bateria!)} kWh que le permite salir a carretera sin angustia: ${h.km(a.v.wltp)} WLTP. El Dolphin Surf de entrada mide ${h.num(b.m.largo!, 2)} metros y se conforma con ${h.num(b.v.bateria!)} kWh y ${h.km(b.v.wltp)}. Esa diferencia tiene un precio claro, porque aquí podemos comparar tarifa con tarifa: ${h.eur(a.tarifa)} contra ${h.eur(b.tarifa)}. Salen unos ${h.num((a.tarifa - b.tarifa) / (a.v.wltp - b.v.wltp))} euros por cada kilómetro extra. ¿Es caro? Depende de cuántas veces al año los vayas a usar. En consumo el Hyundai es algo más fino, ${h.num(a.v.consumo!, 1)} kWh cada 100 km frente a ${h.num(b.v.consumo!, 1)}. En maletero gana el BYD, ${h.num(b.m.maletero!)} litros a ${h.num(a.m.maletero!)}, aunque el Inster desliza los asientos traseros. La ayuda es la misma, ${h.eur(a.a!.ayuda)}, porque ninguno está en la Lista Blanca. Y en ventas no hay color: ${h.num(b.m.ventas!)} Dolphin Surf por ${h.num(a.m.ventas!)} Inster entre enero y noviembre de 2026.`,
  faqs: (h, a, b) => [
    { q: '¿Con qué Dolphin Surf se iguala la autonomía del Inster?', a: `Con el Boost, de 43,2 kWh y 322 km WLTP. Su tarifa es de 24 140 euros en motor.es, unos 2800 menos que el Inster MAXX. Es la comparación más justa entre los dos, y sale a favor del BYD en precio. El Hyundai conserva la ventaja de medir menos.` },
    { q: '¿Qué se sabe del precio de entrada del Hyundai Inster?', a: `El precio que hemos podido comprobar es el del MAXX de ${h.num(a.v.bateria!)} kWh, ${h.eur(a.tarifa)} sin descuentos. La web anuncia una cuota de 95 euros al mes: mira la entrada y el pago final que van con ella antes de compararla con nada.` },
    { q: '¿Cabe una familia en un Hyundai Inster?', a: `Una pareja con un niño, sí; cuatro adultos, para trayectos cortos. Solo tiene cuatro plazas y ${h.num(a.m.maletero!)} litros de maletero, que crecen si adelantas la banqueta trasera. Si el carrito es grande, prueba a meterlo antes: en un coche de ${h.num(a.m.largo!, 2)} metros puede ocuparlo todo.` },
  ],
  body: (h, a, b) => `
<h2>Hyundai Inster vs BYD Dolphin Surf según tus viajes</h2>
<p>Haz la cuenta con tu calendario. Si sales de la ciudad menos de una vez al mes, los ${h.num(a.v.wltp - b.v.wltp)} km de más no justifican la diferencia: con ella puedes alquilar un coche grande muchos fines de semana. Si vives en un pueblo y trabajas a 60 km, el Inster cubre dos días sin enchufar y el Dolphin Surf te obliga a cargar cada noche.</p>
<h2>Aparcar y moverse</h2>
<p>Son ${h.num((b.m.largo! - a.m.largo!) * 100)} centímetros de diferencia a favor del Hyundai. En una calle de aparcamiento en línea, es el hueco que te quedas o el que dejas pasar.</p>
<h2>Con el dinero del Inster</h2>
<p>A su tarifa ya hay coches mayores: el ${h.a('vw-id-polo', 'Volkswagen ID. Polo')}, con cinco plazas y la ayuda europea completa, o un ${h.a('leapmotor-b05', 'Leapmotor B05')} con 401 km. Si no necesitas que sea tan corto, míralos antes de decidir.</p>` });
