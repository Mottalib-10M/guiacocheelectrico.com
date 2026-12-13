import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';

const par = (h: Helpers) => { const a = h.M.modelo('dacia-spring'), b = h.M.modelo('leapmotor-t03'); const va = h.M.entrada(a), vb = h.M.entrada(b); return { a, b, va, vb, ra: h.M.ayudaVersion(a, va), rb: h.M.ayudaVersion(b, vb) }; };

export default defineGuide({
  id: 'dacia-spring-vs-leapmotor-t03', group: 'comparar', order: 3, tipo: 'duelo', duelo: ['dacia-spring', 'leapmotor-t03'],
  sources: ['idae', 'dacia_spring', 'leapmotor_t03', 'boe_rd609', 'lista_blanca'],
  related: ['dacia-spring', 'leapmotor-t03', 'coches-electricos-baratos', 'coches-electricos-pequenos'],
  es: {
    slug: 'dacia-spring-vs-leapmotor-t03', nav: 'Comparar Spring y T03', card: 'Dos de los urbanos más buscados, cara a cara.',
    title: 'Dacia Spring vs Leapmotor T03: precio, autonomía y ayuda',
    description: 'Dacia Spring vs Leapmotor T03 en España: precio sin ayudas de cada marca, batería, autonomía WLTP, carga rápida, maletero y la ayuda del Plan Auto+ de los dos.',
    h1: 'Dacia Spring o Leapmotor T03: cuál sale mejor en España',
    intro: (h) => { const { va, vb, ra, rb } = par(h); return `En el duelo Dacia Spring vs Leapmotor T03, sin ayudas, la tarifa del Spring es de ${h.eur(va.precio!)} y la oferta de marca del T03, de ${h.eur(vb.precio!)}; los dos cobrarían ${h.eur(ra.ayuda === rb.ayuda ? ra.ayuda : Math.max(ra.ayuda, rb.ayuda))} del Plan Auto+.`; },
    resume: (h) => { const { va, vb } = par(h); return `Son dos de los urbanos eléctricos más buscados en España según el Planificador de palabras clave de Google, y a primera vista se parecen: cuatro metros escasos, batería pequeña y precios de anuncio por debajo de 15 000 euros. Los dos anuncios restan ya la ayuda del Plan Auto+ y un certificado de ahorro energético, pero con condiciones distintas: el de Dacia exige financiar con su financiera; el de Leapmotor vale para unidades en stock hasta el 30 de diciembre. Deshaciendo esas cuentas quedan dos cifras de distinto tipo, una tarifa en Dacia y una oferta en Leapmotor, que no se deben restar: la tarifa del T03 Look, según motor.es, es de ${h.eur(19774)}, muy cerca del Spring. Donde el T03 sí se separa es en la técnica: lleva más batería (${h.num(vb.bateria!, 1)} kWh frente a ${h.num(va.bateria!, 1)}), más autonomía WLTP (${h.km(vb.wltp)} frente a ${h.km(va.wltp)}) y algo más de carga rápida. El Spring es algo más largo y tiene más maletero. En ayuda empatan: ninguno figura en la Lista Blanca y los dos están muy por debajo de 35 000 euros sin IVA, así que un particular recibiría el 75 % de la fórmula en ambos casos.`; },
    faqs: (h) => [
      { q: '¿Qué tiene más autonomía, el Dacia Spring o el Leapmotor T03?', a: (() => { const { va, vb } = par(h); return `El Leapmotor T03: ${h.km(vb.wltp)} en ciclo WLTP combinado con ${h.num(vb.bateria!, 1)} kWh, frente a ${h.km(va.wltp)} del Spring con ${h.num(va.bateria!, 1)} kWh, según la web de cada marca. Ojo con la cifra de 395 km del T03: es de ciclo urbano.`; })() },
      { q: '¿Por qué el Spring y el T03 reciben la misma ayuda?', a: 'Porque cumplen lo mismo en la fórmula del Real Decreto 609/2026: son eléctricos puros (50 %), cuestan menos de 35 000 euros sin IVA (25 %) y no figuran en la Lista Blanca, así que no suman la parte europea. El 75 % de 4500 euros son 3375 euros para un particular.' },
      { q: '¿Cuál de los dos tiene el precio más fácil de conseguir?', a: 'Depende de tu caso. El precio más bajo del Spring exige financiar con la financiera de Dacia; el del T03 vale para unidades en stock y hasta el 30 de diciembre de 2026. Y en los dos el anuncio ya cuenta con el Plan Auto+, que para un particular está hoy en lista de espera.' },
    ],
    body: (h) => `
<h2>Dacia Spring vs Leapmotor T03 para ciudad</h2>
<p>En el día a día urbano los dos sobran: con ${h.num(h.P.exemple.valeurs.kmDia)} km al día, el Spring aguanta ${h.num(Math.floor(par(h).va.wltp / h.P.exemple.valeurs.kmDia))} días entre cargas sobre el papel y el T03, ${h.num(Math.floor(par(h).vb.wltp / h.P.exemple.valeurs.kmDia))}. Pesa más dónde vas a cargar: los dos cargan en casa en corriente alterna, a 7 kW el Spring y a 6,6 kW el T03 según sus marcas.</p>
<h2>Para salir a carretera</h2>
<p>Aquí gana el T03, por batería y por carga rápida de 45 kW; el cargador de 40 kW del Spring es opcional según Dacia, y sin él no hay carga rápida. Ninguno de los dos está pensado para viajes largos frecuentes: para eso mira ${h.a('autonomia-coches-electricos', 'la autonomía de los coches eléctricos')}.</p>
<h2>Lo que no está en la tabla</h2>
<p>Los dos son coches de cuatro plazas, según la base de datos del IDAE. Las dos marcas presentan precios que ya cuentan con una ayuda en lista de espera: pide en los dos casos el presupuesto con la ayuda separada.</p>`,
  },
});
