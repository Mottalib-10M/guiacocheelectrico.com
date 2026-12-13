import { expect, it } from 'vitest';
import { paraQuien } from './comparar';
import { entrada, modelo, MODELOS } from './engine/autoplus';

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
