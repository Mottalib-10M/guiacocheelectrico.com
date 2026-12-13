import { expect, it } from 'vitest';
import { DUELOS } from '../lib/guides';
import { entrada, modelo } from '../lib/engine/autoplus';
import { CON_FRASES, paraQuienEscrito } from './para-quien-duelos';

const frases = DUELOS.flatMap((p) => paraQuienEscrito(p.id, p.duelo!).map((t, i) => ({ p: p.id, t, m: modelo(p.duelo![i]), otro: modelo(p.duelo![1 - i]) })));
it('cada duelo escrito tiene sus dos frases, y no sobra ninguna', () => {
  expect(CON_FRASES.sort()).toEqual(DUELOS.map((p) => p.id).sort());
  for (const { p, t } of frases) { expect(t.length, p).toBeGreaterThan(60); expect(t, p).not.toMatch(/gana por poco|no gana en ninguna|NaN|undefined|(?<![\d.,])0(,0+)? (kWh|kW|CV|litros|minutos|metros|€)/); }
});
it('ninguna frase se repite, ni cambiando solo las cifras', () => {
  const sin = frases.map((x) => x.t.replace(/[\d.,]+/g, '#'));
  expect(new Set(sin).size).toBe(frases.length);
});
it('« viajes largos » exige 450 km y un 15 % de diferencia', () => {
  for (const { p, t, m, otro } of frases) if (t.includes('viajes largos')) { const x = entrada(m).wltp, y = entrada(otro).wltp; expect(x, p).toBeGreaterThanOrEqual(450); expect((x - y) / x, p).toBeGreaterThanOrEqual(0.15); }
});
