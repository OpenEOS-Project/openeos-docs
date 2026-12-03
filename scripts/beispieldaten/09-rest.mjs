import { call, sql, state, save, login, sleep } from './lib.mjs';
await login();
const o = state.orgId, e = state.eventWm;
const L = async (p) => { const r = await call('GET', p); return r.items ?? r; };
const step = async (k, fn) => { if (state.done?.[k]) return; await fn(); state.done = { ...(state.done ?? {}), [k]: true }; save(); console.log('done', k); };

await step('complete', async () => {
  // Thekenbestellungen bis auf die letzten drei abschliessen, Tischpositionen teils fertig/serviert.
  const theke = state.orders.filter((x) => x.kind === 'theke');
  for (const x of theke.slice(0, -3)) await call('POST', `/organizations/${o}/orders/${x.id}/complete`).catch((err) => console.log('complete', err.message.slice(0, 160)));
  for (const x of state.orders.filter((y) => y.kind === 'tisch')) {
    const ord = await call('GET', `/organizations/${o}/orders/${x.id}`);
    for (const it of ord.items ?? []) {
      if (x.paid || ['A06', 'A11'].includes(x.label)) await call('POST', `/organizations/${o}/orders/${x.id}/items/${it.id}/ready`).catch(() => {});
      if (x.paid) await call('POST', `/organizations/${o}/orders/${x.id}/items/${it.id}/deliver`).catch(() => {});
    }
  }
});

await step('pfand', async () => {
  const dev = state.devices['Kasse Theke'].token;
  for (const lines of [[{ pfandTypeId: state.pfand.tasse, quantity: 4 }], [{ pfandTypeId: state.pfand.becher, quantity: 2 }, { pfandTypeId: state.pfand.tasse, quantity: 1 }], [{ pfandTypeId: state.pfand.tasse, quantity: 2 }]])
    await call('POST', '/device-api/pfand-returns', { eventId: e, lines }, { device: dev });
});

await step('cashbook', async () => {
  await call('POST', `/organizations/${o}/cashbook`, { type: 'opening_balance', amount: 150, note: 'Wechselgeld aus der Vereinskasse', scope: 'register' }).catch((x) => console.log(x.message.slice(0, 200)));
  const dev = state.devices['Kasse Theke'].token;
  await call('POST', '/device-api/cashbook', { type: 'deposit', amount: 50, note: 'Kleingeld nachgelegt' }, { device: dev }).catch((x) => console.log('dev cashbook', x.message.slice(0, 200)));
  await call('POST', `/organizations/${o}/cashbook`, { type: 'withdrawal', amount: 200, note: 'Abschöpfung an Vereinskasse', scope: 'register' }).catch((x) => console.log(x.message.slice(0, 200)));
});

await step('refund', async () => {
  const x = state.orders.find((y) => y.kind === 'theke');
  const ord = await call('GET', `/organizations/${o}/orders/${x.id}`);
  const it = ord.items[0];
  await call('POST', `/organizations/${o}/orders/${x.id}/refunds`, { mode: 'items', items: [{ orderItemId: it.id, quantity: 1 }], reasonCode: 'quality', reasonText: 'Glühwein kalt', includeDeposit: true }).catch((err) => console.log('refund', err.message.slice(0, 300)));
});

await step('vouchers', async () => {
  for (const [name, description, type, amount, multi] of [['Helfer-Bon', 'Ein Freigetränk pro Schicht', 'fixed', 3.5, true], ['Künstler-Bon 5 €', null, 'fixed', 5, false], ['Sponsoren-Gutschein', 'Betrag laut Gutschein', 'manual', null, false]])
    await call('POST', `/organizations/${o}/discount-vouchers`, { name, ...(description ? { description } : {}), type, ...(amount ? { amount } : {}), isActive: true, allowMultiplePerOrder: multi });
});

