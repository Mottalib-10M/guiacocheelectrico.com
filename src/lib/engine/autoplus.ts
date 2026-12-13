/**
 * Programa Auto+ (Real Decreto 609/2026, de 22 de julio, BOE-A-2026-16010) : la ayuda se calcula como un porcentaje
 * acumulado del importe máximo de la categoría (Anexos II y III, apartado 2) :
 *  - E1 eléctrico : BEV 50 %, PHEV/EREV 25 % ;
 *  - E2 económico (M1) : precio en factura sin impuestos ≤ 35 000 € → 25 % ; 35 000 < p ≤ 45 000 → 15 % ; > 45 000 → excluido
 *    (Línea 2 : el tope de 45 000 € no se aplica a los M1 de 8 o 9 plazas) ;
 *  - E3 europeo : montaje y terminación en la UE +15 % ; batería (Lista Blanca, « contenido europeo ») +10 %.
 * El resultado nunca supera el máximo de la categoría ni el coste del vehículo (art. 5.6). Funciones puras.
 */
import { P } from './params';

export type Lang = 'es' | 'en';
export type Tipo = 'BEV' | 'PHEV';
export type Comprador = 'particular' | 'autonomo' | 'empresa';

export interface EntradaAyuda {
  /** Precio en factura sin impuestos, extras incluidos y descuentos comerciales deducidos (art. 3.2). */
  precioSinImpuestos: number;
  tipo: Tipo;
  montajeUE: boolean;
  bateriaUE: boolean;
  comprador: Comprador;
  /** Plazas (solo cuenta en Línea 2 : 8 o 9 plazas escapan al tope de 45 000 €). */
  plazas?: number | null;
}

export interface ResultadoAyuda {
  elegible: boolean;
  /** Motivo de exclusión, si lo hay. */
  motivo?: 'precio';
  maximo: number;
  e1: number; e2: number; e3montaje: number; e3bateria: number;
  /** Suma de porcentajes aplicada (0 a 1). */
  pct: number;
  ayuda: number;
}

const C = P.autoplus.criterios;

export function maximoM1(comprador: Comprador): number {
  return comprador === 'particular' ? P.autoplus.maximos.linea1.M1 : comprador === 'autonomo' ? P.autoplus.maximos.linea2micro.M1 : P.autoplus.maximos.linea2otras.M1;
}

export function ayudaAutoPlus(x: EntradaAyuda): ResultadoAyuda {
  const maximo = maximoM1(x.comprador);
  const p = Math.max(0, x.precioSinImpuestos);
  const sinTope = x.comprador !== 'particular' && (x.plazas ?? 5) >= 8;
  const cero = { maximo, e1: 0, e2: 0, e3montaje: 0, e3bateria: 0, pct: 0, ayuda: 0 };
  if (p > C.limiteAlto && !sinTope) return { ...cero, elegible: false, motivo: 'precio' };
  const e1 = x.tipo === 'BEV' ? C.bev : C.phev;
  const e2 = p <= C.limiteBajo ? C.economicoBajo : C.economicoAlto;
  const e3m = x.montajeUE ? C.montaje : 0;
  const e3b = x.montajeUE && x.bateriaUE ? C.bateria : 0;
  const pct = Math.min(1, e1 + e2 + e3m + e3b);
  const ayuda = Math.min(maximo, Math.round(maximo * pct), p);
  return { elegible: true, maximo, e1: maximo * e1, e2: maximo * e2, e3montaje: maximo * e3m, e3bateria: maximo * e3b, pct, ayuda };
}

/** Precio anunciado con IVA (Península y Baleares) → precio sin impuestos. Un coche eléctrico (un solo motor que no es de combustión, Ley 38/1992 art. 70) paga 0 % de
 *  impuesto de matriculación, así que el único impuesto del precio anunciado es el IVA. */
export const sinIva = (conIva: number) => conIva / (1 + P.autoplus.iva);
export const conIva = (sin: number) => sin * (1 + P.autoplus.iva);

