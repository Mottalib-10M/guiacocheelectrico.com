/** Todas las páginas de contenido : las de `src/content/pages/` y las fichas de modelo. */
import type { PageDef, Group } from './guide-types';
import { P } from './engine/params';
import { FICHAS } from '../content/fichas';
const mods = import.meta.glob<{ default: PageDef }>(['../content/pages/*.ts'], { eager: true });
const sueltas: PageDef[] = Object.entries(mods).map(([file, m]) => {
  const g = m.default;
  const base = file.split('/').pop()!.replace(/\.ts$/, '');
  if (g.id !== base) throw new Error(`${file}: id « ${g.id} » ≠ nombre del fichero`);
  return g;
});
export const PAGES: PageDef[] = [...sueltas, ...FICHAS].map((g) => {
  for (const s of g.sources) if (!(s in P.sources)) throw new Error(`${g.id}: fuente desconocida « ${s} »`);
  return g;
}).sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
export const GROUPS: Group[] = ['elegir', 'comparar', 'ayudas', 'modelos'];
export const pageById = (id: string) => PAGES.find((p) => p.id === id);
