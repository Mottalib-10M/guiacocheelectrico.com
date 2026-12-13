import { duelo } from '../duelo';
export default duelo({ a: 'deepal-s05', b: 'skoda-elroq', order: 13,
  nav: 'Deepal S05 o Elroq', card: 'El recién llegado contra el europeo con toda la ayuda.',
  title: 'Deepal S05 vs Skoda Elroq: potencia, ayuda y precio 2026',
  description: 'Deepal S05 vs Skoda Elroq en España: 272 CV frente a 190, 485 y 451 km WLTP, precio sin ayudas, la oferta de cada marca y 1125 euros más de ayuda para el Skoda.',
  h1: 'Deepal S05 o Skoda Elroq: más coche por euro o más ayuda',
  intro: (h, a, b) => `En el Deepal S05 vs Skoda Elroq, el Deepal da más potencia y ${h.num(a.v.wltp - b.v.wltp)} km más por ${h.eur(a.precio - b.precio)} más al contado. Con la ayuda, el Skoda se pone ${h.eur(a.a!.neto - b.a!.neto)} por debajo.`,
  resume: (h, a, b) => `El Deepal S05 ha sido la sorpresa del año en España: ${h.num(a.m.ventas!)} matriculaciones hasta noviembre, muy por delante de las ${h.num(b.m.ventas!)} del Elroq, que es un coche mejor conocido. Sus cifras explican parte del éxito. Por ${h.eur(a.precio)} al contado da ${h.num(a.v.potenciaCv!)} CV, ${h.num(a.v.bateria!, 1)} kWh y ${h.km(a.v.wltp)} WLTP; el Skoda Urban pide ${h.eur(b.precio)} sin ayudas y ofrece ${h.num(b.v.potenciaCv!)} CV, ${h.num(b.v.bateria!)} kWh utilizables y ${h.km(b.v.wltp)}. Pero hay dos cosas que la tabla no resalta. La primera es que el Elroq gasta menos, ${h.num(b.v.consumo!, 1)} kWh frente a ${h.num(a.v.consumo!, 1)}, aunque por poco. La segunda es la ayuda: el checo suma el cien por cien de la fórmula por fabricarse en Europa con batería europea, ${h.eur(b.a!.ayuda)}, y el chino se queda en ${h.eur(a.a!.ayuda)}. En precio neto, si la ayuda llega, gana Skoda. Hoy por hoy ese dinero está en lista de espera, así que la pregunta práctica es otra: cuánto cuesta cada uno si nunca se cobra, y qué red de talleres tendrás detrás durante diez años.`,
  faqs: (h, a, b) => [
    { q: '¿Es fiable comprar un Deepal en España?', a: 'Detrás está Changan, un gran fabricante chino, pero la marca acaba de llegar y no hay historial de averías ni de reventa aquí. Pide por escrito la garantía de la batería, los kilómetros que cubre y la dirección del taller que hará las revisiones.' },
    { q: '¿Cuánto mide cada uno?', a: `El Deepal, ${h.num(a.m.largo!, 2)} metros; el Elroq, ${h.num(b.m.largo!, 2)}. Skoda declara ${h.num(b.m.maletero!)} litros de maletero. En la página española de Changan que hemos leído no aparece el del S05, y por eso el maletero queda sin ganador.` },
  ],
  body: (h, a) => `
<h2>Deepal S05 vs Skoda Elroq: dos ofertas que caducan</h2>
<p>La de Deepal termina el 31 de diciembre de 2026: 32 890 euros al contado o 28 990 financiando. Son 3900 euros por firmar el préstamo, una rebaja grande que hay que medir contra los intereses. La del Elroq Urban, 26 050, solo existe financiando y con las dos ayudas descontadas. Si comparas cartel con cartel, el Skoda parece casi tres mil euros más barato; sin ayudas, la distancia es de ${h.eur(a.precio - 31550)}.</p>
<h2>Cómo se conducen</h2>
<p>El S05 lleva la tracción detrás y mucha potencia para un coche familiar. El Elroq Urban también es de tracción trasera, con 190 CV. Con niños, la diferencia de aceleración no aporta nada; en incorporaciones cortas, sí se nota. Prueba los dos con el modo de conducción normal, no con el deportivo.</p>
<h2>Alternativas por el mismo dinero</h2>
<p>El ${h.a('byd-atto-3', 'BYD Atto 3 Evo')} cuesta algo más, da 313 CV y sí publica su maletero. Y si quieres un chino con el 15 % europeo de la ayuda, el ${h.a('xpeng-g6', 'Xpeng G6')} se monta en la UE.</p>` });
