import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';

const casos = (h: Helpers) => h.table(['Coche', 'Precio que usamos', 'Sin cobrar ayuda', 'Si cobras el Plan Auto+'], ['renault-twingo', 'leapmotor-t03', 'citroen-e-c3', 'renault-5', 'kia-ev3', 'tesla-model-3', 'mercedes-glc'].map((id) => { const m = h.M.modelo(id), p = h.M.entrada(m).precio!, a = h.M.ayudaEntrada(m)!; return [h.a(id, h.M.nombre(m)), h.eur(p), h.eur(h.M.deduccionCoche(p)), h.eur(h.M.deduccionCoche(p, a.ayuda))]; }),
  'Deducción por el coche en cada caso, con el precio de la versión de entrada y sin gastos de matriculación. Cálculo propio con la Ley 35/2006.', ['l', 'r', 'r', 'r']);

export default defineGuide({
  id: 'deduccion-irpf-coche-electrico', group: 'ayudas', order: 3, tipo: 'irpf',
  sources: ['boe_irpf', 'aeat_irpf', 'boe_rd609', 'aeat_cyl', 'aeat_murcia', 'aeat_asturias'],
  related: ['ayudas-coche-electrico', 'plan-auto-plus', 'renting-coche-electrico', 'precio-coche-electrico'],
  es: {
    slug: 'deduccion-irpf-coche-electrico', nav: 'Deducción del IRPF', card: 'El 15 % del coche y del cargador, con fecha de caducidad.',
    title: 'Deducción IRPF coche eléctrico 2026: calcula tus 3000 euros',
    description: 'Deducción IRPF coche eléctrico 2026: el 15 % del coche, hasta 3000 euros, y 600 por el cargador. Plazo del 31 de diciembre, pago a cuenta, límites y ejemplos.',
    h1: 'Deducción del IRPF por un coche eléctrico: cuánto te corresponde y hasta cuándo',
    intro: (h) => `La deducción del IRPF por un coche eléctrico es del 15 %, con un máximo de ${h.eur(3000)}. Vale para los coches nuevos matriculados a tu nombre antes del 31 de diciembre de 2026, y la prórroga a 2027 no está publicada.`,
    resume: (h) => `La deducción por vehículo eléctrico nació en 2023, se quedó sin norma a principios de 2026 y volvió con el Real Decreto-ley 7/2026, que la mantiene hasta el 31 de diciembre. Está en la disposición adicional 58.ª de la Ley del IRPF y funciona así: tomas el precio del coche con IVA y gastos de compra, restas las ayudas públicas que hayas cobrado o vayas a cobrar, y te quedas como mucho con ${h.eur(20000)}. El 15 % de esa cantidad se descuenta de tu impuesto. Como casi todos los eléctricos nuevos pasan de ese límite, la mayoría de compradores llega al máximo de ${h.eur(3000)}, incluso si algún día cobra el Plan Auto+. Hay tres condiciones que dejan fuera a mucha gente. El coche tiene que estar matriculado a tu nombre, así que el renting no cuenta. No puede estar afecto a una actividad económica, lo que excluye a los autónomos que lo metan en el negocio. Y el precio no puede superar el tope de las ayudas estatales, ${h.eur(45000)} sin IVA, unos ${h.eur(54450)} con él. El punto de recarga va aparte: otro 15 %, sobre ${h.eur(4000)} como mucho, si lo instalas en un inmueble de tu propiedad.`,
    faqs: (h) => [
      { q: '¿Y si el coche no llega antes de fin de año?', a: 'Queda la vía del pago a cuenta. Si entregas al vendedor antes del 31 de diciembre de 2026 al menos el 25 % del valor del coche, aplicas la deducción en la Renta de 2026 y tienes hasta el 31 de diciembre de 2028 para pagar el resto y recibirlo. Guarda el justificante de la transferencia y el contrato con las dos fechas.' },
      { q: '¿Tengo que devolver algo si luego cobro el Plan Auto+?', a: `La ley manda restar las ayudas que «fueran a» concederte, no solo las cobradas. Si tu coche cuesta más de ${h.eur(24500)}, da igual: aun restando ${h.eur(4500)} sigues por encima de la base máxima. Si es más barato, calcula con la ayuda restada o consulta a la Agencia Tributaria cómo regularizarlo cuando llegue.` },
      { q: '¿Puedo deducir un coche eléctrico de segunda mano?', a: 'No en la deducción estatal. Exige un vehículo nuevo y que la primera matriculación en España sea a tu nombre. Un kilómetro cero ya está matriculado por el concesionario, así que tampoco entra. Asturias sí admite los de kilómetro cero en su deducción autonómica, según el manual de la Renta 2025.' },
      { q: '¿Cómo tengo que pagar el cargador para deducirlo?', a: 'Con tarjeta, transferencia, cheque nominativo o ingreso en cuenta. Lo pagado en metálico no da derecho a nada. La instalación tiene que estar terminada en 2026, en un inmueble de tu propiedad, y el instalador debe darte factura. Si vives de alquiler, esta parte no te corresponde.' },
    ],
    body: (h) => `
<h2>Deducción del IRPF por coche eléctrico, modelo a modelo</h2>
${casos(h)}
<p>La columna de la derecha enseña por qué la ayuda del Estado casi no resta: solo baja la deducción en los coches de menos de ${h.eur(24500)}. Con un Mercedes GLC no hay ninguna de las dos, porque supera el tope de precio.</p>
<h2>Qué significa «de la cuota íntegra estatal»</h2>
<p>Es la letra pequeña que más decepciones da. La deducción se resta de la mitad estatal de tu impuesto, después de otras deducciones, y no se devuelve lo que sobre. Busca en tu última declaración la casilla de la cuota íntegra estatal. Si pone 1900 euros, ese es tu máximo real, no 3000. En una pareja, conviene que el coche esté a nombre de quien pague más impuesto: solo deduce el titular.</p>
<h2>Un coche por contribuyente</h2>
<p>La norma habla de «una única compra». Si ya aplicaste la deducción por otro eléctrico desde julio de 2023, no puedes repetirla. La del punto de recarga es independiente y puedes usarla aunque no compres coche, siempre que el cargador no se use para un negocio.</p>
<h2>Si tu comunidad añade la suya</h2>
<p>Castilla y León, la Región de Murcia y Asturias recogen deducciones propias en el manual de la Renta de 2025. No se suman sin más: en Castilla y León, por ejemplo, el máximo es de ${h.eur(4000)} por coche y hay que restarle lo deducido en la estatal, así que con un coche de ${h.eur(30000)} quedarían ${h.eur(1000)} adicionales. Confirma que siguen vigentes para 2026. Las tienes junto al resto en ${h.a('ayudas-coche-electrico', 'todas las ayudas')}.</p>
<h2>Papeles que guardar cuatro años</h2>
<p>Factura del coche con el desglose de IVA y gastos, permiso de circulación con la fecha de matriculación, justificante del banco, resolución de cualquier ayuda y, para el cargador, factura del instalador y certificado de la instalación. No se envían con la declaración. Se enseñan si Hacienda los pide.</p>`,
  },
});
