import { call, state, save, login } from './lib.mjs';
await login();
const o = state.orgId;
state.devices ??= {};
state.waiters ??= {};
// Bedienungen
const pins = { 'Anna Becker': '3817', 'Jonas Weber': '6094', 'Marie Klein': '2758', 'Sophie Wagner': '5193', 'Tom Schulz': '7402' };
const colors = { 'Anna Becker': '#2563eb', 'Jonas Weber': '#16a34a', 'Marie Klein': '#db2777', 'Sophie Wagner': '#ca8a04', 'Tom Schulz': '#7c3aed' };
for (const [name, pin] of Object.entries(pins)) {
  if (state.waiters[name]) continue;
  const w = await call('POST', `/organizations/${o}/waiters`, { name, shortName: name.split(' ')[0], color: colors[name], role: name === 'Tom Schulz' ? 'lead' : 'service', pin, isEmployee: name === 'Marie Klein' });
  state.waiters[name] = { id: w.id, pin };
}
save();
// Geraete
async function device(name, type, settings) {
  if (!state.devices[name]) {
    const init = await call('POST', '/devices/init', { suggestedName: name, userAgent: 'Mozilla/5.0 (Linux; Android 14) Doku', deviceType: type }, { token: null });
    await call('POST', '/devices/link', { code: init.verificationCode, organizationId: o, name, deviceType: type });
    state.devices[name] = { id: init.deviceId, token: init.deviceToken };
    save();
  }
  await call('PATCH', `/organizations/${o}/devices/${state.devices[name].id}`, { name, settings });
}
await device('Kasse Theke', 'pos', { serviceMode: 'counter', waiterMode: 'off' });
await device('Kasse Zelt A', 'pos', { serviceMode: 'table', waiterMode: 'shared', waiterTiles: true, autoLockSeconds: 120, tableAreaId: state.areas.zeltA, tableSelectView: 'map' });
await device('Handy Biergarten', 'pos', { serviceMode: 'table', waiterMode: 'personal', waiterId: state.waiters['Jonas Weber'].id, tableAreaId: state.areas.garten, tableSelectView: 'list' });
await device('Küchenanzeige', 'display', { displayMode: 'station', stationId: state.stations['Küche'] });
await device('Kundendisplay', 'display', { displayMode: 'customer', posDeviceId: undefined });
const ds = await call('GET', `/organizations/${o}/devices`);
console.log((ds.items ?? ds).map((d) => `${d.name}/${d.type}/${d.status}`).join(', '));
