import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';

const ms = (h: Helpers) => h.M.MODELOS.filter((m) => m.marca === 'Volkswagen').sort(h.M.porInteres);
const con = (h: Helpers) => h.M.lista({ orden: 'precio' }).filter((r) => r.m.marca === 'Volkswagen');
const lejos = (h: Helpers) => [...ms(h)].sort((a, b) => h.M.entrada(b).wltp - h.M.entrada(a).wltp)[0];
const ventas = (h: Helpers) => ms(h).reduce((s, m) => s + (m.ventas ?? 0), 0);

export default defineGuide({
  id: 'volkswagen-coches-electricos', group: 'marcas', order: 3, tipo: 'lista', orden: 'precio', filtro: (m) => m.marca === 'Volkswagen',
  sources: ['idae', 'lista_blanca', 'ventas', 'boe_rd609'],
  related: ['vw-id4', 'vw-id3', 'cupra-raval', 'todos-los-modelos'],
  es: {
    slug: 'volkswagen-coches-electricos', nav: 'Volkswagen', card: 'La familia ID., del Polo al Buzz, y cómo leer sus precios.',
    title: 'Volkswagen coches eléctricos: gama ID. y precios en 2026',
    description: 'Volkswagen coches eléctricos en España 2026: ID. Polo, ID. Cross, ID.3 Neo, ID.4, ID.7 Tourer e ID. Buzz con precio, autonomía WLTP, batería y Plan Auto+.',
    h1: 'Coches eléctricos Volkswagen: la gama ID. modelo a modelo',
    intro: (h) => `La gama de coches eléctricos Volkswagen tiene ${h.num(ms(h).length)} modelos en nuestro catálogo, del <strong>${h.M.nombre(con(h)[0].m)}</strong> al ID.7 Tourer. Sus precios son los más enredados de leer: cada página enseña dos cifras, y la grande nunca es la del coche.`,
    resume: (h) => `Volkswagen ha renovado casi toda la familia ID. en 2026. Abajo han llegado el ID. Polo y el ID. Cross, los dos con una batería de 37 kWh en la versión con precio; el ID.3 ha pasado a llamarse Neo; y el ID.4, el ID.7 Tourer y el ID. Buzz completan la parte alta. Todos comparten algo valioso para el bolsillo: están en la Lista Blanca con montaje y batería europeos, de modo que suman la ayuda completa si el precio sin IVA no pasa de 35 000 euros. Lo difícil es saber ese precio. La web pone en grande una cifra con descuento de la marca, del concesionario, de la financiera y 2000 euros de ayudas; debajo, en el ejemplo de financiación, aparece otra varios miles más alta. Nosotros partimos de la segunda y le sumamos los 1000 euros de Plan Auto+ y los 1000 de certificado de ahorro energético que ya resta. Sigue siendo un precio para quien financia, porque Volkswagen no publica el de contado. Úsalo para comparar dentro de la gama y pide el otro en el concesionario.`,
    faqs: (h) => [
      { q: '¿Cuál es el Volkswagen eléctrico más barato?', a: `El ${h.M.nombre(con(h)[0].m)} Match de 116 CV y 37 kWh: ${h.eur(con(h)[0].v.precio)} sin ayudas, con la promoción de la marca y financiando, según su web española. Los 18 100 euros que se ven en grande restan ayudas y bonificaciones que no a todo el mundo le aplican.` },
      { q: '¿Qué Volkswagen eléctrico llega más lejos?', a: `Entre las versiones que comparamos, el ${h.M.nombre(lejos(h))}, con ${h.km(h.M.entrada(lejos(h)).wltp)} WLTP. El ID.4 Pro se queda cerca, con 568 km, y cuesta casi diez mil euros menos. El Tourer te da a cambio un maletero de familiar en un coche bajo.` },
      { q: '¿Qué Volkswagen eléctrico tiene siete plazas?', a: `El ID. Buzz, la furgoneta de ${h.num(h.M.modelo('vw-id-buzz').largo!, 2)} metros. Volkswagen publica ${h.eur(h.M.entrada(h.M.modelo('vw-id-buzz')).precio!)} para la versión e-Motion de siete asientos, con su descuento y financiando con la marca. Hay también ID. Buzz de cinco, así que comprueba la configuración en el presupuesto.` },
    ],
    body: (h) => `
<h2>Pequeños: coches eléctricos Volkswagen de acceso</h2>
<p>El ${h.a('vw-id-polo', 'ID. Polo')} mide 4,05 metros y declara 441 litros de maletero, más que muchos SUV pequeños. El ${h.a('vw-id-cross', 'ID. Cross')} usa la misma mecánica en un cuerpo más alto, diez centímetros más largo, y con 475 litros; a cambio homologa 30 km menos. Por la diferencia de precio, unos 2600 euros, la pregunta es si prefieres sentarte más arriba.</p>
<h2>Medianos y grandes</h2>
<p>El ${h.a('vw-id3', 'ID.3 Neo')} es el compacto; el ${h.a('vw-id4', 'ID.4')}, el SUV con la mejor relación entre batería y precio de la marca. El ${h.a('vw-id7', 'ID.7 Tourer')} es uno de los pocos familiares de techo bajo del mercado eléctrico, y pasa del límite de ${h.eur(h.M.conIva(35000))} con IVA, así que cobra algo menos de ayuda. El ${h.a('vw-id-buzz', 'ID. Buzz')} es la furgoneta de siete plazas.</p>
<h2>Los primos del grupo</h2>
<p>Skoda y CUPRA usan las mismas baterías y motores. Antes de decidir, compara el ID.4 con el ${h.a('skoda-enyaq', 'Skoda Enyaq')}, el ID.3 Neo con el ${h.a('cupra-born', 'CUPRA Born')} y el ID. Polo con el ${h.a('cupra-raval', 'CUPRA Raval')}. A menudo la diferencia está en la oferta del mes, no en el coche.</p>`,
  },
});