/** Lo que el lector ve : precio anunciado con IVA, descuento del concesionario (sin IVA) → base de la ayuda y ayuda. */
export function calculoCompra(o: { precioConIva: number; descuentoSinIva: number; tipo: Tipo; montajeUE: boolean; bateriaUE: boolean; comprador: Comprador; plazas?: number | null }) {
  const base = Math.max(0, sinIva(o.precioConIva) - Math.max(0, o.descuentoSinIva));
  const r = ayudaAutoPlus({ precioSinImpuestos: base, tipo: o.tipo, montajeUE: o.montajeUE, bateriaUE: o.bateriaUE, comprador: o.comprador, plazas: o.plazas ?? undefined });
  const factura = conIva(base);
  return { base, factura, ...r, neto: factura - r.ayuda };
}

/* ------------------------------------------------------------------ modelos */
export type Categoria = 'urbano' | 'compacto' | 'suv' | 'berlina' | 'monovolumen';
export interface Version { nombre: string; precio: number | null; wltp: number; bateria: number | null; dc: number | null; ac: number | null; potenciaCv: number | null;
  /** Minutos del 10 al 80 % en carga rápida, según la marca. */ dcMin?: number | null;
  /** Solo si la Lista Blanca distingue esta versión (Kia EV2 LR) : sustituye a la del modelo. */ bateriaUE?: boolean;
  /** La marca anuncia « hasta » esa autonomía para la versión del precio. */ hasta?: boolean;
  /** La carga rápida se paga aparte. */ dcOpcional?: boolean;
  /** kWh/100 km, WLTP combinado (marca o base de datos del IDAE). */ consumo?: number | null }
export interface Modelo {
  id: string; marca: string; modelo: string; tipo: Tipo; categoria: Categoria;
  /** Matriculaciones en España de enero a noviembre de 2026 (motor.es), o null si el modelo no sale en la lista. */
  ventas: number | null;
  plazas: number | null; largo: number | null; maletero: number | null;
  /** tarifa = sin promociones ; oferta = promoción de la marca con las ayudas sumadas de vuelta ; contado = precio al contado con la promoción de la marca ; anunciado = tal cual, sin nota ; null = no publicado. */
  tipoPrecio: 'tarifa' | 'oferta' | 'contado' | 'anunciado' | 'catalogo' | null;
  /** Tarifa sin descuentos de la misma versión (la de la marca, o la de motor.es) : la única base para comparar dos modelos ; null si no hay. */ tarifa: number | null;
  /** El precio no sale de la web de la marca : publicación que lo da. */ precioDe?: 'motor.es';
  /** La marca solo da ese precio a quien financia : se enseña, pero no entra en las clasificaciones por precio. */ financiado?: boolean;
  bateriaNota?: { es: string; en: string };
  /** Nombre tal cual en la Lista Blanca, o null si el modelo no figura. */
  listaBlanca: { nombre: string; montaje: boolean; bateria: boolean } | null;
  /** Precio anunciado : qué descuenta la marca (literal en `nota`) ; `precio` de cada versión = SIN ayudas descontadas. */
  precioNota: { es: string; en: string };
  versiones: Version[];
  fuente: string;
  leido: string;
  foto: { file: string; autor: string; licencia: string; licenciaUrl: string; pagina: string; alt: { es: string; en: string } };
}

