import { call, sql, state, save, login } from './lib.mjs';
await login();
const o = state.orgId;
if (!state.planId) {
  const plan = await call('POST', `/organizations/${o}/shift-plans`, { name: 'Helfer Sommerfest 2027', description: 'Danke, dass du beim Sommerfest mit anpackst! Trag dich für eine oder mehrere Schichten ein.', eventId: state.eventSommerfest, publicSlug: 'helfer-sommerfest-2027', requireApproval: true, allowMultipleShifts: true, reminderDaysBefore: 2, maxShiftsPerPerson: 3 });
  state.planId = plan.id; state.planSlug = plan.publicSlug; save();
  const shifts = {};
  for (const [name, color, n, description] of [['Getränkestand', '#2563eb', 2, 'Zapfen und Ausschank am Getränkestand.'], ['Grill', '#dc2626', 2, 'Würste und Steaks grillen.'], ['Kasse', '#16a34a', 1, 'Kassieren an der Kasse am Eingang.']]) {
    const job = await call('POST', `/organizations/${o}/shift-plans/${plan.id}/jobs`, { name, color, description, requiredWorkers: n });
    for (const [s, en] of [['14:00', '18:00'], ['18:00', '22:00']]) {
      const sh = await call('POST', `/organizations/${o}/shift-plans/jobs/${job.id}/shifts`, { date: '2027-07-10', startTime: s, endTime: en, requiredWorkers: n });
      shifts[`${name} ${s}`] = sh.id;
    }
  }
  state.shifts = shifts; save();
  await call('POST', `/organizations/${o}/shift-plans/${plan.id}/publish`);
  const reg = async (shift, name, email) => call('POST', `/organizations/${o}/shift-plans/shifts/${shifts[shift]}/registrations`, { name, email, notify: false });
  const a = await reg('Getränkestand 14:00', 'Anna Beispiel', 'anna.beispiel@example.com');
  const b = await reg('Grill 18:00', 'Ben Mustermann', 'ben.mustermann@example.com');
  const c = await reg('Kasse 14:00', 'Clara Probe', 'clara.probe@example.com');
  const d = await reg('Getränkestand 18:00', 'David Test', 'david.test@example.com');
  console.log(JSON.stringify([a, b, c, d].map((r) => [r.id, r.status])));
}
const p = await call('GET', `/organizations/${o}/shift-plans/${state.planId}`);
console.log(p.publicSlug, p.status);
