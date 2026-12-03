import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
/* Arbeitsverzeichnis für Stand, Passwort und Aufnahmezeit (nicht im Repo). */
export const DIR = process.env.DOKU_LOKAL ?? '.lokal';
fs.mkdirSync(DIR, { recursive: true });
export const API = process.env.DOKU_API ?? 'http://127.0.0.1:3911/api';
export const STATE_FILE = `${DIR}/stand.json`;
const PG = process.env.DOKU_PG_CONTAINER ?? 'openeos-doku-pg';
export const state = fs.existsSync(STATE_FILE) ? JSON.parse(fs.readFileSync(STATE_FILE, 'utf8')) : {};
export const save = () => fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2));
export async function call(method, path, body, { token = state.token, device, headers = {}, ok = true } = {}) {
  const h = { 'content-type': 'application/json', ...headers };
  if (device) h['x-device-token'] = device; else if (token) h.authorization = `Bearer ${token}`;
  const r = await fetch(API + path, { method, headers: h, body: body === undefined ? undefined : JSON.stringify(body) });
  const text = await r.text();
  let json; try { json = JSON.parse(text); } catch { json = text; }
  if (ok && !r.ok) throw new Error(`${method} ${path} -> ${r.status} ${text.slice(0, 600)}`);
  return json?.data !== undefined ? json.data : json;
}
export function sql(q) {
  return execFileSync('docker', ['exec', '-i', PG, 'psql', '-U', 'openeos', '-d', 'openeos', '-At', '-v', 'ON_ERROR_STOP=1', '-c', q], { encoding: 'utf8' }).trim();
}
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export async function login() {
  const password = fs.readFileSync(`${DIR}/passwort`, 'utf8').trim();
  const r = await call('POST', '/auth/login', { email: state.email, password }, { token: null });
  state.token = r.accessToken;
  if (!state.orgId) {
    const orgs = await call('GET', '/organizations');
    state.orgId = (orgs.items ?? orgs)[0].organizationId ?? (orgs.items ?? orgs)[0].id;
  }
  save();
}
