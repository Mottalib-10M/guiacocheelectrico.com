/**
 * Fichas de modelo : una página por coche, generada desde params.modelos + el párrafo propio de content/angulos.ts.
 * Las frases que dependen del dato las ELIGE el dato (Lista Blanca, tramo de precio, carga rápida, batería, plazas) :
 * dos fichas no comparten esqueleto de títulos (§6.4, regla 2 de las grandes familias). Solo en español.
 */
import type { PageDef, Helpers, FAQ } from '../lib/guide-types';
import { kmVersion, MODELOS, nombre, entrada, ayudaVersion, conPrecio, porInteres, type Modelo } from '../lib/engine/autoplus';
import { ANGULOS } from './angulos';
import { TERCERAS } from './terceras';

/** El primer candidato de 50-60 caracteres (título) o 150-160 (descripción) ; si ninguno cabe, el build falla. */
function cabe(cands: string[], min: number, max: number, id: string) {
  const ok = cands.find((c) => c.length >= min && c.length <= max);
  if (!ok) throw new Error(`${id}: ningún candidato entre ${min} y ${max} caracteres : ${cands.map((c) => `${c.length} «${c}»`).join(' | ')}`);
  return ok;
}

function ficha(m: Modelo, orden: number): PageDef {
  const A = ANGULOS[m.id];
  const v = entrada(m);
  const precio = conPrecio(m);
  const texto = () => {
    const n = nombre(m);
    const title = cabe([`${n} precio en España 2026: autonomía y ayuda`, `${n} precio 2026: autonomía, batería y Plan Auto+`, `${n} precio España 2026: autonomía, batería, ayuda`, `${n} 2026: precio en España, autonomía y Plan Auto+`, `${n} 2026 en España: precio, autonomía, carga y ayuda`, `${n} 2026: autonomía, batería y ayuda del Plan Auto+`, `${n} España 2026: precio, autonomía, batería y ayuda`], 50, 60, m.id);
    const a = ayudaVersion(m, v);
    const ay = precio ? a.ayuda : null;
    const fill = ['', ' Datos de 2026.', ' Fuentes oficiales y fechas.', ' Datos y fuentes de 2026.', ' Cada dato, con su fuente y su fecha.', ' Cada dato con su fuente oficial y su fecha.', ' Datos de diciembre de 2026, cada uno con su fuente.'];
    const bases = [ `${n} en España: precio que anuncia ${m.marca} y qué incluye, ${v.wltp} km WLTP, batería, carga y ayuda del Plan Auto+ calculada con el BOE.`, `${n} en España: el precio que anuncia ${m.marca} y su letra pequeña, ${v.wltp} km WLTP, batería, carga y la ayuda del Plan Auto+ según el BOE.`, `${n} en España: el precio de ${m.marca} y su letra pequeña, autonomía de ${v.wltp} km WLTP, batería, carga rápida y ayuda del Plan Auto+ según el BOE.` ];
    const desc = cabe(fill.flatMap((f) => bases.map((b) => b + f)), 150, 160, m.id);
    const preg: FAQ[] = [...A.preguntas, TERCERAS[m.id]].map(([q, ans]) => ({ q, a: ans }));
    return {
      slug: m.id, nav: n, card: `${precio ? `Desde ${v.precio?.toLocaleString('es-ES')} €` : 'Precio en el configurador'} · ${kmVersion(v, 'es')} WLTP`,
      title, description: desc,
      h1: `${n}: precio en España, autonomía y ayuda del Plan Auto+`,
      intro: (h: Helpers) => {
        const p = `<strong>${h.eur(v.precio ?? 0)}</strong>`, g = `<strong>${h.eur(ay ?? 0)}</strong>`, lb = m.listaBlanca;
        if (!precio) return `El precio del ${n} en España no está en la web de ${m.marca}. Cuando lo tengas, la ${h.a('plan-auto-plus', 'calculadora del Plan Auto+')} te dirá qué ayuda le correspondería.`;
        if (!a.elegible) return `El ${n} cuesta en España ${p} y pasa del tope del Plan Auto+: un particular no recibe ayuda.`;
        if (a.base > h.P.autoplus.criterios.limiteBajo) return `Con un precio de ${p} en España, el ${n} cae en el tramo bajo del Plan Auto+: ${g} para un particular, si la lista de espera avanza.`;
        if (lb?.bateria) return `El ${n} parte de ${p} en España y sumaría la ayuda completa, ${g}. Hoy esos fondos están agotados y solo queda lista de espera.`;
        if (lb) return `El precio del ${n} en España es de ${p}. Se monta en la UE, pero sin batería europea, y se quedaría en ${g} de ayuda, ahora en lista de espera.`;
        return `El ${n} cuesta ${p} en España${h.M.precioDudoso(m) ? `, según la web de ${m.marca}, que no aclara si resta alguna ayuda` : ' sin ayudas'}. El Plan Auto+ daría ${g} a un particular, pero el dinero de 2026 se ha acabado: solo queda apuntarse a la lista de espera.`;
      },
      resume: (_h: Helpers) => A.es,
      faqs: () => preg,
      body: (h: Helpers) => {
        const filas = m.versiones.map((x) => {
          const r = x.precio != null ? ayudaVersion(m, x) : null;
          return [x.nombre, x.precio != null ? h.eur(x.precio) : 'no publicado', h.M.kmVersion(x, 'es'), x.bateria != null ? `${h.num(x.bateria, 1)} kWh` : '–', x.dc != null ? `${h.num(x.dc)} kW` : '–', r ? (r.elegible ? h.eur(r.ayuda) : 'excluido') : '–'];
        });
        const tabla = h.table('Versión|Precio sin ayudas|WLTP|Batería|Carga rápida|Ayuda particular'.split('|'), filas,
          `${n}. Precios y datos de ${h.src(m.fuente, h.M.fuenteNombre(m, 'es'))}, leídos el ${h.date(m.leido)}; ayuda calculada con el Real Decreto 609/2026.`, ['l', 'r', 'r', 'r', 'r', 'r']);
        return `<h2>${`${n}: versiones y precio en España`}</h2>
${m.versiones.length > 1 ? tabla : ''}
<p>${m.precioNota.es}</p>`;
      },
    };
  };
  const rel = MODELOS.filter((x) => x.id !== m.id && x.categoria === m.categoria).slice(0, 2).map((x) => x.id);
  return { id: m.id, group: 'modelos', order: 10 + orden, tipo: 'ficha', modelo: m.id, sources: [...new Set([m.fuente, 'idae', 'ventas', 'boe_rd609', 'lista_blanca'])], related: ['precio-coche-electrico', 'plan-auto-plus', ...rel], es: texto() };
}

/** Solo los modelos con párrafo propio (los más buscados) tienen página ; los demás viven en el catálogo y en « Tu duelo ». */
export const FICHAS: PageDef[] = MODELOS.filter((m) => ANGULOS[m.id]).sort(porInteres).map((m, i) => ficha(m, i));
