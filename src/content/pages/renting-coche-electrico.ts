import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';

const ofertas = (h: Helpers) => h.table(['Coche', 'Cuota con IVA', 'Contrato', 'Total pagado', 'Tarifa de compra'], h.P.renting.map((o) => { const m = h.M.modelo(o.modelo), p = m.tarifa ?? h.M.entrada(m).precio!; return [`${h.a(o.modelo, h.M.nombre(m))} ${o.version}`, `${h.eur(o.cuota)}/mes`, `${h.num(o.meses)} meses, ${h.num(o.km)} km al año`, h.eur(o.cuota * o.meses), h.eur(p)]; }),
  'Ofertas para particulares de coches nuevos leídas en Coches.com el 13 de diciembre de 2026, con seguro a todo riesgo, mantenimiento, asistencia e impuestos. La tarifa es la de la versión de entrada, que puede no ser la de la oferta.', ['l', 'r', 'l', 'r', 'r']);
const ej = (h: Helpers) => { const o = h.P.renting[0], m = h.M.modelo(o.modelo), precio = Math.round(m.tarifa!); return { o, m, precio, r: h.M.rentingOCompra({ cuota: o.cuota, entradaRenting: 0, meses: o.meses, precio, entrada: 0, tin: h.P.financiacion.tedrConsumo, gastosAnuales: h.P.exemple.valeurs.gastosCoche }) }; };

