/** Comparación de dos o tres modelos : tabla, veredicto y « para quién », la misma en los duelos escritos (build) y en la
 *  herramienta « Tu duelo » (navegador). Un dato que falta se escribe « no publicado » ; un criterio sin dato en algún
 *  modelo no se decide, y un empate tampoco. Versiones de entrada. */
import { nombre, entrada, ayudaEntrada, deduccionCoche, precioDudoso, num, eur, km, kmVersion, type Modelo, type Lang, type Categoria } from './engine/autoplus';

const T = (l: Lang, es: string, en: string) => (l === 'es' ? es : en);
export const NP = (l: Lang) => T(l, 'no publicado', 'not published');
export const CAT: Record<Categoria, { es: string; en: string }> = {
  urbano: { es: 'Urbano', en: 'City car' }, compacto: { es: 'Compacto', en: 'Compact' }, suv: { es: 'SUV', en: 'SUV' }, berlina: { es: 'Berlina', en: 'Saloon' }, monovolumen: { es: 'Monovolumen', en: 'People carrier' },
};
const d1 = (n: number) => (n % 1 ? 1 : 0);
const bat = (m: Modelo, l: Lang) => { const v = entrada(m); return v.bateria == null ? NP(l) : `${num(v.bateria, l, d1(v.bateria))} kWh${m.bateriaNota ? ` (${m.bateriaNota[l]})` : ''}`; };
export const listaBlanca = (m: Modelo, l: Lang) => (!m.listaBlanca ? 'No' : m.listaBlanca.bateria ? T(l, 'Sí, con batería europea', 'Yes, with European battery') : T(l, 'Sí, sin batería europea', 'Yes, battery not European'));

