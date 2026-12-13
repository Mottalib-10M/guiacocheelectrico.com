import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';

/** Todas las ayudas con su estado a la fecha de lectura. Cada fila, con la fuente que se ha leído (`fuente` = clave de params.sources). */
type Grupo = 'Abierta' | 'Sin dinero' | 'Anunciada' | 'Por confirmar' | 'Cerrada';
const FILAS: Array<[ayuda: string, grupo: Grupo, estado: string, importe: string, fuente: string]> = [
  ['Renta: deducción por el coche', 'Abierta', 'el coche, matriculado a tu nombre antes del 31 de diciembre de 2026', '15 % del precio, hasta 3000 €', 'boe_irpf'],
  ['Renta: deducción por el cargador', 'Abierta', 'instalado y pagado antes del 31 de diciembre de 2026', '15 % de lo pagado, hasta 600 €', 'boe_irpf'],
  ['Impuesto de circulación', 'Abierta', 'si tu ayuntamiento lo aprueba; pregunta en el tuyo', 'Hasta un 75 % menos', 'boe_haciendas'],
  ['Plan Auto+, particulares', 'Sin dinero', 'solo lista de espera', 'Hasta 4500 €', 'panel_l1'],
  ['Plan Auto+, autónomos y empresas', 'Sin dinero', 'para autónomos; las empresas, hasta el 31 de diciembre si queda', 'Hasta 6000 € (microempresa) o 4500 €', 'panel_l2'],
  ['Asturias', 'Por confirmar', 'deducción propia de la Renta de 2025', '15 % de lo pagado en el año', 'aeat_asturias'],
  ['Castilla y León', 'Por confirmar', 'deducción propia de la Renta de 2025', '15 %, hasta 1000 € más que la estatal', 'aeat_cyl'],
  ['Galicia, Renova o teu Vehículo', 'Cerrada', 'el 30 de septiembre de 2026', '3000 €, con desguace obligatorio', 'inega'],
  ['Madrid ciudad, Cambia 360', 'Cerrada', 'el 20 de mayo de 2026', '4000 €, y 1500 € más con desguace', 'cambia360'],
  ['Madrid comunidad, Plan Mueve', 'Abierta', 'pero solo paga el desguace de un coche sin etiqueta', '2000 € si compras otro ECO o CERO', 'cam_mueve'],
  ['Murcia', 'Por confirmar', 'deducción propia de la Renta de 2025', 'Del 15 al 30 % según renta, hasta 7000 €', 'aeat_murcia'],
  ['Navarra, Tximista Auto 2027', 'Anunciada', 'falta la convocatoria oficial', '5000 € si se monta en Europa, 2500 € si no', 'tximista'],
];
const COLOR: Record<Grupo, string> = { Abierta: '#14532d', 'Sin dinero': '#8b1418', Anunciada: '#1e3a8a', 'Por confirmar': '#78350f', Cerrada: '#334155' };
const tabla = (h: Helpers) => h.table(['Ayuda', 'Situación', 'Importe', 'Web oficial'], FILAS.map(([a, g, e, i, f]) => [a, `<strong style="color:${COLOR[g]}">${g}</strong>: ${e}`, i, h.src(f, 'abrir')]), 'Comprobado el 13 de diciembre de 2026. Primero las del Estado y tu ayuntamiento; después, las comunidades. Si la tuya no está, no hemos encontrado una ayuda propia verificada: confírmalo en su web. La de Navarra viene de la prensa.', ['l', 'l', 'l', 'l']);