export const MODELOS = P.modelos as unknown as Modelo[];
export const modelo = (id: string) => { const m = MODELOS.find((x) => x.id === id); if (!m) throw new Error(`modelo desconocido ${id}`); return m; };
export const fuenteUrl = (m: Modelo) => (P.sources as Record<string, { url: string }>)[m.fuente].url;
export const fuenteNombre = (m: Modelo, l: Lang) => m.precioDe ?? (m.fuente === 'idae' ? (l === 'es' ? 'base de datos del IDAE' : 'IDAE database') : l === 'es' ? `web española de ${m.marca}` : `Spanish website of ${m.marca}`);
/** La marca no dice si su precio «desde» ya resta promociones o ayudas (ver precioNota) : no se afirma «sin ayudas». */
export const precioDudoso = (m: Modelo) => m.tipoPrecio === 'anunciado' || m.id === 'citroen-e-c3';
/** De qué tipo es el precio : acompaña a la cifra en tarjetas, fichas y duelos. */
export const avisoPrecio = (m: Modelo, l: Lang): string => {
  const es = l === 'es';
  if (m.financiado) return es ? 'Oferta con financiación' : 'Offer with finance';
  if (m.precioDe) return es ? `Tarifa, ${m.precioDe}, 13-12-2026` : `List price, ${m.precioDe}, 13 Dec 2026`;
  if (m.tipoPrecio === 'tarifa') return es ? 'Tarifa de la marca' : 'Brand’s list price';
  if (m.tipoPrecio === 'contado') return es ? 'Oferta al contado' : 'Cash offer';
  return m.tipoPrecio === 'oferta' || m.tarifa ? (es ? 'Oferta de la marca' : 'Brand’s offer') : es ? 'Precio de la web' : 'Website price';
};
export const tipoCorto = (m: Modelo, l: Lang) => (m.tipoPrecio === 'tarifa' || m.tipoPrecio === 'catalogo' ? (l === 'es' ? 'tarifa' : 'list price') : m.tipoPrecio === 'anunciado' && !m.tarifa ? (l === 'es' ? 'precio de la web' : 'website price') : l === 'es' ? 'oferta' : 'offer');
/** Tarifas de varios modelos, o null si falta alguna : nunca se restan precios de distinto tipo. */
export const tarifas = (ms: Modelo[]) => (ms.every((m) => m.tarifa != null) ? ms.map((m) => m.tarifa!) : null);
export const nombre = (m: Modelo) => `${m.marca} ${m.modelo}`;
export const entrada = (m: Modelo) => m.versiones.reduce((a, b) => ((b.precio ?? Infinity) < (a.precio ?? Infinity) ? b : a));
export const conPrecio = (m: Modelo) => entrada(m).precio != null;
export const maxAutonomia = (m: Modelo) => m.versiones.reduce((a, b) => (b.wltp > a.wltp ? b : a));

/** Ayuda de un particular para una versión, sobre el precio anunciado sin ayudas. Descuento extra 0 por defecto : el precio
 *  anunciado por la marca ya suele incluir su promoción (y con ella el descuento de 1 000 € del art. 8.3.b.5º). */
export function ayudaVersion(m: Modelo, v: Version, comprador: Comprador = 'particular', descuento = 0) {
  return calculoCompra({ precioConIva: v.precio ?? 0, descuentoSinIva: descuento, tipo: m.tipo, montajeUE: !!m.listaBlanca?.montaje, bateriaUE: v.bateriaUE ?? !!m.listaBlanca?.bateria, comprador, plazas: m.plazas ?? undefined });
}

export type Orden = 'precio' | 'autonomia' | 'neto' | 'eurkm';
export function lista(o: { orden: Orden; categoria?: Categoria[]; todos?: boolean }) {
  const rows = MODELOS.filter((m) => (o.todos || (conPrecio(m) && !m.financiado)) && (!o.categoria || o.categoria.includes(m.categoria))).map((m) => {
    const v0 = entrada(m); const v = { ...v0, precio: v0.precio ?? 0 }; const a = ayudaVersion(m, v);
    return { m, v, sinPrecio: v0.precio == null, ayuda: a.ayuda, neto: a.neto, elegible: a.elegible, autonomia: v0.wltp, eurkm: v.precio / v.wltp };
  });
  const k = { precio: (r: typeof rows[number]) => r.v.precio, neto: (r: typeof rows[number]) => r.neto, autonomia: (r: typeof rows[number]) => -r.autonomia, eurkm: (r: typeof rows[number]) => r.eurkm }[o.orden];
  return rows.sort((a, b) => (o.orden === 'autonomia' ? 0 : Number(!!a.m.financiado) - Number(!!b.m.financiado)) || k(a) - k(b) || a.m.id.localeCompare(b.m.id));
}
/** Ayuda de un particular para la versión de entrada, o null si la marca no publica el precio. */
export const ayudaEntrada = (m: Modelo) => (conPrecio(m) ? ayudaVersion(m, entrada(m)) : null);

