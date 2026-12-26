// Foto toko: umum hanya untuk toko yang sudah tayang, selain itu perlu admin.
const S = require('./_simpan.js');
module.exports = async (req, res) => {
  const { id, n } = req.query, a = S.admin(req);
  if (!/^toko-[0-9a-f-]{36}$/.test(id) || !/^(menu|makanan)\d$/.test(n) || !S.siap()) return res.status(404).end();
  try {
    if (!a && !(await S.json('tayang.json', [])).some(t => t.id === id)) return res.status(404).end();
    const b = await S.baca(`foto/${id}/${n}.jpg`);
    if (!b) return res.status(404).end();
    res.setHeader('Content-Type', 'image/jpeg');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', a ? 'private, no-store' : 'public, max-age=86400, s-maxage=86400');
    res.end(b);
  } catch (e) { console.error(e); res.status(500).end(); }
};
