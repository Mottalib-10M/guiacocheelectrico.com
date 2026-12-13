/** « Para quién es cada uno » de cada duelo escrito : una frase por coche, en el orden del duelo, escrita a mano para ESA
 *  pareja con datos que ya están en el sitio. La regla automática (lib/comparar.ts) solo sirve a « Tu duelo ».
 *  « Viajes largos » solo si hay al menos un 15 % de diferencia y 450 km. */
import { num, eur, km, entrada, modelo, type Modelo } from '../lib/engine/autoplus';

const c = (m: Modelo) => { const v = entrada(m); return {
  km: km(v.wltp, 'es'), kwh: `${num(v.bateria ?? 0, 'es', (v.bateria ?? 0) % 1 ? 1 : 0)} kWh`, cv: `${num(v.potenciaCv ?? 0, 'es')} CV`, gasto: `${num(v.consumo ?? 0, 'es', 1)} kWh cada 100 km`,
  l: `${num(m.maletero ?? 0, 'es')} litros`, m: `${num(m.largo ?? 0, 'es', 2)} metros`, dc: `${num(v.dc ?? 0, 'es')} kW`, min: `${num(v.dcMin ?? 0, 'es')} minutos`, tarifa: eur(m.tarifa ?? 0, 'es'), precio: eur(v.precio ?? 0, 'es') }; };
