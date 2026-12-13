import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import type { Modelo } from '../../lib/engine/autoplus';

/** Marcas de origen chino del catálogo, con su grupo. smart, Polestar, Volvo o MINI tienen capital o fábricas en China, pero se venden como europeas : se explica en el texto. */
const GRUPO: Record<string, string> = { BYD: 'BYD', MG: 'SAIC', Leapmotor: 'Leapmotor, con Stellantis', Geely: 'Geely', Zeekr: 'Geely', 'Lynk & Co': 'Geely', Deepal: 'Changan', Xpeng: 'Xpeng', Omoda: 'Chery', Jaecoo: 'Chery', GAC: 'GAC', Dongfeng: 'Dongfeng' };
const china = (m: Modelo) => m.marca in GRUPO;
const ms = (h: Helpers) => h.M.MODELOS.filter(china);
const barato = (h: Helpers) => h.M.lista({ orden: 'precio' }).find((r) => china(r.m))!;
const enLista = (h: Helpers) => ms(h).filter((m) => m.listaBlanca);
const lejos = (h: Helpers) => [...ms(h)].sort((a, b) => h.M.entrada(b).wltp - h.M.entrada(a).wltp)[0];
const ventas = (h: Helpers) => [...ms(h)].filter((m) => m.ventas).sort((a, b) => b.ventas! - a.ventas!);
const marcas = (h: Helpers) => h.table(['Marca', 'Grupo', 'Modelos eléctricos', 'Desde', 'En la Lista Blanca'], Object.keys(GRUPO).map((k) => { const x = ms(h).filter((m) => m.marca === k); const b = [...x].sort((p, q) => (h.M.entrada(p).precio ?? 1e9) - (h.M.entrada(q).precio ?? 1e9))[0]; const l = x.filter((m) => m.listaBlanca); return [k, GRUPO[k], h.num(x.length), `${h.eur(h.M.entrada(b).precio!)} (${h.M.tipoCorto(b, h.lang)})`, l.length ? l.map((m) => m.modelo).join(', ') : 'Ninguno']; }),
  'Precio más bajo publicado de cada marca, con IVA y sin ayudas. Entre paréntesis, si es oferta o tarifa.', ['l', 'l', 'r', 'r', 'l']);

