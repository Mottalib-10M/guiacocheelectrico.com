import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';

const tabla = (h: Helpers) => {
  const es = h.lang === 'es';
  const rows = h.M.MODELOS.flatMap((m) => m.versiones.map((v) => ({ m, v }))).sort((a, b) => b.v.wltp - a.v.wltp);
  return h.table(es ? ['Modelo y versión', 'WLTP', 'Batería', 'Carga rápida máx.'] : ['Model and version', 'WLTP', 'Battery', 'Max fast charging'],
    rows.map(({ m, v }) => [`${h.a(m.id, h.M.nombre(m))} ${v.nombre}`, h.km(v.wltp), v.bateria != null ? `${h.num(v.bateria, 1)} kWh` : '–', v.dc != null ? `${h.num(v.dc)} kW` : (es ? 'no publicada' : 'not published')]),
    es ? 'Autonomía en ciclo WLTP combinado según la web española de cada marca, de mayor a menor.' : 'Range on the combined WLTP cycle according to each brand’s Spanish website, longest first.', ['l', 'r', 'r', 'r']);
};

export default defineGuide({
  id: 'autonomia-coches-electricos', group: 'elegir', order: 4, modo: 'autonomia',
  sources: ['kia_ev3', 'tesla_model3', 'tesla_modely', 'volvo_ex30', 'renault_5', 'leapmotor_t03'],
  related: ['suv-electricos', 'kia-ev3', 'tesla-model-3', 'coches-electricos-pequenos'],
  es: {
    slug: 'autonomia-coches-electricos', nav: 'Autonomía', card: 'Cuántos días aguanta cada coche con tus kilómetros diarios.',
    title: 'Autonomía coches eléctricos 2026: WLTP real de cada modelo',
    description: 'Autonomía de los coches eléctricos 2026 en España: cifra WLTP combinada de cada versión, batería, carga rápida y cuántos días aguanta cada uno con tus km.',
    h1: 'Autonomía de los coches eléctricos: cuántos días aguanta cada uno',
    intro: (h) => `Escribe los kilómetros que haces un día normal y verás cuántos días aguanta cada coche entre dos cargas, con la autonomía WLTP que da su marca. El ejemplo parte de ${h.num(h.P.exemple.valeurs.kmDia)} km al día.`,
    resume: (h) => `La cifra de autonomía que dan las marcas es la del ciclo WLTP combinado, una prueba de laboratorio europea que mezcla ciudad, carretera y algo de autovía. Sirve para comparar coches entre sí, no para saber cuántos kilómetros harás en tu trayecto: a velocidad de autovía, con frío o con la calefacción puesta, la autonomía real baja. Algunas marcas publican además una cifra de ciclo urbano, mucho más alta, y la ponen en grande: Kia anuncia «hasta 773 km» para el EV3 cuando su catálogo da 605 km en ciclo combinado, y Leapmotor enseña 395 km urbanos para el T03 frente a 265 km combinados. En esta página usamos siempre el ciclo combinado. Con esa cifra, la herramienta divide la autonomía de cada coche por tus kilómetros diarios y te dice cuántos días puedes ir sin enchufarlo. Si ese número es alto, la batería pequeña y barata te basta; si es de uno o dos días, piensa en una batería mayor o en cargar en casa cada noche.`,
    faqs: (h) => [
      { q: '¿Por qué mi coche eléctrico no llega a la autonomía WLTP?', a: 'Porque el ciclo WLTP es una prueba de laboratorio a velocidades medias moderadas y temperatura templada. A 120 km/h la resistencia del aire dispara el consumo, y con frío la batería rinde menos y la calefacción gasta. Las marcas lo advierten en sus notas; ninguna publica un porcentaje oficial de pérdida.' },
      { q: '¿Qué coche eléctrico tiene más autonomía en España?', a: 'De los modelos de esta guía, el Kia EV3 con batería de 81,4 kWh, con 605 km WLTP combinados según el catálogo de Kia, seguido del Tesla Model 3 de tracción trasera con 572 km. Hay modelos más caros con más autonomía; aquí comparamos los más buscados.' },
      { q: '¿Cuántos kilómetros al día puedo hacer con un eléctrico pequeño?', a: 'Con 40 km diarios, un coche de 220 km WLTP aguanta cinco días entre cargas sobre el papel. En la práctica, deja margen: carga antes de bajar del 20 % y ten en cuenta que en invierno o en autovía harás menos kilómetros con la misma batería.' },
    ],
    body: (h) => `
${tabla(h)}
<h2>Autonomía de los coches eléctricos: ciclo combinado, urbano y real</h2>
<p>El ciclo urbano del WLTP solo mide la parte lenta de la prueba, donde un eléctrico apenas gasta. Es una cifra legítima, pero no sirve para comparar con la combinada de otro coche. Cuando una ficha de esta guía cita una cifra urbana, lo dice.</p>
<h2>La batería grande no siempre compensa</h2>
<p>Pasar a la batería mayor encarece el coche, pero en esta guía no cambia la ayuda: el ${h.a('volvo-ex30', 'Volvo EX30')} Long Range y el ${h.a('kia-ev3', 'Kia EV3')} de 81,4 kWh siguen por debajo de 35 000 euros sin IVA al precio de la marca. La pregunta es si usarás esos kilómetros: si tus días se cubren de sobra con la pequeña, la diferencia de precio es dinero parado.</p>
<h2>La carga rápida cuenta tanto como la autonomía</h2>
<p>En un viaje, un coche que carga a 150 kW recupera en una parada corta lo que uno de 40 kW tarda mucho más en recuperar. Por eso la tabla pone las dos cifras juntas. Cuando la marca no publica la potencia de carga rápida, lo decimos: en ese caso hay que preguntarla antes de comprar.</p>`,
  },
  en: {
    slug: 'electric-car-range', nav: 'Range', card: 'How many days each car lasts on your daily kilometres.',
    title: 'Electric car range in Spain 2026: WLTP of every model',
    description: 'Electric car range in Spain 2026: combined WLTP figure for every version, battery and fast charging, and how many days each car lasts on your daily kilometres.',
    h1: 'Electric car range: how many days each car lasts between charges',
    intro: (h) => `Electric car range in Spain is quoted on the WLTP cycle. Type the kilometres you drive on a normal day and see how many days each car lasts between two charges, using the WLTP range its maker gives. The example starts from ${h.num(h.P.exemple.valeurs.kmDia)} km a day.`,
    resume: (h) => `The range figure brands give is the combined WLTP cycle, a European lab test mixing town, road and some motorway. It is for comparing cars with each other, not for knowing how far you will get on your own commute: at motorway speed, in the cold or with the heating on, real range drops. Some brands also publish a city-cycle figure, much higher, and put it in big type: Kia advertises “up to 773 km” for the EV3 while its brochure gives 605 km combined, and Leapmotor shows 395 km city range for the T03 against 265 km combined. On this page we always use the combined cycle. With that figure, the tool divides each car’s range by your daily kilometres and tells you how many days you can go without plugging in. If that number is high, the small, cheap battery is enough for you; if it is one or two days, think about a bigger battery or charging at home every night.`,
    faqs: (h) => [
      { q: 'Why does my electric car not reach its WLTP range?', a: 'Because the WLTP cycle is a lab test at moderate average speeds and mild temperatures. At 120 km/h air resistance pushes consumption up, and in the cold the battery delivers less while the heater draws power. Brands warn about it in their notes; none publishes an official loss percentage.' },
      { q: 'Which electric car has the longest range in Spain?', a: 'Among the models in this guide, the Kia EV3 with the 81.4 kWh battery, at 605 km combined WLTP according to Kia’s brochure, followed by the rear-wheel-drive Tesla Model 3 at 572 km. There are dearer models with more range; here we compare the most searched ones.' },
      { q: 'How many kilometres a day can a small electric car do?', a: 'At 40 km a day, a 220 km WLTP car lasts five days between charges on paper. In practice keep a margin: charge before dropping below 20%, and remember that in winter or on motorways the same battery takes you less far.' },
    ],
    body: (h) => `
${tabla(h)}
<h2>Electric car range in Spain: combined cycle, city cycle and real life</h2>
<p>The WLTP city cycle only measures the slow part of the test, where an electric car barely uses energy. It is a legitimate figure, but it cannot be compared with another car’s combined figure. Whenever a model page in this guide quotes a city figure, it says so.</p>
<h2>The big battery does not always pay off</h2>
<p>Going for the bigger battery makes the car dearer, but in this guide it does not change the grant: the ${h.a('volvo-ex30', 'Volvo EX30')} Long Range and the 81.4 kWh ${h.a('kia-ev3', 'Kia EV3')} stay under €35,000 before VAT at the brand’s price. The question is whether you will use those kilometres: if your days are amply covered by the small battery, the price gap is idle money.</p>
<h2>Fast charging matters as much as range</h2>
<p>On a trip, a car that charges at 150 kW recovers in a short stop what a 40 kW car takes far longer to recover. That is why the table puts both figures side by side. When a brand does not publish fast-charging power, we say so: then you have to ask before buying.</p>`,
  },
});
