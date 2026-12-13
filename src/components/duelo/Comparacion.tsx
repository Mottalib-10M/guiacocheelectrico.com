/** Dos o tres modelos frente a frente : fotos, veredicto, tabla y para quién. Lo usan los duelos escritos (HTML estático) y « Tu duelo ». */
import type { ReactNode } from 'react';
import { nombre, entrada, maxAutonomia, ayudaEntrada, kmVersion, eur, avisoPrecio, type Modelo, type Lang } from '../../lib/engine/autoplus';
import { filas, ganadores, sinDecidir, paraQuien, NP } from '../../lib/comparar';

const T = (l: Lang, es: string, en: string) => (l === 'es' ? es : en);
interface P { ms: Modelo[]; lang: Lang }

/** Cabecera cara a cara : fotos del mismo ancho, textos centrados y « vs » entre las dos. */
export function Cara({ ms, lang, enlaces = {} }: P & { enlaces?: Record<string, string> }) {
  const figura = (m: Modelo) => {
    const f = m.foto, v = entrada(m), p = v.precio, a = ayudaEntrada(m);
    return (
      <figure key={m.id}>
        <img src={`/fotos/${f.file}`} srcSet={`/fotos/480/${f.file} 480w, /fotos/${f.file} 800w`} sizes="(max-width: 700px) 48vw, 520px" width={800} height={450} alt={f.alt[lang]} decoding="async" />
        <figcaption>
          {enlaces[m.id] ? <a href={enlaces[m.id]} className="cara-nombre underline">{nombre(m)}</a> : <span className="cara-nombre">{nombre(m)}</span>}
          <span className="cara-cifras">
            <span><b>{p == null ? '—' : eur(p, lang)}</b>{p == null ? T(lang, 'precio sin publicar', 'price not published') : T(lang, 'desde', 'from')}</span>
            <span><b>{kmVersion(v, lang)}</b>{T(lang, 'autonomía', 'range')}</span>
            <span><b>{a ? eur(a.ayuda, lang) : '—'}</b>{T(lang, 'ayuda agotada', 'grant, run out')}</span>
          </span>
          <span className="block text-sm font-medium text-navy-900">{avisoPrecio(m, lang)}{m.tarifa != null && m.tarifa !== p && <>. {T(lang, 'Tarifa', 'List price')}: <b>{eur(m.tarifa, lang)}</b></>}</span>
          <span className="block text-xs text-navy-700">{T(lang, 'Foto', 'Photo')}: {f.autor}, <a href={f.licenciaUrl} rel="nofollow noopener" target="_blank" className="underline">{f.licencia}</a>, <a href={f.pagina} rel="nofollow noopener" target="_blank" className="underline">Commons</a></span>
        </figcaption>
      </figure>
    );
  };
  return ms.length === 2
    ? <div className="cara">{figura(ms[0])}<span className="cara-vs" aria-hidden="true">vs</span>{figura(ms[1])}</div>
    : <div className="cara tres">{ms.map(figura)}</div>;
}
export function Veredicto({ ms, lang }: P) {
  const g = ganadores(ms, lang), no = sinDecidir(ms, lang), otras = ms.filter((m) => maxAutonomia(m).wltp > entrada(m).wltp);
  return (
    <>
      <ul className="veredicto">{g.map((x) => <li key={x.id}><span>{x.titulo}</span><b>{nombre(x.m)}</b><span>{x.detalle}</span></li>)}</ul>
      {otras.length > 0 && <p className="mt-3 font-medium">{otras.map((m) => { const v = maxAutonomia(m); return T(lang, `El ${nombre(m)} también se vende con más autonomía: ${v.nombre}, ${kmVersion(v, lang)}${v.precio ? `, desde ${eur(v.precio, lang)}` : ''}.`, `The ${nombre(m)} also comes with more range: ${v.nombre}, ${kmVersion(v, lang)}${v.precio ? `, from ${eur(v.precio, lang)}` : ''}.`); }).join(' ')}</p>}
      {no.length > 0 && <p className="mt-3 text-sm text-navy-800">{T(lang, 'Sin decidir, porque falta el dato de algún modelo: ', 'Left open, because a figure is missing for one of the cars: ')}{no.join(', ')}.</p>}
    </>
  );
}
/** Simétrica : con dos modelos, el dato en el centro y un coche a cada lado ; con tres, o en el teléfono, el dato centrado encima. */
export function Tabla({ ms, lang }: P) {
  const fila = (dato: ReactNode, xs: ReactNode[]) => (ms.length === 2 ? <>{xs[0]}{dato}{xs[1]}</> : <>{dato}{xs}</>);
  return (
    <div className={`comparativa${ms.length === 3 ? ' tres' : ''}`} data-comparativa>
      <table className="w-full" data-pas-de-fiches>
        <thead><tr>{fila(<th scope="col" className="dato"><span className="sr-only">{T(lang, 'Dato', 'Figure')}</span></th>, ms.map((m) => <th key={m.id} scope="col">{nombre(m)}</th>))}</tr></thead>
        <tbody>{filas(ms, lang).map(([k, ...xs]) => <tr key={k}>{fila(<th scope="row" className="dato">{k}</th>, xs.map((x, i) => <td key={i} className={x === NP(lang) ? 'nada' : undefined}>{x}</td>))}</tr>)}</tbody>
      </table>
    </div>
  );
}
/** `frases` : las de un duelo escrito ; sin ellas, la regla automática (« Tu duelo »). */
export function ParaQuien({ ms, lang, frases }: P & { frases?: string[] }) {
  const xs: Array<[Modelo, string]> = frases ? ms.map((m, i) => [m, frases[i]]) : paraQuien(ms, lang);
  return <ul className="m-0 list-none space-y-2 p-0">{xs.map(([m, t]) => <li key={m.id} className="border-l-4 border-[#F1BF00] pl-3"><strong>{nombre(m)}</strong>: {t}</li>)}</ul>;
}
