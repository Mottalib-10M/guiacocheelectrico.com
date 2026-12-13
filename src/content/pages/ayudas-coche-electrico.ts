import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';

/** Todas las ayudas con su estado a la fecha de lectura. Cada fila, con la fuente que se ha leído (`fuente` = clave de params.sources). */
const FILAS: Array<[ayuda: string, estado: string, importe: string, fuente: string]> = [
  ['Plan Auto+, particulares', 'Sin fondos: solo lista de espera', 'Hasta 4500 €', 'panel_l1'],
  ['Plan Auto+, autónomos y empresas', 'Autónomos sin fondos; empresas, hasta el 31 de diciembre de 2026 si queda dinero', 'Hasta 6000 € (microempresa) o 4500 €', 'panel_l2'],
  ['Deducción del IRPF por el coche', 'Vigente hasta el 31 de diciembre de 2026', '15 %, hasta 3000 €', 'boe_irpf'],
  ['Deducción del IRPF por el cargador', 'Vigente hasta el 31 de diciembre de 2026', '15 %, hasta 600 €', 'boe_irpf'],
  ['Impuesto de circulación', 'Permanente, si tu ayuntamiento lo aprueba', 'Hasta un 75 % menos', 'boe_haciendas'],
  ['Comunidad de Madrid, Plan Mueve', 'Abierto, pero no paga la compra de un turismo eléctrico', '2000 € por achatarrar uno sin etiqueta', 'cam_mueve'],
  ['Ciudad de Madrid, Cambia 360', 'Cerrado el 20 de mayo de 2026', '4000 €, y 1500 € más con desguace', 'cambia360'],
  ['Galicia, Renova o teu Vehículo', 'Cerrado el 30 de septiembre de 2026', '3000 €, con desguace obligatorio', 'inega'],
  ['Navarra, Tximista Auto 2027', 'Anunciado; falta la convocatoria oficial', '5000 € si se monta en Europa, 2500 € si no', 'tximista'],
  ['Castilla y León, deducción propia', 'En la Renta de 2025; confirma la de 2026', '15 %, hasta 4000 € menos la estatal', 'aeat_cyl'],
  ['Murcia, deducción propia', 'En la Renta de 2025; confirma la de 2026', 'Del 15 al 30 % según renta, hasta 7000 €', 'aeat_murcia'],
  ['Asturias, deducción propia', 'En la Renta de 2025; confirma la de 2026', '15 % de lo pagado en el año', 'aeat_asturias'],
];
const tabla = (h: Helpers) => h.table(['Ayuda', 'Estado', 'Importe', 'Fuente'], FILAS.map(([a, e, i, f]) => [a, e, i, h.src(f, 'ver')]), 'Estado leído el 13 de diciembre de 2026. La de Navarra viene de la prensa; las demás, de la web oficial.', ['l', 'l', 'l', 'l']);

