import { route, type Locale } from './routes';
import { PAGES, pageById, GROUPS, texto } from '../lib/guides';
import type { Group } from '../lib/guide-types';
import { modelo, nombre } from '../lib/engine/autoplus';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; sub?: string; links: NavLink[] }
type L2 = Record<Locale, string>;
const CORE: Record<string, L2> = {
  home: { es: 'Coches eléctricos en España', en: 'Electric cars in Spain' }, method: { es: 'Método y fuentes', en: 'Method and sources' }, about: { es: 'Quiénes somos', en: 'About' },
  widget: { es: 'Insertar la calculadora', en: 'Embed the calculator' }, contact: { es: 'Contacto', en: 'Contact' }, editorial: { es: 'Política editorial', en: 'Editorial policy' },
  privacy: { es: 'Privacidad', en: 'Privacy' }, terms: { es: 'Aviso legal', en: 'Legal notice' }, cookies: { es: 'Cookies', en: 'Cookies' },
};
/** Entradas de menú : una o dos palabras (§10.3). Modelos y marcas van en el catálogo, no en el menú (máx. 7 enlaces por rúbrica). */
const GROUP_LABEL: Record<Group, L2> = { modelos: { es: 'Modelos', en: 'Models' }, elegir: { es: 'Elegir', en: 'Choose' }, comparar: { es: 'Comparar', en: 'Compare' }, marcas: { es: 'Marcas', en: 'Brands' }, ayudas: { es: 'Ayudas y renting', en: 'Grants' } };
const GROUP_SUB: Record<Group, L2> = {
  modelos: { es: 'El catálogo entero y los más buscados', en: 'The full catalogue and the most searched' },
  elegir: { es: 'Por precio, tamaño, autonomía o uso', en: 'By price, size, range or use' },
  comparar: { es: 'Dos o tres coches cara a cara', en: 'Two or three cars side by side' },
  marcas: { es: 'Todos los eléctricos de una marca', en: 'Every electric car of one brand' },
  ayudas: { es: 'Renta, Plan Auto+ y renting o compra', en: 'Plan Auto+ and cars made in Europe' },
};
const MAX = 7;
export const label = (id: string, lang: Locale) => CORE[id]?.[lang] ?? (pageById(id) ? texto(pageById(id)!, lang).nav : id);
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
const inGroup = (g: Group, lang: Locale) => PAGES.filter((p) => p.group === g && p[lang]).map((p) => p.id).map((id) => link(id, lang));
export const navCategories = (lang: Locale): NavCategory[] => GROUPS.map((g) => ({ label: GROUP_LABEL[g][lang], sub: GROUP_SUB[g][lang], links: [...inGroup(g, lang).slice(0, MAX), ...(g === 'ayudas' ? [link('method', lang)] : [])] })).filter((c) => c.links.length);
export const navDirect = (_lang: Locale): NavLink[] => [];
/** Lista « Elige un modelo » del menú : los modelos con ficha, por orden alfabético. */
export const navChoix = (lang: Locale) => {
  const options = PAGES.filter((p) => p.modelo && p[lang]).map((p) => ({ href: route(p.id, lang), label: nombre(modelo(p.modelo!)) })).sort((a, b) => a.label.localeCompare(b.label, 'es'));
  return options.length ? { label: 'Tu modelo', choisir: 'Elige un modelo', options } : null; // las fichas solo existen en español
};
/** Pie : todas las páginas, para que cada una tenga un enlace interno en todo el sitio. */
export const footerColumns = (lang: Locale): NavCategory[] => [...GROUPS.map((g) => ({ label: GROUP_LABEL[g][lang], links: inGroup(g, lang) })).filter((c) => c.links.length), { label: lang === 'es' ? 'El sitio' : 'Site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) }];
export const popularLinks = (_lang: Locale): NavLink[] => [];
