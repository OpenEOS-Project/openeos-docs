import { call, state, save, login, sleep } from './lib.mjs';
await login();
const o = state.orgId;
const code = process.argv[2];
if (code && !state.agentId) {
  const r = await call('POST', '/devices/link', { code, organizationId: o, name: 'Drucker-Agent Vereinsheim', deviceType: 'printer_agent' });
  state.agentId = r.id ?? r.device?.id ?? r.deviceId; save();
  console.log('linked', JSON.stringify(r).slice(0, 200));
}
await sleep(8000);
const disc = await call('GET', `/organizations/${o}/printer-agents/${state.agentId}/discovered`).catch((e) => e.message);
console.log(JSON.stringify(disc).slice(0, 1500));
