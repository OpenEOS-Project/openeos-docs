import fs from 'node:fs';
import { call, sql, DIR } from './lib.mjs';
const F = `${DIR}/stand-tse.json`;
const st = fs.existsSync(F) ? JSON.parse(fs.readFileSync(F, 'utf8')) : {};
const save = () => fs.writeFileSync(F, JSON.stringify(st, null, 2));
const password = fs.readFileSync(`${DIR}/passwort`, 'utf8').trim();
st.email = 'karla.kassenwart@musikverein-talheim.example';
if (!sql(`SELECT 1 FROM users WHERE email = '${st.email}'`)) await call('POST', '/auth/register', { email: st.email, password, firstName: 'Karla', lastName: 'Kassenwart', organizationName: 'Musikverein Talheim e. V.', country: 'DE', acceptTerms: true, confirmBusiness: true }, { token: null });
sql(`UPDATE users SET email_verified_at = now(), email_verification_token = NULL WHERE email = '${st.email}'`);
const login = await call('POST', '/auth/login', { email: st.email, password }, { token: null });
const token = login.accessToken;
const c = (m, p, b) => call(m, p, b, { token });
const orgs = await c('GET', '/organizations');
st.orgId = (orgs.items ?? orgs)[0].organizationId ?? (orgs.items ?? orgs)[0].id;
save();
await c('PATCH', '/users/me/preferences', { onboarding: { tourVersion: 1, tourCompletedAt: new Date().toISOString() } });
await c('PATCH', `/organizations/${st.orgId}`, { settings: { legalName: 'Musikverein Harmonie Talheim 1898 e. V.', taxNumber: '65/123/45678', taxState: 'BW', vatExempt: true, contact: { address: 'Kirchgasse 4', zipCode: '74388', city: 'Talheim', country: 'DE' }, legal: { imprintUrl: 'https://www.mv-talheim.example/impressum', privacyUrl: 'https://www.mv-talheim.example/datenschutz' } } });
await c('PATCH', `/organizations/${st.orgId}/integrations/tse`, { enabled: true }).catch((e) => console.log('tse integration', e.message.slice(0, 200)));
if (!st.eventId) {
  const e = await c('POST', `/organizations/${st.orgId}/events`, { name: 'Weihnachtskonzert', description: 'Konzert in der Stadthalle mit Bewirtung in der Pause.', startDate: '2026-12-19T17:00:00+01:00', endDate: '2026-12-19T23:00:00+01:00' });
  st.eventId = e.id; save();
  sql(`UPDATE events SET billing_status = 'paid', paid_at = now() - interval '3 days', price_charged = 25, billed_days = 1, unlocked_start_date = start_date, tse_included = true WHERE id = '${e.id}'`);
}
console.log(JSON.stringify(await c('GET', `/organizations/${st.orgId}/tse`)).slice(0, 1500));
