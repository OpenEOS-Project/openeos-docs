// Verteilt die echten Bestellungen des Weihnachtsmarkts ueber den laufenden
// Geschaeftstag (6 bis 6 Uhr, Berlin), damit Dashboard „Heute“ und die
// Stundenkurve wie ein echter Markttag aussehen. Vor jeder Aufnahme laufen lassen.
import { sql, state, DIR } from './lib.mjs';
const e = state.eventWm;
const now = new Date();
const berlinHour = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', hour: '2-digit', hourCycle: 'h23' }).format(now));
// Beginn des Geschaeftstags in UTC (Berlin = UTC+1 im Dezember)
const base = new Date(now); base.setUTCMinutes(0, 0, 0);
base.setUTCHours(base.getUTCHours() - ((berlinHour - 6 + 24) % 24));
const start = new Date(base.getTime() + 5 * 3600e3); // 11:00
// Aufnahmezeit 19:30 (DOKU_UHRZEIT); Bestellungen bis 19:15
const fake = new Date(base.getTime() + 13.5 * 3600e3);
let end = new Date(Math.min(now.getTime() - 10 * 60e3, fake.getTime() - 15 * 60e3));
if (end <= start) end = new Date(now.getTime() - 5 * 60e3);
const from = end <= start ? new Date(base.getTime() + 600e3) : start;
const ids = sql(`SELECT id FROM orders WHERE event_id = '${e}' AND is_test = false ORDER BY daily_number`).split('\n').filter(Boolean);
const span = end - from;
// Zwei Spitzen (Mittag, Abend): Zeitpunkte ueber eine Verteilungsfunktion.
const shape = (u) => { const w = [0.6, 1.4, 1.0, 0.6, 0.7, 1.2, 1.8, 1.5, 0.9, 0.5, 0.4, 0.3]; const tot = w.reduce((a, b) => a + b); let acc = 0; for (let i = 0; i < w.length; i++) { if (u <= (acc + w[i]) / tot) return (i + (u - acc / tot) / (w[i] / tot)) / w.length; acc += w[i]; } return 1; };
const rows = ids.map((id, i) => `('${id}'::uuid, timestamptz '${new Date(from.getTime() + span * shape((i + 0.5) / ids.length)).toISOString()}')`);
sql(`CREATE TEMP TABLE IF NOT EXISTS m (id uuid, t timestamptz); 
WITH m(id, t) AS (VALUES ${rows.join(',')}), d AS (SELECT o.id, m.t - o.created_at AS delta FROM orders o JOIN m ON m.id = o.id)
, u1 AS (UPDATE order_items i SET created_at = i.created_at + d.delta, updated_at = i.updated_at + d.delta, ready_at = i.ready_at + d.delta + interval '6 minutes', prepared_at = i.prepared_at + d.delta, delivered_at = i.delivered_at + d.delta + interval '9 minutes' FROM d WHERE i.order_id = d.id)
, u2 AS (UPDATE payments p SET created_at = p.created_at + d.delta + interval '1 minute', updated_at = p.updated_at + d.delta + interval '1 minute' FROM d WHERE p.order_id = d.id)
, u3 AS (UPDATE refunds r SET created_at = r.created_at + d.delta + interval '20 minutes', updated_at = r.updated_at + d.delta + interval '20 minutes' FROM d WHERE r.order_id = d.id)
, u4 AS (UPDATE print_jobs j SET created_at = j.created_at + d.delta, updated_at = j.updated_at + d.delta, printed_at = j.printed_at + d.delta FROM d WHERE j.order_id = d.id)
UPDATE orders o SET created_at = o.created_at + d.delta, updated_at = o.updated_at + d.delta, completed_at = o.completed_at + d.delta + interval '12 minutes', ready_at = o.ready_at + d.delta + interval '6 minutes', acknowledged_at = o.acknowledged_at + d.delta FROM d WHERE o.id = d.id`);
// Offene Tische: juengste Bestellungen (kurz vor jetzt)
const late = (min) => new Date(end.getTime() - min * 60e3).toISOString();
sql(`UPDATE pfand_returns SET created_at = timestamptz '${late(95)}' + (random() * interval '80 minutes'), updated_at = now() WHERE event_id = '${e}'`);
sql(`UPDATE cashbook_entries SET created_at = CASE type WHEN 'opening_balance' THEN timestamptz '${new Date(from.getTime() - 30 * 60e3).toISOString()}' WHEN 'deposit' THEN timestamptz '${new Date(from.getTime() + span * 0.3).toISOString()}' ELSE timestamptz '${late(30)}' END`);
console.log('retimed', ids.length, from.toISOString(), '→', end.toISOString());
{ const fs = await import('node:fs'); fs.writeFileSync(`${DIR}/uhrzeit`, fake.toISOString()); console.log('DOKU_UHRZEIT', fake.toISOString()); }
// Bedienungen: zuletzt angemeldet am Markttag; Sitzungen der Seed-Anmeldungen aufräumen.
sql(`UPDATE waiters SET last_used_at = CASE WHEN last_used_at IS NULL THEN NULL ELSE timestamptz '${fake.toISOString()}' - (random() * interval '3 hours') - interval '10 minutes' END WHERE organization_id = '${state.orgId}'`);
sql(`DELETE FROM refresh_tokens WHERE user_id IN (SELECT id FROM users WHERE email LIKE '%.example')`);
console.log('sessions cleaned');
