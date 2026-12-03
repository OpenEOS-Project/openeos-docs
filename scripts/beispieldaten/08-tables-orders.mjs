import { call, state, save, login } from './lib.mjs';
await login();
const o = state.orgId, e = state.eventWm;
const prodsR = await call('GET', `/events/${e}/products`); const prods = prodsR.items ?? prodsR;
const P = Object.fromEntries(prods.map((p) => [p.name, p]));
const item = (name, quantity = 1) => {
  const p = P[name];
  const it = { productId: p.id, quantity };
  const req = (p.options?.groups ?? []).filter((g) => g.required);
  if (req.length) it.selectedOptions = req.map((g) => { const op = g.options.find((x) => x.default) ?? g.options[0]; return { group: g.name, option: op.name, priceModifier: op.priceModifier ?? 0 }; });
  return it;
};
const areasR = await call('GET', `/organizations/${o}/table-areas`); const areas = areasR.items ?? areasR;
const T = {}; for (const a of areas) for (const t of a.tables) T[t.label] = t.id;
async function session(device, pin) { const s = await call('POST', '/device-api/waiter-session', { pin }, { device }); return s.token; }
async function order(device, ws, label, items, pay) {
  const h = { 'x-waiter-session': ws };
  const r = await call('POST', '/device-api/orders', { eventId: e, tableId: T[label], tableNumber: label, fulfillmentType: 'table_service', source: 'pos', items }, { device, headers: h });
  if (pay) await call('POST', '/device-api/payments', { orderId: r.id, amount: Number(r.total), paymentMethod: pay, ...(pay === 'cash' ? { amountReceived: Math.ceil(Number(r.total) / 10) * 10 } : {}) }, { device, headers: h });
  state.orders.push({ kind: 'tisch', id: r.id, label, paid: !!pay });
  return r;
}
if (!state.tableOrdersDone) {
  const zelt = state.devices['Kasse Zelt A'].token, garten = state.devices['Handy Biergarten'].token;
  const W = state.waiters;
  const anna = await session(zelt, W['Anna Becker'].pin);
  for (const [t, items, pay] of [
    ['A01', [item('Glühwein', 4), item('Bratwurst im Brötchen', 2)], 'cash'],
    ['A02', [item('Pils', 3), item('Currywurst mit Pommes', 3)], 'card'],
    ['A04', [item('Kinderpunsch', 2), item('Crêpe Nuss-Nougat', 2)], 'cash'],
    ['A05', [item('Radler', 2), item('Steak im Brot', 2)], 'card'],
    ['A03', [item('Glühwein', 2), item('Pommes', 3), item('Bratwurst im Brötchen', 2)], null],
    ['A06', [item('Pils', 4), item('Steak im Brot', 2), item('Pommes', 1)], null],
  ]) await order(zelt, anna, t, items, pay);
  const marie = await session(zelt, W['Marie Klein'].pin);
  for (const [t, items, pay] of [
    ['A07', [item('Weinschorle', 2), item('Stück Kuchen', 2), item('Kaffee', 2)], 'cash'],
    ['A08', [item('Glühwein', 6)], 'cash'],
    ['A10', [item('Radler', 2), item('Apfelschorle', 1), item('Currywurst mit Pommes', 1)], null],
    ['A11', [item('Heiße Schokolade', 3), item('Currywurst mit Pommes', 1), item('Pommes', 2)], null],
  ]) await order(zelt, marie, t, items, pay);
  const jonas = await session(garten, W['Jonas Weber'].pin);
  for (const [t, items, pay] of [
    ['B01', [item('Pils', 2), item('Bratwurst im Brötchen', 2)], 'cash'],
    ['B03', [item('Glühwein', 3), item('Kinderpunsch', 2)], 'card'],
    ['B02', [item('Glühwein', 2), item('Crêpe Zucker & Zimt', 2)], null],
    ['B05', [item('Spezi', 2), item('Pommes', 2)], null],
  ]) await order(garten, jonas, t, items, pay);
  state.tableOrdersDone = true; save();
}
console.log(state.orders.filter((x) => x.kind === 'tisch').map((x) => `${x.label}${x.paid ? '' : '*'}`).join(' '));
