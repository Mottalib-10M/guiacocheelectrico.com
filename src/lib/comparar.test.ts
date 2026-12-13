import { expect, it } from 'vitest';
import { ganadores, paraQuien, sinDecidir } from './comparar';
import { entrada, eur, modelo, MODELOS } from './engine/autoplus';

const consejo = (a: string, b: string) => paraQuien([modelo(a), modelo(b)], 'es').map(([, t]) => t);

it('no aconseja viajes largos entre dos autonomías pequeñas', () => {
  for (const b of ['leapmotor-t03', 'renault-twingo', 'hyundai-inster', 'renault-5']) expect(consejo('dacia-spring', b).join(' ')).not.toContain('viajes largos');
});
it('no aconseja nada por unos pocos kilómetros o litros', () => expect(consejo('skoda-elroq', 'kia-ev3').join(' ')).not.toMatch(/viajes largos|carrito/));
it('sí aconseja viajes largos con diferencia y autonomía grandes', () => expect(consejo('tesla-model-3', 'dacia-spring')[0]).toContain('viajes largos'));
it('en todo el catálogo, viajes largos solo con 450 km o más', () => {
  const ref = modelo('dacia-spring');
  for (const m of MODELOS.filter((x) => x.id !== ref.id)) if (paraQuien([m, ref], 'es')[0][1].includes('viajes largos')) expect(entrada(m).wltp).toBeGreaterThanOrEqual(450);
});
it('el precio se compara tarifa contra tarifa, nunca una oferta con una tarifa', () => {
  const ms = [modelo('citroen-e-c3'), modelo('renault-5')], g = ganadores(ms, 'es').find((x) => x.id === 'precio')!;
  expect(g.m.id).toBe('citroen-e-c3');
  expect(g.detalle).toContain(`${eur(ms[1].tarifa! - ms[0].tarifa!, 'es')} menos`);
});
it('sin tarifa en uno de los dos, no hay ganador en precio y se dice por qué', () => {
  const ms = [modelo('byd-atto-2'), modelo('leapmotor-b10')];
  expect(ganadores(ms, 'es').some((x) => x.id === 'precio')).toBe(false);
  expect(sinDecidir(ms, 'es').join()).toContain('una oferta no se compara con una tarifa');
});
