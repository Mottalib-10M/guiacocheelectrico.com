/**
 * Una página = UN objeto de datos : texto en las dos lenguas, FAQ, la pregunta que responde su herramienta, fuentes.
 * Rutas, menú, pie, sitemap, esquemas y fuentes se leen de ahí. Las fichas de modelo se generan en content/fichas.ts.
 */
import type { Params } from './engine/params';
import type { Lang, Modelo, Categoria } from './engine/autoplus';

export type { Lang };
export type Group = 'elegir' | 'modelos' | 'ayudas' | 'comparar' | 'marcas';
export interface FAQ { q: string; a: string }

export interface Helpers {
  lang: Lang;
  a: (id: string, text: string) => string;
  num: (n: number, decimals?: number) => string;
  eur: (n: number, decimals?: number) => string;
  km: (n: number) => string;
  /** Centímetros entre dos largos en metros, restando lo que se lee (dos decimales). */
  cm: (a: number, b: number) => string;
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
  /** Contenido de la tarjeta de arriba en una página `guia`. */
  banda?: (h: Helpers) => string;
  faqs: (h: Helpers) => FAQ[];
  body: (h: Helpers) => string;
}

/** Qué enseña la página bajo el H1 (refundición del 2026-12-13) :
 *  ayuda / seminuevo = una herramienta (cada una en UNA sola página) ; lista = rejilla de modelos ; catalogo = todos los modelos ;
 *  renting / irpf = otra cuenta, también en una sola página ; guia = su propio contenido (`banda`) ;
 *  comparar = « Tu duelo » ; duelo = dos modelos cara a cara ; ficha = un modelo. */
export type Tipo = 'ayuda' | 'seminuevo' | 'renting' | 'irpf' | 'guia' | 'lista' | 'catalogo' | 'comparar' | 'duelo' | 'ficha';
export interface PageDef {
  id: string;
  group: Group;
  order: number;
  tipo: Tipo;
  modelo?: string;
  duelo?: [string, string];
  /** Lista : qué modelos entran y en qué orden salen. */
  filtro?: (m: Modelo) => boolean;
  orden?: 'interes' | 'precio' | 'wltp' | 'maletero';
  sources: string[];
  related: string[];
  es: PageText;
  /** Ausente : la página existe solo en español (tope de 100 páginas). */
  en?: PageText;
}
export type { Categoria };
export const defineGuide = (g: PageDef): PageDef => g;