export default defineGuide({
  id: 'ayudas-coche-electrico', group: 'ayudas', order: 2, tipo: 'guia',
  sources: ['boe_rd609', 'panel_l1', 'panel_l2', 'boe_irpf', 'aeat_irpf', 'boe_haciendas', 'cam_mueve', 'cambia360', 'inega', 'tximista', 'aeat_cyl', 'aeat_murcia', 'aeat_asturias', 'ivtm_madrid', 'dgt_etiqueta'],
  related: ['plan-auto-plus', 'deduccion-irpf-coche-electrico', 'coches-electricos-segunda-mano', 'renting-coche-electrico'],
  es: {
    slug: 'ayudas-coche-electrico', nav: 'Todas las ayudas', card: 'Estado, comunidades, ayuntamientos y Renta: qué sigue abierto hoy.',
    title: 'Ayudas coche eléctrico 2026: cuáles siguen abiertas hoy',
    description: 'Ayudas coche eléctrico 2026 una por una: Plan Auto+, deducción del IRPF, comunidades autónomas e impuesto de circulación, con estado, importe y enlace oficial.',
    h1: 'Ayudas para comprar un coche eléctrico: qué queda abierto en diciembre de 2026',
    intro: (h) => `De las ayudas para el coche eléctrico en 2026, la más grande, el Plan Auto+, está agotada. Sigue en pie la deducción en la Renta (IRPF): el 15 % del precio, hasta ${h.eur(3000)}. El coche tiene que estar matriculado antes del 31 de diciembre: pregunta al concesionario si llega.`,
    banda: (h) => `<p class="m-0">Empieza por la que sigue abierta: <a href="/es/deduccion-irpf-coche-electrico/?coche=renault-5" data-lien-outil class="font-semibold">calcula tu deducción en la Renta</a>. Después, <a href="/es/plan-auto-plus/" class="font-semibold">mira qué te tocaría del Plan Auto+</a> si vuelve a haber dinero.</p>${tabla(h)}`,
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
<p>La ${h.a('deduccion-irpf-coche-electrico', 'deducción del IRPF')} es menos conocida y hoy vale más, porque es segura si cumples los requisitos. Tiene dos: una por el coche y otra por el punto de recarga. No es un ingreso: pagas el coche entero y, al hacer la declaración de la primavera de 2027, pagas menos impuesto, de modo que quien paga poco impuesto la aprovecha poco.</p>
<h2>Comunidades autónomas</h2>
<p><strong>Comunidad de Madrid.</strong> El Plan Mueve está abierto, pero conviene leerlo bien: paga el desguace de un turismo sin etiqueta, ${h.eur(2000)} si compras otro con distintivo ECO o CERO. La compra de un eléctrico sin desguazar nada no tiene ayuda.</p>
<p><strong>Galicia.</strong> El plan de 2026 daba ${h.eur(3000)} por un coche de pocas emisiones, ${h.eur(600)} más a las familias numerosas, y exigía dar de baja uno de al menos diez años. El plazo terminó el 30 de septiembre.</p>
<p><strong>Navarra.</strong> El Gobierno foral presentó el 1 de diciembre el Tximista Auto de 2027: ${h.eur(5000)} por un turismo montado en Europa y ${h.eur(2500)} por el resto, con un tope de ${h.eur(45000)} sin impuestos y efecto desde el 1 de noviembre de 2026. Lo sabemos por la prensa. Hasta que salga en el Boletín Oficial de Navarra, está por confirmar.</p>
<p><strong>Castilla y León, Murcia y Asturias.</strong> Tienen una deducción autonómica que se suma a la estatal en la Renta. Las cifras de la tabla son las del manual de la Agencia Tributaria para 2025. En Castilla y León el 15 % tiene un tope de ${h.eur(4000)}, al que se le quita lo que ya te deduzca el Estado: con un coche de ${h.eur(30000)} serían ${h.eur(3000)} del Estado y ${h.eur(1000)} de la comunidad. El coche no puede pasar de ${h.eur(40000)} con impuestos. Para saber si sigue en 2026, pregunta a tu comunidad o espera al manual de la Renta de la próxima primavera.</p>
<p><strong>País Vasco.</strong> Sus haciendas forales tienen IRPF propio, así que la deducción estatal no se aplica tal cual. No hemos podido verificar una convocatoria de 2026 del Ente Vasco de la Energía para turismos de particulares: consulta con tu Hacienda Foral y con el EVE.</p>
<h2>Ayuntamientos: el impuesto de circulación</h2>
<p>La ley permite a cada municipio rebajar hasta un 75 % el impuesto según el motor o el combustible. Es potestativo: hay ciudades que lo aplican siempre, otras unos años y otras nunca. En la capital, la ordenanza fija ese 75 % para los coches con distintivo CERO y ECO. Suele hacer falta solicitarlo, y rara vez tiene efecto retroactivo, así que hazlo en cuanto matricules.</p>
<h2>Lo que no es una ayuda, pero ahorra</h2>
<p>Un eléctrico puro no paga impuesto de matriculación. La DGT le da el distintivo 0 emisiones, que abre las zonas de bajas emisiones y, en muchas ciudades, abarata el aparcamiento regulado; las condiciones las pone cada ayuntamiento. Y el certificado de ahorro energético que descuentan algunas marcas lo paga el sector energético, no el Estado: mira en el presupuesto si ya está restado.</p>
<h2>Cómo leer la tabla</h2>
<p>«Abierta»: puedes contar con ella si cumples. «Sin dinero»: puedes apuntarte, pero no cuentes con cobrar. «Por confirmar»: existía en la última Renta y no hemos visto publicada la de este año. «Anunciada»: alguien la ha prometido y no hay norma. «Cerrada»: el plazo ha terminado, aunque siga saliendo en blogs y anuncios. Esta web es independiente: no tramitamos solicitudes ni pedimos datos. Antes de firmar un contrato contando con una ayuda, abre el enlace oficial y comprueba la fecha.</p>`,
  },
});
