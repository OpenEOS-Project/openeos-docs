import { call, state, save, login } from './lib.mjs';
await login();
const o = state.orgId, e = state.eventWm;
const prods = (await call('GET', `/events/${e}/products`)).items ?? (await call('GET', `/events/${e}/products`));
const P = Object.fromEntries(prods.map((p) => [p.name, p]));
const item = (name, quantity = 1, extra = {}) => {
  const p = P[name];
  const it = { productId: p.id, quantity, ...extra };
  const req = (p.options?.groups ?? []).filter((g) => g.required);
  if (req.length && !extra.selectedOptions) it.selectedOptions = req.map((g) => { const op = g.options.find((x) => x.default) ?? g.options[0]; return { group: g.name, option: op.name, priceModifier: op.priceModifier ?? 0 }; });
  return it;
};
let seed = 7;
const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
const theke = state.devices['Kasse Theke'].token;
const zelt = state.devices['Kasse Zelt A'].token;
const garten = state.devices['Handy Biergarten'].token;
const drinks = ['Glühwein', 'Glühwein', 'Kinderpunsch', 'Heiße Schokolade', 'Cola', 'Spezi', 'Apfelschorle', 'Wasser', 'Pils', 'Radler', 'Weinschorle'];
const food = ['Bratwurst im Brötchen', 'Bratwurst im Brötchen', 'Currywurst mit Pommes', 'Pommes', 'Steak im Brot', 'Crêpe Nuss-Nougat', 'Crêpe Zucker & Zimt', 'Stück Kuchen', 'Kaffee'];
const basket = () => {
  const items = [];
  const n = 1 + Math.floor(rnd() * 3);
  for (let i = 0; i < n; i++) items.push(item(pick(rnd() < 0.6 ? drinks : food), 1 + Math.floor(rnd() * 2)));
  return items;
};
state.orders ??= [];
// Theke: sofort bezahlt, bar oder Karte
const target = Number(process.argv[2] ?? 55);
let made = state.orders.filter((x) => x.kind === 'theke').length;
for (; made < target; made++) {
  const card = rnd() < 0.35;
  const order = await call('POST', '/device-api/orders', { eventId: e, fulfillmentType: 'counter_pickup', source: 'pos', items: basket() }, { device: theke });
  const total = Number(order.total);
  await call('POST', '/device-api/payments', { orderId: order.id, amount: total, paymentMethod: card ? 'card' : 'cash', ...(card ? {} : { amountReceived: Math.ceil(total / 5) * 5 }) }, { device: theke });
  state.orders.push({ kind: 'theke', id: order.id });
}
save();
console.log('theke', made);
