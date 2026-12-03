import { call, state, save, login } from './lib.mjs';
await login();
const o = state.orgId, e = state.eventWm;
const list = async (p) => { const r = await call('GET', p); return r.items ?? r; };
// Pfand
if (!state.pfand) {
  state.pfand = {};
  for (const [k, name, amount, vatRate, sortOrder] of [['becher', 'Mehrwegbecher', 2, 19, 0], ['tasse', 'Glühweintasse', 3, 19, 1], ['teller', 'Teller', 5, 7, 2]]) {
    state.pfand[k] = (await call('POST', `/organizations/${o}/pfand-types`, { name, amount, vatRate, sortOrder, isActive: true })).id;
  }
  save();
}
// Standorte
const stations = await list(`/events/${e}/production-stations`);
state.stations = Object.fromEntries(stations.map((s) => [s.name, s.id]));
for (const [name, color, description] of [['Theke', '#2563eb', 'Getränke und Glühwein'], ['Grill', '#dc2626', 'Würste und Steaks']]) {
  if (!state.stations[name]) state.stations[name] = (await call('POST', `/events/${e}/production-stations`, { name, color, description, isActive: true })).id;
}
save();
// Kategorie Heißgetränke + Produkte
const cats = await list(`/events/${e}/categories`);
let heiss = cats.find((c) => c.name === 'Heißgetränke');
if (!heiss) heiss = await call('POST', `/events/${e}/categories`, { name: 'Heißgetränke', color: '#b91c1c', icon: 'oe:coffee', sortOrder: 0, isActive: true, productionStationId: state.stations.Theke });
const prods = await list(`/events/${e}/products`);
const add = async (p) => { if (!prods.find((x) => x.name === p.name)) await call('POST', `/events/${e}/products`, { categoryId: heiss.id, taxRate: 19, isActive: true, isAvailable: true, ...p }); };
await add({ name: 'Glühwein', description: '0,2 l, rot', price: 4, icon: 'pos-icon:rotwein', isFavorite: true, pfandTypeId: state.pfand.tasse, sortOrder: 0 });
await add({ name: 'Kinderpunsch', description: '0,2 l, alkoholfrei', price: 3, isFavorite: false, pfandTypeId: state.pfand.tasse, trackInventory: true, stockQuantity: 60, stockUnit: 'Becher', sortOrder: 1 });
await add({ name: 'Heiße Schokolade', description: 'mit Sahne', price: 3, pfandTypeId: state.pfand.tasse, sortOrder: 2 });
// Pfand der Getränke auf Mehrwegbecher, Stationen zuordnen
for (const p of await list(`/events/${e}/products`)) {
  const patch = {};
  if (p.pfandTypeId && p.category?.name !== 'Heißgetränke' && p.pfandTypeId !== state.pfand.becher) patch.pfandTypeId = state.pfand.becher;
  const cat = p.category?.name;
  const st = cat === 'Speisen' ? (/(Wurst|Steak|Burger)/i.test(p.name) ? state.stations.Grill : state.stations['Küche']) : (cat === 'Getränke' || cat === 'Bier & Wein') ? state.stations.Theke : null;
  if (st && p.productionStationId !== st) patch.productionStationId = st;
  if (Object.keys(patch).length) await call('PATCH', `/events/${e}/products/${p.id}`, patch);
}
console.log((await list(`/events/${e}/products`)).map((p) => `${p.category?.name}/${p.name}`).join(', '));
