import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';

const ms = (h: Helpers) => h.M.MODELOS.filter((m) => m.marca === 'Renault').sort(h.M.porInteres);
const con = (h: Helpers) => h.M.lista({ orden: 'precio' }).filter((r) => r.m.marca === 'Renault');
const lejos = (h: Helpers) => [...ms(h)].sort((a, b) => h.M.entrada(b).wltp - h.M.entrada(a).wltp)[0];
const ventas = (h: Helpers) => ms(h).reduce((s, m) => s + (m.ventas ?? 0), 0);

export default defineGuide({
  id: 'renault-coches-electricos', group: 'marcas', order: 4, tipo: 'lista', orden: 'precio', filtro: (m) => m.marca === 'Renault',
  sources: ['idae', 'lista_blanca', 'ventas', 'boe_rd609'],
  related: ['renault-5', 'renault-4', 'renault-4-vs-renault-5', 'todos-los-modelos'],
  es: {
    slug: 'renault-coches-electricos', nav: 'Renault', card: 'Twingo, 5, 4, Mégane y Scénic: los cinco eléctricos de Renault.',
    title: 'Renault coches eléctricos 2026: Twingo, 5, 4 y Scénic',
    description: 'Renault coches eléctricos en España 2026: Twingo, 5, 4, Mégane y Scénic E-Tech con precio sin ayudas, autonomía WLTP, batería, plazas y ayuda del Plan Auto+.',
    h1: 'Coches eléctricos Renault: los cinco E-Tech, comparados',
    intro: (h) => `Renault vende ${h.num(ms(h).length)} coches eléctricos en España. El más barato es el <strong>${h.M.nombre(con(h)[0].m)}</strong>, desde ${h.eur(con(h)[0].v.precio)}, y el que más lejos llega, el ${h.M.nombre(lejos(h))}, con ${h.km(h.M.entrada(lejos(h)).wltp)} WLTP.`,
    resume: (h) => `Todos los eléctricos de Renault llevan el apellido E-Tech, que también usan sus híbridos, así que la primera comprobación es que el anuncio diga «100 % eléctrico». Los cinco están en la Lista Blanca del Plan Auto+, y eso los coloca en buena posición para la ayuda, con una excepción: el Twingo figura con montaje europeo pero sin batería europea, y se queda en el 90 %. La gama se divide en dos mundos. Twingo, 5 y 4 son coches de ciudad con batería pequeña, pensados para cargar en casa y moverse cerca. Mégane y Scénic son los viajeros, con 67 kWh y más de 500 km WLTP. Entre unos y otros no hay tanta diferencia de precio como parece: del Renault 4 al Mégane son unos 3100 euros en los precios publicados, aunque los dos primeros son tarifas sin promoción y los otros, cifras «desde» que la marca no detalla. Renault ha matriculado en España ${h.num(ventas(h))} de estos coches de enero a noviembre de 2026, más de la mitad Renault 5. El Mégane, que fue el primero de la serie, ya se vende poco y suele tener descuento.`,
    faqs: (h) => [
      { q: '¿El Renault Twingo eléctrico tiene cinco plazas?', a: 'No, se homologa para cuatro. Es el más corto de la gama, 3,79 metros, y el único Renault eléctrico sin quinta plaza. Si la necesitas por un precio contenido, el siguiente escalón es el Renault 5, con cinco plazas en 3,92 metros.' },
      { q: '¿Qué Renault eléctrico es mejor para viajar?', a: `El Scénic, con ${h.km(h.M.entrada(h.M.modelo('renault-scenic')).wltp)} WLTP en la versión de 67 kWh que tiene precio publicado, y una variante de 87 kWh que llega más lejos. El Mégane da casi la misma autonomía en un coche más bajo y más corto.` },
      { q: '¿Los Renault eléctricos reciben la ayuda completa?', a: `El 5, el 4, el Mégane y el Scénic, sí: 4500 euros para un particular, porque se montan en la UE con batería europea y cuestan menos de 35 000 euros sin IVA. El Twingo se queda en ${h.eur(h.M.ayudaEntrada(h.M.modelo('renault-twingo'))!.ayuda)}. Las solicitudes de ahora entran en lista de espera.` },
    ],
    body: (h) => `
<h2>Coches eléctricos Renault para ciudad</h2>
<p>El ${h.a('renault-twingo', 'Twingo')} baja de 18 000 euros y lleva 27,5 kWh, con ${h.km(h.M.entrada(h.M.modelo('renault-twingo')).wltp)} WLTP. El ${h.a('renault-5', 'Renault 5')} sube a 40 kWh y a cinco plazas. El ${h.a('renault-4', 'Renault 4')} es la misma mecánica con maletero de coche familiar. Si dudas entre estos dos, los hemos puesto ${h.a('renault-4-vs-renault-5', 'cara a cara')}.</p>
<h2>Para salir a la carretera</h2>
<p>El ${h.a('renault-megane', 'Mégane')} mide 4,20 metros y el ${h.a('renault-scenic', 'Scénic')}, 4,47. La distancia de precio entre ambos es de menos de dos mil euros, y el segundo da mucho más espacio detrás. El Mégane solo se justifica si prefieres un coche bajo o encuentras una unidad en stock bien rebajada.</p>
<h2>Cómo anuncia Renault</h2>
<p>El precio destacado exige financiar e incluye el certificado de ahorro energético. Para el 5 y el 4, la misma página da también la tarifa sin promociones, que es la que usamos. Para los demás no la hemos encontrado: pídela, y pregunta si el descuento depende de entregar tu coche viejo.</p>
<h2>Alpine, por si buscas más nervio</h2>
<p>El ${h.a('alpine-a290', 'Alpine A290')} parte del Renault 5, con más potencia y casi diez mil euros más. También está en la Lista Blanca.</p>`,
  },
});
