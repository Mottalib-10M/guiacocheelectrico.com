import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';

const enLista = (h: Helpers, bateria: boolean) => h.M.MODELOS.filter((m) => m.listaBlanca && m.listaBlanca.bateria === bateria).sort(h.M.porInteres);
/** Los más buscados que NO figuran : es lo que más se pregunta. */
const fuera = (h: Helpers) => h.M.MODELOS.filter((m) => !m.listaBlanca).sort(h.M.porInteres).slice(0, 10).map((m) => h.a(m.id, h.M.nombre(m)));
const tabla = (h: Helpers) => {
  const es = h.lang === 'es';
  return h.table(es ? ['Modelo', 'Nombre en la Lista Blanca', 'Montaje UE', 'Batería europea', 'Parte europea de la ayuda'] : ['Model', 'Name on the white list', 'EU assembly', 'European battery', 'European share of the grant'],
    [...enLista(h, true), ...enLista(h, false)].map((m) => { const lb = m.listaBlanca; const parte = lb ? (lb.montaje ? h.P.autoplus.criterios.montaje : 0) + (lb.bateria ? h.P.autoplus.criterios.bateria : 0) : 0;
      return [h.a(m.id, h.M.nombre(m)), lb ? lb.nombre : (es ? 'no figura' : 'not listed'), lb?.montaje ? (es ? 'sí' : 'yes') : 'no', lb?.bateria ? (es ? 'sí' : 'yes') : 'no', `${h.M.pct(parte, h.lang)} · ${h.eur(parte * h.P.autoplus.maximos.linea1.M1)}`]; }),
    es ? `Lista Blanca del Programa Auto+, versión del ${h.date(h.P.autoplus.listaBlancaFecha)}. Importe para un turismo comprado por un particular.` : `Programa Auto+ white list, version of ${h.date(h.P.autoplus.listaBlancaFecha)}. Amount for a car bought by a private buyer.`, ['l', 'l', 'l', 'l', 'r']);
};