/** Los datos de un modelo, en el mismo orden en todas partes (ficha, catálogo, duelos). */
export const DATOS: Array<{ id: string; l: { es: string; en: string }; f: (m: Modelo, l: Lang) => string }> = [
  { id: 'version', l: { es: 'Versión comparada', en: 'Version compared' }, f: (m) => entrada(m).nombre },
  { id: 'precio', l: { es: 'Precio con IVA, sin ayudas', en: 'Price with VAT, before grants' }, f: (m, l) => { const p = entrada(m).precio; return p == null ? NP(l) : eur(p, l) + (precioDudoso(m) ? T(l, ' (la marca no aclara si resta ayudas)', ' (the brand does not say if a grant is deducted)') : ''); } },
  { id: 'tipo', l: { es: 'Qué precio es', en: 'What price it is' }, f: (m, l) => m.financiado ? T(l, 'con financiación de la marca', 'with the brand’s finance') : ({ catalogo: T(l, 'catálogo de motor.es, sin descuentos', 'motor.es list price, no discounts'), tarifa: T(l, 'tarifa sin promociones', 'list price, no promotions'), oferta: T(l, 'oferta de la marca, antes de restar ayudas', 'brand offer, before any grant is deducted'), contado: T(l, 'al contado, con promoción', 'cash, with promotion'), anunciado: m.tarifa ? T(l, 'oferta de la marca en su web; no aclara si resta ayudas', 'brand offer on its website; it does not say if a grant is deducted') : T(l, '«desde» de la web', '“from” price on the website') } as Record<string, string>)[m.tipoPrecio ?? ''] ?? NP(l) },
  { id: 'tarifa', l: { es: 'Tarifa (precio de catálogo, sin descuentos)', en: 'List price before discounts' }, f: (m, l) => (m.tarifa == null ? T(l, 'no encontrada para esta versión', 'not found for this version') : eur(m.tarifa, l)) },
  { id: 'ayuda', l: { es: 'Plan Auto+ de un particular (lista de espera)', en: 'Plan Auto+ for a private buyer (waiting list)' }, f: (m, l) => { const a = ayudaEntrada(m); return !a ? T(l, 'depende del precio', 'depends on the price') : a.elegible ? eur(a.ayuda, l) : T(l, 'sin ayuda: pasa del tope de precio', 'none: over the price cap'); } },
  { id: 'neto', l: { es: 'Coste si se cobra la ayuda', en: 'Cost if the grant is paid' }, f: (m, l) => { const a = ayudaEntrada(m); return a ? eur(a.neto, l) : NP(l); } },
  { id: 'irpf', l: { es: 'Deducción máxima en la Renta si lo matriculas en 2026 (15 % de hasta 20.000 €)', en: 'Largest income-tax deduction if registered in 2026 (15% of up to €20,000)' }, f: (m, l) => { const p = entrada(m).precio; return p == null ? NP(l) : eur(deduccionCoche(p), l); } },
  { id: 'wltp', l: { es: 'Autonomía oficial (WLTP)', en: 'Official range (WLTP)' }, f: (m, l) => kmVersion(entrada(m), l) },
  { id: 'bateria', l: { es: 'Batería', en: 'Battery' }, f: bat },
  { id: 'consumo', l: { es: 'Consumo oficial (WLTP)', en: 'Official consumption (WLTP)' }, f: (m, l) => { const c = entrada(m).consumo; return c == null ? NP(l) : `${num(c, l, 1)} kWh/100 km`; } },
  { id: 'dc', l: { es: 'Carga rápida, potencia máxima', en: 'Fast charging, peak power' }, f: (m, l) => { const c = entrada(m).dc; return c == null ? NP(l) : `${num(c, l, d1(c))} kW${entrada(m).dcOpcional ? T(l, ', opcional', ', optional') : ''}`; } },
  { id: 'dcMin', l: { es: 'Carga rápida del 10 al 80 %', en: 'Fast charging from 10 to 80%' }, f: (m, l) => { const c = entrada(m).dcMin; return c == null ? NP(l) : `${num(c, l)} min`; } },
  { id: 'ac', l: { es: 'Carga en casa (corriente alterna)', en: 'Home charging (AC)' }, f: (m, l) => { const c = entrada(m).ac; return c == null ? NP(l) : `${num(c, l, d1(c))} kW`; } },
  { id: 'cv', l: { es: 'Potencia', en: 'Power' }, f: (m, l) => { const c = entrada(m).potenciaCv; return c == null ? NP(l) : T(l, `${num(c, l)} CV`, `${num(c, l)} hp`); } },
  { id: 'largo', l: { es: 'Largo', en: 'Length' }, f: (m, l) => (m.largo == null ? NP(l) : `${num(m.largo, l, 2)} m`) },
  { id: 'maletero', l: { es: 'Maletero', en: 'Boot' }, f: (m, l) => (m.maletero == null ? NP(l) : `${num(m.maletero, l)} l`) },
  { id: 'plazas', l: { es: 'Plazas', en: 'Seats' }, f: (m, l) => (m.plazas == null ? NP(l) : num(m.plazas, l)) },
  { id: 'lista', l: { es: 'En la Lista Blanca (montado en la UE)', en: 'On the white list (assembled in the EU)' }, f: listaBlanca },
  { id: 'ventas', l: { es: 'Matriculados en España, enero a noviembre de 2026', en: 'Registered in Spain, January to November 2026' }, f: (m, l) => (m.ventas == null ? T(l, 'fuera de la lista publicada', 'not in the published list') : num(m.ventas, l)) },
];
export const datosDe = (m: Modelo, l: Lang): Array<[string, string]> => DATOS.map((d) => [d.l[l], d.f(m, l)]);
export const filas = (ms: Modelo[], l: Lang): string[][] => DATOS.map((d) => [d.l[l], ...ms.map((m) => d.f(m, l))]);

