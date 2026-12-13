import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import { conPrecio } from '../../lib/engine/autoplus';

const TIPO: Record<string, { es: string; en: string }> = {
  tarifa: { es: 'tarifa sin promociones', en: 'list price, no promotions' },
  oferta: { es: 'oferta de la marca, ayudas sumadas', en: 'brand offer, grants added back' },
  contado: { es: 'al contado, con la promoción de la marca', en: 'cash price, brand promotion included' },
  catalogo: { es: 'tarifa sin descuentos, catálogo de motor.es', en: 'undiscounted list price, motor.es catalogue' },
  anunciado: { es: 'tal cual, la marca no lo explica', en: 'as advertised, not explained' },
};
const tabla = (h: Helpers) => {
  const es = h.lang === 'es';
  return h.table(es ? ['Modelo', 'Precio sin ayudas', 'Qué precio es', 'Sin IVA', 'Leído el'] : ['Model', 'Price before grants', 'Which price', 'Before VAT', 'Read on'],
    h.M.lista({ orden: 'precio', todos: true }).map((r) => [h.a(r.m.id, h.M.nombre(r.m)), r.sinPrecio ? (es ? 'no publicado' : 'not published') : h.eur(r.v.precio), r.m.financiado ? (es ? 'solo con financiación' : 'with finance only') : r.m.tipoPrecio ? TIPO[r.m.tipoPrecio][h.lang] : '–', r.sinPrecio ? '–' : h.eur(h.M.sinIva(r.v.precio)), h.date(r.m.leido)]),
    es ? 'Versión más barata con precio publicado de cada modelo, con IVA, según la web española de la marca o motor.es. Al final, los que solo valen financiando.' : 'Cheapest version with a published price for each model, VAT included, according to the brand’s Spanish website or motor.es. At the end, those only valid with finance.', ['l', 'r', 'l', 'r', 'r']);
};