await step('inventory', async () => {
  const prods = await L(`/events/${e}/products`);
  const c1 = await call('POST', `/events/${e}/inventory/counts`, { name: 'Anfangsbestand', notes: 'Vor Marktöffnung gezählt' });
  await call('POST', `/events/${e}/inventory/counts/${c1.id}/items/bulk-add`, { productIds: prods.map((p) => p.id) });
  await call('POST', `/events/${e}/inventory/counts/${c1.id}/start`);
  const full = await call('GET', `/events/${e}/inventory/counts/${c1.id}`);
  let i = 0;
  for (const it of full.items ?? []) await call('PATCH', `/events/${e}/inventory/counts/${c1.id}/items/${it.id}`, { countedQuantity: [24, 60, 36, 48, 12, 18, 30, 90, 40, 8][i++ % 10] });
  await call('POST', `/events/${e}/inventory/counts/${c1.id}/complete`).catch((x) => console.log('complete inv', x.message.slice(0, 200)));
  const c2 = await call('POST', `/events/${e}/inventory/counts`, { name: 'Zwischenstand Samstagabend', notes: 'Nur Getränke' });
  const drinks = prods.filter((p) => ['Getränke', 'Bier & Wein', 'Heißgetränke'].includes(p.category?.name)).map((p) => p.id);
  await call('POST', `/events/${e}/inventory/counts/${c2.id}/items/bulk-add`, { productIds: drinks });
  await call('POST', `/events/${e}/inventory/counts/${c2.id}/start`);
  const f2 = await call('GET', `/events/${e}/inventory/counts/${c2.id}`);
  for (const it of (f2.items ?? []).slice(0, 5)) await call('PATCH', `/events/${e}/inventory/counts/${c2.id}/items/${it.id}`, { countedQuantity: 6 + Math.round(Math.random() * 20) });
});

await step('tokens', async () => {
  await call('POST', `/organizations/${o}/api-tokens`, { name: 'Vereinsverwaltung (Umsatzexport)', scopes: ['read'] });
  await call('POST', `/organizations/${o}/api-tokens`, { name: 'Claude Desktop', scopes: ['read', 'catalog:write', 'events:write'], expiresAt: '2027-03-31T23:59:59.000Z' });
});

await step('webhook', async () => {
  const w = await call('POST', `/organizations/${o}/webhooks`, { url: 'https://example.com/openeos/webhook', description: 'Vereinsverwaltung', eventTypes: ['order.paid', 'refund.created', 'pfand_return.created', 'cash_point_closing.created'], active: true, includeGuestData: false, includeTestOrders: false });
  state.webhookId = w.id ?? w.endpoint?.id; save();
  const tbl = sql(`SELECT table_name FROM information_schema.columns WHERE column_name = 'url' AND table_name LIKE 'webhook%'`).split('\n')[0];
  sql(`UPDATE ${tbl} SET url = 'https://verwaltung.tsv-musterstadt.example/openeos/webhook' WHERE organization_id = '${o}'`);
  const w2 = await call('POST', `/organizations/${o}/webhooks`, { url: 'https://example.com/hooks/openeos', description: 'Kassenbuch-Tabelle (Zapier)', eventTypes: ['order.completed', 'event.activated'], active: false, includeGuestData: false, includeTestOrders: false });
  sql(`UPDATE ${tbl} SET url = 'https://hooks.zapier.example/hooks/catch/1234567/openeos' WHERE id = '${w2.id ?? w2.endpoint?.id}'`);
});

await step('support', async () => {
  const t = await call('POST', `/organizations/${o}/support/tickets`, { subject: 'Bondrucker in der Küche druckt doppelt', body: 'Hallo, seit gestern Abend druckt unser Küchendrucker jeden Bon zweimal. Am Drucker-Agent steht „verbunden“. Woran kann das liegen?\n\nViele Grüße\nLena Hoffmann', pageUrl: 'https://app.openeos.de/printers', appVersion: '1.9' });
  const t2 = await call('POST', `/organizations/${o}/support/tickets`, { subject: 'Rechnung für den Weihnachtsmarkt an andere Adresse', body: 'Können wir die Rechnung an unseren Kassenwart schicken lassen?', pageUrl: 'https://app.openeos.de/billing', appVersion: '1.9' });
  state.tickets = [t, t2].map((x) => x.id ?? x.ticket?.id); save();
  console.log(JSON.stringify(t).slice(0, 300));
});
