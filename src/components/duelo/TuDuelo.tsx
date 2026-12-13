/** « Tu duelo » : el lector elige dos o tres modelos. El estado va en la dirección (?a=…&b=…&c=…) para compartir el enlace ;
 *  la página es una sola (canónica sin parámetros). Si la pareja tiene un duelo escrito, se enlaza. */
import { useEffect, useState } from 'react';
import { MODELOS, nombre, type Lang } from '../../lib/engine/autoplus';
import { clave, uneNombres } from '../../lib/comparar';
import { Cara, Veredicto, Tabla, ParaQuien } from './Comparacion';

const OPS = [...MODELOS].sort((a, b) => nombre(a).localeCompare(nombre(b), 'es'));
const por = new Map(MODELOS.map((m) => [m.id, m]));
export default function TuDuelo({ lang, inicio, escritos, enlaces }: { lang: Lang; inicio: [string, string]; escritos: Record<string, [string, string]>; enlaces: Record<string, string> }) {
  const T = (es: string, en: string) => (lang === 'es' ? es : en);
  const [ids, setIds] = useState<string[]>(inicio);
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const u = [...new Set(['a', 'b', 'c'].map((k) => q.get(k)).filter((x): x is string => !!x && por.has(x)))];
    if (u.length === 1) u.push(por.get(u[0])!.id === inicio[0] ? inicio[1] : inicio[0]);
    if (u.length) setIds(u);
  }, []);
  const poner = (i: number, id: string) => {
    const n = [...ids]; if (id) n[i] = id; else n.splice(i, 1);
    setIds(n);
    history.replaceState(null, '', `${location.pathname}?${new URLSearchParams(n.map((x, j) => ['abc'[j], x]))}`);
  };
  const ms = ids.map((x) => por.get(x)!);
  const escrito = escritos[clave(ids)];
  const et = [T('Primer coche', 'First car'), T('Segundo coche', 'Second car'), T('Tercero (si quieres)', 'Third (optional)')];
  return (
    <div>
      <form className="filtros" onSubmit={(e) => e.preventDefault()} aria-label={T('Elegir los coches', 'Choose the cars')}>
        {et.map((l, i) => (
          <label key={l} className={i === 2 ? 'ancho' : undefined}>{l}
            <select value={ids[i] ?? ''} onChange={(e) => poner(i, e.currentTarget.value)}>
              {i === 2 && <option value="">{T('Ninguno', 'None')}</option>}
              {OPS.map((m) => <option key={m.id} value={m.id} disabled={ids[i] !== m.id && ids.includes(m.id)}>{nombre(m)}</option>)}
            </select>
          </label>))}
      </form>
      <div data-resultat aria-live="polite" className="mt-5"><Cara ms={ms} lang={lang} enlaces={enlaces} />
        {escrito && <p className="mt-4 rounded-lg bg-accent-50 px-4 py-3 font-medium">{T('Este duelo ya lo hemos escrito entero: ', 'We have written this one up in full: ')}<a href={escrito[1]} className="text-accent-600 underline">{escrito[0]}</a></p>}
      </div>
      <h2 className="mb-3 mt-8 text-2xl font-bold">{T('Quién gana en cada cosa', 'Who wins on what')}</h2>
      <Veredicto ms={ms} lang={lang} />
      <h2 className="mb-3 mt-8 text-2xl font-bold">{uneNombres(ms, lang)}{T(': los datos', ': the figures')}</h2>
      <Tabla ms={ms} lang={lang} />
      <h2 className="mb-3 mt-8 text-2xl font-bold">{T('Cuál te conviene', 'Which one suits you')}</h2>
      <ParaQuien ms={ms} lang={lang} />
      <p className="mt-5 text-sm text-navy-700">{T('Tu elección queda en la dirección de la página: cópiala para enviar el duelo a alguien.', 'Your choice is kept in the page address: copy it to send the comparison to someone.')}</p>
    </div>
  );
}
