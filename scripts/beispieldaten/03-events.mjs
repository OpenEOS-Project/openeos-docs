import { call, sql, state, save, login } from './lib.mjs';
await login();
const org = state.orgId;
if (!state.demoId) {
  const demo = await call('POST', `/organizations/${org}/demo-event`);
  state.demoId = demo.event.id;
  state.demoWaiters = demo.waiters;
  console.log('demo', demo.event.name, demo.started, JSON.stringify(demo.counts));
  save();
}
async function event(key, body, paid, days, price) {
  if (state[key]) return state[key];
  const e = await call('POST', `/organizations/${org}/events`, body);
  state[key] = e.id; save();
  if (paid) sql(`UPDATE events SET billing_status = 'paid', paid_at = now() - interval '20 days', price_charged = ${price}, billed_days = ${days}, unlocked_start_date = start_date WHERE id = '${e.id}'`);
  console.log(key, e.id, e.name);
  return e.id;
}
await event('eventSommerfest', { name: 'Sommerfest 2027', description: 'Sportfest mit Jugendturnier und Abendprogramm am Sportplatz.', startDate: '2027-07-10T10:00:00+02:00', endDate: '2027-07-11T23:00:00+02:00', copyFromEventId: state.demoId }, true, 2, 50);
await event('eventJugend', { name: 'Jugendturnier 2027', description: 'Hallenturnier der E- und D-Jugend.', startDate: '2027-02-20T09:00:00+01:00', endDate: '2027-02-20T18:00:00+01:00' }, false);
const wm = await event('eventWm', { name: 'Weihnachtsmarkt 2026', description: 'Weihnachtsmarkt am Rathausplatz mit Glühwein, Grill und Kinderpunsch.', startDate: '2026-12-03T11:00:00+01:00', endDate: '2026-12-06T22:00:00+01:00', copyFromEventId: state.demoId }, true, 4, 80);
const ev = await call('GET', `/organizations/${org}/events/${wm}`);
if (ev.status !== 'active') await call('POST', `/organizations/${org}/events/${wm}/activate`);
for (const e of await call('GET', `/organizations/${org}/events`).then((r) => r.items ?? r)) console.log(e.name, e.status, e.billingStatus, e.isDemo ?? '');
