/** Puntos fuertes y flojos de un modelo, solo con cifras : su puesto entre los modelos del catálogo (versiones de entrada).
 *  Primer tercio = fuerte, último tercio = flojo ; un dato sin publicar no se puntúa. */
import { MODELOS, entrada, num, eur, km, type Modelo, type Lang } from './engine/autoplus';
const K: Array<{ l: { es: string; en: string }; v: (m: Modelo) => number | null; menor: boolean; f: (n: number, l: Lang) => string }> = [
  { l: { es: 'Precio', en: 'Price' }, v: (m) => (m.financiado ? null : entrada(m).precio), menor: true, f: (n, l) => eur(n, l) },
  { l: { es: 'Autonomía', en: 'Range' }, v: (m) => entrada(m).wltp, menor: false, f: (n, l) => km(n, l) },
  { l: { es: 'Maletero', en: 'Boot' }, v: (m) => m.maletero, menor: false, f: (n, l) => `${num(n, l)} l` },
  { l: { es: 'Carga rápida', en: 'Fast charging' }, v: (m) => entrada(m).dc, menor: false, f: (n, l) => `${num(n, l, n % 1 ? 1 : 0)} kW` },
  { l: { es: 'Consumo', en: 'Consumption' }, v: (m) => entrada(m).consumo ?? null, menor: true, f: (n, l) => `${num(n, l, 1)} kWh/100 km` },
  { l: { es: 'Precio por km de autonomía', en: 'Price per km of range' }, v: (m) => { const v = entrada(m); return v.precio == null || m.financiado ? null : v.precio / v.wltp; }, menor: true, f: (n, l) => eur(n, l) },
];
export function fuertes(m: Modelo, l: Lang): Array<{ fuerte: boolean; titulo: string; valor: string; puesto: string }> {
  const out: Array<{ fuerte: boolean; titulo: string; valor: string; puesto: string }> = [];
  for (const k of K) {
    const x = k.v(m); if (x == null) continue;
    const todos = MODELOS.map(k.v).filter((y): y is number => y != null); const n = todos.length;
    const p = 1 + todos.filter((y) => (k.menor ? y < x : y > x)).length;
    if (p > n / 3 && p <= (2 * n) / 3) continue;
    out.push({ fuerte: p <= n / 3, titulo: k.l[l], valor: k.f(x, l), puesto: l === 'es' ? `${p}.º de ${n}` : `${p} of ${n}` });
  }
  return out;
}
