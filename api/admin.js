// Khusus admin. Header x-admin harus sama dengan env ADMIN_PASSWORD (minimal 10 karakter).
const S = require('./_simpan.js');
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!S.siap() || !process.env.ADMIN_PASSWORD) return res.status(503).json({ error: 'Penyimpanan atau kata sandi admin belum dipasang' });
  if (!S.admin(req)) { await new Promise(r => setTimeout(r, 1000)); return res.status(401).json({ error: 'Kata sandi salah' }); }
  try {
    if (req.method === 'GET') {
      const m = (await Promise.all((await S.daftar('menunggu/')).map(p => S.json(p, null)))).filter(Boolean).sort((a, b) => a.waktu < b.waktu ? -1 : 1);
      return res.json({ menunggu: m, tayang: await S.json('tayang.json', []) });
    }
    const { aksi, id } = req.body || {};
    if (req.method !== 'POST' || !/^toko-[0-9a-f-]{36}$/.test(id)) return res.status(400).json({ error: 'Permintaan tidak dikenal' });
    const f = `menunggu/${id}.json`, tayang = await S.json('tayang.json', []);
    if (aksi === 'setuju') {
      const t = await S.json(f, null);
      if (!t) return res.status(404).json({ error: 'Sudah diproses' });
      if (!tayang.some(x => x.id === id)) await S.tulis('tayang.json', JSON.stringify([t, ...tayang]), 'application/json');
      await S.hapus([f]);
    } else if (aksi === 'hapus') {
      const t = tayang.find(x => x.id === id) || await S.json(f, null);
      if (!t) return res.status(404).json({ error: 'Sudah diproses' });
      if (tayang.includes(t)) await S.tulis('tayang.json', JSON.stringify(tayang.filter(x => x !== t)), 'application/json');
      await S.hapus([...t.foto.map(n => `foto/${id}/${n}.jpg`), f]);
    } else return res.status(400).json({ error: 'Permintaan tidak dikenal' });
    res.json({ ok: true });
  } catch (e) { console.error(e); res.status(500).json({ error: 'Gagal, coba lagi' }); }
};
