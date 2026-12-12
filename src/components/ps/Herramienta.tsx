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
  suite?: [string, string, string];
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
  const fondos = T(`Se acabó el dinero de 2026 para particulares: se han pedido ${M.num(P.autoplus.estado.l1Solicitado / 1e6, lang, 1)} millones y había ${M.num(P.autoplus.convocatoria2026.linea1Presupuesto / 1e6, lang)} (panel del Ministerio, ${M.fecha(P.autoplus.estado.panelFecha, lang)}). Las solicitudes nuevas van a una lista de espera, sin garantía de cobrar.`, `The 2026 money for private buyers has run out: €${M.num(P.autoplus.estado.l1Solicitado / 1e6, lang, 1)} million has been requested and there was €${M.num(P.autoplus.convocatoria2026.linea1Presupuesto / 1e6, lang)} million (ministry panel, ${M.fecha(P.autoplus.estado.panelFecha, lang)}). New applications join a waiting list, with no guarantee of payment.`);
  const FondosCorto = () => <p data-fondos className="mt-3 text-sm font-medium text-navy-900">{T('El dinero del Plan Auto+ de 2026 para particulares se acabó: la ayuda queda en lista de espera.', 'The 2026 Plan Auto+ money for private buyers has run out: the grant sits on a waiting list.')}</p>;
  const Fondos = () => <p data-fondos className="mt-3 rounded-lg border-l-4 border-[#F1BF00] bg-white px-3 py-2 text-sm font-medium text-navy-900">{fondos}</p>;
  const siguiente = suite ? <EtapeSuivante texte={suite[0]} lien={[suite[1], suite[2]]} /> : null;
  const compradorCampo = <Botones id={`${id}-comprador`} label={T('¿Quién compra?', 'Who is buying?')} value={comprador} onChange={(x) => { t('comprador'); setComprador(x as Comprador); }}
    options={[['particular', T('Particular', 'Private buyer')], ['autonomo', T('Autónomo o microempresa', 'Self-employed or micro-firm')], ['empresa', T('Otra empresa', 'Larger company')]]}
    help={T(`Ayuda máxima de un turismo: ${$(M.maximoM1(comprador))}.`, `Top grant for a car: ${$(M.maximoM1(comprador))}.`)} />;
  const filasAyuda = (r: ReturnType<typeof M.calculoCompra>): Fila[] => [
    [T('Base de la ayuda (sin IVA, tras descuentos)', 'Grant basis (before VAT, after discounts)'), $(r.base)],
    [T('Eléctrico', 'Electric'), $(r.e1)],
    [r.base <= P.autoplus.criterios.limiteBajo ? T(`Precio hasta ${$(P.autoplus.criterios.limiteBajo)} sin IVA`, `Price up to ${$(P.autoplus.criterios.limiteBajo)} before VAT`) : T(`Precio entre ${$(P.autoplus.criterios.limiteBajo)} y ${$(P.autoplus.criterios.limiteAlto)} sin IVA`, `Price between ${$(P.autoplus.criterios.limiteBajo)} and ${$(P.autoplus.criterios.limiteAlto)} before VAT`), $(r.e2)],
    [T('Montado en la UE', 'Assembled in the EU'), $(r.e3montaje)],
    [T('Batería europea', 'European battery'), $(r.e3bateria)],
    [T('Ayuda (como mucho la máxima de un turismo)', 'Grant (never more than the cap for a car)'), $(r.ayuda), true],
  ];

  let form: ReactNode; let result: ReactNode; let suppose = '';
  const champs: Array<{ options?: unknown }> = [];
  const G = (...f: ReactNode[]) => <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">{f}</div>;

  if (modo === 'ayuda' || modo === 'ficha') {
    const tipoEf: Tipo = m ? m.tipo : tipo;
    const mUE = m ? !!m.listaBlanca?.montaje : montaje === 'si';
    const bUE = m ? !!m.listaBlanca?.bateria : bateria === 'si';
    const r = M.calculoCompra({ precioConIva: precio, descuentoSinIva: M.sinIva(descuento), tipo: tipoEf, montajeUE: mUE, bateriaUE: bUE, comprador, plazas: m?.plazas });
    const nom = m ? `${M.nombre(m)}${v && m.versiones.length > 1 ? ` ${v.nombre}` : ''}` : T('tu coche', 'your car');
    const campos: ReactNode[] = [];
    if (modo === 'ayuda') campos.push(<SelectField key="car" id={`${id}-car`} label={T('Coche', 'Car')} value={car} onChange={elegirCoche} options={opcionesModelo(true)} help={m ? T(`Precio leído en la web de ${m.marca} el ${M.fecha(m.leido, lang)}.`, `Price read on ${m.marca}’s Spanish site on ${M.fecha(m.leido, lang)}.`) : T('Escribe abajo el precio del presupuesto.', 'Type the price on your quote below.')} />);
    if (m && m.versiones.length > 1) campos.push(<SelectField key="ver" id={`${id}-ver`} label={T('Versión', 'Version')} value={String(ver)} onChange={(x) => { t('ver'); setVer(Number(x)); setPrecio(m.versiones[Number(x)].precio ?? 0); }} options={m.versiones.map((x, i) => ({ value: String(i), label: x.precio == null ? x.nombre : `${x.nombre} · ${$(x.precio)}` }))} help={T('Precio sin ayudas, con IVA.', 'Price before grants, VAT included.')} />);
    campos.push(N('precio', T('Precio con IVA, sin ayudas', 'Price with VAT, before grants'), precio, setPrecio, '€', 500000, T('El precio de la marca con su promoción, antes de restar el Programa Auto+.', 'The brand’s price with its promotion, before taking off the grant.')));
    campos.push(N('descuento', T('Rebaja extra del concesionario, con IVA', 'Extra dealer discount, VAT included'), descuento, setDescuento, '€', 100000, T('Solo la rebaja que te hace el vendedor además del precio de la marca, tal como te la dice. Si no hay, 0.', 'Only the discount the dealer gives on top of the brand price, as they quote it. If none, 0.')));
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
      <Fondos />
    </> : r.elegible ? <>
      <Head label={T(`Hoy pagarías en el concesionario · ${nom}`, `You would pay the dealer today · ${nom}`)} value={$(r.factura)} sub={T(`Ayuda del Plan Auto+ que te correspondería: ${$(r.ayuda)} (${r.pct >= 1 ? 'la máxima' : `el ${M.pct(r.pct, lang)} de la máxima, ${$(r.maximo)}`}). Llegaría después por transferencia, solo si hay fondos.`, `Plan Auto+ grant you would be due: ${$(r.ayuda)} (${r.pct >= 1 ? 'the maximum' : `${M.pct(r.pct, lang)} of the maximum, ${$(r.maximo)}`}). It would come later by bank transfer, only if funds remain.`)} />
      <Fondos />
      <Rows rows={[[T('Coste si llegas a cobrar la ayuda', 'Cost if the grant is paid'), $(r.neto), true], ...(descuento > 0 ? [[T('Tu rebaja de', 'Your discount of'), T(`${$(descuento)} con IVA (${$(M.sinIva(descuento))} sin IVA)`, `${$(descuento)} with VAT (${$(M.sinIva(descuento))} before VAT)`)] as Fila] : []), ...(m ? [[T('Lista Blanca (fabricado en la UE), 2 dic. 2026', 'White list (made in the EU), 2 Dec 2026'), ue] as Fila] : [])]} />
      {siguiente}
      {detalles(filasAyuda(r))}
    </> : <>
      <Head label={T(`Programa Auto+ · ${nom}`, `Programa Auto+ · ${nom}`)} value={T('Sin ayuda', 'No grant')} sub={T(`Sin IVA y tras descuentos el precio queda en ${$(r.base)}: por encima de ${$(P.autoplus.criterios.limiteAlto)} un turismo no tiene ayuda.`, `Before VAT and after discounts the price is ${$(r.base)}: above ${$(P.autoplus.criterios.limiteAlto)} a car gets no grant.`)} />
      <Note>{T('Un descuento mayor o una versión más barata pueden bajar la base por debajo del tope.', 'A bigger discount or a cheaper version can bring the basis under the cap.')}</Note>
      {detalles([[T('Base de la ayuda', 'Grant basis'), $(r.base)], [T('Tope de precio sin IVA', 'Price cap before VAT'), $(P.autoplus.criterios.limiteAlto)]])}
    </>;
  } else if (modo === 'lista') {
    const filas = M.lista({ orden, categoria: categorias, presupuesto, minKm }).filter((x) => !soloUE || x.m.listaBlanca);
    form = G(
      N('presupuesto', T('Presupuesto máximo, con IVA', 'Maximum budget, VAT included'), presupuesto, setPresupuesto, '€', 500000, T('Lo que pagas en el concesionario, sin contar la ayuda.', 'What you pay the dealer, not counting the grant.')),
      N('minkm', T('Autonomía oficial (WLTP) mínima', 'Minimum official range (WLTP)'), minKm, setMinKm, 'km', 2000, T('0 para ver todos.', '0 to see them all.')),
      <SelectField key="orden" id={`${id}-orden`} label={T('Ordenar por', 'Sort by')} value={orden} onChange={(x) => { t('orden'); setOrden(x as M.Orden); }} options={[{ value: 'precio', label: T('Lo que pagas hoy', 'What you pay today') }, { value: 'neto', label: T('Coste si cobras la ayuda', 'Cost if the grant is paid') }, { value: 'autonomia', label: T('Autonomía oficial (WLTP)', 'Official range (WLTP)') }, { value: 'eurkm', label: T('Euros por km de autonomía', 'Euros per km of range') }]} />,
    );
    champs.push({}, {}, { options: [] });
    suppose = T(`Ejemplo: presupuesto de ${$(defaults.presupuesto ?? EX.presupuesto)}, compra de un particular`, `Example: budget of ${$(defaults.presupuesto ?? EX.presupuesto)}, private buyer`);
    const primero = filas[0];
    result = filas.length ? <>
      <Head label={T(`${filas.length === 1 ? 'Un modelo' : `${filas.length} modelos`} dentro del presupuesto`, `${filas.length === 1 ? 'One model' : `${filas.length} models`} within budget`)} value={M.nombre(primero.m)} rappel={M.nombre(primero.m)} sub={T(`Hoy pagarías ${$(primero.v.precio)}; ${M.km(primero.autonomia, lang)} de autonomía oficial. Si llegas a cobrar el Plan Auto+ (${$(primero.ayuda)}), te quedaría en ${$(primero.neto)}.`, `You would pay ${$(primero.v.precio)} today; ${M.km(primero.autonomia, lang)} official range. If the Plan Auto+ grant (${$(primero.ayuda)}) is paid, it would come to ${$(primero.neto)}.`)} />
      <FondosCorto />
      <ol className="mt-4 space-y-2 text-sm">{filas.slice(0, 5).map((x) => (
        <li key={x.m.id} className="flex items-baseline justify-between gap-3 border-b border-navy-200 pb-2">
          <span>{fichas[x.m.id] ? <a href={fichas[x.m.id]} className="font-semibold text-accent-700 underline">{M.nombre(x.m)}</a> : <span className="font-semibold">{M.nombre(x.m)}</span>}<span className="block text-navy-700">{x.m.plazas ? T(`${x.m.plazas} plazas`, `${x.m.plazas} seats`) : T('plazas sin publicar', 'seats not published')}{x.m.largo ? ` · ${M.num(x.m.largo, lang, 2)} m` : ''} · {M.km(x.autonomia, lang)}</span><span className="block text-navy-700">{T('con ayuda (lista de espera)', 'with grant (waiting list)')} {$(x.neto)}</span></span>
          <span className="tabular-nums shrink-0 text-right font-semibold">{$(orden === 'neto' ? x.neto : x.v.precio)}<span className="block text-xs font-normal text-navy-700">{orden === 'neto' ? T('si cobras la ayuda', 'if grant paid') : T('hoy', 'today')}</span></span>
        </li>))}</ol>
      {(() => { const fuera = M.lista({ orden: 'precio', categoria: categorias }).filter((x) => x.v.precio > presupuesto && (!soloUE || x.m.listaBlanca))[0]; return fuera ? <Note>{T(`Justo por encima de tu presupuesto: ${M.nombre(fuera.m)}, ${$(fuera.v.precio)}.`, `Just above your budget: ${M.nombre(fuera.m)}, ${$(fuera.v.precio)}.`)}</Note> : null; })()}
      {siguiente}
      {detalles([[T(`${M.nombre(primero.m)}: precio hoy`, `${M.nombre(primero.m)}: price today`), $(primero.v.precio)], [T('Ayuda que le correspondería', 'Grant it would get'), $(primero.ayuda)], [T('Coste si se cobra', 'Cost if paid'), $(primero.neto)], [T('Precio', 'Price'), T('el más barato que anuncia la marca, con IVA, sin ayudas', 'the cheapest the brand advertises, VAT included, before grants')]])}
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
    const difHoy = (va.precio ?? 0) - (vb.precio ?? 0);
    const baratoHoy = difHoy <= 0 ? ma : mb;
    const dato = (x: number | null, f: (n: number) => string) => (x == null ? T('no publicado', 'not published') : f(x));
    result = <>
      <Head label={T('Más barato hoy, en el concesionario', 'Cheaper today, at the dealer')} value={a === b ? T('El mismo coche', 'The same car') : M.nombre(baratoHoy)} rappel={M.nombre(baratoHoy)} sub={a === b ? T('Elige dos modelos distintos.', 'Pick two different models.') : T(`${$(Math.abs(difHoy))} menos que el otro, con las versiones de entrada. Si se cobra el Plan Auto+, el más barato sería ${M.nombre(barato)}.`, `${$(Math.abs(difHoy))} less than the other, entry versions. If Plan Auto+ is paid, the cheaper would be ${M.nombre(barato)}.`)} />
      <div className="mt-4 overflow-x-auto"><table className="w-full text-sm"><thead><tr><th scope="col" className="py-1 text-left text-navy-700"></th><th scope="col" className="py-1 text-right">{M.nombre(ma)}</th><th scope="col" className="py-1 text-right">{M.nombre(mb)}</th></tr></thead><tbody className="divide-y divide-navy-200">
        {([[T('Pagas hoy', 'You pay today'), $(va.precio ?? 0), $(vb.precio ?? 0)], [T('Ayuda que le correspondería', 'Grant it would get'), $(ra.ayuda), $(rb.ayuda)], [T('Coste si se cobra', 'Cost if paid'), $(ra.neto), $(rb.neto)], [T('Autonomía oficial (WLTP)', 'Official range (WLTP)'), M.km(va.wltp, lang), M.km(vb.wltp, lang)], [T('Batería', 'Battery'), dato(va.bateria, (n) => `${M.num(n, lang, 1)} kWh`), dato(vb.bateria, (n) => `${M.num(n, lang, 1)} kWh`)], [T('Carga rápida máx.', 'Max fast charging'), dato(va.dc, (n) => `${M.num(n, lang)} kW`), dato(vb.dc, (n) => `${M.num(n, lang)} kW`)]] as string[][]).map(([l, x, y]) => <tr key={l}><td className="py-1.5 pr-2 text-navy-700">{l}</td><td className="tabular-nums py-1.5 text-right">{x}</td><td className="tabular-nums py-1.5 text-right">{y}</td></tr>)}
      </tbody></table></div>
      <FondosCorto />
      {siguiente}
      {detalles([[T('Versiones comparadas', 'Versions compared'), `${va.nombre} / ${vb.nombre}`]])}
    </>;
  } else if (modo === 'autonomia') {
    const filas = M.lista({ orden: 'autonomia', categoria: categorias, todos: true }).map((x) => { const km = M.maxAutonomia(x.m).wltp; return { ...x, autonomia: km, dias: kmDia > 0 ? Math.floor(km / kmDia) : 0 }; }).sort((a, b) => b.autonomia - a.autonomia || a.m.id.localeCompare(b.m.id));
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
    const r = m ? M.calculoCompra({ precioConIva: precio, descuentoSinIva: 0, tipo: m.tipo, montajeUE: !!m.listaBlanca?.montaje, bateriaUE: !!m.listaBlanca?.bateria, comprador: 'particular', plazas: m.plazas }) : null;
    const ok = okMeses && okConc;
    form = G(
      <SelectField key="car" id={`${id}-car`} label={T('Modelo', 'Model')} value={car === OTRO ? EX.modelo : car} onChange={elegirCoche} options={opcionesModelo(false)} />,
      N('meses', T('Meses entre la 1.ª matriculación y la factura', 'Months from first registration to invoice'), matric, setMatric, T('meses', 'months'), 600, T(`Cuenta hasta el día en que firmarás la factura, no hasta hoy. Primera matriculación en España desde el ${M.fecha(minFecha, lang)}.`, `Count to the day you will sign the invoice, not to today. First registered in Spain on or after ${M.fecha(minFecha, lang)}.`)),
      N('precio', T('Precio que te pide el concesionario, con IVA', 'Price the dealer asks, VAT included'), precio, setPrecio, '€', 500000, T('Empieza con el precio de nuevo: cámbialo por el de tu presupuesto.', 'Starts at the new-car price: replace it with your quote.')),
      <Botones key="conc" id={`${id}-conc`} label={T('¿Lo vende un concesionario de la marca?', 'Sold by a dealer of the brand?')} value={concesionario} onChange={(x) => { t('conc'); setConcesionario(x); }} options={[['si', T('Sí', 'Yes')], ['no', T('No, un particular u otro', 'No, a private seller or other')]]} />,
    );
    champs.push({ options: [] }, {}, {}, { options: [] });
    suppose = T(`Ejemplo: ${M.nombre(M.modelo(EX.modelo))} matriculado hace ${EX.mesesMatriculacion} meses, comprado en concesionario`, `Example: ${M.nombre(M.modelo(EX.modelo))} first registered ${EX.mesesMatriculacion} months ago, bought from a dealer`);
    result = <>
      <Head label={T('¿Cumple las condiciones del Programa Auto+?', 'Does it meet the Programa Auto+ conditions?')} verdict reponse={ok ? T('Cumple, pero hoy no hay fondos', 'It qualifies, but there are no funds today') : T('No cumple', 'It does not qualify')} ton={ok ? 'attention' : 'defavorable'} value={ok && r ? T(`ayuda que te correspondería ${$(r.ayuda)}`, `grant you would be due ${$(r.ayuda)}`) : '0 €'} sub={ok ? T(`Cuenta como seminuevo de concesionario (km 0, demostración o flota). El dinero de 2026 se acabó: hoy solo puedes entrar en la lista de espera. ${P.autoplus.otrosMesesMax - matric === 1 ? 'Te queda 1 mes' : `Te quedan ${P.autoplus.otrosMesesMax - matric} meses`} para firmar la factura.`, `It counts as a nearly-new dealer car (pre-registered, demonstrator or fleet). The 2026 money has run out: today you can only join the waiting list. ${P.autoplus.otrosMesesMax - matric === 1 ? '1 month' : `${P.autoplus.otrosMesesMax - matric} months`} left to sign the invoice.`) : !okConc ? T('Solo cuenta la compra en un concesionario o punto de venta del grupo fabricante o importador.', 'Only a purchase from a dealer or outlet of the maker or importer counts.') : T(`Más de ${P.autoplus.otrosMesesMax} meses entre la primera matriculación y la factura.`, `More than ${P.autoplus.otrosMesesMax} months between first registration and invoice.`)} />
      {ok && r && <Rows rows={[[T('Pagarías en el concesionario', 'You would pay the dealer'), $(r.factura)], [T('Coste si llegas a cobrar la ayuda', 'Cost if the grant is paid'), $(r.neto), true]]} />}
      <Fondos />
      {siguiente}
      {detalles([[T('Plazo máximo', 'Maximum gap'), T(`${P.autoplus.otrosMesesMax} meses`, `${P.autoplus.otrosMesesMax} months`)], [T('Rebaja obligatoria de 1000 €', 'Mandatory €1,000 discount'), T('en un coche nuevo el concesionario debe hacerla; en un seminuevo, no', 'a dealer must give it on a new car; not on a nearly-new one')]])}
    </>;
  }

  return <Shell id={id} lang={lang} form={form} result={result} exemple={{ touched, suppose, champs }} />;
}
