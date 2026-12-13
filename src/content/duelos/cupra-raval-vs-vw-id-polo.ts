import { duelo } from '../duelo';
export default duelo({ a: 'cupra-raval', b: 'vw-id-polo', order: 22,
  nav: 'CUPRA Raval o ID. Polo', card: 'Dos hermanos de plataforma con dos baterías y dos precios.',
  title: 'CUPRA Raval vs ID. Polo: baterías, precio y equipamiento',
  description: 'CUPRA Raval vs ID. Polo en España: 413 km WLTP frente a 334, 210 y 116 CV, 9000 euros entre tarifas, cómo igualar las versiones y la ayuda del Plan Auto+.',
  h1: 'CUPRA Raval o Volkswagen ID. Polo: el mismo coche con dos caracteres',
  intro: (h, a, b) => `En el CUPRA Raval vs ID. Polo no comparamos versiones gemelas: el Raval con precio publicado lleva ${h.num(a.v.bateria!, 1)} kWh y el Polo de entrada, ${h.num(b.v.bateria!)}. De ahí salen los ${h.eur(a.tarifa - b.tarifa)} entre tarifas y los ${h.num(a.v.wltp - b.v.wltp)} km de diferencia.`,
  resume: (h, a, b) => `El Raval y el ID. Polo son primos: el mismo grupo, la misma plataforma para coches pequeños y casi la misma longitud, ${h.num(a.m.largo!, 2)} y ${h.num(b.m.largo!, 2)} metros. Lo que cambia es a quién quieren convencer. CUPRA vende el suyo como un urbano rápido, y por eso la versión con precio en su web es la Endurance, de ${h.num(a.v.potenciaCv!)} CV y ${h.km(a.v.wltp)} WLTP. Volkswagen pone delante el Match de ${h.num(b.v.potenciaCv!)} CV y ${h.km(b.v.wltp)}, más barato y más tranquilo. Comparar esas dos cifras sin más es hacer trampa. El Raval también existe con la batería pequeña de 37 kWh y 135 CV, con una tarifa de 29 517 euros en motor.es, y entonces la distancia con el Polo baja a unos 3500 euros por un coche con más genio y más diseño. Los dos están en la Lista Blanca con montaje y batería europeos, de modo que suman el cien por cien de la fórmula, ${h.eur(a.a!.ayuda)} para un particular. En ventas el CUPRA salió antes y va por delante: ${h.num(a.m.ventas!)} matriculaciones hasta noviembre de 2026 contra ${h.num(b.m.ventas!)} del Volkswagen.`,
  faqs: (h, a, b) => [
    { q: '¿El CUPRA Raval se fabrica en España?', a: `Sí, y el Ministerio lo recoge en la Lista Blanca con montaje en la Unión Europea y batería europea. Por eso tendría la ayuda completa del Plan Auto+. El ID. Polo tiene las mismas dos declaraciones. En este duelo el origen no desempata: los dos cobrarían lo mismo, si hay fondos.` },
    { q: '¿Cuál gasta menos, el Raval o el ID. Polo?', a: `Van casi igual: ${h.num(a.v.consumo!, 1)} kWh cada 100 km el Raval y ${h.num(b.v.consumo!, 1)} el Polo, pese a que el primero tiene casi el doble de caballos. Con la misma plataforma y un tamaño parecido, el consumo real lo pondrá tu pie derecho y el tipo de llanta.` },
    { q: '¿Hay un ID. Polo con más de 400 kilómetros?', a: `Volkswagen ofrece el ID. Polo también con batería grande, pero en la web no le encontramos un precio al contado utilizable, y por eso no está en la tabla. Si quieres más de 400 km WLTP en este tamaño y con cifra publicada, el Raval Endurance llega a ${h.num(a.v.wltp)}.` },
  ],
  body: (h, a, b) => `
<h2>CUPRA Raval vs ID. Polo a igualdad de batería</h2>
<p>Pide en los dos concesionarios la versión de 37 kWh y compárala con la misma hoja: llantas, asistentes, bomba de calor y punto de carga. La diferencia de tarifa, unos 3500 euros, se paga por potencia, diseño y equipamiento. Si no valoras ninguna de las tres cosas, el Polo es la compra racional.</p>
<h2>Maletero y plazas</h2>
<p>Volkswagen declara ${h.num(b.m.maletero!)} litros, una cifra alta para cuatro metros. CUPRA no da el dato en la página que leímos. Los dos son de cinco plazas sobre el papel y de cuatro en la práctica. Si tu criterio es el carrito, llévalo a la visita.</p>
<h2>El tercer hermano</h2>
<p>El ${h.a('skoda-epiq', 'Skoda Epiq')} usa la misma base con forma de SUV y 475 litros de maletero. Su precio de oferta es de los más bajos del grupo, aunque solo para quien financia con Skoda; su tarifa es de 28 779 euros. Fuera del grupo, el rival natural es el ${h.a('renault-5', 'Renault 5')}.</p>` });
