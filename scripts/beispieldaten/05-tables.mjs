import { call, state, save, login } from './lib.mjs';
await login();
const o = state.orgId;
const areas = async () => { const r = await call('GET', `/organizations/${o}/table-areas`); return r.items ?? r; };
let all = await areas();
async function area(name, width, height, prefix, count, cols) {
  let a = all.find((x) => x.name === name);
  if (!a) {
    a = await call('POST', `/organizations/${o}/table-areas`, { name, width, height, gridSize: 20 });
    await call('POST', `/organizations/${o}/tables/bulk`, { areaId: a.id, prefix, start: 1, count, padding: 2, seats: 8, shape: 'rect', layout: { cols, gap: 60 } });
  }
  return a.id;
}
const zeltA = await area('Zelt A', 1200, 800, 'A', 12, 4);
const garten = await area('Biergarten', 1000, 600, 'B', 6, 3);
all = await areas();
const za = all.find((x) => x.id === zeltA);
const tables = za.tables.sort((a, b) => a.label.localeCompare(b.label)).map((t, i) => {
  const row = Math.floor(i / 4), col = i % 4;
  return { id: t.id, x: 160 + col * 230, y: 170 + row * 150, width: 150, height: 70, rotation: 0, shape: 'rect' };
});
await call('PUT', `/organizations/${o}/table-areas/${zeltA}/layout`, {
  tables,
  outline: [{ x: 40, y: 40 }, { x: 1160, y: 40 }, { x: 1160, y: 760 }, { x: 40, y: 760 }],
  decor: [
    { id: 'buehne', type: 'stage', label: 'Bühne', x: 400, y: 60, width: 400, height: 80, rotation: 0 },
    { id: 'theke', type: 'bar', label: 'Theke', x: 160, y: 640, width: 380, height: 70, rotation: 0 },
    { id: 'kueche', type: 'zone', zoneType: 'kitchen', label: 'Küche', points: [{ x: 700, y: 620 }, { x: 1140, y: 620 }, { x: 1140, y: 740 }, { x: 700, y: 740 }] },
    { id: 'notausgang', type: 'zone', zoneType: 'blocked', label: 'Notausgang', points: [{ x: 60, y: 280 }, { x: 130, y: 280 }, { x: 130, y: 420 }, { x: 60, y: 420 }] },
    { id: 'wand', type: 'wall', points: [{ x: 600, y: 620 }, { x: 600, y: 760 }], thickness: 8 },
  ],
});
const bg = all.find((x) => x.id === garten);
await call('PUT', `/organizations/${o}/table-areas/${garten}/layout`, {
  tables: bg.tables.sort((a, b) => a.label.localeCompare(b.label)).map((t, i) => ({ id: t.id, x: 140 + (i % 3) * 260, y: 140 + Math.floor(i / 3) * 220, width: 110, height: 110, rotation: 0, shape: 'round' })),
  decor: [{ id: 'ausschank', type: 'bar', label: 'Ausschank', x: 300, y: 500, width: 400, height: 60, rotation: 0 }],
});
state.areas = { zeltA, garten }; save();
// Veranstaltung: vordefinierte Tische, auf Deckel
const ev = await call('GET', `/organizations/${o}/events/${state.eventWm}`);
await call('PATCH', `/organizations/${o}/events/${state.eventWm}`, { settings: { ...ev.settings, orderingMode: 'tab', tables: { mode: 'predefined', areaIds: [zeltA, garten] } } });
console.log('ok', (await areas()).map((a) => `${a.name}:${a.tables.length}`).join(' '));
