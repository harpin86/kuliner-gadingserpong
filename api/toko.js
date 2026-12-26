// GET: toko yang sudah disetujui. POST: pendaftaran baru, masuk antrean admin.
const S = require('./_simpan.js'), crypto = require('crypto');
const KAT = ['mie','nusantara','kopi','jepang','roti','seafood','chinese','thai','barat','es','vege','pasar'];
const rapi = (x, n) => String(x ?? '').replace(/[<>"`\u0000-\u0009\u000b-\u001f]/g, '').trim().slice(0, n);
const peta = u => { if (!u) return ''; try { const x = new URL(u); return x.protocol === 'https:' && !x.username && /^((www\.|maps\.)?google\.(com|co\.id)|maps\.app\.goo\.gl|goo\.gl|share\.google)$/.test(x.hostname) ? x.href.replace(/["<>`]/g, '') : null; } catch { return null; } };
const gambar = (a, maks) => { if (!Array.isArray(a) || a.length > maks) return null; const o = a.map(s => Buffer.from(String(s), 'base64')); return o.every(b => b.length > 100 && b.length < 9e5 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) ? o : null; };
module.exports = async (req, res) => {
  if (!S.siap()) return res.status(503).json({ error: 'Penyimpanan belum dipasang' });
  try {
    if (req.method === 'GET') {
      const t = await S.json('tayang.json', []);
      res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=20');
      return res.json(t.map(({ owner, telp, ...umum }) => ({ ...umum, wa: umum.tampilwa ? telp : undefined })));
    }
    if (req.method !== 'POST') return res.status(405).json({ error: 'Metode tidak didukung' });
    const b = req.body || {};
    if (b.situs) return res.json({ ok: true }); // jebakan bot
    const telp = String(b.telp || '').replace(/\D/g, '').replace(/^0/, '62');
    const t = { toko: rapi(b.toko, 80), owner: rapi(b.owner, 80), telp, k: b.k, menu: rapi(b.menu, 2000), alamat: rapi(b.alamat, 200), maps: peta(rapi(b.maps, 500)), babi: b.babi ? 1 : 0, tampilwa: b.tampilwa ? 1 : 0 };
    const salah = !t.toko ? 'Nama toko' : !t.owner ? 'Nama owner' : !/^62\d{8,13}$/.test(telp) ? 'Nomor telepon' : !KAT.includes(t.k) ? 'Kategori' : !t.menu ? 'Menu makanan' : !t.alamat ? 'Alamat' : t.maps === null ? 'Link Google Maps' : !b.setuju ? 'Persetujuan' : '';
    if (salah) return res.status(400).json({ error: salah + ' belum benar' });
    const fm = gambar(b.fotoMenu, 2), fk = gambar(b.fotoMakanan, 3);
    if (!fm?.length || !fk?.length) return res.status(400).json({ error: 'Foto belum benar' });
    if ((await S.daftar('menunggu/')).length >= 200) return res.status(429).json({ error: 'Antrean sedang penuh, coba lagi nanti' });
    t.id = 'toko-' + crypto.randomUUID(); t.waktu = new Date().toISOString();
    t.foto = [...fk.map((_, i) => 'makanan' + i), ...fm.map((_, i) => 'menu' + i)];
    await Promise.all([...fk, ...fm].map((x, i) => S.tulis(`foto/${t.id}/${t.foto[i]}.jpg`, x, 'image/jpeg')));
    await S.tulis(`menunggu/${t.id}.json`, JSON.stringify(t), 'application/json');
    res.json({ ok: true });
  } catch (e) { console.error(e); res.status(500).json({ error: 'Gagal menyimpan, coba lagi' }); }
};
