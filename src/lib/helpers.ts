/** Herramientas de escritura (`Helpers`) pasadas al cuerpo de cada página. */
import { route, ROUTES, type Locale } from '../i18n/routes';
import { hrefModelo } from './guides';
import { P } from './engine/params';
import * as M from './engine/autoplus';
import type { Helpers } from './guide-types';

const S = P.sources as Record<string, { url: string; label: Record<string, string> }>;

export function helpers(lang: Locale): Helpers {
  return {
    lang, P, M,
    a: (id, text) => (M.MODELOS.some((m) => m.id === id) ? `<a href="${hrefModelo(id, lang)}">${text}</a>` : ROUTES.some((r) => r.id === id && r.paths[lang]) ? `<a href="${route(id, lang)}">${text}</a>` : text),
    num: (n, d = 0) => M.num(n, lang, d),
    eur: (n, d = 0) => M.eur(n, lang, d),
    km: (n) => M.km(n, lang),
    cm: (a, b) => M.num(M.cm(a, b), lang),
    date: (iso) => M.fecha(iso, lang),
    src: (key, text) => {
      const s = S[key]; if (!s) throw new Error(`fuente desconocida ${key}`);
      return `<a href="${s.url}" target="_blank" rel="nofollow noopener noreferrer">${text ?? s.label[lang]}</a>`;
    },
    table: (headers, rows, caption, align = []) => {
      const al = (i: number) => (align[i] === 'r' ? 'text-right' : 'text-left');
      return `<div class="not-prose my-6 overflow-x-auto"><table class="w-full text-sm">${caption ? `<caption class="mb-2 text-left text-sm text-navy-800">${caption}</caption>` : ''}<thead><tr>${headers.map((h, i) => `<th scope="col" class="border-b-2 border-accent-500 px-3 py-2 font-semibold text-navy-900 ${al(i)}">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => `<td class="tabular-nums border-b border-navy-100 px-3 py-2 text-navy-800 ${al(i)}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    },
  };
}
