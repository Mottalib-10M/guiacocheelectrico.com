/**
 * Guía Coche Eléctrico : una herramienta, una pregunta por página (MASTERFACTORY §9.3). `modo` dice qué pregunta hace la
 * página. Cada cifra sale de lib/engine/autoplus.ts (Real Decreto 609/2026) y de los precios leídos en la web de la marca.
 * Primer render = el ejemplo único del sitio (params.exemple) : nada se lee de la URL ni de la fecha antes de montar (§17.5).
 * shortcut: sin enlace compartible (url-state no usado) ; añadirlo si los lectores lo piden.
 */
import { useEffect, useState, type ReactNode } from 'react';
import SelectField from '../ui/SelectField';
import NumberField from '../ui/NumberField';
import { Shell, Head, Rows, Note, EtapeSuivante } from '../calc/kit';
import { REPLI, Chevron } from '../calc/MiniSim';
import { P } from '../../lib/engine/params';
import { annoncerSaisie } from '../../lib/mini-etat';
import * as M from '../../lib/engine/autoplus';
import type { Lang, Comprador, Tipo, Modelo } from '../../lib/engine/autoplus';

export type Modo = 'ayuda' | 'ficha' | 'lista' | 'duelo' | 'seminuevo' | 'autonomia';
interface Props {
  id: string; lang: Lang; modo: Modo; methodHref?: string;
  /** Ficha : modelo fijado. Duelo : los dos modelos de la página. Lista : categorías y solo Lista Blanca. */
  modelo?: string; duelo?: [string, string]; categorias?: Modelo['categoria'][]; soloUE?: boolean;
  /** Enlaces a las fichas, por id de modelo (la herramienta no conoce las rutas). */
  fichas?: Record<string, string>;
  suite?: [string, string];
  defaults?: { presupuesto?: number; orden?: M.Orden };
}
const EX = P.exemple.valeurs;
type Fila = [string, string] | [string, string, boolean];
const OTRO = 'otro';

function Botones({ id, label, options, value, onChange, help }: { id: string; label: string; options: Array<[string, string]>; value: string; onChange: (v: string) => void; help?: string }) {
  return (
    <div className="grid grid-rows-subgrid row-span-3 content-start gap-y-0 sm:col-span-2">
      <p aria-hidden="true" className="mb-1 block text-sm font-medium text-navy-700">{label}</p>
      <fieldset className="self-start"><legend className="sr-only">{label}</legend>
        <div data-boutons className={`grid gap-2 ${options.length === 2 ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-3'}`}>
          {options.map(([v, l]) => (
            <button key={v} id={`${id}-${v}`} type="button" data-choix={v} aria-pressed={v === value} onClick={() => onChange(v)}
              className={`min-h-12 rounded-lg border px-3 py-2 text-left text-sm font-medium ${v === value ? 'border-accent-600 bg-accent-600 text-white' : 'border-navy-300 bg-white text-navy-900 hover:border-accent-500'}`}>{l}</button>
          ))}
        </div>
      </fieldset>
      {help ? <p id={`${id}-help`} className="mt-1 text-sm text-navy-700">{help}</p> : <span />}
    </div>
  );
}

