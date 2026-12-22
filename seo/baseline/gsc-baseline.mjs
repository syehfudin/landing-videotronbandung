/**
 * gsc-baseline.mjs — tarik baseline Search Console (read-only) ke CSV.
 *
 * Pemakaian:
 *   node gsc-baseline.mjs <service-account.json> <siteUrl> <outDir> [days]
 *
 * Contoh:
 *   node gsc-baseline.mjs C:\path\sa.json "https://videotronbandung.com/" seo/baseline 28
 *   node gsc-baseline.mjs C:\path\sa.json "https://temankita.id/" seo/baseline 28
 *
 * Prasyarat:
 *   1. Search Console API aktif di project Google Cloud milik service account.
 *   2. Email service account ditambahkan sebagai user (Full/Restricted) di properti GSC.
 *   3. siteUrl harus sama persis dengan yang terdaftar (https://... atau sc-domain:...).
 *
 * Tidak menulis kredensial ke output. Hanya membaca data.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const [keyPath, siteUrl, outDirArg, daysArg] = process.argv.slice(2);
if (!keyPath || !siteUrl) {
  console.error('usage: node gsc-baseline.mjs <service-account.json> <siteUrl> <outDir> [days]');
  process.exit(2);
}
const outDir = outDirArg || 'seo/baseline';
const days = Number(daysArg || 28);
fs.mkdirSync(outDir, { recursive: true });

const sa = JSON.parse(fs.readFileSync(keyPath, 'utf8'));
const b64url = (b) => Buffer.from(b).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

const now = Math.floor(Date.now() / 1000);
const unsigned = b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' })) + '.' + b64url(JSON.stringify({
  iss: sa.client_email,
  scope: 'https://www.googleapis.com/auth/webmasters.readonly',
  aud: 'https://oauth2.googleapis.com/token',
  iat: now,
  exp: now + 3600
}));
const signer = crypto.createSign('RSA-SHA256');
signer.update(unsigned);
const assertion = unsigned + '.' + b64url(signer.sign(sa.private_key));

const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
  method: 'POST',
  headers: { 'content-type': 'application/x-www-form-urlencoded' },
  body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion })
});
const token = await tokenRes.json();
if (!tokenRes.ok) {
  console.error('Gagal ambil token:', token.error, token.error_description || '');
  process.exit(1);
}
const auth = { authorization: 'Bearer ' + token.access_token, 'content-type': 'application/json' };

const end = new Date(Date.now() - 3 * 86400000); // data GSC final ~3 hari
const start = new Date(end.getTime() - (days - 1) * 86400000);
const iso = (d) => d.toISOString().slice(0, 10);

async function query(dimensions) {
  const res = await fetch(
    `https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(siteUrl)}/searchAnalytics/query`,
    { method: 'POST', headers: auth, body: JSON.stringify({ startDate: iso(start), endDate: iso(end), dimensions, rowLimit: 25000 }) }
  );
  const body = await res.json();
  if (!res.ok) {
    console.error(`Query ${dimensions.join('+')} gagal:`, res.status, JSON.stringify(body).slice(0, 500));
    if (res.status === 403) console.error('Petunjuk: aktifkan Search Console API dan tambahkan service account sebagai user properti GSC.');
    return null;
  }
  return body.rows || [];
}

const esc = (v) => '"' + String(v ?? '').replace(/"/g, '""') + '"';
function writeCsv(name, header, rows) {
  const lines = [header.map(esc).join(',')].concat(rows.map(r => r.map(esc).join(',')));
  fs.writeFileSync(path.join(outDir, name), lines.join('\n') + '\n', 'utf8');
  console.log(name + ': ' + rows.length + ' baris');
}

const dims = [
  ['by-date.csv', ['date'], ['date'], r => [r.keys[0], r.clicks, r.impressions, r.ctr, r.position]],
  ['queries.csv', ['query'], ['query'], r => [r.keys[0], r.clicks, r.impressions, r.ctr, r.position]],
  ['pages.csv', ['page'], ['page'], r => [r.keys[0], r.clicks, r.impressions, r.ctr, r.position]],
  ['countries.csv', ['country'], ['country'], r => [r.keys[0], r.clicks, r.impressions, r.ctr, r.position]],
  ['devices.csv', ['device'], ['device'], r => [r.keys[0], r.clicks, r.impressions, r.ctr, r.position]]
];
for (const [file, header, dimensions, map] of dims) {
  const rows = await query(dimensions);
  if (rows) writeCsv(file, header.concat(['clicks', 'impressions', 'ctr', 'position']), rows.map(map));
}

const smRes = await fetch(`https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(siteUrl)}/sitemaps`, { headers: auth });
if (smRes.ok) {
  const body = await smRes.json();
  const rows = (body.sitemap || []).map(s => [s.path, s.lastSubmitted || '', s.lastDownloaded || '', s.isPending ? 'pending' : 'ok', (s.contents || []).map(c => c.type + ':' + c.submitted).join(' ')]);
  writeCsv('sitemaps.csv', ['path', 'lastSubmitted', 'lastDownloaded', 'status', 'submitted'], rows);
} else {
  console.error('Sitemaps gagal:', smRes.status);
}

console.log('Periode: ' + iso(start) + ' s/d ' + iso(end) + ' (' + days + ' hari)');
console.log('Site: ' + siteUrl);
