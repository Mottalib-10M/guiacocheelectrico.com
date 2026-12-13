/** Dos cuentas con una sola página cada una, solo en español : `renting` (renting o compra a plazos) e `irpf` (deducción del
 *  15 %). Fórmulas en lib/engine/autoplus.ts, importes en params (Ley 35/2006, Banco de España, ofertas leídas). */
import { useEffect, useState, type ReactNode } from 'react';
import SelectField from '../ui/SelectField';
import NumberField from '../ui/NumberField';
import { Shell, Head, Rows, Note } from '../calc/kit';
import { Botones } from './Herramienta';
import { P } from '../../lib/engine/params';
import { annoncerSaisie } from '../../lib/mini-etat';
import * as M from '../../lib/engine/autoplus';

const EX = P.exemple.valeurs, OTRO = 'otro';
const $ = (n: number) => M.eur(n, 'es');
const precioDe = (id: string) => { const m = M.modelo(id); return Math.round(m.tarifa ?? M.entrada(m).precio ?? 0); };
const G = ({ children }: { children: ReactNode }) => <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">{children}</div>;
/** ?coche=kia-ev3 : el coche del duelo o de la ficha de donde viene el lector. */
const delDuelo = () => { const x = new URLSearchParams(location.search).get('coche'); return x && M.MODELOS.some((m) => m.id === x) ? x : null; };
function useTocado() {
  const [touched, set] = useState<Record<string, boolean>>({});
  useEffect(() => { if (Object.keys(touched).length) annoncerSaisie(''); }, [touched]);
  return [touched, (k: string) => set((x) => (x[k] ? x : { ...x, [k]: true }))] as const;
}

export function Renting({ id }: { id: string }) {
  const O = P.renting;
  const [oferta, setOferta] = useState('0');
  const [cuota, setCuota] = useState(O[0].cuota), [meses, setMeses] = useState(O[0].meses), [entradaR, setEntradaR] = useState(0);
  const [precio, setPrecio] = useState(precioDe(O[0].modelo)), [entrada, setEntrada] = useState(0), [tin, setTin] = useState(P.financiacion.tedrConsumo), [gastos, setGastos] = useState(EX.gastosCoche);
  const [touched, t] = useTocado();
  const elegir = (x: string) => { t('oferta'); setOferta(x); if (x !== OTRO) { const o = O[Number(x)]; setCuota(o.cuota); setMeses(o.meses); setPrecio(precioDe(o.modelo)); } };
  useEffect(() => { const m = delDuelo(); if (m) { setOferta(OTRO); setPrecio(precioDe(m)); } }, []);
  const N = (k: string, label: string, v: number, set: (n: number) => void, unit: string, max: number, help: string) => <NumberField id={`${id}-${k}`} lang="es-ES" label={label} value={v} unit={unit} decimals={2} max={max} onChange={(x) => { t(k); set(x); }} help={help} />;
  const r = M.rentingOCompra({ cuota, entradaRenting: entradaR, meses, precio, entrada, tin, gastosAnuales: gastos });
  const form = <G>
    <SelectField id={`${id}-oferta`} label="Oferta de renting" value={oferta} onChange={elegir} options={[...O.map((o, i) => ({ value: String(i), label: `${M.nombre(M.modelo(o.modelo))} · ${$(o.cuota)}/mes, ${o.meses} meses` })), { value: OTRO, label: 'Otra (escribe la tuya)' }]} help="Ofertas para particulares leídas en Coches.com el 13 de diciembre de 2026." />
    {N('cuota', 'Cuota mensual con IVA', cuota, setCuota, '€', 5000, 'La que te ofrecen, con seguro y mantenimiento.')}
    {N('meses', 'Duración del contrato', meses, setMeses, 'meses', 120, 'La misma para el préstamo, para comparar igual con igual.')}
    {N('entradaR', 'Entrada o fianza no devuelta', entradaR, setEntradaR, '€', 50000, 'Si el renting no pide nada, 0.')}
    {N('precio', 'Precio si lo compras', precio, setPrecio, '€', 500000, 'Con IVA y sin contar ayudas. Empieza con la tarifa.')}
    {N('entrada', 'Entrada que pondrías al comprar', entrada, setEntrada, '€', 500000, 'El resto se financia.')}
    {N('tin', 'Interés del préstamo (TIN)', tin, setTin, '%', 30, `Media de los créditos al consumo en octubre de 2026: ${M.num(P.financiacion.tedrConsumo, 'es', 2)} %.`)}
    {N('gastos', 'Seguro, revisiones e impuesto al año', gastos, setGastos, '€', 10000, 'Ejemplo nuestro. Si tienes menos de 25 años, el seguro puede costar bastante más: pon tu presupuesto.')}
  </G>;
  const pct = precio > 0 ? r.equilibrio / precio : 0;
  const listo = cuota > 0 && meses > 0 && precio > 0;
  const result = !listo ? <Head label="Renting o compra" value="Faltan datos" sub="Escribe la cuota, los meses y el precio." /> : <>
    <Head label="Comprar solo compensa si al final puedes vender el coche por más de" value={$(Math.max(0, r.equilibrio))}
      sub={r.equilibrio <= 0 ? 'El renting sale más caro aunque el coche no valiera nada al final: compra.' : pct >= 1 ? 'Es más de lo que cuesta nuevo: con estos números, gana el renting.' : `Es el ${M.pct(pct, 'es')} de lo que cuesta nuevo, dentro de ${meses} meses. El renting suma ${$(r.renting)} y devuelves el coche; comprar suma ${$(r.compra)} y te lo quedas.`} />
    <Rows rows={[['Total pagado en el renting', $(r.renting)], ['Total pagado si compras a plazos', $(r.compra), true], ['Cuota del préstamo', `${$(r.mensual)}/mes`], ['Intereses del préstamo', $(r.intereses)], ['Seguro, revisiones e impuesto en ese tiempo', $((gastos * meses) / 12)]]} />
    <Note>Mira cuántos kilómetros incluye tu contrato: los de más se pagan aparte. Si repartes o llevas viajeros, pregunta si admite uso profesional. No contamos la electricidad ni las ayudas: si compras y matriculas en 2026, la Renta puede descontarte hasta {$(M.deduccionCoche(precio))}, y ese dinero baja la cifra de arriba. Lo que escribes se queda en esta página.</Note>
  </>;
  return <Shell id={id} lang="es" form={form} result={result} exemple={{ touched, suppose: `Ejemplo: ${M.nombre(M.modelo(O[0].modelo))} en renting a ${O[0].meses} meses o comprado con un préstamo del ${M.num(P.financiacion.tedrConsumo, 'es', 2)} %`, champs: [{ options: [] }, {}, {}, {}, {}, {}, {}, {}] }} />;
}