type C = ReturnType<typeof c>;
const FRASES: Record<string, (a: C, b: C) => [string, string]> = {
  'byd-atto-2-vs-leapmotor-b10': (a, b) => [
    `si quieres un SUV de ${a.m} que entre en un garaje corriente y pagar al contado, sin préstamo de por medio. Con ${a.km} cargarás menos a menudo.`,
    `si llevas a tres detrás: mide ${b.m} y te interesa financiar con la marca. Su carga rápida está publicada, del 10 al 80 % en ${b.min}; la del BYD, no.`],
  'byd-dolphin-surf-vs-leapmotor-t03': (a, b) => [
    `si el coche es para la compra y el colegio: ${a.l} de maletero y carga en casa a 11 kW. Su versión Boost, con 43,2 kWh, arregla la autonomía corta de esta.`,
    `si aparcas en la calle todos los días: con ${b.m} es el más corto de nuestro catálogo, y aun así llega a ${b.km}. A cambio, el maletero es de ${b.l}.`],
  'byd-dolphin-surf-vs-renault-5': (a, b) => [
    `para una o dos personas que no salen de la ciudad y quieren gastar lo justo: tarifa de ${a.tarifa}, cuatro plazas y ${a.km}.`,
    `para quien busca un coche que le guste cada mañana y pueda llevar a cinco. Son ${b.km} y fabricación europea, por ${b.tarifa} de tarifa.`],
  'bmw-ix3-vs-mercedes-glc': (a, b) => [
    `si no necesitas tracción total y quieres el que menos gasta: propulsión trasera, ${a.cv} y ${a.gasto}. Es la versión de acceso; la rival directa del Mercedes es la 50 xDrive.`,
    `si subes a la nieve o quieres ${b.cv} y tracción total de serie en la versión de entrada. El maletero es idéntico, así que no lo elijas por espacio.`],
  'citroen-e-c3-vs-dacia-spring': (a, b) => [
    `para una familia que necesita un utilitario de verdad con poco dinero: cinco plazas, ${a.l} de maletero y montaje en Europa por la tarifa de un urbano de cuatro.`,
    `para quien vive en un casco antiguo y conduce solo: mide ${b.m}, treinta centímetros menos, y se deja en huecos donde el Citroën no entra.`],
  'citroen-e-c3-vs-renault-5': (a, b) => [
    `para quien mira el precio y el espacio antes que el diseño: ${a.l} de maletero y postura alta. Con 30 kWh es un coche de ciudad; para salir, pide el de 44.`,
    `para una pareja que quiere un coche con personalidad y ${b.km} sin subir de batería. El maletero se queda en ${b.l}, que para dos sobra.`],
  'cupra-raval-vs-vw-id-polo': (a, b) => [
    `si disfrutas conduciendo: ${a.cv} en un coche de cuatro metros y ${a.km} con la batería grande. Pagas unos nueve mil euros más de tarifa por esa versión.`,
    `si quieres un utilitario sensato con ${b.l} de maletero, cinco plazas y una tarifa de ${b.tarifa}. Con ${b.cv} va sobrado en ciudad y tranquilo fuera de ella.`],
  'dacia-spring-vs-byd-dolphin-surf': (a, b) => [
    `si tienes cerca un taller de Dacia o Renault y cabe en tus planes financiar con la marca, que es donde baja su precio. Mide ${a.m}, casi treinta centímetros menos.`,
    `si cargas en casa y pagas al contado: admite 11 kW en corriente alterna y su oferta no exige préstamo. Es también el urbano más matriculado de los dos, con mucha diferencia.`],
  'dacia-spring-vs-renault-twingo': (a, b) => [
    `para quien carga trastos y va sin pasajeros: declara ${a.l} de maletero y ${a.cv}. Tiene sentido si la oferta financiada de Dacia encaja contigo.`,
    `para casi todos los demás compradores de un urbano de cuatro plazas: tarifa más baja, ${b.gasto} y hasta ${b.km}. Pregunta por el maletero, porque Renault no da la cifra.`],
  'dacia-spring-vs-leapmotor-t03': (a, b) => [
    `para quien hace siempre el mismo trayecto corto y necesita algo de maletero: ${a.l}. Compruébale la toma de carga rápida, porque es un extra.`,
    `para quien sale de la ciudad de vez en cuando: ${b.kwh}, ${b.km} y carga rápida a ${b.dc}. El precio es meter menos bultos, ${b.l}.`],
  'deepal-s05-vs-geely-e5': (a, b) => [
    `si quieres más batería y más empuje por un dinero parecido al contado: ${a.kwh}, ${a.km} y ${a.cv}.`,
    `si te tranquiliza que detrás esté el grupo dueño de Volvo y te bastan ${b.km} y ${b.cv}. Compara la garantía de los dos por escrito antes de decidir.`],
  'deepal-s05-vs-skoda-elroq': (a, b) => [
    `para quien paga al contado y prefiere prestaciones a marca: ${a.cv} y ${a.km} sin firmar un préstamo.`,
    `para una familia que quiere ${b.l} de maletero, una red de talleres implantada y un coche montado en Europa. Su mejor precio solo aparece si financias.`],
  'geely-e2-vs-byd-dolphin-surf': (a, b) => [
    `para quien alguna vez lleva a tres detrás: es de cinco plazas y mide ${a.m}. Acepta que ${a.cv} son pocos con el coche lleno.`,
    `para quien aparca en línea y casi nunca pasa de dos ocupantes: ${b.m}, cuatro plazas y ${b.l} de maletero declarados, un dato que Geely no da.`],
  'hyundai-inster-vs-byd-dolphin-surf': (a, b) => [
    `si vives fuera de la ciudad y entras a diario: ${a.km} en un coche de ${a.m} que cabe en casi cualquier hueco. El maletero, ${a.l}, es su límite.`,
    `si tus trayectos caben en ${b.km} y prefieres guardar la diferencia, casi siete mil euros de tarifa. Además le caben más bolsas, ${b.l}.`],
  'kia-ev2-vs-renault-4': (a, b) => [
    `para quien quiere altura de SUV con el precio a raya y piensa en la batería de 61 kWh, que el Renault no tiene: llega a 418 km.`,
    `para quien carga carrito, perro o compra grande: ${b.l} de maletero en ${b.m}. Es el práctico de la pareja.`],
  'kia-ev2-vs-skoda-epiq': (a, b) => [
    `si vas a pagar al contado o con tu banco: Kia publica ${a.precio} sin exigir su préstamo, y el coche es once centímetros más corto.`,
    `si ibas a financiar con la marca de todas formas y necesitas sitio: ${b.l} de maletero en ${b.m}, mucho para su tamaño.`],
  'kia-ev3-vs-byd-atto-2': (a, b) => [
    `si puedes estirarte hasta los 36.000 euros de su batería grande, con 605 km. En la de entrada gasta menos que el BYD, ${a.gasto}.`,
    `si con ${b.km} te sobra y no quieres pagar por más: viene con la batería de ${b.kwh} de serie y una oferta al contado clara. En tamaño y maletero no notarás diferencia.`],
  'kia-ev3-vs-byd-atto-3': (a, b) => [
    `para quien aparca en ciudad y no necesita más coche: ${a.m}, ${a.cv} y una tarifa casi siete mil euros más baja.`,
    `para quien viene de un SUV mediano y no quiere bajar de talla: ${b.m}, ${b.l} de maletero y ${b.cv}.`],
  'kia-ev3-vs-volvo-ex30': (a, b) => [
    `para padres con carrito: ${a.l} frente a los ${b.l} del Volvo, y unos cien kilómetros más entre cargas con una tarifa parecida.`,
    `para una pareja a la que le gusta conducir: ${b.cv} en ${b.m} y carga rápida a ${b.dc}. A cambio, el maletero es de coche pequeño.`],
  'leapmotor-b05-vs-byd-dolphin': (a, b) => [
    `si dependes de cargadores públicos: gasta ${a.gasto}, admite hasta ${a.dc} y tiene la red de Stellantis detrás.`,
    `si el garaje es corto o cargas en casa por la noche: mide ${b.m}, catorce centímetros menos, y su maletero es algo mayor, ${b.l}.`],
  'leapmotor-b05-vs-mg-4': (a, b) => [
    `para quien compra nuevo, con ${a.tarifa} de tarifa como techo, y quiere un compacto que gaste poco: ${a.gasto}.`,
    `para quien encuentra una buena rebaja o uno de segunda mano, y prefiere ${b.kwh} y una marca con más años de talleres en España.`],
  'renault-4-vs-renault-5': (a, b) => [
    `para quien lo usa a diario en ciudad, solo o en pareja, y valora el diseño: ${a.m} de largo y la tarifa más baja de los dos, ${a.tarifa}.`,
    `para quien lleva niños, perro o maletas: la misma mecánica con ${b.l} de maletero, casi cien más que el 5, y asientos más altos.`],
  'skoda-elroq-vs-kia-ev3': (a, b) => [
    `para la familia que hace kilómetros con cuatro a bordo: ${a.m} de coche, fabricación europea y ${a.l}. Cuenta con financiar para ver su mejor precio.`,
    `para quien busca casi el mismo maletero en un coche diecinueve centímetros más corto y quiere pagar ${b.precio} sin préstamo obligatorio.`],
  'tesla-model-3-vs-byd-seal': (a, b) => [
    `para quien hace viajes largos a menudo: ${a.km} y ${a.gasto}, con la red de carga de la marca. También si llevas mucho equipaje repartido, ${a.l}.`,
    `para quien prefiere un concesionario al que volver y una berlina amplia de ${b.m} con oferta al contado de ${b.precio}. Si viajas mucho, pide la versión Design.`],
  'tesla-model-3-vs-mercedes-cla': (a, b) => [
    `para quien quiere la misma eficiencia con más maletero, ${a.l}, y ${a.tarifa} de tarifa. Se compra por internet y sin regateo.`,
    `para quien pasa media vida en la autovía y para en cargadores potentes: del 10 al 80 % en ${b.min}. El precio es de otra categoría, y el maletero, de compacto.`],
  'tesla-model-3-vs-tesla-model-y': (a, b) => [
    `si conduces solo o en pareja por autovía: es una berlina baja que gasta menos, ${a.gasto}, y cuesta cuatro mil euros menos de tarifa.`,
    `si montas sillas infantiles, cargas bicicletas o te cuesta agacharte: es un SUV alto con portón grande, más fácil de llenar y de usar cada día.`],
  'tesla-model-y-vs-byd-sealion-7': (a, b) => [
    `si el coche familiar va a rodar mucho: gasta ${a.gasto}, casi seis menos que el BYD, y parte de una tarifa siete mil euros más baja.`,
    `si cargas en puntos rápidos de mucha potencia, hasta ${b.dc}, y prefieres un vendedor con el que negociar. Con ${b.cv} tampoco pide versión deportiva.`],
  'tesla-model-y-vs-toyota-chr-plus': (a, b) => [
    `para una familia con adolescentes: ${a.m}, veintiséis centímetros más que el Toyota, y techo alto también en la segunda fila.`,
    `para una pareja que quiere un coche más compacto, taller de Toyota a mano y hasta ${b.km} por carga. Del 10 al 80 % tarda ${b.min}.`],
  'tesla-model-y-vs-xpeng-g6': (a, b) => [
    `para quien piensa en revenderlo: es el SUV eléctrico más matriculado de España y gasta ${a.gasto}, menos que el Xpeng.`,
    `para quien quiere algo distinto del Tesla que ve en cada semáforo, con ${b.km}, ${b.cv} y una oferta de marca que lo acerca a la tarifa del Tesla.`],
  'vw-id-polo-vs-renault-5': (a, b) => [
    `para quien solo va a tener un coche y lo llena: ${a.l} de maletero en ${a.m}, y la tarifa más baja de esta pareja.`,
    `para quien compra con los ojos y lo sabe: diseño reconocible, carga en casa a 11 kW y ${b.km}. El maletero pierde más de cien litros frente al Volkswagen.`],
  'vw-id3-vs-cupra-born': (a, b) => [
    `para quien quiere el compacto discreto y va a financiar con Volkswagen, que es donde la marca hace la rebaja. Con ${a.kwh} y ${a.km} cubre el día a día.`,
    `para quien paga al contado: ${b.precio} con una batería mayor, ${b.kwh}, y ${b.km}. Es el mismo coche por debajo, con un aire más deportivo.`],
  'vw-id4-vs-tesla-model-y': (a, b) => [
    `para quien quiere un concesionario cerca, un SUV veinte centímetros más corto y ${a.km} en la versión que comparamos.`,
    `para quien hace cuentas: tarifa unos cinco mil euros más baja y un gasto de ${b.gasto}, tres y medio menos que el Volkswagen. A cambio, acepta comprar por internet y con menos talleres.`],
};
export const CON_FRASES = Object.keys(FRASES);
export const paraQuienEscrito = (id: string, ids: [string, string]): [string, string] => FRASES[id](c(modelo(ids[0])), c(modelo(ids[1])));
