import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
const t3 = (h: Helpers) => h.M.modelo('tesla-model-3'), ty = (h: Helpers) => h.M.modelo('tesla-model-y');

export default defineGuide({
  id: 'tesla-coches-electricos', group: 'marcas', order: 2, tipo: 'lista', orden: 'precio', filtro: (m) => m.marca === 'Tesla',
  sources: ['idae', 'lista_blanca', 'ventas', 'boe_rd609'],
  related: ['tesla-model-3-vs-tesla-model-y', 'tesla-model-3-vs-byd-seal', 'tesla-model-y-vs-xpeng-g6', 'todos-los-modelos'],
  es: {
    slug: 'tesla-coches-electricos', nav: 'Tesla', card: 'Dos modelos en catálogo, sus tarifas y sus rivales.',
    title: 'Tesla eléctrico: precios, autonomía y modelos en España',
    description: 'Tesla eléctrico en España 2026: tarifa del Model 3 y del Model Y, autonomía WLTP, qué versión comprar, ayuda del Plan Auto+, deducción del IRPF y rivales.',
    h1: 'Tesla en España: qué eléctrico comprar y cuánto cuesta de verdad',
    intro: (h) => `El Tesla eléctrico más barato en España es el <strong>Model 3</strong> de tracción trasera, con una tarifa de ${h.eur(t3(h).tarifa!)}. El Model Y parte de ${h.eur(ty(h).tarifa!)}. Son los dos modelos que comparamos: entre ambos suman ${h.num(t3(h).ventas! + ty(h).ventas!)} matriculaciones hasta noviembre de 2026.`,
    resume: (h) => `Tesla vende pocos modelos y muchas unidades. El Model 3 es el eléctrico más matriculado de España en 2026, con ${h.num(t3(h).ventas!)} unidades de enero a noviembre, y el Model Y va segundo, con ${h.num(ty(h).ventas!)}. La gama es corta y las versiones se ordenan por batería y por número de motores, así que la decisión suele reducirse a dos preguntas: berlina o SUV, y si de verdad necesitas la batería grande. La versión de entrada ya homologa ${h.km(h.M.entrada(t3(h)).wltp)} en el Model 3 y ${h.km(h.M.entrada(ty(h)).wltp)} en el Model Y, suficientes para casi todo el mundo. La marca no tiene concesionarios: se compra por internet, a un precio igual para todos y que cambia sin avisar. Eso elimina el regateo, pero también obliga a comprobar la cifra el mismo día. La que damos es la tarifa que recoge motor.es, porque en la web de Tesla no pudimos leer un precio al contado utilizable. Los Model S y Model X no están en el catálogo: son coches de otro presupuesto y no tienen derecho a la ayuda estatal.`,
    faqs: (h) => [
      { q: '¿Qué Tesla recibe más Plan Auto+, el Model 3 o el Model Y?', a: `El Model Y: ${h.eur(h.M.ayudaEntrada(ty(h))!.ayuda)} frente a ${h.eur(h.M.ayudaEntrada(t3(h))!.ayuda)} para un particular. La razón es la fábrica. El Model Y figura en la Lista Blanca con montaje europeo y el Model 3 no aparece. Los dos están hoy en la misma situación: solicitud en lista de espera y sin garantía de cobro.` },
      { q: '¿Un Tesla tiene la deducción de 3000 euros en la Renta?', a: `Las versiones de entrada, sí, si se matriculan a tu nombre antes del 31 de diciembre de 2026. El precio sin IVA no puede pasar de ${h.eur(45000)}, y con extras o en las versiones de tracción total hay que hacer la cuenta: ${h.eur(54450)} con IVA es el límite.` },
      { q: '¿Cuánto cuesta un Tesla de segunda mano?', a: 'No publicamos precios de ocasión, porque cambian cada semana. Lo que sí conviene comprobar es el año y la química de la batería, si conserva el servicio de carga gratuita que tuvieron algunas unidades antiguas y el historial de reparaciones en la aplicación del vendedor. Pide además un informe de la batería.' },
    ],
    body: (h) => `
<h2>Tesla eléctrico: Model 3 o Model Y</h2>
<p>El Model 3 gasta menos y cuesta menos. El Model Y se carga mejor y es más fácil de vivir con niños. Hay ${h.eur(ty(h).tarifa! - t3(h).tarifa!)} entre las dos tarifas. Lo desarrollamos, con todas las cifras, en ${h.a('tesla-model-3-vs-tesla-model-y', 'Tesla Model 3 o Model Y')}.</p>
<h2>Las versiones, sin marearse</h2>
<p>La de tracción trasera es la barata y la que usamos en las comparaciones. Por encima hay versiones de gran autonomía y de tracción total, con más precio. Antes de pagar por más batería, mira cuántos viajes de más de 400 km haces al año. Si son tres, te sobran kilómetros; si son treinta, te los agradecerás.</p>
<h2>Lo que hay que sumar al precio</h2>
<p>Tesla cobra aparte los gastos de entrega y la tramitación, y los extras de pintura, llantas y conducción asistida suben la factura deprisa. Algunos se pueden contratar más tarde desde la aplicación. Pide el total puesto en la calle y compáralo con el de la competencia, que a menudo lo incluye.</p>
<h2>Sus rivales en España</h2>
<p>Al Model 3 le salen dos: el ${h.a('tesla-model-3-vs-byd-seal', 'BYD Seal')}, por precio, y el ${h.a('tesla-model-3-vs-mercedes-cla', 'Mercedes CLA')}, por eficiencia. El Model Y tiene más competencia: el ${h.a('tesla-model-y-vs-xpeng-g6', 'Xpeng G6')}, el ${h.a('tesla-model-y-vs-byd-sealion-7', 'BYD Sealion 7')}, el ${h.a('tesla-model-y-vs-toyota-chr-plus', 'Toyota C-HR+')} y el ${h.a('vw-id4-vs-tesla-model-y', 'Volkswagen ID.4')}. En cada duelo decimos dónde gana y dónde pierde.</p>
<h2>Cargar un Tesla</h2>
<p>Usa el mismo conector que cualquier eléctrico europeo, así que sirven todos los puntos, además de los propios. En casa no hace falta el cargador de la marca: vale cualquiera homologado, y hasta el 31 de diciembre de 2026 la instalación tiene ${h.a('deduccion-irpf-coche-electrico', 'su propia deducción en la Renta')}.</p>`,
  },
});