export function Irpf({ id }: { id: string }) {
  const [car, setCar] = useState<string>(EX.modelo), [precio, setPrecio] = useState(precioDe(EX.modelo)), [ayuda, setAyuda] = useState(0), [cargador, setCargador] = useState(EX.cargador), [cuando, setCuando] = useState('2026');
  const [touched, t] = useTocado();
  useEffect(() => { const m = delDuelo(); if (m) { setCar(m); setPrecio(precioDe(m)); } }, []);
  const N = (k: string, label: string, v: number, set: (n: number) => void, max: number, help: string) => <NumberField id={`${id}-${k}`} lang="es-ES" label={label} value={v} unit="€" max={max} onChange={(x) => { t(k); set(x); }} help={help} />;
  const coches = [...M.MODELOS].sort((a, b) => M.nombre(a).localeCompare(M.nombre(b), 'es')).map((m) => ({ value: m.id, label: M.nombre(m) }));
  const form = <G>
    <SelectField id={`${id}-car`} label="Coche" value={car} onChange={(x) => { t('car'); setCar(x); if (x !== OTRO) setPrecio(precioDe(x)); }} options={[...coches, { value: OTRO, label: 'Otro coche' }]} help="Al elegirlo ponemos su tarifa, sin descuentos: cámbiala por tu precio." />
    {N('precio', 'Precio pagado, con IVA y gastos', precio, setPrecio, 500000, 'Cuentan también la matriculación y la gestoría.')}
    {N('ayuda', 'Ayudas públicas cobradas o por cobrar', ayuda, setAyuda, 20000, 'Si no has cobrado ni esperas cobrar ninguna, deja 0. El Plan Auto+ solo tiene hoy lista de espera.')}
    {N('cargador', 'Pagado por el punto de recarga', cargador, setCargador, 50000, 'En un inmueble tuyo, con factura y sin pagar en metálico. Si no instalas, 0.')}
    <Botones id={`${id}-cuando`} label="¿Cuándo estará matriculado?" value={cuando} onChange={(x) => { t('cuando'); setCuando(x); }} options={[['2026', 'Antes del 31 de diciembre de 2026'], ['cuenta', 'Más tarde, pero pago ya el 25 % del precio'], ['tarde', 'Más tarde, sin pagar ahora']]} />
  </G>;
  const coche = cuando === 'tarde' ? 0 : M.deduccionCoche(precio, ayuda), punto = M.deduccionCargador(cargador);
  const caro = M.sinIva(precio) > P.autoplus.criterios.limiteAlto;
  const result = <>
    <Head label="Deducción en la Renta de 2026" value={$(coche + punto)} sub={caro ? `El coche pasa de ${$(P.autoplus.criterios.limiteAlto)} sin IVA, el tope de las ayudas estatales: no da derecho.` : cuando === 'tarde' ? 'Sin matricular ni pagar a cuenta en 2026, el coche queda fuera: la prórroga a 2027 no está publicada.' : cuando === 'cuenta' ? 'Se aplica en el año del pago a cuenta. Tienes hasta el 31 de diciembre de 2028 para pagar el resto y recibir el coche.' : 'Como mucho descuentas lo que pagas: mira la «cuota íntegra estatal» de tu última declaración. Si es menor, ese es tu tope.'} />
    <Rows rows={[['Por el coche (15 % de hasta 20.000 €)', $(coche)], ['Por el punto de recarga (15 % de hasta 4000 €)', $(punto)], ['Total', $(coche + punto), true]]} />
    <Note>Estimación con la disposición adicional 58.ª de la Ley del IRPF. No sustituye a la Agencia Tributaria. En el País Vasco y Navarra rige su propia norma foral. Lo que escribes se queda en esta página.</Note>
  </>;
  return <Shell id={id} lang="es" form={form} result={result} exemple={{ touched, suppose: `Ejemplo: ${M.nombre(M.modelo(EX.modelo))} matriculado en 2026, sin ayudas cobradas y con un cargador de ${$(EX.cargador)}`, champs: [{ options: [] }, {}, {}, {}, { options: [] }] }} />;
}
