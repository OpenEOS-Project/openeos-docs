// Zustellprotokoll für den aktiven Webhook (die Ziel-URL ist ausgedacht, echte Zustellungen gibt es nicht).
import fs from 'node:fs';
import { sql, state, DIR } from './lib.mjs';
const FAKE = fs.readFileSync(`${DIR}/uhrzeit`, 'utf8').trim();
const ep = sql(`SELECT id FROM webhook_endpoints WHERE organization_id = '${state.orgId}' AND active ORDER BY created_at LIMIT 1`);
sql(`DELETE FROM webhook_deliveries WHERE endpoint_id = '${ep}'`);
const orders = sql(`SELECT id, order_number, total FROM orders WHERE event_id = '${state.eventWm}' AND is_test = false AND payment_status = 'paid' ORDER BY created_at DESC LIMIT 7`).split('\n').map((l) => l.split('|'));
const rows = orders.map(([id, nr, total], i) => {
  const ok = i !== 2;
  const min = 6 + i * 11;
  const payload = JSON.stringify({ type: 'order.paid', data: { id, orderNumber: nr, total: Number(total) } }).replace(/'/g, "''");
  return `('${ep}', '${state.orgId}', gen_random_uuid(), 'order.paid', '${payload}', '${ok ? 'succeeded' : 'failed'}', ${ok ? 1 : 8}, timestamptz '${FAKE}' - interval '${min} minutes', ${ok ? 200 : 'NULL'}, ${ok ? "'ok'" : 'NULL'}, ${ok ? 80 + i * 13 : 10000}, ${ok ? 'NULL' : "'TIMEOUT'"}, timestamptz '${FAKE}' - interval '${min + 1} minutes')`;
});
sql(`INSERT INTO webhook_deliveries (endpoint_id, organization_id, event_id, event_type, payload, status, attempts, last_attempt_at, response_status, response_body, duration_ms, error, created_at) VALUES ${rows.join(',')}`);
sql(`UPDATE webhook_endpoints SET last_delivery_at = timestamptz '${FAKE}' - interval '6 minutes', last_delivery_status = 'succeeded' WHERE id = '${ep}'`);
console.log('deliveries', rows.length);