export default defineGuide({
  id: 'ayudas-coche-electrico', group: 'ayudas', order: 2, tipo: 'guia',
  sources: ['boe_rd609', 'panel_l1', 'panel_l2', 'boe_irpf', 'aeat_irpf', 'boe_haciendas', 'cam_mueve', 'cambia360', 'inega', 'tximista', 'aeat_cyl', 'aeat_murcia', 'aeat_asturias', 'ivtm_madrid', 'dgt_etiqueta'],
  related: ['plan-auto-plus', 'deduccion-irpf-coche-electrico', 'coches-electricos-segunda-mano', 'renting-coche-electrico'],
  es: {
    slug: 'ayudas-coche-electrico', nav: 'Todas las ayudas', card: 'Estado, comunidades, ayuntamientos y Renta: qué sigue abierto hoy.',
    title: 'Ayudas coche eléctrico 2026: cuáles siguen abiertas hoy',
    description: 'Ayudas coche eléctrico 2026 una por una: Plan Auto+, deducción del IRPF, comunidades autónomas e impuesto de circulación, con estado, importe y enlace oficial.',
    h1: 'Ayudas para comprar un coche eléctrico: qué queda abierto en diciembre de 2026',
    intro: (h) => `De las ayudas para el coche eléctrico en 2026, la más grande está agotada: el Plan Auto+ solo admite solicitudes en lista de espera. La que sigue en pie es la deducción del IRPF, de hasta ${h.eur(3000)}, y caduca el 31 de diciembre.`,
    banda: (h) => `<p class="m-0">Empieza por lo que te toca a ti: <a href="${'/es/plan-auto-plus/'}?coche=renault-5" data-lien-outil class="font-semibold">calcula el Plan Auto+ de tu coche</a> y <a href="/es/deduccion-irpf-coche-electrico/" class="font-semibold">tu deducción en la Renta</a>.</p>${tabla(h)}`,
    resume: (h) => `En España las ayudas al coche eléctrico vienen de cuatro sitios distintos y cada uno va a su ritmo. El primero es el Estado, con el Plan Auto+: hasta ${h.eur(4500)} para un particular, según la fórmula del Real Decreto 609/2026. El dinero de 2026 se ha terminado y las solicitudes nuevas esperan turno sin garantía. El segundo es Hacienda. La Ley del IRPF deja deducir el 15 % de lo que cuesta el coche, con una base de ${h.eur(20000)} como mucho, si está matriculado a tu nombre antes de que acabe el año o si pagas a cuenta al menos el 25 %. No depende de ningún presupuesto, así que no se agota. El tercero son las comunidades autónomas, muy desiguales: Galicia cerró su plan en septiembre, Navarra ha anunciado uno nuevo y otras solo tienen una deducción propia en la Renta. El cuarto es tu ayuntamiento, que puede rebajar el impuesto de circulación hasta un 75 %. Se pueden sumar con límites: el Plan Auto+ admite otras ayudas para el mismo coche hasta el 80 % del coste, salvo que sean fondos europeos, y lo que cobres se resta de la base de la deducción.`,
    faqs: () => [
      { q: '¿Qué ayuda para un coche eléctrico puedo pedir hoy mismo?', a: 'La deducción del IRPF no se pide: se aplica en la declaración de la próxima primavera si el coche está matriculado en 2026 o has pagado a cuenta el 25 %. El Plan Auto+ se puede solicitar, pero entras en lista de espera. Y en tu ayuntamiento puedes pedir la rebaja del impuesto de circulación en cuanto tengas el permiso.' },
      { q: '¿Se pueden sumar el Plan Auto+ y una ayuda autonómica?', a: 'El artículo 3.3 del Real Decreto 609/2026 dice que sí, hasta el 80 % del coste subvencionable y siempre que la otra ayuda no salga de fondos europeos. Falta la otra mitad de la respuesta: cada comunidad decide en sus bases si admite la acumulación. Léelas antes de contar con las dos.' },
      { q: '¿Qué comunidades dan dinero por un coche eléctrico?', a: 'A 13 de diciembre de 2026 no hemos encontrado ninguna convocatoria autonómica abierta para la compra de un turismo eléctrico sin desguace. Navarra ha anunciado la de 2027, con efecto desde el 1 de noviembre. Si tu comunidad no está en la tabla, no hemos verificado sus datos: confírmalo en su sede electrónica.' },
      { q: '¿Qué cambia en las ayudas el 1 de enero de 2027?', a: 'La deducción del IRPF termina el 31 de diciembre de 2026 y su prórroga no estaba publicada en el BOE a 13 de diciembre. El Plan Auto+ sigue en vigor hasta 2030, pero necesita una convocatoria nueva cada año y la de 2027 tampoco ha salido. No hay importes oficiales para ninguno de los dos.' },
    ],
    body: (h) => `
<h2>Ayudas del Estado al coche eléctrico</h2>
<p>El ${h.a('plan-auto-plus', 'Plan Auto+')} sustituyó al MOVES III y lo tramita el Ministerio de Industria, no las comunidades. La cuantía depende del coche: si es eléctrico puro, si cuesta menos de ${h.eur(35000)} o de ${h.eur(45000)} sin IVA y si se fabrica en Europa. Con los fondos agotados, la pregunta útil es si comprarías igual sin cobrarlo. Si la respuesta es no, espera a la convocatoria siguiente.</p>
<p>La ${h.a('deduccion-irpf-coche-electrico', 'deducción del IRPF')} es menos conocida y hoy vale más, porque es segura si cumples los requisitos. Tiene dos: una por el coche y otra por el punto de recarga. No te da dinero, te baja la cuota de la Renta, de modo que quien paga poco impuesto la aprovecha poco.</p>
<h2>Comunidades autónomas</h2>
<p><strong>Comunidad de Madrid.</strong> El Plan Mueve está abierto, pero conviene leerlo bien: paga el desguace de un turismo sin etiqueta, ${h.eur(2000)} si compras otro con distintivo ECO o CERO. La compra de un eléctrico sin desguazar nada no tiene ayuda.</p>
<p><strong>Galicia.</strong> El plan de 2026 daba ${h.eur(3000)} por un coche de pocas emisiones, ${h.eur(600)} más a las familias numerosas, y exigía dar de baja uno de al menos diez años. El plazo terminó el 30 de septiembre.</p>
<p><strong>Navarra.</strong> El Gobierno foral presentó el 1 de diciembre el Tximista Auto de 2027: ${h.eur(5000)} por un turismo montado en Europa y ${h.eur(2500)} por el resto, con un tope de ${h.eur(45000)} sin impuestos y efecto desde el 1 de noviembre de 2026. Lo sabemos por la prensa. Hasta que salga en el Boletín Oficial de Navarra, está por confirmar.</p>
<p><strong>Castilla y León, Murcia y Asturias.</strong> Tienen una deducción autonómica que se suma a la estatal en la Renta. Las cifras de la tabla son las del manual de la Agencia Tributaria para 2025. En Castilla y León el coche no puede pasar de ${h.eur(40000)} con impuestos y la deducción estatal se descuenta del máximo.</p>
<p><strong>País Vasco.</strong> Sus haciendas forales tienen IRPF propio, así que la deducción estatal no se aplica tal cual. No hemos podido verificar una convocatoria de 2026 del Ente Vasco de la Energía para turismos de particulares: consulta con tu Hacienda Foral y con el EVE.</p>
<h2>Ayuntamientos: el impuesto de circulación</h2>
<p>La ley permite a cada municipio rebajar hasta un 75 % el impuesto según el motor o el combustible. Es potestativo: hay ciudades que lo aplican siempre, otras unos años y otras nunca. En la capital, la ordenanza fija ese 75 % para los coches con distintivo CERO y ECO. Suele hacer falta solicitarlo, y rara vez tiene efecto retroactivo, así que hazlo en cuanto matricules.</p>
<h2>Lo que no es una ayuda, pero ahorra</h2>
<p>Un eléctrico puro no paga impuesto de matriculación. La DGT le da el distintivo 0 emisiones, que abre las zonas de bajas emisiones y, en muchas ciudades, abarata el aparcamiento regulado; las condiciones las pone cada ayuntamiento. Y el certificado de ahorro energético que descuentan algunas marcas lo paga el sector energético, no el Estado: mira en el presupuesto si ya está restado.</p>
<h2>Cómo leer la tabla</h2>
<p>«Cerrado» quiere decir que el plazo ha terminado, aunque siga apareciendo en blogs y en anuncios. «Anunciado» significa que alguien lo ha prometido y que no hay norma publicada. Esta web es independiente: no tramitamos solicitudes ni pedimos datos. Antes de firmar un contrato contando con una ayuda, abre el enlace oficial y comprueba la fecha.</p>`,
  },
});