export default defineGuide({
  id: 'renting-coche-electrico', group: 'ayudas', order: 4, tipo: 'renting',
  sources: ['coches_renting', 'bde_consumo', 'boe_rd609', 'boe_irpf', 'boe_iva'],
  related: ['ayudas-coche-electrico', 'precio-coche-electrico', 'deduccion-irpf-coche-electrico', 'coches-electricos-baratos'],
  es: {
    slug: 'renting-coche-electrico', nav: 'Renting o compra', card: 'Cuotas reales y la cuenta que dice si salen a cuenta.',
    title: 'Renting coche eléctrico: calcula si sale mejor que comprar',
    description: 'Renting coche eléctrico para particulares en España: cuotas reales de diciembre de 2026, calculadora frente a comprar a plazos, ayudas que pierdes y autónomos.',
    h1: 'Renting de un coche eléctrico o comprarlo: haz la cuenta con tus números',
    intro: (h) => { const { o, m, r } = ej(h); return `El renting de un coche eléctrico nuevo para particulares parte de unos ${h.eur(o.cuota)} al mes. Con esa oferta, un ${h.M.nombre(m)} tendría que valer menos de ${h.eur(r.equilibrio)} dentro de ${h.num(o.meses / 12)} años para que el renting gane a comprarlo a plazos.`; },
    resume: (h) => { const { o, m, precio, r } = ej(h); return `Comparar una cuota de renting con una cuota de préstamo no sirve, porque no pagan lo mismo. El renting incluye seguro a todo riesgo, revisiones, averías e impuestos, y al final devuelves el coche. El préstamo solo paga el coche, y al final es tuyo. La forma honrada de compararlos es preguntar cuánto tendría que valer el coche el último día para que las dos opciones costaran igual. Con el ${h.M.nombre(m)} de la primera oferta, el renting suma ${h.eur(r.renting)} en ${h.num(o.meses)} meses. Comprarlo por su tarifa de ${h.eur(precio)}, con un préstamo al ${h.num(h.P.financiacion.tedrConsumo, 2)} %, la media de los créditos al consumo en octubre según el Banco de España, y ${h.eur(h.P.exemple.valeurs.gastosCoche)} al año de gastos, cuesta ${h.eur(r.compra)}. La diferencia, ${h.eur(r.equilibrio)}, es el valor de equilibrio: el ${h.M.pct(r.equilibrio / precio, h.lang)} del precio. Si crees que un eléctrico de cinco años se venderá por más, compra. Si temes que la tecnología lo deje anticuado, el renting te quita ese riesgo. Nadie sabe la cifra exacta, pero ahora sabes por cuál apostar.`; },
    faqs: (h) => [
      { q: '¿El renting de un particular tiene alguna ayuda pública?', a: `No del Plan Auto+, que para particulares exige la propiedad del coche. Tampoco la deducción estatal del IRPF, porque el coche se matricula a nombre de la empresa de renting. Son hasta ${h.eur(3000)} seguros y ${h.eur(4500)} en lista de espera a los que renuncias. Murcia es la excepción: su deducción autonómica de la Renta 2025 admite renting.` },
      { q: '¿Qué pasa si quiero dejar el renting antes de tiempo?', a: 'Se paga una penalización, que suele ser un porcentaje de las cuotas que quedan. No hay una regla legal única para todos los contratos: está en las condiciones particulares. Pídela por escrito con un ejemplo en euros para el segundo año, porque es el momento en que más gente cambia de planes.' },
      { q: '¿Cuánto se paga por cada kilómetro de más?', a: 'Depende de la empresa y del coche, y muchas ofertas no lo enseñan en el anuncio. Las que hemos leído son de 10 000 o 15 000 kilómetros al año. Si haces 18 000, contrata 18 000 desde el principio: ampliar al firmar cuesta menos que pagar el exceso al devolverlo.' },
      { q: '¿Un autónomo puede deducir el IVA del renting?', a: 'La Ley del IVA presume que un turismo se usa al 50 % para la actividad, así que esa es la parte deducible de partida. Comerciales, taxistas y autoescuelas, entre otros, parten del 100 %. Para deducir más del 50 % hay que probar el uso real. En el IRPF el criterio es más estricto: consúltalo con tu asesor.' },
    ],
    body: (h) => `
<h2>Renting de coche eléctrico: cuánto cuesta hoy</h2>
${ofertas(h)}
<p>Son cuotas sin entrada anunciada. Hay ofertas más baratas, pero muchas son solo para empresas o autónomos, o de coches usados. Cuando veas una cuota muy baja, busca cuatro datos antes de ilusionarte: entrada, kilómetros, franquicia del seguro y si el precio lleva IVA.</p>
<h2>Cuándo gana el renting</h2>
<p>Gana si cambias de coche cada pocos años, si no quieres sorpresas en el taller o si el seguro te sale caro por edad o historial, porque va incluido. También si te preocupa la batería: la devuelves con el coche. Y tiene sentido con marcas recién llegadas, de las que nadie sabe cuánto valdrán de segunda mano.</p>
<h2>Cuándo gana la compra</h2>
<p>Gana si vas a quedarte el coche ocho o diez años: las cuotas del préstamo se acaban y las del renting no. Gana si puedes usar la ${h.a('deduccion-irpf-coche-electrico', 'deducción del IRPF')}, y más aún si el precio de compra tiene una buena oferta al contado. Prueba en la calculadora con el precio rebajado en lugar de la tarifa y verás cómo baja el valor de equilibrio.</p>
<h2>La financiación de la marca, aparte</h2>
<p>Skoda, Nissan, Dacia o Volkswagen reservan su mejor precio a quien firma un préstamo con ellos. Puede salir bien si la rebaja supera a los intereses. Pide tres cifras: precio al contado, importe total a plazos y coste de cancelar antes. Con la modalidad de pago final aplazado, no olvides esa última cuota: es la que convierte una mensualidad pequeña en un coche a medio pagar.</p>
<h2>Autónomos y empresas</h2>
<p>La Línea 2 del ${h.a('plan-auto-plus', 'Plan Auto+')} sí admite renting y leasing de al menos tres años. Los fondos de autónomos están agotados y los de empresas terminan con el plazo, el 31 de diciembre de 2026. Compara siempre la cuota sin IVA si vas a deducirlo, y con IVA en la parte que no.</p>`,
  },
});
