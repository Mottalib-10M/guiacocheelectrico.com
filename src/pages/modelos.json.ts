/** Lista corta de modelos (id y nombre) para « Comparar con otro modelo » : una sola vez, no repetida en cada página. */
import { MODELOS, nombre } from '../lib/engine/autoplus';
export const GET = () => new Response(JSON.stringify(MODELOS.map((m) => [m.id, nombre(m)]).sort((a, b) => a[1].localeCompare(b[1], 'es'))), { headers: { 'Content-Type': 'application/json' } });
