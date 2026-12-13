/**
 * Las dos herramientas del Plan Auto+, cada una en UNA sola página (refundición del 2026-12-13) : `ayuda` (cuánto me dan) en
 * /plan-auto-plus/ y en el widget ; `seminuevo` (¿entra mi usado?) en /coches-electricos-segunda-mano/. Cada cifra sale de lib/engine/autoplus.ts (Real Decreto 609/2026) y de los precios leídos en la web de la marca.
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
import type { Lang, Comprador, Tipo } from '../../lib/engine/autoplus';

export type Modo = 'ayuda' | 'seminuevo';
interface Props { id: string; lang: Lang; modo: Modo; methodHref?: string; suite?: [string, string, string] }
const EX = P.exemple.valeurs;
type Fila = [string, string] | [string, string, boolean];
const OTRO = 'otro';

export function Botones({ id, label, options, value, onChange, help }: { id: string; label: string; options: Array<[string, string]>; value: string; onChange: (v: string) => void; help?: string }) {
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

export default function Herramienta({ id, lang, modo, methodHref, suite }: Props) {
  const T = (es: string, en: string) => (lang === 'es' ? es : en);
  const $ = (n: number) => M.eur(n, lang);
  const tag = lang === 'es' ? 'es-ES' : 'en-GB';
  const inicial = EX.modelo;
  const [car, setCar] = useState<string>(inicial);
  const [ver, setVer] = useState<number>(0);
  const [precio, setPrecio] = useState<number>(M.entrada(M.modelo(inicial)).precio ?? 0);
  const [descuento, setDescuento] = useState<number>(EX.descuento);
  const [comprador, setComprador] = useState<Comprador>(EX.comprador as Comprador);
  const [tipo, setTipo] = useState<Tipo>('BEV');
  const [montaje, setMontaje] = useState('no');
  const [bateria, setBateria] = useState('no');
  const [matric, setMatric] = useState<number>(EX.mesesMatriculacion);
  const [concesionario, setConcesionario] = useState('si');
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const t = (k: string) => setTouched((x) => (x[k] ? x : { ...x, [k]: true }));
  // Enlace desde una ficha : ?coche=kia-ev3 elige el modelo al llegar.
  useEffect(() => { const x = new URLSearchParams(location.search).get('coche'); if (x && M.MODELOS.some((y) => y.id === x)) elegirCoche(x); }, []);
  useEffect(() => { if (Object.keys(touched).length) annoncerSaisie(''); }, [touched]);

  const m = car === OTRO ? null : M.modelo(car);
  const v = m ? m.versiones[Math.min(ver, m.versiones.length - 1)] : null;
  const N = (k: string, label: string, value: number, set: (n: number) => void, unit: string, max: number, help: string) =>
    <NumberField id={`${id}-${k}`} lang={tag} label={label} value={value} unit={unit} max={max} onChange={(x) => { t(k); set(x); }} help={help} />;
  const opcionesModelo = (conOtro: boolean) => [...M.lista({ orden: 'precio', todos: conOtro }).sort((x, y) => M.nombre(x.m).localeCompare(M.nombre(y.m), 'es')).map((r) => ({ value: r.m.id, label: r.sinPrecio ? `${M.nombre(r.m)} · ${T('precio no publicado', 'price not published')}` : `${M.nombre(r.m)} · ${T('desde', 'from')} ${$(r.v.precio)}` })), ...(conOtro ? [{ value: OTRO, label: T('Otro coche (escribe su precio)', 'Another car (type its price)') }] : [])];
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
  const Fondos = () => <p data-fondos className="mt-3 rounded-lg border-l-4 border-[#F1BF00] bg-white px-3 py-2 text-sm font-medium text-navy-900">{fondos}</p>;
  /** Lo que sigue en pie con los fondos agotados : la deducción de la Renta (página solo en español). */
  const Renta = ({ p }: { p: number }) => M.deduccionCoche(p) > 0 && comprador === 'particular' ? <p className="mt-3 rounded-lg border-l-4 border-accent-500 bg-white px-3 py-2 text-sm font-medium text-navy-900">{T('Lo que aún puedes descontar: hasta ', 'What you can still get: up to ')}<b>{$(M.deduccionCoche(p))}</b>{T(' en la Renta, según el impuesto que pagues y si lo matriculas en 2026. ', ' off your income tax, depending on the tax you pay, if registered in 2026. ')}<a href={`/es/deduccion-irpf-coche-electrico/${m ? `?coche=${m.id}` : ''}`} className="underline">{T('Ver cómo funciona', 'How it works (in Spanish)')}</a></p> : null;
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

  if (modo === 'ayuda') {
    const tipoEf: Tipo = m ? m.tipo : tipo;
    const mUE = m ? !!m.listaBlanca?.montaje : montaje === 'si';
    const bUE = m ? v?.bateriaUE ?? !!m.listaBlanca?.bateria : bateria === 'si';
    const r = M.calculoCompra({ precioConIva: precio, descuentoSinIva: M.sinIva(descuento), tipo: tipoEf, montajeUE: mUE, bateriaUE: bUE, comprador, plazas: m?.plazas });
    const nom = m ? `${M.nombre(m)}${v && m.versiones.length > 1 ? ` ${v.nombre}` : ''}` : T('tu coche', 'your car');
    const campos: ReactNode[] = [];
    campos.push(<SelectField key="car" id={`${id}-car`} label={T('Coche', 'Car')} value={car} onChange={elegirCoche} options={opcionesModelo(true)} help={m ? T(`Precio leído en ${m.precioDe ?? `la web de ${m.marca}`} el ${M.fecha(m.leido, lang)}${m.financiado ? '; solo vale financiando con la marca' : ''}.`, `Price read on ${m.precioDe ?? `${m.marca}’s Spanish site`} on ${M.fecha(m.leido, lang)}${m.financiado ? '; only valid with the brand’s finance' : ''}.`) : T('Escribe abajo el precio del presupuesto.', 'Type the price on your quote below.')} />);
    if (m && m.versiones.length > 1) campos.push(<SelectField key="ver" id={`${id}-ver`} label={T('Versión', 'Version')} value={String(ver)} onChange={(x) => { t('ver'); setVer(Number(x)); setPrecio(m.versiones[Number(x)].precio ?? 0); }} options={m.versiones.map((x, i) => ({ value: String(i), label: x.precio == null ? x.nombre : `${x.nombre} · ${$(x.precio)}` }))} help={T('Precio sin ayudas, con IVA.', 'Price before grants, VAT included.')} />);
    campos.push(N('precio', T('Precio con IVA, sin ayudas', 'Price with VAT, before grants'), precio, setPrecio, '€', 500000, m && (m.tipoPrecio === 'tarifa' || m.tipoPrecio === 'catalogo') ? T('Precio de catálogo, sin promociones ni ayudas restadas.', 'List price, with no promotion or grant taken off.') : T('El precio de la marca con su promoción, antes de restar el Plan Auto+.', 'The brand’s price with its promotion, before taking off the grant.')));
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
    const ue = m ? (m.listaBlanca ? (bUE ? T('En la Lista Blanca con batería europea', 'On the white list with a European battery') : T('En la Lista Blanca, batería no europea', 'On the white list, battery not European')) : T('No figura en la Lista Blanca', 'Not on the white list')) : '';
    result = precio <= 0 ? <>
      <Head label={T(`Programa Auto+ · ${nom}`, `Programa Auto+ · ${nom}`)} value={T('Escribe el precio', 'Type the price')} sub={m && !M.conPrecio(m) ? T(`${m.marca} no publica un precio al contado que sirva: escribe el de tu presupuesto para ver la ayuda.`, `${m.marca} publishes no usable cash price: type the one in your quote to see the grant.`) : T('Sin precio no hay nada que calcular.', 'Without a price there is nothing to work out.')} />
      <Note>{privacidad}</Note>
      <Rows rows={[[T(`Hasta ${$(P.autoplus.criterios.limiteBajo * (1 + P.autoplus.iva))} con IVA`, `Up to ${$(P.autoplus.criterios.limiteBajo * (1 + P.autoplus.iva))} with VAT`), $(M.ayudaAutoPlus({ precioSinImpuestos: P.autoplus.criterios.limiteBajo, tipo: tipoEf, montajeUE: mUE, bateriaUE: bUE, comprador }).ayuda)], [T(`Hasta ${$(P.autoplus.criterios.limiteAlto * (1 + P.autoplus.iva))} con IVA`, `Up to ${$(P.autoplus.criterios.limiteAlto * (1 + P.autoplus.iva))} with VAT`), $(M.ayudaAutoPlus({ precioSinImpuestos: P.autoplus.criterios.limiteAlto, tipo: tipoEf, montajeUE: mUE, bateriaUE: bUE, comprador }).ayuda)]]} />
      <Fondos />
    </> : r.elegible ? <>
      <Head label={T(`Hoy pagarías en el concesionario · ${nom}`, `You would pay the dealer today · ${nom}`)} value={$(r.factura)} sub={T(`Ayuda del Plan Auto+ que te correspondería: ${$(r.ayuda)} (${r.pct >= 1 ? 'la máxima' : `el ${M.pct(r.pct, lang)} de la máxima, ${$(r.maximo)}`}). Llegaría después por transferencia, solo si hay fondos.`, `Plan Auto+ grant you would be due: ${$(r.ayuda)} (${r.pct >= 1 ? 'the maximum' : `${M.pct(r.pct, lang)} of the maximum, ${$(r.maximo)}`}). It would come later by bank transfer, only if funds remain.`)} />
      <Fondos />
      <Renta p={r.factura} />
      <Rows rows={[[T('Coste si llegas a cobrar la ayuda', 'Cost if the grant is paid'), $(r.neto), true], ...(descuento > 0 ? [[T('Tu rebaja de', 'Your discount of'), T(`${$(descuento)} con IVA (${$(M.sinIva(descuento))} sin IVA)`, `${$(descuento)} with VAT (${$(M.sinIva(descuento))} before VAT)`)] as Fila] : [])]} />
      {siguiente}
      {detalles([...(m ? [[T('Lista Blanca (fabricado en la UE), 2 dic. 2026', 'White list (made in the EU), 2 Dec 2026'), ue] as Fila] : []), ...filasAyuda(r)])}
    </> : <>
      <Head label={T(`Programa Auto+ · ${nom}`, `Programa Auto+ · ${nom}`)} value={T('Sin ayuda', 'No grant')} sub={T(`Sin IVA y tras descuentos el precio queda en ${$(r.base)}: por encima de ${$(P.autoplus.criterios.limiteAlto)} un turismo no tiene ayuda.`, `Before VAT and after discounts the price is ${$(r.base)}: above ${$(P.autoplus.criterios.limiteAlto)} a car gets no grant.`)} />
      <Note>{T('Un descuento mayor o una versión más barata pueden bajar la base por debajo del tope.', 'A bigger discount or a cheaper version can bring the basis under the cap.')}</Note>
      {detalles([[T('Base de la ayuda', 'Grant basis'), $(r.base)], [T('Tope de precio sin IVA', 'Price cap before VAT'), $(P.autoplus.criterios.limiteAlto)]])}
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
