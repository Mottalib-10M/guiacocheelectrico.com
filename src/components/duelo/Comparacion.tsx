/** Dos o tres modelos frente a frente : fotos, veredicto, tabla y para quién. Lo usan los duelos escritos (HTML estático) y « Tu duelo ». */
import { nombre, entrada, eur, avisoPrecio, type Modelo, type Lang } from '../../lib/engine/autoplus';
import { filas, ganadores, sinDecidir, paraQuien, NP } from '../../lib/comparar';

const T = (l: Lang, es: string, en: string) => (l === 'es' ? es : en);
interface P { ms: Modelo[]; lang: Lang }

export function Cara({ ms, lang, enlaces = {} }: P & { enlaces?: Record<string, string> }) {
  return (
    <div className={`cara${ms.length === 3 ? ' tres' : ''}`}>
      {ms.map((m) => { const p = entrada(m).precio; const f = m.foto; return (
        <figure key={m.id}>
          <img src={`/fotos/${f.file}`} srcSet={`/fotos/480/${f.file} 480w, /fotos/${f.file} 800w`} sizes="(max-width: 700px) 48vw, 520px" width={800} height={450} alt={f.alt[lang]} decoding="async" />
          <figcaption>
            {enlaces[m.id] ? <a href={enlaces[m.id]} className="cara-nombre underline">{nombre(m)}</a> : <span className="cara-nombre">{nombre(m)}</span>}
            <span className="cara-precio">{p == null ? T(lang, 'precio sin publicar', 'price not published') : `${T(lang, 'desde', 'from')} ${eur(p, lang)}`}</span>
            <span className="block text-sm font-medium text-navy-900">{avisoPrecio(m, lang)}{m.tarifa != null && m.tarifa !== p && <>. {T(lang, 'Tarifa', 'List price')}: <b>{eur(m.tarifa, lang)}</b></>}</span>
            <span className="block text-xs text-navy-700">{T(lang, 'Foto', 'Photo')}: {f.autor}, <a href={f.licenciaUrl} rel="nofollow noopener" target="_blank" className="underline">{f.licencia}</a>, <a href={f.pagina} rel="nofollow noopener" target="_blank" className="underline">Commons</a></span>
          </figcaption>
        </figure>); })}
    </div>
  );
}
export function Veredicto({ ms, lang }: P) {
  const g = ganadores(ms, lang), no = sinDecidir(ms, lang);
  return (
    <>
      <ul className="veredicto">{g.map((x) => <li key={x.id}><span>{x.titulo}</span><b>{nombre(x.m)}</b><span>{x.detalle}</span></li>)}</ul>
      {no.length > 0 && <p className="mt-3 text-sm text-navy-800">{T(lang, 'Sin decidir, porque falta el dato de algún modelo: ', 'Left open, because a figure is missing for one of the cars: ')}{no.join(', ')}.</p>}
    </>
  );
}
export function Tabla({ ms, lang }: P) {
  return (
    <div className="comparativa" data-comparativa>
      <table className="w-full text-[15px]">
        <thead><tr><th scope="col"><span className="sr-only">{T(lang, 'Dato', 'Figure')}</span></th>{ms.map((m) => <th key={m.id} scope="col">{nombre(m)}</th>)}</tr></thead>
        <tbody>{filas(ms, lang).map(([k, ...xs]) => <tr key={k}><th scope="row">{k}</th>{xs.map((x, i) => <td key={i} className={x === NP(lang) ? 'nada' : undefined}>{x}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}
export function ParaQuien({ ms, lang }: P) {
  return <ul className="m-0 list-none space-y-2 p-0">{paraQuien(ms, lang).map(([m, t]) => <li key={m.id} className="border-l-4 border-[#F1BF00] pl-3"><strong>{nombre(m)}</strong>: {t}</li>)}</ul>;
}