export default defineGuide({
  id: 'coches-electricos-chinos', group: 'elegir', order: 5, tipo: 'lista', orden: 'interes', filtro: china,
  sources: ['idae', 'ventas', 'km77_nov', 'ue_derechos', 'lista_blanca', 'boe_rd609'],
  related: ['byd-coches-electricos', 'mg-coches-electricos', 'byd-atto-2-vs-leapmotor-b10', 'deepal-s05-vs-geely-e5'],
  es: {
    slug: 'coches-electricos-chinos', nav: 'Chinos', card: 'Doce marcas, quién está detrás y qué ayuda pierden.',
    title: 'Coches eléctricos chinos en España 2026: marcas y precios',
    description: 'Coches eléctricos chinos en España 2026: doce marcas con sus modelos, precio, autonomía y grupo, cuáles se montan en Europa, qué ayuda pierden y qué preguntar.',
    h1: 'Coches eléctricos chinos: qué marcas hay, quién las respalda y cuánto cuestan',
    intro: (h) => `De los coches eléctricos chinos que se venden en España, comparamos ${h.num(ms(h).length)} modelos de ${h.num(Object.keys(GRUPO).length)} marcas. El más barato es el <strong>${h.M.nombre(barato(h).m)}</strong>, desde ${h.eur(barato(h).v.precio)} (${h.M.tipoCorto(barato(h).m, h.lang)}), y el que más se matricula, el ${h.M.nombre(ventas(h)[0])}.`,
    resume: (h) => `Las marcas chinas han dejado de ser una curiosidad. En noviembre de 2026, siete de ellas sumaron el 18,1 % de los turismos matriculados en España, casi el doble que un año antes, según los datos de ANFAC que publica km77. Esa cifra incluye gasolina e híbridos; en eléctricos, los tres más vendidos de origen chino son el ${ventas(h).slice(0, 3).map((m) => `${h.M.nombre(m)} (${h.num(m.ventas!)})`).join(', el ')}, con matriculaciones de enero a noviembre. El atractivo es fácil de explicar: más batería y más equipamiento por el mismo dinero. Las dudas también. Detrás de cada nombre hay un grupo, y saber cuál ayuda a juzgar cuánto va a durar aquí: MG es de SAIC, Deepal de Changan, Omoda y Jaecoo de Chery, y Geely tiene además Zeekr, Lynk & Co y Volvo. La mayoría llega en barco y paga un arancel adicional europeo, que ya está en el precio que ves. Y casi ninguno figura en la Lista Blanca del Ministerio, lo que deja la ayuda del Plan Auto+ en el 75 % del máximo. Las excepciones son ${enLista(h).map((m) => h.M.nombre(m)).join(', ')}.`,
    faqs: (h) => [
      { q: '¿Qué coches eléctricos chinos tienen la ayuda europea?', a: `Los que se montan en la Unión Europea y están en la Lista Blanca del ${h.date(h.P.autoplus.listaBlancaFecha)}: ${enLista(h).map((m) => h.M.nombre(m)).join(', ')}. Suman al menos un 15 % más que el resto. BYD, Leapmotor, MG y Geely no tienen ningún modelo en esa lista, aunque varios han anunciado fábricas en Europa.` },
      { q: '¿Pagan arancel los coches eléctricos chinos?', a: 'Sí, desde octubre de 2024 y durante cinco años. Se añade al arancel normal: 17 % los de BYD, 18,8 % los de Geely, 35,3 % los de SAIC, que es el grupo de MG, y 20,7 % el resto de fabricantes que cooperaron en la investigación. Lo paga el importador, así que el precio de la web ya lo incluye.' },
      { q: '¿Cuál es el coche eléctrico chino con más autonomía?', a: `En la versión de entrada, el ${h.M.nombre(lejos(h))}, con ${h.M.kmVersion(h.M.entrada(lejos(h)), h.lang)} WLTP. Por debajo de ${h.eur(35000)}, el Deepal S05 homologa 485 km y el Leapmotor B05, 401. Compara siempre la autonomía de la versión que te ofrecen, porque los anuncios citan a menudo la de la más cara.` },
      { q: '¿Hay taller para un coche chino en mi ciudad?', a: 'Depende de la marca. Leapmotor usa la red de Stellantis y MG lleva años abriendo concesionarios. Las recién llegadas tienen menos puntos. Antes de firmar, llama al taller más cercano como si ya tuvieras el coche y pregunta por la próxima cita y por el plazo de un recambio de carrocería.' },
    ],
    body: (h) => `
<h2>Marcas de coches eléctricos chinos en España</h2>
${marcas(h)}
<h2>Chino de marca, chino de fábrica</h2>
<p>No es lo mismo. Hay marcas europeas que venden aquí coches hechos en China: el ${h.a('cupra-tavascan', 'CUPRA Tavascan')} es el ejemplo que cita la propia Unión Europea en sus reglamentos. Y hay marcas chinas que ya montan en Europa, como los Xpeng y los GAC de la Lista Blanca. Si te importa el origen, por la ayuda o por principio, no mires el logotipo: mira si el modelo está en ${h.a('coches-electricos-europeos', 'la lista de los fabricados en la UE')}.</p>
<h2>Qué se gana</h2>
<p>Por ${h.eur(25000)} o ${h.eur(33000)} los chinos suelen dar más coche. Un ${h.a('leapmotor-b05', 'Leapmotor B05')} de 4,43 metros y 401 km tiene una tarifa inferior a la de un Renault 5. Un ${h.a('deepal-s05', 'Deepal S05')} ofrece 272 CV al precio de un SUV europeo de entrada. La presión se nota también en el resto: varias marcas tradicionales han bajado sus ofertas.</p>
<h2>Qué se arriesga</h2>
<p>El valor de reventa es la gran incógnita, porque muchos modelos no tienen todavía mercado de segunda mano. También la continuidad: no todas las marcas que han llegado se quedarán. Pide la garantía por escrito, con el nombre de la empresa que responde en España, y confirma que las actualizaciones del sistema están incluidas. Si prefieres que ese riesgo sea de otro, compara con ${h.a('renting-coche-electrico', 'un renting')}.</p>
<h2>Por dónde empezar</h2>
<p>Si buscas un urbano, ${h.a('geely-e2-vs-byd-dolphin-surf', 'Geely E2 o BYD Dolphin Surf')}. Para un compacto, ${h.a('leapmotor-b05-vs-byd-dolphin', 'Leapmotor B05 o BYD Dolphin')}. Para un SUV familiar, ${h.a('byd-atto-2-vs-leapmotor-b10', 'BYD Atto 2 o Leapmotor B10')} y ${h.a('deepal-s05-vs-geely-e5', 'Deepal S05 o Geely E5')}. Y la gama más amplia es la de ${h.a('byd-coches-electricos', 'BYD')}.</p>`,
  },
});
