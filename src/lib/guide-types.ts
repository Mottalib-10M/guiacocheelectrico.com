/**
 * Una página = UN objeto de datos : texto en las dos lenguas, FAQ, la pregunta que responde su herramienta, fuentes.
 * Rutas, menú, pie, sitemap, esquemas y fuentes se leen de ahí. Las fichas de modelo se generan en content/fichas.ts.
 */
import type { Params } from './engine/params';
import type { Lang, Modelo } from './engine/autoplus';
import type { Modo } from '../components/ps/Herramienta';

export type { Lang };
export type Group = 'elegir' | 'modelos' | 'ayudas' | 'comparar';
export interface FAQ { q: string; a: string }

export interface Helpers {
  lang: Lang;
  a: (id: string, text: string) => string;
  num: (n: number, decimals?: number) => string;
  eur: (n: number, decimals?: number) => string;
  km: (n: number) => string;
  date: (iso: string) => string;
  table: (headers: string[], rows: string[][], caption?: string, align?: Array<'l' | 'r'>) => string;
  src: (key: string, text?: string) => string;
  P: Params;
  M: typeof import('./engine/autoplus');
}

export interface PageText {
  slug: string;
  nav: string;
  card: string;
  /** 50-60 caracteres, término clave en cabeza (§11). */
  title: string;
  /** 150-160 caracteres. */
  description: string;
  h1: string;
  intro: (h: Helpers) => string;
  /** Bloque citable : UN párrafo de al menos 120 palabras (§21). */
  resume: (h: Helpers) => string;
  faqs: (h: Helpers) => FAQ[];
  body: (h: Helpers) => string;
}

export interface PageDef {
  id: string;
  group: Group;
  order: number;
  modo: Modo;
  /** Ficha : el modelo fijado por la página. Categoría : las categorías que filtra la herramienta. */
  modelo?: string;
  duelo?: [string, string];
  categorias?: Modelo['categoria'][];
  soloUE?: boolean;
  /** Valor propio de la página en la herramienta (§9.3 : solo cambia el umbral de la página). */
  defaults?: { presupuesto?: number; orden?: 'precio' | 'neto' | 'autonomia' | 'eurkm' };
  sources: string[];
  related: string[];
  es: PageText;
  en: PageText;
}
export const defineGuide = (g: PageDef): PageDef => g;