type Id = 'plazas' | 'precio' | 'autonomia' | 'carga' | 'maletero' | 'consumo' | 'ayuda' | 'largo';
/** `menor` : gana el valor más bajo. */
const CRIT: Array<{ id: Id; menor: boolean; v: (m: Modelo) => number | null }> = [
  { id: 'precio', menor: true, v: (m) => m.tarifa },
  { id: 'autonomia', menor: false, v: (m) => entrada(m).wltp },
  { id: 'carga', menor: true, v: (m) => entrada(m).dcMin ?? null },
  { id: 'maletero', menor: false, v: (m) => m.maletero },
  { id: 'consumo', menor: true, v: (m) => entrada(m).consumo ?? null },
  { id: 'ayuda', menor: false, v: (m) => ayudaEntrada(m)?.ayuda ?? null },
  { id: 'plazas', menor: false, v: (m) => m.plazas },
  { id: 'largo', menor: true, v: (m) => m.largo },
];
/** Diferencia mínima para que un dato decida « para quién » es el coche ; por debajo se enseña, pero es casi igual.
 *  El largo varía poco entre coches : un 5 % ya son unos 20 cm. */
const NETO: Record<Id, number> = { plazas: 0.15, precio: 0.15, autonomia: 0.15, carga: 0.15, maletero: 0.15, consumo: 0.15, ayuda: 0.15, largo: 0.05 };
export interface Ganador { id: Id; titulo: string; m: Modelo; detalle: string; claro: boolean }
export function ganadores(ms: Modelo[], l: Lang): Ganador[] {
  const out: Ganador[] = [];
  for (const c of CRIT) {
    const w = ms.map(c.v); if (w.some((x) => x == null)) continue;
    const orden = (w as number[]).map((x, i) => ({ x, m: ms[i] })).sort((a, b) => (c.menor ? a.x - b.x : b.x - a.x));
    if (orden[0].x === orden[1].x) continue;
    const { x, m } = orden[0], y = orden[1].x, dif = Math.abs(x - y);
    if (c.id === 'largo' && dif < 0.05) continue; // menos de 5 cm no se nota al aparcar
    const [titulo, detalle] = ({
      precio: [T(l, 'Tarifa más baja', 'Lower list price'), T(l, `${eur(x, l)}, ${eur(dif, l)} menos, sin descuentos`, `${eur(x, l)}, ${eur(dif, l)} less, before discounts`)],
      autonomia: [T(l, 'Llega más lejos', 'Goes further'), T(l, `${km(x, l)} WLTP, ${km(dif, l)} más`, `${km(x, l)} WLTP, ${km(dif, l)} more`)],
      carga: [T(l, 'Carga rápida más corta', 'Shorter fast charge'), T(l, `del 10 al 80 % en ${num(x, l)} min, el otro en ${num(y, l)}`, `10 to 80% in ${num(x, l)} min, against ${num(y, l)}`)],
      maletero: [T(l, 'Más maletero', 'Bigger boot'), T(l, `${num(x, l)} litros frente a ${num(y, l)}`, `${num(x, l)} litres against ${num(y, l)}`)],
      consumo: [T(l, 'Gasta menos', 'Uses less'), T(l, `${num(x, l, 1)} kWh/100 km frente a ${num(y, l, 1)}`, `${num(x, l, 1)} kWh/100 km against ${num(y, l, 1)}`)],
      ayuda: [T(l, 'Más ayuda del Plan Auto+', 'More Plan Auto+ money'), T(l, `${eur(x, l)} frente a ${eur(y, l)}, si hay fondos`, `${eur(x, l)} against ${eur(y, l)}, if funds remain`)],
      plazas: [T(l, 'Más plazas', 'More seats'), T(l, `${num(x, l)} plazas frente a ${num(y, l)}`, `${num(x, l)} seats against ${num(y, l)}`)],
      largo: [T(l, 'Más fácil de aparcar', 'Easier to park'), T(l, `${num(x, l, 2)} m de largo frente a ${num(y, l, 2)}`, `${num(x, l, 2)} m long against ${num(y, l, 2)}`)],
    } as Record<Id, [string, string]>)[c.id];
    out.push({ id: c.id, titulo, m, detalle, claro: dif >= NETO[c.id] * Math.max(x, y) });
  }
  return out;
}
/** Criterios que no se deciden porque falta un dato comparable. */
export function sinDecidir(ms: Modelo[], l: Lang): string[] {
  const n: Record<Id, [string, string]> = { plazas: ['las plazas', 'seats'], precio: ['el precio (no hay tarifa de las dos versiones, y una oferta no se compara con una tarifa)', 'price (there is no list price for both versions, and an offer cannot be set against a list price)'], autonomia: ['la autonomía', 'range'], carga: ['el tiempo de carga rápida', 'fast-charging time'], maletero: ['el maletero', 'boot space'], consumo: ['el consumo', 'consumption'], ayuda: ['la ayuda', 'the grant'], largo: ['el largo', 'length'] };
  return CRIT.filter((c) => c.id !== 'ayuda' && ms.some((m) => c.v(m) == null)).map((c) => n[c.id][l === 'es' ? 0 : 1]);
}
const PERFIL: Record<Id, [string, string]> = {
  plazas: ['alguna vez tenéis que ir todos', 'you sometimes need every seat'],
  precio: ['lo primero es pagar menos', 'paying less comes first'], autonomia: ['haces viajes largos o no quieres cargar a menudo', 'you make long trips or want to charge less often'],
  carga: ['paras a menudo en cargadores rápidos', 'you often stop at rapid chargers'], maletero: ['llevas carrito, perro o maletas', 'you carry a pushchair, a dog or luggage'],
  consumo: ['haces muchos kilómetros al año y miras el recibo de la luz', 'you drive a lot every year and watch the electricity bill'], ayuda: ['', ''], largo: ['aparcas en la calle o en un garaje justo', 'you park on the street or in a tight garage'],
};
/** El consejo tiene que ser verdad también en términos absolutos : 265 km no son para viajar aunque el otro llegue a 225. */
const perfil = (g: Ganador, l: Lang) => {
  const v = entrada(g.m);
  if (g.id === 'autonomia' && v.wltp < 450) return T(l, 'quieres cargar con menos frecuencia', 'you want to charge less often');
  if (g.id === 'maletero' && (g.m.maletero ?? 0) < 400) return T(l, 'necesitas algo más de maletero', 'you need a bit more boot space');
  if (g.id === 'largo' && (g.m.largo ?? 9) > 4.4) return T(l, 'prefieres un coche algo más corto', 'you would rather have a slightly shorter car');
  return PERFIL[g.id][l === 'es' ? 0 : 1];
};
const une = (xs: string[], l: Lang) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')}${T(l, ' y ', ' and ')}${xs[xs.length - 1]}`);
export const paraQuien = (ms: Modelo[], l: Lang): Array<[Modelo, string]> => {
  const g = ganadores(ms, l);
  return ms.map((m) => {
    const p = g.filter((x) => x.claro && x.id !== 'ayuda' && x.m.id === m.id) /* el Plan Auto+ está sin fondos : no es un motivo de compra */.map((x) => perfil(x, l));
    if (p.length) return [m, T(l, `si ${une(p, l)}.`, `if ${une(p, l)}.`)];
    // Sin ventaja clara : se dice en qué gana por poco, para no contradecir el veredicto.
    const poco = g.filter((x) => x.m.id === m.id).map((x) => x.titulo.toLowerCase().replace('plan auto+', 'Plan Auto+'));
    return [m, poco.length ? T(l, `gana por poco: ${une(poco, l)}.`, `narrow leads: ${une(poco, l)}.`)
      : T(l, 'no gana en ninguna de estas cifras.', 'leads on none of these figures.')];
  });
};
export const clave = (ids: string[]) => [...ids].sort().join('|');
export const uneNombres = (ms: Modelo[], l: Lang) => une(ms.map(nombre), l);
