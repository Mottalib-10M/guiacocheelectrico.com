/** Todas las páginas de contenido : las de `src/content/pages/` y las fichas de modelo. */
import type { PageDef, Group } from './guide-types';
import { P } from './engine/params';
import { FICHAS } from '../content/fichas';
import { clave } from './comparar';
const mods = import.meta.glob<{ default: PageDef }>(['../content/pages/*.ts', '../content/duelos/*.ts'], { eager: true });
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
export const GROUPS: Group[] = ['modelos', 'elegir', 'comparar', 'marcas', 'ayudas'];
export const pageById = (id: string) => PAGES.find((p) => p.id === id);
/** El texto de una página en una lengua ; en español si no está traducida (solo para su nombre en un enlace). */
export const texto = (p: PageDef, lang: 'es' | 'en') => p[lang] ?? p.es;
export const tieneFicha = (id: string, lang: 'es' | 'en') => !!pageById(id)?.[lang];
/** Un modelo lleva a su ficha si existe en esa lengua ; si no, a su tarjeta del catálogo, con los datos abiertos. */
export const hrefModelo = (id: string, lang: 'es' | 'en') => { const t = pageById(id)?.[lang]; const c = texto(pageById('todos-los-modelos')!, lang); return t ? `/${lang}/${t.slug}/` : `/${lang}/${c.slug}/#${id}`; };
export const DUELOS = PAGES.filter((p) => p.duelo);
export const duelosCon = (id: string, lang: 'es' | 'en') => DUELOS.filter((p) => p[lang] && p.duelo!.includes(id));
/** Duelos escritos, por pareja : la herramienta « Tu duelo » enlaza con el que exista. */
export const escritos = (lang: 'es' | 'en') => Object.fromEntries(DUELOS.filter((p) => p[lang]).map((p) => [clave(p.duelo!), [p[lang]!.nav, `/${lang}/${p[lang]!.slug}/`] as [string, string]]));
export const MARCAS = PAGES.filter((p) => p.group === 'marcas');
