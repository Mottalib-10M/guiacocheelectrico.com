import { duelo } from '../duelo';
export default duelo({ a: 'byd-dolphin-surf', b: 'leapmotor-t03', order: 9,
  nav: 'Dolphin Surf o T03', card: 'Los dos urbanos chinos más vendidos.',
  title: 'BYD Dolphin Surf vs Leapmotor T03: cuál sale mejor 2026',
  description: 'BYD Dolphin Surf vs Leapmotor T03 en España: precio sin ayudas, batería, autonomía WLTP, maletero, carga en casa y qué descuenta cada marca en su oferta 2026.',
  h1: 'BYD Dolphin Surf o Leapmotor T03: el urbano chino que sale mejor',
  intro: (h, a, b) => `En el BYD Dolphin Surf vs Leapmotor T03, el T03 cuesta ${h.eur(a.precio - b.precio)} menos sin ayudas y homologa ${h.num(b.v.wltp - a.v.wltp)} km más. El BYD responde con más maletero y un cargador doméstico más potente.`,
  resume: (h, a, b) => `El mercado ha hablado con fuerza: ${h.num(a.m.ventas!)} Dolphin Surf matriculados en España de enero a noviembre de 2026, más del triple que los ${h.num(b.m.ventas!)} T03. Sin embargo, las cifras de las versiones de entrada favorecen al menos conocido. El Leapmotor lleva ${h.num(b.v.bateria!, 1)} kWh y homologa ${h.km(b.v.wltp)}; el BYD Active, ${h.num(a.v.bateria!)} kWh y ${h.km(a.v.wltp)}. Parte de la explicación puede estar en la gama: el Dolphin Surf se vende también con una batería de 43,2 kWh, que sube a más de 300 km y cuesta más, mientras que el T03 tiene una sola. También cambia la manera de anunciar el precio. Leapmotor resta de su «desde» el Plan Auto+ y el CAE; BYD resta su promoción y el CAE, pero no la ayuda del Estado. Por eso el cartel del T03 parece imbatible y, hechas las cuentas, la distancia real se queda en ${h.eur(a.precio - b.precio)}. Los dos son de cuatro plazas, ninguno está en la Lista Blanca y los dos tendrían derecho a ${h.eur(a.a!.ayuda)}.`,
  faqs: (h, a, b) => [
    { q: '¿Cuál tiene más maletero, el Dolphin Surf o el T03?', a: `El BYD: ${h.num(a.m.maletero!)} litros frente a ${h.num(b.m.maletero!)} del Leapmotor. También es más largo, ${h.num(a.m.largo!, 2)} metros frente a ${h.num(b.m.largo!, 2)}, así que el T03 entra en huecos donde el otro no cabe. Los dos son de cuatro plazas en la versión que comparamos.` },
    { q: '¿Cuál de los dos carga más rápido en casa?', a: `El Dolphin Surf admite ${h.num(a.v.ac!)} kW en corriente alterna y el T03, ${h.num(b.v.ac!, 1)}. Solo lo notarás con una instalación trifásica: en un enchufe doméstico reforzado o en un punto monofásico de 7 kW, los dos tardan más o menos lo mismo en recuperar los mismos kilómetros.` },
    { q: '¿Llega más lejos el Dolphin Surf o el T03?', a: `Con el precio más bajo de cada marca, el Leapmotor: ${h.km(b.v.wltp)} WLTP frente a ${h.km(a.v.wltp)}, porque su batería es de ${h.num(b.v.bateria!, 1)} kWh y la del BYD, de ${h.num(a.v.bateria!)}. El Dolphin Surf Boost, con 43,2 kWh, sube a 322 km según el IDAE, pero es más caro que la versión que comparamos aquí.` },
  ],
  body: (h) => `
<h2>BYD Dolphin Surf vs Leapmotor T03: qué versión estás mirando</h2>
<p>En el T03 no hay confusión posible, porque Leapmotor solo vende una batería. En el Dolphin Surf conviene fijarse en el apellido: Active es la de 30 kWh; Boost y Comfort llevan 43,2. Las pruebas que se leen en la prensa suelen ser de las segundas, y sus 310 o 322 km no son los del coche del anuncio barato.</p>
<h2>Para quién tiene sentido cada oferta</h2>
<p>La de Leapmotor vale para unidades en stock, de modo que quizá no puedas elegir color. La de BYD baja otros 2450 euros si financias con su banco. Antes de aceptarla, pide el coste total del préstamo: a cuatro o cinco años, los intereses pueden comerse buena parte de esa rebaja.</p>
<h2>Si necesitas la quinta plaza</h2>
<p>BYD vende el Boost también con cinco asientos, según el IDAE. Si no, por algo más que un T03 tienes el ${h.a('geely-e2', 'Geely E2')}, de cinco plazas, o el ${h.a('citroen-e-c3', 'Citroën ë-C3')}, que además cobra la ayuda completa.</p>` });
