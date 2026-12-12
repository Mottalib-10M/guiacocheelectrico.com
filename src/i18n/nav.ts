import { route, type Locale } from './routes';
import { PAGES, pageById, GROUPS } from '../lib/guides';
import type { Group } from '../lib/guide-types';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; sub?: string; links: NavLink[] }
type L2 = Record<Locale, string>;
const CORE: Record<string, L2> = {
  home: { es: 'Coches eléctricos en España', en: 'Electric cars in Spain' }, method: { es: 'Método y fuentes', en: 'Method and sources' }, about: { es: 'Quiénes somos', en: 'About' },
  widget: { es: 'Insertar la calculadora', en: 'Embed the calculator' }, contact: { es: 'Contacto', en: 'Contact' }, editorial: { es: 'Política editorial', en: 'Editorial policy' },
  privacy: { es: 'Privacidad', en: 'Privacy' }, terms: { es: 'Aviso legal', en: 'Legal notice' }, cookies: { es: 'Cookies', en: 'Cookies' },
};
/** Entradas de menú : una o dos palabras (§10.3). */
const GROUP_LABEL: Record<Group, L2> = { elegir: { es: 'Elegir', en: 'Choose' }, modelos: { es: 'Modelos', en: 'Models' }, ayudas: { es: 'Ayudas', en: 'Grants' }, comparar: { es: 'Comparar', en: 'Compare' } };
const GROUP_SUB: Record<Group, L2> = {
  elegir: { es: 'Baratos, pequeños, SUV, autonomía, precios, segunda mano', en: 'Cheap, small, SUVs, range, prices, used' },
  modelos: { es: 'Un modelo por ficha: precio, batería, carga y ayuda', en: 'One model per page: price, battery, charging, grant' },
  ayudas: { es: 'Programa Auto+ y coches fabricados en Europa', en: 'Programa Auto+ and cars made in Europe' },
  comparar: { es: 'Dos modelos cara a cara: precio, autonomía y ayuda', en: 'Two models head to head: price, range and grant' },
};
const GROUP_LONG: Record<Group, L2> = { elegir: { es: 'Elegir un coche eléctrico', en: 'Choosing an electric car' }, modelos: { es: 'Fichas de modelos', en: 'Model pages' }, ayudas: { es: 'Ayudas', en: 'Grants' }, comparar: { es: 'Comparativas', en: 'Comparisons' } };
export const label = (id: string, lang: Locale) => CORE[id]?.[lang] ?? pageById(id)?.[lang].nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
const inGroup = (g: Group, lang: Locale) => [...(g === 'elegir' ? ['home'] : []), ...PAGES.filter((p) => p.group === g).sort((a, b) => a.order - b.order).map((p) => p.id)].map((id) => link(id, lang));
export const navCategories = (lang: Locale, court = true): NavCategory[] => GROUPS.filter((g) => !court || g !== 'modelos').map((g) => ({ label: (court ? GROUP_LABEL : GROUP_LONG)[g][lang], sub: GROUP_SUB[g][lang], links: inGroup(g, lang) })).filter((c) => c.links.length);
export const navDirect = (lang: Locale): NavLink[] => [link('method', lang)];
export const footerColumns = (lang: Locale): NavCategory[] => [...navCategories(lang, false), { label: lang === 'es' ? 'El sitio' : 'Site', links: ['method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) }];
export const popularLinks = (_lang: Locale): NavLink[] => [];
/** Los modelos no se listan en el menú (máx. 7 enlaces por rubrica) : un solo selector « Tu modelo » lleva a su ficha. */
export const navChoix = (lang: Locale) => ({ label: lang === 'es' ? 'Ficha de un modelo' : 'Model page', choisir: lang === 'es' ? 'Elige un modelo' : 'Pick a model', options: PAGES.filter((p) => p.group === 'modelos').map((p) => ({ href: route(p.id, lang), label: p[lang].nav })).sort((a, b) => a.label.localeCompare(b.label)) });
