// Penyimpanan: Vercel Blob (store private). LOKAL=folder dipakai hanya untuk uji di komputer.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const L = process.env.LOKAL;
const B = L ? null : require('@vercel/blob');
const siap = () => !!(L || process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);
const tulis = async (p, isi, tipe) => {
  if (L) { const f = path.join(L, p); fs.mkdirSync(path.dirname(f), { recursive: true }); return fs.writeFileSync(f, isi); }
  await B.put(p, isi, { access: 'private', contentType: tipe, allowOverwrite: true, cacheControlMaxAge: 60 });
};
const baca = async p => {
  if (L) { const f = path.join(L, p); return fs.existsSync(f) ? fs.readFileSync(f) : null; }
  const r = await B.get(p, { access: 'private', useCache: false });
  return r && r.stream ? Buffer.from(await new Response(r.stream).arrayBuffer()) : null;
};
const daftar = async awalan => {
  if (L) { const d = path.join(L, awalan); return fs.existsSync(d) ? fs.readdirSync(d).map(f => awalan + f) : []; }
  return (await B.list({ prefix: awalan, limit: 1000 })).blobs.map(b => b.pathname);
};
const hapus = async ps => {
  if (!ps.length) return;
  if (L) return ps.forEach(p => fs.rmSync(path.join(L, p), { force: true }));
  await B.del(ps);
};
const json = async (p, kosong) => { const b = await baca(p); return b ? JSON.parse(b) : kosong; };
const sama = (a, b) => crypto.timingSafeEqual(crypto.createHash('sha256').update(a).digest(), crypto.createHash('sha256').update(b).digest());
const admin = req => { const s = process.env.ADMIN_PASSWORD; return !!s && s.length >= 10 && sama(String(req.headers['x-admin'] || ''), s); };
module.exports = { siap, tulis, baca, daftar, hapus, json, admin };
