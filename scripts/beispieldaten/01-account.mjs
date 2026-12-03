import fs from 'node:fs';
import { call, sql, state, save, DIR } from './lib.mjs';
import crypto from 'node:crypto';
// Passwort des Beispielkontos: einmal zufällig erzeugt, bleibt im Arbeitsverzeichnis.
if (!fs.existsSync(`${DIR}/passwort`)) fs.writeFileSync(`${DIR}/passwort`, crypto.randomBytes(18).toString('base64url'), { mode: 0o600 });
const password = fs.readFileSync(`${DIR}/passwort`, 'utf8').trim();
state.email = 'lena.hoffmann@tsv-musterstadt.example';
if (!sql(`SELECT 1 FROM users WHERE email = '${state.email}'`)) await call('POST', '/auth/register', {
  email: state.email, password, firstName: 'Lena', lastName: 'Hoffmann',
  organizationName: 'TSV Musterstadt e. V.', country: 'DE', acceptTerms: true, confirmBusiness: true,
}, { token: null });
sql(`UPDATE users SET email_verified_at = now(), email_verification_token = NULL WHERE email = '${state.email}'`);
const login = await call('POST', '/auth/login', { email: state.email, password }, { token: null });
console.log(Object.keys(login));
state.token = login.accessToken ?? login.tokens?.accessToken;
const me = await call('GET', '/auth/me');
console.log(JSON.stringify(me).slice(0, 400));
save();