export default defineGuide({
  id: 'precio-coche-electrico', group: 'elegir', order: 5, tipo: 'lista', orden: 'precio', filtro: conPrecio,
  sources: ['dacia_spring', 'leapmotor_t03', 'byd_dolphin_surf', 'renault_5', 'renault_4', 'citroen_ec3', 'volvo_ex30', 'kia_ev3', 'hyundai_inster', 'boe_rd609', 'boe_ley38'],
  related: ['coches-electricos-baratos', 'plan-auto-plus', 'suv-electricos', 'coches-electricos-segunda-mano'],
  es: {
    slug: 'precio-coche-electrico', nav: 'Precios', card: 'El precio de cada modelo y qué esconde su letra pequeña.',
    title: 'Precio coche eléctrico en España 2026: modelo a modelo',
    description: 'Precio del coche eléctrico en España 2026, modelo a modelo: lo que anuncia cada marca, qué resta su letra pequeña, el precio sin IVA y la fecha de lectura.',
    h1: 'Precio de un coche eléctrico en España, modelo a modelo',
    intro: (h) => { const r = h.M.lista({ orden: 'precio' }); return `El precio de un coche eléctrico en España va de ${h.eur(r[0].v.precio)} a ${h.eur(r[r.length - 1].v.precio)} sin ayudas en las versiones de entrada que comparamos. Abajo, todos los que tienen precio publicado, del más barato al más caro.`; },
    resume: (h) => `Preguntar cuánto cuesta un coche eléctrico en España en diciembre de 2026 tiene una respuesta incómoda: depende de qué precio mires. Las marcas publican a la vez una tarifa, un precio con su promoción, un precio si financias con su banco y un precio que ya resta el Plan Auto+ y el certificado de ahorro energético, aunque la ayuda del Estado esté agotada para los particulares según la prensa. Para esta página hemos leído la web española de cada marca el 12 y el 13 de diciembre de 2026 y hemos elegido, para cada modelo, el precio más comparable que daba: la tarifa sin promociones cuando la publica; si no, la oferta con las ayudas sumadas de vuelta o el precio al contado de su ejemplo de financiación. La columna «qué precio es» dice cuál. Para Tesla, Opel, Audi, Volkswagen y otras que no publican uno al contado, ponemos la tarifa sin descuentos del catálogo de motor.es, leída el 13 de diciembre de 2026. Y cuando la marca solo rebaja a quien financia, lo decimos y el modelo va al final de la tabla. Junto a cada precio damos el importe sin IVA, que es el que cuenta para los umbrales de 35.000 y 45.000 euros del Real Decreto 609/2026.`,
    faqs: (h) => [
      { q: '¿Cuánto cuesta un coche eléctrico en España en 2026?', a: (() => { const r = h.M.lista({ orden: 'precio' }); return `Entre los modelos que comparamos, de ${h.eur(r[0].v.precio)} a ${h.eur(r[r.length - 1].v.precio)} en su versión más barata, con IVA y sin ayudas, según la web de cada marca o motor.es. Las cifras más bajas que se ven en anuncios ya restan ayudas, certificados o promociones ligadas a financiar.`; })() },
      { q: '¿Por qué hay tanta diferencia entre el precio anunciado y el de la tarifa?', a: 'Porque el anunciado suele restar varias cosas a la vez: la promoción de la marca, una bonificación por financiar con su banco, el certificado de ahorro energético y, a veces, el Plan Auto+. La nota al pie de cada web lo explica; en nuestras fichas la resumimos con sus cifras.' },
      { q: '¿El precio de un coche eléctrico incluye el impuesto de matriculación?', a: 'Un coche eléctrico puro, con un solo motor que no es de combustión, tributa al 0 % en el impuesto de matriculación según el artículo 70 de la Ley 38/1992; el impuesto del precio es el IVA. Algunas marcas, como BYD, advierten que su precio no incluye los gastos de matriculación ni de transporte, que se pagan aparte.' },
    ],
    body: (h) => `
${tabla(h)}
<h2>Tarifa, oferta y precio con ayudas</h2>
<p>La <strong>tarifa</strong> es el precio recomendado sin promociones. La <strong>oferta</strong> resta la promoción de la marca y a menudo exige financiar con su banco o comprar una unidad en stock. El <strong>precio al contado</strong> sale del ejemplo de financiación que la ley obliga a publicar: lleva la promoción de la marca, pero no el descuento por financiar. El <strong>precio con ayudas</strong> resta además el Plan Auto+ o el certificado de ahorro energético. En las fichas y en esta tabla nunca restamos el Plan Auto+: lo calculamos aparte, porque depende de que haya fondos.</p>
<h2>Del precio del coche eléctrico con IVA a la base de la ayuda en España</h2>
<p>El Real Decreto 609/2026 mide los umbrales sin impuestos. Con un 21 % de IVA, los 35.000 euros que separan el tramo del 25 % del de 15 % son unos ${h.eur(h.M.conIva(35000))} con IVA, y el tope de 45.000 euros, unos ${h.eur(h.M.conIva(45000))}. Las opciones y los extras cuentan, los descuentos comerciales restan. Para tu caso, usa ${h.a('plan-auto-plus', 'la calculadora del Plan Auto+')}.</p>
<h2>Cuándo volvemos a leer los precios</h2>
<p>Las ofertas de diciembre de 2026 caducan entre el 30 y el 31 de diciembre según las notas de las marcas. Volveremos a leer cada web a principios de enero de 2027 y cambiaremos la fecha de lectura de cada modelo cuando lo hagamos.</p>`,
  },
  en: {
    slug: 'electric-car-prices', nav: 'Prices', card: 'Each model’s price and what its small print hides.',
    title: 'Electric car prices in Spain 2026: model by model, sourced',
    description: 'Electric car prices in Spain 2026, model by model: what each brand advertises, what its small print takes off, the price before VAT and the date we read it.',
    h1: 'Electric car prices in Spain, model by model',
    intro: (h) => { const r = h.M.lista({ orden: 'precio' }); return `Electric car prices in Spain run from ${h.eur(r[0].v.precio)} to ${h.eur(r[r.length - 1].v.precio)} before grants for the entry versions we compare. Below, every one with a published price, cheapest first.`; },
    resume: (h) => `Asking what an electric car costs in Spain in December 2026 has an awkward answer: it depends on which price you look at. Brands publish, all at once, a list price, a price with their promotion, a price if you finance with their bank and a price that already deducts Plan Auto+ and the energy-saving certificate, even though the State grant is used up for private buyers according to the press. For this page we read each brand’s Spanish website on 12 and 13 December 2026 and chose, for each model, the most comparable price it gave: the list price without promotions when published; failing that, the offer with the grants added back or the cash price in its finance example. The “which price” column says which. For Tesla, Opel, Audi, Volkswagen and others that publish no cash price, we use the undiscounted list price from the motor.es catalogue, read on 13 December 2026. And when a brand only discounts for buyers who use its finance, we say so and the model goes to the end of the table. Next to each price we give the figure before VAT, which is what counts for Royal Decree 609/2026’s €35,000 and €45,000 thresholds.`,
    faqs: (h) => [
      { q: 'How much does an electric car cost in Spain in 2026?', a: (() => { const r = h.M.lista({ orden: 'precio' }); return `Among the models we compare, from ${h.eur(r[0].v.precio)} to ${h.eur(r[r.length - 1].v.precio)} for the cheapest version, VAT included and before grants, according to each brand’s website. The lowest figures in adverts already deduct grants, certificates or finance-linked promotions, so they cannot be compared directly.`; })() },
      { q: 'Why is the advertised price so far from the list price?', a: 'Because the advertised price usually takes off several things at once: the brand’s promotion, a bonus for financing with its bank, the energy-saving certificate and sometimes Plan Auto+. The footnote on each website explains it; on our model pages we sum it up with its figures.' },
      { q: 'Does an electric car price include registration tax?', a: 'A fully electric car, with a single motor that is not a combustion engine, pays 0% registration tax under Article 70 of Law 38/1992; the tax in the price is VAT. Some brands, such as BYD, warn that their price excludes registration and delivery costs, paid separately.' },
    ],
    body: (h) => `
${tabla(h)}
<h2>Electric car prices in Spain: list price, offer and price with grants</h2>
<p>The <strong>list price</strong> is the recommended price without promotions. The <strong>offer</strong> takes off the brand’s promotion and often requires financing with its bank or buying a stock car. The <strong>cash price</strong> comes from the finance example brands have to publish: it includes the brand’s promotion but not the discount for financing. The <strong>price with grants</strong> also deducts Plan Auto+ or the energy-saving certificate. On the model pages and in this table we never deduct Plan Auto+: we work it out separately, because it depends on funds being left.</p>
<h2>From the VAT-inclusive price to the grant basis</h2>
<p>Royal Decree 609/2026 measures thresholds before tax. With 21% VAT, the €35,000 line between the 25% and the 15% band is about ${h.eur(h.M.conIva(35000))} with VAT, and the €45,000 cap about ${h.eur(h.M.conIva(45000))}. Options and extras count, trade discounts come off. For your own case, use ${h.a('plan-auto-plus', 'the Plan Auto+ calculator')}.</p>
<h2>When we read the prices again</h2>
<p>The December 2026 offers expire on 30 or 31 December according to the brands’ notes. We will read each website again in early January 2027 and change each model’s read date when we do.</p>`,
  },
});
