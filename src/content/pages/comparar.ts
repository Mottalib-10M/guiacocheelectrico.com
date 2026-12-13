import { defineGuide } from '../../lib/guide-types';

export default defineGuide({
  id: 'comparar', group: 'comparar', order: 0, tipo: 'comparar',
  sources: ['idae', 'lista_blanca', 'boe_rd609', 'ventas'],
  related: ['todos-los-modelos', 'plan-auto-plus', 'autonomia-coches-electricos', 'precio-coche-electrico'],
  es: {
    slug: 'comparador-coches-electricos', nav: 'Tu duelo', card: 'Pon dos o tres coches cara a cara, los que tú elijas.',
    title: 'Comparador de coches eléctricos: elige dos y mira datos',
    description: 'Comparador de coches eléctricos de España: elige dos o tres modelos y verás precio, autonomía, carga, maletero, ayuda y un veredicto que sale solo de los datos.',
    h1: 'Comparador de coches eléctricos: monta tu propio duelo',
    intro: (h) => `En este comparador de coches eléctricos, elige dos o tres de los ${h.num(h.M.MODELOS.length)} modelos. El veredicto sale de las cifras, sin opiniones; la dirección de la página guarda tu duelo para enviarlo.`,
    resume: (h) => `El comparador pone la versión más barata de cada modelo una al lado de la otra, con los mismos diecisiete datos para todos y las mismas fuentes: la web española de la marca, la base del IDAE y la Lista Blanca del Ministerio. Después recorre siete criterios, precio, autonomía, tiempo de carga rápida, maletero, consumo, ayuda y largo, y dice quién gana en cada uno y por cuánto. No suma puntos ni proclama un ganador absoluto, porque no hay una cuenta honrada que valga igual para quien aparca en la calle y para quien cruza media España cada mes. Si una marca no publica un dato, ese criterio queda sin decidir y lo verás escrito. Cuando dos coches empatan, tampoco hay ganador. Al final, «para quién es cada uno» traduce esas diferencias a situaciones corrientes. Ten presente un límite: comparamos versiones de entrada, y un coche puede llegar ${h.num(100)} kilómetros más lejos con la batería grande. Por eso conviene abrir también la ficha de cada uno antes de ir al concesionario.`,
    faqs: () => [
      { q: '¿Qué versión de cada coche usa el comparador?', a: 'La más barata que la marca publica con precio en su web española, y si no publica ninguno, la de entrada. El nombre de la versión es la primera línea de la tabla. Las versiones con más batería están en la ficha de los modelos más buscados.' },
      { q: '¿Se puede guardar o enviar una comparación?', a: 'Sí. Al elegir los coches, la dirección de la página cambia y los recuerda: cópiala o guárdala en favoritos y se abrirá con los mismos modelos. No hay cuenta ni registro, y nosotros no guardamos en ningún sitio lo que comparas.' },
      { q: '¿Cómo se decide el ganador de cada criterio?', a: 'Con la cifra y nada más: menos euros, más kilómetros WLTP, menos minutos del 10 al 80 %, más litros, menos consumo, más ayuda o menos largo. Si los dos dan lo mismo o falta un dato, no hay ganador en ese criterio.' },
    ],
    body: (h) => `
<h2>Qué mirar primero en un comparador de coches eléctricos</h2>
<p>Empieza por lo que no puedes cambiar después: las plazas, el largo y el maletero. Luego mira la autonomía, pero dividida por tus kilómetros diarios: entre 400 y 500 km hay poca diferencia para quien hace 40 al día. El precio viene al final, y siempre con la misma vara, con IVA y sin ayudas.</p>
<h2>Lo que una tabla no te dirá</h2>
<p>El espacio para las piernas, el ruido a 120 km/h, la pantalla, el trato del taller o el plazo de entrega. Usa el duelo para quedarte con dos, pruébalos el mismo día y pide los dos presupuestos con la ayuda en una línea aparte, porque el ${h.a('plan-auto-plus', 'Plan Auto+')} está en lista de espera.</p>`,
  },
  en: {
    slug: 'compare-electric-cars', nav: 'Your head-to-head', card: 'Put two or three cars side by side, the ones you pick.',
    title: 'Compare electric cars in Spain: pick two, see the data',
    description: 'Compare electric cars sold in Spain: pick two or three models and see price, range, charging, boot, grant and a verdict that comes from nothing but the figures.',
    h1: 'Compare electric cars in Spain: set up your own head-to-head',
    intro: (h) => `To compare electric cars in Spain, pick two or three of the ${h.num(h.M.MODELOS.length)} models. The verdict comes from the figures, with no opinions; the page address stores your comparison so you can send it.`,
    resume: (h) => `The comparison sets the cheapest version of each model side by side, with the same seventeen figures for all and the same sources: the brand’s Spanish website, the IDAE database and the ministry’s white list. It then goes through seven criteria, price, range, fast-charging time, boot, consumption, grant and length, and says who wins each one and by how much. It adds up no points and crowns no overall winner, because there is no honest sum that works equally for someone who parks on the street and someone who crosses half of Spain every month. If a brand does not publish a figure, that criterion stays open and you will see it in writing. When two cars tie, nobody wins either. At the end, “who each one is for” turns those gaps into everyday situations. Keep one limit in mind: we compare entry versions, and a car can go ${h.num(100)} kilometres further with the bigger battery. That is why it pays to open each model page too before you visit the dealer.`,
    faqs: () => [
      { q: 'Which version of each car does the comparison use?', a: 'The cheapest one the brand prices on its Spanish website or, if it prices none, the entry version. The version name is the first line of the table. Bigger-battery versions are on the pages of the most searched models, not in this table.' },
      { q: 'Can I save or send a comparison?', a: 'Yes. When you pick the cars the page address changes and remembers them: copy or bookmark it and it will open with the same models. There is no account or sign-up, and we do not store what you compare anywhere.' },
      { q: 'How is the winner of each criterion decided?', a: 'By the figure and nothing else: fewer euros, more WLTP kilometres, fewer minutes from 10 to 80%, more litres, lower consumption, more grant or less length. If both are equal or a figure is missing, nobody wins that criterion and we say so.' },
    ],
    body: (h) => `
<h2>What to look at first when you compare electric cars in Spain</h2>
<p>Start with what you cannot change later: seats, length and boot. Then look at range, but divided by your daily kilometres: between 400 and 500 km there is little difference if you drive 40 a day. Price comes last, and always measured the same way, with VAT and before grants.</p>
<h2>What a table will not tell you</h2>
<p>Legroom, noise at 120 km/h, the screen, how the workshop treats you or the delivery date. Use the comparison to get down to two, drive both on the same day and ask for both quotes with the grant on a separate line, because ${h.a('plan-auto-plus', 'Plan Auto+')} is on a waiting list.</p>`,
  },
});