export default function Herramienta({ id, lang, modo, methodHref, modelo, duelo, categorias, soloUE, fichas = {}, suite, defaults = {} }: Props) {
  const T = (es: string, en: string) => (lang === 'es' ? es : en);
  const $ = (n: number) => M.eur(n, lang);
  const tag = lang === 'es' ? 'es-ES' : 'en-GB';
  const inicial = modelo ?? EX.modelo;
  const [car, setCar] = useState<string>(inicial);
  const [ver, setVer] = useState<number>(0);
  const [precio, setPrecio] = useState<number>(M.entrada(M.modelo(inicial)).precio ?? 0);
  const [descuento, setDescuento] = useState<number>(EX.descuento);
  const [comprador, setComprador] = useState<Comprador>(EX.comprador as Comprador);
  const [tipo, setTipo] = useState<Tipo>('BEV');
  const [montaje, setMontaje] = useState('no');
  const [bateria, setBateria] = useState('no');
  const [presupuesto, setPresupuesto] = useState<number>(defaults.presupuesto ?? EX.presupuesto);
  const [minKm, setMinKm] = useState<number>(0);
  const [orden, setOrden] = useState<M.Orden>(defaults.orden ?? 'precio');
  const [a, setA] = useState<string>(duelo?.[0] ?? EX.modelo);
  const [b, setB] = useState<string>(duelo?.[1] ?? EX.comparar);
  const [kmDia, setKmDia] = useState<number>(EX.kmDia);
  const [matric, setMatric] = useState<number>(EX.mesesMatriculacion);
  const [concesionario, setConcesionario] = useState('si');
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const t = (k: string) => setTouched((x) => (x[k] ? x : { ...x, [k]: true }));
  useEffect(() => { if (Object.keys(touched).length) annoncerSaisie(''); }, [touched]);

  const m = car === OTRO ? null : M.modelo(car);
  const v = m ? m.versiones[Math.min(ver, m.versiones.length - 1)] : null;
  const N = (k: string, label: string, value: number, set: (n: number) => void, unit: string, max: number, help: string) =>
    <NumberField id={`${id}-${k}`} lang={tag} label={label} value={value} unit={unit} max={max} onChange={(x) => { t(k); set(x); }} help={help} />;
  const opcionesModelo = (conOtro: boolean) => [...M.lista({ orden: 'precio', todos: conOtro || modo === 'ficha' }).map((r) => ({ value: r.m.id, label: r.sinPrecio ? `${M.nombre(r.m)} · ${T('precio no publicado', 'price not published')}` : `${M.nombre(r.m)} · ${T('desde', 'from')} ${$(r.v.precio)}` })), ...(conOtro ? [{ value: OTRO, label: T('Otro coche (escribe su precio)', 'Another car (type its price)') }] : [])];
  const elegirCoche = (x: string) => { t('car'); setCar(x); setVer(0); if (x !== OTRO) setPrecio(M.entrada(M.modelo(x)).precio ?? 0); };
  const privacidad = T('Estimación indicativa: no sustituye la decisión del Ministerio de Industria y Turismo. Sin registro: lo que escribes se queda en esta página.', 'Indicative estimate: it does not replace the decision of the Ministry of Industry and Tourism. No sign-up: what you type stays on this page.');
  const detalles = (rows: Fila[], extra?: ReactNode) => (
    <>
      <Note>{privacidad}</Note>
      <details data-details className="group mt-3 border-t border-navy-200 pt-3 text-sm">
        <summary className={REPLI}>{T('Detalle del cálculo', 'How the figure is built')}<Chevron /></summary>
        <Rows rows={rows} />
        {extra}
        <Note>{T('Cómo se calcula: ', 'How it is worked out: ')}{methodHref ? <a href={methodHref} className="underline">{T('método y fuentes', 'method and sources')}</a> : T('ver la página del método', 'see the method page')}.</Note>
      </details>
    </>
  );
  const fondos = T(`Fondos de 2026 para particulares superados: ${M.num(P.autoplus.estado.l1Solicitado / 1e6, lang, 1)} millones pedidos para ${M.num(P.autoplus.convocatoria2026.linea1Presupuesto / 1e6, lang)} (panel del Ministerio, ${M.fecha(P.autoplus.estado.panelFecha, lang)}). Las solicitudes nuevas van a lista de espera, sin derecho a cobrar.`, `2026 funds for private buyers exceeded: €${M.num(P.autoplus.estado.l1Solicitado / 1e6, lang, 1)} million requested for €${M.num(P.autoplus.convocatoria2026.linea1Presupuesto / 1e6, lang)} million (ministry panel, ${M.fecha(P.autoplus.estado.panelFecha, lang)}). New applications go on a waiting list, with no right to payment.`);
  const compradorCampo = <Botones id={`${id}-comprador`} label={T('¿Quién compra?', 'Who is buying?')} value={comprador} onChange={(x) => { t('comprador'); setComprador(x as Comprador); }}
    options={[['particular', T('Particular', 'Private buyer')], ['autonomo', T('Autónomo o microempresa', 'Self-employed or micro-firm')], ['empresa', T('Otra empresa', 'Larger company')]]}
    help={T(`Ayuda máxima de un turismo: ${$(M.maximoM1(comprador))}.`, `Top grant for a car: ${$(M.maximoM1(comprador))}.`)} />;
  const filasAyuda = (r: ReturnType<typeof M.calculoCompra>): Fila[] => [
    [T('Base de la ayuda (sin IVA, tras descuentos)', 'Grant basis (before VAT, after discounts)'), $(r.base)],
    [T('Eléctrico', 'Electric'), $(r.e1)],
    [T('Económico (precio)', 'Affordable (price)'), $(r.e2)],
    [T('Montado en la UE', 'Assembled in the EU'), $(r.e3montaje)],
    [T('Batería europea', 'European battery'), $(r.e3bateria)],
    [T('Ayuda (tope de la categoría)', 'Grant (category cap)'), $(r.ayuda), true],
  ];

  let form: ReactNode; let result: ReactNode; let suppose = '';
  const champs: Array<{ options?: unknown }> = [];
  const G = (...f: ReactNode[]) => <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">{f}</div>;

  if (modo === 'ayuda' || modo === 'ficha') {
    const tipoEf: Tipo = m ? m.tipo : tipo;
    const mUE = m ? !!m.listaBlanca?.montaje : montaje === 'si';
    const bUE = m ? !!m.listaBlanca?.bateria : bateria === 'si';
    const r = M.calculoCompra({ precioConIva: precio, descuentoSinIva: descuento, tipo: tipoEf, montajeUE: mUE, bateriaUE: bUE, comprador, plazas: m?.plazas });
    const nom = m ? `${M.nombre(m)}${v && m.versiones.length > 1 ? ` ${v.nombre}` : ''}` : T('tu coche', 'your car');
    const campos: ReactNode[] = [];
    if (modo === 'ayuda') campos.push(<SelectField key="car" id={`${id}-car`} label={T('Coche', 'Car')} value={car} onChange={elegirCoche} options={opcionesModelo(true)} help={m ? T(`Precio leído en la web de ${m.marca} el ${M.fecha(m.leido, lang)}.`, `Price read on ${m.marca}’s Spanish site on ${M.fecha(m.leido, lang)}.`) : T('Escribe abajo el precio del presupuesto.', 'Type the price on your quote below.')} />);
    if (m && m.versiones.length > 1) campos.push(<SelectField key="ver" id={`${id}-ver`} label={T('Versión', 'Version')} value={String(ver)} onChange={(x) => { t('ver'); setVer(Number(x)); setPrecio(m.versiones[Number(x)].precio ?? 0); }} options={m.versiones.map((x, i) => ({ value: String(i), label: x.precio == null ? x.nombre : `${x.nombre} · ${$(x.precio)}` }))} help={T('Precio sin ayudas, con IVA.', 'Price before grants, VAT included.')} />);
    campos.push(N('precio', T('Precio con IVA, sin ayudas', 'Price with VAT, before grants'), precio, setPrecio, '€', 500000, T('El precio de la marca con su promoción, antes de restar el Programa Auto+.', 'The brand’s price with its promotion, before taking off the grant.')));
    campos.push(N('descuento', T('Descuento extra del concesionario, sin IVA', 'Extra dealer discount, before VAT'), descuento, setDescuento, '€', 100000, T('Déjalo en 0 si el precio ya incluye la promoción de la marca.', 'Leave 0 if the price already includes the brand’s promotion.')));
    campos.push(compradorCampo);
    if (!m) campos.push(
      <Botones key="tipo" id={`${id}-tipo`} label={T('Tipo de coche', 'Type of car')} value={tipo} onChange={(x) => { t('tipo'); setTipo(x as Tipo); }} options={[['BEV', T('100 % eléctrico', 'Fully electric')], ['PHEV', T('Híbrido enchufable o autonomía extendida', 'Plug-in hybrid or range extender')]]} />,
      <Botones key="montaje" id={`${id}-montaje`} label={T('¿Está en la Lista Blanca (montado en la UE)?', 'On the white list (assembled in the EU)?')} value={montaje} onChange={(x) => { t('montaje'); setMontaje(x); }} options={[['no', T('No o no lo sé', 'No or not sure')], ['si', T('Sí', 'Yes')]]} />,
      <Botones key="bateria" id={`${id}-bateria`} label={T('¿Lista Blanca con batería europea?', 'White list with European battery?')} value={bateria} onChange={(x) => { t('bateria'); setBateria(x); }} options={[['no', T('No o no lo sé', 'No or not sure')], ['si', T('Sí', 'Yes')]]} />,
    );
    form = G(...campos);
    champs.push({ options: [] }, {}, {}, { options: [] });
    suppose = T(`Ejemplo: ${M.nombre(M.modelo(EX.modelo))} a precio de marca, comprado por un particular`, `Example: ${M.nombre(M.modelo(EX.modelo))} at the brand’s price, bought by a private buyer`);
    const ue = m ? (m.listaBlanca ? (m.listaBlanca.bateria ? T('En la Lista Blanca con batería europea', 'On the white list with a European battery') : T('En la Lista Blanca, batería no europea', 'On the white list, battery not European')) : T('No figura en la Lista Blanca', 'Not on the white list')) : '';
    result = precio <= 0 ? <>
      <Head label={T(`Programa Auto+ · ${nom}`, `Programa Auto+ · ${nom}`)} value={T('Escribe el precio', 'Type the price')} sub={m && !M.conPrecio(m) ? T(`${m.marca} no publica el precio fuera de su configurador: escríbelo para ver la ayuda.`, `${m.marca} only shows the price in its configurator: type it to see the grant.`) : T('Sin precio no hay nada que calcular.', 'Without a price there is nothing to work out.')} />
      <Note>{privacidad}</Note>
      <Rows rows={[[T(`Hasta ${$(P.autoplus.criterios.limiteBajo * (1 + P.autoplus.iva))} con IVA`, `Up to ${$(P.autoplus.criterios.limiteBajo * (1 + P.autoplus.iva))} with VAT`), $(M.ayudaAutoPlus({ precioSinImpuestos: P.autoplus.criterios.limiteBajo, tipo: tipoEf, montajeUE: mUE, bateriaUE: bUE, comprador }).ayuda)], [T(`Hasta ${$(P.autoplus.criterios.limiteAlto * (1 + P.autoplus.iva))} con IVA`, `Up to ${$(P.autoplus.criterios.limiteAlto * (1 + P.autoplus.iva))} with VAT`), $(M.ayudaAutoPlus({ precioSinImpuestos: P.autoplus.criterios.limiteAlto, tipo: tipoEf, montajeUE: mUE, bateriaUE: bUE, comprador }).ayuda)]]} />
      <Note>{fondos}</Note>
    </> : r.elegible ? <>
      <Head label={T(`Programa Auto+ · ${nom}`, `Programa Auto+ · ${nom}`)} value={$(r.ayuda)} sub={T(`${M.pct(r.pct, lang)} de ${$(r.maximo)}. Pagarías ${$(r.factura)} en el concesionario; la ayuda llega después por transferencia, si hay fondos.`, `${M.pct(r.pct, lang)} of ${$(r.maximo)}. You would pay ${$(r.factura)} at the dealer; the grant comes later by bank transfer, if funds remain.`)} />
      <Rows rows={[[T('Coste tras la ayuda', 'Cost after the grant'), $(r.neto), true], ...(m ? [[T('Lista Blanca (2 dic. 2026)', 'White list (2 Dec 2026)'), ue] as Fila] : [])]} />
      <Note>{fondos}</Note>
      {suite && <EtapeSuivante texte={T('Compara con otros modelos:', 'Compare with other models:')} lien={suite} />}
      {detalles(filasAyuda(r))}
    </> : <>
      <Head label={T(`Programa Auto+ · ${nom}`, `Programa Auto+ · ${nom}`)} value={T('Sin ayuda', 'No grant')} sub={T(`Sin IVA y tras descuentos el precio queda en ${$(r.base)}: por encima de ${$(P.autoplus.criterios.limiteAlto)} un turismo no tiene ayuda.`, `Before VAT and after discounts the price is ${$(r.base)}: above ${$(P.autoplus.criterios.limiteAlto)} a car gets no grant.`)} />
      <Note>{T('Un descuento mayor o una versión más barata pueden bajar la base por debajo del tope.', 'A bigger discount or a cheaper version can bring the basis under the cap.')}</Note>
      {detalles([[T('Base de la ayuda', 'Grant basis'), $(r.base)], [T('Tope de precio sin IVA', 'Price cap before VAT'), $(P.autoplus.criterios.limiteAlto)]])}
    </>;
  } else if (modo === 'lista') {
    const filas = M.lista({ orden, categoria: categorias, presupuesto, minKm }).filter((x) => !soloUE || x.m.listaBlanca);
    form = G(
      N('presupuesto', T('Presupuesto máximo, con IVA', 'Maximum budget, VAT included'), presupuesto, setPresupuesto, '€', 500000, T('Precio de marca antes de la ayuda.', 'Brand price before the grant.')),
      N('minkm', T('Autonomía WLTP mínima', 'Minimum WLTP range'), minKm, setMinKm, 'km', 2000, T('0 para ver todos.', '0 to see them all.')),
      <SelectField key="orden" id={`${id}-orden`} label={T('Ordenar por', 'Sort by')} value={orden} onChange={(x) => { t('orden'); setOrden(x as M.Orden); }} options={[{ value: 'precio', label: T('Precio de marca', 'Brand price') }, { value: 'neto', label: T('Coste tras la ayuda', 'Cost after the grant') }, { value: 'autonomia', label: T('Autonomía WLTP', 'WLTP range') }, { value: 'eurkm', label: T('Euros por km de autonomía', 'Euros per km of range') }]} />,
    );
    champs.push({}, {}, { options: [] });
    suppose = T(`Ejemplo: presupuesto de ${$(defaults.presupuesto ?? EX.presupuesto)}, compra de un particular`, `Example: budget of ${$(defaults.presupuesto ?? EX.presupuesto)}, private buyer`);
    const primero = filas[0];
    result = filas.length ? <>
      <Head label={T(`${filas.length === 1 ? 'Un modelo' : `${filas.length} modelos`} dentro del presupuesto`, `${filas.length === 1 ? 'One model' : `${filas.length} models`} within budget`)} value={M.nombre(primero.m)} rappel={M.nombre(primero.m)} sub={T(`${$(primero.v.precio)} de marca, ${M.km(primero.autonomia, lang)} WLTP, ayuda estimada ${$(primero.ayuda)}.`, `${$(primero.v.precio)} brand price, ${M.km(primero.autonomia, lang)} WLTP, estimated grant ${$(primero.ayuda)}.`)} />
      <ol className="mt-4 space-y-2 text-sm">{filas.slice(0, 8).map((x) => (
        <li key={x.m.id} className="flex items-baseline justify-between gap-3 border-b border-navy-200 pb-2">
          <span>{fichas[x.m.id] ? <a href={fichas[x.m.id]} className="font-semibold text-accent-700 underline">{M.nombre(x.m)}</a> : <span className="font-semibold">{M.nombre(x.m)}</span>}<span className="block text-navy-700">{M.km(x.autonomia, lang)} · {T('ayuda', 'grant')} {$(x.ayuda)}</span></span>
          <span className="tabular-nums shrink-0 text-right font-semibold">{$(orden === 'neto' ? x.neto : x.v.precio)}</span>
        </li>))}</ol>
      <Note>{fondos}</Note>
      {detalles([[T('Precio', 'Price'), T('el más barato que anuncia la marca, con IVA, sin ayudas', 'the cheapest the brand advertises, VAT included, before grants')], [T('Ayuda', 'Grant'), T('particular, fórmula del Real Decreto 609/2026', 'private buyer, Royal Decree 609/2026 formula')]])}
    </> : <>
      <Head label={T('Modelos dentro del presupuesto', 'Models within budget')} value={T('Ninguno', 'None')} sub={T('Sube el presupuesto o baja la autonomía mínima.', 'Raise the budget or lower the minimum range.')} />
      {detalles([[T('Presupuesto', 'Budget'), $(presupuesto)], [T('Autonomía mínima', 'Minimum range'), M.km(minKm, lang)]])}
    </>;
  } else if (modo === 'duelo') {
    const ma = M.modelo(a), mb = M.modelo(b);
    const va = M.entrada(ma), vb = M.entrada(mb);
    const ra = M.ayudaVersion(ma, va, comprador), rb = M.ayudaVersion(mb, vb, comprador);
    const op = opcionesModelo(false);
    form = G(
      <SelectField key="a" id={`${id}-a`} label={T('Primer coche', 'First car')} value={a} onChange={(x) => { t('a'); setA(x); }} options={op} />,
      <SelectField key="b" id={`${id}-b`} label={T('Segundo coche', 'Second car')} value={b} onChange={(x) => { t('b'); setB(x); }} options={op} />,
      compradorCampo,
    );
    champs.push({ options: [] }, { options: [] }, { options: [] });
    suppose = T(`Ejemplo: ${M.nombre(ma)} frente a ${M.nombre(mb)}, versiones de entrada, particular`, `Example: ${M.nombre(ma)} against ${M.nombre(mb)}, entry versions, private buyer`);
    const dif = ra.neto - rb.neto;
    const barato = dif <= 0 ? ma : mb;
    const dato = (x: number | null, f: (n: number) => string) => (x == null ? T('no publicado', 'not published') : f(x));
    result = <>
      <Head label={T('Más barato tras la ayuda', 'Cheaper after the grant')} value={a === b ? T('El mismo coche', 'The same car') : M.nombre(barato)} rappel={M.nombre(barato)} sub={a === b ? T('Elige dos modelos distintos.', 'Pick two different models.') : T(`${$(Math.abs(dif))} menos que el otro, con las versiones de entrada.`, `${$(Math.abs(dif))} less than the other, entry versions.`)} />
      <div className="mt-4 overflow-x-auto"><table className="w-full text-sm"><thead><tr><th scope="col" className="py-1 text-left text-navy-700"></th><th scope="col" className="py-1 text-right">{M.nombre(ma)}</th><th scope="col" className="py-1 text-right">{M.nombre(mb)}</th></tr></thead><tbody className="divide-y divide-navy-200">
        {([[T('Precio de marca', 'Brand price'), $(va.precio ?? 0), $(vb.precio ?? 0)], [T('Ayuda estimada', 'Estimated grant'), $(ra.ayuda), $(rb.ayuda)], [T('Coste tras la ayuda', 'Cost after grant'), $(ra.neto), $(rb.neto)], [T('Autonomía WLTP', 'WLTP range'), M.km(va.wltp, lang), M.km(vb.wltp, lang)], [T('Batería', 'Battery'), dato(va.bateria, (n) => `${M.num(n, lang, 1)} kWh`), dato(vb.bateria, (n) => `${M.num(n, lang, 1)} kWh`)], [T('Carga rápida máx.', 'Max fast charging'), dato(va.dc, (n) => `${M.num(n, lang)} kW`), dato(vb.dc, (n) => `${M.num(n, lang)} kW`)]] as string[][]).map(([l, x, y]) => <tr key={l}><td className="py-1.5 pr-2 text-navy-700">{l}</td><td className="tabular-nums py-1.5 text-right">{x}</td><td className="tabular-nums py-1.5 text-right">{y}</td></tr>)}
      </tbody></table></div>
      <Note>{fondos}</Note>
      {detalles([[T('Versiones comparadas', 'Versions compared'), `${va.nombre} / ${vb.nombre}`]])}
    </>;
  } else if (modo === 'autonomia') {
    const filas = M.lista({ orden: 'autonomia', categoria: categorias, todos: true }).map((x) => ({ ...x, dias: kmDia > 0 ? Math.floor(x.autonomia / kmDia) : 0 }));
    form = G(N('kmdia', T('Kilómetros al día', 'Kilometres a day'), kmDia, setKmDia, 'km', 2000, T('Ida y vuelta, un día normal.', 'Round trip, on a normal day.')));
    champs.push({});
    suppose = T(`Ejemplo: ${M.num(EX.kmDia, lang)} km al día`, `Example: ${M.num(EX.kmDia, lang)} km a day`);
    const peor = filas[filas.length - 1];
    result = kmDia > 0 ? <>
      <Head label={T('Días entre dos cargas, con la batería más pequeña que dura menos', 'Days between two charges, for the shortest range listed')} value={T(`${peor.dias === 1 ? '1 día' : `${M.num(peor.dias, lang)} días`}`, `${peor.dias === 1 ? '1 day' : `${M.num(peor.dias, lang)} days`}`)} sub={T(`${M.nombre(peor.m)}, ${M.km(peor.autonomia, lang)} WLTP. En la tabla, cada modelo con su versión de más autonomía.`, `${M.nombre(peor.m)}, ${M.km(peor.autonomia, lang)} WLTP. Below, each model with its longest-range version.`)} />
      <ol className="mt-4 space-y-2 text-sm">{filas.slice(0, 8).map((x) => (
        <li key={x.m.id} className="flex items-baseline justify-between gap-3 border-b border-navy-200 pb-2"><span>{fichas[x.m.id] ? <a href={fichas[x.m.id]} className="font-semibold text-accent-700 underline">{M.nombre(x.m)}</a> : M.nombre(x.m)}<span className="block text-navy-700">{M.km(x.autonomia, lang)} WLTP</span></span><span className="tabular-nums shrink-0 font-semibold">{x.dias === 1 ? T('1 día', '1 day') : T(`${M.num(x.dias, lang)} días`, `${M.num(x.dias, lang)} days`)}</span></li>))}</ol>
      {detalles([[T('Cálculo', 'Calculation'), T('autonomía WLTP ÷ km al día, redondeado hacia abajo', 'WLTP range ÷ km a day, rounded down')], [T('Ojo', 'Mind'), T('en autopista y con frío la autonomía real baja: deja margen', 'on motorways and in the cold real range drops: keep a margin')]])}
    </> : <>
      <Head label={T('Días entre dos cargas', 'Days between two charges')} value={T('Escribe tus km', 'Type your km')} sub={T('Con 0 km al día no hay nada que calcular.', 'With 0 km a day there is nothing to work out.')} />
    </>;
  } else {
    // seminuevo : « otros vehículos » (art. 1.3.b y disposición transitoria primera)
    const minFecha = P.autoplus.convocatoria2026.otrosDesde;
    const okMeses = matric <= P.autoplus.otrosMesesMax;
    const okConc = concesionario === 'si';
    const r = m ? M.ayudaVersion(m, M.entrada(m), 'particular') : null;
    const ok = okMeses && okConc;
    form = G(
      <SelectField key="car" id={`${id}-car`} label={T('Modelo', 'Model')} value={car === OTRO ? EX.modelo : car} onChange={elegirCoche} options={opcionesModelo(false)} />,
      N('meses', T('Meses entre la 1.ª matriculación y la factura', 'Months from first registration to invoice'), matric, setMatric, T('meses', 'months'), 600, T(`Primera matriculación en España desde el ${M.fecha(minFecha, lang)}.`, `First registered in Spain on or after ${M.fecha(minFecha, lang)}.`)),
      <Botones key="conc" id={`${id}-conc`} label={T('¿Lo vende un concesionario de la marca?', 'Sold by a dealer of the brand?')} value={concesionario} onChange={(x) => { t('conc'); setConcesionario(x); }} options={[['si', T('Sí', 'Yes')], ['no', T('No, un particular u otro', 'No, a private seller or other')]]} />,
    );
    champs.push({ options: [] }, {}, { options: [] });
    suppose = T(`Ejemplo: ${M.nombre(M.modelo(EX.modelo))} matriculado hace ${EX.mesesMatriculacion} meses, comprado en concesionario`, `Example: ${M.nombre(M.modelo(EX.modelo))} first registered ${EX.mesesMatriculacion} months ago, bought from a dealer`);
    result = <>
      <Head label={T('¿Entra en el Programa Auto+?', 'Does it qualify for Programa Auto+?')} verdict reponse={ok ? T('Sí, como «otro vehículo»', 'Yes, as an “other vehicle”') : T('No', 'No')} ton={ok ? 'favorable' : 'defavorable'} value={ok && r ? $(r.ayuda) : '0 €'} sub={ok ? T('Con el precio de nuevo como referencia; la base real es el precio de tu factura, sin IVA.', 'Using the new-car price as a reference; the real basis is your invoice price before VAT.') : !okConc ? T('Solo cuenta la compra en un concesionario o punto de venta del grupo fabricante o importador.', 'Only a purchase from a dealer or outlet of the maker or importer counts.') : T(`Más de ${P.autoplus.otrosMesesMax} meses entre la primera matriculación y la factura.`, `More than ${P.autoplus.otrosMesesMax} months between first registration and invoice.`)} />
      <Note>{fondos}</Note>
      {detalles([[T('Plazo máximo', 'Maximum gap'), T(`${P.autoplus.otrosMesesMax} meses`, `${P.autoplus.otrosMesesMax} months`)], [T('Descuento de 1000 € del concesionario', '€1,000 dealer discount'), T('solo se exige en vehículos nuevos', 'only required on new vehicles')]])}
    </>;
  }

  return <Shell id={id} lang={lang} form={form} result={result} exemple={{ touched, suppose, champs }} />;
}