/** Los más buscados : volumen medido en el Planificador de palabras clave (12-12-2026, España, 10 000 a 100 000 al mes), luego matriculaciones. */
const BUSCADOS = ['tesla-model-3', 'dacia-spring', 'leapmotor-t03', 'mg-4', 'byd-dolphin-surf'];
const puesto = (m: Modelo) => { const i = BUSCADOS.indexOf(m.id); return i < 0 ? 99 : i; };
export const porInteres = (a: Modelo, b: Modelo) => puesto(a) - puesto(b) || (b.ventas ?? 0) - (a.ventas ?? 0) || nombre(a).localeCompare(nombre(b));

/* ------------------------------------------------------------------ formato (siempre la lengua de la página) */
const TAG: Record<Lang, string> = { es: 'es-ES', en: 'en-GB' };
export const num = (n: number, lang: Lang, d = 0) => new Intl.NumberFormat(TAG[lang], { minimumFractionDigits: d, maximumFractionDigits: d }).format(n);
export const eur = (n: number, lang: Lang, d = 0) => new Intl.NumberFormat(TAG[lang], { style: 'currency', currency: 'EUR', minimumFractionDigits: d, maximumFractionDigits: d }).format(n);
export const cm = (a: number, b: number) => Math.round((Number(a.toFixed(3)) + 1e-9) * 100) - Math.round((Number(b.toFixed(3)) + 1e-9) * 100);
export const km = (n: number, lang: Lang) => `${num(n, lang)} km`;
export const kmVersion = (v: Version, lang: Lang) => `${v.hasta ? (lang === 'es' ? 'hasta ' : 'up to ') : ''}${km(v.wltp, lang)}`;
export const pct = (x: number, lang: Lang) => new Intl.NumberFormat(TAG[lang], { style: 'percent', maximumFractionDigits: 0 }).format(x);
export function fecha(iso: string, lang: Lang) {
  const [y, mo, d] = iso.split('-').map(Number);
  return new Intl.DateTimeFormat(TAG[lang], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(Date.UTC(y, mo - 1, d)));
}

/* ------------------------------------------------------------------ IRPF y financiación */
/** Deducción estatal del IRPF por un coche eléctrico nuevo (Ley 35/2006, disp. adic. 58.ª) : 15 % de hasta 20 000 €, con
 *  gastos e IVA y descontadas las ayudas públicas cobradas o por cobrar. Sin deducción si el modelo pasa del tope del Plan Auto+. */
export function deduccionCoche(precioConIva: number, ayudas = 0) {
  const I = P.irpf, elegible = sinIva(precioConIva) <= P.autoplus.criterios.limiteAlto;
  return elegible ? I.tipo * Math.min(I.baseCoche, Math.max(0, precioConIva - ayudas)) : 0;
}
/** Deducción por el punto de recarga en un inmueble propio : 15 % de hasta 4000 € al año, sin la parte subvencionada. */
export const deduccionCargador = (pagado: number, ayudas = 0) => P.irpf.tipo * Math.min(P.irpf.baseCargador, Math.max(0, pagado - ayudas));
/** Cuota de un préstamo a tipo fijo (sistema francés) ; `tin` en %. */
export function cuotaPrestamo(capital: number, tin: number, meses: number) {
  const i = tin / 1200;
  return meses <= 0 ? 0 : i === 0 ? capital / meses : (capital * i) / (1 - (1 + i) ** -meses);
}
/** Renting contra compra a plazos en el mismo tiempo. `equilibrio` = lo que tendría que valer el coche al final para que
 *  comprar y hacer renting costaran lo mismo : si crees que valdrá más, gana la compra. */
export function rentingOCompra(o: { cuota: number; entradaRenting: number; meses: number; precio: number; entrada: number; tin: number; gastosAnuales: number }) {
  const mensual = cuotaPrestamo(Math.max(0, o.precio - o.entrada), o.tin, o.meses);
  const compra = Math.min(o.entrada, o.precio) + mensual * o.meses + (o.gastosAnuales * o.meses) / 12;
  const renting = o.entradaRenting + o.cuota * o.meses;
  return { mensual, intereses: mensual * o.meses - Math.max(0, o.precio - o.entrada), compra, renting, equilibrio: compra - renting };
}
