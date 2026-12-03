import { call, sql, state, save, login } from './lib.mjs';
await login();
const org = state.orgId;
console.log('org', org);
const cur = await call('GET', `/organizations/${org}`);
await call('PATCH', `/organizations/${org}`, { settings: {
  legalName: 'Turn- und Sportverein Musterstadt 1920 e. V.',
  taxNumber: '12/345/67890', taxState: 'BW',
  description: 'Mehrspartenverein mit Fußball, Turnen und Tischtennis – und dem Weihnachtsmarkt am Rathausplatz.',
  contact: { address: 'Sportplatzweg 12', zipCode: '74321', city: 'Musterstadt', country: 'DE', phone: '07142 123456', website: 'https://www.tsv-musterstadt.example' },
  vatExempt: false,
  legal: { imprintUrl: 'https://www.tsv-musterstadt.example/impressum', privacyUrl: 'https://www.tsv-musterstadt.example/datenschutz', contactEmail: 'vorstand@tsv-musterstadt.example', withdrawalRight: false },
} });
sql(`UPDATE organizations SET operating_mode = 'full', operating_mode_legacy = true WHERE id = '${org}'`);
for (const id of ['sumup']) await call('PATCH', `/organizations/${org}/integrations/${id}`, { enabled: true });
await call('PATCH', `/organizations/${org}`, { settings: { sumup: { apiKey: 'sup_sk_DokuDemo0000000000000000000000', merchantCode: 'MDOKU2026' } } });
await call('PATCH', `/organizations/${org}/assistant`, { enabled: true }).catch((e) => console.log('assistant', e.message));
const after = await call('GET', `/organizations/${org}`);
console.log(JSON.stringify(after.settings).slice(0, 1500), after.operatingMode, after.country);