export default defineGuide({
  id: 'coches-electricos-europeos', group: 'ayudas', order: 2, tipo: 'lista', orden: 'interes', filtro: (m) => !!m.listaBlanca,
  sources: ['lista_blanca', 'boe_rd609', 'mintur_qa'],
  related: ['plan-auto-plus', 'renault-5', 'volvo-ex30', 'citroen-e-c3'],
  es: {
    slug: 'coches-electricos-europeos', nav: 'Fabricados en Europa', card: 'La Lista Blanca, modelo a modelo, y lo que suma a la ayuda.',
    title: 'Coches eléctricos fabricados en Europa: Lista Blanca 2026',
    description: 'Coches eléctricos fabricados en Europa según la Lista Blanca del Plan Auto+ (2 de diciembre de 2026): qué modelos suman el 15 % y el 10 % y cuánto da cada uno.',
    h1: 'Coches eléctricos fabricados en Europa: la Lista Blanca del Plan Auto+',
    intro: (h) => `En los coches eléctricos fabricados en Europa, el montaje en la UE suma el ${h.M.pct(h.P.autoplus.criterios.montaje, h.lang)} del máximo; batería europea, otro ${h.M.pct(h.P.autoplus.criterios.bateria, h.lang)}. Abajo, los ${h.num(enLista(h, true).length + enLista(h, false).length)} modelos del catálogo que figuran en la Lista Blanca.`,
    resume: (h) => `La Lista Blanca es el documento del Ministerio de Industria y Turismo que decide la parte «europea» del Plan Auto+. No la elabora el Ministerio mirando dónde se hace cada coche: la forman las declaraciones responsables que firman los fabricantes, una de montaje y terminación en una fábrica de la UE y, aparte, otra de contenido europeo en la batería. El Ministerio puede comprobarlas con requerimientos y visitas, y revocar la inclusión si no se cumplen. La versión que usamos es la del ${h.date(h.P.autoplus.listaBlancaFecha)}, un PDF de 23 páginas que el Ministerio actualiza a medida que llegan declaraciones. Para un particular, figurar en la lista con las dos declaraciones vale ${h.eur(h.P.autoplus.maximos.linea1.M1 * 0.25)}: la cuarta parte de la ayuda máxima de un turismo. Figurar solo con el montaje vale ${h.eur(h.P.autoplus.maximos.linea1.M1 * 0.15)}. No figurar no impide recibir la ayuda, pero la deja en el criterio eléctrico más el de precio. El nombre que aparece en la lista no siempre coincide con el comercial: Tesla figura como «Model Y Juniper», Renault separa los años modelo.`,
    faqs: (h) => [
      { q: '¿Dónde se consulta la Lista Blanca del Plan Auto+?', a: `En el Portal de Ayudas del Ministerio de Industria y Turismo, sección Programa Auto+, como un PDF con marca, modelo, motorización y dos columnas: montaje y terminación europeos, y contenido europeo en batería. La versión que usamos es la del ${h.date(h.P.autoplus.listaBlancaFecha)}; el Ministerio la actualiza periódicamente.` },
      { q: '¿Un coche de marca europea está siempre en la Lista Blanca?', a: 'No. Cuenta dónde se monta el modelo, no la nacionalidad de la marca, y solo si el fabricante presenta la declaración. El Dacia Spring, de una marca europea, no figura en la versión del 2 de diciembre de 2026; el Tesla Model Y, de una marca estadounidense, sí, con montaje europeo.' },
      { q: '¿Qué pasa si un modelo entra en la Lista Blanca después de mi compra?', a: 'El Real Decreto dice que la aplicación consulta la Lista Blanca al admitir la solicitud para fijar la intensidad de la ayuda. Lo que cuenta es la situación del modelo en ese momento, no en la fecha de compra. Si tu solicitud está en lista de espera, el dato puede cambiar antes de que se atienda.' },
    ],
    body: (h) => `
${tabla(h)}
<h2>Qué declara exactamente el fabricante</h2>
<p>Para el 15 %, que el montaje y la terminación final previa a la venta se hacen en al menos una instalación industrial de la UE. Para el 10 %, que al menos el ensamblaje de los conjuntos de baterías se hace en la UE; en un eléctrico puro, además, que celdas, módulos o conjunto no vienen del mayor proveedor extranjero de la UE según la Comisión Europea, y que el mercurio de la batería está muy por debajo del máximo del reglamento europeo de baterías.</p>
<h2>Coches eléctricos fabricados en Europa: dos declaraciones, una o ninguna</h2>
<p>Con las dos declaraciones hay ${h.num(enLista(h, true).length)} modelos. Solo con el montaje, sin batería europea: ${enLista(h, false).map((m) => h.a(m.id, h.M.nombre(m))).join(', ')}. Entre los más buscados que no figuran en la versión del ${h.date(h.P.autoplus.listaBlancaFecha)} están ${fuera(h).join(', ')}.</p>
<h2>Un mismo nombre, varias líneas</h2>
<p>La lista separa años modelo y variantes, y algunas marcas aparecen dos veces, una para la Península y otra para Canarias. Si tu coche no aparece con su nombre comercial, busca por la marca y pregunta al concesionario cuál es la línea que corresponde a tu unidad: es la que consultará la aplicación del Ministerio.</p>`,
  },
  en: {
    slug: 'electric-cars-made-in-europe', nav: 'Made in Europe', card: 'The white list, model by model, and what it adds to the grant.',
    title: 'Electric cars made in Europe: Spain white list 2026',
    description: 'Electric cars made in Europe according to the Spanish Plan Auto+ white list (2 December 2026): which models add the 15% and 10% shares, and what each one gets.',
    h1: 'Electric cars made in Europe: the Plan Auto+ white list',
    intro: (h) => `For electric cars made in Europe, EU assembly adds ${h.M.pct(h.P.autoplus.criterios.montaje, h.lang)} of the cap; a European battery, another ${h.M.pct(h.P.autoplus.criterios.bateria, h.lang)}. Below, the ${h.num(enLista(h, true).length + enLista(h, false).length)} catalogue models that are on the white list.`,
    resume: (h) => `The white list (Lista Blanca) is the Ministry of Industry and Tourism document that decides the “European” share of Plan Auto+. The ministry does not draw it up by checking where each car is built: it is made of sworn declarations signed by the makers, one for assembly and finishing in an EU plant and, separately, one for European battery content. The ministry can check them with information requests and site visits, and remove a model if they do not hold. We use the version of ${h.date(h.P.autoplus.listaBlancaFecha)}, a 23-page PDF the ministry updates as declarations come in. For a private buyer, being listed with both declarations is worth ${h.eur(h.P.autoplus.maximos.linea1.M1 * 0.25)}: a quarter of the maximum grant for a car. Being listed with assembly only is worth ${h.eur(h.P.autoplus.maximos.linea1.M1 * 0.15)}. Not being listed does not rule out the grant, but leaves it at the electric share plus the price share. The name on the list does not always match the trade name: Tesla appears as “Model Y Juniper”, Renault separates model years.`,
    faqs: (h) => [
      { q: 'Where can I see the Plan Auto+ white list?', a: `On the Ministry of Industry and Tourism aid portal, Programa Auto+ section, as a PDF listing brand, model, powertrain and two columns: European assembly and finishing, and European battery content. We use the version of ${h.date(h.P.autoplus.listaBlancaFecha)}; the ministry updates it periodically.` },
      { q: 'Is a car from a European brand always on the white list?', a: 'No. What counts is where the model is assembled, not the brand’s nationality, and only if the maker files the declaration. The Dacia Spring, from a European brand, is not on the version of 2 December 2026; the Tesla Model Y, from an American brand, is, with European assembly.' },
      { q: 'What if a model joins the white list after I buy?', a: 'The decree says the ministry’s system checks the white list when it admits the application, to set the grant level. What counts is the model’s status at that moment, not on the purchase date. If your application is on the waiting list, that status can change before it is dealt with.' },
    ],
    body: (h) => `
${tabla(h)}
<h2>What exactly the maker declares</h2>
<p>For the 15%: that assembly and final finishing before sale take place in at least one EU industrial plant. For the 10%: that at least the assembly of the battery packs takes place in the EU; for a fully electric car, also that cells, modules or pack do not come from the EU’s largest foreign supplier as identified by the European Commission, and that the battery’s mercury content is well below the maximum in the EU battery regulation.</p>
<h2>Electric cars made in Europe: both declarations, one or none</h2>
<p>${h.num(enLista(h, true).length)} models have both declarations. With assembly only, no European battery: ${enLista(h, false).map((m) => h.a(m.id, h.M.nombre(m))).join(', ')}. Among the most searched cars missing from the version of ${h.date(h.P.autoplus.listaBlancaFecha)} are ${fuera(h).join(', ')}.</p>
<h2>One name, several lines</h2>
<p>The list separates model years and variants, and some brands appear twice, once for mainland Spain and once for the Canary Islands. If your car does not appear under its trade name, search by brand and ask the dealer which line matches your car: that is the one the ministry’s system will check.</p>`,
  },
});
