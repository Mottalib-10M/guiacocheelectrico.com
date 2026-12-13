/** Cas tirés du texte du Real Decreto 609/2026 (Anexos II y III) : chaque borne testée des deux côtés. */
import { describe, it, expect } from 'vitest';
import { deduccionCoche, deduccionCargador, cuotaPrestamo, rentingOCompra, ayudaAutoPlus, ayudaVersion, calculoCompra, conPrecio, entrada, lista, modelo, MODELOS, sinIva } from './autoplus';
import { P } from './params';

const base = { tipo: 'BEV' as const, montajeUE: false, bateriaUE: false, comprador: 'particular' as const };
describe('Programa Auto+ — fórmula del Anexo II', () => {
  it('BEV ≤ 35 000 € no europeo : 50 % + 25 % = 3375 €', () => expect(ayudaAutoPlus({ ...base, precioSinImpuestos: 30000 }).ayuda).toBe(3375));
  it('BEV ≤ 35 000 € montado en la UE con batería europea : 100 % = 4500 €', () => expect(ayudaAutoPlus({ ...base, precioSinImpuestos: 30000, montajeUE: true, bateriaUE: true }).ayuda).toBe(4500));
  it('BEV entre 35 000 y 45 000 € montado en la UE : 50 + 15 + 15 = 80 % = 3600 €', () => expect(ayudaAutoPlus({ ...base, precioSinImpuestos: 40000, montajeUE: true }).ayuda).toBe(3600));
  it('PHEV 40 000 € UE + batería : 25 + 15 + 15 + 10 = 65 % = 2925 €', () => expect(ayudaAutoPlus({ ...base, tipo: 'PHEV', precioSinImpuestos: 40000, montajeUE: true, bateriaUE: true }).ayuda).toBe(2925));
  it('35 000 € justos : tramo del 25 %', () => expect(ayudaAutoPlus({ ...base, precioSinImpuestos: 35000 }).e2).toBe(1125));
  it('35 001 € : tramo del 15 %', () => expect(ayudaAutoPlus({ ...base, precioSinImpuestos: 35001 }).e2).toBe(675));
  it('45 000 € justos : todavía elegible', () => expect(ayudaAutoPlus({ ...base, precioSinImpuestos: 45000 }).elegible).toBe(true));
  it('45 001 € : excluido por precio', () => { const r = ayudaAutoPlus({ ...base, precioSinImpuestos: 45001 }); expect(r.elegible).toBe(false); expect(r.ayuda).toBe(0); });
  it('batería europea sin montaje UE no suma (la Lista Blanca exige el montaje)', () => expect(ayudaAutoPlus({ ...base, precioSinImpuestos: 30000, bateriaUE: true }).ayuda).toBe(3375));
  it('precio 0 : ayuda 0, nunca más que el coste', () => expect(ayudaAutoPlus({ ...base, precioSinImpuestos: 0 }).ayuda).toBe(0));
});
describe('Línea 2 — Anexo III', () => {
  it('autónomo, BEV UE completo : 6000 €', () => expect(ayudaAutoPlus({ ...base, comprador: 'autonomo', precioSinImpuestos: 30000, montajeUE: true, bateriaUE: true }).ayuda).toBe(6000));
  it('empresa, 8 plazas a 50 000 € : sin tope de precio, 50 + 15 = 65 %', () => { const r = ayudaAutoPlus({ ...base, comprador: 'empresa', plazas: 8, precioSinImpuestos: 50000 }); expect(r.elegible).toBe(true); expect(r.ayuda).toBe(2925); });
  it('particular, 8 plazas a 50 000 € : excluido (el tope vale en Línea 1)', () => expect(ayudaAutoPlus({ ...base, plazas: 8, precioSinImpuestos: 50000 }).elegible).toBe(false));
});
describe('precio con IVA', () => {
  it('21 % de IVA : 36 300 € con IVA = 30 000 € sin IVA', () => expect(sinIva(36300)).toBeCloseTo(30000, 6));
  it('descuento sin IVA restado antes de la ayuda', () => { const r = calculoCompra({ precioConIva: 55660, descuentoSinIva: 1000, tipo: 'BEV', montajeUE: true, bateriaUE: true, comprador: 'particular' }); expect(r.base).toBeCloseTo(45000, 6); expect(r.ayuda).toBe(4050); });
});
describe('Lista Blanca por versión', () => {
  it('Kia EV2 : la batería pequeña no suma la batería europea, la grande sí', () => { const m = modelo('kia-ev2'); expect(m.versiones.map((v) => ayudaVersion(m, v).ayuda)).toEqual([4050, 4500]); });
});
describe('autonomía junto a un precio « desde »', () => {
  it('la versión de entrada es la del precio más bajo, con su propia autonomía', () => { for (const m of MODELOS.filter(conPrecio)) { const e = entrada(m); expect(e.precio).toBe(Math.min(...m.versiones.map((v) => v.precio ?? Infinity))); expect(m.versiones).toContain(e); } });
  it('casos conocidos : Volvo EX30 337 km, Kia EV3 436 km', () => expect(['volvo-ex30', 'kia-ev3'].map((i) => entrada(modelo(i)).wltp)).toEqual([337, 436]));
});
describe('precios', () => {
  it('ningún modelo sin precio', () => expect(MODELOS.filter((m) => !conPrecio(m)).map((m) => m.id)).toEqual([]));
  it('un precio con financiación no entra en la clasificación por precio', () => expect(lista({ orden: 'precio' }).some((r) => r.m.financiado)).toBe(false));
});
describe('deducción del IRPF (Ley 35/2006, disp. adic. 58.ª)', () => {
  it('36 990 € sin ayuda : tope de 20 000 €, 3000 €', () => expect(deduccionCoche(36990)).toBe(3000));
  it('17 584 € con 4050 € de ayuda : 15 % de 13 534 €', () => expect(deduccionCoche(17584, 4050)).toBeCloseTo(2030.1, 6));
  it('más de 45 000 € sin IVA : nada', () => { expect(deduccionCoche(54450)).toBe(3000); expect(deduccionCoche(54451)).toBe(0); });
  it('cargador de 1200 € : 180 € ; de 5000 € : tope de 600 €', () => { expect(deduccionCargador(1200)).toBeCloseTo(180, 6); expect(deduccionCargador(5000)).toBe(600); });
});
describe('renting o compra', () => {
  it('12 000 € al 0 % en 12 meses : 1000 € ; 10 000 € al 12 % en 12 meses : 888,49 €', () => { expect(cuotaPrestamo(12000, 0, 12)).toBe(1000); expect(cuotaPrestamo(10000, 12, 12)).toBeCloseTo(888.49, 2); });
  it('precio 24 000 €, sin intereses, 24 meses, 600 €/año de gastos, renting de 400 €', () => { const r = rentingOCompra({ cuota: 400, entradaRenting: 0, meses: 24, precio: 24000, entrada: 0, tin: 0, gastosAnuales: 600 }); expect(r.compra).toBe(25200); expect(r.renting).toBe(9600); expect(r.equilibrio).toBe(15600); });
  it('cada oferta de renting es de un modelo del catálogo', () => { for (const x of P.renting) expect(modelo(x.modelo).id).toBe(x.modelo); });
});
